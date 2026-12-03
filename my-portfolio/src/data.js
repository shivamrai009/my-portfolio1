// All portfolio content lives here, so updating the site never means touching layout code.

export const profile = {
  name: "Shivam Rai",
  role: "AI/ML Engineer",
  tagline: "Backend • Data Pipelines • AI/ML",
  location: "Bengaluru, India",
  email: "shivamrai047@gmail.com",
  github: "https://github.com/shivamrai009",
  linkedin: "https://linkedin.com/in/shivam1rai",
  intro:
    "I build Java Spring Boot services, Apache Airflow pipelines into Amazon Redshift and PostgreSQL, and FastAPI model serving on AWS. On the AI side I work on RAG, embeddings and LLM inference, and I back every design choice with measured retrieval quality, latency and cost.",
};

export const quote = {
  text: "In God we trust. All others must bring data.",
  author: "W. Edwards Deming",
  note: "The rule I build by: benchmark first, then choose the model.",
};

export const currentlyBuilding = {
  title: "AI architecture: memory & evals",
  summary:
    "Designing how AI agents remember, and how to prove that the memory actually works.",
  items: [
    {
      label: "Memory layer",
      text: "What an agent should store, how to retrieve it (dense embeddings + reranking), and when to say \"I don't know\" instead of recalling the wrong thing.",
    },
    {
      label: "Evaluation harnesses",
      text: "Retrieval benchmarks on nDCG@10 and Recall, unanswerable-query abstention, and p95 latency and storage cost, all measured before a model is chosen.",
    },
    {
      label: "Self-hosted inference",
      text: "Small embedders and rerankers on llama.cpp that match larger models at a fraction of the latency.",
    },
  ],
};

export const stats = [
  { value: "0.868", label: "nDCG@10 on memory retrieval" },
  { value: "4.3×", label: "lower p95 latency than a 4B model" },
  { value: "98.6%", label: "of the CPU decode ceiling reached" },
  { value: "8", label: "embedding models benchmarked" },
  { value: "~30%", label: "LLM token cost cut by routing" },
  { value: "3×", label: "faster prototyping with agents" },
];

export const experience = [
  {
    company: "Oolka",
    role: "AI/ML Engineer Intern",
    period: "May 2026 – Present",
    location: "Bengaluru",
    current: true,
    projects: [
      {
        name: "Sheets Pipelines: Google Sheets → data warehouse",
        period: "Oct – Nov 2026",
        points: [
          "Designed and built the product across 3 repositories: a Java Spring Boot backend (REST, OAuth 2.0, RBAC), an Apache Airflow DAG and a React + TypeScript frontend sharing one PostgreSQL contract (Flyway).",
          "Wrote a pure-Python ETL engine syncing Google Sheets into Amazon Redshift and PostgreSQL, with header and type detection, schema-drift handling, change detection and single-transaction rebuild-and-swap loads.",
          "Hardened it with idempotent reruns and a FOR UPDATE SKIP LOCKED sweep that reaps abandoned runs; automated deployment to AWS EC2 with Docker, nginx and re-runnable scripts.",
        ],
        tags: ["Spring Boot", "Airflow", "Redshift", "PostgreSQL", "React", "AWS EC2"],
      },
      {
        name: "Embedding API on AWS EC2",
        period: "Aug – Sep 2026",
        points: [
          "Built a stateless FastAPI embeddings service over llama.cpp on a g4dn.xlarge GPU, with per-request instruct prefixes, last-token pooling and Matryoshka truncation (2560 → 1024 dims).",
          "Compared 8 embedding models and standardised on Qwen3-Embedding-4B (GGUF Q4_K_M), containerised with Docker Compose, systemd and a DCGM GPU exporter.",
        ],
        tags: ["FastAPI", "llama.cpp", "GGUF", "Docker", "DCGM"],
      },
      {
        name: "Memory-retrieval benchmark & LLM inference",
        points: [
          "Built an 83-query English and multilingual benchmark (9 unanswerable) and evaluated 5 embedding models with and without BGE-M3 reranking.",
          "Selected Qwen3-0.6B + reranker: nDCG@10 0.868, within 1.1 pts of Qwen3-4B at 4.3× lower p95 latency and 2.5× less storage. Showed via an abstention-margin metric that mE5-large cannot reject unanswerable queries.",
          "Proved CPU decode is memory-bandwidth-bound (39 GB/s ÷ 8 GB = 4.86 tok/s ceiling) and reached 4.79 tok/s, or 98.6% of the ceiling.",
          "Load tests showed 16-doc batches gave no throughput gain but raised p50 latency 16×, so production moved to unbatched requests.",
        ],
        tags: ["Retrieval evals", "nDCG", "Rerankers", "llama.cpp"],
      },
      {
        name: "Conversation BI & agent task pipeline",
        points: [
          "Hybrid RAG analytics over Hinglish customer conversations: BM25 + dense vectors in Chroma, reciprocal rank fusion, cross-encoder reranking and Gemini query planning with anti-hallucination evidence checks.",
          "Co-designed an event-driven task pipeline on Apache Kafka in which a deterministic engine validates LLM-planner operations (dedupe-key upserts, evidence references, append-only event log) before they are applied.",
        ],
        tags: ["Hybrid RAG", "Chroma", "Kafka", "Gemini", "Next.js"],
      },
    ],
  },
  {
    company: "HelloAgentic AI",
    role: "Software Developer Intern",
    period: "Dec 2025 – Mar 2026",
    location: "Remote",
    projects: [
      {
        name: "Multi-agent systems",
        points: [
          "Designed a pipeline of 7+ agents (intent, research, design, verification) on FastAPI and async workers, plus a UI/UX agent that turns screenshots into production code via a Vision-to-DesignTree engine, making prototyping 3× faster.",
          "Engineered a model-routing agent across GPT-4o, Claude and Llama with cascading complexity classification, sending 60%+ of queries to cheaper models and cutting token costs ~30%.",
          "Built a collaborative editor with WebSocket sync and undo/redo.",
        ],
        tags: ["Multi-agent", "FastAPI", "Model routing", "WebSockets"],
      },
    ],
  },
];

