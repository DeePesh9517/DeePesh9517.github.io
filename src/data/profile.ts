export const profile = {
  name: "Deepesh Kothari",
  headline: "Engineering Lead & AI Architect",
  yearsExperience: "8+",
  yearsGenAI: "6+",
  tagline:
    "I build production AI systems and share the patterns behind them: agents, RAG, computer vision, and MLOps.",
  location: "Pune, India",
  email: "kotharideepesh2@gmail.com",
  linkedin: "https://www.linkedin.com/in/deepesh-kothari-504554119/",
  github: "https://github.com/DeePesh9517",
  summary:
    "Engineering Lead and AI Architect with 8+ years driving end-to-end ML lifecycles and 6+ years designing Generative AI and Computer Vision systems. I focus on multi-agent workflows, RAG pipelines, and the operational discipline that keeps models useful after launch.",
  skills: {
    "Programming & data": ["Python", "JavaScript", "SQL", "MySQL", "MongoDB", "Neo4j", "Vector databases"],
    "Generative AI": ["RAG pipelines", "Multi-agent workflows", "LangChain", "Azure OpenAI", "Prompt engineering", "Fine-tuning"],
    "Computer vision & ML": ["PyTorch", "TensorFlow", "OpenCV", "CNNs", "RetinaNet", "Segment Anything"],
    "Cloud & MLOps": ["Azure", "AWS", "GCP", "Databricks", "MLflow", "Docker", "CI/CD"],
  },
  experience: [
    {
      title: "Technical Team Lead",
      company: "ACL Digital",
      logo: "/logos/acl-digital.png",
      period: "Nov 2024 – Present",
      focus: "Agentic systems, RAG, enterprise automation",
      bullets: [
        "Designed agent workflows that cut Tier-1 support volume by 70% and mean time to resolution by 60%.",
        "Raised generative response accuracy by 80% through telemetry-driven prompt and action refinement.",
        "Stabilized multi-agent execution graphs by fixing state-passing contracts between nested agents.",
        "Built end-to-end RAG pipelines with custom chunking to reduce hallucinations on enterprise knowledge.",
      ],
    },
    {
      title: "Associate Manager, AI & Analytics",
      company: "Tredence",
      logo: "/logos/tredence.png",
      period: "Sep 2022 – Sep 2024",
      focus: "MLOps, production ML, security analytics",
      bullets: [
        "Cut model deployment time by 35% with MLflow-based MLOps pipelines and automated monitoring.",
        "Built real-time ML scoring systems that improved security automation by 40%.",
      ],
    },
    {
      title: "Junior Manager, Applied ML",
      company: "Tredence",
      logo: "/logos/tredence.png",
      period: "Apr 2020 – Sep 2022",
      focus: "Computer vision, NLP, applied research to production",
      bullets: [
        "Reached 87% accuracy identifying blood components with a PyTorch, RetinaNet and Segment Anything pipeline.",
        "Scaled image training data with DCGAN-based synthetic augmentation on cloud pipelines.",
        "Improved NLP task performance by 30% through fine-tuning and programmatic prompt engineering.",
      ],
    },
    {
      title: "Senior Developer, Computer Vision & ML",
      company: "Sparshik Technologies",
      logo: "/logos/sparshik.png",
      period: "Mar 2019 – Mar 2020",
      focus: "OCR, vision systems, data pipelines",
      bullets: [
        "Eliminated 75% of manual data entry with OCR and object-detection verification pipelines.",
        "Built concurrent scraping systems that automated large-scale dataset extraction.",
        "Improved visual inspection accuracy by 20% with deep learning classification models.",
      ],
    },
    {
      title: "Data Scientist",
      company: "TextMercato Solutions",
      logo: "/logos/textmercato.png",
      period: "Nov 2017 – Sep 2018",
      focus: "Ecommerce data and image classification",
      bullets: [
        "Built scraping architectures across 1,000+ products for market analysis.",
        "Automated apparel categorization with 90% accuracy using ResNet-based models.",
      ],
    },
  ],
  education: [
    {
      degree: "PG Diploma in Machine Learning and Artificial Intelligence",
      school: "IIIT Bangalore",
      years: "2018 – 2019",
    },
    {
      degree: "Bachelor of Computer Applications",
      school: "Veer Narmad South Gujarat University",
      years: "2013 – 2016",
    },
  ],
  projects: [
    {
      slug: "local-semantic-search",
      title: "Local semantic search",
      summary:
        "Offline-first search over your own notes: chunk, embed, and rank by meaning, with an optional API embeddings backend.",
      description:
        "A small Python toolkit for semantic search over local markdown and text notes. It loads documents, splits them into overlapping chunks, embeds those chunks, and stores a simple inspectable index (`vectors.npy` plus `index.json`). Search embeds the query the same way and ranks chunks by cosine similarity. The default backend runs offline with sentence-transformers. An OpenAI-compatible API backend is optional when you want hosted embeddings, and a hashing backend exists for quick smoke tests without downloading a model. This is the retrieval foundation before a full RAG stack: no chat UI, no agents, just search you can understand and extend.",
      topics: ["Retrieval", "Embeddings", "CLI"],
      repo: "https://github.com/DeePesh9517/local-semantic-search",
      blog: {
        title: "Local semantic search, without the jargon fog",
        href: "/blog/local-semantic-search/",
      },
    },
    {
      slug: "multi-agent-workflows",
      title: "Multi-agent execution graphs",
      summary:
        "How to keep nested agents deterministic when state moves between parent and child workflows.",
      topics: ["Agents", "Orchestration", "Reliability"],
    },
    {
      slug: "production-rag",
      title: "Production RAG systems",
      summary:
        "Chunking, retrieval grounding and evaluation patterns that reduce hallucinations in enterprise knowledge bases.",
      topics: ["RAG", "Retrieval", "Evaluation"],
    },
    {
      slug: "vision-inspection",
      title: "Computer vision for inspection",
      summary:
        "Detection and segmentation pipelines that turn visual evidence into structured decisions.",
      topics: ["Computer Vision", "PyTorch", "SAM"],
    },
    {
      slug: "mlops-lifecycles",
      title: "MLOps lifecycles that ship",
      summary:
        "Deployment, monitoring and iteration loops that cut the time from notebook to production.",
      topics: ["MLOps", "MLflow", "Monitoring"],
    },
  ],
} as const;
