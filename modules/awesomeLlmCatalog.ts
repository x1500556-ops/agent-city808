/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type AwesomeCategory =
  | "Agent Skills"
  | "Coding Agent Plugins"
  | "Standalone Apps & Tools"
  | "Starter AI Agents"
  | "Advanced AI Agents"
  | "Always-on Agents"
  | "Multi-agent Teams"
  | "Voice AI Agents"
  | "Generative UI"
  | "Autonomous Game Agents"
  | "MCP AI Agents"
  | "RAG Pipelines"
  | "Memory & Chat with X"
  | "Optimization, Fine-tuning & Courses";

export interface AwesomeLlmApp {
  id: string;
  name: string;
  category: AwesomeCategory;
  summary: string;
  models: string;
  runCommand: string;
  repoUrl: string;
  featured?: boolean;
  external?: boolean;
}

const REPO_BASE = "https://github.com/Shubhamsaboo/awesome-llm-apps";

function entry(
  id: string,
  name: string,
  category: AwesomeCategory,
  summary: string,
  models: string,
  path: string,
  options?: { featured?: boolean; cli?: string; external?: boolean }
): AwesomeLlmApp {
  const repoUrl = path.startsWith("http") ? path : `${REPO_BASE}/tree/main/${path}`;
  const runCommand =
    options?.cli ??
    `git clone ${REPO_BASE}.git && cd awesome-llm-apps/${path} && pip install -r requirements.txt`;
  return {
    id,
    name,
    category,
    summary,
    models,
    runCommand,
    repoUrl,
    featured: options?.featured,
    external: options?.external,
  };
}

export const AWESOME_CATEGORIES: AwesomeCategory[] = [
  "Agent Skills",
  "Coding Agent Plugins",
  "Standalone Apps & Tools",
  "Starter AI Agents",
  "Advanced AI Agents",
  "Always-on Agents",
  "Multi-agent Teams",
  "Voice AI Agents",
  "Generative UI",
  "Autonomous Game Agents",
  "MCP AI Agents",
  "RAG Pipelines",
  "Memory & Chat with X",
  "Optimization, Fine-tuning & Courses",
];

