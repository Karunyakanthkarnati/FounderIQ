"""API routes for startup idea validation using Firebase Firestore."""
import uuid
import logging
from datetime import datetime
from fastapi import APIRouter, HTTPException
from app.database import get_db
from app.schemas import (
    IdeaInput,
    ChatInput,
    StartupReport,
    ChatResponse,
    ChatMessageOut,
    IdeaListItem,
)
from app.services.analysis_service import run_full_analysis
from app.services.gemini_service import chat_follow_up

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api", tags=["startup"])


def _raise_firebase_http_error(exc: Exception) -> None:
    """Map common Firebase auth/runtime failures to actionable API errors."""
    message = str(exc)
    lowered = message.lower()

    # Common when machine clock is out of sync (iat/exp not in valid timeframe).
    if "invalid_grant" in lowered and "jwt" in lowered:
        raise HTTPException(
            status_code=503,
            detail=(
                "Firebase authentication failed due to JWT timeframe validation. "
                "Sync your system date/time/timezone, restart the backend, and try again. "
                "If it still fails, regenerate Firebase service account key and update "
                "backend/serviceAccountKey.json."
            ),
        )

    # Keep timeout failures explicit so frontend can show a better operator message.
    if "timeout" in lowered and "metadata from plugin failed" in lowered:
        raise HTTPException(
            status_code=503,
            detail=(
                "Firebase metadata/auth request timed out. Check internet access, system clock, "
                "and Firebase service account credentials."
            ),
        )

    raise HTTPException(status_code=500, detail=message)


@router.post("/analyze", response_model=StartupReport)
async def analyze_idea(input_data: IdeaInput):
    """Analyze a startup idea and generate a full feasibility report."""
    try:
        idea_id = str(uuid.uuid4())
        now = datetime.utcnow()

        # Run the full analysis pipeline
        logger.info(f"Starting analysis for: {input_data.idea[:50]}...")
        result = await run_full_analysis(input_data.idea, input_data.problem_statement)

        extracted = result.get("extracted_info", {})
        analysis = result.get("analysis", {})
        web_research = result.get("web_research", {})

        idea_data = {
            "idea": input_data.idea,
            "problem_statement": input_data.problem_statement,
            "industry": extracted.get("industry", ""),
            "target_users": extracted.get("target_users", ""),
            "technology_type": extracted.get("technology_type", ""),
            "business_model": extracted.get("business_model", ""),
            "region": extracted.get("region", ""),
            "problem_category": extracted.get("problem_category", ""),
            "created_at": now,
            "updated_at": now,
        }

        # Extract analysis fields
        market_size = analysis.get("market_size", {})
        market_growth = analysis.get("market_growth", {})
        unit_economics = analysis.get("unit_economics", {})
        complexity = analysis.get("complexity", {})

        total_development_months = sum(
            p.get("duration_months", 0)
            for p in analysis.get("development_timeline", [])
        )

        analysis_id = str(uuid.uuid4())
        analysis_data = {
            "idea_id": idea_id,
            "tam": market_size.get("tam", ""),
            "sam": market_size.get("sam", ""),
            "som": market_size.get("som", ""),
            "tam_value": market_size.get("tam_value", 0),
            "sam_value": market_size.get("sam_value", 0),
            "som_value": market_size.get("som_value", 0),
            "market_size_explanation": market_size.get("explanation", ""),
            "cagr": market_growth.get("cagr", ""),
            "cagr_value": market_growth.get("cagr_value", 0),
            "competitors": analysis.get("competitors", []),
            "existing_solutions": analysis.get("existing_solutions", []),
            "opportunity": analysis.get("opportunity", ""),
            "sdg_impact": analysis.get("sdg_impact", []),
            "cac": unit_economics.get("cac", ""),
            "cac_value": unit_economics.get("cac_value", 0),
            "ltv": unit_economics.get("ltv", ""),
            "ltv_value": unit_economics.get("ltv_value", 0),
            "ltv_cac_ratio": unit_economics.get("ltv_cac_ratio", 0),
            "unit_economics_explanation": unit_economics.get("explanation", ""),
            "complexity_score": complexity.get("complexity_score", 5),
            "complexity_level": complexity.get("complexity_level", ""),
            "complexity_factors": complexity.get("factors", {}),
            "development_timeline": analysis.get("development_timeline", []),
            "total_development_months": total_development_months,
            "team_required": analysis.get("team_required", []),
            "cost_estimate": analysis.get("cost_estimate", []),
            "total_cost": analysis.get("total_cost", ""),
            "gtm_strategy": analysis.get("gtm_strategy", {}),
            "risks": analysis.get("risks", []),
            "startup_score": analysis.get("startup_score", 0),
            "score_breakdown": analysis.get("score_breakdown", {}),
            "web_research_data": web_research.get("raw_data", {}),
            "full_report": analysis,
            "created_at": now,
        }

        # Best-effort persistence: don't fail user-facing analysis when Firebase auth is temporarily broken.
        try:
            db = get_db()
            db.collection("startup_ideas").document(idea_id).set(idea_data)
            db.collection("startup_analyses").document(analysis_id).set(analysis_data)
        except Exception as db_exc:
            logger.warning(
                "Skipping Firestore save due to database/auth error: %s",
                db_exc,
                exc_info=True,
            )

        # Build response
        report = StartupReport(
            idea_id=idea_id,
            idea=input_data.idea,
            problem_statement=input_data.problem_statement,
            extracted_info={
                "industry": idea_data["industry"],
                "target_users": idea_data["target_users"],
                "technology_type": idea_data["technology_type"],
                "business_model": idea_data["business_model"],
                "region": idea_data["region"],
                "problem_category": idea_data["problem_category"],
            },
            market_size=analysis.get("market_size", {}),
            market_growth=analysis.get("market_growth", {}),
            competitors=analysis.get("competitors", []),
            existing_solutions=analysis.get("existing_solutions", []),
            opportunity=analysis.get("opportunity", ""),
            sdg_impact=analysis.get("sdg_impact", []),
            unit_economics=analysis.get("unit_economics", {}),
            complexity=analysis.get("complexity", {}),
            development_timeline=analysis.get("development_timeline", []),
            total_development_months=total_development_months,
            team_required=analysis.get("team_required", []),
            cost_estimate=analysis.get("cost_estimate", []),
            total_cost=analysis.get("total_cost", ""),
            gtm_strategy=analysis.get("gtm_strategy", {}),
            risks=analysis.get("risks", []),
            startup_score=analysis.get("startup_score", 0),
            score_breakdown=analysis.get("score_breakdown", {}),
            web_research_summary=web_research.get("raw_data", {}),
            created_at=now.isoformat(),
        )

        return report

    except Exception as e:
        logger.error(f"Error in analyze_idea: {e}", exc_info=True)
        _raise_firebase_http_error(e)


