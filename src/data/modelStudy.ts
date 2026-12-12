// Case study copy; reviewed source revision: e21d189b271f5aa9fd30510438d2c06485b3f2fd.
export const modelLocales = ['en', 'fr', 'hi-Latn', 'es'] as const;
export type ModelLocale = typeof modelLocales[number];
export const modelLocaleLabels: Record<ModelLocale, string> = { en: 'English', fr: 'Français', 'hi-Latn': 'Hinglish', es: 'Español' };
export type ModelStudyCopy = {
  title: string; description: string; lead: string; status: string; byline: string; tocLabel: string; languageLabel: string;
  stepsTitle: string; steps: { id: string; title: string; summary: string; checks: string[] }[];
  comparisonTitle: string; comparisonColumns: string[]; comparisonRows: string[][];
  faqTitle: string; faq: { question: string; answer: string }[];
  glossaryTitle: string; glossary: { term: string; definition: string }[];
  evidenceTitle: string; evidence: { label: string; href: string }[];
  productionTitle: string; production: string[];
};
export const modelStudy: Record<ModelLocale, ModelStudyCopy> = {
  "en": {
    "title": "Invoice Model Fine-Tuning",
    "description": "Follow Reyansh Dixit’s invoice model fine-tuning workflow, from data and LoRA settings to JSON validation, GGUF export, evaluation, and production gates.",
    "lead": "I built a prototype that adapts Llama 3.2 3B Instruct to turn invoice text into structured JSON. The code uses LoRA, exports a quantized GGUF and validates Ollama’s response with Pydantic. This case study separates the implemented path from the evaluation and release checks that would be needed before production.",
    "status": "Source reviewed. Training completion, exported weights, extraction accuracy and production deployment were not verified.",
    "byline": "Reyansh Dixit",
    "tocLabel": "On this page",
    "languageLabel": "Language",
    "stepsTitle": "How does the fine-tuning workflow work?",
    "steps": [
      {
        "id": "workflow-architecture",
        "title": "Design the workflow architecture",
        "summary": "Split the workflow into text ingestion, supervised fine-tuning, model packaging and runtime validation. The checked-in extractor accepts text, not invoice photos or PDFs.",
        "checks": [
          "Training: labelled JSONL → prompt → LoRA adapter → GGUF.",
          "Runtime: invoice text → Ollama JSON mode → parser → Pydantic validation or an explicit error."
        ]
      },
      {
        "id": "output-contract",
        "title": "Refine the output contract",
        "summary": "Define the minimum record before writing prompts: invoice number, date, vendor name, optional GSTIN and total amount.",
        "checks": [
          "The checked-in date is a string and the total is a float. A production contract should enforce ISO dates, decimal currency, allowed fields and consistent null handling.",
          "A schema-valid sum can still be wrong. Compare values against the source and do not fill missing fields by guessing."
        ]
      },
      {
        "id": "data-curation",
        "title": "Curate and version training data",
        "summary": "The repo includes one JSONL example with instruction, input and output strings. That is enough to illustrate the format, not to establish generalization.",
        "checks": [
          "Gather authorized invoices and redact private identifiers before annotation; version the dataset and its rules.",
          "Cover layouts, languages, currencies, missing fields, poor extraction, and tax-inclusive totals. Independently review ambiguous labels and deduplicate."
        ]
      },
      {
        "id": "split-and-baseline",
        "title": "Split data and establish a baseline",
        "summary": "A meaningful comparison requires a held-out set and an untuned model baseline; the committed script uses a training split only.",
        "checks": [
          "Group by vendor or template before splitting into train, development and test to prevent leakage. Freeze test IDs before tuning.",
          "Compare rules and the base model using the same source text, output contract and verification metrics."
        ]
      },
      {
        "id": "model-configuration",
        "title": "Choose and configure the base model",
        "summary": "The script loads unsloth/Llama-3.2-3B-Instruct in 4-bit mode with a 2,048-token context and attaches LoRA layers. This is adaptation, not pretraining from scratch.",
        "checks": [
          "The adapter uses rank 16, alpha 16, zero dropout, no trainable bias and targets attention plus MLP projections.",
          "Record the base model revision and license, dependency pins, accelerator compatibility and memory budget before reproducing a run."
        ]
      },
      {
        "id": "prompt-and-tokenization",
        "title": "Format and inspect tokenized examples",
        "summary": "The formatter joins instruction, input and expected JSON under separate headings. Inspect the rendered sample before committing to a training run.",
        "checks": [
          "Check context limits, truncation and end-of-sequence behavior on long invoices; ensure the expected JSON survives tokenization.",
          "Keep training and runtime prompts aligned. Compare response-only loss with full-sequence training; response-only masking is not configured in the source."
        ]
      },
      {
        "id": "training-and-reproducibility",
        "title": "Train and preserve reproducibility",
        "summary": "The source configures supervised training at learning rate 2e-4 for 60 steps, batch size 2 per device, gradient accumulation 4, and FP16.",
        "checks": [
          "For a reproducible run, record seeds, data checksum, code revision, exact packages, metrics and checkpoints.",
          "Use validation to compare configurations, detect overfitting and select a checkpoint. A training call in a script is not evidence of completed training."
        ]
      },
      {
        "id": "evaluation",
        "title": "Evaluate behaviour on unseen invoices",
        "summary": "Measure extraction quality rather than just a valid JSON rate or a falling training loss. This repo does not report held-out results.",
        "checks": [
          "Measure exact match per field and for complete records, schema validity, hallucinated fields, and rejection rate. Check invoice-number, date and amount errors separately.",
          "Slice results by vendor, layout and language. Test malformed inputs, missing fields, long inputs, duplicate totals, and instructions embedded in invoice text."
        ]
      },
      {
        "id": "export-and-parity",
        "title": "Export GGUF and check parity",
        "summary": "The script requests Q4_K_M GGUF export. The Ollama Modelfile points to a local GGUF and specifies a 2,048-token context and zero temperature.",
        "checks": [
          "Verify the artifact path matches the actual export, attach a checksum, and check license terms before distribution.",
          "Re-run the fixed evaluation set before and after quantization. Document differences in accuracy, format failures, latency and memory."
        ]
      },
      {
        "id": "runtime",
        "title": "Run and validate local inference",
        "summary": "The inference path uses Ollama JSON mode, decodes the model output and validates it with InvoiceSchema. Validation errors are not returned as successful extractions.",
        "checks": [
          "Add input limits, timeouts and safe error handling; avoid exposing raw model output or invoice text in production logs.",
          "If images or scanned PDFs are needed, add OCR as a distinct, independently tested step. Do not claim the current inference performs OCR."
        ]
      },
      {
        "id": "release-and-monitoring",
        "title": "Release gradually and monitor",
        "summary": "The repository is a local prototype. Promotion to production requires deployment and quality evidence not present in the reviewed revision.",
        "checks": [
          "Version the model, schema, prompt and dataset. Use a staging canary, a human-review route and a reversible release.",
          "Track validation failures, unsafe approvals, data drift, inference latency and memory. Roll back if the agreed quality or privacy gates fail."
        ]
      }
    ],
    "comparisonTitle": "Which extraction approach fits?",
    "comparisonColumns": [
      "Approach",
      "Advantage",
      "Trade-off"
    ],
    "comparisonRows": [
      [
        "Rules and templates",
        "Deterministic and easy to inspect",
        "Brittle when layout or wording changes"
      ],
      [
        "Untuned base model",
        "Fast to establish as a baseline",
        "Can produce inconsistent fields or guess"
      ],
      [
        "LoRA-tuned model",
        "Adapts output behaviour with few trainable parameters",
        "Requires representative labelled data and held-out evaluation"
      ]
    ],
    "faqTitle": "Frequently asked questions",
    "faq": [
      {
        "question": "Was the model trained from scratch?",
        "answer": "The workflow was built from scratch, but the model weights start from pretrained Llama 3.2. LoRA adapts a subset of parameters rather than pretraining a new model."
      },
      {
        "question": "Does valid JSON prove an invoice was extracted correctly?",
        "answer": "No. JSON parsing and Pydantic type checks cannot confirm that the date, vendor or amount matches the invoice."
      },
      {
        "question": "Can the prototype read an invoice image?",
        "answer": "Its checked-in inference accepts text. Images and scanned PDFs would need an OCR or document parsing stage first."
      },
      {
        "question": "What was verified?",
        "answer": "The dataset sample, model setup, inference, validation and packaging configuration were inspected at the pinned revision. No hosted checks were listed, and no training run, deployed service or accuracy number is claimed."
      }
    ],
    "glossaryTitle": "Glossary",
    "glossary": [
      {
        "term": "LoRA",
        "definition": "Low-Rank Adaptation trains small matrices instead of updating all base model weights."
      },
      {
        "term": "QLoRA-style tuning",
        "definition": "LoRA applied to a quantized base model to reduce training memory; the source loads the base in 4-bit mode."
      },
      {
        "term": "GGUF",
        "definition": "A file format used by local inference runtimes to package model weights and metadata."
      },
      {
        "term": "Held-out test set",
        "definition": "Examples reserved for final evaluation and not used in training, tuning, or threshold selection."
      }
    ],
    "evidenceTitle": "Source and evidence",
    "evidence": [
      {
        "label": "Source code: reviewed revision",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/tree/e21d189b271f5aa9fd30510438d2c06485b3f2fd"
      },
      {
        "label": "LoRA training and GGUF export",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/train.py"
      },
      {
        "label": "JSONL training example",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/data/train_invoices.jsonl"
      },
      {
        "label": "Pydantic output contract",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/schema.py"
      },
      {
        "label": "Ollama inference",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/inference.py"
      },
      {
        "label": "Ollama Modelfile",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/Modelfile"
      }
    ],
    "productionTitle": "What must pass before production?",
    "production": [
      "Data gate: authorize use, scrub private data, freeze the holdout and review labels.",
      "Quality gate: agree field-level error limits, validation rules and abstention behaviour before tuning.",
      "Runtime gate: verify GGUF parity, resource budgets, confidence-independent validation and fault handling.",
      "Operations gate: assign a release owner, monitor failures without raw invoices and rehearse rollback."
    ]
  },
  "fr": {
    "title": "Ajuster un modèle pour les factures",
    "description": "Découvrez comment Reyansh Dixit adapte un modèle de factures avec LoRA, valide le JSON et prépare les contrôles d’évaluation, d’export et de mise en production.",
    "lead": "J’ai construit un prototype qui adapte Llama 3.2 3B Instruct pour transformer le texte d’une facture en JSON structuré. Le code utilise LoRA, prévoit un export GGUF quantifié et valide la réponse d’Ollama avec Pydantic. Cette étude distingue le prototype des contrôles nécessaires à une mise en production.",
    "status": "Code examiné. Aucune exécution complète de l’entraînement, qualité d’extraction, disponibilité des poids exportés ou mise en production n’a été vérifiée.",
    "byline": "Reyansh Dixit",
    "tocLabel": "Sur cette page",
    "languageLabel": "Langue",
    "stepsTitle": "Comment fonctionne l’ajustement du modèle ?",
    "steps": [
      {
        "id": "workflow-architecture",
        "title": "Concevoir le flux",
        "summary": "Séparer la collecte du texte, l’ajustement supervisé, le conditionnement du modèle et la validation à l’exécution. Le prototype reçoit du texte, pas des images ni des PDF.",
        "checks": [
          "Entraînement : exemples JSONL → consigne → LoRA → GGUF.",
          "Exécution : texte → Ollama en mode JSON → analyse → validation Pydantic ou erreur explicite."
        ]
      },
      {
        "id": "output-contract",
        "title": "Préciser le contrat de sortie",
        "summary": "Définir le numéro, la date, le fournisseur, le GSTIN facultatif et le montant total avant de rédiger les consignes.",
        "checks": [
          "Le code garde la date en chaîne et le total en nombre flottant. En production, imposer ISO, décimales monétaires, champs autorisés et règles pour les valeurs nulles.",
          "Un total valide pour le schéma peut être faux. Comparer au document sans inventer de champs."
        ]
      },
      {
        "id": "data-curation",
        "title": "Préparer et versionner les données",
        "summary": "Le dépôt fournit un seul exemple JSONL avec consigne, entrée et sortie. Il montre le format sans démontrer la généralisation.",
        "checks": [
          "Collecter des factures autorisées, masquer les identifiants privés et versionner les règles d’annotation.",
          "Varier formats, langues, devises, champs absents et qualité du texte. Vérifier les cas ambigus et éliminer les doublons."
        ]
      },
      {
        "id": "split-and-baseline",
        "title": "Diviser les données et établir une référence",
        "summary": "Le script ne charge que des données d’entraînement. Une comparaison fiable exige un jeu de test réservé et un modèle non ajusté.",
        "checks": [
          "Former les lots par fournisseur ou modèle de facture pour éviter les fuites. Geler le test avant l’ajustement.",
          "Comparer des règles et le modèle de base à texte, schéma et métriques identiques."
        ]
      },
      {
        "id": "model-configuration",
        "title": "Configurer le modèle de base",
        "summary": "Le script charge unsloth/Llama-3.2-3B-Instruct en 4 bits avec un contexte de 2 048 jetons et ajoute LoRA. Ce n’est pas un préentraînement.",
        "checks": [
          "Rang 16, alpha 16, aucun dropout ni biais entraînable. LoRA cible les projections de l’attention et du MLP.",
          "Consigner révision, licence, dépendances, compatibilité de l’accélérateur et budget mémoire."
        ]
      },
      {
        "id": "prompt-and-tokenization",
        "title": "Vérifier les consignes et la tokenisation",
        "summary": "Le formateur assemble la consigne, le texte et le JSON attendu. Inspecter le résultat avant un entraînement.",
        "checks": [
          "Contrôler troncature, balises de fin et conservation du JSON pour les factures longues.",
          "Aligner entraînement et inférence. Comparer une perte limitée à la réponse : ce masquage n’est pas configuré dans le dépôt."
        ]
      },
      {
        "id": "training-and-reproducibility",
        "title": "Entraîner de façon reproductible",
        "summary": "Le script prévoit 60 étapes, un taux de 2e-4, des lots de 2 par appareil, 4 étapes d’accumulation et FP16.",
        "checks": [
          "Conserver les graines, l’empreinte des données, les versions des paquets, les métriques et les points de contrôle.",
          "Sélectionner le point de contrôle sur la validation et surveiller le surapprentissage. Un appel dans le code n’atteste pas son exécution."
        ]
      },
      {
        "id": "evaluation",
        "title": "Évaluer sur des factures inédites",
        "summary": "On mesure la fidélité au document, pas seulement la validité du JSON ou la baisse de la perte. Le dépôt ne publie pas de résultats de test réservé.",
        "checks": [
          "Mesurer l’exactitude par champ et par facture, la validité du schéma, les champs inventés et les rejets.",
          "Ventiler par fournisseur, langue et format. Tester les données manquantes, longues, malformées et les instructions incluses dans le texte."
        ]
      },
      {
        "id": "export-and-parity",
        "title": "Exporter en GGUF et contrôler la quantification",
        "summary": "Le script demande Q4_K_M. Le Modelfile fixe le chemin du GGUF, un contexte de 2 048 et une température nulle.",
        "checks": [
          "Vérifier le chemin réel, générer une empreinte de l’artefact et relire la licence avant distribution.",
          "Rejouer le test avant et après quantification. Comparer exactitude, erreurs de format, latence et mémoire."
        ]
      },
      {
        "id": "runtime",
        "title": "Exécuter et valider en local",
        "summary": "Ollama génère du JSON, que le code analyse et valide avec InvoiceSchema. Un résultat invalide reste une erreur.",
        "checks": [
          "Limiter les entrées, gérer les délais et exclure le texte et les réponses brutes des journaux de production.",
          "Si nécessaire, ajouter et tester l’OCR séparément pour images et PDF numérisés."
        ]
      },
      {
        "id": "release-and-monitoring",
        "title": "Déployer progressivement et surveiller",
        "summary": "Le dépôt est un prototype local. Le passage en production réclame des preuves de fonctionnement et de qualité supplémentaires.",
        "checks": [
          "Versionner modèle, schéma, consigne et données. Prévoir une validation humaine, un déploiement limité et un retour arrière.",
          "Suivre rejets, acceptations erronées, dérive, latence et mémoire. Revenir en arrière si les seuils qualité ou confidentialité ne sont plus respectés."
        ]
      }
    ],
    "comparisonTitle": "Quelle méthode d’extraction choisir ?",
    "comparisonColumns": [
      "Approche",
      "Avantage",
      "Compromis"
    ],
    "comparisonRows": [
      [
        "Règles et gabarits",
        "Déterministes et faciles à auditer",
        "Sensibles aux changements de format"
      ],
      [
        "Modèle de base",
        "Référence rapide",
        "Champs parfois incohérents ou inventés"
      ],
      [
        "Modèle ajusté par LoRA",
        "Peu de paramètres à entraîner",
        "Données annotées et évaluation requises"
      ]
    ],
    "faqTitle": "Questions fréquentes",
    "faq": [
      {
        "question": "Le modèle a-t-il été entraîné de zéro ?",
        "answer": "Le flux a été conçu de zéro, mais LoRA adapte des poids Llama 3.2 déjà préentraînés."
      },
      {
        "question": "Un JSON valide est-il exact ?",
        "answer": "Non. Seul un contrôle des valeurs par rapport à la facture vérifie la fidélité du résultat."
      },
      {
        "question": "Le prototype lit-il les images ?",
        "answer": "Non. Il accepte du texte. Les images et PDF numérisés exigent une extraction ou un OCR en amont."
      },
      {
        "question": "Qu’est-ce qui a été vérifié ?",
        "answer": "Le jeu d’exemple et les scripts ont été examinés à la révision citée. Aucun contrôle hébergé, lancement d’entraînement, score ou déploiement n’a été confirmé."
      }
    ],
    "glossaryTitle": "Glossaire",
    "glossary": [
      {
        "term": "LoRA",
        "definition": "Ajustement de petites matrices au lieu de modifier tous les poids du modèle."
      },
      {
        "term": "Ajustement de type QLoRA",
        "definition": "LoRA sur un modèle de base quantifié pour réduire la mémoire. Ici, la base est chargée en 4 bits."
      },
      {
        "term": "GGUF",
        "definition": "Format de fichier pour les poids et métadonnées d’un modèle utilisé en inférence locale."
      },
      {
        "term": "Jeu de test réservé",
        "definition": "Exemples conservés pour l’évaluation finale, jamais utilisés pour entraîner ou choisir des seuils."
      }
    ],
    "evidenceTitle": "Sources et preuves",
    "evidence": [
      {
        "label": "Code source : révision examinée",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/tree/e21d189b271f5aa9fd30510438d2c06485b3f2fd"
      },
      {
        "label": "Entraînement LoRA et export GGUF",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/train.py"
      },
      {
        "label": "Exemple JSONL",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/data/train_invoices.jsonl"
      },
      {
        "label": "Contrat Pydantic",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/schema.py"
      },
      {
        "label": "Inférence Ollama",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/inference.py"
      },
      {
        "label": "Modelfile Ollama",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/Modelfile"
      }
    ],
    "productionTitle": "Quels contrôles précèdent la production ?",
    "production": [
      "Données : obtenir les autorisations, masquer les informations privées, geler le test et relire les annotations.",
      "Qualité : définir les erreurs acceptables, les règles de validation et la conduite en cas d’incertitude.",
      "Exécution : contrôler la parité GGUF, les ressources, les valeurs produites et le traitement des erreurs.",
      "Exploitation : nommer un responsable, surveiller sans journaliser les factures et tester le retour arrière."
    ]
  },
  "hi-Latn": {
    "title": "Invoice Model ki Fine-Tuning",
    "description": "Reyansh Dixit ka invoice model workflow dekho: labelled data, LoRA settings, JSON validation, GGUF export, evaluation aur production release se pehle ke checks.",
    "lead": "Maine Llama 3.2 3B Instruct ko invoice text se structured JSON nikalne ke liye adapt karne wala prototype banaya. Code LoRA use karta hai, quantized GGUF export define karta hai aur Ollama ke response ko Pydantic se validate karta hai. Yahan implemented steps aur production se pehle ke pending checks alag dikhaye gaye hain.",
    "status": "Source review hua hai. Training run, exported weights, extraction accuracy aur production deployment verify nahi hue.",
    "byline": "Reyansh Dixit",
    "tocLabel": "Is page par",
    "languageLabel": "Language",
    "stepsTitle": "Fine-tuning workflow kaise kaam karta hai?",
    "steps": [
      {
        "id": "workflow-architecture",
        "title": "Workflow architecture banao",
        "summary": "Text input, supervised fine-tuning, model packaging aur runtime validation ko alag rakho. Repo ka extractor text leta hai, photo ya PDF nahi.",
        "checks": [
          "Training: labelled JSONL → prompt → LoRA → GGUF.",
          "Runtime: invoice text → Ollama JSON mode → parse → Pydantic validation ya clear error."
        ]
      },
      {
        "id": "output-contract",
        "title": "Output contract refine karo",
        "summary": "Prompt se pehle invoice number, date, vendor name, optional GSTIN aur total amount define karo.",
        "checks": [
          "Abhi date string aur total float hai. Production mein ISO date, decimal amount, allowed fields aur null rules lagao.",
          "Valid format ka matlab correct value nahi. Source invoice se verify karo aur missing data guess mat karo."
        ]
      },
      {
        "id": "data-curation",
        "title": "Training data curate aur version karo",
        "summary": "Repo mein instruction, input aur output ki ek JSONL example hai. Yeh format dikhati hai, generalization prove nahi karti.",
        "checks": [
          "Permission wali invoices lo, private identifiers redact karo aur annotation rules version karo.",
          "Layouts, languages, currencies, missing fields aur noisy text cover karo. Ambiguous labels review karo aur duplicates hatao."
        ]
      },
      {
        "id": "split-and-baseline",
        "title": "Data split aur baseline set karo",
        "summary": "Current script sirf training split use karta hai. Comparison ke liye untuned model aur alag test set chahiye.",
        "checks": [
          "Vendor ya template ke hisaab se train, development aur test groups banao taaki leakage na ho. Test pehle freeze karo.",
          "Rules aur base model ko same input, schema aur metrics par compare karo."
        ]
      },
      {
        "id": "model-configuration",
        "title": "Base model configure karo",
        "summary": "Code unsloth/Llama-3.2-3B-Instruct ko 4-bit aur 2,048-token context mein load karke LoRA lagata hai. Yeh pretraining nahi hai.",
        "checks": [
          "Rank 16, alpha 16, zero dropout aur no trainable bias. Attention aur MLP projections target hain.",
          "Base revision, license, dependencies, accelerator aur memory budget record karo."
        ]
      },
      {
        "id": "prompt-and-tokenization",
        "title": "Prompt aur tokenization inspect karo",
        "summary": "Formatter instruction, input aur expected JSON ko headings mein jodta hai. Training se pehle rendered examples dekho.",
        "checks": [
          "Long invoice mein truncation aur end-of-sequence check karo. Expected JSON context mein rehna chahiye.",
          "Training aur runtime prompt align karo. Response-only loss compare karo; masking current script mein set nahi hai."
        ]
      },
      {
        "id": "training-and-reproducibility",
        "title": "Training reproducible banao",
        "summary": "Source mein 60 steps, learning rate 2e-4, batch 2 per device, gradient accumulation 4 aur FP16 set hain.",
        "checks": [
          "Seeds, data checksum, package versions, metrics aur checkpoints save karo.",
          "Validation se overfitting dekho aur checkpoint choose karo. Script mein training call hona run complete hone ka proof nahi."
        ]
      },
      {
        "id": "evaluation",
        "title": "Unseen invoices par evaluate karo",
        "summary": "Sirf valid JSON ya kam loss kaafi nahi. Repo mein held-out accuracy report nahi hai.",
        "checks": [
          "Per-field exact match, full-record match, schema validity, hallucinated fields aur rejection rate measure karo.",
          "Vendor, format aur language ke hisaab se results dekho. Missing data, wrong totals, long inputs aur invoice mein likhi instructions test karo."
        ]
      },
      {
        "id": "export-and-parity",
        "title": "GGUF export aur parity check karo",
        "summary": "Script Q4_K_M GGUF export request karti hai. Modelfile local path, 2,048-token context aur temperature zero set karta hai.",
        "checks": [
          "Actual export path verify karo, checksum rakho aur distribution se pehle license check karo.",
          "Quantization ke pehle aur baad fixed test run karo. Accuracy, malformed outputs, latency aur memory compare karo."
        ]
      },
      {
        "id": "runtime",
        "title": "Local inference run aur validate karo",
        "summary": "Ollama JSON mode mein answer deta hai. Code parse karke InvoiceSchema verify karta hai; invalid result successful nahi mana jata.",
        "checks": [
          "Input limits aur timeouts lagao. Production logs mein invoices aur raw output mat rakho.",
          "Images ya scanned PDFs ke liye OCR alag stage hai. Current runtime ke paas OCR nahi hai."
        ]
      },
      {
        "id": "release-and-monitoring",
        "title": "Gradual release aur monitoring",
        "summary": "Repo local prototype hai. Production ke liye deployment aur quality evidence chahiye.",
        "checks": [
          "Model, schema, prompt aur dataset version karo. Staged rollout, human review aur rollback rakho.",
          "Validation failures, wrong approvals, drift, latency aur memory monitor karo. Quality ya privacy limits fail hon to rollback karo."
        ]
      }
    ],
    "comparisonTitle": "Kaunsa extraction approach sahi hai?",
    "comparisonColumns": [
      "Approach",
      "Fayda",
      "Trade-off"
    ],
    "comparisonRows": [
      [
        "Rules aur templates",
        "Predictable, review karna aasaan",
        "Layout change hone par fragile"
      ],
      [
        "Untuned base model",
        "Quick baseline",
        "Fields inconsistent ho sakte hain"
      ],
      [
        "LoRA-tuned model",
        "Kam parameters train karke behaviour adapt hota hai",
        "Labelled data aur independent evaluation chahiye"
      ]
    ],
    "faqTitle": "Aksar poochhe jaane wale sawal",
    "faq": [
      {
        "question": "Kya model scratch se train hua?",
        "answer": "Workflow scratch se bana, par LoRA existing pretrained Llama 3.2 weights ko adapt karta hai."
      },
      {
        "question": "Valid JSON ka matlab extraction correct hai?",
        "answer": "Nahi. Type checks format batate hain; source invoice se match alag check hai."
      },
      {
        "question": "Kya prototype invoice photo read kar sakta hai?",
        "answer": "Checked-in inference sirf text leti hai. Image ya scanned PDF ko pehle OCR chahiye."
      },
      {
        "question": "Kya verify hua?",
        "answer": "Pinned revision ka data sample, training setup, inference, schema aur packaging code review hua. Hosted checks, trained weights, live deployment ya accuracy claim nahi ki gayi hai."
      }
    ],
    "glossaryTitle": "Glossary",
    "glossary": [
      {
        "term": "LoRA",
        "definition": "Base ke sab weights update karne ke bajay chhoti matrices train karna."
      },
      {
        "term": "QLoRA-style tuning",
        "definition": "Quantized base par LoRA, jisse training memory kam chahiye. Yahan base 4-bit mein load hota hai."
      },
      {
        "term": "GGUF",
        "definition": "Local inference ke liye model weights aur metadata ka file format."
      },
      {
        "term": "Held-out test set",
        "definition": "Final evaluation ke liye saved examples, training aur tuning dono se alag."
      }
    ],
    "evidenceTitle": "Source aur evidence",
    "evidence": [
      {
        "label": "Source code: reviewed revision",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/tree/e21d189b271f5aa9fd30510438d2c06485b3f2fd"
      },
      {
        "label": "LoRA training aur GGUF export",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/train.py"
      },
      {
        "label": "JSONL training example",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/data/train_invoices.jsonl"
      },
      {
        "label": "Pydantic output contract",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/schema.py"
      },
      {
        "label": "Ollama inference",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/inference.py"
      },
      {
        "label": "Ollama Modelfile",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/Modelfile"
      }
    ],
    "productionTitle": "Production se pehle kya pass hona chahiye?",
    "production": [
      "Data gate: authorized data lo, privacy scrub karo, holdout freeze karo aur labels review karo.",
      "Quality gate: field errors, validation aur kab human review par jana hai, pehle agree karo.",
      "Runtime gate: GGUF parity, resource budget aur error handling test karo.",
      "Operations gate: release owner, privacy-safe monitoring aur tested rollback rakho."
    ]
  },
  "es": {
    "title": "Ajuste de un modelo para facturas",
    "description": "Sigue el flujo de Reyansh Dixit para ajustar un modelo de facturas: datos, LoRA, validación JSON, exportación GGUF, evaluación y controles antes de producción.",
    "lead": "Construí un prototipo que adapta Llama 3.2 3B Instruct para convertir texto de facturas en JSON estructurado. El código usa LoRA, define una exportación GGUF cuantizada y valida la respuesta de Ollama con Pydantic. Este caso distingue lo implementado de los controles aún necesarios para operar en producción.",
    "status": "Se revisó el código. No se verificaron el entrenamiento completo, los pesos exportados, la precisión de extracción ni un despliegue en producción.",
    "byline": "Reyansh Dixit",
    "tocLabel": "En esta página",
    "languageLabel": "Idioma",
    "stepsTitle": "¿Cómo funciona el ajuste del modelo?",
    "steps": [
      {
        "id": "workflow-architecture",
        "title": "Diseñar la arquitectura del flujo",
        "summary": "Separar la entrada de texto, el ajuste supervisado, el empaquetado y la validación en ejecución. El extractor recibe texto, no fotos ni PDF.",
        "checks": [
          "Entrenamiento: JSONL etiquetado → instrucciones → LoRA → GGUF.",
          "Ejecución: texto → modo JSON de Ollama → análisis → Pydantic o error explícito."
        ]
      },
      {
        "id": "output-contract",
        "title": "Refinar el contrato de salida",
        "summary": "Definir número, fecha, proveedor, GSTIN opcional e importe antes de redactar instrucciones.",
        "checks": [
          "La fecha es texto y el total es un flotante. En producción, exigir fechas ISO, decimales, campos permitidos y reglas para nulos.",
          "Un importe válido según el esquema puede ser incorrecto. Compararlo con la factura y no adivinar los valores que faltan."
        ]
      },
      {
        "id": "data-curation",
        "title": "Preparar y versionar los datos",
        "summary": "El repositorio incluye un ejemplo JSONL con instrucciones, entrada y salida. Muestra el formato, no la generalización.",
        "checks": [
          "Recopilar facturas autorizadas, suprimir identificadores privados y versionar las reglas de anotación.",
          "Cubrir formatos, idiomas, monedas, texto ruidoso y campos ausentes. Revisar casos ambiguos y deduplicar."
        ]
      },
      {
        "id": "split-and-baseline",
        "title": "Separar conjuntos y fijar una referencia",
        "summary": "La configuración usa solo un conjunto de entrenamiento. Una comparación exige una prueba reservada y el modelo sin ajustar.",
        "checks": [
          "Agrupar por proveedor o plantilla para impedir fugas. Fijar las pruebas antes de ajustar.",
          "Comparar reglas y modelo base con los mismos textos, esquema y métricas."
        ]
      },
      {
        "id": "model-configuration",
        "title": "Configurar el modelo base",
        "summary": "El script carga unsloth/Llama-3.2-3B-Instruct en 4 bits, con contexto de 2.048 tokens, y añade LoRA. No es preentrenamiento.",
        "checks": [
          "Rango 16, alfa 16, sin dropout ni sesgo entrenable. El ajuste se aplica a proyecciones de atención y MLP.",
          "Registrar revisión, licencia, dependencias, acelerador y presupuesto de memoria."
        ]
      },
      {
        "id": "prompt-and-tokenization",
        "title": "Revisar instrucciones y tokenización",
        "summary": "El formateador une instrucciones, entrada y JSON esperado. Examinar el resultado antes de entrenar.",
        "checks": [
          "Probar truncamiento, fin de secuencia y conservación del JSON en facturas largas.",
          "Alinear instrucciones de entrenamiento e inferencia. Comparar pérdida solo sobre la respuesta: el código no configura dicha máscara."
        ]
      },
      {
        "id": "training-and-reproducibility",
        "title": "Entrenar de forma reproducible",
        "summary": "La configuración incluye 60 pasos, tasa 2e-4, lotes de 2 por dispositivo, 4 pasos de acumulación y FP16.",
        "checks": [
          "Registrar semillas, suma de comprobación, paquetes, métricas y puntos de control.",
          "Usar validación para elegir punto de control y detectar sobreajuste. El script no demuestra que el entrenamiento terminara."
        ]
      },
      {
        "id": "evaluation",
        "title": "Evaluar en facturas inéditas",
        "summary": "Medir la fidelidad a la factura, no solo la validez del JSON o la pérdida. No hay resultados de una prueba reservada en el repositorio.",
        "checks": [
          "Medir coincidencia por campo y factura completa, validez, campos inventados y rechazos.",
          "Desglosar por proveedor, idioma y formato. Probar entradas largas, malformadas, campos ausentes e instrucciones incrustadas."
        ]
      },
      {
        "id": "export-and-parity",
        "title": "Exportar GGUF y comprobar equivalencia",
        "summary": "El script solicita un GGUF Q4_K_M. El Modelfile apunta a un archivo local y fija 2.048 tokens de contexto y temperatura cero.",
        "checks": [
          "Confirmar la ruta real, generar su suma de comprobación y verificar la licencia antes de distribuir.",
          "Ejecutar la prueba antes y después de cuantizar. Comparar precisión, errores de formato, latencia y memoria."
        ]
      },
      {
        "id": "runtime",
        "title": "Ejecutar y validar localmente",
        "summary": "Ollama genera JSON; el código lo analiza y aplica InvoiceSchema. Un resultado inválido no se registra como extracción correcta.",
        "checks": [
          "Limitar entradas y tiempos de espera. No exponer el texto de las facturas ni respuestas brutas en los registros.",
          "Añadir y probar OCR por separado si se necesitan fotos o PDF escaneados."
        ]
      },
      {
        "id": "release-and-monitoring",
        "title": "Publicar gradualmente y supervisar",
        "summary": "El repositorio es un prototipo local. La puesta en producción requiere pruebas operativas y de calidad adicionales.",
        "checks": [
          "Versionar modelo, esquema, instrucciones y datos. Preparar despliegue gradual, revisión humana y reversión.",
          "Controlar rechazos, aprobaciones incorrectas, deriva, latencia y memoria. Revertir si fallan los criterios de calidad o privacidad."
        ]
      }
    ],
    "comparisonTitle": "¿Qué enfoque de extracción conviene?",
    "comparisonColumns": [
      "Enfoque",
      "Ventaja",
      "Limitación"
    ],
    "comparisonRows": [
      [
        "Reglas y plantillas",
        "Predecible y fácil de revisar",
        "Frágil ante cambios de formato"
      ],
      [
        "Modelo base",
        "Referencia rápida",
        "Campos inconsistentes o inventados"
      ],
      [
        "Modelo ajustado con LoRA",
        "Adapta el comportamiento con pocos parámetros",
        "Requiere datos etiquetados y evaluación independiente"
      ]
    ],
    "faqTitle": "Preguntas frecuentes",
    "faq": [
      {
        "question": "¿Se entrenó el modelo desde cero?",
        "answer": "El flujo se construyó desde cero, pero LoRA adapta pesos de Llama 3.2 ya preentrenados."
      },
      {
        "question": "¿Un JSON válido demuestra exactitud?",
        "answer": "No. El esquema verifica tipos; solo una comparación con la factura verifica los valores."
      },
      {
        "question": "¿El prototipo admite fotos de facturas?",
        "answer": "El código de inferencia solo recibe texto. Para imágenes o PDF escaneados se necesita OCR o extracción de documentos primero."
      },
      {
        "question": "¿Qué se verificó?",
        "answer": "Se revisaron un ejemplo de datos y los archivos de configuración, entrenamiento e inferencia de la revisión citada. No se observaron comprobaciones alojadas ni se verificaron ejecución, métricas o despliegue."
      }
    ],
    "glossaryTitle": "Glosario",
    "glossary": [
      {
        "term": "LoRA",
        "definition": "Ajuste que entrena matrices pequeñas en lugar de actualizar todos los pesos base."
      },
      {
        "term": "Ajuste tipo QLoRA",
        "definition": "LoRA sobre una base cuantizada para reducir memoria. Este código carga la base en 4 bits."
      },
      {
        "term": "GGUF",
        "definition": "Formato que empaqueta los pesos y metadatos para inferencia local."
      },
      {
        "term": "Conjunto de prueba reservado",
        "definition": "Ejemplos guardados para la evaluación final y excluidos del entrenamiento y la selección de umbrales."
      }
    ],
    "evidenceTitle": "Fuentes y pruebas",
    "evidence": [
      {
        "label": "Código fuente: revisión examinada",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/tree/e21d189b271f5aa9fd30510438d2c06485b3f2fd"
      },
      {
        "label": "Entrenamiento LoRA y exportación GGUF",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/train.py"
      },
      {
        "label": "Ejemplo de entrenamiento JSONL",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/data/train_invoices.jsonl"
      },
      {
        "label": "Contrato Pydantic",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/schema.py"
      },
      {
        "label": "Inferencia Ollama",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/inference.py"
      },
      {
        "label": "Modelfile de Ollama",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/Modelfile"
      }
    ],
    "productionTitle": "¿Qué debe pasar antes de producción?",
    "production": [
      "Datos: autorizar el uso, suprimir datos privados, congelar la prueba y revisar las etiquetas.",
      "Calidad: acordar errores permitidos, validación y casos que requieren revisión humana.",
      "Ejecución: comprobar paridad después de cuantizar, recursos y manejo de fallos.",
      "Operación: asignar responsable, monitorizar sin almacenar facturas brutas y probar la reversión."
    ]
  }
};
