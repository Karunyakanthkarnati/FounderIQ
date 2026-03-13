"""
Models are no longer needed with Firestore (schemaless).
Data is stored as dictionaries directly in Firestore collections:

Collections:
  - startup_ideas: { idea, problem_statement, industry, target_users, technology_type,
                     business_model, region, problem_category, created_at, updated_at }
  - startup_analyses: { idea_id, tam, sam, som, tam_value, sam_value, som_value, cagr,
                        cagr_value, market_size_explanation, competitors, existing_solutions,
                        opportunity, sdg_impact, cac, cac_value, ltv, ltv_value, ltv_cac_ratio,
                        unit_economics_explanation, complexity_score, complexity_level,
                        complexity_factors, development_timeline, total_development_months,
                        team_required, cost_estimate, total_cost, gtm_strategy, risks,
                        startup_score, score_breakdown, web_research_data, full_report, created_at }
  - chat_messages: { idea_id, role, content, created_at }
"""