@router.get("/ideas", response_model=list[IdeaListItem])
async def list_ideas():
    """List all analyzed startup ideas."""
    db = get_db()
    ideas_ref = db.collection("startup_ideas").order_by(
        "created_at", direction="DESCENDING"
    ).stream()

    items = []
    for doc in ideas_ref:
        idea = doc.to_dict()
        idea_id = doc.id

        # Get the score if analysis exists
        analyses = db.collection("startup_analyses").where(
            "idea_id", "==", idea_id
        ).limit(1).stream()
        score = None
        for a_doc in analyses:
            score = a_doc.to_dict().get("startup_score")

        created_at = idea.get("created_at")
        items.append(
            IdeaListItem(
                id=idea_id,
                idea=idea.get("idea", ""),
                problem_statement=idea.get("problem_statement", ""),
                industry=idea.get("industry"),
                startup_score=score,
                created_at=created_at.isoformat() if created_at else "",
            )
        )

    return items


@router.get("/ideas/{idea_id}", response_model=StartupReport)
async def get_idea_report(idea_id: str):
    """Get the full analysis report for a startup idea."""
    db = get_db()

    # Get idea
    idea_doc = db.collection("startup_ideas").document(idea_id).get()
    if not idea_doc.exists:
        raise HTTPException(status_code=404, detail="Idea not found")
    idea = idea_doc.to_dict()

    # Get analysis
    analyses = db.collection("startup_analyses").where(
        "idea_id", "==", idea_id
    ).limit(1).stream()
    analysis_data = None
    for a_doc in analyses:
        analysis_data = a_doc.to_dict()

    if not analysis_data:
        raise HTTPException(status_code=404, detail="Analysis not found")

    full = analysis_data.get("full_report", {})

    created_at = idea.get("created_at")
    report = StartupReport(
        idea_id=idea_id,
        idea=idea.get("idea", ""),
        problem_statement=idea.get("problem_statement", ""),
        extracted_info={
            "industry": idea.get("industry", ""),
            "target_users": idea.get("target_users", ""),
            "technology_type": idea.get("technology_type", ""),
            "business_model": idea.get("business_model", ""),
            "region": idea.get("region", ""),
            "problem_category": idea.get("problem_category", ""),
        },
        market_size=full.get("market_size", {}),
        market_growth=full.get("market_growth", {}),
        competitors=full.get("competitors", []),
        existing_solutions=full.get("existing_solutions", []),
        opportunity=full.get("opportunity", ""),
        sdg_impact=full.get("sdg_impact", []),
        unit_economics=full.get("unit_economics", {}),
        complexity=full.get("complexity", {}),
        development_timeline=full.get("development_timeline", []),
        total_development_months=analysis_data.get("total_development_months", 0),
        team_required=full.get("team_required", []),
        cost_estimate=full.get("cost_estimate", []),
        total_cost=analysis_data.get("total_cost", ""),
        gtm_strategy=full.get("gtm_strategy", {}),
        risks=full.get("risks", []),
        startup_score=analysis_data.get("startup_score", 0),
        score_breakdown=full.get("score_breakdown", {}),
        web_research_summary=analysis_data.get("web_research_data", {}),
        created_at=created_at.isoformat() if created_at else None,
    )

    return report


