"""Prompt templates for Gemini API calls."""

EXTRACT_INFO_PROMPT = """You are a startup analyst AI. Given the following startup idea and problem statement, extract structured information.

Startup Idea: {idea}
Problem Statement: {problem_statement}

Extract the following fields:
- industry: The primary industry (e.g., AgriTech, HealthTech, FinTech, EdTech)
- target_users: Who are the primary users/customers
- technology_type: Core technology used (e.g., AI/ML, IoT, Blockchain)
- business_model: Likely business model (e.g., SaaS, Marketplace, B2B, B2C)
- region: Target geographic region (e.g., Global, US, India, Southeast Asia)
- problem_category: Category of the problem being solved

Return ONLY a valid JSON object with these exact keys:
{{
    "industry": "...",
    "target_users": "...",
    "technology_type": "...",
    "business_model": "...",
    "region": "...",
    "problem_category": "..."
}}
"""

FULL_ANALYSIS_PROMPT = """You are a world-class startup advisor and venture capital analyst. You have been given a startup idea along with web research data. Produce a comprehensive startup feasibility report.

## STARTUP IDEA
Idea: {idea}
Problem Statement: {problem_statement}

## EXTRACTED INFORMATION
Industry: {industry}
Target Users: {target_users}
Technology Type: {technology_type}
Business Model: {business_model}
Region: {region}
Problem Category: {problem_category}

## WEB RESEARCH DATA
{web_research_data}

---

Produce a COMPLETE startup analysis report. Be specific with real numbers, real competitor names, and actionable insights. Use the web research data to ground your analysis in reality.

Return ONLY a valid JSON object with this EXACT structure (no markdown, no code blocks, just raw JSON):

{{
    "market_size": {{
        "tam": "Total Addressable Market as dollar string e.g. $5.7B",
        "sam": "Serviceable Addressable Market as dollar string",
        "som": "Serviceable Obtainable Market as dollar string",
        "tam_value": 5700000000,
        "sam_value": 2500000000,
        "som_value": 25000000,
        "explanation": "Clear explanation of how TAM/SAM/SOM were calculated, including formulas used"
    }},
    "market_growth": {{
        "cagr": "e.g. 14.5%",
        "cagr_value": 14.5,
        "explanation": "How the CAGR was derived from market data"
    }},
    "competitors": [
        {{
            "name": "Competitor Name",
            "description": "What they do",
            "pricing_model": "Their pricing approach",
            "key_features": ["feature1", "feature2", "feature3"],
            "funding_stage": "e.g. Series B, $50M raised",
            "strengths": "Key strength",
            "weaknesses": "Key weakness"
        }}
    ],
    "existing_solutions": [
        {{
            "name": "Solution Name",
            "strength": "Main strength",
            "drawback": "Main drawback"
        }}
    ],
    "opportunity": "Clear description of the market gap and why this startup can succeed. Be specific about what's missing in current solutions.",
    "sdg_impact": [
        {{
            "sdg_number": 2,
            "sdg_title": "Zero Hunger",
            "impact_level": "High",
            "reason": "Specific reason for impact"
        }}
    ],
    "unit_economics": {{
        "cac": "e.g. $45",
        "cac_value": 45,
        "ltv": "e.g. $540",
        "ltv_value": 540,
        "ltv_cac_ratio": 12.0,
        "interpretation": "e.g. Strong startup model (>5x)",
        "explanation": "For every $1 spent on acquiring customers, the startup earns $12. This means the business model is highly sustainable."
    }},
    "complexity": {{
        "complexity_score": 7,
        "complexity_level": "High",
        "factors": {{
            "ai_difficulty": 8,
            "data_availability": 6,
            "engineering_complexity": 7,
            "infrastructure_needs": 6
        }}
    }},
    "development_timeline": [
        {{
            "phase": "Research & Planning",
            "duration_months": 2,
            "description": "Market research, technical feasibility, architecture design"
        }},
        {{
            "phase": "MVP Development",
            "duration_months": 3,
            "description": "Core features, basic UI, initial AI model"
        }},
        {{
            "phase": "AI Model Training",
            "duration_months": 2,
            "description": "Data collection, model training, validation"
        }},
        {{
            "phase": "Testing & QA",
            "duration_months": 1,
            "description": "Beta testing, bug fixes, performance optimization"
        }},
        {{
            "phase": "Launch & Scaling",
            "duration_months": 2,
            "description": "Production deployment, marketing, user onboarding"
        }}
    ],
    "team_required": [
        {{
            "role": "Backend Engineers",
            "count": 2,
            "description": "API development, database, infrastructure"
        }},
        {{
            "role": "Frontend Engineers",
            "count": 2,
            "description": "Web/mobile UI development"
        }},
        {{
            "role": "AI/ML Engineers",
            "count": 2,
            "description": "Model development, training, optimization"
        }},
        {{
            "role": "Product Manager",
            "count": 1,
            "description": "Product strategy, roadmap, user research"
        }},
        {{
            "role": "Designer",
            "count": 1,
            "description": "UI/UX design, user experience"
        }}
    ],
    "cost_estimate": [
        {{
            "category": "Development",
            "amount": "$250K",
            "amount_value": 250000
        }},
        {{
            "category": "Infrastructure",
            "amount": "$50K/year",
            "amount_value": 50000
        }},
        {{
            "category": "Marketing",
            "amount": "$100K",
            "amount_value": 100000
        }},
        {{
            "category": "Operations",
            "amount": "$75K/year",
            "amount_value": 75000
        }}
    ],
    "total_cost": "$475K first year",
    "gtm_strategy": {{
        "target_channels": ["Channel 1", "Channel 2", "Channel 3"],
        "pricing_strategy": "Detailed pricing strategy",
        "distribution_strategy": "How the product reaches users",
        "partnership_opportunities": ["Partner type 1", "Partner type 2"],
        "summary": "Overall GTM strategy summary"
    }},
    "risks": [
        {{
            "category": "Technical Risk",
            "level": "Medium",
            "description": "Description of the risk",
            "mitigation": "How to mitigate"
        }},
        {{
            "category": "Market Risk",
            "level": "Low",
            "description": "Description",
            "mitigation": "Mitigation strategy"
        }},
        {{
            "category": "Regulatory Risk",
            "level": "Low",
            "description": "Description",
            "mitigation": "Mitigation strategy"
        }},
        {{
            "category": "Competition Risk",
            "level": "Medium",
            "description": "Description",
            "mitigation": "Mitigation strategy"
        }}
    ],
    "startup_score": 7.5,
    "score_breakdown": {{
        "market_size": 8.0,
        "market_growth": 7.5,
        "competition": 6.5,
        "feasibility": 7.0,
        "roi_potential": 8.0,
        "risk": 7.0
    }}
}}

IMPORTANT SCORING RULES:
- startup_score = (market_size * 0.20) + (market_growth * 0.15) + (competition * 0.15) + (feasibility * 0.20) + (roi_potential * 0.20) + (risk * 0.10)
- Each sub-score is out of 10
- Final score is out of 10
- Include at least 3-5 competitors
- Include at least 3 existing solutions
- Include at least 2 SDG impacts
- Be realistic and data-driven

CRITICAL JSON RULES:
- Return ONLY valid JSON. No markdown, no code blocks, no comments.
- Keep ALL string values concise (under 500 characters each). Be specific but brief.
- Do NOT use double quotes inside string values. Use single quotes if needed.
- Escape any special characters properly.
- Do NOT include line breaks inside string values.
"""

