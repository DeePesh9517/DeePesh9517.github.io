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
      location: "Pune, India",
      period: "Nov 2024 – Present",
      focus: "Agentic systems, RAG, enterprise automation",
      summary:
        "Leading enterprise Copilot and RAG delivery: multi-agent workflows, secure retrieval, and measurable support automation for client operations.",
      highlights: [
        { label: "Tier-1 tickets", value: "-70%" },
        { label: "MTTR", value: "-60%" },
        { label: "Response accuracy", value: "+80%" },
        { label: "Hackathon engineers", value: "30+" },
      ],
      tools: [
        "Microsoft Copilot Studio",
        "Azure OpenAI",
        "Power Automate",
        "SharePoint",
        "Dataverse",
        "Python",
        "RAG",
        "Multi-agent systems",
      ],
      bullets: [
        "Cut Tier-1 support tickets by 70% and Mean Time to Resolution (MTTR) by 60% by designing Power Automate API integrations that let Copilot agents run backend CRM transactions.",
        "Raised generative response accuracy by 80% through telemetry monitoring and programmatic prompt/action refinement in Python.",
        "Stabilized multi-agent execution graphs in Microsoft Copilot Studio by fixing typed state-passing contracts between nested child agents.",
        "Built end-to-end RAG pipelines connecting Azure OpenAI to SharePoint and Dataverse with custom chunking to reduce hallucinations on enterprise knowledge.",
        "Led an internal corporate hackathon for 30+ engineers focused on rapid AI prototyping and cross-functional delivery.",
      ],
    },
    {
      title: "Associate Manager, AI & Analytics",
      company: "Tredence",
      logo: "/logos/tredence.png",
      location: "Bengaluru, India",
      period: "Sep 2022 – Sep 2024",
      focus: "MLOps, production ML, security analytics",
      summary:
        "Owned production MLOps and security analytics platforms: faster deployment loops, automated monitoring, and real-time risk scoring at scale.",
      highlights: [
        { label: "Deploy time", value: "-35%" },
        { label: "Security automation", value: "+40%" },
        { label: "Platform", value: "Databricks" },
        { label: "Focus", value: "MLOps" },
      ],
      tools: ["MLflow", "Databricks", "Python", "Azure", "Docker", "CI/CD", "Monitoring"],
      bullets: [
        "Cut model deployment time by 35% by building MLflow-based MLOps pipelines on Databricks with containerization and automated monitoring.",
        "Improved enterprise security automation by 40% with a real-time ML user-scoring system on a large-scale analytics platform.",
      ],
    },
    {
      title: "Junior Manager, Applied ML",
      company: "Tredence",
      logo: "/logos/tredence.png",
      location: "Bengaluru, India",
      period: "Apr 2020 – Sep 2022",
      focus: "Computer vision, NLP, applied research to production",
      summary:
        "Took applied ML from research into production across computer vision diagnostics, synthetic data, NLP, and risk scoring.",
      highlights: [
        { label: "Vision accuracy", value: "87%" },
        { label: "NLP lift", value: "+30%" },
        { label: "Incident accuracy", value: "+20%" },
        { label: "Data scale", value: "3x" },
      ],
      tools: [
        "PyTorch",
        "RetinaNet",
        "Segment Anything",
        "DCGAN",
        "Azure",
        "NLP",
        "LLMs",
        "Ensemble models",
      ],
      bullets: [
        "Reached 87% accuracy identifying blood components (RBCs, WBCs, platelets) with a digital microscope pipeline using PyTorch, RetinaNet, and Segment Anything (SAM).",
        "Tripled image vocabulary and training scale with multi-stage computer vision pipelines on Azure and DCGAN-based synthetic augmentation.",
        "Improved NLP task performance by 30% through LLM fine-tuning and programmatic prompt engineering for topic and sentiment analysis.",
        "Boosted incident-response accuracy by 20% by integrating ML end-user risk scoring with ensembles, decision trees, and clustering.",
      ],
    },
    {
      title: "Senior Developer, Computer Vision & ML",
      company: "Sparshik Technologies",
      logo: "/logos/sparshik.png",
      location: "Bengaluru, India",
      period: "Mar 2019 – Mar 2020",
      focus: "OCR, vision systems, data pipelines",
      summary:
        "Built OCR, verification, scraping, and vision classification systems that removed manual work from ecommerce and inspection workflows.",
      highlights: [
        { label: "Manual entry", value: "-75%" },
        { label: "Ops efficiency", value: "+50%" },
        { label: "Inspection accuracy", value: "+20%" },
        { label: "Stack", value: "CV + OCR" },
      ],
      tools: [
        "TensorFlow",
        "PyTorch",
        "Microsoft OCR",
        "RetinaNet",
        "BeautifulSoup",
        "Selenium",
        "Scrapy",
      ],
      bullets: [
        "Eliminated 75% of manual data entry with an end-to-end text extraction and ID verification pipeline using Microsoft OCR and RetinaNet.",
        "Raised operational efficiency by 50% with concurrent Python scraping systems (BeautifulSoup, Selenium, Scrapy) for large ecommerce datasets.",
        "Improved visual inspection and textile classification accuracy by 20% with deep learning models in TensorFlow and PyTorch.",
      ],
    },
    {
      title: "Data Scientist",
      company: "TextMercato Solutions",
      logo: "/logos/textmercato.png",
      location: "Bengaluru, India",
      period: "Nov 2017 – Sep 2018",
      focus: "Ecommerce data and image classification",
      summary:
        "Built ecommerce data collection and fashion image classification systems that powered market analysis and inventory categorization.",
      highlights: [
        { label: "Products covered", value: "1,000+" },
        { label: "Apparel accuracy", value: "90%" },
        { label: "Domain", value: "Ecommerce" },
        { label: "Model", value: "ResNet" },
      ],
      tools: ["Python", "ResNet", "Image classification", "Web scraping", "Ecommerce analytics"],
      bullets: [
        "Built Python scraping architectures across 1,000+ ecommerce products for market analysis and backend data ingestion.",
        "Automated apparel categorization (design, pattern, color, type) with 90% accuracy using custom ResNet image classification models.",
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