@router.post("/chat", response_model=ChatResponse)
async def chat_about_idea(input_data: ChatInput):
    """Send a follow-up question about a startup idea."""
    db = get_db()

    # Get idea
    idea_doc = db.collection("startup_ideas").document(input_data.idea_id).get()
    if not idea_doc.exists:
        raise HTTPException(status_code=404, detail="Idea not found")
    idea = idea_doc.to_dict()

    # Get analysis
    analyses = db.collection("startup_analyses").where(
        "idea_id", "==", input_data.idea_id
    ).limit(1).stream()
    analysis_data = None
    for a_doc in analyses:
        analysis_data = a_doc.to_dict()

    # Get chat history
    messages_ref = db.collection("chat_messages").where(
        "idea_id", "==", input_data.idea_id
    ).stream()
    messages = []
    for m_doc in messages_ref:
        m = m_doc.to_dict()
        m["id"] = m_doc.id
        messages.append(m)
    messages.sort(key=lambda x: x.get("created_at") or "")

    # Build chat history string
    history_parts = []
    for msg in messages[-10:]:
        history_parts.append(f"{msg['role'].upper()}: {msg['content']}")
    chat_history = "\n".join(history_parts) if history_parts else "No previous messages."

    now = datetime.utcnow()

    # Save user message
    user_msg_id = str(uuid.uuid4())
    user_msg_data = {
        "idea_id": input_data.idea_id,
        "role": "user",
        "content": input_data.message,
        "created_at": now,
    }
    db.collection("chat_messages").document(user_msg_id).set(user_msg_data)

    # Generate AI response
    reply = await chat_follow_up(
        idea=idea.get("idea", ""),
        problem_statement=idea.get("problem_statement", ""),
        industry=idea.get("industry", ""),
        tam=analysis_data.get("tam", "") if analysis_data else "",
        cagr=analysis_data.get("cagr", "") if analysis_data else "",
        startup_score=analysis_data.get("startup_score", 0) if analysis_data else 0,
        opportunity=analysis_data.get("opportunity", "") if analysis_data else "",
        chat_history=chat_history,
        question=input_data.message,
    )

    # Save assistant message
    assistant_msg_id = str(uuid.uuid4())
    assistant_msg_data = {
        "idea_id": input_data.idea_id,
        "role": "assistant",
        "content": reply,
        "created_at": datetime.utcnow(),
    }
    db.collection("chat_messages").document(assistant_msg_id).set(assistant_msg_data)

    # Get updated messages
    all_messages_ref = db.collection("chat_messages").where(
        "idea_id", "==", input_data.idea_id
    ).stream()

    all_messages_unsorted = []
    for m_doc in all_messages_ref:
        m = m_doc.to_dict()
        ca = m.get("created_at")
        all_messages_unsorted.append(
            ChatMessageOut(
                id=m_doc.id,
                role=m["role"],
                content=m["content"],
                created_at=ca.isoformat() if ca else "",
            )
        )

    all_messages = sorted(all_messages_unsorted, key=lambda x: x.created_at or "")
    return ChatResponse(reply=reply, messages=all_messages)


@router.get("/chat/{idea_id}", response_model=list[ChatMessageOut])
async def get_chat_history(idea_id: str):
    """Get chat history for a startup idea."""
    db = get_db()
    messages_ref = db.collection("chat_messages").where(
        "idea_id", "==", idea_id
    ).stream()

    result = []
    for m_doc in messages_ref:
        m = m_doc.to_dict()
        ca = m.get("created_at")
        result.append(
            ChatMessageOut(
                id=m_doc.id,
                role=m["role"],
                content=m["content"],
                created_at=ca.isoformat() if ca else "",
            )
        )
    result.sort(key=lambda x: x.created_at or "")
    return result


@router.delete("/ideas/{idea_id}")
async def delete_idea(idea_id: str):
    """Delete a startup idea and its analysis."""
    db = get_db()

    # Check idea exists
    idea_doc = db.collection("startup_ideas").document(idea_id).get()
    if not idea_doc.exists:
        raise HTTPException(status_code=404, detail="Idea not found")

    # Delete chat messages
    chat_docs = db.collection("chat_messages").where(
        "idea_id", "==", idea_id
    ).stream()
    for doc in chat_docs:
        doc.reference.delete()

    # Delete analysis
    analysis_docs = db.collection("startup_analyses").where(
        "idea_id", "==", idea_id
    ).stream()
    for doc in analysis_docs:
        doc.reference.delete()

    # Delete idea
    db.collection("startup_ideas").document(idea_id).delete()

    return {"status": "deleted", "id": idea_id}
