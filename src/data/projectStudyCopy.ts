export const projectStudyLocales = ['en', 'fr', 'hi-Latn'] as const;
export type ProjectStudyLocale = typeof projectStudyLocales[number];
export const projectStudyLocaleLabels: Record<ProjectStudyLocale, string> = { en: 'English', fr: 'Français', 'hi-Latn': 'Hinglish' };
export type ProjectStudyCopy = { title: string; description: string; lead: string; status: string; byline: string; languageLabel: string; tocLabel: string; sections: { id: string; title: string; summary: string; points: string[]; command?: string }[]; sourcesLabel: string; sources: { label: string; href: string }[] };
export const projectStudyCopy: Record<string, Record<ProjectStudyLocale, ProjectStudyCopy>> = {
  "junit-triage": {
    "en": {
      "title": "JUnit Triage",
      "description": "See how JUnit Triage finds a new regression in two equally red CI runs, handles passing retries and missing tests, and writes a local, offline HTML report.",
      "lead": "The checkout suite reported two failures before the change and two after it. The totals hid a regression. A cart test recovered, but the test for expired coupons started failing.",
      "status": "I ran the checked-in checkout reports through the Python CLI. The counts below describe those files only.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Language",
      "tocLabel": "On this page",
      "sections": [
        {
          "id": "problem",
          "title": "Why a failure count missed the bug",
          "summary": "I wanted a reviewer to see what changed without reading two full build logs. Comparing totals loses the link between a test and its outcome.",
          "points": [
            "The timeout was already failing. Restoring the cart now passed. The receipt export test disappeared, so I could not count it as fixed."
          ]
        },
        {
          "id": "architecture",
          "title": "Matching a test across runs",
          "summary": "JUnit Triage pairs the class with the full test name, including parameters. If there is no class, it uses the named suite path. Retries stay grouped under the same identity.",
          "points": [
            "The coupon test failed once and passed on retry. The report keeps both observations and still flags the new failure. One mixed run alone cannot establish flakiness.",
            "When both reports include diagnostics, the comparison ignores volatile details such as timestamps but retains changes to assertion values. Without comparable evidence, a repeated failure stays known."
          ]
        },
        {
          "id": "results",
          "title": "What the example actually returned",
          "summary": "The comparison found one new failure, one known failure, one fix, one missing case and one new passing case. The default gate returned exit code 1.",
          "points": [
            "The CLI can write an HTML report even when the gate blocks the build. Adding --exit-zero produces a report-only run. The report stays local and may include test names."
          ]
        },
        {
          "id": "reproduce",
          "title": "Reproduce the comparison",
          "summary": "Install the source revision linked below with Python 3.10 or newer. Run the comparison from the repository root.",
          "points": [
            "For real CI jobs, compare the same test selection and platform. A missing case may reflect a different job or shard."
          ],
          "command": "junit-triage --base examples/baseline.xml --head examples/current.xml"
        }
      ],
      "sourcesLabel": "Sources and verification",
      "sources": [
        {
          "label": "Source and installation",
          "href": "https://github.com/rriyansh/junit-triage/tree/841ea0f00079eb4187891de437e5b18e64da8dc6"
        },
        {
          "label": "Baseline XML",
          "href": "https://github.com/rriyansh/junit-triage/blob/841ea0f00079eb4187891de437e5b18e64da8dc6/examples/baseline.xml"
        },
        {
          "label": "Current XML",
          "href": "https://github.com/rriyansh/junit-triage/blob/841ea0f00079eb4187891de437e5b18e64da8dc6/examples/current.xml"
        },
        {
          "label": "Comparison logic",
          "href": "https://github.com/rriyansh/junit-triage/blob/841ea0f00079eb4187891de437e5b18e64da8dc6/src/junit_triage/compare.py"
        }
      ]
    },
    "fr": {
      "title": "JUnit Triage",
      "description": "Comment JUnit Triage détecte une régression malgré un nombre d’échecs inchangé, compare les relances et produit un rapport HTML local pour la revue de code.",
      "lead": "Deux échecs avant la modification, deux après. Le total masquait une régression. Le test de restauration du panier passait à nouveau, mais celui des coupons expirés échouait.",
      "status": "J’ai exécuté la commande Python sur les deux rapports fournis dans le dépôt. Les chiffres concernent uniquement cet exemple.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Langue",
      "tocLabel": "Sur cette page",
      "sections": [
        {
          "id": "problem",
          "title": "Ce que le total ne dit pas",
          "summary": "Pour relire une modification, il faut savoir quels tests ont changé. Le total des échecs ne permet pas de les identifier.",
          "points": [
            "Le délai d’attente échouait déjà. Le panier était réparé. Le test d’export du reçu manquait dans le second rapport, ce qui ne prouve aucune correction."
          ]
        },
        {
          "id": "architecture",
          "title": "Retrouver un test et ses relances",
          "summary": "La clé associe la classe au nom complet du test, paramètres compris. Sans classe, le chemin de la suite nommée sert de repère. Toutes les tentatives sont regroupées.",
          "points": [
            "Le test du coupon échoue puis réussit. La relance ne masque pas la régression. Ces deux observations ne suffisent pas à conclure que le test est instable.",
            "Si les deux diagnostics sont disponibles, la comparaison ignore les horodatages mais conserve les valeurs des assertions. Sans détails comparables, un échec répété reste connu."
          ]
        },
        {
          "id": "results",
          "title": "Résultat de la comparaison",
          "summary": "Le rapport distingue une régression, un échec connu, une correction, un test absent et un nouveau test réussi. Le contrôle par défaut renvoie le code 1.",
          "points": [
            "Le rapport HTML peut être écrit même si le contrôle échoue. Avec --exit-zero, la commande produit le rapport sans bloquer la CI. Les noms des tests peuvent y figurer."
          ]
        },
        {
          "id": "reproduce",
          "title": "Reproduire le résultat",
          "summary": "Installez la révision indiquée ci-dessous avec Python 3.10 ou plus récent. Lancez la commande à la racine du dépôt.",
          "points": [
            "Comparez la même sélection de tests sur la même plateforme. Un lot différent peut expliquer une absence."
          ],
          "command": "junit-triage --base examples/baseline.xml --head examples/current.xml"
        }
      ],
      "sourcesLabel": "Sources et vérification",
      "sources": [
        {
          "label": "Code et installation",
          "href": "https://github.com/rriyansh/junit-triage/tree/841ea0f00079eb4187891de437e5b18e64da8dc6"
        },
        {
          "label": "XML de référence",
          "href": "https://github.com/rriyansh/junit-triage/blob/841ea0f00079eb4187891de437e5b18e64da8dc6/examples/baseline.xml"
        },
        {
          "label": "XML actuel",
          "href": "https://github.com/rriyansh/junit-triage/blob/841ea0f00079eb4187891de437e5b18e64da8dc6/examples/current.xml"
        },
        {
          "label": "Logique de comparaison",
          "href": "https://github.com/rriyansh/junit-triage/blob/841ea0f00079eb4187891de437e5b18e64da8dc6/src/junit_triage/compare.py"
        }
      ]
    },
    "hi-Latn": {
      "title": "JUnit Triage",
      "description": "Dono CI runs mein do failures the. Dekhein JUnit Triage ne nayi regression, passing retry aur missing test kaise alag kiye aur local HTML report kaise banayi.",
      "lead": "Checkout suite mein change se pehle bhi do failures the aur baad mein bhi do. Cart restore ka test theek hua, lekin expired coupon ka test fail hone laga. Sirf count dekhne par yeh regression chhoot jaati.",
      "status": "Maine repository ki dono XML files Python CLI se compare ki. Ye results sirf us example ke hain.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Language",
      "tocLabel": "Is page par",
      "sections": [
        {
          "id": "problem",
          "title": "Failure count se kya chhoot gaya",
          "summary": "Code review mein poore logs padhne se pehle mujhe dekhna tha ki kaunsa test badla. Sirf total se yeh pata nahi chalta.",
          "points": [
            "Timeout pehle se fail tha. Cart restore ab pass hua. Receipt export ka test current report mein tha hi nahi, isliye use fix nahi maana."
          ]
        },
        {
          "id": "architecture",
          "title": "Har test aur uske retries ko match karna",
          "summary": "CLI class aur poore test name ko saath rakhti hai, parameters bhi. Class na ho to named suite ka path use hota hai. Ek test ke saare retries saath compare hote hain.",
          "points": [
            "Coupon test fail hua aur retry par pass hua. Report ne dono results rakhe aur nayi failure dikhayi. Ek run se test flaky hona prove nahi hota.",
            "Dono reports mein details milne par timestamps ignore hote hain, par assertion ki value badle to farq dikhta hai. Details na milne par repeat failure known rehti hai."
          ]
        },
        {
          "id": "results",
          "title": "Example ka result",
          "summary": "Ek nayi failure, ek purani failure, ek fix, ek missing test aur ek naya passing test mila. Default CI check ne exit code 1 diya.",
          "points": [
            "CI fail ho tab bhi HTML report save ho sakti hai. Sirf report chahiye to --exit-zero use karein. Local report mein test names aa sakte hain."
          ]
        },
        {
          "id": "reproduce",
          "title": "Khud compare karein",
          "summary": "Neeche linked revision ko Python 3.10 ya usse naye version ke saath install karein. Repo ki root se command chalayein.",
          "points": [
            "Dono runs mein platform aur test selection same rakhein. Alag shard ki wajah se bhi test missing dikh sakta hai."
          ],
          "command": "junit-triage --base examples/baseline.xml --head examples/current.xml"
        }
      ],
      "sourcesLabel": "Sources aur verification",
      "sources": [
        {
          "label": "Source aur installation",
          "href": "https://github.com/rriyansh/junit-triage/tree/841ea0f00079eb4187891de437e5b18e64da8dc6"
        },
        {
          "label": "Baseline XML",
          "href": "https://github.com/rriyansh/junit-triage/blob/841ea0f00079eb4187891de437e5b18e64da8dc6/examples/baseline.xml"
        },
        {
          "label": "Current XML",
          "href": "https://github.com/rriyansh/junit-triage/blob/841ea0f00079eb4187891de437e5b18e64da8dc6/examples/current.xml"
        },
        {
          "label": "Comparison ka code",
          "href": "https://github.com/rriyansh/junit-triage/blob/841ea0f00079eb4187891de437e5b18e64da8dc6/src/junit_triage/compare.py"
        }
      ]
    }
  },
  "motionweb": {
    "en": {
      "title": "MotionWeb",
      "description": "Explore how MotionWeb turns HTML/CSS or a reference clip into editable motion, with browser previews, layout checks, and precise frame-by-frame video export.",
      "lead": "MotionWeb is a browser-based studio for short motion graphics. The editable scene is the source of truth, so copy, layout and timing stay changeable after the first preview.",
      "status": "The linked release candidate includes sample videos and an editable scene. This case study does not claim that all scenes play at 60 fps or that a model is required.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Language",
      "tocLabel": "On this page",
      "sections": [
        {
          "id": "problem",
          "title": "Keep the scene editable",
          "summary": "A flattened video is easy to share but hard to revise. MotionWeb keeps the HTML/CSS beside a live preview so a title change or timing adjustment does not require starting over.",
          "points": [
            "Start from a template, use the offline composer, or edit a scene directly."
          ]
        },
        {
          "id": "architecture",
          "title": "From reference to timeline",
          "summary": "Reference analysis samples frames in the browser to estimate cuts, palette and motion. Those cues can become an editable draft; they do not reconstruct the original clip.",
          "points": [
            "Scrub the timeline before export. Layout diagnostics flag overlaps and clipping for review.",
            "Optional model-assisted generation is separate from the key-free editing workflow."
          ]
        },
        {
          "id": "timeline",
          "title": "One clock for preview and export",
          "summary": "A browser can skip a repaint while the editor is busy. Recording those repaints would bake the stutter into the video. MotionWeb schedules each frame at its own time and lets the renderer capture that instant.",
          "points": [
            "For the 12-second, 60 fps example, the scheduler returns 720 timestamps. Frame 0 starts at 0 ms and frame 719 starts at 11,983.33 ms. Capturing the endpoint again would duplicate the first frame of a loop.",
            "The optional WebAssembly path returns a copy of the schedule. If the accelerator is unavailable, JavaScript produces the timestamps directly."
          ]
        },
        {
          "id": "export",
          "title": "Render and inspect the result",
          "summary": "Playwright launches Chromium to validate and capture the scene. FFmpeg encodes MP4, WebM and GIF. Standalone HTML preserves the editable source.",
          "points": [
            "The 12-second MCP API Bridge example provides landscape and portrait MP4s and an editable download."
          ]
        },
        {
          "id": "verification",
          "title": "What I checked",
          "summary": "I ran the frame scheduler for the published MCP API Bridge example. The release pairs a 1280 × 720 render with a 720 × 1280 version and the editable scene.",
          "points": [
            "Compare the title and tool labels in both frames. A scene that fits in landscape can clip in portrait, which is why the layout check runs on the target dimensions.",
            "The local check verified the timestamps. The linked release documents the video renders and layout checks."
          ]
        }
      ],
      "sourcesLabel": "Sources and verification",
      "sources": [
        {
          "label": "MotionWeb source on GitHub",
          "href": "https://github.com/rriyansh/MotionWeb"
        },
        {
          "label": "Standalone demo instructions and source",
          "href": "https://github.com/rriyansh/MotionWeb/blob/e7f1201e597c26bacfa1397ba6f4b1f5e2131bd9/public/try.html"
        },
        {
          "label": "Release candidate and sample exports",
          "href": "https://github.com/rriyansh/MotionWeb/releases/tag/v1.0.1-rc.1"
        },
        {
          "label": "Frame scheduling code",
          "href": "https://github.com/rriyansh/MotionWeb/blob/e7f1201e597c26bacfa1397ba6f4b1f5e2131bd9/src/timeline.mts"
        }
      ]
    },
    "fr": {
      "title": "MotionWeb",
      "description": "Découvrez comment MotionWeb transforme du HTML/CSS ou une vidéo de référence en animation modifiable, avec aperçu dans le navigateur et export image par image.",
      "lead": "MotionWeb est un studio de motion design dans le navigateur. Le texte, la mise en page et le rythme restent modifiables après le premier aperçu.",
      "status": "La version candidate contient des vidéos d’exemple et une scène modifiable. Les performances de cet exemple ne sont pas une garantie pour toutes les scènes.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Langue",
      "tocLabel": "Sur cette page",
      "sections": [
        {
          "id": "problem",
          "title": "Garder la scène modifiable",
          "summary": "Une vidéo aplatie se partage facilement, mais se retouche mal. Le code HTML/CSS reste visible à côté de l’aperçu.",
          "points": [
            "Commencez avec un modèle, le composeur hors ligne ou votre propre scène."
          ]
        },
        {
          "id": "architecture",
          "title": "De la référence à la timeline",
          "summary": "L’analyse locale échantillonne la vidéo pour estimer les coupes, les couleurs et le mouvement. Elle produit des repères, sans reconstruire la vidéo d’origine.",
          "points": [
            "Parcourez la timeline et examinez les chevauchements et les éléments rognés. La génération par IA reste facultative."
          ]
        },
        {
          "id": "timeline",
          "title": "Une horloge commune",
          "summary": "Le navigateur peut sauter un rafraîchissement. Pour éviter de figer cet à-coup dans la vidéo, le moteur calcule un instant précis pour chaque image.",
          "points": [
            "À 60 images par seconde pendant 12 secondes, on obtient 720 instants. Le premier est à 0 ms et le dernier à 11 983,33 ms. La boucle évite ainsi de doubler sa première image.",
            "Le module WebAssembly renvoie une copie des instants. Sans accélération, JavaScript effectue le calcul."
          ]
        },
        {
          "id": "export",
          "title": "Vérifier le rendu et l’export",
          "summary": "Chromium capture les images via Playwright ; FFmpeg encode les formats MP4, WebM et GIF. L’export HTML conserve une scène modifiable.",
          "points": [
            "La démo MCP API Bridge de 12 secondes propose des MP4 horizontaux et verticaux et le fichier modifiable."
          ]
        },
        {
          "id": "verification",
          "title": "Vérification du résultat",
          "summary": "J’ai exécuté le calcul pour la démo MCP API Bridge. La publication associe une vidéo de 1280 × 720 à une version de 720 × 1280 et à la scène modifiable.",
          "points": [
            "Comparer le titre dans les deux formats permet de repérer un texte tronqué en portrait. La validation porte sur les dimensions de sortie.",
            "Le test local vérifie les instants. La publication documente le rendu vidéo et les contrôles de mise en page."
          ]
        }
      ],
      "sourcesLabel": "Sources et vérification",
      "sources": [
        {
          "label": "Code source de MotionWeb",
          "href": "https://github.com/rriyansh/MotionWeb"
        },
        {
          "label": "Démo autonome et instructions",
          "href": "https://github.com/rriyansh/MotionWeb/blob/e7f1201e597c26bacfa1397ba6f4b1f5e2131bd9/public/try.html"
        },
        {
          "label": "Version candidate et exports",
          "href": "https://github.com/rriyansh/MotionWeb/releases/tag/v1.0.1-rc.1"
        },
        {
          "label": "Calcul des instants de rendu",
          "href": "https://github.com/rriyansh/MotionWeb/blob/e7f1201e597c26bacfa1397ba6f4b1f5e2131bd9/src/timeline.mts"
        }
      ]
    },
    "hi-Latn": {
      "title": "MotionWeb",
      "description": "MotionWeb mein HTML/CSS ya reference clip se editable motion graphics scene kaise banta hai: browser preview, layout checks aur frame-by-frame video export.",
      "lead": "MotionWeb browser mein chalne wala motion graphics studio hai. Pehle preview ke baad bhi text, layout aur timing edit kar sakte hain.",
      "status": "Release candidate mein sample videos aur editable scene hai. Ek sample ka result har scene ki performance guarantee nahi karta.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Language",
      "tocLabel": "Is page par",
      "sections": [
        {
          "id": "problem",
          "title": "Scene ko editable rakhein",
          "summary": "Video share karna aasan hai, par usme title ya timing revise karna mushkil hota hai. MotionWeb mein HTML/CSS aur live preview saath rehte hain.",
          "points": [
            "Template, offline composer ya direct source editing se shuru karein."
          ]
        },
        {
          "id": "architecture",
          "title": "Reference se timeline tak",
          "summary": "Reference clip browser mein analyze hoti hai. Sampled frames se cuts, colors aur motion ke cues milte hain, original video recreate nahi hoti.",
          "points": [
            "Timeline scrub karein aur overlap ya clipping diagnostics dekhein. AI generation optional hai."
          ]
        },
        {
          "id": "timeline",
          "title": "Preview aur export ka ek hi clock",
          "summary": "Browser busy ho to repaint skip ho sakta hai. MotionWeb har frame ka exact time pehle nikalta hai taaki playback ki rukawat final video mein na aaye.",
          "points": [
            "12 seconds aur 60 fps par 720 timestamps mile. Pehla frame 0 ms par aur aakhri 11,983.33 ms par hai. Loop ka pehla frame dobara capture nahi hota.",
            "WebAssembly se schedule ki copy milti hai. Accelerator na mile to JavaScript timestamps calculate karta hai."
          ]
        },
        {
          "id": "export",
          "title": "Render aur export check karein",
          "summary": "Playwright ke through Chromium frames capture karta hai. FFmpeg MP4, WebM aur GIF encode karta hai. Standalone HTML source ko editable rakhta hai.",
          "points": [
            "12-second MCP API Bridge demo mein landscape aur portrait MP4 ke saath editable scene bhi hai."
          ]
        },
        {
          "id": "verification",
          "title": "Maine kya verify kiya",
          "summary": "Maine MCP API Bridge ke liye frame scheduler chalaya. Release mein editable scene ke saath 1280 × 720 landscape aur 720 × 1280 portrait videos hain.",
          "points": [
            "Dono versions mein title aur tool labels compare karein. Landscape mein fit hone wala text portrait mein cut sakta hai, isliye final dimensions par layout check hota hai.",
            "Local test mein timestamps verify hue. Video renders aur layout checks ka evidence linked release mein hai."
          ]
        }
      ],
      "sourcesLabel": "Sources aur verification",
      "sources": [
        {
          "label": "GitHub par MotionWeb source",
          "href": "https://github.com/rriyansh/MotionWeb"
        },
        {
          "label": "Standalone demo aur instructions",
          "href": "https://github.com/rriyansh/MotionWeb/blob/e7f1201e597c26bacfa1397ba6f4b1f5e2131bd9/public/try.html"
        },
        {
          "label": "Release candidate aur sample exports",
          "href": "https://github.com/rriyansh/MotionWeb/releases/tag/v1.0.1-rc.1"
        },
        {
          "label": "Frame scheduling ka code",
          "href": "https://github.com/rriyansh/MotionWeb/blob/e7f1201e597c26bacfa1397ba6f4b1f5e2131bd9/src/timeline.mts"
        }
      ]
    }
  },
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
  }
};
