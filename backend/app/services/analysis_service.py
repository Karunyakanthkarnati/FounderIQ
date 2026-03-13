"""Analysis orchestrator – coordinates Gemini + Firecrawl for full report."""
import logging
from typing import Dict, Any
from app.services.gemini_service import (
    extract_startup_info,
    generate_search_queries,
    analyze_startup,
)
from app.services.firecrawl_service import perform_market_research

logger = logging.getLogger(__name__)


async def run_full_analysis(idea: str, problem_statement: str) -> Dict[str, Any]:
    """
    Orchestrate the full startup analysis pipeline:
    1. Extract structured info from the idea
    2. Generate search queries
    3. Perform web research
    4. Run full Gemini analysis
    """

    # Step 1: Extract structured information
    logger.info("Step 1: Extracting structured information...")
    extracted_info = await extract_startup_info(idea, problem_statement)
    logger.info(f"Extracted info: {extracted_info}")

    # Step 2: Generate search queries
    logger.info("Step 2: Generating search queries...")
    queries = await generate_search_queries(
        industry=extracted_info.get("industry", ""),
        target_users=extracted_info.get("target_users", ""),
        technology_type=extracted_info.get("technology_type", ""),
        problem=problem_statement,
    )
    logger.info(f"Generated {len(queries)} search queries")

    # Step 3: Perform web research
    logger.info("Step 3: Performing web research...")
    research_data = await perform_market_research(
        industry=extracted_info.get("industry", ""),
        target_users=extracted_info.get("target_users", ""),
        technology_type=extracted_info.get("technology_type", ""),
        problem=problem_statement,
        queries=queries,
    )
    logger.info("Web research complete")

    # Step 4: Run full analysis with Gemini
    logger.info("Step 4: Running AI analysis...")
    analysis = await analyze_startup(
        idea=idea,
        problem_statement=problem_statement,
        extracted_info=extracted_info,
        web_research_data=research_data.get("text_summary", "No research data available."),
    )
    logger.info("Analysis complete")

    return {
        "extracted_info": extracted_info,
        "web_research": research_data,
        "analysis": analysis,
    }