export const education = {
  school: "Indian Institute of Technology (IIT) Roorkee",
  degree: "B.Tech, Electrical Engineering",
  period: "Oct 2022 – May 2026",
};

export const projectCategories = ["All", "Agents", "Retrieval & ML", "Full-stack"];

export const projects = [
  {
    title: "Lumen EMI Voice Agent",
    category: "Agents",
    description:
      "Outbound English/Hindi voice agent that verifies the borrower, reminds them about their EMI, captures intent, offers a payment link and records a structured outcome.",
    metric: "3.3 s median response",
    tags: ["Pipecat", "Whisper (MLX)", "Kokoro TTS", "Groq", "WebRTC"],
    github: "https://github.com/shivamrai009/Lumen-emi-Agent",
    featured: true,
  },
  {
    title: "Perfect Saturday Planner",
    category: "Agents",
    description:
      "Multi-tool agent that plans a budget-aware day out, validates its own plan against your constraints, repairs it when a check fails and streams its reasoning live.",
    metric: "Self-validating plans",
    tags: ["Next.js", "TypeScript", "Groq", "OpenStreetMap"],
    github: "https://github.com/shivamrai009/perfect-saturday-planner-agent-",
    live: "https://perfect-saturday-planner-agent.vercel.app/",
    featured: true,
  },
  {
    title: "NextFlow",
    category: "Full-stack",
    description:
      "No-code visual AI workflow builder for text, image and video pipelines, with a Kahn's-algorithm execution engine, DFS cycle detection, parallel node runs and a 3-level LLM fallback.",
    metric: "Topological DAG engine",
    tags: ["Next.js", "Zustand", "Prisma", "PostgreSQL", "Trigger.dev"],
    github: "https://github.com/shivamrai009/NextFlow",
    live: "https://next-flow-three.vercel.app/",
    featured: true,
  },
  {
    title: "Finance Graph-RAG",
    category: "Retrieval & ML",
    description:
      "Knowledge graph combined with LLM reasoning that beat vector search on multi-hop financial queries. Built for the Finance Club, IIT Roorkee.",
    metric: "Beats vector search on multi-hop",
    tags: ["NetworkX", "LangChain", "LLM"],
    github: "https://github.com/shivamrai009/finance-graph-rag",
    featured: true,
  },
  {
    title: "Property Address Classifier",
    category: "Retrieval & ML",
    description:
      "Classifies noisy property-address strings into 5 classes with multi-view TF-IDF and a linear SVM, validated with group-aware cross-validation.",
    metric: "Macro-F1 0.837",
    tags: ["scikit-learn", "Python", "TF-IDF", "SVM"],
    github: "https://github.com/shivamrai009/property-address-classifier",
  },
  {
    title: "Nova Trade-Doc Validator",
    category: "Agents",
    description:
      "3-agent pipeline (Extractor → Validator → Router) that checks shipping documents against customer rules and decides between auto-approve, human review and an amendment request.",
    metric: "3-agent decision pipeline",
    tags: ["Python", "Gemini", "SQLite"],
    github: "https://github.com/shivamrai009/Nova-Platform-GoComet",
  },
  {
    title: "RAG Pipeline Optimizer",
    category: "Retrieval & ML",
    description:
      "Benchmarks chunk sizes and embedding models to find the best RAG configuration for your own data, instead of guessing.",
    metric: "Evidence-based RAG tuning",
    tags: ["Python", "Vector DB", "HuggingFace"],
    github: "https://github.com/shivamrai009/RAG-Pipeline-Optimizer",
  },
  {
    title: "Smart Model Router",
    category: "Agents",
    description:
      "AI gateway that sends each prompt to a cheap or a strong model based on its complexity, cutting cost without hurting quality.",
    metric: "Cost-aware routing",
    tags: ["FastAPI", "Groq", "Llama 3", "OpenAI"],
    github: "https://github.com/shivamrai009/smart-model-router",
  },
  {
    title: "AI Investment Researcher",
    category: "Agents",
    description:
      "Autonomous analyst that pulls live prices, scrapes the news and writes a Buy / Sell / Hold report.",
    metric: "End-to-end research agent",
    tags: ["LangGraph", "Llama 3", "Streamlit"],
    github: "https://github.com/shivamrai009/The-Automated-Investment-Researcher-Financial-Focus-",
  },
  {
    title: "CV Experience Parser",
    category: "Retrieval & ML",
    description:
      "Small LLM fine-tuned with LoRA to turn raw resume text into structured job-history JSON.",
    metric: "LoRA fine-tuning",
    tags: ["PEFT / LoRA", "HuggingFace", "PyTorch"],
    github: "https://github.com/shivamrai009/CV-Experience-Parser",
  },
];

