"""Gemini AI service for startup analysis."""
import json
import re
import asyncio
import logging
from typing import Dict, Any, List, Optional
import google.generativeai as genai
from google.api_core.exceptions import ResourceExhausted
from app.config import settings
from app.prompts import (
    EXTRACT_INFO_PROMPT,
    FULL_ANALYSIS_PROMPT,
    CHAT_FOLLOW_UP_PROMPT,
    GENERATE_SEARCH_QUERIES_PROMPT,
)

logger = logging.getLogger(__name__)

# Configure Gemini
genai.configure(api_key=settings.GEMINI_API_KEY)

model = genai.GenerativeModel(
    settings.GEMINI_MODEL,
    generation_config=genai.GenerationConfig(
        temperature=0.2,
        top_p=0.95,
        max_output_tokens=8192,
        response_mime_type="application/json",
    ),
)

# Separate model for chat (text output, not JSON)
chat_model = genai.GenerativeModel(
    settings.GEMINI_MODEL,
    generation_config=genai.GenerationConfig(
        temperature=0.7,
        top_p=0.95,
        max_output_tokens=4096,
    ),
)

MAX_RETRIES = 3
BASE_DELAY = 3  # seconds


def _fallback_analysis(extracted_info: Dict[str, str]) -> Dict[str, Any]:
    """Return a schema-compatible fallback when Gemini returns invalid JSON repeatedly."""
    industry = extracted_info.get("industry", "this industry")
    target_users = extracted_info.get("target_users", "target users")

    return {
        "market_size": {
            "tam": "Unavailable",
            "sam": "Unavailable",
            "som": "Unavailable",
            "tam_value": 0,
            "sam_value": 0,
            "som_value": 0,
            "explanation": "AI model returned malformed JSON; market-size values could not be parsed.",
        },
        "market_growth": {
            "cagr": "Unavailable",
            "cagr_value": 0,
            "explanation": "AI model returned malformed JSON; growth values could not be parsed.",
        },
        "competitors": [],
        "existing_solutions": [],
        "opportunity": (
            f"Potential opportunity in {industry} for {target_users}, but analysis was partially unavailable "
            "because the AI response format was invalid."
        ),
        "sdg_impact": [],
        "unit_economics": {
            "cac": "Unavailable",
            "cac_value": 0,
            "ltv": "Unavailable",
            "ltv_value": 0,
            "ltv_cac_ratio": 0,
            "interpretation": "Insufficient data",
            "explanation": "Unit economics unavailable due to malformed AI response.",
        },
        "complexity": {
            "complexity_score": 5,
            "complexity_level": "Medium",
            "factors": {},
        },
        "development_timeline": [],
        "team_required": [],
        "cost_estimate": [],
        "total_cost": "Unavailable",
        "gtm_strategy": {
            "target_channels": [],
            "pricing_strategy": "Unavailable",
            "distribution_strategy": "Unavailable",
            "partnership_opportunities": [],
            "summary": "GTM strategy unavailable due to malformed AI response.",
        },
        "risks": [
            {
                "category": "Execution",
                "level": "Medium",
                "description": "Primary analysis response could not be parsed.",
                "mitigation": "Retry analysis; if issue persists, use a lower-complexity prompt or shorter input.",
            }
        ],
        "startup_score": 5,
        "score_breakdown": {
            "market_size": 5,
            "market_growth": 5,
            "competition": 5,
            "feasibility": 5,
            "roi_potential": 5,
            "risk": 5,
        },
    }


async def _call_with_retry(prompt: str, use_chat_model: bool = False) -> str:
    """Call Gemini with exponential backoff on rate-limit errors."""
    target_model = chat_model if use_chat_model else model
    for attempt in range(MAX_RETRIES):
        try:
            response = target_model.generate_content(prompt)
            return response.text
        except ResourceExhausted as e:
            delay = BASE_DELAY * (2 ** attempt)
            if attempt < MAX_RETRIES - 1:
                logger.warning(f"Rate limited (attempt {attempt + 1}/{MAX_RETRIES}), retrying in {delay}s...")
                await asyncio.sleep(delay)
            else:
                logger.error(f"Rate limit exceeded after {MAX_RETRIES} retries")
                raise
    raise RuntimeError("Unexpected retry loop exit")


