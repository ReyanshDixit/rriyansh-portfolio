type ProjectId =
  | "udyamai"
  | "veltogram"
  | "ff-tournament"
  | "tenro"
  | "luma"
  | "epic-agent"
  | "secure-doc-ai"
  | "stream-search"
  | "ml-sentinel"
  | "scale-rec"
  | "domain-tune"
  | "facedetection-pro"
  | "movie-recommendation"
  | "spam-detector";

export interface Project {
  id: ProjectId;
  number: string;
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  github: string;
  logo: string;
  cover: string;
  liveUrl?: string;
  featured: boolean;
  languages: { name: string; pct: number }[];
  caseStudy: {
    problem: string;
    solution: string;
    features: string[];
    tech: string[];
    architecture: string;
    development: string;
    challenges: string;
    result: string;
  };
}

const projectCatalog: Project[] = [
  {
    id: "udyamai",
    number: "01",
    name: "UdyamAI",
    tagline: "AI-driven hyper-local business advisory and financial planning platform",
    description:
      "A full-stack business decision platform for rural and semi-urban entrepreneurs — combining hyper-local market intelligence, deterministic financial planning, government scheme guidance, and plain-language AI explanations.",
    tags: ["TypeScript", "React", "Supabase", "AI", "OpenAI Proxy"],
    github: "https://github.com/rriyansh/udyamai",
    logo: "/projects/udyamai.svg",
    cover: "/projects/udyamai.jpg",
    featured: true,
    languages: [
      { name: "TypeScript", pct: 89 },
      { name: "JavaScript", pct: 9 },
      { name: "Motoko", pct: 8 },
      { name: "CSS", pct: 2 },
    ],
    caseStudy: {
      problem:
        "Rural and semi-urban entrepreneurs in India lack access to affordable, data-driven business advisory tools. Market intelligence, financial planning, and government scheme navigation are fragmented and difficult to act on.",
      solution:
        "UdyamAI is a full-stack web platform that provides hyper-local market intelligence, deterministic financial planning tools, government scheme guidance, and plain-language AI explanations — all in a single approachable interface.",
      features: [
        "AI-powered business advisory assistant",
        "Hyper-local market intelligence with competitor density mapping",
        "Deterministic financial planning (EMI, working capital, break-even analysis)",
        "Government scheme discovery and eligibility guidance",
        "Plain-language 'What does this mean?' explanations for every insight",
        "What-if scenario analysis for business feasibility",
        "Confidence and provenance tagging on AI-generated outputs",
        "Report generation and analysis history",
      ],
      tech: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
        "OpenAI API (via proxy server)",
        "Motoko (ICP backend)",
        "Vite",
        "Radix UI",
      ],
      architecture:
        "Client-server architecture with a React/TypeScript frontend, a backend combining Supabase for data persistence and an OpenAI proxy server for AI features, plus a Motoko-based canister backend on the Internet Computer for on-chain logic. The frontend communicates with the backend through generated type-safe bindings.",
      development:
        "The project uses a monorepo structure with separate frontend and backend workspaces. Type-safe bindings are generated between frontend and backend. The OpenAI proxy keeps API keys server-side. The design system uses a custom token-based theming approach with OKLCH colors for precise semantic meaning.",
      challenges:
        "Balancing AI-generated insights with deterministic financial calculations so users can trust the numbers. Building a provenance and confidence system to transparently label estimated vs. observed vs. calculated data. Creating a design language that makes financial decisions feel approachable to non-technical entrepreneurs.",
      result:
        "A working full-stack platform that combines AI advisory with deterministic financial tools, giving entrepreneurs a single place to assess market feasibility, plan finances, discover schemes, and understand every recommendation in plain language.",
    },
  },
  {
    id: "veltogram",
    number: "02",
    name: "VeltoGram",
    tagline: "Real-time chat application with privacy-first features",
    description:
      "A real-time messaging app focused on user privacy, offering chat, group conversations, ghost mode, app lock, and granular privacy controls — built with React, Supabase, and a comprehensive Radix UI component system.",
    tags: ["React", "TypeScript", "Supabase", "Realtime", "Radix UI"],
    github: "https://github.com/rriyansh/VeltoGram",
    logo: "/projects/veltogram.svg",
    cover: "/projects/veltogram.jpg",
    featured: true,
    languages: [
      { name: "TypeScript", pct: 94 },
      { name: "PLpgSQL", pct: 5 },
      { name: "CSS", pct: 1 },
    ],
    caseStudy: {
      problem:
        "Mainstream chat apps bundle privacy as an afterthought. Users who want granular control over who can reach them, see their activity, or access their conversations have to work around the platform rather than with it.",
      solution:
        "VeltoGram is a real-time chat application that puts privacy controls at the center — with ghost mode, app lock, blocked/restricted user lists, and per-user visibility settings, alongside standard chat and group features.",
      features: [
        "Real-time one-to-one and group chat",
        "Ghost mode for privacy-conscious usage",
        "App lock settings for session security",
        "Block and restrict user management",
        "User search and public profiles",
        "Share link invitations",
        "Active sessions monitoring",
        "Profile editing and customization",
        "Comprehensive settings and privacy dashboard",
      ],
      tech: [
        "React",
        "TypeScript",
        "Supabase (Auth + Realtime + Database)",
        "Radix UI",
        "Tailwind CSS",
        "React Hook Form",
        "TanStack Query",
        "Vite",
      ],
      architecture:
        "Client-side React app with Supabase handling authentication, real-time messaging, and data persistence. PL/pgSQL functions in the Supabase layer handle server-side logic. The UI is built on a full Radix UI component library for accessible, composable interfaces.",
      development:
        "Supabase's real-time subscriptions power live messaging. Row-level security policies enforce privacy controls at the database level. The component architecture uses a shadcn-style Radix UI setup for consistent, accessible components across the entire app.",
      challenges:
        "Designing a privacy model that works at the database level through RLS policies rather than just hiding UI elements. Managing real-time state synchronization across multiple chat sessions. Building a comprehensive settings system that doesn't overwhelm non-technical users.",
      result:
        "A functional real-time chat platform with privacy controls baked into the architecture — from database policies to UI — giving users genuine control over their communication experience.",
    },
  },
  {
    id: "facedetection-pro",
    number: "03",
    name: "FaceDetection Pro",
    tagline: "Control your computer with hands, mouth, and eyes — plus air drawing",
    description:
      "A real-time computer vision application that lets you control your computer using hand gestures, mouth movements, and eye states — with an air-drawing mode. Built with MediaPipe and OpenCV, running offline at 60 FPS on a standard webcam.",
    tags: ["Python", "MediaPipe", "OpenCV", "Computer Vision"],
    github: "https://github.com/rriyansh/FaceDetection-Pro",
    logo: "/projects/facedetection-pro.svg",
    cover: "/projects/facedetection-pro.jpg",
    featured: true,
    languages: [{ name: "Python", pct: 100 }],
    caseStudy: {
      problem:
        "Traditional computer input relies on keyboard and mouse. For accessibility, experimentation, or hands-free scenarios, a gesture-based control system using just a webcam could open up new interaction patterns.",
      solution:
        "A Python application using MediaPipe for hand and face landmark detection, plus OpenCV for real-time video processing. It maps hand gestures, mouth states, and eye states to computer actions, and includes an air-drawing mode using finger tracking.",
      features: [
        "Both hands detected → open Terminal; no hands → close Terminal",
        "Mouth open → open Safari; mouth closed → close Safari",
        "Eyes closed for 5 seconds → beep alert",
        "Air drawing with index finger",
        "Eraser mode with index + middle fingers",
        "Fully offline processing — no cloud or API calls",
        "Real-time at 60 FPS on a standard webcam",
        "Cross-platform (macOS and Windows)",
      ],
      tech: [
        "Python 3",
        "MediaPipe (Hands + Face Mesh)",
        "OpenCV",
        "NumPy",
        "Pygame (audio alerts)",
      ],
      architecture:
        "Single-process Python application. MediaPipe Hands and Face Mesh models run in parallel on webcam frames. Gesture and facial state detection logic maps to OS commands via subprocess. A canvas overlay handles the air-drawing feature with persistent state between frames.",
      development:
        "MediaPipe's hand and face mesh solutions provide landmark coordinates which are interpreted into discrete states (hands present, mouth open, eyes closed). A frame-by-frame canvas system tracks drawing strokes. Subprocess calls handle OS-level actions with platform detection for cross-platform support.",
      challenges:
        "Achieving stable 60 FPS performance while running two MediaPipe models simultaneously. Preventing false positives in gesture detection — especially distinguishing intentional eye closure from blinks. Managing the air-drawing canvas state across frames without drift.",
      result:
        "A working hands-free computer control system with air drawing, running entirely offline at 60 FPS — demonstrating practical computer vision beyond simple face detection.",
    },
  },
  {
    id: "movie-recommendation",
    number: "04",
    name: "Movie Recommendation System",
    tagline: "Content-based movie recommender using NLP and cosine similarity",
    description:
      "A Python-based recommendation system that suggests movies based on genre and keyword similarity. Uses content-based filtering with CountVectorizer text vectorization and cosine similarity — built as a CLI application with clean, modular code.",
    tags: ["Python", "Scikit-learn", "NLP", "Machine Learning"],
    github: "https://github.com/rriyansh/MovieRecommendationSystem",
    logo: "/projects/movie-recommendation.svg",
    cover: "/projects/movie-recommendation.jpg",
    featured: false,
    languages: [{ name: "Python", pct: 100 }],
    caseStudy: {
      problem:
        "With an overwhelming catalog of movies, users need a way to discover films similar to ones they already enjoy — based on content characteristics rather than collaborative filtering or user ratings.",
      solution:
        "A content-based recommendation system that analyzes movie genres and keywords, vectorizes them using CountVectorizer, and computes cosine similarity to suggest the most similar movies to a user's input.",
      features: [
        "Content-based filtering using movie genres and keywords",
        "Case-insensitive movie search",
        "CountVectorizer text vectorization",
        "Cosine similarity for recommendation scoring",
        "Interactive CLI interface",
        "Clean, modular function-based architecture",
        "Error handling for missing or invalid input",
      ],
      tech: ["Python 3", "Pandas", "Scikit-learn", "CountVectorizer"],
      architecture:
        "Single-script Python application. Pandas loads and preprocesses the movie dataset. Scikit-learn's CountVectorizer converts text features into vectors. Cosine similarity computes pairwise similarity. A CLI loop handles user interaction.",
      development:
        "The system combines movie genres and keywords into a single text feature per movie, then vectorizes this using CountVectorizer. Cosine similarity between the target movie and all others produces a ranked recommendation list. Modular functions keep the code maintainable.",
      challenges:
        "Selecting the right text features (genres + keywords) for meaningful similarity. Handling case-insensitive search robustly. Keeping the recommendation logic efficient enough for interactive use.",
      result:
        "A working content-based recommender that gives relevant movie suggestions from a dataset, built as a clean foundation that could be extended into a web app or scaled to larger datasets like TMDB.",
    },
  },
  {
    id: "spam-detector",
    number: "05",
    name: "Advanced Spam Detector",
    tagline: "ML-based email/message spam classifier with Naive Bayes and NLP",
    description:
      "A machine learning project that classifies messages as spam or not-spam using text preprocessing, Bag of Words vectorization, and Naive Bayes classification — with model persistence and accuracy evaluation built in.",
    tags: ["Python", "Scikit-learn", "NLP", "Naive Bayes"],
    github: "https://github.com/rriyansh/SpamDetector",
    logo: "/projects/spam-detector.svg",
    cover: "/projects/spam-detector.jpg",
    featured: false,
    languages: [{ name: "Python", pct: 100 }],
    caseStudy: {
      problem:
        "Spam messages clutter inboxes and can be vectors for phishing. A simple, trainable spam classifier helps understand how text classification works in practice — from raw text to prediction.",
      solution:
        "A Python application that loads a labeled dataset, preprocesses text, vectorizes it using a Bag of Words model, trains a Naive Bayes classifier, and persists the trained model for reuse — with a continuous CLI input loop for real-time prediction.",
      features: [
        "Text preprocessing (lowercasing, character cleaning)",
        "Bag of Words vectorization",
        "Naive Bayes classification",
        "Train/test split with accuracy evaluation",
        "Model persistence via pickle (model + vectorizer)",
        "Automatic retraining if saved model is missing",
        "Continuous interactive CLI prediction loop",
        "Error handling for missing dataset files",
      ],
      tech: ["Python 3", "Pandas", "Scikit-learn", "Pickle"],
      architecture:
        "Function-based Python script with clear separation: load_data, preprocess_text, train_model, save_model, load_model, predict_message, and main. The training pipeline runs once (or when the saved model is absent), then the CLI loop serves predictions.",
      development:
        "The project evolved from a basic script into a structured ML workflow. Text preprocessing cleans input before vectorization. The trained model and vectorizer are serialized with pickle, so subsequent runs skip retraining. Accuracy is displayed after each training cycle.",
      challenges:
        "Choosing appropriate text preprocessing without over-cleaning and losing signal. Ensuring the model and vectorizer are saved and loaded as a consistent pair. Handling edge cases like missing files or empty input gracefully.",
      result:
        "A functional spam classifier that demonstrates the full ML text classification lifecycle — from preprocessing and vectorization to training, evaluation, persistence, and interactive prediction.",
    },
  },
  {
    id: "ff-tournament",
    number: "06",
    name: "FF Tournament Platform",
    tagline: "Esports tournament management platform",
    description:
      "A tournament management platform for organizing competitive gaming events — handling registration, match management, and player/team coordination.",
    tags: ["Web", "Tournament", "Gaming"],
    github: "https://github.com/rriyansh/ff-tournament",
    logo: "/projects/ff-tournament.svg",
    cover: "/projects/ff-tournament.jpg",
    featured: false,
    languages: [],
    caseStudy: {
      problem:
        "Organizing esports tournaments manually is error-prone — registration, bracket management, and player coordination need a centralized platform to scale beyond a handful of participants.",
      solution:
        "A web-based tournament platform designed to handle the core workflow of running competitive gaming events.",
      features: [
        "Tournament registration",
        "Match and bracket management",
        "Player and team coordination",
      ],
      tech: ["Web"],
      architecture:
        "The repository is currently not publicly accessible, so architectural details cannot be verified.",
      development:
        "Specific development details cannot be confirmed without repository access.",
      challenges:
        "Tournament platforms must handle concurrent registrations, fair bracket generation, and real-time match status updates.",
      result:
        "A tournament platform project aimed at streamlining competitive gaming event management. Repository details are pending verification.",
    },
  },
  {
    id: "tenro",
    number: "07",
    name: "Tenro AI",
    tagline: "Personal AI-agent workspace with private chats, projects, and settings",
    description:
      "A mobile-first personal AI agent. Each account keeps its own chats, projects, files, and settings, with streaming replies and sign-in that stays on the device.",
    tags: ["TypeScript", "React", "TanStack", "Better Auth", "AI"],
    github: "https://github.com/rriyansh/tenro",
    logo: "/projects/tenro.svg",
    cover: "/projects/tenro.jpg",
    featured: true,
    languages: [
      { name: "TypeScript", pct: 92 },
      { name: "CSS", pct: 6 },
      { name: "SQL", pct: 2 },
    ],
    caseStudy: {
      problem:
        "A personal agent is usually just a chat box. Chats, files, projects, and account settings live in different products, and a phone session can drop when it should stay signed in.",
      solution:
        "Tenro is one workspace for a personal AI agent. Chats, projects, files, and settings belong to the signed-in account. Replies stream in. Provider keys stay on the server. Sign-in is email and password, Google, or X.",
      features: [
        "Streaming personal agent chat",
        "Projects, files, and saved documents",
        "Settings for profile, theme, language, and privacy",
        "Encrypted provider credentials",
        "Email and password, Google, and X sign-in",
        "Session list that keeps the current device signed in",
        "Account export and delete",
      ],
      tech: [
        "React",
        "TypeScript",
        "TanStack Start",
        "Tailwind CSS",
        "Better Auth",
        "Postgres",
        "Vite",
      ],
      architecture:
        "TanStack Start app. Server functions check the signed-in user and scope queries to that account. Chat streams through a server-side gateway so the model key never reaches the browser. Settings and documents are stored in Postgres.",
      development:
        "Mobile-first layout with the existing deep-green theme. Auth is limited to email and password, Google, and X. Documents can be saved as text, markdown, CSV, JSON, code, or a simple PDF. A disconnected provider is shown as unavailable instead of a fake connection.",
      challenges:
        "Keeping a mobile session from signing itself out. Streaming a reply while files and settings stay scoped to the same user. Being honest when a provider or feature is not connected.",
      result:
        "A personal agent workspace with its own chats, projects, files, and settings, published with the source on GitHub.",
    },
  },

  {
    id: "luma",
    number: "08",
    name: "Luma",
    tagline: "Local-first social app with stories, messages, and Instagram sign-in",
    description:
      "A private social app that keeps posts, stories, and messages on the device. Professional Instagram accounts can sign in through Instagram's own login, and search can look up one professional username at a time.",
    tags: ["TypeScript", "React", "TanStack", "IndexedDB", "Instagram"],
    github: "https://github.com/rriyansh/luma",
    logo: "/projects/luma.svg",
    cover: "/projects/luma.jpg",
    featured: false,
    languages: [
      { name: "TypeScript", pct: 94 },
      { name: "CSS", pct: 6 },
    ],
    caseStudy: {
      problem:
        "A social app usually sends every post, message, and login to someone else's server. People also should not type an Instagram password into a third-party form.",
      solution:
        "Luma stores the social graph on the device. Sign-in can be a local account or Instagram's official login for a professional account. The app secret stays on the server. Search covers people saved on the device, plus one exact professional username when Instagram is connected.",
      features: [
        "Home feed, stories, posts, likes, comments, and saves",
        "Direct messages, including one shared video",
        "Profiles, follow requests, and an account switcher",
        "Local password, authenticator, recovery codes, and app lock",
        "Continue with Instagram for professional accounts",
        "Search on this device and by exact Instagram username",
      ],
      tech: ["React", "TypeScript", "TanStack Start", "Tailwind CSS", "IndexedDB", "Instagram API"],
      architecture:
        "The interface is a TanStack Start app. Posts, sessions, and media live in IndexedDB. Instagram login is Meta's official redirect. The token exchange happens on the server, and the app secret is never put in the page.",
      development:
        "The layout follows a familiar phone social app without copying another product's name or logo. Sample profiles are labeled as fictional. Instagram lookup says when an account is professional and when it cannot be shown.",
      challenges:
        "Instagram's official API does not offer a directory of every user, and personal accounts cannot use this login. The app has to stay useful on-device and be honest about that limit.",
      result:
        "A working local-first social app with its own accounts, plus official Instagram sign-in and username lookup for professional accounts. The source is on GitHub.",
    },
  },

  {
    id: "epic-agent",
    number: "01",
    name: "Epic Agent",
    tagline: "Personal AI agent with a face, a voice, and a private chat workspace",
    description:
      "Epic Agent starts on a setup screen where the agent has a face and a name. After that it is a personal AI workspace: email or Google sign-in, voice in English, Hindi, or Hinglish, encrypted provider keys, and a chat that can rotate keys when one fails.",
    tags: ["TypeScript", "React", "Node.js", "HTML"],
    github: "https://github.com/rriyansh/EpicAgent",
    logo: "/projects/epic-agent.svg",
    cover: "/projects/epic-agent.jpg",
    featured: true,
    languages: [
      { name: "HTML", pct: 57 },
      { name: "TypeScript", pct: 29 },
      { name: "CSS", pct: 11 },
      { name: "JavaScript", pct: 3 },
    ],
    caseStudy: {
      problem:
        "A personal agent is usually a blank chat box. The name, face, voice, and API keys live in different places, keys sit in the browser, and one failed key stops the whole conversation.",
      solution:
        "Epic Agent opens on a setup screen: give the agent a name and a face, then choose voice, personality, and look. Sign-in is email and password or Google. Chat runs through a Node server that keeps provider keys encrypted and rotates them when one fails.",
      features: [
        "Starting setup screen with an agent avatar, name, and a five-step wizard",
        "Email and password sign-in, plus Google sign-in",
        "Voice output in English, Hindi, and Hinglish, with speed, pitch, and volume",
        "Personality controls: length, tone, traits, and a wake word",
        "Appearance controls: accent, light or dark mode, wallpaper, density, and font size",
        "Chat workspace with sessions, search, and chat export",
        "Provider keys for Gemini, OpenAI, DeepSeek, and Anthropic Claude",
        "Encrypted key storage, enable or disable, cooldown, and automatic rotation",
        "Desktop terminal limited to an allowlist of safe commands",
        "Device-aware layout, rate limits, and JWT access plus refresh sessions",
      ],
      tech: [
        "HTML",
        "CSS",
        "TypeScript",
        "React",
        "Vite",
        "Node.js",
        "Express",
        "SQLite",
        "JWT",
      ],
      architecture:
        "The face of the product is a single-page client. The first view is the setup wizard. After setup, the same client opens the chat workspace and talks to an Express API. Accounts, profiles, messages, and encrypted API keys live in SQLite. Access and refresh tokens keep the session. The model call stays on the server: it picks an enabled key for the chosen provider, cools a key down after a failure, and tries the next one. A React and TypeScript frontend covers the same sign-in, onboarding, voice, and dashboard flow.",
      development:
        "The setup wizard is the first screen on purpose, so the agent has a face before the chat opens. Voice uses the device speech engine. Keys are encrypted before they are stored and are never rendered back in full. The terminal only accepts a small allowlist, with a timeout and a size cap. Auth routes are rate limited. A health check tells the client whether the server and its keys are ready.",
      challenges:
        "Showing a real starting interface instead of dropping people into an empty chat. Rotating keys without losing the message that was just sent. Keeping a terminal useful while refusing anything outside the allowlist. Supporting both the single-file client and the React app against one backend.",
      result:
        "A personal agent whose first screen shows the face, the name, and the setup steps, then opens a chat workspace with voice, encrypted keys, and automatic rotation. The source is public on GitHub.",
    },
  },
];

