from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from datetime import datetime


# ---------- Request Schemas ----------
class IdeaInput(BaseModel):
    idea: str = Field(..., min_length=5, description="The startup idea")
    problem_statement: str = Field(..., min_length=10, description="The problem being solved")


class ChatInput(BaseModel):
    idea_id: str
    message: str


# ---------- Extracted Info ----------
class ExtractedInfo(BaseModel):
    industry: str = ""
    target_users: str = ""
    technology_type: str = ""
    business_model: str = ""
    region: str = ""
    problem_category: str = ""


# ---------- Market ----------
class MarketSize(BaseModel):
    tam: str = ""
    sam: str = ""
    som: str = ""
    tam_value: float = 0
    sam_value: float = 0
    som_value: float = 0
    explanation: str = ""


class MarketGrowth(BaseModel):
    cagr: str = ""
    cagr_value: float = 0
    explanation: str = ""


# ---------- Competitors ----------
class Competitor(BaseModel):
    name: str = ""
    description: str = ""
    pricing_model: str = ""
    key_features: List[str] = []
    funding_stage: str = ""
    strengths: str = ""
    weaknesses: str = ""


# ---------- Existing Solutions ----------
class ExistingSolution(BaseModel):
    name: str = ""
    strength: str = ""
    drawback: str = ""


# ---------- SDG Impact ----------
class SDGImpact(BaseModel):
    sdg_number: int = 0
    sdg_title: str = ""
    impact_level: str = ""
    reason: str = ""


# ---------- Unit Economics ----------
class UnitEconomics(BaseModel):
    cac: str = ""
    cac_value: float = 0
    ltv: str = ""
    ltv_value: float = 0
    ltv_cac_ratio: float = 0
    interpretation: str = ""
    explanation: str = ""


# ---------- Development ----------
class ComplexityAnalysis(BaseModel):
    complexity_score: int = 5
    complexity_level: str = ""
    factors: Dict[str, int] = {}


class TimelinePhase(BaseModel):
    phase: str = ""
    duration_months: int = 0
    description: str = ""


class TeamMember(BaseModel):
    role: str = ""
    count: int = 0
    description: str = ""


class CostBreakdown(BaseModel):
    category: str = ""
    amount: str = ""
    amount_value: float = 0


# ---------- GTM ----------
class GTMStrategy(BaseModel):
    target_channels: List[str] = []
    pricing_strategy: str = ""
    distribution_strategy: str = ""
    partnership_opportunities: List[str] = []
    summary: str = ""


# ---------- Risks ----------
class RiskItem(BaseModel):
    category: str = ""
    level: str = ""
    description: str = ""
    mitigation: str = ""


# ---------- Startup Score ----------
class ScoreBreakdown(BaseModel):
    market_size: float = 0
    market_growth: float = 0
    competition: float = 0
    feasibility: float = 0
    roi_potential: float = 0
    risk: float = 0


# ---------- Full Report ----------
class StartupReport(BaseModel):
    idea_id: str = ""
    idea: str = ""
    problem_statement: str = ""
    extracted_info: ExtractedInfo = ExtractedInfo()
    market_size: MarketSize = MarketSize()
    market_growth: MarketGrowth = MarketGrowth()
    competitors: List[Competitor] = []
    existing_solutions: List[ExistingSolution] = []
    opportunity: str = ""
    sdg_impact: List[SDGImpact] = []
    unit_economics: UnitEconomics = UnitEconomics()
    complexity: ComplexityAnalysis = ComplexityAnalysis()
    development_timeline: List[TimelinePhase] = []
    total_development_months: int = 0
    team_required: List[TeamMember] = []
    cost_estimate: List[CostBreakdown] = []
    total_cost: str = ""
    gtm_strategy: GTMStrategy = GTMStrategy()
    risks: List[RiskItem] = []
    startup_score: float = 0
    score_breakdown: ScoreBreakdown = ScoreBreakdown()
    web_research_summary: Dict[str, Any] = {}
    created_at: Optional[str] = None


# ---------- Chat ----------
class ChatMessageOut(BaseModel):
    id: str
    role: str
    content: str
    created_at: str


class ChatResponse(BaseModel):
    reply: str
    messages: List[ChatMessageOut] = []


# ---------- API Responses ----------
class IdeaListItem(BaseModel):
    id: str
    idea: str
    problem_statement: str
    industry: Optional[str] = None
    startup_score: Optional[float] = None
    created_at: str