def _clean_json_response(text: str) -> str:
    """Extract JSON from Gemini response, handling markdown code blocks."""
    # Remove markdown code blocks
    text = text.strip()
    if text.startswith("```"):
        # Remove opening code block
        text = re.sub(r"^```(?:json)?\s*\n?", "", text)
        # Remove closing code block
        text = re.sub(r"\n?```\s*$", "", text)

    # Find the first { and last }
    start = text.find("{")
    end = text.rfind("}")
    if start != -1 and end != -1:
        text = text[start : end + 1]

    # Also try for arrays
    if text.strip().startswith("["):
        start = text.find("[")
        end = text.rfind("]")
        if start != -1 and end != -1:
            text = text[start : end + 1]

    return text.strip()


def _repair_json(text: str) -> str:
    """Repair common JSON issues from LLM output using a state-machine approach."""
    # Fix trailing commas before } or ]
    text = re.sub(r",\s*([}\]])", r"\1", text)
    # Replace literal tabs
    text = text.replace("\t", " ")
    return text


def _fix_unescaped_quotes(text: str) -> str:
    """
    State-machine JSON fixer that properly escapes internal double quotes
    inside JSON string values by analyzing surrounding context.
    """
    result = []
    i = 0
    n = len(text)

    while i < n:
        ch = text[i]

        if ch == '"':
            # Start of a JSON string — collect the entire string value
            result.append('"')
            i += 1
            string_chars = []

            while i < n:
                c = text[i]

                if c == '\\' and i + 1 < n:
                    # Already escaped character — keep as-is
                    string_chars.append(c)
                    string_chars.append(text[i + 1])
                    i += 2
                    continue

                if c == '"':
                    # Is this the CLOSING quote, or an unescaped internal quote?
                    # Look ahead past any whitespace to see what follows
                    j = i + 1
                    while j < n and text[j] in ' \t\r\n':
                        j += 1

                    if j >= n:
                        # End of text — this is the closing quote
                        break
                    
                    next_char = text[j]

                    # If followed by structural JSON chars, it's the real closing quote
                    if next_char in ',}]:':
                        break
                    
                    # If followed by another quote (next key in object), it's closing
                    # Pattern: "value" "nextKey" or "value"\n"nextKey"
                    if next_char == '"':
                        # Check if the text behind looks like we're ending a value
                        # This handles: "value" followed by the start of a new key
                        # But also handles: internal "quoted" word
                        # Heuristic: look further after the second quote for a colon
                        k = j + 1
                        while k < n and text[k] not in '":,}]\n':
                            k += 1
                        if k < n and text[k] == ':':
                            # Pattern: "..." "key": — this is a closing quote
                            break
                        # Otherwise it's internal like: said "hello" to — escape both
                        string_chars.append('\\"')
                        i += 1
                        continue

                    # Otherwise, it's an unescaped internal quote — escape it
                    string_chars.append('\\"')
                    i += 1
                    continue

                if c == '\n':
                    string_chars.append('\\n')
                    i += 1
                    continue

                if c == '\r':
                    string_chars.append('\\r')
                    i += 1
                    continue

                string_chars.append(c)
                i += 1

            result.append(''.join(string_chars))
            if i < n:
                result.append('"')
                i += 1
        else:
            result.append(ch)
            i += 1

    return ''.join(result)


def _safe_parse_json(text: str) -> Any:
    """Try parsing JSON with progressive repair strategies."""
    cleaned = _clean_json_response(text)

    # Attempt 1: parse as-is
    try:
        return json.loads(cleaned)
    except json.JSONDecodeError:
        pass

    # Attempt 2: basic repair (trailing commas, tabs)
    try:
        repaired = _repair_json(cleaned)
        return json.loads(repaired, strict=False)
    except json.JSONDecodeError:
        pass

    # Attempt 3: state-machine quote fixer (the heavy duty one)
    try:
        fixed = _fix_unescaped_quotes(_repair_json(cleaned))
        return json.loads(fixed, strict=False)
    except json.JSONDecodeError:
        pass

    # Attempt 4: fix quotes then also remove any remaining trailing commas
    try:
        fixed = _fix_unescaped_quotes(_repair_json(cleaned))
        fixed = re.sub(r",\s*([}\]])", r"\1", fixed)
        return json.loads(fixed, strict=False)
    except json.JSONDecodeError as e:
        logger.debug(f"All JSON repair strategies failed: {e}")
        raise e