export const skills = [
  {
    group: "AI / ML",
    icon: "brain",
    items: ["RAG", "Embeddings & Reranking", "Hybrid Retrieval (BM25 + dense)", "Retrieval Evals (nDCG, Recall)", "llama.cpp & GGUF", "Multi-Agent Systems", "Graph-RAG", "LangChain", "PyTorch", "Pinecone", "Chroma"],
  },
  {
    group: "Backend",
    icon: "server",
    items: ["Java Spring Boot", "FastAPI", "REST", "OAuth 2.0", "RBAC", "Apache Kafka", "WebSockets", "Next.js", "React"],
  },
  {
    group: "Data & Pipelines",
    icon: "database",
    items: ["Apache Airflow", "ETL", "Amazon Redshift", "PostgreSQL", "MongoDB", "Amazon S3", "Google Sheets API", "Prisma", "Flyway"],
  },
  {
    group: "Cloud & DevOps",
    icon: "cloud",
    items: ["AWS EC2", "Docker", "Docker Compose", "nginx", "systemd", "PM2", "Linux", "Bash", "DCGM", "Git"],
  },
  {
    group: "Languages",
    icon: "code",
    items: ["Python", "Java", "TypeScript", "JavaScript", "SQL", "C++"],
  },
];

export const journey = [
  { year: "2024", title: "Deep learning foundations", text: "PyTorch and CNNs through Neural Style Transfer (ARIES, IIT Roorkee)." },
  { year: "2025", title: "Classical ML", text: "Credit-risk scoring, churn models, stock prediction, Kaggle and the Amazon ML Challenge." },
  { year: "2025", title: "LLMs & RAG", text: "LoRA fine-tuning, Graph-RAG, RAG evaluation, model routing and MLflow." },
  { year: "2025–26", title: "Multi-agent systems", text: "7+ agent pipelines, vision-to-code and cost-aware routing at HelloAgentic AI." },
  { year: "2026", title: "Production engineering", text: "Spring Boot, Airflow → Redshift, Kafka, retrieval evals, llama.cpp and AWS deploys at Oolka." },
  { year: "Now", title: "AI memory & evals", text: "Memory architectures for agents, and evaluation harnesses that prove they work." },
];

export const lessons = [
  "Benchmark before you choose: a 0.6B embedder plus a reranker matched a 4B model at 4.3× lower latency.",
  "Do the roofline maths: CPU decode speed is memory bandwidth ÷ model size.",
  "Batching isn't free: it can multiply latency without adding throughput.",
  "Never let an LLM write unchecked: put a deterministic validator in between.",
  "Make pipelines idempotent: reruns, crashed workers and schema drift will happen.",
];

export const achievements = [
  { title: "JEE Advanced", detail: "AIR 2605 · top 1.2%" },
  { title: "JEE Main", detail: "AIR 3678 · top 0.3%" },
  { title: "Codeforces", detail: "Specialist (1400)" },
  { title: "HORIBA", detail: "Talent Hunt Scholarship" },
];
