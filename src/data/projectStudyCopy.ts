export const projectStudyLocales = ['en', 'fr', 'hi-Latn'] as const;
export type ProjectStudyLocale = typeof projectStudyLocales[number];
export const projectStudyLocaleLabels: Record<ProjectStudyLocale, string> = { en: 'English', fr: 'Français', 'hi-Latn': 'Hinglish' };
export type ProjectStudyCopy = { title: string; description: string; lead: string; status: string; byline: string; languageLabel: string; tocLabel: string; sections: { id: string; title: string; summary: string; points: string[] }[]; sourcesLabel: string; sources: { label: string; href: string }[] };
export const projectStudyCopy: Record<string, Record<ProjectStudyLocale, ProjectStudyCopy>> = {
  "llm-cost-router": {
    "en": {
      "title": "LLM Cost Router",
      "description": "A Python service that routes prompts to fast or reasoning models and measures provider usage. The tested upgrade streams the route decision before generation and skips provider calls for eligible exact-cache hits.",
      "lead": "A Python service that routes prompts to fast or reasoning models and measures provider usage. The tested upgrade streams the route decision before generation and skips provider calls for eligible exact-cache hits.",
      "status": "PR #4 passed CI; not merged. The savings figures are from a deterministic fixture, not provider billing.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Language",
      "tocLabel": "On this page",
      "sections": [
        {
          "id": "problem",
          "title": "Why this exists",
          "summary": "Repeated requests can incur repeated provider charges. Some prompts need a stronger reasoning model, while others can reuse a known answer or use a lower-cost route.",
          "points": []
        },
        {
          "id": "step-1",
          "title": "Check request and cache policy",
          "summary": "Expired entries, forced routes and unsuitable prompts do not reuse cache; approximate matching is opt-in.",
          "points": []
        },
        {
          "id": "step-2",
          "title": "Choose and emit a route",
          "summary": "FastAPI streams the selected route and reason before the provider answer. Embeddings are loaded lazily when Auto needs them.",
          "points": []
        },
        {
          "id": "step-3",
          "title": "Limit low-cost generation",
          "summary": "The fast route has a configurable output cap. A truncated reply is flagged and not cached.",
          "points": []
        },
        {
          "id": "step-4",
          "title": "Report usage separately",
          "summary": "Provider-reported tokens, missing counts, cache hits and estimated costs stay distinguishable.",
          "points": []
        },
        {
          "id": "verification",
          "title": "What was verified",
          "summary": "With the same simulated workload, the tested branch used 2 instead of 9 provider attempts and 180 instead of 1,170 reported fixture tokens. That is repeatable test evidence, not a claim about real invoices, usage, or savings.",
          "points": []
        }
      ],
      "sourcesLabel": "Sources and verification",
      "sources": [
        {
          "label": "PR #4",
          "href": "https://github.com/rriyansh/llm-cost-router/pull/4"
        },
        {
          "label": "Verified source",
          "href": "https://github.com/rriyansh/llm-cost-router/tree/2481c672f40ccfee743089402f72533868c7306d"
        },
        {
          "label": "Checks",
          "href": "https://github.com/rriyansh/llm-cost-router/actions/runs/49054625238"
        }
      ]
    },
    "fr": {
      "title": "LLM Cost Router",
      "description": "Un service Python qui choisit un modèle rapide ou de raisonnement et suit l’usage réel du fournisseur. La mise à jour testée annonce la décision avant la réponse et évite l’appel fournisseur si le cache exact est applicable.",
      "lead": "Un service Python qui choisit un modèle rapide ou de raisonnement et suit l’usage réel du fournisseur. La mise à jour testée annonce la décision avant la réponse et évite l’appel fournisseur si le cache exact est applicable.",
      "status": "La PR nº 4 a passé la CI ; elle n’est pas intégrée. Aucun coût réel n’a été mesuré.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Langue",
      "tocLabel": "Sur cette page",
      "sections": [
        {
          "id": "problem",
          "title": "Le problème",
          "summary": "Les requêtes répétées peuvent être facturées plusieurs fois, et toutes ne justifient pas un modèle coûteux.",
          "points": []
        },
        {
          "id": "step-1",
          "title": "Appliquer la politique du cache",
          "summary": "Les entrées expirées et les routes imposées contournent le cache. La recherche approximative est facultative.",
          "points": []
        },
        {
          "id": "step-2",
          "title": "Annoncer la décision",
          "summary": "FastAPI transmet la route avant la réponse ; les embeddings sont chargés à la demande.",
          "points": []
        },
        {
          "id": "step-3",
          "title": "Limiter la sortie rapide",
          "summary": "Le modèle rapide a un plafond configurable ; une réponse tronquée n’entre pas en cache.",
          "points": []
        },
        {
          "id": "step-4",
          "title": "Distinguer les mesures",
          "summary": "Les jetons déclarés, données manquantes et coûts estimés sont présentés séparément.",
          "points": []
        },
        {
          "id": "verification",
          "title": "Résultats et limites",
          "summary": "Le scénario contrôlé passe de 9 à 2 tentatives et de 1 170 à 180 jetons déclarés par le fournisseur simulé. Ce n’est pas une mesure de facturation réelle.",
          "points": []
        }
      ],
      "sourcesLabel": "Sources et vérification",
      "sources": [
        {
          "label": "PR #4",
          "href": "https://github.com/rriyansh/llm-cost-router/pull/4"
        },
        {
          "label": "Source vérifiée",
          "href": "https://github.com/rriyansh/llm-cost-router/tree/2481c672f40ccfee743089402f72533868c7306d"
        },
        {
          "label": "Vérifications",
          "href": "https://github.com/rriyansh/llm-cost-router/actions/runs/49054625238"
        }
      ]
    },
    "hi-Latn": {
      "title": "LLM Cost Router",
      "description": "Python router prompt ko fast ya reasoning model tak bhejta hai aur provider usage track karta hai. Tested update mein route reply se pehle stream hota hai aur eligible exact-cache hit par provider call nahi hoti.",
      "lead": "Python router prompt ko fast ya reasoning model tak bhejta hai aur provider usage track karta hai. Tested update mein route reply se pehle stream hota hai aur eligible exact-cache hit par provider call nahi hoti.",
      "status": "PR #4 ka CI pass hai, abhi merge nahi hua. Real billing verify nahi hui.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Bhasha",
      "tocLabel": "Is page par",
      "sections": [
        {
          "id": "problem",
          "title": "Ye kyun banaya",
          "summary": "Repeated prompts har baar bill ho sakte hain. Simple requests ke liye premium reasoning model hamesha zaroori nahi hota.",
          "points": []
        },
        {
          "id": "step-1",
          "title": "Cache policy check karo",
          "summary": "Expired entries aur force ki gayi routes cache reuse nahi karti. Semantic matching opt-in hai.",
          "points": []
        },
        {
          "id": "step-2",
          "title": "Route pehle dikhao",
          "summary": "FastAPI provider reply se pehle choice aur reason stream karta hai. Auto embeddings zaroorat par load karta hai.",
          "points": []
        },
        {
          "id": "step-3",
          "title": "Fast output limit rakho",
          "summary": "Fast route ka cap configurable hai; truncated answers cache nahi hote.",
          "points": []
        },
        {
          "id": "step-4",
          "title": "Usage alag report karo",
          "summary": "Reported tokens, missing counts, cache hits aur cost estimates alag rakhte hain.",
          "points": []
        },
        {
          "id": "verification",
          "title": "Kya verify hua",
          "summary": "Controlled fixture mein 9 ki jagah 2 provider attempts aur 1,170 ki jagah 180 tokens report hue. Ye real provider spending ka measurement nahi hai.",
          "points": []
        }
      ],
      "sourcesLabel": "Sources aur verification",
      "sources": [
        {
          "label": "PR #4",
          "href": "https://github.com/rriyansh/llm-cost-router/pull/4"
        },
        {
          "label": "Verified source",
          "href": "https://github.com/rriyansh/llm-cost-router/tree/2481c672f40ccfee743089402f72533868c7306d"
        },
        {
          "label": "Checks",
          "href": "https://github.com/rriyansh/llm-cost-router/actions/runs/49054625238"
        }
      ]
    }
  },
  "resoagent": {
    "en": {
      "title": "ResoAgent",
      "description": "How a document assistant retrieves evidence, verifies workspace membership and returns answers with traceable sources.",
      "lead": "ResoAgent combines document retrieval with source references so readers can inspect the evidence behind an answer. A separate company mode checks workspace membership before reading a shared corpus.",
      "status": "Backend, frontend and Docker jobs passed for the cited revision. No live model or company deployment was verified.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Language",
      "tocLabel": "On this page",
      "sections": [
        {
          "id": "architecture",
          "title": "How is an answer assembled?",
          "summary": "The Next.js interface sends a question to the Python API. Indexed passages are selected and returned with source references alongside the answer.",
          "points": [
            "Use citations to check that a response matches the referenced text, not as a guarantee that the answer is correct.",
            "The personal workflow and company workflow use distinct API paths."
          ]
        },
        {
          "id": "permissions",
          "title": "Where is the access boundary?",
          "summary": "Company mode validates the account and workspace membership before retrieving from that workspace.",
          "points": [
            "The boundary is at workspace level, not at individual document level.",
            "A deployment still needs a configured identity provider, protected storage and an approved model."
          ]
        },
        {
          "id": "validation",
          "title": "What should a rollout verify?",
          "summary": "Test correct and missing evidence, rejected memberships and documents with similar names across separate workspaces.",
          "points": [
            "Use a synthetic corpus to check the retrieved passages and references together.",
            "Check configuration and runtime model behaviour independently of CI before inviting real teams."
          ]
        }
      ],
      "sourcesLabel": "Sources and verification",
      "sources": [
        {
          "label": "Reviewed source code",
          "href": "https://github.com/rriyansh/RAG-Assistant/tree/5d61d0df4e4333fdf46a76e1e4be7542d33b2800"
        },
        {
          "label": "src/api/company_store.py",
          "href": "https://github.com/rriyansh/RAG-Assistant/blob/5d61d0df4e4333fdf46a76e1e4be7542d33b2800/src/api/company_store.py"
        },
        {
          "label": "docs/company-mode.md",
          "href": "https://github.com/rriyansh/RAG-Assistant/blob/5d61d0df4e4333fdf46a76e1e4be7542d33b2800/docs/company-mode.md"
        },
        {
          "label": "GitHub verification",
          "href": "https://github.com/rriyansh/RAG-Assistant/actions/runs/47683489002/job/146189698154"
        }
      ]
    },
    "fr": {
      "title": "ResoAgent",
      "description": "Comment un assistant documentaire retrouve les preuves, contrôle l’appartenance à un espace et fournit des réponses sourcées.",
      "lead": "ResoAgent lie les réponses aux passages indexés pour que le lecteur puisse vérifier les preuves. Le mode entreprise vérifie l’appartenance à un espace avant d’accéder à son corpus partagé.",
      "status": "Les tâches backend, frontend et Docker ont réussi à la révision citée. Aucun modèle réel ou déploiement d’entreprise n’a été vérifié.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Langue",
      "tocLabel": "Sur cette page",
      "sections": [
        {
          "id": "architecture",
          "title": "Comment la réponse est-elle construite ?",
          "summary": "L’interface Next.js transmet la question à l’API Python, qui sélectionne des passages et renvoie leurs références avec la réponse.",
          "points": [
            "Vérifier la concordance du passage et de la réponse ; une citation ne garantit pas l’exactitude.",
            "Les flux personnel et entreprise utilisent des points d’accès distincts."
          ]
        },
        {
          "id": "permissions",
          "title": "Où se situe la limite d’accès ?",
          "summary": "Le mode entreprise valide le compte et l’appartenance avant de lire le corpus de l’espace concerné.",
          "points": [
            "L’accès est géré par espace, pas par document.",
            "Le déploiement exige un fournisseur d’identité configuré, un stockage protégé et un modèle approuvé."
          ]
        },
        {
          "id": "validation",
          "title": "Que vérifier avant le déploiement ?",
          "summary": "Tester les preuves présentes ou absentes, les membres refusés et des documents de noms proches dans des espaces distincts.",
          "points": [
            "Utiliser un corpus synthétique et contrôler ensemble passages et références.",
            "Vérifier configuration et comportement du modèle indépendamment des tests CI avant un déploiement réel."
          ]
        }
      ],
      "sourcesLabel": "Sources et vérification",
      "sources": [
        {
          "label": "Code source examiné",
          "href": "https://github.com/rriyansh/RAG-Assistant/tree/5d61d0df4e4333fdf46a76e1e4be7542d33b2800"
        },
        {
          "label": "src/api/company_store.py",
          "href": "https://github.com/rriyansh/RAG-Assistant/blob/5d61d0df4e4333fdf46a76e1e4be7542d33b2800/src/api/company_store.py"
        },
        {
          "label": "docs/company-mode.md",
          "href": "https://github.com/rriyansh/RAG-Assistant/blob/5d61d0df4e4333fdf46a76e1e4be7542d33b2800/docs/company-mode.md"
        },
        {
          "label": "Vérification GitHub",
          "href": "https://github.com/rriyansh/RAG-Assistant/actions/runs/47683489002/job/146189698154"
        }
      ]
    },
    "hi-Latn": {
      "title": "ResoAgent",
      "description": "Document assistant ka retrieval, workspace membership check aur source references ke saath answers kaise kaam karte hain.",
      "lead": "ResoAgent indexed documents se answer banata hai aur source references deta hai taaki reader evidence inspect kar sake. Separate company mode shared corpus padhne se pehle workspace membership verify karta hai.",
      "status": "Cited revision ki backend, frontend aur Docker jobs pass hui. Live model aur company deployment verify nahi hue.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Language",
      "tocLabel": "Is page par",
      "sections": [
        {
          "id": "architecture",
          "title": "Answer kaise banta hai?",
          "summary": "Next.js interface Python API ko question bhejta hai. Selected document passages ke references answer ke saath aate hain.",
          "points": [
            "Citation se source match karo; citation answer correct hone ki guarantee nahi.",
            "Personal aur company flow alag API routes use karte hain."
          ]
        },
        {
          "id": "permissions",
          "title": "Access boundary kya hai?",
          "summary": "Company mode pehle account aur workspace membership verify karta hai, phir us workspace se retrieve karta hai.",
          "points": [
            "Access workspace level par hai, har document ke level par nahi.",
            "Deployment mein configured identity provider, protected storage aur approved model chahiye."
          ]
        },
        {
          "id": "validation",
          "title": "Rollout se pehle kya test karein?",
          "summary": "Supporting ya missing evidence, denied memberships aur separate workspaces mein same filename test karo.",
          "points": [
            "Synthetic corpus se passages aur references dono check karo.",
            "Real teams ko onboard karne se pehle CI ke alawa runtime model aur configuration verify karo."
          ]
        }
      ],
      "sourcesLabel": "Sources aur verification",
      "sources": [
        {
          "label": "Review kiya hua source code",
          "href": "https://github.com/rriyansh/RAG-Assistant/tree/5d61d0df4e4333fdf46a76e1e4be7542d33b2800"
        },
        {
          "label": "src/api/company_store.py",
          "href": "https://github.com/rriyansh/RAG-Assistant/blob/5d61d0df4e4333fdf46a76e1e4be7542d33b2800/src/api/company_store.py"
        },
        {
          "label": "docs/company-mode.md",
          "href": "https://github.com/rriyansh/RAG-Assistant/blob/5d61d0df4e4333fdf46a76e1e4be7542d33b2800/docs/company-mode.md"
        },
        {
          "label": "GitHub verification check",
          "href": "https://github.com/rriyansh/RAG-Assistant/actions/runs/47683489002/job/146189698154"
        }
      ]
    }
  },
  "local-rag-pipeline-visualizer": {
    "en": {
      "title": "Local RAG Pipeline Visualizer",
      "description": "A TypeScript walkthrough of document ingestion, chunking, embeddings, retrieval and grounded output, with an honest runtime audit.",
      "lead": "This project makes RAG stages visible rather than presenting only a final answer. The dependency-free TypeScript module describes a five-stage flow, and the portfolio motion illustrates how it could work.",
      "status": "The TypeScript stage builder was reviewed. The checked-in Python pipeline is not runnable as plain Python from this revision.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Language",
      "tocLabel": "On this page",
      "sections": [
        {
          "id": "architecture",
          "title": "What does the visualizer model?",
          "summary": "The TypeScript builder emits stages for intake, chunking, embeddings, retrieval and grounded output. The stage data represents readiness and explanatory labels.",
          "points": [
            "A nonzero document count makes the intake and chunking stages ready in the representation.",
            "The animation is conceptual rather than a recording of actual retrieval."
          ]
        },
        {
          "id": "use-cases",
          "title": "When is the visual representation useful?",
          "summary": "Use it for teaching, wireframes or explaining why retrieval quality can affect a final answer.",
          "points": [
            "Show the selected text and source when real retrieval is added; do not imply a cited answer unless it exists.",
            "The proposed Python route mentions Streamlit, Ollama and Chroma; that is separate from the working TypeScript stage representation."
          ]
        },
        {
          "id": "validation",
          "title": "What must change before running the Python path?",
          "summary": "The reviewed ingest.py and rag.py failed Python syntax checks because shell heredoc wrappers are committed; app.py also starts with a wrapper.",
          "points": [
            "Restore plain Python files and verify imports first.",
            "Then use a known local fixture to verify ingestion, retrieval, citations and behaviour without matching evidence."
          ]
        }
      ],
      "sourcesLabel": "Sources and verification",
      "sources": [
        {
          "label": "Reviewed source code",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/tree/932dab12c1ed127286262217bdfb6327f0b72ab7"
        },
        {
          "label": "src/pipeline.ts",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/932dab12c1ed127286262217bdfb6327f0b72ab7/src/pipeline.ts"
        },
        {
          "label": "ingest.py",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/932dab12c1ed127286262217bdfb6327f0b72ab7/ingest.py"
        },
        {
          "label": "rag.py",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/932dab12c1ed127286262217bdfb6327f0b72ab7/rag.py"
        }
      ]
    },
    "fr": {
      "title": "Visualiseur de pipeline RAG local",
      "description": "Un parcours TypeScript de l’ingestion à la réponse sourcée, accompagné d’un audit transparent de la partie Python.",
      "lead": "Ce projet rend visibles les étapes RAG plutôt que d’afficher seulement une réponse finale. Un module TypeScript sans dépendance décrit cinq étapes et l’animation du portfolio en illustre le déroulement.",
      "status": "Le module TypeScript a été examiné. Le pipeline Python de cette révision ne peut pas s’exécuter tel quel comme du Python standard.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Langue",
      "tocLabel": "Sur cette page",
      "sections": [
        {
          "id": "architecture",
          "title": "Que représente le visualiseur ?",
          "summary": "Le module TypeScript produit les étapes d’entrée, de découpage, de vectorisation, de recherche et de réponse fondée sur les sources.",
          "points": [
            "Un nombre de documents supérieur à zéro rend l’entrée et le découpage prêts dans la représentation.",
            "L’animation est conceptuelle, pas un enregistrement d’une véritable recherche."
          ]
        },
        {
          "id": "use-cases",
          "title": "Quand cette visualisation est-elle utile ?",
          "summary": "Elle aide à enseigner, concevoir une interface ou expliquer l’effet de la recherche sur la réponse finale.",
          "points": [
            "Lorsqu’une vraie recherche est ajoutée, afficher le passage et la source sélectionnés ; ne pas annoncer de citation inexistante.",
            "La piste Python proposée avec Streamlit, Ollama et Chroma est distincte de la représentation TypeScript."
          ]
        },
        {
          "id": "validation",
          "title": "Que modifier avant de lancer Python ?",
          "summary": "ingest.py et rag.py échouent à la vérification syntaxique car ils contiennent des blocs de shell ; app.py commence aussi par un tel bloc.",
          "points": [
            "Rétablir les fichiers Python purs et vérifier leurs imports.",
            "Puis utiliser des données de test connues pour vérifier ingestion, recherche, références et comportement sans preuve."
          ]
        }
      ],
      "sourcesLabel": "Sources et vérification",
      "sources": [
        {
          "label": "Code source examiné",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/tree/932dab12c1ed127286262217bdfb6327f0b72ab7"
        },
        {
          "label": "src/pipeline.ts",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/932dab12c1ed127286262217bdfb6327f0b72ab7/src/pipeline.ts"
        },
        {
          "label": "ingest.py",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/932dab12c1ed127286262217bdfb6327f0b72ab7/ingest.py"
        },
        {
          "label": "rag.py",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/932dab12c1ed127286262217bdfb6327f0b72ab7/rag.py"
        }
      ]
    },
    "hi-Latn": {
      "title": "Local RAG Pipeline Visualizer",
      "description": "Document ingestion se grounded answer tak RAG stages ka TypeScript walkthrough, aur Python runtime ki verification limits.",
      "lead": "Yeh project sirf final answer nahi dikhata; RAG ke beech ke stages samjhata hai. Dependency-free TypeScript module paanch stages represent karta hai aur portfolio animation unka conceptual flow dikhata hai.",
      "status": "TypeScript stage builder review hua. Is revision ka Python checkout plain Python ke roop mein runnable nahi hai.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Language",
      "tocLabel": "Is page par",
      "sections": [
        {
          "id": "architecture",
          "title": "Visualizer kya model karta hai?",
          "summary": "TypeScript builder intake, chunking, embeddings, retrieval aur grounded output ke stages emit karta hai.",
          "points": [
            "Document count zero se zyada ho to representation mein intake aur chunking ready hote hain.",
            "Animation conceptual hai, actual retrieval recording nahi."
          ]
        },
        {
          "id": "use-cases",
          "title": "Yeh visualization kahan useful hai?",
          "summary": "Teaching, UI wireframes aur retrieval quality answer ko kaise affect karti hai samjhane ke liye.",
          "points": [
            "Real retrieval add ho to selected text aur source dikhao; bina evidence citation claim mat karo.",
            "Proposed Streamlit, Ollama aur Chroma Python path TypeScript stage model se alag hai."
          ]
        },
        {
          "id": "validation",
          "title": "Python path chalane se pehle kya badalna hai?",
          "summary": "Reviewed ingest.py aur rag.py shell heredoc wrappers ki wajah se Python syntax checks fail karte hain. app.py bhi wrapper se shuru hota hai.",
          "points": [
            "Files ko plain Python mein restore karke imports verify karo.",
            "Known local test documents se ingestion, retrieval, citations aur no-evidence behaviour check karo."
          ]
        }
      ],
      "sourcesLabel": "Sources aur verification",
      "sources": [
        {
          "label": "Review kiya hua source code",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/tree/932dab12c1ed127286262217bdfb6327f0b72ab7"
        },
        {
          "label": "src/pipeline.ts",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/932dab12c1ed127286262217bdfb6327f0b72ab7/src/pipeline.ts"
        },
        {
          "label": "ingest.py",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/932dab12c1ed127286262217bdfb6327f0b72ab7/ingest.py"
        },
        {
          "label": "rag.py",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/932dab12c1ed127286262217bdfb6327f0b72ab7/rag.py"
        }
      ]
    }
  },
  "hybrid-rag-with-reranking": {
    "en": {
      "title": "Hybrid RAG with Reranking",
      "description": "Trace document ingestion, Qdrant and BM25 retrieval, passage reranking and cited answers with an explicit no-evidence path.",
      "lead": "This FastAPI workbench combines semantic vector search with BM25 keyword retrieval. It reranks the merged candidates and passes supporting passages to the answer path while retaining source metadata.",
      "status": "For the cited revision GitHub verification failed in two workspace tests. Real OCR and live provider calls were not verified.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Language",
      "tocLabel": "On this page",
      "sections": [
        {
          "id": "architecture",
          "title": "How do the retrieval paths combine?",
          "summary": "Uploads are staged and checked by content hash. PDF text or optional local image OCR is split and indexed with document and page metadata.",
          "points": [
            "Qdrant finds passages by meaning; BM25 helps capture exact terms and identifiers.",
            "Candidates are combined and reranked; without sufficient evidence, the explicit no-evidence path avoids generating a supposedly grounded answer."
          ]
        },
        {
          "id": "scope",
          "title": "What does image support mean?",
          "summary": "Image handling uses OCR to produce text; it is not generalized image understanding.",
          "points": [
            "Use source names and page metadata to audit selected passages.",
            "Test paraphrases, exact identifiers and documents with no matching information as separate cases."
          ]
        },
        {
          "id": "validation",
          "title": "What did verification show?",
          "summary": "The cited hosted run failed in two workspace API tests because the /status test fixture omitted source_records.",
          "points": [
            "The failure is specific to the test fixture at this revision; the run does not prove passage quality or live provider behaviour.",
            "Recheck CI, OCR and retrieval quality on fixed fixtures before deploying."
          ]
        }
      ],
      "sourcesLabel": "Sources and verification",
      "sources": [
        {
          "label": "Reviewed source code",
          "href": "https://github.com/rriyansh/hybrid-rag-with-reranking/tree/fe6cfb31c88ee809cd041583969070e6ab9529f4"
        },
        {
          "label": "backend/api.py",
          "href": "https://github.com/rriyansh/hybrid-rag-with-reranking/blob/fe6cfb31c88ee809cd041583969070e6ab9529f4/backend/api.py"
        },
        {
          "label": "backend/core/rag_engine.py",
          "href": "https://github.com/rriyansh/hybrid-rag-with-reranking/blob/fe6cfb31c88ee809cd041583969070e6ab9529f4/backend/core/rag_engine.py"
        },
        {
          "label": "backend/core/ocr.py",
          "href": "https://github.com/rriyansh/hybrid-rag-with-reranking/blob/fe6cfb31c88ee809cd041583969070e6ab9529f4/backend/core/ocr.py"
        },
        {
          "label": "GitHub verification",
          "href": "https://github.com/rriyansh/hybrid-rag-with-reranking/actions/runs/48812892519/job/150080724971"
        }
      ]
    },
    "fr": {
      "title": "RAG hybride avec reclassement",
      "description": "Suivez l’ingestion, la recherche Qdrant et BM25, le reclassement et les réponses citées, y compris le cas sans preuve.",
      "lead": "Cet atelier FastAPI associe la recherche sémantique à BM25. Il fusionne et reclasse les passages, puis transmet les éléments utiles à la génération sans perdre leurs métadonnées.",
      "status": "La vérification GitHub de la révision citée échoue sur deux tests d’espace de travail. Ni OCR réel ni appel à un fournisseur réel n’ont été vérifiés.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Langue",
      "tocLabel": "Sur cette page",
      "sections": [
        {
          "id": "architecture",
          "title": "Comment les recherches se complètent-elles ?",
          "summary": "Les fichiers sont préparés et contrôlés par empreinte. Le texte PDF ou issu d’un OCR local facultatif est découpé et indexé avec ses métadonnées.",
          "points": [
            "Qdrant cherche par similarité de sens ; BM25 aide à retrouver termes et identifiants exacts.",
            "Les candidats sont fusionnés et reclassés. En l’absence de preuve, le flux ne génère pas de réponse supposée sourcée."
          ]
        },
        {
          "id": "scope",
          "title": "Que signifie la prise en charge des images ?",
          "summary": "L’OCR transforme l’image en texte ; il ne s’agit pas de compréhension visuelle générale.",
          "points": [
            "Examiner les noms et numéros de page pour vérifier les passages retenus.",
            "Tester distinctement paraphrases, identifiants exacts et requêtes sans information correspondante."
          ]
        },
        {
          "id": "validation",
          "title": "Quel est le résultat de la vérification ?",
          "summary": "Deux tests d’API échouent car la fixture de /status ne contient pas source_records à cette révision.",
          "points": [
            "Cet échec concerne la fixture ; il ne démontre ni la qualité du classement ni le bon fonctionnement d’un fournisseur.",
            "Relancer la CI et tester OCR et recherche sur des exemples contrôlés avant déploiement."
          ]
        }
      ],
      "sourcesLabel": "Sources et vérification",
      "sources": [
        {
          "label": "Code source examiné",
          "href": "https://github.com/rriyansh/hybrid-rag-with-reranking/tree/fe6cfb31c88ee809cd041583969070e6ab9529f4"
        },
        {
          "label": "backend/api.py",
          "href": "https://github.com/rriyansh/hybrid-rag-with-reranking/blob/fe6cfb31c88ee809cd041583969070e6ab9529f4/backend/api.py"
        },
        {
          "label": "backend/core/rag_engine.py",
          "href": "https://github.com/rriyansh/hybrid-rag-with-reranking/blob/fe6cfb31c88ee809cd041583969070e6ab9529f4/backend/core/rag_engine.py"
        },
        {
          "label": "backend/core/ocr.py",
          "href": "https://github.com/rriyansh/hybrid-rag-with-reranking/blob/fe6cfb31c88ee809cd041583969070e6ab9529f4/backend/core/ocr.py"
        },
        {
          "label": "Vérification GitHub",
          "href": "https://github.com/rriyansh/hybrid-rag-with-reranking/actions/runs/48812892519/job/150080724971"
        }
      ]
    },
    "hi-Latn": {
      "title": "Hybrid RAG with Reranking",
      "description": "Document upload, Qdrant aur BM25 retrieval, reranking aur cited answer ka flow, including no-evidence case.",
      "lead": "FastAPI workbench semantic vector search aur BM25 keyword search combine karta hai. Merged passages rerank hote hain aur supporting text ke saath source metadata answer path tak rehta hai.",
      "status": "Cited revision ki GitHub verification do workspace tests mein fail hui. Real OCR aur live provider calls verify nahi hue.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Language",
      "tocLabel": "Is page par",
      "sections": [
        {
          "id": "architecture",
          "title": "Dono retrieval paths kaise judte hain?",
          "summary": "Upload stage hota hai, content hash check hota hai, aur PDF text ya optional local OCR document aur page metadata ke saath index hota hai.",
          "points": [
            "Qdrant meaning se search karta hai; BM25 exact words aur identifiers pakadne mein useful hai.",
            "Candidates merge aur rerank hote hain. Evidence missing ho to explicit no-evidence path grounded answer ka jhootha claim nahi karta."
          ]
        },
        {
          "id": "scope",
          "title": "Image support se kya matlab hai?",
          "summary": "OCR image se text nikalta hai; yeh general visual understanding nahi hai.",
          "points": [
            "Selected passage ko verify karne ke liye source name aur page metadata dekho.",
            "Paraphrase, exact identifier aur no-match questions alag test karo."
          ]
        },
        {
          "id": "validation",
          "title": "Verification mein kya mila?",
          "summary": "Cited hosted run mein /status fixture ke source_records missing the, isliye do workspace API tests fail hue.",
          "points": [
            "Yeh us revision ke test fixture ka issue hai; run retrieval quality ya live model behaviour prove nahi karta.",
            "Deploy se pehle CI, OCR aur retrieval ko known test inputs par dobara check karo."
          ]
        }
      ],
      "sourcesLabel": "Sources aur verification",
      "sources": [
        {
          "label": "Review kiya hua source code",
          "href": "https://github.com/rriyansh/hybrid-rag-with-reranking/tree/fe6cfb31c88ee809cd041583969070e6ab9529f4"
        },
        {
          "label": "backend/api.py",
          "href": "https://github.com/rriyansh/hybrid-rag-with-reranking/blob/fe6cfb31c88ee809cd041583969070e6ab9529f4/backend/api.py"
        },
        {
          "label": "backend/core/rag_engine.py",
          "href": "https://github.com/rriyansh/hybrid-rag-with-reranking/blob/fe6cfb31c88ee809cd041583969070e6ab9529f4/backend/core/rag_engine.py"
        },
        {
          "label": "backend/core/ocr.py",
          "href": "https://github.com/rriyansh/hybrid-rag-with-reranking/blob/fe6cfb31c88ee809cd041583969070e6ab9529f4/backend/core/ocr.py"
        },
        {
          "label": "GitHub verification check",
          "href": "https://github.com/rriyansh/hybrid-rag-with-reranking/actions/runs/48812892519/job/150080724971"
        }
      ]
    }
  },
  "slm-invoice-json-extractor": {
    "en": {
      "title": "SLM Invoice JSON Extractor",
      "description": "An invoice-to-JSON prototype using local Ollama inference and a Pydantic schema. The tested OCR upgrade accepts scans and mixed PDFs, uses embedded page text where available and runs local OCR on scanned pages.",
      "lead": "An invoice-to-JSON prototype using local Ollama inference and a Pydantic schema. The tested OCR upgrade accepts scans and mixed PDFs, uses embedded page text where available and runs local OCR on scanned pages.",
      "status": "OCR PR #1 passed CI; not merged. Local model inference was mocked and extraction accuracy was not benchmarked.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Language",
      "tocLabel": "On this page",
      "sections": [
        {
          "id": "problem",
          "title": "Why this exists",
          "summary": "Scanned invoices are difficult to inspect and often lack selectable text. Parsing also needs to distinguish missing or low-confidence fields from valid accounting data.",
          "points": []
        },
        {
          "id": "step-1",
          "title": "Read the PDF text layer",
          "summary": "Poppler extracts embedded text page by page where available.",
          "points": []
        },
        {
          "id": "step-2",
          "title": "Use OCR only where needed",
          "summary": "Tesseract handles scanned pages and supported images locally. The CLI supports language and OCR mode options.",
          "points": []
        },
        {
          "id": "step-3",
          "title": "Review the extracted text",
          "summary": "OCR-only mode reports page order, extraction method and available OCR confidence without calling a model.",
          "points": []
        },
        {
          "id": "step-4",
          "title": "Validate structured output",
          "summary": "The configured Ollama model receives extracted text, then Pydantic verifies field types before returning JSON.",
          "points": []
        },
        {
          "id": "verification",
          "title": "What was verified",
          "summary": "Real OCR tests recognized a synthetic scan and preserved page order in a mixed PDF. Mocked model tests check the JSON contract, not extraction accuracy, a trained artifact, or production readiness.",
          "points": []
        }
      ],
      "sourcesLabel": "Sources and verification",
      "sources": [
        {
          "label": "PR #1",
          "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/pull/1"
        },
        {
          "label": "Verified source",
          "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/tree/3bf3780415cb152cf2c8c8c9efb369214611d00e"
        },
        {
          "label": "Checks",
          "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/actions/runs/49054667502"
        }
      ]
    },
    "fr": {
      "title": "SLM Invoice JSON Extractor",
      "description": "Un prototype qui transforme les factures en JSON avec Ollama et Pydantic. L’ajout OCR testé lit les images et PDF mixtes, privilégie le texte intégré et traite localement les pages numérisées.",
      "lead": "Un prototype qui transforme les factures en JSON avec Ollama et Pydantic. L’ajout OCR testé lit les images et PDF mixtes, privilégie le texte intégré et traite localement les pages numérisées.",
      "status": "La PR OCR nº 1 a passé la CI ; elle n’est pas intégrée. L’inférence Ollama a été simulée.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Langue",
      "tocLabel": "Sur cette page",
      "sections": [
        {
          "id": "problem",
          "title": "Le problème",
          "summary": "Les factures numérisées ne contiennent pas toujours de texte sélectionnable. Un contrôle du schéma ne garantit pas que les champs ont été correctement lus.",
          "points": []
        },
        {
          "id": "step-1",
          "title": "Lire le texte intégré",
          "summary": "Poppler extrait le texte disponible page par page.",
          "points": []
        },
        {
          "id": "step-2",
          "title": "Traiter les pages numérisées",
          "summary": "Tesseract reconnaît le texte localement. Les options de langue et de mode sont configurables.",
          "points": []
        },
        {
          "id": "step-3",
          "title": "Contrôler le résultat OCR",
          "summary": "Le mode OCR seul fournit le texte, l’ordre des pages et une confiance indicative sans appeler le modèle.",
          "points": []
        },
        {
          "id": "step-4",
          "title": "Valider le JSON",
          "summary": "Ollama reçoit le texte. Pydantic vérifie les champs avant la sortie JSON.",
          "points": []
        },
        {
          "id": "verification",
          "title": "Résultats et limites",
          "summary": "Les tests OCR réels couvrent un scan synthétique et un PDF mixte. L’inférence a été simulée ; aucune précision ni mise en production n’a été vérifiée.",
          "points": []
        }
      ],
      "sourcesLabel": "Sources et vérification",
      "sources": [
        {
          "label": "PR #1",
          "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/pull/1"
        },
        {
          "label": "Source vérifiée",
          "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/tree/3bf3780415cb152cf2c8c8c9efb369214611d00e"
        },
        {
          "label": "Vérifications",
          "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/actions/runs/49054667502"
        }
      ]
    },
    "hi-Latn": {
      "title": "SLM Invoice JSON Extractor",
      "description": "Local Ollama aur Pydantic se invoice ko JSON mein convert karne wala prototype. Tested OCR update scans aur mixed PDFs mein built-in text pehle read karta hai aur scanned pages par local OCR chalata hai.",
      "lead": "Local Ollama aur Pydantic se invoice ko JSON mein convert karne wala prototype. Tested OCR update scans aur mixed PDFs mein built-in text pehle read karta hai aur scanned pages par local OCR chalata hai.",
      "status": "OCR PR #1 ka CI pass hai, abhi merge nahi hua. Ollama inference fixture se test hui.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Bhasha",
      "tocLabel": "Is page par",
      "sections": [
        {
          "id": "problem",
          "title": "Ye kyun banaya",
          "summary": "Scan mein selectable text nahi hota. Structure valid hone ka matlab ye nahi ki har field invoice se sahi copy hui.",
          "points": []
        },
        {
          "id": "step-1",
          "title": "PDF text layer read karo",
          "summary": "Poppler available text ko page-wise nikalta hai.",
          "points": []
        },
        {
          "id": "step-2",
          "title": "Scan par local OCR lagao",
          "summary": "Tesseract image aur scanned pages read karta hai. Language aur OCR mode configurable hain.",
          "points": []
        },
        {
          "id": "step-3",
          "title": "OCR results review karo",
          "summary": "OCR-only mode model call ke bina page order, extraction method aur available confidence return karta hai.",
          "points": []
        },
        {
          "id": "step-4",
          "title": "JSON validate karo",
          "summary": "Configured Ollama model output deta hai. Pydantic field types check karta hai.",
          "points": []
        },
        {
          "id": "verification",
          "title": "Kya verify hua",
          "summary": "Real OCR tests ne synthetic invoice aur mixed PDF verify ki. LLM tests fixture-based the; model accuracy ya production use verify nahi hua.",
          "points": []
        }
      ],
      "sourcesLabel": "Sources aur verification",
      "sources": [
        {
          "label": "PR #1",
          "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/pull/1"
        },
        {
          "label": "Verified source",
          "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/tree/3bf3780415cb152cf2c8c8c9efb369214611d00e"
        },
        {
          "label": "Checks",
          "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/actions/runs/49054667502"
        }
      ]
    }
  },
  "mcp-api-bridge": {
    "en": {
      "title": "MCP API Bridge: OpenAPI to MCP Generator",
      "description": "Explore MCP API Bridge, a work-in-progress OpenAPI-to-MCP generator and MCP-to-REST bridge. See the proposed design and an illustrated invoice example.",
      "lead": "MCP API Bridge is a work-in-progress OpenAPI-to-MCP generator and MCP-to-REST bridge. Its proposed shared format, BridgeIR, connects REST endpoints with tools from a local stdio MCP server. The portfolio preview illustrates one direction with a mock invoice response, not a live billing call.",
      "status": "Public repository and source scaffold reviewed. The runtime bridge, code generator and real API calls are not verified.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Language",
      "tocLabel": "On this page",
      "sections": [
        {
          "id": "problem",
          "title": "Why an HTTP endpoint is not yet a model tool",
          "summary": "An OpenAPI operation describes the details of an HTTP request. A tool also needs a meaningful name, a brief decision-oriented description, well-defined arguments and predictable results.",
          "points": [
            "Separate what the tool does from how it connects: an agent supplies invoice arguments, while a server owns connection settings, authorization and request execution.",
            "Good descriptions identify when the tool is appropriate, what is required and whether the operation changes data."
          ]
        },
        {
          "id": "architecture",
          "title": "How the invoice example maps to a tool",
          "summary": "The preview displays an OpenAPI 3.1 billing file with GET /v2/invoices/{id} and POST /v2/invoices, and illustrates create_invoice for the POST operation.",
          "points": [
            "Illustrated flow: choose an approved operation → map arguments into an input schema → validate sample values → display the sample result. The preview does not fetch an API, generate a runnable server, or execute this operation.",
            "A real mapper would resolve permitted schema references, preserve required fields and types, and retain the original HTTP method, path, query and body separately from the visible tool name."
          ]
        },
        {
          "id": "reverse-flow",
          "title": "What is the reverse MCP-to-REST flow?",
          "summary": "The proposed reverse mode would discover available tools from a local stdio MCP server, select a permitted subset, and expose typed HTTP endpoints for existing applications.",
          "points": [
            "Normalize both directions into BridgeIR so tool selection, field mapping and transport handling can be tested separately.",
            "Validate error mapping, session lifecycle and reuse before promising a real gateway. The current preview does not implement the reverse flow."
          ]
        },
        {
          "id": "contracts",
          "title": "How to handle schemas and results",
          "summary": "A robust implementation should define what subset of OpenAPI it supports and reject unsupported or ambiguous operations rather than silently creating a broken tool.",
          "points": [
            "Test required and optional inputs, nested objects, enums, nullable values and string/number differences. Validate again on the server so a client-supplied schema is not the only contract.",
            "Map success and error outcomes deliberately. Keep stable machine-readable fields for downstream code and concise errors for the client; a successful HTTP status alone does not guarantee the payload matches the contract."
          ]
        },
        {
          "id": "use-cases",
          "title": "Where this pattern fits and where it does not",
          "summary": "Read-only lookup tools, internal report retrieval and sandbox operations make suitable first integrations. The mock invoice example is useful for explaining a write without touching real billing data.",
          "points": [
            "Prefer a small allowlist of well-named operations over exposing all routes from a large API. Test whether a client chooses the right tool, including when it should not invoke any.",
            "Keep authentication outside agent-provided arguments. For real invoices, require authorized human confirmation, documented permissions and an idempotency policy before allowing writes."
          ]
        },
        {
          "id": "validation",
          "title": "What evidence is available?",
          "summary": "The public repository contains a design README and starter files. The separate portfolio animation demonstrates the mapping with mock data. Neither shows that the bridge can run yet.",
          "points": [
            "A production test should inspect tool discovery, input schema, missing and invalid values, response parsing, API failures and permissions against a sandbox with fixed fixtures.",
            "Run read-only integration checks first, then verify that repeated writes do not create duplicate objects and that no mutation happens without confirmation. No such server or upstream run was verified here."
          ]
        },
        {
          "id": "limits",
          "title": "What would a release require?",
          "summary": "An actual service needs an MCP client/server integration, a controlled credential source and per-operation access rules. The animation does not implement these.",
          "points": [
            "Constrain outbound destinations, use timeouts and least-privilege credentials, and audit the selected operation and outcome without recording sensitive payloads.",
            "Publish example configurations, an explicit scope and a dated compatibility test. Do not present a mock invoice result as proof of a live API integration."
          ]
        }
      ],
      "sourcesLabel": "Sources and verification",
      "sources": [
        {
          "label": "MCP API Bridge on GitHub (work in progress)",
          "href": "https://github.com/rriyansh/mcp-api-bridge"
        },
        {
          "label": "Verified portfolio demo source",
          "href": "https://github.com/rriyansh/rriyansh-portfolio/blob/0bbe27a1295d58ce83b0c8b9aff86894a92fb6d7/src/components/projects/api-to-mcp-preview.html"
        }
      ]
    },
    "fr": {
      "title": "MCP API Bridge : générateur OpenAPI vers MCP",
      "description": "Découvrez MCP API Bridge, un projet de générateur OpenAPI vers MCP et de passerelle MCP vers REST, avec une architecture proposée et une simulation de facture.",
      "lead": "MCP API Bridge est un projet de générateur OpenAPI vers MCP et de passerelle MCP vers REST. Le format commun envisagé, BridgeIR, relie des opérations REST à des outils d’un serveur MCP local sur stdio. L’aperçu illustre une direction avec une facture fictive, sans appel de facturation réel.",
      "status": "Le dépôt public et son squelette ont été examinés. L’exécution, la génération de code et les appels d’API réels n’ont pas été vérifiés.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Langue",
      "tocLabel": "Sur cette page",
      "sections": [
        {
          "id": "problem",
          "title": "Pourquoi un point d’accès n’est-il pas encore un outil ?",
          "summary": "Une opération OpenAPI décrit un appel HTTP. Un outil a aussi besoin d’un nom explicite, d’une description orientée décision, d’arguments typés et de résultats prévisibles.",
          "points": [
            "Séparer fonction et connexion : le client fournit les données de facture, le serveur gère la configuration, les permissions et l’appel.",
            "Décrire quand l’outil convient, quels champs sont requis et si l’opération modifie des données."
          ]
        },
        {
          "id": "architecture",
          "title": "Comment la facture devient-elle un exemple d’outil ?",
          "summary": "L’aperçu affiche GET /v2/invoices/{id} et POST /v2/invoices dans un document OpenAPI 3.1. Il illustre create_invoice à partir du POST.",
          "points": [
            "Flux illustré : choisir une opération approuvée → mapper les arguments → valider des valeurs d’exemple → afficher une réponse fictive. L’aperçu ne contacte pas un service et ne produit ni n’exécute de serveur.",
            "Une véritable conversion devrait résoudre les références autorisées, conserver les types et champs requis, et distinguer le nom visible de la méthode, du chemin, des paramètres et du corps HTTP."
          ]
        },
        {
          "id": "reverse-flow",
          "title": "Comment fonctionnerait le trajet inverse, de MCP vers REST ?",
          "summary": "Le mode inverse envisagé découvrirait les outils d’un serveur MCP local sur stdio, en choisirait un sous-ensemble autorisé et les exposerait sous forme de points d’accès HTTP typés.",
          "points": [
            "Normaliser les deux directions dans BridgeIR pour tester séparément la sélection, le mappage et le transport.",
            "Valider les erreurs et le cycle de vie des sessions avant de présenter la passerelle comme utilisable. L’aperçu ne montre pas le trajet inverse."
          ]
        },
        {
          "id": "contracts",
          "title": "Comment traiter schémas et résultats ?",
          "summary": "Définir précisément le sous-ensemble OpenAPI accepté et rejeter explicitement les opérations ambiguës ou non prises en charge.",
          "points": [
            "Tester champs requis et facultatifs, objets imbriqués, énumérations, valeurs nulles et types. Vérifier les arguments côté serveur et non uniquement côté client.",
            "Prévoir succès et erreurs : champs stables pour le code, erreurs concises pour le client. Un statut HTTP de succès ne garantit pas la conformité du résultat."
          ]
        },
        {
          "id": "use-cases",
          "title": "Quand utiliser ce modèle d’intégration ?",
          "summary": "Les recherches en lecture seule, rapports internes et opérations de bac à sable sont de bons premiers outils. La facture fictive illustre une écriture sans toucher à la comptabilité.",
          "points": [
            "Choisir une petite liste autorisée d’opérations claires. Vérifier que le client sait sélectionner l’outil ou n’en appeler aucun.",
            "Ne pas accepter des identifiants fournis par le modèle. Pour une vraie facturation, exiger une confirmation humaine autorisée, des permissions documentées et une politique d’idempotence."
          ]
        },
        {
          "id": "validation",
          "title": "Quelles preuves sont disponibles ?",
          "summary": "Le dépôt public contient une documentation de conception et des fichiers de départ. L’animation distincte illustre la conversion avec des données fictives ; aucun de ces éléments ne prouve qu’un service fonctionne.",
          "points": [
            "Pour vérifier un service, tester découverte des outils, schéma, valeurs invalides, interprétation des réponses, pannes et permissions dans un bac à sable contrôlé.",
            "Commencer par des appels en lecture seule, puis vérifier l’absence de doublons et la confirmation obligatoire pour les écritures. Aucun serveur ni lancement amont n’a été vérifié."
          ]
        },
        {
          "id": "limits",
          "title": "Que faudrait-il avant une publication ?",
          "summary": "Un service réel exige une intégration client-serveur MCP, un stockage contrôlé des identifiants et des droits définis par opération. L’animation ne fournit pas ces fonctions.",
          "points": [
            "Limiter les destinations réseau, imposer des délais et des droits minimaux, et ne pas enregistrer de données sensibles dans les audits.",
            "Publier des exemples de configuration, les limites de prise en charge et une vérification de compatibilité datée. Ne pas prendre la fausse facture pour une preuve de fonctionnement."
          ]
        }
      ],
      "sourcesLabel": "Sources et vérification",
      "sources": [
        {
          "label": "MCP API Bridge sur GitHub (en cours)",
          "href": "https://github.com/rriyansh/mcp-api-bridge"
        },
        {
          "label": "Code de la démonstration du portfolio",
          "href": "https://github.com/rriyansh/rriyansh-portfolio/blob/0bbe27a1295d58ce83b0c8b9aff86894a92fb6d7/src/components/projects/api-to-mcp-preview.html"
        }
      ]
    },
    "hi-Latn": {
      "title": "MCP API Bridge: OpenAPI se MCP Tools",
      "description": "MCP API Bridge ka planned OpenAPI se MCP tools aur MCP se REST endpoint flow dekhein, saath hi typed inputs aur mock invoice preview ko samjhein.",
      "lead": "MCP API Bridge ek work-in-progress OpenAPI-to-MCP generator aur MCP-to-REST bridge hai. Proposed BridgeIR format REST operations aur local stdio MCP server ke tools ko ek common structure mein laata hai. Portfolio preview mock invoice se ek direction samjhata hai; real billing call nahi karta.",
      "status": "Public repo aur scaffold review hua. Runtime, code generation aur live API calls verify nahi hui hain.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Language",
      "tocLabel": "Is page par",
      "sections": [
        {
          "id": "problem",
          "title": "HTTP endpoint abhi model tool kyon nahi hai?",
          "summary": "OpenAPI operation HTTP call describe karta hai. Tool ko meaningful naam, decision-friendly description, typed arguments aur predictable output bhi chahiye.",
          "points": [
            "Tool ka purpose aur connection alag rakho. Client invoice fields de, server config, credentials aur execution sambhale.",
            "Tool description bataye kab use karna hai, kya required hai aur data badlega ya nahi."
          ]
        },
        {
          "id": "architecture",
          "title": "Invoice example tool mein kaise map hota hai?",
          "summary": "Preview OpenAPI 3.1 mein GET /v2/invoices/{id} aur POST /v2/invoices dikhata hai. POST se create_invoice tool illustrate kiya gaya hai.",
          "points": [
            "Demo flow: approved operation select karo → arguments map karo → sample values validate karo → mock result dikhao. Yeh API fetch nahi karta, runnable server generate nahi karta aur call execute nahi karta.",
            "Real mapper ko allowed schema references resolve karne, required fields aur types preserve karne aur visible tool name ko method, path, query aur body se alag rakhne ki zaroorat hogi."
          ]
        },
        {
          "id": "reverse-flow",
          "title": "MCP se REST ka reverse flow kya hoga?",
          "summary": "Planned reverse mode local stdio MCP server ke tools discover karega, approved tools select karega aur unhe typed HTTP endpoints ke roop mein expose karega.",
          "points": [
            "BridgeIR mein dono directions ko normalize karne se mapping, tool selection aur transport alag test ho sakte hain.",
            "Gateway release se pehle error handling aur session reuse test karo. Current preview reverse direction implement nahi karta."
          ]
        },
        {
          "id": "contracts",
          "title": "Input schema aur response kaise handle hon?",
          "summary": "OpenAPI ka supported subset define karo. Unsupported ya ambiguous operations par clear error do, broken tool silently create mat karo.",
          "points": [
            "Required/optional fields, nested objects, enums, null values aur string/number types test karo. Client validation ke baad server par dobara validate karo.",
            "Success aur failure outputs alag handle karo. Code ke liye stable fields aur client ke liye clear errors do; successful HTTP status se response shape prove nahi hoti."
          ]
        },
        {
          "id": "use-cases",
          "title": "Yeh pattern kahan use karna chahiye?",
          "summary": "Read-only lookup, internal reports aur sandbox calls achhe first tools hain. Mock invoice write flow ko explain karta hai bina real billing badle.",
          "points": [
            "Badi API ki sab routes expose mat karo. Chhoti, clearly named allowlist rakho aur test karo ki client kab tool call nahi karna chahiye.",
            "Credentials agent arguments mein mat lo. Real invoice write se pehle authorized human confirmation, permissions aur duplicate prevent karne ki policy chahiye."
          ]
        },
        {
          "id": "validation",
          "title": "Kya evidence available hai?",
          "summary": "Public repo mein design README aur starter files hain. Portfolio animation mock data se mapping dikhata hai. Dono mein se koi bhi working runtime ka proof nahi hai.",
          "points": [
            "Real service ko controlled sandbox mein discovery, schema, invalid inputs, response parsing, API failure aur permissions ke against test karo.",
            "Pehle read-only checks karo; phir confirm karo repeated write duplicate objects na banaye aur approval ke bina mutation na ho. Yahan server ya upstream run verify nahi hua."
          ]
        },
        {
          "id": "limits",
          "title": "Production release ke liye kya chahiye?",
          "summary": "Actual service mein MCP client-server integration, controlled credentials aur har operation ke access rules chahiye. Animation yeh implement nahi karta.",
          "points": [
            "Outbound destinations limit karo, timeouts aur least privilege lagao, aur sensitive payload ke bina outcome audit karo.",
            "Example config, supported scope aur dated compatibility test publish karo. Mock invoice result ko live integration ka proof mat samjho."
          ]
        }
      ],
      "sourcesLabel": "Sources aur verification",
      "sources": [
        {
          "label": "MCP API Bridge ka GitHub repo (work in progress)",
          "href": "https://github.com/rriyansh/mcp-api-bridge"
        },
        {
          "label": "Portfolio demo ka source",
          "href": "https://github.com/rriyansh/rriyansh-portfolio/blob/0bbe27a1295d58ce83b0c8b9aff86894a92fb6d7/src/components/projects/api-to-mcp-preview.html"
        }
      ]
    }
  },
  "macagent": {
    "en": {
      "title": "Mac Agent",
      "description": "A Mac-local assistant with a tested iPhone companion branch. Pair over private HTTPS to launch approved Mac apps, preview dedicated workspace text files and save edits only after approval.",
      "lead": "A Mac-local assistant with a tested iPhone companion branch. Pair over private HTTPS to launch approved Mac apps, preview dedicated workspace text files and save edits only after approval.",
      "status": "iPhone companion PR #1 passed CI; not merged. Browser smoke test only; no physical iPhone, native macOS app launch, or live models verified.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Language",
      "tocLabel": "On this page",
      "sections": [
        {
          "id": "problem",
          "title": "Why this exists",
          "summary": "Remote access is useful only if the phone cannot inherit unrestricted desktop permissions or execute arbitrary commands.",
          "points": []
        },
        {
          "id": "step-1",
          "title": "Pair a trusted phone",
          "summary": "A separate companion listens on Mac loopback; expose only that port through a private HTTPS connection and use the pairing token.",
          "points": []
        },
        {
          "id": "step-2",
          "title": "Launch registered apps",
          "summary": "The phone can request exact Mac bundle IDs in the owner’s allowlist. There is no remote shell or in-app control.",
          "points": []
        },
        {
          "id": "step-3",
          "title": "Approve a workspace edit",
          "summary": "Preview small existing text files from a single dedicated folder, review the change and approve the save. Stale previews are rejected.",
          "points": []
        },
        {
          "id": "step-4",
          "title": "Stream text replies",
          "summary": "Ollama runs locally by default; NVIDIA is opt-in via server environment settings. Chat does not gain access to workspace files or Mac tools.",
          "points": []
        },
        {
          "id": "verification",
          "title": "What was verified",
          "summary": "The companion was verified in a mobile-size Chromium smoke test with a mocked provider. Native app launches, physical iPhone Safari and live Ollama or NVIDIA calls have not been verified.",
          "points": []
        }
      ],
      "sourcesLabel": "Sources and verification",
      "sources": [
        {
          "label": "PR #1",
          "href": "https://github.com/rriyansh/macagent/pull/1"
        },
        {
          "label": "Verified source",
          "href": "https://github.com/rriyansh/macagent/tree/803e91139b941e510d9068b721b9bd6092888078"
        },
        {
          "label": "Checks",
          "href": "https://github.com/rriyansh/macagent/actions/runs/49054661136"
        }
      ]
    },
    "fr": {
      "title": "Mac Agent",
      "description": "Un assistant local pour Mac avec une branche compagnon iPhone testée. L’accès via HTTPS privé permet d’ouvrir des apps approuvées et de valider les modifications de fichiers d’un dossier dédié.",
      "lead": "Un assistant local pour Mac avec une branche compagnon iPhone testée. L’accès via HTTPS privé permet d’ouvrir des apps approuvées et de valider les modifications de fichiers d’un dossier dédié.",
      "status": "La PR compagnon nº 1 a passé la CI ; elle n’est pas intégrée. Tests Chromium sur format mobile uniquement.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Langue",
      "tocLabel": "Sur cette page",
      "sections": [
        {
          "id": "problem",
          "title": "Le problème",
          "summary": "L’accès distant ne doit pas hériter des permissions du bureau ou donner accès à un shell.",
          "points": []
        },
        {
          "id": "step-1",
          "title": "Appairer le téléphone",
          "summary": "Un service distinct sur le Mac utilise un jeton via une connexion HTTPS privée.",
          "points": []
        },
        {
          "id": "step-2",
          "title": "Ouvrir les apps autorisées",
          "summary": "Seuls les identifiants d’apps approuvés sont accessibles. Aucun shell distant.",
          "points": []
        },
        {
          "id": "step-3",
          "title": "Approuver une modification",
          "summary": "Prévisualisez un fichier texte du dossier dédié et validez sa modification ; une version obsolète est refusée.",
          "points": []
        },
        {
          "id": "step-4",
          "title": "Diffuser les réponses texte",
          "summary": "Ollama reste local par défaut ; NVIDIA est facultatif. Le chat n’accède ni aux fichiers ni aux outils du Mac.",
          "points": []
        },
        {
          "id": "verification",
          "title": "Résultats et limites",
          "summary": "Le flux compagnon a été testé dans Chromium au format mobile avec un fournisseur simulé. Safari sur iPhone, l’ouverture native d’apps et les fournisseurs réels n’ont pas été vérifiés.",
          "points": []
        }
      ],
      "sourcesLabel": "Sources et vérification",
      "sources": [
        {
          "label": "PR #1",
          "href": "https://github.com/rriyansh/macagent/pull/1"
        },
        {
          "label": "Source vérifiée",
          "href": "https://github.com/rriyansh/macagent/tree/803e91139b941e510d9068b721b9bd6092888078"
        },
        {
          "label": "Vérifications",
          "href": "https://github.com/rriyansh/macagent/actions/runs/49054661136"
        }
      ]
    },
    "hi-Latn": {
      "title": "Mac Agent",
      "description": "Mac-local assistant ki tested iPhone companion branch. Private HTTPS pairing se approved Mac apps launch aur dedicated folder ki text files review ke baad edit kar sakte ho.",
      "lead": "Mac-local assistant ki tested iPhone companion branch. Private HTTPS pairing se approved Mac apps launch aur dedicated folder ki text files review ke baad edit kar sakte ho.",
      "status": "Companion PR #1 ka CI pass hai, abhi merge nahi hua. Mobile browser simulate kiya; actual iPhone verify nahi hua.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Bhasha",
      "tocLabel": "Is page par",
      "sections": [
        {
          "id": "problem",
          "title": "Ye kyun banaya",
          "summary": "Phone access ko desktop agent ki full permissions ya shell nahi milna chahiye.",
          "points": []
        },
        {
          "id": "step-1",
          "title": "Phone pair karo",
          "summary": "Mac par alag loopback service ko sirf private HTTPS se expose karo aur pairing token use karo.",
          "points": []
        },
        {
          "id": "step-2",
          "title": "Approved apps open karo",
          "summary": "Sirf allowlist ke exact Mac bundle IDs launch ho sakte hain. Remote shell nahi hai.",
          "points": []
        },
        {
          "id": "step-3",
          "title": "Edit approve karo",
          "summary": "Dedicated folder ki existing text file preview karo aur save approve karo. Purani preview reject hoti hai.",
          "points": []
        },
        {
          "id": "step-4",
          "title": "Chat stream karo",
          "summary": "Default local Ollama hai, NVIDIA optional hai. Chat ko Mac tools ya files access nahi milta.",
          "points": []
        },
        {
          "id": "verification",
          "title": "Kya verify hua",
          "summary": "Companion mobile-size Chromium mein mocked provider ke saath test hua. Physical iPhone Safari, native app launch aur live models verify nahi hue.",
          "points": []
        }
      ],
      "sourcesLabel": "Sources aur verification",
      "sources": [
        {
          "label": "PR #1",
          "href": "https://github.com/rriyansh/macagent/pull/1"
        },
        {
          "label": "Verified source",
          "href": "https://github.com/rriyansh/macagent/tree/803e91139b941e510d9068b721b9bd6092888078"
        },
        {
          "label": "Checks",
          "href": "https://github.com/rriyansh/macagent/actions/runs/49054661136"
        }
      ]
    }
  },
  "motionweb": {
    "en": {
      "title": "MotionWeb",
      "description": "A local motion-graphics editor that turns a brief or imported reference clip into an editable scene. Released timeline work shares frame timing between preview and export using TypeScript and Rust/WebAssembly.",
      "lead": "A local motion-graphics editor that turns a brief or imported reference clip into an editable scene. Released timeline work shares frame timing between preview and export using TypeScript and Rust/WebAssembly.",
      "status": "TypeScript and Rust/WebAssembly timing is merged and verified. The media tools, reference search, chat refresh and export gradient are not published. The v1.0.1-rc.1 prerelease includes cutoff recovery, configurable output limits, and the editable MCP API Bridge demo. The generator changes are still under review.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Language",
      "tocLabel": "On this page",
      "sections": [
        {
          "id": "problem",
          "title": "Why this exists",
          "summary": "A preview that looks good at normal speed still needs controllable frame stepping and deterministic exports.",
          "points": []
        },
        {
          "id": "step-1",
          "title": "Build or edit a scene",
          "summary": "Start from an offline preset, a locally analyzed clip or a brief, then edit the scene in the browser.",
          "points": []
        },
        {
          "id": "step-2",
          "title": "Inspect timeline timing",
          "summary": "The typed frame clock coordinates preview stepping and export timestamps. The Rust/WebAssembly kernel has a fallback.",
          "points": []
        },
        {
          "id": "step-3",
          "title": "Export frames into a deliverable",
          "summary": "Chromium renders the frames and FFmpeg encodes media formats where required. The timeline upgrade does not prove faster video encoding.",
          "points": []
        },
        {
          "id": "generation-reliability",
          "title": "Generation reliability (in review)",
          "summary": "The proposed generator retries an incomplete scene once, keeps the previous scene if recovery fails, and updates the editor only after the complete result is accepted. Model output limits can be set per execution mode; providers may cap them.",
          "points": []
        },
        {
          "id": "verified-motion-demo",
          "title": "MCP API Bridge demo",
          "summary": "The editable 12-second demo illustrates OpenAPI → MCP tool → example response. Both portrait and landscape exports were checked frame by frame at 60 fps. This is a standalone demo, not a template bundled in MotionWeb main.",
          "points": []
        },
        {
          "id": "verification",
          "title": "What was verified",
          "summary": "The merged timeline is verified. Real online reference search, 4K photo import, editable CSS 3D shapes, plain-text chat progress and the fading export gradient are tested in a follow-up patch and are not available on the public default branch.",
          "points": []
        }
      ],
      "sourcesLabel": "Sources and verification",
      "sources": [
        {
          "label": "Verified source",
          "href": "https://github.com/rriyansh/MotionWeb/tree/6acf29626bd7dc9ad158c37a60ec0abb89fd11b5"
        },
        {
          "label": "Checks",
          "href": "https://github.com/rriyansh/MotionWeb/actions/runs/49050908478"
        },
        {
          "label": "Generator pull request",
          "href": "https://github.com/rriyansh/MotionWeb/pull/29"
        },
        {
          "label": "Prerelease and demo downloads",
          "href": "https://github.com/rriyansh/MotionWeb/releases/tag/v1.0.1-rc.1"
        }
      ]
    },
    "fr": {
      "title": "MotionWeb",
      "description": "Un éditeur local d’animations qui transforme un brief ou une vidéo de référence importée en scène modifiable. TypeScript et Rust/WebAssembly partagent le repérage des images entre aperçu et export.",
      "lead": "Un éditeur local d’animations qui transforme un brief ou une vidéo de référence importée en scène modifiable. TypeScript et Rust/WebAssembly partagent le repérage des images entre aperçu et export.",
      "status": "Timeline intégrée et vérifiée. Les ajouts média et le dégradé ne sont pas publiés. La préversion v1.0.1-rc.1 inclut la récupération des scènes tronquées, des limites de sortie réglables et la démo MCP API Bridge modifiable. Les changements du générateur sont encore en révision.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Langue",
      "tocLabel": "Sur cette page",
      "sections": [
        {
          "id": "problem",
          "title": "Le problème",
          "summary": "Un bon aperçu doit aussi permettre l’inspection image par image et un export reproductible.",
          "points": []
        },
        {
          "id": "step-1",
          "title": "Créer une scène",
          "summary": "Partez d’un modèle local, d’une vidéo analysée sur l’appareil ou d’un brief.",
          "points": []
        },
        {
          "id": "step-2",
          "title": "Inspecter la timeline",
          "summary": "L’horloge TypeScript coordonne l’aperçu et l’export ; le noyau Rust/WebAssembly dispose d’un repli.",
          "points": []
        },
        {
          "id": "step-3",
          "title": "Exporter la scène",
          "summary": "Chromium rend les images ; FFmpeg encode les formats vidéo concernés. Aucun gain d’encodage n’est démontré.",
          "points": []
        },
        {
          "id": "generation-reliability",
          "title": "Fiabilité de la génération (en révision)",
          "summary": "Le générateur proposé réessaie une fois de réparer une scène tronquée. Si la réparation échoue, il garde la scène précédente. L’éditeur ne reçoit que le résultat complet après validation. Le budget de sortie est réglable selon le mode ; le fournisseur peut imposer une limite inférieure.",
          "points": []
        },
        {
          "id": "verified-motion-demo",
          "title": "Démo MCP API Bridge",
          "summary": "La démo modifiable de 12 secondes illustre le passage d’une API OpenAPI à un outil MCP et à une réponse d’exemple. Les exports portrait et paysage à 60 i/s ont été vérifiés image par image. La démo est autonome, pas un modèle inclus dans la branche principale.",
          "points": []
        },
        {
          "id": "verification",
          "title": "Résultats et limites",
          "summary": "La timeline est intégrée. La recherche web de références, les photos 4K, les formes 3D CSS, le suivi en texte et le dégradé d’export sont testés dans un correctif non publié.",
          "points": []
        }
      ],
      "sourcesLabel": "Sources et vérification",
      "sources": [
        {
          "label": "Source vérifiée",
          "href": "https://github.com/rriyansh/MotionWeb/tree/6acf29626bd7dc9ad158c37a60ec0abb89fd11b5"
        },
        {
          "label": "Vérifications",
          "href": "https://github.com/rriyansh/MotionWeb/actions/runs/49050908478"
        },
        {
          "label": "Pull request du générateur",
          "href": "https://github.com/rriyansh/MotionWeb/pull/29"
        },
        {
          "label": "Préversion et téléchargements de la démo",
          "href": "https://github.com/rriyansh/MotionWeb/releases/tag/v1.0.1-rc.1"
        }
      ]
    },
    "hi-Latn": {
      "title": "MotionWeb",
      "description": "Local motion graphics editor jahan brief ya imported reference clip se editable scene banta hai. Released TypeScript aur Rust/WebAssembly timeline preview aur export ki frame timing share karti hai.",
      "lead": "Local motion graphics editor jahan brief ya imported reference clip se editable scene banta hai. Released TypeScript aur Rust/WebAssembly timeline preview aur export ki frame timing share karti hai.",
      "status": "Timeline merge ho chuki hai. Media features aur gradient abhi public main par nahi hain. v1.0.1-rc.1 prerelease mein cutoff recovery, adjustable output limits aur editable MCP API Bridge demo milte hain. Generator changes abhi review mein hain.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Bhasha",
      "tocLabel": "Is page par",
      "sections": [
        {
          "id": "problem",
          "title": "Ye kyun banaya",
          "summary": "Normal playback achha ho tab bhi frame stepping aur predictable export chahiye.",
          "points": []
        },
        {
          "id": "step-1",
          "title": "Scene build karo",
          "summary": "Offline preset, locally analyzed clip ya brief se shuru karke browser mein edit karo.",
          "points": []
        },
        {
          "id": "step-2",
          "title": "Frame timing inspect karo",
          "summary": "Typed clock preview stepping aur export timestamps match karta hai. Rust/WebAssembly ka fallback hai.",
          "points": []
        },
        {
          "id": "step-3",
          "title": "Export karo",
          "summary": "Chromium frames render karta hai; FFmpeg zaroorat par encode karta hai. Encoding speedup prove nahi hua.",
          "points": []
        },
        {
          "id": "generation-reliability",
          "title": "Generation reliability (review mein)",
          "summary": "Proposed generator incomplete scene ko ek baar repair karta hai. Repair fail ho toh purana scene rehta hai. Editor sirf poora result accept hone par update hota hai. Output budget mode ke hisaab se set hota hai; provider ki limit alag ho sakti hai.",
          "points": []
        },
        {
          "id": "verified-motion-demo",
          "title": "MCP API Bridge demo",
          "summary": "Editable 12-second demo dikhata hai ki OpenAPI se MCP tool aur example response kaise bante hain. Portrait aur landscape 60 fps exports frame-by-frame check hue. Demo standalone hai, MotionWeb main mein bundled template nahi.",
          "points": []
        },
        {
          "id": "verification",
          "title": "Kya verify hua",
          "summary": "Timeline merge aur verify ho chuki hai. Web reference search, 4K photos, CSS 3D, plain-text progress aur fading export gradient tested patch mein hain, public main par nahi.",
          "points": []
        }
      ],
      "sourcesLabel": "Sources aur verification",
      "sources": [
        {
          "label": "Verified source",
          "href": "https://github.com/rriyansh/MotionWeb/tree/6acf29626bd7dc9ad158c37a60ec0abb89fd11b5"
        },
        {
          "label": "Checks",
          "href": "https://github.com/rriyansh/MotionWeb/actions/runs/49050908478"
        },
        {
          "label": "Generator pull request",
          "href": "https://github.com/rriyansh/MotionWeb/pull/29"
        },
        {
          "label": "Prerelease aur demo downloads",
          "href": "https://github.com/rriyansh/MotionWeb/releases/tag/v1.0.1-rc.1"
        }
      ]
    }
  }
};
