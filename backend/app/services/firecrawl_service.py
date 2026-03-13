"""Firecrawl web research service."""
import json
import logging
import httpx
from typing import List, Dict, Any
from app.config import settings

logger = logging.getLogger(__name__)

FIRECRAWL_SEARCH_URL = "https://api.firecrawl.dev/v1/search"


async def search_web(query: str, limit: int = 3) -> List[Dict[str, Any]]:
    """Perform a single web search using Firecrawl API."""
    try:
        headers = {
            "Authorization": f"Bearer {settings.FIRECRAWL_API_KEY}",
            "Content-Type": "application/json",
        }
        payload = {
            "query": query,
            "limit": limit,
            "scrapeOptions": {
                "formats": ["markdown"],
                "onlyMainContent": True,
            },
        }

        async with httpx.AsyncClient(timeout=30.0) as client:
            response = await client.post(
                FIRECRAWL_SEARCH_URL, json=payload, headers=headers
            )

            if response.status_code == 200:
                data = response.json()
                results = []
                for item in data.get("data", []):
                    results.append(
                        {
                            "title": item.get("title", ""),
                            "url": item.get("url", ""),
                            "content": (item.get("markdown", "") or item.get("description", ""))[:1500],
                        }
                    )
                return results
            else:
                logger.warning(f"Firecrawl search failed: {response.status_code} - {response.text}")
                return []

    except Exception as e:
        logger.error(f"Firecrawl search error: {e}")
        return []


async def perform_market_research(
    industry: str,
    target_users: str,
    technology_type: str,
    problem: str,
    queries: List[str] = None,
) -> Dict[str, Any]:
    """Perform targeted web research using 4-5 queries."""

    if not queries:
        queries = [
            f"{industry} market size 2024 2025",
            f"top startups solving {problem}",
            f"{industry} market CAGR growth rate",
            f"{technology_type} {industry} competitors",
            f"{industry} {target_users} pricing model",
        ]

    all_results = {}
    query_labels = [
        "market_size",
        "competitors",
        "growth_rate",
        "competitor_landscape",
        "pricing_models",
    ]

    for i, query in enumerate(queries[:5]):
        label = query_labels[i] if i < len(query_labels) else f"query_{i}"
        logger.info(f"Searching: {query}")
        results = await search_web(query, limit=3)
        all_results[label] = {
            "query": query,
            "results": results,
        }

    # Create a summary
    research_summary = {
        "queries_performed": len(queries),
        "raw_data": all_results,
        "text_summary": _build_text_summary(all_results),
    }

    return research_summary


def _build_text_summary(results: Dict[str, Any]) -> str:
    """Build a text summary from search results for feeding into Gemini."""
    summary_parts = []

    for label, data in results.items():
        query = data.get("query", "")
        items = data.get("results", [])

        summary_parts.append(f"\n### {label.replace('_', ' ').title()}")
        summary_parts.append(f"Query: {query}")

        if items:
            for item in items:
                title = item.get("title", "No title")
                content = item.get("content", "")
                if content:
                    # Truncate to keep context manageable
                    content = content[:800]
                summary_parts.append(f"\n**{title}**\n{content}")
        else:
            summary_parts.append("No results found.")

    return "\n".join(summary_parts)