export const AWESOME_LLM_APPS: AwesomeLlmApp[] = [
  // Agent Skills
  entry(
    "project-graveyard",
    "Project Graveyard",
    "Agent Skills",
    "Finds every side project you abandoned, diagnoses why it stalled, and helps finish the one worth reviving.",
    "Claude Code / Codex / Cursor",
    "agent_skills/project-graveyard",
    {
      featured: true,
      cli: `npx skills add ${REPO_BASE}/tree/main/agent_skills/project-graveyard`,
    }
  ),
  entry(
    "first-reader",
    "First Reader",
    "Agent Skills",
    "Simulates real readers going through your draft and reports where they lose interest or stop reading without rewriting.",
    "Claude Code / Codex / Cursor",
    "agent_skills/first-reader",
    { cli: `npx skills add ${REPO_BASE}/tree/main/agent_skills/first-reader` }
  ),
  entry(
    "scope-creep-detector",
    "Scope Creep Detector",
    "Agent Skills",
    "Checks whether a diff grew beyond its stated intent and recommends what to keep, split, or justify.",
    "Claude Code / Codex / Cursor",
    "agent_skills/scope-creep-detector",
    { cli: `npx skills add ${REPO_BASE}/tree/main/agent_skills/scope-creep-detector` }
  ),
  entry(
    "commit-archaeologist",
    "Commit Archaeologist",
    "Agent Skills",
    "Reconstructs why a file or code region exists from its introducing commit, co-changes, and intent clues.",
    "Claude Code / Codex / Cursor",
    "agent_skills/commit-archaeologist",
    { cli: `npx skills add ${REPO_BASE}/tree/main/agent_skills/commit-archaeologist` }
  ),
  entry(
    "dependency-doctor",
    "Dependency Doctor",
    "Agent Skills",
    "Audits manifests for stdlib pins, obsolete backports, unpinned entries, duplicate constraints, and yanked releases.",
    "Claude Code / Codex / Cursor",
    "agent_skills/dependency-doctor",
    { cli: `npx skills add ${REPO_BASE}/tree/main/agent_skills/dependency-doctor` }
  ),
  entry(
    "advisor-orchestrator-worker",
    "Advisor Orchestrator Worker",
    "Agent Skills",
    "Meta Loop pairing an advisor model, orchestrator, and fast worker across multi-step engineering tasks.",
    "Claude / GPT / Gemini",
    "agent_skills/advisor-orchestrator-worker",
    { cli: `npx skills add ${REPO_BASE}/tree/main/agent_skills/advisor-orchestrator-worker` }
  ),
  entry(
    "thinking-out-loud",
    "Thinking Out Loud",
    "Agent Skills",
    "Echoes a voice ramble back as a scannable brief with model guesses quarantined and reversals flagged.",
    "Claude Code / Gemini",
    "agent_skills/thinking-out-loud",
    { cli: `npx skills add ${REPO_BASE}/tree/main/agent_skills/thinking-out-loud` }
  ),
  entry(
    "notary",
    "Notary",
    "Agent Skills",
    "Requires your agent to attach a checkable receipt for every number it reports so stale or invented figures never slip in.",
    "Claude Code / Codex / Cursor",
    "agent_skills/notary",
    { cli: `npx skills add ${REPO_BASE}/tree/main/agent_skills/notary` }
  ),
  entry(
    "shift-brief",
    "Shift Brief",
    "Agent Skills",
    "Packages a sub-task as a self-contained handoff bundle checked for missing files and leaked secrets.",
    "Claude Code / Codex / Cursor",
    "agent_skills/shift-brief",
    { cli: `npx skills add ${REPO_BASE}/tree/main/agent_skills/shift-brief` }
  ),
  entry(
    "self-improving-skills",
    "Self-Improving Agent Skills",
    "Agent Skills",
    "Skills that rewrite and optimize themselves automatically against eval gates using Gemini and ADK.",
    "Gemini / Google ADK",
    "agent_skills/self-improving-skills",
    {
      featured: true,
      cli: `npx skills add ${REPO_BASE}/tree/main/agent_skills/self-improving-skills`,
    }
  ),
  entry(
    "arabic-text-doctor",
    "Arabic Text Doctor",
    "Agent Skills",
    "Detects PDF presentation forms, lookalike letters, tatweel, and bidi control issues, applying only safe mechanical fixes.",
    "Claude Code / Codex",
    "agent_skills/arabic-text-doctor",
    { cli: `npx skills add ${REPO_BASE}/tree/main/agent_skills/arabic-text-doctor` }
  ),

  // Coding Agent Plugins
  entry(
    "open-capture",
    "Open Capture",
    "Coding Agent Plugins",
    "Lets your coding agent record UI changes into crisp demo videos or Before/After comparisons with privacy redactions.",
    "Antigravity / Claude Code / Codex / Cursor",
    "plugins/open-capture",
    { cli: `npx skills add ${REPO_BASE}/tree/main/plugins/open-capture` }
  ),

  // Standalone Apps & Tools
  entry(
    "excaliflow",
    "ExcaliFlow",
    "Standalone Apps & Tools",
    "Hand-drawn diagrams with live animated flows as a standalone studio or interactive MCP App.",
    "MCP Apps / Web",
    "standalone_apps/excaliflow"
  ),
  entry(
    "needle",
    "Needle",
    "Standalone Apps & Tools",
    "Search webpages by meaning and highlight the strongest source sentence via a TypeSafe Jev Chrome extension.",
    "TypeSafe Jev / Browser",
    "standalone_apps/needle"
  ),
  entry(
    "ripple",
    "Ripple",
    "Standalone Apps & Tools",
    "Change one thing and find related inconsistencies and suggested fixes as you edit a Google Doc.",
    "TypeSafe Jev / Gemini",
    "standalone_apps/ripple"
  ),
  entry(
    "take-back-your-tv",
    "Take Back Your TV",
    "Standalone Apps & Tools",
    "Swaps your smart TV's ad-filled home screen for your own personal photos using a single local configuration file.",
    "Local / Smart TV",
    "standalone_apps/take-back-your-tv"
  ),

  // Starter AI Agents
  entry(
    "ai-blog-to-podcast",
    "AI Blog to Podcast Agent",
    "Starter AI Agents",
    "Turn any blog URL into a narrated audio podcast episode.",
    "OpenAI / ElevenLabs",
    "starter_ai_agents/ai_blog_to_podcast_agent"
  ),
  entry(
    "ai-breakup-recovery",
    "AI Breakup Recovery Agent",
    "Starter AI Agents",
    "A multi-perspective support team that guides users calmly through post-breakup recovery.",
    "Gemini / Agno",
    "starter_ai_agents/ai_breakup_recovery_agent"
  ),
  entry(
    "ai-data-analysis",
    "AI Data Analysis Agent",
    "Starter AI Agents",
    "Ask questions of any CSV or Excel file in plain English with automatic chart & query generation.",
    "GPT / DuckDB",
    "starter_ai_agents/ai_data_analysis_agent"
  ),
  entry(
    "ai-medical-imaging",
    "AI Medical Imaging Agent",
    "Starter AI Agents",
    "Structured diagnostic explanation of X-rays and medical scans with multimodal vision.",
    "Gemini",
    "starter_ai_agents/ai_medical_imaging_agent"
  ),
  entry(
    "ai-meme-generator",
    "AI Meme Generator Agent (Browser)",
    "Starter AI Agents",
    "Creates memes by driving a real browser session rather than calling an image generation API.",
    "Browser Automation / LLM",
    "starter_ai_agents/ai_meme_generator_agent_browseruse"
  ),
  entry(
    "ai-music-generator",
    "AI Music Generator Agent",
    "Starter AI Agents",
    "Prompt in, generated MP3 audio track out.",
    "ModelsLab / OpenAI",
    "starter_ai_agents/ai_music_generator_agent"
  ),
  entry(
    "ai-travel-agent",
    "AI Travel Agent (Local & Cloud)",
    "Starter AI Agents",
    "Builds personalized day-by-day travel itineraries using cloud LLMs or local models.",
    "GPT / Llama / Ollama",
    "starter_ai_agents/ai_travel_agent"
  ),
  entry(
    "ai-x402-paying-agent",
    "AI x402 Paying Agent",
    "Starter AI Agents",
    "An agent with a built-in wallet that pays per-call for external data without static API keys.",
    "x402 / Wallet",
    "starter_ai_agents/ai_x402_paying_agent"
  ),
  entry(
    "gemini-multimodal-agent",
    "Gemini Multimodal Agent",
    "Starter AI Agents",
    "Combines video understanding and live web search inside one starter agent.",
    "Gemini",
    "starter_ai_agents/gemini_multimodal_agent_demo"
  ),
  entry(
    "mixture-of-agents",
    "Mixture of Agents",
    "Starter AI Agents",
    "Queries multiple LLMs in parallel and synthesizes the strongest aggregated response.",
    "Together / Open-Source LLMs",
    "starter_ai_agents/mixture_of_agents"
  ),
  entry(
    "xai-finance-agent",
    "xAI Finance Agent",
    "Starter AI Agents",
    "Real-time stock analysis and fundamentals powered by Grok.",
    "Grok (xAI)",
    "starter_ai_agents/xai_finance_agent"
  ),
  entry(
    "openai-research-agent",
    "OpenAI Research Agent",
    "Starter AI Agents",
    "Multi-agent topic research built on the OpenAI Agents SDK.",
    "OpenAI Agents SDK",
    "starter_ai_agents/openai_research_agent"
  ),
  entry(
    "web-scraping-ai-agent",
    "Web Scraping AI Agent",
    "Starter AI Agents",
    "Describe what structured data to extract and the agent scrapes target pages cleanly.",
    "ScrapeGraphAI / GPT / Llama",
    "starter_ai_agents/web_scrapping_ai_agent"
  ),

  // Advanced AI Agents
  entry(
    "ai-home-renovation",
    "AI Home Renovation Agent",
    "Advanced AI Agents",
    "Upload room photos to generate a structured renovation plan and photorealistic renders.",
    "Gemini / Nano Banana Pro",
    "advanced_ai_agents/single_agent_apps/ai_home_renovation_agent"
  ),
  entry(
    "devpulse-ai",
    "DevPulse AI — Signal Intelligence",
    "Advanced AI Agents",
    "Aggregates and scores technical signals into a concise daily engineering intelligence digest.",
    "Multi-Agent / LLM",
    "advanced_ai_agents/multi_agent_apps/devpulse_ai"
  ),
  entry(
    "ai-deep-research",
    "AI Deep Research Agent",
    "Advanced AI Agents",
    "Comprehensive web research combining the OpenAI Agents SDK and Firecrawl.",
    "OpenAI Agents SDK / Firecrawl",
    "advanced_ai_agents/single_agent_apps/ai_deep_research_agent"
  ),
  entry(
    "ai-vc-due-diligence",
    "AI VC Due Diligence Agent Team",
    "Advanced AI Agents",
    "Multi-agent startup investment memo, market sizing, and risk analysis.",
    "Gemini",
    "advanced_ai_agents/multi_agent_apps/agent_teams/ai_vc_due_diligence_agent_team"
  ),
  entry(
    "ai-research-planner",
    "AI Research Planner & Executor",
    "Advanced AI Agents",
    "Multi-phase research with stateful conversations and generated visual briefs via Interactions API.",
    "Google Interactions API",
    "advanced_ai_agents/single_agent_apps/ai_research_planner_executor"
  ),
  entry(
    "ai-consultant-agent",
    "AI Consultant Agent",
    "Advanced AI Agents",
    "Market analysis and strategy recommendations grounded in live web research.",
    "Claude / Web Search",
    "advanced_ai_agents/single_agent_apps/ai_consultant_agent"
  ),
  entry(
    "ai-system-architect",
    "AI System Architect Agent",
    "Advanced AI Agents",
    "Produces system architecture reviews pairing DeepSeek R1 reasoning with Claude.",
    "DeepSeek R1 + Claude",
    "advanced_ai_agents/single_agent_apps/ai_system_architect_r1"
  ),
  entry(
    "ai-financial-coach",
    "AI Financial Coach Agent",
    "Advanced AI Agents",
    "Personalized budget, debt payoff, and savings planning from real account inputs.",
    "Google ADK / Gemini",
    "advanced_ai_agents/single_agent_apps/ai_financial_coach_agent"
  ),
  entry(
    "ai-movie-production",
    "AI Movie Production Agent",
    "Advanced AI Agents",
    "Generates script drafts, scene breakdowns, and casting concepts from a one-line premise.",
    "GPT / Agno",
    "advanced_ai_agents/single_agent_apps/ai_movie_production_agent"
  ),
  entry(
    "ai-investment-agent",
    "AI Investment Agent",
    "Advanced AI Agents",
    "Produces side-by-side stock comparison reports backed by Yahoo Finance data.",
    "GPT / Yahoo Finance",
    "advanced_ai_agents/single_agent_apps/ai_investment_agent"
  ),
  entry(
    "earnings-call-analyst",
    "Earnings Call Analyst Agent",
    "Advanced AI Agents",
    "Turns YouTube earnings calls into a playback-synced financial analyst workspace.",
    "Gemini / YouTube",
    "advanced_ai_agents/single_agent_apps/earnings_call_analyst"
  ),
  entry(
    "ai-health-fitness",
    "AI Health & Fitness Agent",
    "Advanced AI Agents",
    "Builds tailored diet and training plans aligned to your personal goals.",
    "Gemini / Agno",
    "advanced_ai_agents/single_agent_apps/ai_health_fitness_agent"
  ),
  entry(
    "ai-product-launch",
    "AI Product Launch Intelligence Agent",
    "Advanced AI Agents",
    "Go-to-market intelligence tracking competitor positioning and launch signals.",
    "Firecrawl / LLM",
    "advanced_ai_agents/single_agent_apps/ai_product_launch_intelligence_agent"
  ),
  entry(
    "ai-fraud-investigation",
    "AI Fraud Investigation Agent",
    "Advanced AI Agents",
    "Cross-references public records and inspections to flag facilities that do not add up.",
    "Public Records / Multi-Step",
    "advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent",
    { featured: true }
  ),
  entry(
    "ai-journalist",
    "AI Journalist Agent",
    "Advanced AI Agents",
    "Researches, drafts, and edits long-form articles on any assigned beat.",
    "GPT / SerpAPI",
    "advanced_ai_agents/single_agent_apps/ai_journalist_agent"
  ),
  entry(
    "ai-mental-wellbeing",
    "AI Mental Wellbeing Agent",
    "Advanced AI Agents",
    "Coordinated multi-agent support workflows for reflection and stress management plans.",
    "AutoGen / GPT",
    "advanced_ai_agents/multi_agent_apps/ai_mental_wellbeing_agent"
  ),
  entry(
    "ai-meeting-agent",
    "AI Meeting Agent",
    "Advanced AI Agents",
    "Prepares context, industry background, and strategy briefs before you step into a meeting.",
    "CrewAI / GPT",
    "advanced_ai_agents/single_agent_apps/ai_meeting_agent"
  ),
  entry(
    "ai-self-evolving",
    "AI Self-Evolving Agent",
    "Advanced AI Agents",
    "Agents that iteratively refine their own prompt and tool workflows using EvoAgentX.",
    "EvoAgentX",
    "advanced_ai_agents/single_agent_apps/ai_self_evolving_agent"
  ),
  entry(
    "ai-sales-intelligence",
    "AI Sales Intelligence Agent Team",
    "Advanced AI Agents",
    "Generates competitive sales battle cards in real time from public company signals.",
    "Multi-Agent / Web",
    "advanced_ai_agents/multi_agent_apps/agent_teams/ai_sales_intelligence_agent_team"
  ),
  entry(
    "ai-social-media-podcast",
    "AI Social Media News & Podcast Agent",
    "Advanced AI Agents",
    "Curates trusted feeds into concise daily briefs and generated audio podcasts.",
    "Firecrawl / TTS",
    "advanced_ai_agents/single_agent_apps/ai_social_media_news_podcast_agent"
  ),
  entry(
    "openwork",
    "Openwork — Open Browser Automation",
    "Advanced AI Agents",
    "Open-source desktop/browser agent that operates a real browser directly.",
    "Open-Source Browser Agent",
    "advanced_ai_agents/single_agent_apps/openwork",
    { external: true }
  ),
  entry(
    "trust-gated-research",
    "Trust-Gated Multi-Agent Research Team",
    "Advanced AI Agents",
    "Every agent action is verified and recorded in a tamper-evident hash-chained audit trail.",
    "Hash-Chained Audit / LLM",
    "advanced_ai_agents/multi_agent_apps/trust_gated_research_team"
  ),

  // Always-on Agents
  entry(
    "hn-briefing-agent",
    "Always-on Hacker News Briefing Agent",
    "Always-on Agents",
    "Scheduled scout that reads Hacker News overnight and ships a ranked daily brief.",
    "Scheduled Scout / Slack / Email",
    "always_on_agents/hn_briefing_agent",
    { featured: true }
  ),
  entry(
    "release-radar-agent",
    "Release Radar Agent",
    "Always-on Agents",
    "Monitors dependency releases and alerts you to breaking, deprecated, and security updates.",
    "Scheduled Watcher / GitHub",
    "always_on_agents/release_radar_agent"
  ),

  // Multi-agent Teams
  entry(
    "ai-competitor-intelligence",
    "AI Competitor Intelligence Team",
    "Multi-agent Teams",
    "Structured competitor teardowns built directly from live company websites.",
    "Firecrawl / Agno",
    "advanced_ai_agents/multi_agent_apps/agent_teams/ai_competitor_intelligence_agent_team"
  ),
  entry(
    "ai-finance-agent-team",
    "AI Finance Agent Team",
    "Multi-agent Teams",
    "A multi-agent financial research desk in 20 lines of Python.",
    "Agno / YFinance",
    "advanced_ai_agents/multi_agent_apps/agent_teams/ai_finance_agent_team"
  ),
  entry(
    "ai-game-design-team",
    "AI Game Design Agent Team",
    "Multi-agent Teams",
    "Collaborative design swarm generating lore, mechanics, and level concepts.",
    "Agno / GPT",
    "advanced_ai_agents/multi_agent_apps/agent_teams/ai_game_design_agent_team"
  ),
  entry(
    "ag2-adaptive-research",
    "AG2 Adaptive Research Team",
    "Multi-agent Teams",
    "Agent teamwork with dynamic routing and fallback built on AG2.",
    "AG2",
    "advanced_ai_agents/multi_agent_apps/agent_teams/ag2_adaptive_research_team"
  ),
  entry(
    "ai-legal-team",
    "AI Legal Agent Team (Cloud & Local)",
    "Multi-agent Teams",
    "Contract review, legal research, and risk summary using cloud or local Qwen/Llama models.",
    "Llama / Qwen / GPT",
    "advanced_ai_agents/multi_agent_apps/agent_teams/ai_legal_agent_team"
  ),
  entry(
    "ai-recruitment-team",
    "AI Recruitment Agent Team",
    "Multi-agent Teams",
    "End-to-end resume screening, candidate fit scoring, and interview scheduling.",
    "GPT / Multi-Agent",
    "advanced_ai_agents/multi_agent_apps/agent_teams/ai_recruitment_agent_team"
  ),
  entry(
    "ai-real-estate-team",
    "AI Real Estate Agent Team",
    "Multi-agent Teams",
    "Property search, neighborhood market comparison, and buyer recommendations.",
    "Firecrawl / Agno",
    "advanced_ai_agents/multi_agent_apps/agent_teams/ai_real_estate_agent_team"
  ),
  entry(
    "ai-services-agency",
    "AI Services Agency (CrewAI)",
    "Multi-agent Teams",
    "Digital agency crew that scopes, architects, and plans software builds.",
    "CrewAI",
    "advanced_ai_agents/multi_agent_apps/agent_teams/ai_services_agency"
  ),
  entry(
    "ai-teaching-team",
    "AI Teaching Agent Team",
    "Multi-agent Teams",
    "Four specialist teaching agents creating a complete structured learning path.",
    "Agno / GPT",
    "advanced_ai_agents/multi_agent_apps/agent_teams/ai_teaching_agent_team"
  ),
  entry(
    "multimodal-coding-team",
    "Multimodal Coding Agent Team",
    "Multi-agent Teams",
    "Snap a photo of a coding problem and receive a sandbox-verified solution.",
    "Gemini / E2B Sandbox",
    "advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_coding_agent_team"
  ),
  entry(
    "multimodal-design-team",
    "Multimodal Design Agent Team",
    "Multi-agent Teams",
    "Visual design critiques from a Gemini-powered panel of UX, visual, and accessibility reviewers.",
    "Gemini Vision",
    "advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_design_agent_team"
  ),
  entry(
    "multimodal-uiux-feedback",
    "Multimodal UI/UX Feedback Team",
    "Multi-agent Teams",
    "Critiques a landing page screenshot and generates an improved visual redesign.",
    "Gemini / Nano Banana",
    "advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_uiux_feedback_agent_team"
  ),
  entry(
    "ai-travel-planner-team",
    "AI Travel Planner Agent Team",
    "Multi-agent Teams",
    "Complete trip itinerary crafted by specialist research, routing, and budget agents.",
    "CrewAI / Google Maps",
    "advanced_ai_agents/multi_agent_apps/agent_teams/ai_travel_planner_agent_team"
  ),
  entry(
    "llm-panel-team",
    "LLM Panel Agent Team",
    "Multi-agent Teams",
    "Three frontier vendors review the same diff blind and debate fixes anonymously.",
    "Claude / GPT / Gemini",
    "advanced_ai_agents/multi_agent_apps/agent_teams/llm_panel_agent_team"
  ),
  entry(
    "openbot-pr-review",
    "OpenBot Proactive AI PR Review Team",
    "Multi-agent Teams",
    "Google ADK team on Gemini that clones and tests every new repo pull request automatically.",
    "Google ADK / Gemini",
    "advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_openbot",
    { featured: true }
  ),

  // Voice AI Agents
  entry(
    "ai-audio-tour",
    "AI Audio Tour Agent",
    "Voice AI Agents",
    "Self-guided walking audio tours adapted to your location, interests, and pace.",
    "OpenAI / TTS",
    "voice_ai_agents/ai_audio_tour_agent"
  ),
  entry(
    "customer-support-voice",
    "Customer Support Voice Agent",
    "Voice AI Agents",
    "Real-time voice answers grounded directly in your product documentation.",
    "Firecrawl / Qdrant / TTS",
    "voice_ai_agents/customer_support_voice_agent"
  ),
  entry(
    "insurance-claim-live",
    "Insurance Claim Live Agent Team",
    "Voice AI Agents",
    "Real-time voice claim intake on Gemini Live that inspects damage via webcam and logs a field notebook.",
    "Gemini Live",
    "voice_ai_agents/insurance_claim_live_agent_team",
    { featured: true }
  ),
  entry(
    "voice-rag-openai",
    "Voice RAG Agent (OpenAI SDK)",
    "Voice AI Agents",
    "Ask your PDF documents questions out loud and hear grounded spoken answers.",
    "OpenAI Agents SDK / Voice",
    "voice_ai_agents/voice_rag_openaisdk"
  ),
  entry(
    "opensource-voice-dictation",
    "OpenSource Voice Dictation Agent",
    "Voice AI Agents",
    "Open-source voice dictation clone that types wherever your cursor sits.",
    "Local Whisper / LLM",
    "voice_ai_agents/opensource_voice_dictation",
    { external: true }
  ),

  // Generative UI
  entry(
    "generative-ui-starter",
    "Generative UI Starter Project",
    "Generative UI",
    "Chat-driven kanban board where user and agent manipulate live interactive UI together.",
    "CopilotKit / React",
    "generative_ui/generative_ui_starter"
  ),
  entry(
    "ai-dashboard-canvas",
    "AI Dashboard Canvas Agent",
    "Generative UI",
    "Describe a dashboard in chat and live interactive charts assemble on canvas.",
    "React / LLM",
    "generative_ui/ai_dashboard_canvas_agent"
  ),
  entry(
    "ai-mcp-app-builder",
    "AI MCP App Builder",
    "Generative UI",
    "Describe an MCP app and receive a live sandboxed interactive instance.",
    "MCP Apps / Sandbox",
    "generative_ui/ai_mcp_app_builder"
  ),
  entry(
    "mcp-apps-showcase",
    "MCP Apps Generative UI Showcase",
    "Generative UI",
    "MCP servers that render real interactive UI panels including live flight search.",
    "MCP Apps",
    "generative_ui/mcp_apps_showcase"
  ),
  entry(
    "ai-shadcn-generator",
    "AI Shadcn Component Generator",
    "Generative UI",
    "Generate clean, production-ready UI components from conversational prompts.",
    "React / Tailwind",
    "generative_ui/ai_shadcn_component_generator"
  ),

  // Autonomous Game Agents
  entry(
    "droid808-supersonic-bot",
    "Droid808 Voice Runner (Built-In)",
    "Autonomous Game Agents",
    "Voice-controlled Android Bot jetpack runner integrated directly into this workspace via Sxlone Bridge.",
    "Web Audio API / Canvas",
    "components/GameCanvas.tsx"
  ),
  entry(
    "ai-3d-pygame-agent",
    "AI 3D Pygame Agent",
    "Autonomous Game Agents",
    "DeepSeek R1 authors 3D PyGame code while browser agents execute and verify it live.",
    "DeepSeek R1",
    "autonomous_game_playing_agents/ai_3d_pygame_agent"
  ),
  entry(
    "ai-chess-agent",
    "AI Chess Agent",
    "Autonomous Game Agents",
    "Agent White vs Agent Black with legal move validation and strategic commentary.",
    "AutoGen / Chess",
    "autonomous_game_playing_agents/ai_chess_agent"
  ),
  entry(
    "ai-tic-tac-toe",
    "AI Tic-Tac-Toe Agent",
    "Autonomous Game Agents",
    "Two distinct LLMs battle move-by-move with turn-by-turn reasoning logs.",
    "GPT / Claude / Llama",
    "autonomous_game_playing_agents/ai_tic_tac_toe_agent"
  ),

  // MCP AI Agents
  entry(
    "browser-mcp-agent",
    "Browser MCP Agent",
    "MCP AI Agents",
    "Drive a real browser using natural language over Model Context Protocol.",
    "MCP / Playwright",
    "mcp_ai_agents/browser_mcp_agent"
  ),
  entry(
    "github-mcp-agent",
    "GitHub MCP Agent",
    "MCP AI Agents",
    "Explore, inspect, and analyze any GitHub repository in plain English.",
    "MCP / GitHub",
    "mcp_ai_agents/github_mcp_agent"
  ),
  entry(
    "notion-mcp-agent",
    "Notion MCP Agent",
    "MCP AI Agents",
    "Query and update Notion workspaces directly from the terminal.",
    "MCP / Notion",
    "mcp_ai_agents/notion_mcp_agent"
  ),
  entry(
    "travel-planner-mcp",
    "AI Travel Planner MCP Agent",
    "MCP AI Agents",
    "Itineraries built on live Airbnb and Google Maps MCP servers.",
    "MCP / Airbnb / Maps",
    "mcp_ai_agents/ai_travel_planner_mcp_agent_team"
  ),
  entry(
    "multi-mcp-router",
    "Multi-MCP Agent Router",
    "MCP AI Agents",
    "Routes requests across specialist agents, each wired to its own MCP server.",
    "MCP / Multi-Server",
    "mcp_ai_agents/multi_mcp_agent_router"
  ),
  entry(
    "openai-remote-mcp",
    "OpenAI Remote MCP Tool Bridge",
    "MCP AI Agents",
    "Connects OpenAI tool calling directly to remote hosted MCP servers.",
    "OpenAI / Remote MCP",
    "mcp_ai_agents/openai_remote_mcp_bridge"
  ),
  entry(
    "dependency-upgrade-advisor",
    "Dependency Upgrade Advisor",
    "MCP AI Agents",
    "Checks what an upgrade breaks across library docs and GitHub repos over MCP.",
    "MCP / GitHub",
    "mcp_ai_agents/dependency_upgrade_advisor"
  ),

  // RAG Pipelines
  entry(
    "agentic-rag-embedding-gemma",
    "Agentic RAG with EmbeddingGemma",
    "RAG Pipelines",
    "Fully local agentic retrieval pipeline powered by EmbeddingGemma and Llama 3.2.",
    "EmbeddingGemma / Llama 3.2",
    "rag_tutorials/agentic_rag_embedding_gemma"
  ),
  entry(
    "agentic-rag-reasoning",
    "Agentic RAG with Reasoning",
    "RAG Pipelines",
    "Exposes step-by-step retrieval planning and reasoning traces.",
    "Agno / DeepSeek / GPT",
    "rag_tutorials/agentic_rag_with_reasoning"
  ),
  entry(
    "ai-blog-search-rag",
    "AI Blog Search (LangGraph RAG)",
    "RAG Pipelines",
    "Agentic retrieval and synthesis over blog archives built on LangGraph.",
    "LangGraph",
    "rag_tutorials/ai_blog_search"
  ),
  entry(
    "autonomous-rag",
    "Autonomous RAG",
    "RAG Pipelines",
    "Answers from local PDFs first and falls back to web search when confidence is low.",
    "GPT-4o / PgVector",
    "rag_tutorials/autonomous_rag"
  ),
  entry(
    "corrective-rag",
    "Corrective RAG (CRAG)",
    "RAG Pipelines",
    "Grades retrieved chunks for relevance and re-queries before generating answers.",
    "LangGraph / Ollama",
    "rag_tutorials/corrective_rag"
  ),
  entry(
    "typed-agentic-rag-pydantic",
    "Typed Agentic RAG (Pydantic AI)",
    "RAG Pipelines",
    "Validated answers with exact citations or explicit refusal when evidence is insufficient.",
    "Pydantic AI",
    "rag_tutorials/typed_agentic_rag_pydantic"
  ),
  entry(
    "deepseek-local-rag",
    "DeepSeek Local RAG Agent",
    "RAG Pipelines",
    "Local DeepSeek R1 reasoning directly over private documents.",
    "DeepSeek R1 / Ollama",
    "rag_tutorials/deepseek_local_rag_agent"
  ),
  entry(
    "gemini-agentic-rag",
    "Gemini Agentic RAG",
    "RAG Pipelines",
    "Query rewriting and live web fallback with Gemini Flash Thinking.",
    "Gemini Flash",
    "rag_tutorials/gemini_agentic_rag"
  ),
  entry(
    "llama3-local-rag",
    "Llama 3.1 Local RAG",
    "RAG Pipelines",
    "Chat with any webpage completely offline on your local machine.",
    "Llama 3.1 / Ollama",
    "rag_tutorials/llama3.1_local_rag"
  ),
  entry(
    "local-rag-qdrant",
    "Local RAG Agent (Llama 3.2 + Qdrant)",
    "RAG Pipelines",
    "Fully local vector RAG requiring zero external API keys.",
    "Llama 3.2 / Qdrant",
    "rag_tutorials/local_rag_agent"
  ),
  entry(
    "multimodal-agentic-rag",
    "Multimodal Agentic RAG",
    "RAG Pipelines",
    "Retrieves across text, PDFs, images, audio, and video with source citations.",
    "Gemini / Multimodal",
    "rag_tutorials/multimodal_agentic_rag"
  ),
  entry(
    "financial-claim-verifier",
    "Financial Claim Verifier",
    "RAG Pipelines",
    "Recomputes LLM claims from raw PDF cells to catch wrong-year or unsupported numbers.",
    "Table Extraction / Verification",
    "rag_tutorials/financial_claim_verifier"
  ),
  entry(
    "rag-failure-diagnostics",
    "RAG Failure Diagnostics Clinic",
    "RAG Pipelines",
    "Systematically diagnoses chunking, retrieval, and reranking failures in RAG pipelines.",
    "Evals / Diagnostics",
    "rag_tutorials/rag_failure_diagnostics"
  ),
  entry(
    "knowledge-graph-rag",
    "Knowledge Graph RAG with Citations",
    "RAG Pipelines",
    "Multi-hop graph retrieval with verifiable source attribution.",
    "Neo4j / GraphRAG",
    "rag_tutorials/knowledge_graph_rag"
  ),

  // Memory & Chat with X
  entry(
    "arxiv-agent-memory",
    "AI ArXiv Agent with Memory",
    "Memory & Chat with X",
    "Paper scout that remembers your research topics across sessions.",
    "Mem0 / ArXiv",
    "llm_apps_with_memory_tutorials/ai_arxiv_agent_memory"
  ),
  entry(
    "local-chatgpt-memory",
    "Local ChatGPT Clone with Memory",
    "Memory & Chat with X",
    "Fully local assistant retaining per-user persistent memory.",
    "Llama / Mem0 / Ollama",
    "llm_apps_with_memory_tutorials/local_chatgpt_with_memory"
  ),
  entry(
    "multi-llm-shared-memory",
    "Multi-LLM Shared Memory",
    "Memory & Chat with X",
    "Switch between Claude, GPT, and Llama while keeping one shared memory store.",
    "Claude / GPT / Llama",
    "llm_apps_with_memory_tutorials/multi_llm_memory"
  ),
  entry(
    "chat-with-github",
    "Chat with GitHub",
    "Memory & Chat with X",
    "Explore and ask questions about any GitHub codebase in 30 lines of RAG.",
    "GPT / Llama 3",
    "chat_with_X_tutorials/chat_with_github"
  ),
  entry(
    "chat-with-gmail",
    "Chat with Gmail",
    "Memory & Chat with X",
    "Query and summarize threads across your inbox.",
    "GPT / Llama / Gmail",
    "chat_with_X_tutorials/chat_with_gmail"
  ),
  entry(
    "chat-with-pdf",
    "Chat with PDF",
    "Memory & Chat with X",
    "Classic local or cloud PDF Q&A in 30 lines of Python.",
    "GPT / Llama 3",
    "chat_with_X_tutorials/chat_with_pdf"
  ),
  entry(
    "chat-with-youtube",
    "Chat with YouTube Videos",
    "Memory & Chat with X",
    "Ask questions against any video transcript instantly.",
    "GPT / Transcripts",
    "chat_with_X_tutorials/chat_with_youtube_videos"
  ),

  // Optimization, Fine-tuning & Courses
  entry(
    "toonify-token-opt",
    "Toonify Token Optimization",
    "Optimization, Fine-tuning & Courses",
    "Cut LLM API token payload size by 30–60% using compact TOON serialization.",
    "TOON Format",
    "llm_optimization_tools/toonify_token_optimization"
  ),
  entry(
    "headroom-context-opt",
    "Headroom Context Optimization",
    "Optimization, Fine-tuning & Courses",
    "Compress long agent context windows to cut token costs by 50–90%.",
    "Context Compression",
    "llm_optimization_tools/headroom_context_optimization"
  ),
  entry(
    "gemma3-finetuning",
    "Gemma 3 Fine-tuning (4-bit LoRA)",
    "Optimization, Fine-tuning & Courses",
    "Readable 4-bit LoRA fine-tuning recipe using Unsloth.",
    "Gemma 3 / Unsloth",
    "llm_finetuning_tutorials/gemma3_finetuning"
  ),
  entry(
    "llama32-finetuning",
    "Llama 3.2 Fine-tuning",
    "Optimization, Fine-tuning & Courses",
    "30-line fine-tuning workflow runnable on free Colab tiers.",
    "Llama 3.2 / Unsloth",
    "llm_finetuning_tutorials/llama3.2_finetuning"
  ),
  entry(
    "google-adk-course",
    "Google ADK Crash Course",
    "Optimization, Fine-tuning & Courses",
    "Structured outputs, built-in tools, MCP, memory, callbacks, plugins, and multi-agent patterns.",
    "Google ADK",
    "ai_agent_framework_crash_course/google_adk_crash_course"
  ),
  entry(
    "openai-sdk-course",
    "OpenAI Agents SDK Crash Course",
    "Optimization, Fine-tuning & Courses",
    "Function calling, handoffs, swarm orchestration, evaluation, and routing patterns.",
    "OpenAI Agents SDK",
    "ai_agent_framework_crash_course/openai_agents_sdk_crash_course"
  ),
];
