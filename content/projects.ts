export type Project = {
  slug: string; name: string; kind: string; overview: string; problem: string;
  contributions: string[]; implementation: string[]; tech: string[];
  flow: string[]; metrics?: { label: string; value: string }[];
  github?: string; demo?: string;
  /** Files in public/images/projects/ */
  screenshots?: string[];
};

export const projects: Project[] = [
  {
    slug: "rust-code-reviewer",
    github: "https://github.com/samarthshettyyy/AI-Code-Reviewer",
    name: "AI-Powered Rust Code Reviewer",
    kind: "Retrieval-augmented generation",
    overview: "A code review system that analyzes Rust code and generates contextually relevant review suggestions.",
    problem: "Review suggestions for Rust are more useful when they are grounded in current documentation and release notes that a reader can check.",
    contributions: [
      "Built the RAG pipeline from embedding to reranking.",
      "Designed prompts that ground suggestions in retrieved documentation and source references.",
      "Integrated the retrieval service with the backend and web interface.",
    ],
    implementation: [
      "RAG pipeline using CodeBERT embeddings and ChromaDB vector search.",
      "BM25 lexical reranking to improve context relevance.",
      "Rust documentation and release-note knowledge in the retrieval system.",
      "Python FastAPI retrieval service integrated with a Rust backend.",
      "Next.js frontend.",
      "Explored LLM-as-a-Judge and similarity-based checks for generated-response evaluation.",
    ],
    tech: ["Python", "FastAPI", "Rust Axum", "Next.js", "PostgreSQL", "ChromaDB", "CodeBERT", "BM25", "LLMs"],
    flow: ["Rust code", "CodeBERT embedding", "ChromaDB vector search", "BM25 reranking", "Grounded prompt", "LLM review suggestions"],
    metrics: [{ label: "Precision@30", value: "0.367" }, { label: "Recall@30", value: "1.000" }],
  },
  {
    slug: "apex-document-intelligence",
    name: "Apex — AI Document Intelligence",
    kind: "Proof of concept",
    overview: "A document processing prototype that extracts structured financial transaction data from bank receipts and documents.",
    problem: "Transaction details in receipts and documents can be missing, inconsistent or uncertain after automated extraction, so they need checking before use.",
    contributions: [
      "Built the extraction workflow combining vision-based LLM analysis with OCR.",
      "Added structured output validation and a human-review step.",
      "Developed the Streamlit banking operations portal.",
    ],
    implementation: [
      "Dual-path extraction: vision LLM analysis and OCR.",
      "Field comparison between both paths to support validation.",
      "Structured output validation.",
      "Human review of missing, inconsistent or uncertain details.",
      "Streamlit portal backed by PostgreSQL for document management, transaction review and traceable record handling.",
    ],
    tech: ["Python", "Vision LLMs", "OCR", "Streamlit", "PostgreSQL"],
    flow: ["Receipt or document", "Vision LLM + OCR", "Field comparison", "Output validation", "Human review", "PostgreSQL record"],
    github: "https://github.com/samarthshettyyy/Apex-AI-Document-Intelligence",
  },
  {
    slug: "predictive-maintenance",
    name: "Predictive Maintenance / Time-Series Analysis",
    kind: "Equipment-health analytics",
    overview: "Analytics on networking assets and optical-laser health signals to support predictive maintenance.",
    problem: "Equipment-health signals are noisy and irregular, which makes real deviations hard to separate from data-quality problems.",
    contributions: [
      "Prepared the time-series data and checked its quality.",
      "Engineered features and examined trends and deviations.",
      "Reviewed model outputs and documented notable cases.",
    ],
    implementation: [
      "Cleaned and transformed noisy, irregular time-series signals.",
      "Performed data-quality checks.",
      "Engineered time-series features.",
      "Examined signal trends and deviations.",
      "Reviewed anomaly-detection and model outputs against observed patterns.",
      "Documented cases to support model interpretation and troubleshooting.",
    ],
    tech: ["Python", "Pandas", "Machine Learning", "Time-Series Analysis"],
    flow: ["Asset signals", "Cleaning and quality checks", "Feature engineering", "Anomaly detection", "Output review", "Documented findings"],
  },
  {
    slug: "gyaansetu",
    github: "https://github.com/samarthshettyyy/GyaanSetu",
    name: "GyaanSetu — Adaptive Learning Platform",
    kind: "Full-stack web application",
    overview: "A learning platform that personalizes lessons using learner-performance data.",
    problem: "Learners progress at different speeds, and teachers need a way to see how each one is doing.",
    contributions: [
      "Integrated frontend and backend services.",
      "Organized learning content in a relational database.",
      "Developed the teacher-facing progress dashboard.",
    ],
    implementation: [
      "Learning content structured into paced exercises.",
      "Visual and text-to-speech learning aids.",
      "Teacher-facing dashboard for learner progress review.",
    ],
    tech: ["Next.js", "Flask", "MySQL"],
    flow: ["Next.js interface", "Flask services", "MySQL content and performance data"],
  },
];
