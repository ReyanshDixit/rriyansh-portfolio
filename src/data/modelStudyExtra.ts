import type { ModelStudyCopy } from './modelStudy';

export const modelExtraLocales = ['de', 'pt', 'ja', 'ar', 'zh-Hans', 'hi'] as const;
export type ModelExtraLocale = typeof modelExtraLocales[number];
export const modelExtraLocaleLabels: Record<ModelExtraLocale, string> = { de: 'Deutsch', pt: 'Português', ja: '日本語', ar: 'العربية', 'zh-Hans': '简体中文', hi: 'हिन्दी' };
export const modelStudyExtra: Record<ModelExtraLocale, ModelStudyCopy> = {
  "de": {
    "title": "Ein KI-Modell für Rechnungen feinjustieren",
    "description": "Reyansh Dixits Fallstudie zeigt, wie Rechnungsdaten mit LoRA, GGUF und JSON-Validierung verarbeitet werden, und welche Prüfungen vor der Freigabe nötig sind.",
    "lead": "Ich habe einen Prototyp entwickelt, der Llama 3.2 3B Instruct für die Umwandlung von Rechnungstext in strukturiertes JSON anpasst. Der Code verwendet LoRA, sieht einen quantisierten GGUF-Export vor und prüft Ollama-Antworten mit Pydantic. Die Fallstudie trennt die vorhandene Implementierung von den Anforderungen an einen produktiven Betrieb.",
    "status": "Quellcode geprüft. Abgeschlossene Trainingsläufe, exportierte Gewichte, Extraktionsqualität und ein Produktiveinsatz wurden nicht verifiziert.",
    "byline": "Reyansh Dixit",
    "tocLabel": "Auf dieser Seite",
    "languageLabel": "Sprache",
    "stepsTitle": "Wie funktioniert das Fine-Tuning?",
    "steps": [
      {
        "id": "workflow-architecture",
        "title": "Die Architektur entwerfen",
        "summary": "Texteingabe, überwachtes Fine-Tuning, Modellpaket und Validierung sind voneinander getrennt. Der Extraktor verarbeitet Text, keine Bilder oder PDFs.",
        "checks": [
          "Training: annotiertes JSONL → Prompt → LoRA → GGUF.",
          "Laufzeit: Text → Ollama im JSON-Modus → JSON-Parser → Pydantic-Prüfung oder Fehler."
        ]
      },
      {
        "id": "output-contract",
        "title": "Das Ausgabeformat präzisieren",
        "summary": "Das Schema verlangt Rechnungsnummer, Datum, Lieferant und Gesamtbetrag; die GSTIN ist optional.",
        "checks": [
          "Der Prototyp nutzt String und Float. In Produktion ISO-Datum, Dezimalbetrag, erlaubte Felder und Nullwerte explizit behandeln.",
          "Ein formal gültiger Wert kann falsch sein. Den Betrag am Beleg prüfen und fehlende Daten nicht erfinden."
        ]
      },
      {
        "id": "data-curation",
        "title": "Trainingsdaten aufbereiten",
        "summary": "Die einzelne JSONL-Zeile mit Anweisung, Eingabe und erwarteter Ausgabe zeigt das Format, nicht die Verallgemeinerung.",
        "checks": [
          "Nur freigegebene Rechnungen verwenden, private Kennungen entfernen sowie Daten und Annotationsregeln versionieren.",
          "Layouts, Sprachen, Währungen, schlechte Texterkennung und fehlende Felder abdecken; Mehrdeutigkeiten und Dubletten prüfen."
        ]
      },
      {
        "id": "split-and-baseline",
        "title": "Datensätze trennen und eine Referenz erstellen",
        "summary": "Das Skript lädt nur Trainingsdaten. Eine belastbare Auswertung benötigt ein ungesehenes Testset und ein Basismodell ohne Anpassung.",
        "checks": [
          "Nach Lieferant oder Vorlage gruppieren und Testfälle vor dem Fine-Tuning einfrieren.",
          "Regeln, Basismodell und Adapter mit derselben Eingabe, demselben Schema und denselben Metriken vergleichen."
        ]
      },
      {
        "id": "model-configuration",
        "title": "Das Basismodell konfigurieren",
        "summary": "Das Skript lädt unsloth/Llama-3.2-3B-Instruct mit 4 Bit und 2.048 Token Kontext. Es passt vortrainierte Gewichte an, statt neu zu prätrainieren.",
        "checks": [
          "LoRA verwendet Rang 16, Alpha 16, kein Dropout und keinen trainierbaren Bias; Ziel sind Attention- und MLP-Projektionen.",
          "Modellrevision, Lizenz, Bibliotheksversionen, Beschleuniger und Speicherbudget dokumentieren."
        ]
      },
      {
        "id": "prompt-and-tokenization",
        "title": "Prompts und Tokenisierung prüfen",
        "summary": "Jedes Beispiel enthält Anweisung, Rechnungstext und erwartetes JSON. Die Darstellung vor dem Training kontrollieren.",
        "checks": [
          "Bei langen Rechnungen Abschneiden, Sequenzende und Erhalt des vollständigen JSON prüfen.",
          "Trainings- und Laufzeitprompts abstimmen. Eine Verlustfunktion nur für Antworttoken ist nicht konfiguriert."
        ]
      },
      {
        "id": "training-and-reproducibility",
        "title": "Reproduzierbar trainieren",
        "summary": "Konfiguriert sind 60 Schritte, Lernrate 2e-4, Batchgröße 2 je Gerät, Gradientenakkumulation 4 und FP16.",
        "checks": [
          "Zufallsseeds, Prüfsummen, Code- und Paketversionen, Metriken und Checkpoints speichern.",
          "Validierungsdaten für Checkpoint-Auswahl und Überanpassung nutzen. Ein Aufruf im Quellcode belegt keinen erfolgreichen Lauf."
        ]
      },
      {
        "id": "evaluation",
        "title": "Unbekannte Rechnungen evaluieren",
        "summary": "Ein gültiges JSON oder ein sinkender Trainingsverlust reicht nicht. Das Repository veröffentlicht keine Resultate auf einem gehaltenen Testset.",
        "checks": [
          "Exakte Treffer je Feld, vollständige Treffer, Schemafehler, erfundene Werte und Ablehnungen messen.",
          "Nach Lieferant, Sprache und Layout auswerten; lange oder unvollständige Eingaben, konkurrierende Summen und eingebettete Anweisungen testen."
        ]
      },
      {
        "id": "export-and-parity",
        "title": "GGUF exportieren und vergleichen",
        "summary": "Das Skript fordert einen Q4_K_M-Export an; das Modelfile setzt einen lokalen Pfad, 2.048 Kontexttoken und Temperatur 0.",
        "checks": [
          "Tatsächlichen Artefaktpfad, Prüfsumme und Lizenz prüfen.",
          "Vor und nach Quantisierung das gleiche Testset ausführen und Genauigkeit, Fehler, Latenz und Speicher vergleichen."
        ]
      },
      {
        "id": "runtime",
        "title": "Lokal ausführen und validieren",
        "summary": "Ollama erzeugt den JSON-Entwurf. Der Code parst ihn und validiert InvoiceSchema; Fehler sind keine erfolgreichen Extraktionen.",
        "checks": [
          "Eingabegrenzen, Zeitüberschreitungen und sichere Fehlermeldungen ergänzen. Keine Rechnungen oder Rohausgaben in Produktionsprotokolle schreiben.",
          "OCR für Fotos und Scans als eigene Komponente testen. Die aktuelle Inferenz enthält keine OCR."
        ]
      },
      {
        "id": "release-and-monitoring",
        "title": "Schrittweise freigeben und überwachen",
        "summary": "Der geprüfte Stand ist ein lokaler Prototyp, keine bestätigte Produktionsinstanz.",
        "checks": [
          "Modell, Prompt, Daten und Schema versionieren. Staging, begrenzte Freigabe, menschliche Kontrolle und Rollback vorbereiten.",
          "Validierungsfehler, falsche Freigaben, Drift, Latenz und Speicher verfolgen. Bei Verstößen gegen Qualitäts- oder Datenschutzgrenzen zurückrollen."
        ]
      }
    ],
    "comparisonTitle": "Welches Verfahren passt?",
    "comparisonColumns": [
      "Verfahren",
      "Vorteil",
      "Grenze"
    ],
    "comparisonRows": [
      [
        "Regeln und Vorlagen",
        "Vorhersagbar und prüfbar",
        "Anfällig bei neuen Formaten"
      ],
      [
        "Unangepasstes Basismodell",
        "Schnelle Referenz",
        "Kann Werte falsch oder uneinheitlich liefern"
      ],
      [
        "LoRA-Anpassung",
        "Wenige trainierbare Parameter",
        "Benötigt annotierte Daten und unabhängige Tests"
      ]
    ],
    "faqTitle": "Häufige Fragen",
    "faq": [
      {
        "question": "Wurde das Modell von Grund auf trainiert?",
        "answer": "Nein. Der Workflow wurde aufgebaut, aber LoRA verwendet vortrainierte Llama-3.2-Gewichte."
      },
      {
        "question": "Beweist gültiges JSON die Richtigkeit?",
        "answer": "Nein. Das Schema prüft Form und Typen; der Abgleich mit dem Beleg prüft den Inhalt."
      },
      {
        "question": "Kann der Prototyp Bilder verarbeiten?",
        "answer": "Nein. Bilder und gescannte PDF-Dateien benötigen zuerst OCR oder Textextraktion."
      },
      {
        "question": "Was wurde tatsächlich geprüft?",
        "answer": "Das gepinnte Beispiel, die Modelleinstellungen, die Inferenz und die Validierung. Für die Revision ist kein gehosteter Prüflauf gelistet; ein Training oder ein Produktionsbetrieb ist nicht belegt."
      }
    ],
    "glossaryTitle": "Glossar",
    "glossary": [
      {
        "term": "LoRA",
        "definition": "Trainiert kleine Matrizen statt sämtliche Gewichte des Basismodells."
      },
      {
        "term": "QLoRA-artige Anpassung",
        "definition": "LoRA auf einer quantisierten Basis. Hier lädt das Skript die Basis in 4 Bit."
      },
      {
        "term": "GGUF",
        "definition": "Dateiformat für Gewichte und Metadaten bei lokaler Inferenz."
      },
      {
        "term": "Zurückgehaltenes Testset",
        "definition": "Beispiele für die Abschlussprüfung, die nicht zum Training oder zur Modellauswahl gehören."
      }
    ],
    "evidenceTitle": "Quellen und Nachweise",
    "evidence": [
      {
        "label": "Quellcode: geprüfte Revision",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/tree/e21d189b271f5aa9fd30510438d2c06485b3f2fd"
      },
      {
        "label": "LoRA-Training und GGUF-Export",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/train.py"
      },
      {
        "label": "JSONL-Beispiel",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/data/train_invoices.jsonl"
      },
      {
        "label": "Pydantic-Schema",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/schema.py"
      },
      {
        "label": "Ollama-Inferenz",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/inference.py"
      },
      {
        "label": "Ollama Modelfile",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/Modelfile"
      }
    ],
    "productionTitle": "Was ist vor der Freigabe zu prüfen?",
    "production": [
      "Daten: Freigaben dokumentieren, private Daten entfernen, Testset einfrieren, Labels prüfen.",
      "Qualität: Grenzwerte je Feld und Regeln für Ablehnung oder menschliche Prüfung vorab definieren.",
      "Laufzeit: GGUF-Parität, Leistung, Speicherbedarf und Fehlerpfade verifizieren.",
      "Betrieb: Verantwortlichkeit, datensparsame Überwachung und einen erprobten Rollback festlegen."
    ]
  },
  "pt": {
    "title": "Ajuste fino de um modelo de faturas",
    "description": "Acompanhe o ajuste de um modelo de faturas de Reyansh Dixit: dados, LoRA, validação JSON, GGUF, avaliação e os critérios necessários antes de ir para produção.",
    "lead": "Desenvolvi um protótipo que adapta o Llama 3.2 3B Instruct para converter texto de faturas em JSON estruturado. O código usa LoRA, prevê uma exportação GGUF quantizada e valida a resposta do Ollama com Pydantic. Este estudo separa o que o protótipo implementa do que ainda precisa ser comprovado antes da produção.",
    "status": "Código revisado. Não foram verificados a conclusão do treino, os pesos exportados, a precisão da extração nem um ambiente de produção.",
    "byline": "Reyansh Dixit",
    "tocLabel": "Nesta página",
    "languageLabel": "Idioma",
    "stepsTitle": "Como funciona o ajuste fino?",
    "steps": [
      {
        "id": "workflow-architecture",
        "title": "Desenhar a arquitetura do fluxo",
        "summary": "Separar entrada de texto, ajuste supervisionado, empacotamento e validação. A inferência implementada recebe texto, não imagens nem PDF.",
        "checks": [
          "Treino: JSONL rotulado → instrução → LoRA → GGUF.",
          "Execução: texto → modo JSON do Ollama → análise → Pydantic ou erro explícito."
        ]
      },
      {
        "id": "output-contract",
        "title": "Refinar o contrato de saída",
        "summary": "Definir número, data, fornecedor, GSTIN opcional e valor total antes das instruções.",
        "checks": [
          "O protótipo usa data em texto e total em ponto flutuante. Para produção, exigir datas ISO, valores decimais, campos permitidos e regras para nulos.",
          "Um valor pode ser válido mas incorreto. Conferir com a fatura sem inventar campos ausentes."
        ]
      },
      {
        "id": "data-curation",
        "title": "Preparar e versionar os dados",
        "summary": "O repositório contém um exemplo JSONL com instrução, entrada e saída. Ele documenta o formato, não a capacidade de generalizar.",
        "checks": [
          "Usar faturas autorizadas, retirar identificadores privados e versionar dados e critérios de anotação.",
          "Cobrir idiomas, moedas, layouts, OCR ruidoso e campos ausentes. Revisar ambiguidades e eliminar duplicatas."
        ]
      },
      {
        "id": "split-and-baseline",
        "title": "Separar os dados e fixar uma referência",
        "summary": "O script usa apenas dados de treino. Um teste independente e um modelo base sem ajuste são necessários para medir ganhos.",
        "checks": [
          "Dividir por fornecedor ou modelo de fatura e congelar o conjunto de teste antes do ajuste.",
          "Comparar regras e modelo base com os mesmos textos, schema e métricas."
        ]
      },
      {
        "id": "model-configuration",
        "title": "Configurar o modelo base",
        "summary": "O script usa unsloth/Llama-3.2-3B-Instruct em 4 bits, com contexto de 2.048 tokens. LoRA adapta pesos pré-treinados; não faz pré-treinamento.",
        "checks": [
          "Ranque 16, alfa 16, sem dropout nem viés treinável. As projeções de atenção e MLP recebem o ajuste.",
          "Registrar revisão, licença, dependências, acelerador e orçamento de memória."
        ]
      },
      {
        "id": "prompt-and-tokenization",
        "title": "Verificar prompts e tokenização",
        "summary": "O formatador junta instrução, entrada e JSON esperado. Inspecionar essa forma antes de treinar.",
        "checks": [
          "Testar o truncamento e o fim da sequência; confirmar que o JSON fica completo em faturas longas.",
          "Alinhar prompts de treino e inferência. O script não configura máscara de perda apenas na resposta."
        ]
      },
      {
        "id": "training-and-reproducibility",
        "title": "Treinar de forma reproduzível",
        "summary": "O código define 60 passos, taxa de aprendizado 2e-4, lote 2 por dispositivo, acumulação 4 e FP16.",
        "checks": [
          "Salvar sementes, checksum dos dados, versões, métricas e checkpoints.",
          "Usar validação para detectar sobreajuste e escolher o checkpoint. A chamada no script não comprova uma execução concluída."
        ]
      },
      {
        "id": "evaluation",
        "title": "Avaliar faturas inéditas",
        "summary": "JSON válido não significa extração correta. O repositório não apresenta resultados de um teste reservado.",
        "checks": [
          "Medir acerto por campo e por registro, validade do schema, valores inventados e rejeições.",
          "Separar por fornecedor, língua e layout. Testar entradas longas, campos ausentes, totais conflitantes e instruções embutidas."
        ]
      },
      {
        "id": "export-and-parity",
        "title": "Exportar GGUF e validar paridade",
        "summary": "O treino solicita exportação Q4_K_M. O Modelfile aponta para GGUF local, contexto de 2.048 tokens e temperatura zero.",
        "checks": [
          "Verificar o caminho real, gerar checksum do arquivo e conferir a licença antes de distribuir.",
          "Repetir o mesmo teste antes e depois da quantização e comparar precisão, formato, latência e memória."
        ]
      },
      {
        "id": "runtime",
        "title": "Executar e validar localmente",
        "summary": "Ollama devolve JSON, que o código analisa e valida com InvoiceSchema. Respostas inválidas retornam erro.",
        "checks": [
          "Definir limites, timeouts e tratamento seguro de falhas. Não registrar o texto da fatura nem respostas brutas.",
          "Para imagens ou PDFs escaneados, implementar OCR como etapa separada e testá-la."
        ]
      },
      {
        "id": "release-and-monitoring",
        "title": "Liberar aos poucos e monitorar",
        "summary": "O que existe é um protótipo local. A liberação para produção pede evidências de qualidade e operação.",
        "checks": [
          "Versionar modelo, instruções, schema e dados. Preparar ambiente de teste, liberação gradual, revisão humana e reversão.",
          "Monitorar rejeições, aprovações erradas, mudança de perfil dos dados, latência e memória. Reverter quando critérios forem violados."
        ]
      }
    ],
    "comparisonTitle": "Qual abordagem de extração escolher?",
    "comparisonColumns": [
      "Abordagem",
      "Vantagem",
      "Limitação"
    ],
    "comparisonRows": [
      [
        "Regras e modelos fixos",
        "Previsíveis e fáceis de auditar",
        "Frágeis diante de novos formatos"
      ],
      [
        "Modelo base",
        "Referência rápida",
        "Pode errar ou inventar campos"
      ],
      [
        "Modelo ajustado com LoRA",
        "Menos parâmetros treináveis",
        "Exige rótulos e avaliação independente"
      ]
    ],
    "faqTitle": "Perguntas frequentes",
    "faq": [
      {
        "question": "O modelo foi treinado do zero?",
        "answer": "Não. O fluxo foi construído do zero, mas LoRA parte dos pesos pré-treinados do Llama 3.2."
      },
      {
        "question": "JSON válido garante precisão?",
        "answer": "Não. Validação de tipos não substitui conferir os valores com a fatura."
      },
      {
        "question": "O protótipo lê fotos?",
        "answer": "Não diretamente. A inferência recebe texto; fotos e PDFs escaneados exigem OCR primeiro."
      },
      {
        "question": "O que foi verificado?",
        "answer": "Foram revisados a amostra, o treino, a validação, a inferência e o empacotamento do código na revisão citada. Não constam verificações hospedadas nem evidência de treino, precisão ou produção."
      }
    ],
    "glossaryTitle": "Glossário",
    "glossary": [
      {
        "term": "LoRA",
        "definition": "Treino de matrizes pequenas sem alterar todos os pesos do modelo base."
      },
      {
        "term": "Ajuste no estilo QLoRA",
        "definition": "Aplicação de LoRA sobre uma base quantizada para economizar memória; aqui a base carrega em 4 bits."
      },
      {
        "term": "GGUF",
        "definition": "Formato de pesos e metadados para execução local do modelo."
      },
      {
        "term": "Conjunto de teste reservado",
        "definition": "Exemplos excluídos de treino e ajuste para avaliar o resultado final."
      }
    ],
    "evidenceTitle": "Fontes e evidências",
    "evidence": [
      {
        "label": "Código-fonte: revisão analisada",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/tree/e21d189b271f5aa9fd30510438d2c06485b3f2fd"
      },
      {
        "label": "Treino LoRA e exportação GGUF",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/train.py"
      },
      {
        "label": "Exemplo JSONL",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/data/train_invoices.jsonl"
      },
      {
        "label": "Contrato Pydantic",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/schema.py"
      },
      {
        "label": "Inferência Ollama",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/inference.py"
      },
      {
        "label": "Modelfile Ollama",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/Modelfile"
      }
    ],
    "productionTitle": "O que precisa passar antes da produção?",
    "production": [
      "Dados: confirmar autorização, anonimizar, congelar a amostra de teste e revisar rótulos.",
      "Qualidade: acordar limites por campo e regras de rejeição e revisão.",
      "Execução: testar paridade do GGUF, recursos e cenários de falha.",
      "Operação: indicar responsável, monitorar sem expor faturas e ensaiar a reversão."
    ]
  },
  "ja": {
    "title": "請求書抽出モデルのファインチューニング",
    "description": "Reyansh Dixit の請求書抽出モデルの事例。データ準備、LoRA、JSON 検証、GGUF 出力、評価、本番公開の判断基準までを解説します。",
    "lead": "請求書のテキストから構造化 JSON を生成するために、Llama 3.2 3B Instruct を適応させるプロトタイプを作りました。ソースは LoRA、量子化 GGUF へのエクスポート、Pydantic による Ollama 応答の検証を実装しています。この事例では実装済みの部分と、本番公開前に必要な検証を分けて説明します。",
    "status": "ソースコードを確認しました。学習の完了、出力済みの重み、抽出精度、本番運用は未確認です。",
    "byline": "Reyansh Dixit",
    "tocLabel": "このページの目次",
    "languageLabel": "言語",
    "stepsTitle": "ファインチューニングの流れは？",
    "steps": [
      {
        "id": "workflow-architecture",
        "title": "ワークフローの構成を設計する",
        "summary": "テキスト入力、教師あり学習、モデルのパッケージ化、推論時の検証を分離します。現行の抽出処理は画像や PDF ではなくテキストを受け取ります。",
        "checks": [
          "学習：ラベル付き JSONL → プロンプト → LoRA → GGUF。",
          "推論：請求書テキスト → Ollama の JSON モード → 解析 → Pydantic 検証、またはエラー。"
        ]
      },
      {
        "id": "output-contract",
        "title": "出力仕様を詰める",
        "summary": "請求書番号、日付、取引先名、任意の GSTIN、総額を先に定義します。",
        "checks": [
          "現行コードの日付は文字列、総額は浮動小数点。本番では ISO 日付、十進数、許容フィールド、null の扱いを明文化します。",
          "型が正しくても値は間違うことがあります。請求書の原文と照合し、欠落項目は推測しません。"
        ]
      },
      {
        "id": "data-curation",
        "title": "データを収集し版管理する",
        "summary": "リポジトリには指示、入力、出力を含む JSONL の例が 1 件あります。形式の説明用で、汎化の証拠ではありません。",
        "checks": [
          "利用許諾のある請求書だけを使い、個人・機密情報を伏せ、ラベル規則とデータのバージョンを記録します。",
          "レイアウト、言語、通貨、欠落項目、読み取りノイズを含め、曖昧な例をレビューし重複を除きます。"
        ]
      },
      {
        "id": "split-and-baseline",
        "title": "データ分割と比較基準を決める",
        "summary": "現行スクリプトは学習用の分割だけを読み込みます。評価には独立したテストセットと未調整モデルが必要です。",
        "checks": [
          "取引先や帳票テンプレート単位で分割し、調整前にテスト ID を固定して漏洩を防ぎます。",
          "ルール抽出器とベースモデルを、同じテキスト・出力仕様・指標で比較します。"
        ]
      },
      {
        "id": "model-configuration",
        "title": "ベースモデルを構成する",
        "summary": "unsloth/Llama-3.2-3B-Instruct を 4 ビット、コンテキスト長 2,048 トークンで読み込みます。事前学習済みモデルの適応であり、新規事前学習ではありません。",
        "checks": [
          "LoRA のランク 16、アルファ 16、ドロップアウト 0、学習可能バイアスなし。Attention と MLP の射影層を対象にします。",
          "モデルのリビジョン、ライセンス、依存パッケージ、実行環境、メモリ上限を記録します。"
        ]
      },
      {
        "id": "prompt-and-tokenization",
        "title": "プロンプトとトークン化を確認する",
        "summary": "指示、入力テキスト、正解 JSON を見出しで連結します。学習前に展開後の例を確認します。",
        "checks": [
          "長い請求書で切り詰めや終端トークンを確認し、正解 JSON が欠落しないかを調べます。",
          "学習と推論のプロンプトを整合させます。応答部分だけに損失を適用するマスクは現行コードにありません。"
        ]
      },
      {
        "id": "training-and-reproducibility",
        "title": "再現可能な学習を行う",
        "summary": "設定は 60 ステップ、学習率 2e-4、デバイスごとにバッチ 2、勾配累積 4、FP16 です。",
        "checks": [
          "乱数シード、データのチェックサム、パッケージのバージョン、指標、チェックポイントを保存します。",
          "検証データで過学習を検出しチェックポイントを選びます。コードに学習処理があるだけでは完了の証明になりません。"
        ]
      },
      {
        "id": "evaluation",
        "title": "未見の請求書で評価する",
        "summary": "妥当な JSON や学習損失の低下だけでは精度を示せません。現行リポジトリに独立テストの結果はありません。",
        "checks": [
          "項目ごとの完全一致、全項目一致、スキーマ適合、存在しない値の生成、拒否率を測定します。",
          "取引先・帳票・言語ごとに分析し、欠落、長文、複数の合計値、文書内の指示もテストします。"
        ]
      },
      {
        "id": "export-and-parity",
        "title": "GGUF を出力して同等性を検証する",
        "summary": "エクスポート設定は Q4_K_M です。Modelfile はローカルの GGUF、コンテキスト長 2,048、温度 0 を指定します。",
        "checks": [
          "実際の出力パスとチェックサムを確認し、配布前にライセンスを確認します。",
          "量子化の前後で同じ評価を実施し、抽出精度、形式エラー、応答時間、メモリ使用量を比較します。"
        ]
      },
      {
        "id": "runtime",
        "title": "ローカルで推論し検証する",
        "summary": "Ollama が JSON を生成し、コードが解析して InvoiceSchema で検証します。検証に失敗した結果は成功扱いしません。",
        "checks": [
          "入力制限、タイムアウト、安全なエラー処理を追加し、請求書や生の応答を本番ログに残しません。",
          "写真やスキャンには、現在の推論処理とは別に OCR を追加してテストします。"
        ]
      },
      {
        "id": "release-and-monitoring",
        "title": "段階的に公開し監視する",
        "summary": "公開済みコードはローカルのプロトタイプです。本番には別途運用と品質の証拠が必要です。",
        "checks": [
          "モデル、スキーマ、プロンプト、データの版を記録し、段階公開、人手レビュー、切り戻しを準備します。",
          "検証エラー、誤承認、データの変化、遅延、メモリを追跡し、品質やプライバシーの基準を外れたら切り戻します。"
        ]
      }
    ],
    "comparisonTitle": "どの抽出方法を選ぶべきか？",
    "comparisonColumns": [
      "方式",
      "利点",
      "制約"
    ],
    "comparisonRows": [
      [
        "ルール・帳票テンプレート",
        "結果を予測しやすい",
        "書式変更に弱い"
      ],
      [
        "未調整のモデル",
        "比較基準を作りやすい",
        "値の推測や項目のばらつきが起こる"
      ],
      [
        "LoRA 調整モデル",
        "少数のパラメータで適応可能",
        "ラベル付きデータと独立評価が必要"
      ]
    ],
    "faqTitle": "よくある質問",
    "faq": [
      {
        "question": "ゼロから学習したモデルですか？",
        "answer": "ワークフローは新規に構築しましたが、重みは事前学習済みの Llama 3.2 を使っています。"
      },
      {
        "question": "JSON が正しければ抽出値も正しいですか？",
        "answer": "いいえ。型や形式が正しくても、原文と一致するかは別の検証が必要です。"
      },
      {
        "question": "請求書の画像は読めますか？",
        "answer": "現行の推論はテキストを受け取ります。スキャンや写真には前段の OCR が必要です。"
      },
      {
        "question": "どの部分を確認しましたか？",
        "answer": "参照リビジョンのデータ例、学習設定、推論、検証、パッケージ設定を確認しました。ホスト上の検証実行は掲載されておらず、学習完了や本番公開は未確認です。"
      }
    ],
    "glossaryTitle": "用語集",
    "glossary": [
      {
        "term": "LoRA",
        "definition": "ベースの全重みではなく、小さな低ランク行列を学習してモデルを調整する方法。"
      },
      {
        "term": "QLoRA 型の調整",
        "definition": "量子化したベースに LoRA を適用する方法。このコードでは 4 ビットで読み込みます。"
      },
      {
        "term": "GGUF",
        "definition": "ローカル推論用に重みとメタデータを格納する形式。"
      },
      {
        "term": "独立テストセット",
        "definition": "学習や調整に使わず、最後の性能評価に残しておくデータ。"
      }
    ],
    "evidenceTitle": "出典と証拠",
    "evidence": [
      {
        "label": "ソースコード：確認済みリビジョン",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/tree/e21d189b271f5aa9fd30510438d2c06485b3f2fd"
      },
      {
        "label": "LoRA 学習と GGUF 出力",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/train.py"
      },
      {
        "label": "JSONL の学習例",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/data/train_invoices.jsonl"
      },
      {
        "label": "Pydantic 出力スキーマ",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/schema.py"
      },
      {
        "label": "Ollama 推論",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/inference.py"
      },
      {
        "label": "Ollama Modelfile",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/Modelfile"
      }
    ],
    "productionTitle": "本番前に何を確認すべきか？",
    "production": [
      "データ：許諾確認、機密情報の除去、テスト固定、ラベルのレビュー。",
      "品質：項目ごとの誤り上限と、人手確認に回す条件の合意。",
      "実行：量子化前後の同等性、処理時間、メモリ、エラー処理の検証。",
      "運用：担当者を決め、機密データを残さず監視し、切り戻しを試す。"
    ]
  },
  "ar": {
    "title": "الضبط الدقيق لنموذج استخراج الفواتير",
    "description": "توضح دراسة حالة Reyansh Dixit إعداد بيانات الفواتير، والتكييف باستخدام LoRA، والتحقق من JSON، وتصدير GGUF، والتقييم ومعايير النشر في بيئة الإنتاج.",
    "lead": "بنيت نموذجًا أوليًا يكيّف Llama 3.2 3B Instruct لتحويل نص الفواتير إلى JSON منظم. يستخدم الكود LoRA، ويحدد تصديرًا كميًا بصيغة GGUF، ويتحقق من مخرجات Ollama باستخدام Pydantic. تفرق الدراسة بين ما نُفذ في النموذج الأولي وما يجب إثباته قبل النشر.",
    "status": "تمت مراجعة المصدر. لم يثبت اكتمال التدريب أو توفر الأوزان المصدرة أو دقة الاستخراج أو النشر في الإنتاج.",
    "byline": "Reyansh Dixit",
    "tocLabel": "في هذه الصفحة",
    "languageLabel": "اللغة",
    "stepsTitle": "كيف يعمل الضبط الدقيق؟",
    "steps": [
      {
        "id": "workflow-architecture",
        "title": "تصميم بنية سير العمل",
        "summary": "نفصل إدخال النص، والضبط بالإشراف، وتغليف النموذج، والتحقق أثناء التشغيل. مدخل أداة الاستخراج نص، لا صور أو ملفات PDF.",
        "checks": [
          "التدريب: أمثلة JSONL معنونة ← تعليمات ← LoRA ← GGUF.",
          "التشغيل: نص الفاتورة ← وضع JSON في Ollama ← تحليل ← تحقق Pydantic أو خطأ واضح."
        ]
      },
      {
        "id": "output-contract",
        "title": "تحسين عقد الإخراج",
        "summary": "نحدد رقم الفاتورة والتاريخ واسم المورد ورقم GSTIN الاختياري والإجمالي قبل صياغة التعليمات.",
        "checks": [
          "التاريخ حاليًا سلسلة والإجمالي عدد عشري عائم. في الإنتاج، نحدد تاريخ ISO، ومبالغ عشرية دقيقة، والحقول المسموحة وقواعد القيم الفارغة.",
          "القيمة الموافقة للمخطط قد تكون خاطئة. نطابقها مع الفاتورة ولا نخمن الحقول الناقصة."
        ]
      },
      {
        "id": "data-curation",
        "title": "إعداد بيانات التدريب وتسجيل إصداراتها",
        "summary": "المستودع يتضمن مثال JSONL واحدًا للتعليمات والمدخل والمخرج المتوقع. هذا يوضح الصيغة، ولا يثبت التعميم.",
        "checks": [
          "نستخدم فواتير مصرحًا باستخدامها، ونخفي المعرفات الخاصة، ونوثق البيانات وقواعد الوسم.",
          "نغطي تنوع التنسيقات واللغات والعملات والنص المشوش والحقول الناقصة، ونراجع الالتباس ونزيل التكرار."
        ]
      },
      {
        "id": "split-and-baseline",
        "title": "فصل البيانات وإنشاء خط أساس",
        "summary": "السكربت يحمّل قسم التدريب وحده. المقارنة تحتاج مجموعة اختبار مستقلة ونموذجًا أساسيًا غير مضبوط.",
        "checks": [
          "نفصل الأمثلة حسب المورد أو قالب الفاتورة لتجنب التسرب، ونثبت مجموعة الاختبار قبل الضبط.",
          "نقارن القواعد والنموذج الأساسي باستخدام النص ذاته ومخطط الإخراج ومقاييس التقييم نفسها."
        ]
      },
      {
        "id": "model-configuration",
        "title": "ضبط إعدادات النموذج الأساسي",
        "summary": "يحمّل السكربت unsloth/Llama-3.2-3B-Instruct بأوزان 4 بت وسياق 2,048 رمزًا. هذه مواءمة لنموذج مدرب مسبقًا، لا تدريب مسبق من الصفر.",
        "checks": [
          "رتبة LoRA هي 16، ومعامل ألفا 16، ولا يوجد إسقاط عشوائي أو انحياز قابل للتدريب. تُستهدف إسقاطات الانتباه وطبقات MLP.",
          "نوثق نسخة النموذج وترخيصه وإصدارات المكتبات والمسرّع وميزانية الذاكرة."
        ]
      },
      {
        "id": "prompt-and-tokenization",
        "title": "فحص التعليمات وتجزئة النص",
        "summary": "يجمع المنسق التعليمات والمدخل وJSON المتوقع. يفحص المطور الأمثلة المنسقة قبل التدريب.",
        "checks": [
          "نختبر حدود السياق والاقتطاع وعلامة نهاية التسلسل، ونتأكد من بقاء JSON المتوقع كاملًا في الفواتير الطويلة.",
          "نوحّد أسلوب تعليمات التدريب والتشغيل. المصدر لا يفعّل حجب الخسارة عن رموز المدخل."
        ]
      },
      {
        "id": "training-and-reproducibility",
        "title": "تدريب قابل لإعادة الإنتاج",
        "summary": "الإعدادات هي 60 خطوة، ومعدل تعلم 2e-4، وحجم دفعة 2 لكل جهاز، وتراكم تدرجات 4، ودقة FP16.",
        "checks": [
          "نسجل البذور والتحقق التجميعي للبيانات وإصدارات الحزم والمقاييس ونقاط الحفظ.",
          "نستخدم مجموعة تحقق للكشف عن فرط التعلّم واختيار نقطة الحفظ. استدعاء أمر التدريب لا يثبت اكتماله."
        ]
      },
      {
        "id": "evaluation",
        "title": "التقييم بفواتير غير مرئية سابقًا",
        "summary": "مجرد صدور JSON صالح أو تراجع خسارة التدريب لا يثبت جودة الاستخراج. لا ينشر المستودع نتيجة اختبار مستقل.",
        "checks": [
          "نقيس التطابق لكل حقل وللسجل الكامل، وصلاحية المخطط والحقول المخترعة ومعدل الرفض.",
          "نحلل النتائج حسب المورد والتنسيق واللغة، ونختبر النص الطويل والحقول الناقصة والإجماليات المتضاربة والتعليمات المضمّنة."
        ]
      },
      {
        "id": "export-and-parity",
        "title": "تصدير GGUF وفحص أثر التكميم",
        "summary": "يطلب السكربت تصدير Q4_K_M؛ ويشير Modelfile إلى GGUF محلي بسياق 2,048 رمزًا ودرجة حرارة صفر.",
        "checks": [
          "نتحقق من المسار الفعلي للملف وقيمته التجميعية، ونراجع الترخيص قبل التوزيع.",
          "نشغل مجموعة الاختبار ذاتها قبل التكميم وبعده، ونقارن الدقة وأخطاء الصيغة وزمن الاستجابة والذاكرة."
        ]
      },
      {
        "id": "runtime",
        "title": "التشغيل المحلي والتحقق",
        "summary": "يعيد Ollama نص JSON، ثم يحلله الكود ويفحصه بمخطط InvoiceSchema. لا تُعد الاستجابة غير الصالحة استخراجًا ناجحًا.",
        "checks": [
          "نضيف حدودًا للمدخلات والمهل ومعالجة آمنة للأخطاء؛ لا نسجل نص الفاتورة أو المخرج الخام في الإنتاج.",
          "إذا لزم دعم الصور أو الملفات الممسوحة، نضيف OCR كمرحلة منفصلة ونختبرها، فهي غير موجودة في مسار الاستدلال الحالي."
        ]
      },
      {
        "id": "release-and-monitoring",
        "title": "النشر التدريجي والمراقبة",
        "summary": "الكود الحالي نموذج أولي محلي. يلزم إثبات الجودة والتشغيل قبل نشره في الإنتاج.",
        "checks": [
          "نسجل إصدارات النموذج والتعليمات والبيانات والمخطط، ونجهز نشرًا محدودًا ومراجعة بشرية وخطة تراجع.",
          "نراقب حالات الرفض والقبول الخطأ وتغير البيانات وزمن الاستجابة والذاكرة، ونتراجع عند إخفاق شروط الجودة أو الخصوصية."
        ]
      }
    ],
    "comparisonTitle": "أي طريقة استخراج تناسب المهمة؟",
    "comparisonColumns": [
      "الطريقة",
      "الميزة",
      "القيد"
    ],
    "comparisonRows": [
      [
        "القواعد والقوالب",
        "نتائج قابلة للتوقع والمراجعة",
        "حساسة لتغير التنسيق"
      ],
      [
        "النموذج الأساسي",
        "خط أساس سريع",
        "قد يختلق حقولًا أو يتباين إخراجه"
      ],
      [
        "النموذج المضبوط بـ LoRA",
        "تدريب عدد قليل من المعاملات",
        "يتطلب بيانات معنونة وتقييمًا مستقلًا"
      ]
    ],
    "faqTitle": "الأسئلة الشائعة",
    "faq": [
      {
        "question": "هل دُرب النموذج من الصفر؟",
        "answer": "بُني سير العمل من الصفر، لكن LoRA يكيّف أوزان Llama 3.2 المدربة مسبقًا."
      },
      {
        "question": "هل يثبت JSON الصالح صحة القيم؟",
        "answer": "لا. فحص الأنواع والصيغة لا يغني عن مطابقة القيم مع الفاتورة."
      },
      {
        "question": "هل يقرأ النموذج الأولي الصور؟",
        "answer": "مسار الاستدلال الحالي يستقبل نصًا. تحتاج الصور والمسوح الضوئية إلى استخراج النص أولًا."
      },
      {
        "question": "ما الذي تم التحقق منه؟",
        "answer": "تمت مراجعة عينة البيانات وإعداد التدريب والاستدلال والتحقق والتغليف عند النسخة المثبتة. لا توجد فحوص مستضافة مدرجة، ولم يُثبت التدريب أو الدقة أو النشر."
      }
    ],
    "glossaryTitle": "المصطلحات",
    "glossary": [
      {
        "term": "LoRA",
        "definition": "تدريب مصفوفات صغيرة منخفضة الرتبة بدل تحديث جميع أوزان النموذج الأساسي."
      },
      {
        "term": "الضبط بأسلوب QLoRA",
        "definition": "تطبيق LoRA على نموذج أساسي مكمم لتقليل الذاكرة؛ يحمّل الكود النموذج بأوزان 4 بت."
      },
      {
        "term": "GGUF",
        "definition": "صيغة تجمع أوزان النموذج وبياناته الوصفية للتشغيل المحلي."
      },
      {
        "term": "مجموعة اختبار مستقلة",
        "definition": "أمثلة مخصصة للتقييم النهائي، لا تستخدم في التدريب أو اختيار الإعدادات أو الحدود."
      }
    ],
    "evidenceTitle": "المصادر والأدلة",
    "evidence": [
      {
        "label": "المصدر: النسخة التي تمت مراجعتها",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/tree/e21d189b271f5aa9fd30510438d2c06485b3f2fd"
      },
      {
        "label": "تدريب LoRA وتصدير GGUF",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/train.py"
      },
      {
        "label": "عينة تدريب JSONL",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/data/train_invoices.jsonl"
      },
      {
        "label": "عقد إخراج Pydantic",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/schema.py"
      },
      {
        "label": "استدلال Ollama",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/inference.py"
      },
      {
        "label": "ملف Ollama Modelfile",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/Modelfile"
      }
    ],
    "productionTitle": "ما شروط النشر في الإنتاج؟",
    "production": [
      "البيانات: توثيق الإذن وإخفاء البيانات الخاصة وتثبيت الاختبار ومراجعة الوسوم.",
      "الجودة: الاتفاق مسبقًا على حدود أخطاء الحقول وقواعد الرفض أو التحويل لمراجعة بشرية.",
      "التشغيل: فحص أثر تكميم GGUF والموارد والأعطال.",
      "العمليات: تحديد المسؤول ومراقبة الأعطال دون تسجيل الفواتير وتجربة التراجع."
    ]
  },
  "zh-Hans": {
    "title": "发票提取模型的微调",
    "description": "Reyansh Dixit 的发票模型案例：从标注数据、LoRA 和 JSON 验证，到 GGUF 导出、独立评估及生产发布检查。",
    "lead": "我构建了一个原型，使用 Llama 3.2 3B Instruct 将发票文本转换为结构化 JSON。代码采用 LoRA，配置了量化 GGUF 导出，并使用 Pydantic 验证 Ollama 的响应。本案例区分已实现的流程与上线前仍需完成的验证。",
    "status": "已审阅源代码。训练完成、导出权重、提取准确率及生产部署均未验证。",
    "byline": "Reyansh Dixit",
    "tocLabel": "本页目录",
    "languageLabel": "语言",
    "stepsTitle": "微调流程如何运作？",
    "steps": [
      {
        "id": "workflow-architecture",
        "title": "设计工作流架构",
        "summary": "将文本入口、监督微调、模型封装和运行时验证分开。当前提取器接受文本，不直接处理照片或 PDF。",
        "checks": [
          "训练：已标注 JSONL → 提示词 → LoRA → GGUF。",
          "推理：发票文本 → Ollama JSON 模式 → 解析 → Pydantic 验证或明确报错。"
        ]
      },
      {
        "id": "output-contract",
        "title": "明确输出契约",
        "summary": "先定义发票号、日期、供应商名称、可选 GSTIN 和总金额，再编写提示词。",
        "checks": [
          "当前日期为字符串，总额使用浮点数。生产环境应校验 ISO 日期、十进制金额、允许字段和空值。",
          "符合类型要求并不代表数值正确。需要比对原发票，不能猜测缺失字段。"
        ]
      },
      {
        "id": "data-curation",
        "title": "整理并版本化训练数据",
        "summary": "仓库只有一条带有指令、输入和输出的 JSONL 示例。它说明数据格式，并不能证明泛化能力。",
        "checks": [
          "仅收集已获授权的发票，脱敏标识符，记录数据和标注规则的版本。",
          "覆盖版式、语言、货币、缺失字段和噪声。复核歧义标注并去重。"
        ]
      },
      {
        "id": "split-and-baseline",
        "title": "划分数据并建立基线",
        "summary": "现有脚本只加载训练集。有效对比需要独立测试集和未经微调的基座模型。",
        "checks": [
          "按供应商或模板分组划分，微调前冻结测试样本，避免数据泄漏。",
          "对规则方法和基座模型使用相同输入、输出约束和指标。"
        ]
      },
      {
        "id": "model-configuration",
        "title": "配置基座模型",
        "summary": "脚本以 4 位方式加载 unsloth/Llama-3.2-3B-Instruct，上下文为 2,048 个词元。LoRA 是调整预训练权重，而不是从头预训练。",
        "checks": [
          "LoRA 秩 16、缩放系数 16、无 dropout、无可训练偏置，目标是注意力层和 MLP 投影。",
          "记录模型版本、许可证、依赖版本、硬件和内存预算。"
        ]
      },
      {
        "id": "prompt-and-tokenization",
        "title": "检查提示词和分词",
        "summary": "格式化程序拼接指令、发票文本和预期 JSON，训练前要检查渲染结果。",
        "checks": [
          "用长发票验证截断、结束标记及预期 JSON 是否仍然完整。",
          "对齐训练和推理提示词。源代码没有设置仅对回答计算损失的掩码。"
        ]
      },
      {
        "id": "training-and-reproducibility",
        "title": "进行可复现训练",
        "summary": "脚本配置 60 个训练步、学习率 2e-4、各设备批量 2、梯度累积 4，并使用 FP16。",
        "checks": [
          "保存随机种子、数据校验和、依赖版本、训练指标和检查点。",
          "用验证集选择检查点并监测过拟合。脚本包含训练调用不等于已完成训练。"
        ]
      },
      {
        "id": "evaluation",
        "title": "评估未见过的发票",
        "summary": "JSON 格式有效或训练损失下降不能替代准确率量化。仓库未给出独立测试结果。",
        "checks": [
          "统计各字段及完整记录的精确匹配率、格式合规率、编造字段和拒绝率。",
          "按供应商、语言和版式分析；测试缺失、长文本、冲突总额及文档内夹带的指令。"
        ]
      },
      {
        "id": "export-and-parity",
        "title": "导出 GGUF，检查量化前后差异",
        "summary": "脚本请求 Q4_K_M 导出。Ollama Modelfile 指定本地 GGUF、2,048 词元及温度 0。",
        "checks": [
          "验证实际路径与文件校验和，分发前检查许可证。",
          "量化前后运行同一套测试，比对准确率、格式失败、延迟和内存。"
        ]
      },
      {
        "id": "runtime",
        "title": "本地推理与校验",
        "summary": "Ollama 输出 JSON，代码解析并用 InvoiceSchema 验证，无效输出不会返回为成功。",
        "checks": [
          "补充长度限制、超时和安全错误处理，生产日志不应记录原始发票或模型原始输出。",
          "如需支持扫描件和照片，将 OCR 作为独立步骤实现和验证。"
        ]
      },
      {
        "id": "release-and-monitoring",
        "title": "分阶段发布并监控",
        "summary": "当前仓库是本地原型。进入生产需要部署和质量证据。",
        "checks": [
          "给模型、提示词、数据和契约标记版本，准备灰度发布、人工复核和回滚。",
          "监控验证失败、错误通过、数据漂移、延迟及内存。未达质量或隐私要求时回滚。"
        ]
      }
    ],
    "comparisonTitle": "应选择哪种发票提取方式？",
    "comparisonColumns": [
      "方法",
      "优点",
      "局限"
    ],
    "comparisonRows": [
      [
        "规则与模板",
        "可预测、易审计",
        "对版式变化敏感"
      ],
      [
        "未微调基座模型",
        "可快速建立基线",
        "字段不稳定或产生猜测"
      ],
      [
        "LoRA 微调模型",
        "训练参数少",
        "需要代表性标注与独立评估"
      ]
    ],
    "faqTitle": "常见问题",
    "faq": [
      {
        "question": "模型是从零训练的吗？",
        "answer": "工作流从零搭建，但模型沿用已预训练的 Llama 3.2 权重，仅通过 LoRA 进行适配。"
      },
      {
        "question": "有效的 JSON 能证明数值准确吗？",
        "answer": "不能。格式和字段类型校验不能代替与原发票逐项核对。"
      },
      {
        "question": "原型能识别发票照片吗？",
        "answer": "当前推理只接受文本。照片与扫描件需要先经过 OCR 或文档解析。"
      },
      {
        "question": "实际验证了什么？",
        "answer": "审阅了固定版本的数据示例、训练配置、推理、验证及封装代码。该版本没有列出的托管检查结果，也没有确认训练、精度或生产运行。"
      }
    ],
    "glossaryTitle": "术语表",
    "glossary": [
      {
        "term": "LoRA",
        "definition": "训练较小的低秩矩阵，而非修改基座模型的所有权重。"
      },
      {
        "term": "QLoRA 式微调",
        "definition": "对量化基座施加 LoRA 以压低训练内存，本代码以 4 位方式加载基座。"
      },
      {
        "term": "GGUF",
        "definition": "用于本地推理的模型权重与元数据封装格式。"
      },
      {
        "term": "独立测试集",
        "definition": "仅用于最终评估、不用于训练、调参或选择阈值的样本。"
      }
    ],
    "evidenceTitle": "来源与证据",
    "evidence": [
      {
        "label": "源代码：审阅版本",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/tree/e21d189b271f5aa9fd30510438d2c06485b3f2fd"
      },
      {
        "label": "LoRA 训练及 GGUF 导出",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/train.py"
      },
      {
        "label": "JSONL 训练样例",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/data/train_invoices.jsonl"
      },
      {
        "label": "Pydantic 输出契约",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/schema.py"
      },
      {
        "label": "Ollama 推理",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/inference.py"
      },
      {
        "label": "Ollama Modelfile",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/Modelfile"
      }
    ],
    "productionTitle": "上线前必须通过哪些检查？",
    "production": [
      "数据：核验授权，脱敏，冻结独立测试集并复核标注。",
      "质量：事先约定字段级误差上限、拒绝与人工复核条件。",
      "运行：确认 GGUF 一致性、资源开销及失败处理。",
      "运维：指定负责人，监控时不存留原发票并演练回滚。"
    ]
  },
  "hi": {
    "title": "इनवॉइस निकालने वाले मॉडल की फाइन-ट्यूनिंग",
    "description": "Reyansh Dixit की इनवॉइस मॉडल केस स्टडी: प्रशिक्षण डेटा, LoRA, JSON सत्यापन, GGUF निर्यात, मूल्यांकन और प्रोडक्शन रिलीज़ से पहले की जाँच।",
    "lead": "मैंने एक प्रोटोटाइप बनाया जो Llama 3.2 3B Instruct को इनवॉइस के पाठ से संरचित JSON निकालने के लिए अनुकूलित करता है। इसका कोड LoRA इस्तेमाल करता है, क्वांटाइज़्ड GGUF निर्यात तय करता है और Ollama के उत्तर को Pydantic से जाँचता है। इस अध्ययन में लागू प्रक्रिया और प्रोडक्शन से पहले बाकी जाँचें अलग हैं।",
    "status": "स्रोत की समीक्षा हुई। पूरा प्रशिक्षण, निर्यातित वज़न, निष्कर्षण की सटीकता और प्रोडक्शन पर तैनाती सत्यापित नहीं हुई।",
    "byline": "Reyansh Dixit",
    "tocLabel": "इस पृष्ठ पर",
    "languageLabel": "भाषा",
    "stepsTitle": "फाइन-ट्यूनिंग की प्रक्रिया कैसे काम करती है?",
    "steps": [
      {
        "id": "workflow-architecture",
        "title": "वर्कफ़्लो की रूपरेखा बनाएँ",
        "summary": "टेक्स्ट इनपुट, पर्यवेक्षित फाइन-ट्यूनिंग, मॉडल पैकेजिंग और रनटाइम सत्यापन अलग हैं। वर्तमान इनफ़रेंस टेक्स्ट लेता है, फ़ोटो या PDF नहीं।",
        "checks": [
          "प्रशिक्षण: लेबल किए हुए JSONL उदाहरण → निर्देश → LoRA → GGUF।",
          "रनटाइम: इनवॉइस टेक्स्ट → Ollama JSON मोड → पार्सिंग → Pydantic सत्यापन या स्पष्ट त्रुटि।"
        ]
      },
      {
        "id": "output-contract",
        "title": "आउटपुट संरचना पक्की करें",
        "summary": "प्रॉम्प्ट लिखने से पहले इनवॉइस संख्या, दिनांक, विक्रेता का नाम, वैकल्पिक GSTIN और कुल राशि तय करें।",
        "checks": [
          "अभी दिनांक स्ट्रिंग और कुल राशि फ़्लोट है। प्रोडक्शन में ISO तारीख, दशमलव राशि, अनुमत फ़ील्ड और null के नियम लागू करें।",
          "फ़ॉर्मैट सही होने पर भी मूल्य गलत हो सकता है। स्रोत से मिलान करें और गायब मूल्य का अनुमान न लगाएँ।"
        ]
      },
      {
        "id": "data-curation",
        "title": "प्रशिक्षण डेटा तैयार करें",
        "summary": "रिपॉज़िटरी में निर्देश, इनपुट और अपेक्षित आउटपुट वाला एक JSONL उदाहरण है। यह फ़ॉर्मैट दिखाता है, नए डेटा पर गुणवत्ता साबित नहीं करता।",
        "checks": [
          "केवल अधिकृत इनवॉइस लें, निजी पहचान हटाएँ और डेटा व लेबलिंग नियमों के संस्करण लिखें।",
          "प्रारूप, भाषाएँ, मुद्राएँ, गायब फ़ील्ड और शोर वाला टेक्स्ट शामिल करें। अस्पष्ट लेबल की समीक्षा और डुप्लिकेट हटाएँ।"
        ]
      },
      {
        "id": "split-and-baseline",
        "title": "डेटा विभाजित करें और बेसलाइन तय करें",
        "summary": "स्क्रिप्ट केवल प्रशिक्षण वाला हिस्सा लोड करती है। तुलना के लिए अलग टेस्ट सेट और बिना ट्यून किया मॉडल चाहिए।",
        "checks": [
          "डेटा लीक रोकने के लिए विक्रेता या टेम्पलेट के आधार पर विभाजन करें और टेस्ट सेट पहले तय करें।",
          "नियमों और बेस मॉडल की तुलना समान टेक्स्ट, स्कीमा और मेट्रिक्स पर करें।"
        ]
      },
      {
        "id": "model-configuration",
        "title": "बेस मॉडल कॉन्फ़िगर करें",
        "summary": "स्क्रिप्ट unsloth/Llama-3.2-3B-Instruct को 4-बिट और 2,048-टोकन संदर्भ में लोड करती है। पहले से प्रशिक्षित मॉडल बदलता है, शून्य से प्रीट्रेनिंग नहीं होती।",
        "checks": [
          "LoRA रैंक 16, अल्फ़ा 16, ड्रॉपआउट 0 और कोई प्रशिक्षित बायस नहीं। अटेंशन तथा MLP प्रोजेक्शन लक्ष्य हैं।",
          "मॉडल संस्करण, लाइसेंस, पैकेज, हार्डवेयर और मेमोरी बजट लिखें।"
        ]
      },
      {
        "id": "prompt-and-tokenization",
        "title": "प्रॉम्प्ट और टोकनाइज़ेशन जाँचें",
        "summary": "फ़ॉर्मैटर निर्देश, इनवॉइस और अपेक्षित JSON को अलग शीर्षकों के साथ जोड़ता है। ट्रेनिंग से पहले तैयार उदाहरण पढ़ें।",
        "checks": [
          "लंबे टेक्स्ट में कटौती, अनुक्रम के अंत और पूरे JSON के बचे रहने की जाँच करें।",
          "ट्रेनिंग और रनटाइम निर्देश मिलाएँ। वर्तमान कोड केवल उत्तर वाले टोकन पर लॉस लगाने का मास्क तय नहीं करता।"
        ]
      },
      {
        "id": "training-and-reproducibility",
        "title": "दोहराया जा सकने वाला प्रशिक्षण चलाएँ",
        "summary": "कोड में 60 स्टेप, सीखने की दर 2e-4, प्रति उपकरण बैच 2, ग्रेडिएंट संचय 4 और FP16 तय हैं।",
        "checks": [
          "रैंडम सीड, डेटा का चेकसम, संस्करण, मेट्रिक्स और चेकपॉइंट सुरक्षित रखें।",
          "वैलिडेशन से ओवरफ़िटिंग पहचानें और चेकपॉइंट चुनें। स्क्रिप्ट में ट्रेनिंग कॉल होना उसके पूरा होने का प्रमाण नहीं है।"
        ]
      },
      {
        "id": "evaluation",
        "title": "अनदेखे इनवॉइस पर मूल्यांकन करें",
        "summary": "मान्य JSON या घटता ट्रेनिंग लॉस अकेले पर्याप्त नहीं। रिपॉज़िटरी में स्वतंत्र टेस्ट का परिणाम नहीं है।",
        "checks": [
          "प्रति फ़ील्ड और पूरे रिकॉर्ड का सटीक मिलान, स्कीमा की वैधता, मनगढ़ंत मूल्य और अस्वीकृति दर मापें।",
          "विक्रेता, प्रारूप और भाषा के अनुसार नतीजे देखें। लंबा या अधूरा टेक्स्ट, अलग-अलग कुल राशि और दस्तावेज़ में लिखे निर्देश जाँचें।"
        ]
      },
      {
        "id": "export-and-parity",
        "title": "GGUF निर्यात करें और अंतर मापें",
        "summary": "स्क्रिप्ट Q4_K_M निर्यात माँगती है। Modelfile स्थानीय GGUF, 2,048 संदर्भ टोकन और तापमान 0 तय करता है।",
        "checks": [
          "फ़ाइल का वास्तविक पथ और चेकसम सत्यापित करें, वितरण से पहले लाइसेंस जाँचें।",
          "क्वांटाइज़ेशन से पहले और बाद समान टेस्ट चलाकर सटीकता, फ़ॉर्मैट त्रुटियाँ, विलंब और मेमोरी की तुलना करें।"
        ]
      },
      {
        "id": "runtime",
        "title": "स्थानीय इनफ़रेंस और सत्यापन करें",
        "summary": "Ollama JSON लौटाता है। कोड उसे पार्स करके InvoiceSchema से जाँचता है और अमान्य उत्तर को सफलता नहीं बताता।",
        "checks": [
          "इनपुट सीमा, टाइमआउट और सुरक्षित त्रुटि-प्रबंधन जोड़ें। प्रोडक्शन लॉग में मूल इनवॉइस या कच्चा आउटपुट न रखें।",
          "स्कैन या तस्वीरों के लिए OCR अलग चरण में जोड़कर जाँचें। वर्तमान इनफ़रेंस में OCR नहीं है।"
        ]
      },
      {
        "id": "release-and-monitoring",
        "title": "चरणबद्ध रिलीज़ और निगरानी करें",
        "summary": "रिपॉज़िटरी स्थानीय प्रोटोटाइप है। प्रोडक्शन से पहले गुणवत्ता और संचालन के प्रमाण चाहिए।",
        "checks": [
          "मॉडल, प्रॉम्प्ट, डेटा और स्कीमा के संस्करण तय करें। सीमित रिलीज़, मानवीय समीक्षा और रोलबैक तैयार रखें।",
          "अस्वीकृति, गलत स्वीकृति, डेटा ड्रिफ़्ट, विलंब और मेमोरी मापें। गुणवत्ता या गोपनीयता की सीमा टूटे तो रोलबैक करें।"
        ]
      }
    ],
    "comparisonTitle": "कौन-सी निष्कर्षण विधि सही है?",
    "comparisonColumns": [
      "तरीका",
      "लाभ",
      "सीमा"
    ],
    "comparisonRows": [
      [
        "नियम और टेम्पलेट",
        "नतीजे समझना और जाँचना आसान",
        "प्रारूप बदलने पर कमज़ोर"
      ],
      [
        "बिना ट्यून किया मॉडल",
        "जल्दी बेसलाइन देता है",
        "मूल्य का अनुमान या असंगत आउटपुट दे सकता है"
      ],
      [
        "LoRA से ट्यून किया मॉडल",
        "कम पैरामीटर प्रशिक्षित करने पड़ते हैं",
        "लेबल किया डेटा और स्वतंत्र मूल्यांकन चाहिए"
      ]
    ],
    "faqTitle": "अक्सर पूछे जाने वाले सवाल",
    "faq": [
      {
        "question": "क्या मॉडल शून्य से प्रशिक्षित हुआ?",
        "answer": "वर्कफ़्लो शून्य से बनाया गया, लेकिन मॉडल पहले से प्रशिक्षित Llama 3.2 के वज़न लेकर LoRA से अनुकूलित होता है।"
      },
      {
        "question": "क्या मान्य JSON का अर्थ सही निष्कर्षण है?",
        "answer": "नहीं। स्कीमा फ़ॉर्मैट और प्रकार जाँचता है। सही मूल्य की पुष्टि मूल इनवॉइस से करनी होगी।"
      },
      {
        "question": "क्या यह इनवॉइस की तस्वीर पढ़ता है?",
        "answer": "वर्तमान इनफ़रेंस टेक्स्ट लेता है। तस्वीर या स्कैन के लिए पहले OCR या टेक्स्ट निकालने वाला चरण चाहिए।"
      },
      {
        "question": "क्या सत्यापित हुआ?",
        "answer": "निर्दिष्ट संशोधन पर डेटा उदाहरण, ट्रेनिंग सेटअप, इनफ़रेंस, सत्यापन और पैकेजिंग की समीक्षा हुई। होस्टेड जाँच सूचीबद्ध नहीं थी, और ट्रेनिंग, सटीकता या प्रोडक्शन चलना साबित नहीं हुआ।"
      }
    ],
    "glossaryTitle": "शब्दावली",
    "glossary": [
      {
        "term": "LoRA",
        "definition": "बेस मॉडल के सभी वज़न बदलने के बजाय कम-रैंक मैट्रिक्स प्रशिक्षित करने की विधि।"
      },
      {
        "term": "QLoRA जैसा समायोजन",
        "definition": "कम मेमोरी में प्रशिक्षण के लिए क्वांटाइज़्ड बेस पर LoRA। यहाँ बेस 4-बिट में लोड होता है।"
      },
      {
        "term": "GGUF",
        "definition": "स्थानीय इनफ़रेंस के लिए मॉडल के वज़न और मेटाडेटा का फ़ाइल फ़ॉर्मैट।"
      },
      {
        "term": "स्वतंत्र टेस्ट सेट",
        "definition": "अंतिम मूल्यांकन के लिए बचाए गए उदाहरण, जिनका उपयोग प्रशिक्षण और ट्यूनिंग में नहीं होता।"
      }
    ],
    "evidenceTitle": "स्रोत और प्रमाण",
    "evidence": [
      {
        "label": "स्रोत कोड: समीक्षा किया हुआ संशोधन",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/tree/e21d189b271f5aa9fd30510438d2c06485b3f2fd"
      },
      {
        "label": "LoRA प्रशिक्षण और GGUF निर्यात",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/train.py"
      },
      {
        "label": "JSONL प्रशिक्षण उदाहरण",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/data/train_invoices.jsonl"
      },
      {
        "label": "Pydantic आउटपुट अनुबंध",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/schema.py"
      },
      {
        "label": "Ollama इनफ़रेंस",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/inference.py"
      },
      {
        "label": "Ollama Modelfile",
        "href": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/Modelfile"
      }
    ],
    "productionTitle": "प्रोडक्शन से पहले क्या जाँचना है?",
    "production": [
      "डेटा: अधिकार की पुष्टि, निजी डेटा की सफ़ाई, टेस्ट सेट तय करना और लेबल समीक्षा।",
      "गुणवत्ता: फ़ील्ड-स्तर की त्रुटि सीमा, अस्वीकृति और मानवीय समीक्षा के नियम पहले तय करें।",
      "रनटाइम: GGUF का प्रभाव, संसाधन बजट और विफलता का व्यवहार जाँचें।",
      "संचालन: रिलीज़ का ज़िम्मेदार तय करें, मूल इनवॉइस के बिना निगरानी करें और रोलबैक का अभ्यास करें।"
    ]
  }
};