const requestedProjects: Project[] = [
  {
    id: "secure-doc-ai",
    number: "02",
    name: "SecureDoc AI",
    tagline: "Enterprise RAG system with guardrails",
    description:
      "Developed an advanced Retrieval-Augmented Generation pipeline for enterprise document querying. It combines semantic and hierarchical chunking with hybrid vector and BM25 search, NeMo Guardrails to reduce prompt-injection and data-leakage risks, and a RAGAS evaluation framework for faithfulness, context precision, and answer relevance.",
    tags: ["RAG", "Milvus", "Pinecone", "NeMo Guardrails", "RAGAS"],
    github: "https://github.com/rriyansh",
    logo: "",
    cover: "",
    featured: true,
    languages: [],
    caseStudy: {
      problem:
        "Enterprise document assistants need to retrieve useful evidence while limiting unsafe instructions and unsupported answers.",
      solution:
        "A retrieval-augmented pipeline that pairs semantic and hierarchical chunking with hybrid vector and BM25 search, guarded generation, and automated evaluation.",
      features: [
        "Semantic and hierarchical document chunking",
        "Hybrid vector and BM25 retrieval",
        "Milvus or Pinecone vector storage",
        "NeMo Guardrails for prompt-injection and data-leakage protection",
        "RAGAS evaluation for faithfulness, context precision, and relevance",
      ],
      tech: ["RAG", "Milvus", "Pinecone", "BM25", "NeMo Guardrails", "RAGAS"],
      architecture:
        "Documents are chunked into retrieval-ready passages, indexed for vector and lexical search, and retrieved together before guarded answer generation.",
      development:
        "The pipeline combines semantic and hierarchical chunking, hybrid retrieval, NeMo Guardrails, and automated RAGAS evaluation.",
      challenges:
        "Balancing retrieval recall with grounded answers, while preventing unsafe instructions and measuring answer quality consistently.",
      result:
        "An enterprise document-querying system designed around hybrid retrieval, guarded generation, and measurable answer quality.",
    },
  },
  {
    id: "stream-search",
    number: "03",
    name: "StreamSearch",
    tagline: "Real-time multimodal video search",
    description:
      "Engineered a low-latency system for searching live video feeds with natural-language queries. CLIP and BLIP-2 create joint text-video embeddings, Apache Kafka streams events, TensorRT/ONNX optimizes model inference, and Qdrant retrieves matching video timestamps.",
    tags: ["CLIP", "BLIP-2", "Kafka", "TensorRT", "Qdrant"],
    github: "https://github.com/rriyansh",
    logo: "",
    cover: "",
    featured: true,
    languages: [],
    caseStudy: {
      problem:
        "Finding a specific moment in live or recorded video is difficult when feeds cannot be searched with ordinary language.",
      solution:
        "A streaming search pipeline that embeds video and text, indexes those vectors, and retrieves matching timestamps for natural-language queries.",
      features: [
        "Joint text-video embeddings with CLIP and BLIP-2",
        "Real-time event streaming with Apache Kafka",
        "Optimized inference using TensorRT or ONNX",
        "Qdrant vector storage and retrieval",
        "Search results linked to specific video timestamps",
      ],
      tech: ["CLIP", "BLIP-2", "Apache Kafka", "TensorRT", "ONNX", "Qdrant"],
      architecture:
        "A Kafka-based video-event stream feeds an optimized vision inference pipeline. Joint embeddings are indexed in Qdrant and matched against query embeddings.",
      development:
        "The system combines multimodal embedding generation, streaming infrastructure, optimized model inference, and vector search.",
      challenges:
        "Keeping video ingestion and inference low-latency while making timestamp-level results searchable through natural language.",
      result:
        "A multimodal video-search system designed to locate relevant moments in live feeds with low-latency retrieval.",
    },
  },
  {
    id: "ml-sentinel",
    number: "04",
    name: "ML-Sentinel",
    tagline: "MLOps pipeline with automated drift detection",
    description:
      "Architected an end-to-end MLOps pipeline for model training, deployment, and monitoring. Feast provides a consistent feature store, Evidently AI monitors production data for statistical and concept drift, and Kubeflow/Airflow orchestration can trigger retraining and redeployment when performance degrades.",
    tags: ["MLOps", "Feast", "Evidently AI", "Kubeflow", "Airflow"],
    github: "https://github.com/rriyansh",
    logo: "",
    cover: "",
    featured: true,
    languages: [],
    caseStudy: {
      problem:
        "Production models can degrade as data changes, and manual detection and retraining can delay a reliable response.",
      solution:
        "An MLOps workflow that standardizes features, monitors model inputs and performance, and orchestrates retraining and redeployment when needed.",
      features: [
        "End-to-end training and deployment workflow",
        "Feature consistency with Feast",
        "Statistical and concept drift monitoring with Evidently AI",
        "Kubeflow or Airflow workflow orchestration",
        "Automated retraining and redeployment triggers",
      ],
      tech: ["Feast", "Evidently AI", "Kubeflow", "Airflow", "MLOps"],
      architecture:
        "A feature store supplies consistent training and inference data. Monitoring evaluates production data and model behavior, while an orchestrator manages retraining and deployment workflows.",
      development:
        "The pipeline connects feature management, drift evaluation, workflow orchestration, and model lifecycle operations.",
      challenges:
        "Detecting meaningful data and concept drift without triggering unnecessary retraining, and coordinating safe model updates.",
      result:
        "An automated MLOps workflow for monitoring production models and responding to performance degradation.",
    },
  },
  {
    id: "scale-rec",
    number: "05",
    name: "ScaleRec",
    tagline: "Two-tower neural recommender system",
    description:
      "Designed a scalable, two-stage recommendation engine for e-commerce. A Two-Tower network creates user and item embeddings for FAISS approximate-nearest-neighbor candidate retrieval; an XGBoost model re-ranks candidates by click-through rate, with TorchServe and Redis supporting real-time responses.",
    tags: ["Two-Tower", "FAISS", "XGBoost", "TorchServe", "Redis"],
    github: "https://github.com/rriyansh",
    logo: "",
    cover: "",
    featured: true,
    languages: [],
    caseStudy: {
      problem:
        "Large catalogs need relevant recommendations with fast candidate retrieval and enough ranking quality for real-time use.",
      solution:
        "A two-stage recommender: neural user and item embeddings retrieve candidates, then an XGBoost model re-ranks them by predicted click-through rate.",
      features: [
        "Two-Tower user and item embedding models",
        "FAISS approximate-nearest-neighbor candidate retrieval",
        "XGBoost click-through-rate re-ranking",
        "TorchServe model serving",
        "Redis caching for real-time API responses",
      ],
      tech: ["Two-Tower neural network", "FAISS", "XGBoost", "TorchServe", "Redis"],
      architecture:
        "A retrieval stage embeds users and items and searches a FAISS index. A ranking stage scores retrieved candidates before serving recommendations through TorchServe with Redis caching.",
      development:
        "The design separates high-recall candidate generation from a secondary ranking model to balance throughput and relevance.",
      challenges:
        "Scaling nearest-neighbor retrieval and ranking while keeping recommendation responses suitable for real-time applications.",
      result:
        "A scalable two-stage recommendation architecture combining neural retrieval with feature-based re-ranking.",
    },
  },
  {
    id: "domain-tune",
    number: "06",
    name: "DomainTune",
    tagline: "Custom LLM fine-tuning and inference pipeline",
    description:
      "Developed a domain-specific LLM fine-tuning and inference workflow using open models such as Llama 3 8B or Mistral 7B. QLoRA supports parameter-efficient training, a curated instruction dataset guides tuning, W&B tracks experiments, and vLLM serves high-throughput inference.",
    tags: ["Llama 3", "Mistral", "QLoRA", "W&B", "vLLM"],
    github: "https://github.com/rriyansh",
    logo: "",
    cover: "",
    featured: true,
    languages: [],
    caseStudy: {
      problem:
        "Domain-specific language tasks can require specialized behavior while training and serving large models efficiently.",
      solution:
        "A fine-tuning workflow that curates instruction data, uses QLoRA to adapt an open model, tracks experiments, and serves the result with vLLM.",
      features: [
        "Fine-tuning open Llama 3 8B or Mistral 7B models",
        "QLoRA parameter-efficient training",
        "Curated instruction-tuning dataset",
        "Experiment tracking with Weights & Biases",
        "High-throughput inference using vLLM",
      ],
      tech: ["Llama 3", "Mistral", "PEFT", "QLoRA", "Weights & Biases", "vLLM"],
      architecture:
        "A curated instruction dataset feeds a PEFT/QLoRA fine-tuning process. Experiment metrics are tracked in W&B, and the resulting model is served through vLLM.",
      development:
        "The pipeline covers dataset preparation, parameter-efficient model adaptation, experiment tracking, and optimized inference serving.",
      challenges:
        "Adapting a capable model with limited GPU memory while maintaining a reliable evaluation and deployment workflow.",
      result:
        "A reusable domain-adaptation and inference workflow for open-source language models.",
    },
  },
];

export const projects = [
  ...projectCatalog.filter((project) => project.id === "epic-agent"),
  ...requestedProjects,
];

export const getFeaturedProjects = () => projects.filter((p) => p.featured);
export const getProjectById = (id: string) => projects.find((p) => p.id === id);
