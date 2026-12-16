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
          "id": "manifest-validation",
          "title": "Distinguish invalid manifest entries from missing tests",
          "summary": "The CLI check merged to main treats a whitespace-only suite segment as invalid input (exit 2) instead of a missing test (exit 1). A deliberately empty suite scope remains valid. The change passed 152 tests.",
          "points": []
        },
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
          "label": "Merged change and verification",
          "href": "https://github.com/rriyansh/junit-triage/pull/25"
        },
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
          "id": "manifest-validation",
          "title": "Distinguer une entrée invalide d’un test manquant",
          "summary": "La vérification intégrée à main rejette un segment de suite composé d’espaces (code 2) au lieu de signaler un test manquant (code 1). Une portée volontairement vide reste valide. La modification a passé 152 tests.",
          "points": []
        },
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
          "label": "Modification intégrée et vérification",
          "href": "https://github.com/rriyansh/junit-triage/pull/25"
        },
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
          "id": "manifest-validation",
          "title": "Invalid manifest entry aur missing test alag",
          "summary": "Main mein merged CLI check spaces-only suite segment ko invalid input (exit 2) maanta hai, missing test (exit 1) nahi. Jaan-boojhkar empty suite scope valid rehta hai. Change ke 152 tests pass hue.",
          "points": []
        },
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
          "label": "Merged change aur verification",
          "href": "https://github.com/rriyansh/junit-triage/pull/25"
        },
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
        },
        {
          "id": "scene-recovery",
          "title": "Keeping damaged scenes out of the picker",
          "summary": "MotionWeb’s main branch uses the same validation for listing and opening scenes. The picker prefers a readable scene without deleting damaged data.",
          "points": [
            "The linked PR’s HTTP check returned 200, listed only the usable fixture and preserved the damaged bytes. At that revision, the suite reported 87 passes and 16 skips."
          ]
        }
      ],
      "sourcesLabel": "Sources and verification",
      "sources": [
        {
          "label": "Scene picker fix merged to main and test evidence",
          "href": "https://github.com/rriyansh/MotionWeb/pull/41"
        },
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
        },
        {
          "id": "scene-recovery",
          "title": "Exclure les scènes endommagées du sélecteur",
          "summary": "Sur la branche main de MotionWeb, le même contrôle valide les scènes lors du listage et de l’ouverture. Le sélecteur privilégie une scène lisible sans effacer les données endommagées.",
          "points": [
            "Le test HTTP de la PR a renvoyé 200, retenu uniquement la scène lisible et conservé les données endommagées. À cette révision, la suite comptait 87 réussites et 16 tests ignorés."
          ]
        }
      ],
      "sourcesLabel": "Sources et vérification",
      "sources": [
        {
          "label": "Correctif du sélecteur fusionné dans main et résultats des tests",
          "href": "https://github.com/rriyansh/MotionWeb/pull/41"
        },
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
        },
        {
          "id": "scene-recovery",
          "title": "Damaged scenes picker se bahar",
          "summary": "MotionWeb ki main branch list aur open ke liye same validation use karti hai. Picker damaged data delete kiye bina readable scene prefer karta hai.",
          "points": [
            "Linked PR ke HTTP check mein 200 mila, sirf usable fixture listed thi aur damaged bytes unchanged rahe. Us revision par suite mein 87 pass aur 16 skip the."
          ]
        }
      ],
      "sourcesLabel": "Sources aur verification",
      "sources": [
        {
          "label": "Main mein merged scene picker fix aur test evidence",
          "href": "https://github.com/rriyansh/MotionWeb/pull/41"
        },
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
        },
        {
          "id": "snapshot-fallback",
          "title": "Continuing in memory when a snapshot cannot be saved",
          "summary": "The router’s main branch handles directory and temporary-file errors during snapshot writes. If the snapshot cannot be replaced, the prior snapshot is preserved and the router can keep using its in-memory cache and statistics.",
          "points": [
            "The linked PR passed 68 offline tests, and its local FastAPI health check returned ok. No provider calls or charges were tested."
          ]
        }
      ],
      "sourcesLabel": "Sources and verification",
      "sources": [
        {
          "label": "Snapshot fallback merged to main and tests",
          "href": "https://github.com/rriyansh/llm-cost-router/pull/22"
        },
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
        },
        {
          "id": "snapshot-fallback",
          "title": "Continuer en mémoire si la sauvegarde échoue",
          "summary": "Sur la branche main, le routeur gère les erreurs de répertoire et de fichier temporaire lors de l’écriture. Si le remplacement échoue, l’instantané précédent reste intact et le routeur peut continuer à utiliser son cache et ses statistiques en mémoire.",
          "points": [
            "La PR a réussi 68 tests hors ligne et le contrôle FastAPI local a renvoyé ok. Aucun appel ni coût fournisseur n’a été testé."
          ]
        }
      ],
      "sourcesLabel": "Sources et vérification",
      "sources": [
        {
          "label": "Repli en mémoire fusionné dans main et tests",
          "href": "https://github.com/rriyansh/llm-cost-router/pull/22"
        },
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
        },
        {
          "id": "snapshot-fallback",
          "title": "Snapshot fail ho to in-memory operation",
          "summary": "Main branch mein router snapshot likhte waqt directory aur temp-file errors handle karta hai. Replace fail ho to purana snapshot bachta hai aur router cache aur stats memory mein use kar sakta hai.",
          "points": [
            "Linked PR mein 68 offline tests pass hue aur local FastAPI health check ne ok diya. Provider calls ya charges test nahi hue."
          ]
        }
      ],
      "sourcesLabel": "Sources aur verification",
      "sources": [
        {
          "label": "Main mein merged snapshot fallback aur tests",
          "href": "https://github.com/rriyansh/llm-cost-router/pull/22"
        },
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
          "id": "stream-citations",
          "title": "Keep source details in streamed answers",
          "summary": "The citation fix merged to main sends the filename, page, chunk ID, score and excerpt as structured JSON rather than one string. Six HTTP tests used mocked retrieval and model output.",
          "points": []
        },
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
        },
        {
          "id": "desktop-release",
          "title": "What does the desktop release include?",
          "summary": "Reso Agent v2.1.0 bundles the web workspace, Python runtime and local FastAPI service. The release provides eight macOS and Windows packages and a SHA256SUMS file.",
          "points": [
            "Configure a model provider separately. The published packages are not notarized or publisher-signed; the release lists its platform and checksum requirements."
          ]
        }
      ],
      "sourcesLabel": "Sources and verification",
      "sources": [
        {
          "label": "Desktop release v2.1.0 and SHA256SUMS",
          "href": "https://github.com/rriyansh/RAG-Assistant/releases/tag/v2.1.0"
        },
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
        },
        {
          "label": "Merged change and verification",
          "href": "https://github.com/rriyansh/RAG-Assistant/pull/47"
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
          "id": "stream-citations",
          "title": "Conserver les détails des sources dans le flux",
          "summary": "Le correctif intégré à main envoie le nom du fichier, la page, l’identifiant du passage, le score et l’extrait dans des champs JSON distincts. Six tests HTTP ont utilisé une recherche et des réponses de modèle simulées.",
          "points": []
        },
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
        },
        {
          "id": "desktop-release",
          "title": "Que contient la version pour ordinateur ?",
          "summary": "Reso Agent v2.1.0 regroupe l’espace web, l’environnement Python et le service FastAPI local. La version fournit huit paquets macOS et Windows ainsi qu’un fichier SHA256SUMS.",
          "points": [
            "Il faut configurer le fournisseur de modèle séparément. Les paquets ne sont ni notariés ni signés par un éditeur ; la page de la version indique les prérequis et les sommes de contrôle."
          ]
        }
      ],
      "sourcesLabel": "Sources et vérification",
      "sources": [
        {
          "label": "Version v2.1.0 pour ordinateur et SHA256SUMS",
          "href": "https://github.com/rriyansh/RAG-Assistant/releases/tag/v2.1.0"
        },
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
        },
        {
          "label": "Modification intégrée et vérification",
          "href": "https://github.com/rriyansh/RAG-Assistant/pull/47"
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
          "id": "stream-citations",
          "title": "Streamed answers mein source details",
          "summary": "Main mein merged citation fix filename, page, chunk ID, score aur excerpt ko ek string ki jagah structured JSON fields mein bhejta hai. Chhe HTTP tests mein mocked retrieval aur model output use hua.",
          "points": []
        },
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
        },
        {
          "id": "desktop-release",
          "title": "Desktop release mein kya milta hai?",
          "summary": "Reso Agent v2.1.0 web workspace, Python runtime aur local FastAPI service ko bundle karta hai. Release mein macOS aur Windows ke aath packages aur SHA256SUMS file hain.",
          "points": [
            "Model provider alag configure karna hai. Packages notarized ya publisher-signed nahi hain; release page par platform requirements aur checksums hain."
          ]
        }
      ],
      "sourcesLabel": "Sources aur verification",
      "sources": [
        {
          "label": "Desktop release v2.1.0 aur SHA256SUMS",
          "href": "https://github.com/rriyansh/RAG-Assistant/releases/tag/v2.1.0"
        },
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
        },
        {
          "label": "Merged change aur verification",
          "href": "https://github.com/rriyansh/RAG-Assistant/pull/47"
        }
      ]
    }
  },
  "local-rag-pipeline-visualizer": {
    "en": {
      "title": "Local RAG Pipeline Visualizer",
      "description": "A TypeScript walkthrough of document ingestion, chunking, embeddings, retrieval and grounded output, with an honest runtime audit.",
      "lead": "The Streamlit workbench makes the steps between a local FAQ and an answer visible. It shows how a question is cleaned, which passages clear the relevance cutoff, and what goes into the answer prompt.",
      "status": "The reviewed Python checkout runs as plain Python and passes local Streamlit smoke tests with mocked model services. No live Ollama inference was verified.",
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
          "title": "What can you inspect in the live trace?",
          "summary": "The local workbench shows retrieved passages, their similarity scores and whether they qualified for the generation prompt.",
          "points": [
            "Lower the distance cutoff to be stricter and compare which passages qualify before comparing answers.",
            "When no passage qualifies, the app reports a no-context result without generating an answer."
          ]
        },
        {
          "id": "validation",
          "title": "What was verified on the current revision?",
          "summary": "The source at 2125944 passes Python syntax and local tests, including Streamlit checks with mocked model services. This is not a live model run.",
          "points": [
            "The archived revision 932dab1 contained shell wrappers in app.py, ingest.py and rag.py; that finding describes the archive, not the current checkout.",
            "The TypeScript stage model stays separate from the Python runtime, and the portfolio animation is conceptual."
          ]
        },
        {
          "id": "startup-check",
          "title": "Check the corpus the visualizer indexes",
          "summary": "The startup diagnostic merged to main validates the configured DATA_FILE with the same parser used at ingestion, rather than checking the bundled FAQ. The change passed 33 local tests with mocked services; no live Ollama was used.",
          "points": []
        }
      ],
      "sourcesLabel": "Sources and verification",
      "sources": [
        {
          "label": "Merged change and verification",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/pull/13"
        },
        {
          "label": "Reviewed source code",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/tree/932dab12c1ed127286262217bdfb6327f0b72ab7"
        },
        {
          "label": "Current reviewed source (2125944)",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/tree/2125944700d82cf04a95aa6d564cb561405e3257"
        },
        {
          "label": "app.py",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/2125944700d82cf04a95aa6d564cb561405e3257/app.py"
        },
        {
          "label": "src/pipeline.ts",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/2125944700d82cf04a95aa6d564cb561405e3257/src/pipeline.ts"
        },
        {
          "label": "ingest.py",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/2125944700d82cf04a95aa6d564cb561405e3257/ingest.py"
        },
        {
          "label": "rag.py",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/2125944700d82cf04a95aa6d564cb561405e3257/rag.py"
        }
      ]
    },
    "fr": {
      "title": "Visualiseur de pipeline RAG local",
      "description": "Un parcours TypeScript de l’ingestion à la réponse sourcée, accompagné d’un audit transparent de la partie Python.",
      "lead": "L’application Streamlit montre les étapes entre une FAQ locale et la réponse. On peut voir comment la question est nettoyée, quels passages franchissent le seuil de pertinence et ce qui est transmis au modèle.",
      "status": "La révision Python examinée s’exécute en Python standard. Les tests locaux de Streamlit passent avec des services de modèle simulés. Aucune inférence réelle avec Ollama n’a été vérifiée.",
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
          "title": "Que peut-on examiner dans la trace ?",
          "summary": "L’application affiche les passages retrouvés, leurs scores de similarité et ceux qui sont retenus pour le modèle.",
          "points": [
            "Abaissez le seuil de distance pour rendre la sélection plus stricte, puis comparez les passages retenus avant de comparer les réponses.",
            "Si aucun passage ne convient, l’application indique qu’il manque du contexte, sans générer de réponse."
          ]
        },
        {
          "id": "validation",
          "title": "Qu’a-t-on vérifié sur la révision actuelle ?",
          "summary": "Le code de 2125944 passe les vérifications de syntaxe Python et les tests locaux, dont les tests Streamlit avec des services de modèle simulés. Ce n’est pas une inférence réelle.",
          "points": [
            "La révision archivée 932dab1 contenait des blocs shell dans app.py, ingest.py et rag.py. Cette limite concerne l’archive, pas la révision actuelle.",
            "Le modèle d’étapes TypeScript est indépendant de l’application Python, et l’animation du portfolio reste une illustration."
          ]
        },
        {
          "id": "startup-check",
          "title": "Vérifier le corpus réellement indexé",
          "summary": "Le diagnostic de démarrage intégré à main valide DATA_FILE avec le même parseur que l’ingestion, au lieu de vérifier la FAQ fournie. Les 33 tests locaux ont utilisé des services simulés, sans instance Ollama réelle.",
          "points": []
        }
      ],
      "sourcesLabel": "Sources et vérification",
      "sources": [
        {
          "label": "Modification intégrée et vérification",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/pull/13"
        },
        {
          "label": "Code source examiné",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/tree/932dab12c1ed127286262217bdfb6327f0b72ab7"
        },
        {
          "label": "Code source actuel examiné (2125944)",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/tree/2125944700d82cf04a95aa6d564cb561405e3257"
        },
        {
          "label": "app.py",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/2125944700d82cf04a95aa6d564cb561405e3257/app.py"
        },
        {
          "label": "src/pipeline.ts",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/2125944700d82cf04a95aa6d564cb561405e3257/src/pipeline.ts"
        },
        {
          "label": "ingest.py",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/2125944700d82cf04a95aa6d564cb561405e3257/ingest.py"
        },
        {
          "label": "rag.py",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/2125944700d82cf04a95aa6d564cb561405e3257/rag.py"
        }
      ]
    },
    "hi-Latn": {
      "title": "Local RAG Pipeline Visualizer",
      "description": "Document ingestion se grounded answer tak RAG stages ka TypeScript walkthrough, aur Python runtime ki verification limits.",
      "lead": "Streamlit workbench local FAQ se answer tak ke steps dikhata hai: sawaal kaise clean hota hai, kaun se passages relevance cutoff pass karte hain, aur model ko kya bheja jata hai.",
      "status": "Reviewed checkout plain Python mein chalta hai. Mocked model services ke saath local Streamlit tests pass hue; live Ollama inference verify nahi kiya.",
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
          "title": "Pipeline trace mein kya dekh sakte hain?",
          "summary": "Workbench retrieved passages, unke similarity scores aur generation prompt ke liye select hue passages dikhata hai.",
          "points": [
            "Selection strict karne ke liye distance cutoff kam karo. Answers compare karne se pehle dekho kaun se passages qualify hue.",
            "Koi passage qualify na kare to app no-context result dikhata hai aur answer generate nahi karta."
          ]
        },
        {
          "id": "validation",
          "title": "Current revision mein kya verify hua?",
          "summary": "2125944 par Python syntax aur local tests pass hue, including mocked model services ke saath Streamlit checks. Live model run verify nahi kiya.",
          "points": [
            "Archived 932dab1 revision ke app.py, ingest.py aur rag.py mein shell wrappers the. Yeh limitation archive ki thi, current checkout ki nahi.",
            "TypeScript stage model Python runtime se alag hai, aur portfolio animation sirf flow samjhati hai."
          ]
        },
        {
          "id": "startup-check",
          "title": "Visualizer ka actual corpus check karna",
          "summary": "Main mein merged startup diagnostic configured DATA_FILE ko ingestion waale parser se check karta hai, bundled FAQ ko nahi. Mocked services ke saath 33 local tests pass hue; live Ollama use nahi hua.",
          "points": []
        }
      ],
      "sourcesLabel": "Sources aur verification",
      "sources": [
        {
          "label": "Merged change aur verification",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/pull/13"
        },
        {
          "label": "Review kiya hua source code",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/tree/932dab12c1ed127286262217bdfb6327f0b72ab7"
        },
        {
          "label": "Review kiya hua current source (2125944)",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/tree/2125944700d82cf04a95aa6d564cb561405e3257"
        },
        {
          "label": "app.py",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/2125944700d82cf04a95aa6d564cb561405e3257/app.py"
        },
        {
          "label": "src/pipeline.ts",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/2125944700d82cf04a95aa6d564cb561405e3257/src/pipeline.ts"
        },
        {
          "label": "ingest.py",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/2125944700d82cf04a95aa6d564cb561405e3257/ingest.py"
        },
        {
          "label": "rag.py",
          "href": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/2125944700d82cf04a95aa6d564cb561405e3257/rag.py"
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
        },
        {
          "id": "stream-completion",
          "title": "Distinguishing interrupted and completed streams",
          "summary": "On the Hybrid RAG main branch, the workbench waits for DONE on uploads or FINAL_ANSWER on answers before marking the stream complete.",
          "points": [
            "Three offline Node tests in the linked PR cover split frames, truncated streams and server errors. They do not establish hosted reliability."
          ]
        }
      ],
      "sourcesLabel": "Sources and verification",
      "sources": [
        {
          "label": "Stream completion check merged to main and tests",
          "href": "https://github.com/rriyansh/hybrid-rag-with-reranking/pull/19"
        },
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
        },
        {
          "id": "stream-completion",
          "title": "Distinguer les flux terminés et interrompus",
          "summary": "Sur la branche main de Hybrid RAG, l’interface attend DONE pour un téléversement ou FINAL_ANSWER pour une réponse avant de signaler la fin du flux.",
          "points": [
            "Trois tests Node hors ligne de la PR couvrent les trames fractionnées, les flux tronqués et les erreurs du serveur. Ils ne démontrent pas la fiabilité en production."
          ]
        }
      ],
      "sourcesLabel": "Sources et vérification",
      "sources": [
        {
          "label": "Contrôle de fin de flux fusionné dans main et tests",
          "href": "https://github.com/rriyansh/hybrid-rag-with-reranking/pull/19"
        },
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
        },
        {
          "id": "stream-completion",
          "title": "Interrupted aur complete streams alag",
          "summary": "Hybrid RAG ki main branch mein interface uploads ke liye DONE aur answers ke liye FINAL_ANSWER ka wait karta hai, tabhi stream complete maani jaati hai.",
          "points": [
            "Linked PR ke teen offline Node tests split frames, truncated streams aur server errors cover karte hain. Hosted reliability verify nahi hui."
          ]
        }
      ],
      "sourcesLabel": "Sources aur verification",
      "sources": [
        {
          "label": "Main mein merged stream completion check aur tests",
          "href": "https://github.com/rriyansh/hybrid-rag-with-reranking/pull/19"
        },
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
          "id": "required-invoice-fields",
          "title": "Reject blank required invoice fields",
          "summary": "The validation merged to main rejects a blank invoice number, date or vendor. Thirteen local tests covered synthetic scans, mixed PDFs and mocked responses. No live model or production invoices were used.",
          "points": []
        },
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
          "label": "Merged change and verification",
          "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/pull/12"
        },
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
          "id": "required-invoice-fields",
          "title": "Rejeter les champs obligatoires vides",
          "summary": "La validation intégrée à main rejette un numéro de facture, une date ou un fournisseur vide. Treize tests locaux ont couvert des numérisations synthétiques, des PDF mixtes et des réponses simulées, sans modèle réel ni facture de production.",
          "points": []
        },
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
          "label": "Modification intégrée et vérification",
          "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/pull/12"
        },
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
          "id": "required-invoice-fields",
          "title": "Blank required invoice fields reject karna",
          "summary": "Main mein merged validation blank invoice number, date ya vendor ko reject karti hai. Terah local tests mein synthetic scans, mixed PDFs aur mocked responses use hue. Live model ya production invoices use nahi hue.",
          "points": []
        },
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
          "label": "Merged change aur verification",
          "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/pull/12"
        },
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
      "description": "Turn OpenAPI and Swagger operations into local MCP tools. Inspect and serve the same selected endpoints without a model key, then try the verified stdio demo.",
      "lead": "MCP API Bridge turns local OpenAPI and Swagger definitions into typed Model Context Protocol tools. Use the same endpoint selection for offline inspection and the local stdio server, without an LLM key. The invoice animation is a separate mock; the runnable demo calls a synthetic API on your machine.",
      "status": "Verified on the source revision: 55 tests passed, including real MCP stdio and loopback HTTP. No external billing API or remote deployment was tested.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Language",
      "tocLabel": "On this page",
      "sections": [
        {
          "id": "catalog-expectations",
          "title": "Separate catalog drift from invalid policy",
          "summary": "Merged to main: the CLI rejects duplicate --expect-tool values as invalid input (exit 2) and reports actual catalog drift separately (exit 1). The source PR passed 73 tests and an installed-wheel demo against a local fixture.",
          "points": []
        },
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
          "title": "How selected endpoints become MCP tools",
          "summary": "The CLI filters the specification by method, path or tag before building tool schemas. The stdio gateway validates tool input and sends permitted calls to the configured API.",
          "points": [
            "Preview the same tool set with inspect before using serve. The GitHub source documents supported inputs and limits.",
            "The included demo starts a synthetic library API on loopback. The invoice animation remains illustrative and cannot execute a billing request."
          ]
        },
        {
          "id": "reverse-flow",
          "title": "What this case study verifies",
          "summary": "The tested workflow is API-to-MCP over stdio. This write-up does not establish production readiness or verify a general-purpose reverse MCP-to-REST gateway.",
          "points": [
            "Review the repository docs for current scope before integrating a remote service."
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
          "title": "Run the local MCP demo",
          "summary": "With the CLI installed from the tested source, run the demo to make a real stdio tool call against a synthetic HTTP backend on loopback.",
          "points": [
            "The result contains one synthetic book, The Local Library. This proves a local request path, not access to a third-party API."
          ],
          "command": "mcp-api-bridge demo"
        },
        {
          "id": "limits",
          "title": "Deployment limits",
          "summary": "Writes remain off by default. The demo is local, uses synthetic data, and does not prove the availability or security of any external API.",
          "points": [
            "Review authentication and supported OpenAPI features before connecting a real service."
          ]
        }
      ],
      "sourcesLabel": "Sources and verification",
      "sources": [
        {
          "label": "Merged CLI change and verification",
          "href": "https://github.com/rriyansh/mcp-api-bridge/pull/16"
        },
        {
          "label": "MCP API Bridge: tested source revision",
          "href": "https://github.com/rriyansh/mcp-api-bridge/tree/a6eb7e18599aeeae279170cd87117c8c707aff2f"
        },
        {
          "label": "Verified portfolio demo source",
          "href": "https://github.com/rriyansh/rriyansh-portfolio/blob/0bbe27a1295d58ce83b0c8b9aff86894a92fb6d7/src/components/projects/api-to-mcp-preview.html"
        }
      ]
    },
    "fr": {
      "title": "MCP API Bridge : générateur OpenAPI vers MCP",
      "description": "Convertissez des opérations OpenAPI et Swagger en outils MCP locaux. Inspectez les points d’accès sélectionnés et essayez la démo stdio sans clé de modèle.",
      "lead": "MCP API Bridge transforme des spécifications OpenAPI et Swagger locales en outils MCP typés. Les mêmes filtres servent à l’inspection hors ligne et au serveur stdio local, sans clé de modèle. L’animation de facturation reste une simulation distincte.",
      "status": "Révision vérifiée : 55 tests réussis, dont un appel MCP stdio et une requête HTTP locale. Aucun service de facturation externe n’a été testé.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Langue",
      "tocLabel": "Sur cette page",
      "sections": [
        {
          "id": "catalog-expectations",
          "title": "Distinguer un écart de catalogue d’une règle invalide",
          "summary": "Intégré à la branche main : la CLI rejette les valeurs --expect-tool répétées comme des entrées invalides (code 2) et signale séparément les écarts réels de catalogue (code 1). La PR source a passé 73 tests et une démonstration du paquet installé sur des données de test locales.",
          "points": []
        },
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
          "title": "Transformer les opérations sélectionnées en outils MCP",
          "summary": "Le CLI sélectionne les opérations par méthode, chemin ou tag. Le serveur stdio valide les arguments avant de transmettre les requêtes autorisées.",
          "points": [
            "Les commandes inspect et serve utilisent la même sélection.",
            "La démo exécutable utilise une bibliothèque fictive ; l’animation n’envoie aucune facture."
          ]
        },
        {
          "id": "reverse-flow",
          "title": "Périmètre vérifié",
          "summary": "Le test couvre le sens API vers MCP sur stdio, sans établir la disponibilité d’une passerelle MCP vers REST en production.",
          "points": [
            "Consultez la documentation source avant de connecter un service distant."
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
          "title": "Essayer la démo MCP",
          "summary": "Depuis le CLI installé à partir de la révision testée, lancez la démo. Elle démarre une API HTTP locale fictive et l’appelle sur stdio.",
          "points": [
            "Le résultat contient un seul livre fictif, The Local Library. Il ne prouve pas l’accès à une API tierce."
          ],
          "command": "mcp-api-bridge demo"
        },
        {
          "id": "limits",
          "title": "Limites avant déploiement",
          "summary": "Les écritures sont désactivées par défaut. La démo locale n’établit ni la disponibilité ni la sécurité d’une API externe.",
          "points": [
            "Vérifiez les permissions et les fonctions OpenAPI prises en charge avant toute intégration."
          ]
        }
      ],
      "sourcesLabel": "Sources et vérification",
      "sources": [
        {
          "label": "Modification CLI intégrée et vérification",
          "href": "https://github.com/rriyansh/mcp-api-bridge/pull/16"
        },
        {
          "label": "Révision testée de MCP API Bridge",
          "href": "https://github.com/rriyansh/mcp-api-bridge/tree/a6eb7e18599aeeae279170cd87117c8c707aff2f"
        },
        {
          "label": "Code de la démonstration du portfolio",
          "href": "https://github.com/rriyansh/rriyansh-portfolio/blob/0bbe27a1295d58ce83b0c8b9aff86894a92fb6d7/src/components/projects/api-to-mcp-preview.html"
        }
      ]
    },
    "hi-Latn": {
      "title": "MCP API Bridge: OpenAPI se MCP Tools",
      "description": "OpenAPI aur Swagger endpoints ko local MCP tools banao. Wahi selected routes inspect aur serve karo, aur bina model key ke verified stdio demo try karo.",
      "lead": "MCP API Bridge local OpenAPI aur Swagger specs ko typed MCP tools mein badalta hai. Wahi filters offline inspect aur local stdio serve dono mein chalte hain. Invoice animation sirf illustration hai; runnable demo ek synthetic local API call karta hai.",
      "status": "Tested revision par 55 tests pass hue, including real MCP stdio aur loopback HTTP. External billing API ya remote deployment test nahi hua.",
      "byline": "Reyansh Dixit",
      "languageLabel": "Language",
      "tocLabel": "Is page par",
      "sections": [
        {
          "id": "catalog-expectations",
          "title": "Invalid policy aur catalog drift alag",
          "summary": "Change main branch mein merge hai: CLI duplicate --expect-tool ko invalid input (exit 2) maanta hai aur actual catalog drift alag report karta hai (exit 1). Source PR mein 73 tests pass hue aur installed wheel ka demo local fixture par verify hua.",
          "points": []
        },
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
          "title": "Selected endpoints MCP tools kaise bante hain?",
          "summary": "CLI method, path ya tag se routes select karti hai. Stdio gateway arguments validate karne ke baad permitted API call karta hai.",
          "points": [
            "Inspect aur serve dono mein same selection use kar sakte ho.",
            "Runnable demo fictitious library use karta hai. Invoice animation real billing request nahi bhejti."
          ]
        },
        {
          "id": "reverse-flow",
          "title": "Is case study mein kya verify hua?",
          "summary": "Verified flow API se MCP tak stdio par hai. Is test se reverse MCP-to-REST gateway ki production readiness prove nahi hoti.",
          "points": [
            "Real integration se pehle supported scope repository mein dekho."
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
          "title": "Local MCP demo try karo",
          "summary": "Tested source se CLI install karke demo run karo. Ye synthetic HTTP backend loopback par start karke ek real MCP stdio lookup karta hai.",
          "points": [
            "Result mein ek synthetic book milti hai: The Local Library. Ye third-party API access ka proof nahi hai."
          ],
          "command": "mcp-api-bridge demo"
        },
        {
          "id": "limits",
          "title": "Deployment ki limits",
          "summary": "Writes default se off hain. Local demo external API reliability ya security verify nahi karta.",
          "points": [
            "Real API connect karne se pehle permissions aur supported OpenAPI inputs check karo."
          ]
        }
      ],
      "sourcesLabel": "Sources aur verification",
      "sources": [
        {
          "label": "Merged CLI change aur verification",
          "href": "https://github.com/rriyansh/mcp-api-bridge/pull/16"
        },
        {
          "label": "MCP API Bridge ka tested source revision",
          "href": "https://github.com/rriyansh/mcp-api-bridge/tree/a6eb7e18599aeeae279170cd87117c8c707aff2f"
        },
        {
          "label": "Portfolio demo ka source",
          "href": "https://github.com/rriyansh/rriyansh-portfolio/blob/0bbe27a1295d58ce83b0c8b9aff86894a92fb6d7/src/components/projects/api-to-mcp-preview.html"
        }
      ]
    }
  }
};