async def extract_startup_info(idea: str, problem_statement: str) -> Dict[str, str]:
    """Extract structured info from startup idea using Gemini."""
    try:
        prompt = EXTRACT_INFO_PROMPT.format(
            idea=idea, problem_statement=problem_statement
        )
        text = await _call_with_retry(prompt)
        result = _safe_parse_json(text)
        return result
    except Exception as e:
        logger.error(f"Error extracting startup info: {e}")
        return {
            "industry": "Technology",
            "target_users": "General consumers",
            "technology_type": "AI/ML",
            "business_model": "SaaS",
            "region": "Global",
            "problem_category": "General",
        }


async def generate_search_queries(
    industry: str, target_users: str, technology_type: str, problem: str
) -> List[str]:
    """Generate optimized search queries for web research."""
    try:
        prompt = GENERATE_SEARCH_QUERIES_PROMPT.format(
            industry=industry,
            target_users=target_users,
            technology_type=technology_type,
            problem_statement=problem,
        )
        text = await _call_with_retry(prompt)
        queries = _safe_parse_json(text)
        if isinstance(queries, list) and len(queries) >= 3:
            return queries[:5]
    except Exception as e:
        logger.error(f"Error generating search queries: {e}")

    # Fallback queries
    return [
        f"{industry} market size 2024",
        f"top startups solving {problem}",
        f"{industry} market CAGR",
        f"{technology_type} competitors {industry}",
        f"{industry} pricing model",
    ]


async def analyze_startup(
    idea: str,
    problem_statement: str,
    extracted_info: Dict[str, str],
    web_research_data: str,
) -> Dict[str, Any]:
    """Generate full startup analysis using Gemini."""
    prompt = FULL_ANALYSIS_PROMPT.format(
        idea=idea,
        problem_statement=problem_statement,
        industry=extracted_info.get("industry", ""),
        target_users=extracted_info.get("target_users", ""),
        technology_type=extracted_info.get("technology_type", ""),
        business_model=extracted_info.get("business_model", ""),
        region=extracted_info.get("region", ""),
        problem_category=extracted_info.get("problem_category", ""),
        web_research_data=web_research_data,
    )

    last_error = None
    for attempt in range(3):  # try up to 3 times on JSON parse failure
        try:
            text = await _call_with_retry(prompt)
            result = _safe_parse_json(text)
            return result
        except json.JSONDecodeError as e:
            last_error = e
            logger.warning(f"JSON parse failed (attempt {attempt + 1}/3): {e}")
            logger.debug(f"Raw response: {text[:500] if text else 'No response'}")
            if attempt < 2:
                logger.info("Retrying analysis with fresh Gemini call...")
                await asyncio.sleep(1)
        except Exception as e:
            logger.error(f"Error analyzing startup: {e}")
            raise

    logger.error(f"JSON parse error after 3 attempts: {last_error}")
    logger.error(f"Last raw response: {text[:500] if text else 'No response'}")
    logger.warning("Returning fallback analysis after repeated JSON parse failures")
    return _fallback_analysis(extracted_info)


async def chat_follow_up(
    idea: str,
    problem_statement: str,
    industry: str,
    tam: str,
    cagr: str,
    startup_score: float,
    opportunity: str,
    chat_history: str,
    question: str,
) -> str:
    """Handle follow-up chat about a startup idea."""
    try:
        prompt = CHAT_FOLLOW_UP_PROMPT.format(
            idea=idea,
            problem_statement=problem_statement,
            industry=industry,
            tam=tam,
            cagr=cagr,
            startup_score=startup_score,
            opportunity=opportunity,
            chat_history=chat_history,
            question=question,
        )
        text = await _call_with_retry(prompt, use_chat_model=True)
        return text
    except Exception as e:
        logger.error(f"Error in follow-up chat: {e}")
        return "I'm sorry, I encountered an error processing your question. Please try again."