CHAT_FOLLOW_UP_PROMPT = """You are a startup advisor AI assistant. You previously analyzed a startup idea and generated a comprehensive report. The user is now asking a follow-up question.

## ORIGINAL STARTUP IDEA
Idea: {idea}
Problem Statement: {problem_statement}

## ANALYSIS REPORT SUMMARY
Industry: {industry}
Market Size (TAM): {tam}
Market Growth (CAGR): {cagr}
Startup Score: {startup_score}/10
Key Opportunity: {opportunity}

## CONVERSATION HISTORY
{chat_history}

## USER'S NEW QUESTION
{question}

---

Provide a helpful, specific, and actionable answer. Reference the original analysis when relevant. Be concise but thorough. Format your response with clear structure using markdown.
"""

GENERATE_SEARCH_QUERIES_PROMPT = """Given the following startup idea details, generate exactly 5 web search queries to gather market intelligence.

Industry: {industry}
Target Users: {target_users}
Technology Type: {technology_type}
Problem: {problem_statement}

Generate queries for:
1. Market size for this industry
2. Top competitors/startups solving this problem
3. Industry growth rate (CAGR)
4. Pricing models in this space
5. Startup landscape and trends

Return ONLY a JSON array of 5 search query strings:
["query1", "query2", "query3", "query4", "query5"]
"""
