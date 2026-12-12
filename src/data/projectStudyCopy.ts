export const projectStudyLocales = ['en', 'fr', 'hi-Latn'] as const;
export type ProjectStudyLocale = typeof projectStudyLocales[number];
export const projectStudyLocaleLabels: Record<ProjectStudyLocale, string> = { en: 'English', fr: 'Français', 'hi-Latn': 'Hinglish' };
export type ProjectStudyCopy = { title: string; description: string; lead: string; status: string; byline: string; languageLabel: string; tocLabel: string; sections: { id: string; title: string; summary: string; points: string[] }[]; sourcesLabel: string; sources: { label: string; href: string }[] };
export const projectStudyCopy: Record<string, Record<ProjectStudyLocale, ProjectStudyCopy>> = {
  "llm-cost-router": {
    "en": {
      "title": "LLM Cost Router",
      "description": "How semantic caching and explainable model routing work in a Python cost-control prototype, with reproducible validation and limitations.",
      "lead": "LLM Cost Router decides whether a prompt can reuse an earlier answer, run on a fast model, or warrant a reasoning model. The goal is to make that trade-off measurable and inspectable rather than assuming every prompt needs the most expensive model.",
      "status": "Source and mocked tests reviewed. No live provider, deployment, or realized savings were verified.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Language",
      "tocLabel": "On this page",
      "sections": [
        {
          "id": "problem",
          "title": "Why route requests at all?",
          "summary": "A single premium model charges again for repeated prompts and may over-serve simple requests. A universal cheap model has the opposite problem: it can fail on tasks that need careful reasoning.",
          "points": [
            "Design for answer quality first; a lower estimated bill is not useful if answers become systematically worse.",
            "Use repeated FAQ-style questions and troubleshooting requests as separate test classes, not as a single average."
          ]
        },
        {
          "id": "architecture",
          "title": "How each request is handled",
          "summary": "FastAPI validates the route request, then RouterService validates the prompt and checks the rate limit. The service embeds the prompt, optionally checks the semantic cache, then classifies or uses a manual route when needed.",
          "points": [
            "On a cache hit it returns cached text without a provider generation call. A manual simple or complex route is used only on a cache miss; use_cache=false bypasses reuse.",
            "On a miss it calls the chosen model, captures model output and token counts, optionally stores the response, and updates statistics. Streamlit shows route reasons; FastAPI exposes a typed response and protected stats."
          ]
        },
        {
          "id": "cache",
          "title": "How semantic reuse works",
          "summary": "SemanticCache uses a matrix of stored vectors and the new prompt embedding to find the best scoring response. It only returns one if the score meets a configurable threshold.",
          "points": [
            "A paraphrase can be a useful hit; similar wording can also hide a changed date, number, negation, or account. Verify those cases explicitly and bypass reuse for time-sensitive or user-specific requests.",
            "The implementation persists prompt text and responses in local JSON and has size/expiration cleanup at insertion or loading. An in-process cache is not a tenant boundary or a cross-worker coordination strategy."
          ]
        },
        {
          "id": "routing",
          "title": "What the routing score actually measures",
          "summary": "The classifier combines prompt length, English keywords, code blocks, multiple questions and similarity to example prompts. A score threshold selects the fast or reasoning route, and the dashboard exposes the reasons.",
          "points": [
            "“Translate hello to Spanish” and “compare approaches and explain the trade-offs” illustrate different expected routes; the heuristic is not a quality or safety guarantee.",
            "Benchmark non-English, terse but hard, and long but simple prompts. Sample false routings and consider a review or escalation rule before deploying."
          ]
        },
        {
          "id": "use-cases",
          "title": "Where the router fits",
          "summary": "Use it to experiment with repeated low-risk support questions, straightforward transformations, and expensive analysis prompts in one workload.",
          "points": [
            "Reuse stable generic replies only when inputs and policies match. Route simple transformations to a fast model; reserve the reasoning model for tasks with complexity signals.",
            "Keep private, permissioned or rapidly changing answers outside a shared semantic cache. This review did not establish a production policy for those workloads."
          ]
        },
        {
          "id": "validation",
          "title": "How to validate cost, quality and latency",
          "summary": "For a fair benchmark, freeze a labelled prompt set, run a no-cache reference model, then run the same workloads with cold and warm caches and controlled prices.",
          "points": [
            "Record answer pass rate, route confusion, mistaken cache hits, p50/p95 latency, token usage, and estimated costs. Track cash charges from provider receipts separately and compare estimated savings against the defined reference, not against illustrative portfolio data.",
            "The checked-in mocked tests cover a first provider call followed by a cache hit, missing or wrong API tokens, invalid route, 502 on provider failure, and the stats endpoint. Those tests were inspected, not run."
          ]
        },
        {
          "id": "limits",
          "title": "What would block production?",
          "summary": "The API can require a static token and translate known errors into HTTP status codes. Neither those controls nor sensitive-data detection constitute a complete production privacy boundary.",
          "points": [
            "Sensitive prompt detections prevent some cache writes; the miss path still sends the prompt to the configured provider, and the detector is not complete. Enforce a policy before provider calls and separate data by tenant.",
            "Before shared deployment add retention controls, cache versioning across model/prompt changes, redacted observability, distributed rate limits where needed, and quality-based rollback gates. Dashboard figures are illustrative, not a verified savings claim."
          ]
        }
      ],
      "sourcesLabel": "Sources and verification",
      "sources": [
        {
          "label": "Reviewed source code",
          "href": "https://github.com/rriyansh/llm-cost-router/tree/64dfdf27f5b1ea6401365d511b7f4f51c40571d0"
        },
        {
          "label": "src/service.py",
          "href": "https://github.com/rriyansh/llm-cost-router/blob/64dfdf27f5b1ea6401365d511b7f4f51c40571d0/src/service.py"
        },
        {
          "label": "src/router.py",
          "href": "https://github.com/rriyansh/llm-cost-router/blob/64dfdf27f5b1ea6401365d511b7f4f51c40571d0/src/router.py"
        },
        {
          "label": "src/cache.py",
          "href": "https://github.com/rriyansh/llm-cost-router/blob/64dfdf27f5b1ea6401365d511b7f4f51c40571d0/src/cache.py"
        },
        {
          "label": "api.py",
          "href": "https://github.com/rriyansh/llm-cost-router/blob/64dfdf27f5b1ea6401365d511b7f4f51c40571d0/api.py"
        },
        {
          "label": "tests/test_api.py",
          "href": "https://github.com/rriyansh/llm-cost-router/blob/64dfdf27f5b1ea6401365d511b7f4f51c40571d0/tests/test_api.py"
        },
        {
          "label": "src/llm_client.py",
          "href": "https://github.com/rriyansh/llm-cost-router/blob/64dfdf27f5b1ea6401365d511b7f4f51c40571d0/src/llm_client.py"
        }
      ]
    },
    "fr": {
      "title": "LLM Cost Router",
      "description": "Découvrez le cache sémantique, le routage explicable et les critères de vérification des coûts et de la qualité d’un prototype Python.",
      "lead": "LLM Cost Router décide si une demande peut réutiliser une réponse, passer par un modèle rapide ou nécessiter un modèle de raisonnement. L’objectif est de rendre ce compromis mesurable et explicable, sans supposer que toutes les demandes exigent le modèle le plus cher.",
      "status": "Code source et tests simulés examinés. Aucun fournisseur réel, déploiement ou gain effectif n’a été vérifié.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Langue",
      "tocLabel": "Sur cette page",
      "sections": [
        {
          "id": "problem",
          "title": "Pourquoi router les demandes ?",
          "summary": "Un modèle coûteux facture de nouveau les requêtes répétées et peut être excessif pour les tâches simples. Un modèle économique unique risque de manquer les raisonnements difficiles.",
          "points": [
            "La qualité des réponses prime : réduire la facture estimée n’aide pas si la qualité baisse systématiquement.",
            "Évaluer les FAQ répétitives et les tâches de dépannage séparément, pas seulement en moyenne."
          ]
        },
        {
          "id": "architecture",
          "title": "Comment une demande est traitée",
          "summary": "FastAPI vérifie la requête. RouterService valide le texte, contrôle la fréquence, calcule le vecteur, consulte le cache si activé, puis classe la demande ou applique le choix manuel.",
          "points": [
            "En cas de succès du cache aucune génération fournisseur n’est lancée. Le choix manuel rapide ou complexe ne s’applique qu’en cas d’échec du cache ; use_cache=false désactive la réutilisation.",
            "Sur un échec, le service appelle le modèle choisi, recueille texte et jetons, enregistre éventuellement la réponse et met à jour les statistiques. Streamlit affiche les raisons du choix ; FastAPI fournit une réponse typée et des statistiques protégées."
          ]
        },
        {
          "id": "cache",
          "title": "Comment fonctionne le cache sémantique ?",
          "summary": "Le cache compare le vecteur de la demande à une matrice de vecteurs déjà enregistrés. Il ne réutilise la réponse la mieux classée que si elle dépasse le seuil configuré.",
          "points": [
            "Une paraphrase peut être pertinente, mais un montant, une négation, une date ou un compte différent change la réponse. Tester ces cas et exclure les réponses personnelles ou dépendantes du temps.",
            "Le texte et les réponses sont stockés dans un JSON local, avec limites et nettoyage à l’ajout ou au chargement. Ce cache n’isole pas les locataires et ne coordonne pas plusieurs processus."
          ]
        },
        {
          "id": "routing",
          "title": "Que mesure le score de routage ?",
          "summary": "La classification associe longueur, mots-clés anglais, blocs de code, questions multiples et similarité avec des exemples. Le score décide du modèle et le tableau de bord détaille la décision.",
          "points": [
            "Une traduction courte et une analyse comparant plusieurs compromis sont deux exemples de routes attendues. L’heuristique ne garantit ni qualité ni sûreté.",
            "Tester les demandes non anglophones, brèves mais complexes, ou longues mais simples. Examiner les erreurs de routage et prévoir une révision ou une escalade."
          ]
        },
        {
          "id": "use-cases",
          "title": "Quand ce routeur est-il utile ?",
          "summary": "Il permet d’étudier dans un seul flux des questions d’assistance répétitives à faible risque, des transformations simples et des analyses coûteuses.",
          "points": [
            "Réutiliser uniquement les réponses stables lorsque les entrées et règles correspondent. Acheminer les tâches simples vers un modèle rapide et réserver le raisonnement aux demandes qui l’exigent.",
            "Exclure d’un cache partagé les réponses privées, soumises à autorisation ou vite périmées. Aucune politique de production n’a été validée pour ces cas."
          ]
        },
        {
          "id": "validation",
          "title": "Comment vérifier coût, qualité et latence ?",
          "summary": "Figer un corpus annoté, définir une référence sans cache puis répéter les mêmes demandes à cache froid et chaud avec un tarif constant.",
          "points": [
            "Mesurer la réussite des réponses, les erreurs de routage et de cache, les latences p50/p95, les jetons et les coûts estimés. Comparer aussi les factures réelles séparément ; les données du portfolio sont illustratives.",
            "Les tests simulés couvrent un appel suivi d’un succès du cache, le jeton absent ou erroné, une route invalide, une erreur fournisseur 502 et les statistiques. Ils ont été lus, pas exécutés."
          ]
        },
        {
          "id": "limits",
          "title": "Qu’est-ce qui empêche une mise en production ?",
          "summary": "L’API peut exiger un jeton statique et traduire certains échecs en codes HTTP. Cela ne garantit pas l’isolation ni la confidentialité.",
          "points": [
            "Le détecteur écarte certains prompts de l’écriture dans le cache, mais la voie sans succès du cache peut toujours transmettre le texte au fournisseur. Appliquer des contrôles en amont et isoler les locataires.",
            "Prévoir rétention, versionnement du cache, télémétrie expurgée, limitation distribuée si nécessaire et retour arrière fondé sur la qualité. Aucun gain réel n’est attesté."
          ]
        }
      ],
      "sourcesLabel": "Sources et vérification",
      "sources": [
        {
          "label": "Code source examiné",
          "href": "https://github.com/rriyansh/llm-cost-router/tree/64dfdf27f5b1ea6401365d511b7f4f51c40571d0"
        },
        {
          "label": "src/service.py",
          "href": "https://github.com/rriyansh/llm-cost-router/blob/64dfdf27f5b1ea6401365d511b7f4f51c40571d0/src/service.py"
        },
        {
          "label": "src/router.py",
          "href": "https://github.com/rriyansh/llm-cost-router/blob/64dfdf27f5b1ea6401365d511b7f4f51c40571d0/src/router.py"
        },
        {
          "label": "src/cache.py",
          "href": "https://github.com/rriyansh/llm-cost-router/blob/64dfdf27f5b1ea6401365d511b7f4f51c40571d0/src/cache.py"
        },
        {
          "label": "api.py",
          "href": "https://github.com/rriyansh/llm-cost-router/blob/64dfdf27f5b1ea6401365d511b7f4f51c40571d0/api.py"
        },
        {
          "label": "tests/test_api.py",
          "href": "https://github.com/rriyansh/llm-cost-router/blob/64dfdf27f5b1ea6401365d511b7f4f51c40571d0/tests/test_api.py"
        },
        {
          "label": "src/llm_client.py",
          "href": "https://github.com/rriyansh/llm-cost-router/blob/64dfdf27f5b1ea6401365d511b7f4f51c40571d0/src/llm_client.py"
        }
      ]
    },
    "hi-Latn": {
      "title": "LLM Cost Router",
      "description": "Python prototype ka semantic cache, explainable model routing aur quality, latency aur cost ko verify karne ke checks samjhein.",
      "lead": "LLM Cost Router decide karta hai ki request par purana answer reuse ho, fast model chale, ya reasoning model chahiye. Goal yeh hai ki har prompt ko expensive model par bhejne ke bajay quality aur cost ka trade-off measure aur explain kiya ja sake.",
      "status": "Source code aur mocked tests review hue. Live provider, deployment aur actual savings verify nahi hui.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Language",
      "tocLabel": "Is page par",
      "sections": [
        {
          "id": "problem",
          "title": "Requests route kyon karni hain?",
          "summary": "Ek premium model repeated request ko dobara charge karta hai aur simple task ke liye zaroorat se zyada ho sakta hai. Har request ko cheap model dene se hard tasks fail ho sakte hain.",
          "points": [
            "Answer quality pehle. Agar quality consistently girti hai, estimated cost kam hone se fayda nahi.",
            "Repeated FAQ aur difficult troubleshooting ko alag benchmark groups mein rakho."
          ]
        },
        {
          "id": "architecture",
          "title": "Ek request ka end-to-end flow",
          "summary": "FastAPI request validate karta hai. RouterService prompt aur rate limit check karke embedding banata hai, optional cache dekhta hai, phir zaroorat par classify ya manual route apply karta hai.",
          "points": [
            "Cache hit par provider generation nahi hoti. Manual simple ya complex route cache miss par hi lagta hai; use_cache=false reuse off karta hai.",
            "Miss par selected model call hota hai, answer aur token counts capture hote hain, eligible response store hota hai aur stats update hote hain. Streamlit routing reasons aur FastAPI typed response aur protected stats dikhate hain."
          ]
        },
        {
          "id": "cache",
          "title": "Semantic cache kaise reuse karta hai?",
          "summary": "Naye prompt ka vector stored vector matrix se compare hota hai. Best score threshold cross kare tabhi stored response reuse hota hai.",
          "points": [
            "Paraphrase reuse ho sakti hai, par ek alag date, number, negation ya account answer badal sakta hai. Aise cases test karo; time-sensitive aur private answers reuse mat karo.",
            "Prompt aur response local JSON mein save hote hain. Size aur expiry cleanup insert ya load par hota hai. Yeh tenant isolation ya shared-worker coordination nahi hai."
          ]
        },
        {
          "id": "routing",
          "title": "Routing score kya measure karta hai?",
          "summary": "Heuristic prompt length, English keywords, code blocks, multiple questions aur example similarity ko combine karta hai. Threshold fast ya reasoning route choose karta hai, aur reasons UI mein dikhte hain.",
          "points": [
            "Short translation aur detailed trade-off analysis alag expected routes ke examples hain. Score quality ya safety guarantee nahi.",
            "Non-English, short-but-hard aur long-but-simple prompts test karo. Galat routes sample karke review ya escalation rule socho."
          ]
        },
        {
          "id": "use-cases",
          "title": "Yeh router kahan fit hota hai?",
          "summary": "Repeated low-risk support questions, simple text transformations aur expensive analysis requests ka workload compare karne ke liye use karo.",
          "points": [
            "Stable generic replies tabhi reuse karo jab input aur policy match ho. Simple transformation fast model ko aur high-complexity task reasoning model ko do.",
            "Private, permissioned ya rapidly changing answers ko shared semantic cache se bahar rakho. In workloads ke liye production policy verify nahi hui."
          ]
        },
        {
          "id": "validation",
          "title": "Cost, quality aur latency kaise verify karein?",
          "summary": "Labelled test set freeze karo aur no-cache baseline define karo. Same workload, price list aur settings ke saath cold aur warm caches dono test karo.",
          "points": [
            "Answer pass rate, routing errors, false cache hits, p50/p95 latency, tokens aur estimated cost report karo. Actual provider bill alag dekho; demo numbers ko baseline mat banao.",
            "Mocked tests first call then cache hit, missing/wrong token, invalid route, provider failure par 502 aur stats cover karte hain. Tests review hue, run nahi hue."
          ]
        },
        {
          "id": "limits",
          "title": "Production se pehle kya missing hai?",
          "summary": "API static token maang sakti hai aur known errors ko status codes mein map karti hai. Yeh poora production privacy boundary nahi.",
          "points": [
            "Sensitive prompt detector kuch cache writes rokta hai; miss par prompt provider ko ja sakta hai aur detection incomplete hai. Provider call se pehle policy aur tenant separation lagao.",
            "Retention, prompt/model-based cache versioning, redacted logs, zaroorat par distributed rate limits aur quality-based rollback add karo. Dashboard samples actual savings nahi hain."
          ]
        }
      ],
      "sourcesLabel": "Sources aur verification",
      "sources": [
        {
          "label": "Review kiya hua source code",
          "href": "https://github.com/rriyansh/llm-cost-router/tree/64dfdf27f5b1ea6401365d511b7f4f51c40571d0"
        },
        {
          "label": "src/service.py",
          "href": "https://github.com/rriyansh/llm-cost-router/blob/64dfdf27f5b1ea6401365d511b7f4f51c40571d0/src/service.py"
        },
        {
          "label": "src/router.py",
          "href": "https://github.com/rriyansh/llm-cost-router/blob/64dfdf27f5b1ea6401365d511b7f4f51c40571d0/src/router.py"
        },
        {
          "label": "src/cache.py",
          "href": "https://github.com/rriyansh/llm-cost-router/blob/64dfdf27f5b1ea6401365d511b7f4f51c40571d0/src/cache.py"
        },
        {
          "label": "api.py",
          "href": "https://github.com/rriyansh/llm-cost-router/blob/64dfdf27f5b1ea6401365d511b7f4f51c40571d0/api.py"
        },
        {
          "label": "tests/test_api.py",
          "href": "https://github.com/rriyansh/llm-cost-router/blob/64dfdf27f5b1ea6401365d511b7f4f51c40571d0/tests/test_api.py"
        },
        {
          "label": "src/llm_client.py",
          "href": "https://github.com/rriyansh/llm-cost-router/blob/64dfdf27f5b1ea6401365d511b7f4f51c40571d0/src/llm_client.py"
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
      "description": "A text-to-JSON invoice prototype with Ollama and Pydantic, plus an experimental LoRA training and GGUF export configuration.",
      "lead": "The extractor accepts invoice text and asks a local Ollama model for structured output. Pydantic validates the returned fields before a record is reported as successful.",
      "status": "Source reviewed. No hosted checks were listed; successful training, live inference quality and OCR were not established.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Language",
      "tocLabel": "On this page",
      "sections": [
        {
          "id": "architecture",
          "title": "How does text become a record?",
          "summary": "Supplied text is sent to the configured Ollama model in JSON mode, decoded and checked against InvoiceSchema.",
          "points": [
            "Expected data includes invoice number, date, vendor, optional GSTIN and total.",
            "Parsing or validation failure is returned as an error, not a successful extraction."
          ]
        },
        {
          "id": "model",
          "title": "What was fine-tuned?",
          "summary": "The source configures LoRA on 4-bit pretrained Llama 3.2 3B Instruct and defines a Q4_K_M GGUF export. It does not show completed training or a new base model trained from scratch.",
          "points": [
            "The lone JSONL example describes the format, not extraction accuracy across vendors.",
            "The inference script expects text, even though the portfolio preview illustrates a possible OCR front end."
          ]
        },
        {
          "id": "validation",
          "title": "What is required for real invoices?",
          "summary": "Compare output against labeled records across vendors and layouts, validate date and financial formats, and send uncertain outputs for review.",
          "points": [
            "Measure field and complete-record accuracy, not only JSON validity.",
            "If required, add an independent OCR stage and test it before relying on scanned files."
          ]
        }
      ],
      "sourcesLabel": "Sources and verification",
      "sources": [
        {
          "label": "Reviewed source code",
          "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/tree/e21d189b271f5aa9fd30510438d2c06485b3f2fd"
        },
        {
          "label": "src/train.py",
          "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/train.py"
        },
        {
          "label": "src/inference.py",
          "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/inference.py"
        },
        {
          "label": "src/schema.py",
          "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/schema.py"
        },
        {
          "label": "Modelfile",
          "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/Modelfile"
        }
      ]
    },
    "fr": {
      "title": "Extracteur de factures SLM vers JSON",
      "description": "Prototype de conversion de texte de facture en JSON avec Ollama et Pydantic, et configuration expérimentale LoRA/GGUF.",
      "lead": "L’extracteur transmet le texte de facture à un modèle Ollama local. Pydantic vérifie les champs renvoyés avant de considérer l’enregistrement comme valide.",
      "status": "Code examiné. Aucun contrôle hébergé n’est listé ; ni entraînement réussi, ni qualité en conditions réelles, ni OCR ne sont établis.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Langue",
      "tocLabel": "Sur cette page",
      "sections": [
        {
          "id": "architecture",
          "title": "Comment le texte devient-il un enregistrement ?",
          "summary": "Le texte fourni est envoyé au modèle Ollama en mode JSON. Le résultat est analysé puis contrôlé par InvoiceSchema.",
          "points": [
            "Les champs attendus incluent numéro, date, fournisseur, GSTIN facultatif et total.",
            "Une erreur d’analyse ou de validation ne compte pas comme extraction réussie."
          ]
        },
        {
          "id": "model",
          "title": "Quel ajustement le code prévoit-il ?",
          "summary": "Le code configure LoRA sur Llama 3.2 3B Instruct préentraîné en 4 bits et prévoit un export Q4_K_M GGUF. Il ne prouve pas qu’un entraînement s’est terminé.",
          "points": [
            "L’exemple JSONL unique explique le format sans prouver la qualité pour différents fournisseurs.",
            "L’inférence prend du texte, même si l’aperçu montre une éventuelle interface OCR."
          ]
        },
        {
          "id": "validation",
          "title": "Que faut-il avant de traiter de vraies factures ?",
          "summary": "Comparer aux valeurs annotées sur plusieurs fournisseurs et formats, vérifier dates et montants, et faire examiner les résultats incertains.",
          "points": [
            "Mesurer l’exactitude par champ et par facture, pas seulement la validité JSON.",
            "Si nécessaire, ajouter un OCR séparé et le tester avant d’utiliser des documents numérisés."
          ]
        }
      ],
      "sourcesLabel": "Sources et vérification",
      "sources": [
        {
          "label": "Code source examiné",
          "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/tree/e21d189b271f5aa9fd30510438d2c06485b3f2fd"
        },
        {
          "label": "src/train.py",
          "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/train.py"
        },
        {
          "label": "src/inference.py",
          "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/inference.py"
        },
        {
          "label": "src/schema.py",
          "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/schema.py"
        },
        {
          "label": "Modelfile",
          "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/Modelfile"
        }
      ]
    },
    "hi-Latn": {
      "title": "SLM Invoice JSON Extractor",
      "description": "Ollama aur Pydantic se invoice text ko JSON mein badalne wala prototype, saath mein experimental LoRA aur GGUF export setup.",
      "lead": "Extractor invoice text local Ollama model ko deta hai. Pydantic returned fields validate karta hai, tabhi record successful maana jata hai.",
      "status": "Source review hua. Hosted checks listed nahi the; successful training, live accuracy aur OCR verify nahi hue.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Language",
      "tocLabel": "Is page par",
      "sections": [
        {
          "id": "architecture",
          "title": "Text se record kaise banta hai?",
          "summary": "Supplied invoice text Ollama model ko JSON mode mein jata hai. Output parse hokar InvoiceSchema se check hota hai.",
          "points": [
            "Fields mein invoice number, date, vendor, optional GSTIN aur total shamil hain.",
            "Parse ya validation failure success nahi, error hota hai."
          ]
        },
        {
          "id": "model",
          "title": "Code kya fine-tune karta hai?",
          "summary": "Source 4-bit pretrained Llama 3.2 3B Instruct par LoRA aur Q4_K_M GGUF export configure karta hai. Completed training ya scratch pretraining ka proof nahi.",
          "points": [
            "Ek JSONL example format batata hai; alag vendors ki accuracy prove nahi karta.",
            "Preview possible OCR front end dikhata hai, lekin inference script plain text leti hai."
          ]
        },
        {
          "id": "validation",
          "title": "Real invoices ke liye kya chahiye?",
          "summary": "Different vendors aur layouts par labelled results se compare karo, date aur amount formats validate karo aur uncertain cases human review ko bhejo.",
          "points": [
            "Sirf valid JSON rate nahi, field aur complete record accuracy measure karo.",
            "Scans ke liye alag OCR add aur independently test karo."
          ]
        }
      ],
      "sourcesLabel": "Sources aur verification",
      "sources": [
        {
          "label": "Review kiya hua source code",
          "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/tree/e21d189b271f5aa9fd30510438d2c06485b3f2fd"
        },
        {
          "label": "src/train.py",
          "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/train.py"
        },
        {
          "label": "src/inference.py",
          "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/inference.py"
        },
        {
          "label": "src/schema.py",
          "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/schema.py"
        },
        {
          "label": "Modelfile",
          "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/Modelfile"
        }
      ]
    }
  },
  "mcp-api-bridge": {
    "en": {
      "title": "MCP API Bridge: OpenAPI to MCP Generator",
      "description": "Turn local OpenAPI, Swagger, Postman, REST and GraphQL definitions into typed MCP tools without a model API key. See the keyless compiler and stdio runtime.",
      "lead": "Compile OpenAPI, Swagger, Postman, an explicit REST manifest or GraphQL SDL into typed MCP tools. The compiler runs locally without a model, a paid API key or a cloud account. A private backend can still require its own credentials.",
      "status": "The runnable CLI and stdio bridge are merged. The portfolio’s invoice animation illustrates a mapping, not a live billing request.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Language",
      "tocLabel": "On this page",
      "sections": [
        {
          "id": "problem",
          "title": "Why compile API definitions into tools?",
          "summary": "An HTTP method and URL are not an agent-facing contract. A tool needs an explicit name, typed arguments and clear limits on where requests go.",
          "points": [
            "Compile from the specification rather than guessing fields or behavior with a model."
          ]
        },
        {
          "id": "architecture",
          "title": "From a local spec to an MCP server",
          "summary": "A source adapter normalizes operations into a shared representation. The compiler validates tool names, paths and input schemas. Run inspect to review the catalog offline, or serve to expose validated operations to an MCP host over stdio.",
          "points": [
            "The runtime groups HTTP arguments into path, query, headers and body; GraphQL uses variables.",
            "Only an actual tool call sends an HTTP request, to the backend URL selected by the operator."
          ]
        },
        {
          "id": "reverse-flow",
          "title": "Which direction is implemented?",
          "summary": "The bridge exposes API operations as MCP tools. It does not expose an existing MCP server as REST endpoints or generate standalone server code.",
          "points": []
        },
        {
          "id": "contracts",
          "title": "What the adapters support",
          "summary": "OpenAPI 3.0/3.1 and Swagger 2.0 support JSON or YAML and local schema references. Postman v2 imports saved request definitions; raw REST needs an explicit manifest. GraphQL compiles queries from local SDL, with typed variables and a fixed selection.",
          "points": [
            "Remote schema references, multipart bodies, GraphQL mutations, subscriptions and endpoint introspection are outside the supported scope.",
            "A URL alone cannot describe an arbitrary REST API. Review the source file before enabling any tool."
          ]
        },
        {
          "id": "use-cases",
          "title": "Read-only by default",
          "summary": "Start with one lookup in a controlled backend. REST writes are disabled unless the operator explicitly supplies --allow-write. If the backend needs a bearer token, configure it outside the model’s arguments.",
          "points": [
            "The bridge is not a substitute for upstream authorization, request audit or human approval of consequential writes."
          ]
        },
        {
          "id": "validation",
          "title": "What was verified?",
          "summary": "The implementation PR passed Linux, macOS and Windows checks. The distribution job verified the wheel, npm source launcher and Docker entry points. Integration tests exercised the stdio call path against a controlled local backend.",
          "points": [
            "Those tests do not validate a particular third-party API. The separate invoice animation uses example data."
          ]
        },
        {
          "id": "limits",
          "title": "Run it locally before connecting a real API",
          "summary": "Start with the repository’s books example. Inspect the local schema first, then serve it with an explicit backend URL. Pin a reviewed revision for team use.",
          "points": [
            "Installation fetches open-source dependencies. The compiler itself does not call a model provider."
          ]
        }
      ],
      "sourcesLabel": "Sources and verification",
      "sources": [
        {
          "label": "Merged source at 79420c8",
          "href": "https://github.com/rriyansh/mcp-api-bridge/tree/79420c8bed45450a17963ff7066d3dca6879495f"
        },
        {
          "label": "Implementation PR and checks",
          "href": "https://github.com/rriyansh/mcp-api-bridge/pull/1"
        },
        {
          "label": "Portfolio illustration",
          "href": "https://github.com/rriyansh/rriyansh-portfolio/blob/0bbe27a1295d58ce83b0c8b9aff86894a92fb6d7/src/components/projects/api-to-mcp-preview.html"
        }
      ]
    },
    "fr": {
      "title": "MCP API Bridge : générateur OpenAPI vers MCP",
      "description": "Transformez des définitions OpenAPI, Swagger, Postman, REST ou GraphQL en outils MCP typés, sans clé de modèle. Compilation locale et exécution sur stdio.",
      "lead": "MCP API Bridge transforme OpenAPI, Swagger, Postman, un manifeste REST ou un schéma GraphQL SDL en outils MCP typés. La compilation locale ne nécessite ni modèle, ni clé payante, ni compte cloud. Une API privée peut toujours exiger ses propres identifiants.",
      "status": "La CLI et la passerelle stdio sont intégrées. L’animation de facture illustre la conversion ; elle ne contacte aucun service de facturation.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Langue",
      "tocLabel": "Sur cette page",
      "sections": [
        {
          "id": "problem",
          "title": "Pourquoi compiler une API en outils ?",
          "summary": "Une méthode HTTP et une URL ne suffisent pas. L’outil doit avoir un nom explicite, des arguments typés et une destination définie.",
          "points": [
            "La compilation suit la spécification au lieu de laisser un modèle deviner le contrat."
          ]
        },
        {
          "id": "architecture",
          "title": "De la spécification locale au serveur MCP",
          "summary": "L’adaptateur normalise les opérations. Le compilateur valide noms, chemins et schémas. La commande inspect affiche le catalogue hors ligne ; serve expose les outils au client sur stdio.",
          "points": [
            "Seul un véritable appel d’outil contacte l’API configurée par l’opérateur."
          ]
        },
        {
          "id": "reverse-flow",
          "title": "Quel sens est pris en charge ?",
          "summary": "La passerelle transforme des opérations d’API en outils MCP. Elle n’expose pas un serveur MCP sous forme d’API REST et ne génère pas de code serveur autonome.",
          "points": []
        },
        {
          "id": "contracts",
          "title": "Formats pris en charge",
          "summary": "OpenAPI 3.0/3.1 et Swagger 2.0 acceptent JSON ou YAML avec références locales. Postman v2 utilise les requêtes enregistrées, REST exige un manifeste et GraphQL utilise un SDL local avec une sélection fixe.",
          "points": [
            "Les références distantes, les corps multipart, les mutations et abonnements GraphQL et l’introspection réseau ne sont pas pris en charge."
          ]
        },
        {
          "id": "use-cases",
          "title": "Lecture seule par défaut",
          "summary": "Commencez avec une recherche dans une API contrôlée. Les écritures REST nécessitent --allow-write ; les identifiants restent hors des arguments proposés au modèle.",
          "points": [
            "La passerelle ne remplace pas les autorisations du service ni l’approbation humaine d’une action sensible."
          ]
        },
        {
          "id": "validation",
          "title": "Qu’a-t-on vérifié ?",
          "summary": "La demande de fusion a passé les vérifications Linux, macOS et Windows, ainsi que les essais wheel, npm et Docker. Les tests couvrent un appel MCP vers une API locale de test.",
          "points": [
            "La démonstration de facture reste illustrative ; aucune API de facturation réelle n’a été testée."
          ]
        },
        {
          "id": "limits",
          "title": "Tester localement avant l’intégration",
          "summary": "Commencez avec l’exemple de livres du dépôt. Inspectez le schéma, puis lancez le serveur avec une URL d’API explicite. Pour une équipe, épinglez une révision vérifiée.",
          "points": [
            "L’installation télécharge des dépendances libres ; la compilation n’appelle aucun fournisseur de modèles."
          ]
        }
      ],
      "sourcesLabel": "Sources et vérification",
      "sources": [
        {
          "label": "Code intégré à la révision 79420c8",
          "href": "https://github.com/rriyansh/mcp-api-bridge/tree/79420c8bed45450a17963ff7066d3dca6879495f"
        },
        {
          "label": "Demande de fusion et vérifications",
          "href": "https://github.com/rriyansh/mcp-api-bridge/pull/1"
        },
        {
          "label": "Illustration du portfolio",
          "href": "https://github.com/rriyansh/rriyansh-portfolio/blob/0bbe27a1295d58ce83b0c8b9aff86894a92fb6d7/src/components/projects/api-to-mcp-preview.html"
        }
      ]
    },
    "hi-Latn": {
      "title": "MCP API Bridge: OpenAPI se MCP Tools",
      "description": "Local OpenAPI, Swagger, Postman, REST aur GraphQL definitions ko typed MCP tools mein badlo, bina model API key ke. CLI aur stdio workflow dekho.",
      "lead": "MCP API Bridge OpenAPI, Swagger, Postman, explicit REST manifest ya local GraphQL SDL se typed MCP tools banata hai. Compile karne ke liye cloud account, paid model key ya LLM nahi chahiye. Private upstream API phir bhi apne credentials maang sakti hai.",
      "status": "Runnable CLI aur stdio bridge merge ho gaye hain. Portfolio ki invoice animation sirf mapping samjhati hai; real billing call nahi karti.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Language",
      "tocLabel": "Is page par",
      "sections": [
        {
          "id": "problem",
          "title": "API se typed tool kyon banayein?",
          "summary": "HTTP method aur URL agent-facing contract nahi hote. Tool ko clear naam, typed arguments aur fixed request destination chahiye.",
          "points": [
            "Compiler specification follow karta hai; model ko arguments guess nahi karne deta."
          ]
        },
        {
          "id": "architecture",
          "title": "Local spec se MCP server tak",
          "summary": "Adapter operations ko ek common format mein laata hai. Compiler naam, path aur schema check karta hai. inspect se offline tool catalog dekho; serve se MCP host ko stdio par tools do.",
          "points": [
            "Actual tool call hi operator-configured backend ko HTTP request bhejti hai."
          ]
        },
        {
          "id": "reverse-flow",
          "title": "Kaun si direction available hai?",
          "summary": "Bridge API operations se MCP tools banata hai. MCP server se REST endpoints ya standalone server code generation is version mein nahi hain.",
          "points": []
        },
        {
          "id": "contracts",
          "title": "Kaun se inputs supported hain?",
          "summary": "OpenAPI 3.0/3.1 aur Swagger 2.0 JSON/YAML aur local references lete hain. Postman v2 saved requests leta hai; REST ko manifest chahiye aur GraphQL local SDL se fixed query banata hai.",
          "points": [
            "Remote references, multipart bodies, GraphQL mutations, subscriptions aur network introspection supported nahi hain."
          ]
        },
        {
          "id": "use-cases",
          "title": "Default read-only rakho",
          "summary": "Controlled API mein ek lookup se start karo. REST write ke liye operator ko --allow-write dena hoga. Backend credentials model arguments mein mat rakho.",
          "points": [
            "Bridge API ki authorization ya sensitive write ke liye human approval ko replace nahi karta."
          ]
        },
        {
          "id": "validation",
          "title": "Kya verify hua?",
          "summary": "Implementation PR ne Linux, macOS aur Windows checks pass kiye. Wheel, npm launcher aur Docker entry point bhi CI mein chale. Integration test mein stdio tool ne local test backend ko call kiya.",
          "points": [
            "Isse public invoice API verify nahi hoti. Portfolio animation mock data dikhati hai."
          ]
        },
        {
          "id": "limits",
          "title": "Real API se pehle local example chalao",
          "summary": "Repository ke books example mein pehle schema inspect karo. Phir explicit backend URL ke saath serve chalao. Team install ke liye reviewed revision pin karo.",
          "points": [
            "Install ke time open-source dependencies download hoti hain; compilation model provider ko call nahi karta."
          ]
        }
      ],
      "sourcesLabel": "Sources aur verification",
      "sources": [
        {
          "label": "Merged source 79420c8",
          "href": "https://github.com/rriyansh/mcp-api-bridge/tree/79420c8bed45450a17963ff7066d3dca6879495f"
        },
        {
          "label": "Implementation PR aur checks",
          "href": "https://github.com/rriyansh/mcp-api-bridge/pull/1"
        },
        {
          "label": "Portfolio illustration",
          "href": "https://github.com/rriyansh/rriyansh-portfolio/blob/0bbe27a1295d58ce83b0c8b9aff86894a92fb6d7/src/components/projects/api-to-mcp-preview.html"
        }
      ]
    }
  }
};
