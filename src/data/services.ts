export interface ServiceFaq { question: string; answer: string }
export interface ServiceSection { title: string; copy: string }
export interface Service {
  id: string; slug: string; name: string; shortDescription: string; kind: string;
  evidenceUrl: string; evidenceLabel: string; sections: ServiceSection[];
  deliverables: string[]; priceFrom: number | null; durationEstimate: string | null;
  eligibility: string[]; faq: ServiceFaq[];
}
export const services: Service[] = [
  {
    "id": "ai-automation",
    "slug": "ai-automation",
    "name": "AI automation for small service businesses",
    "shortDescription": "Automate intake, routing, and follow-up for a small service business without putting an AI model in charge of customer commitments.",
    "kind": "workflow-automation",
    "evidenceUrl": "/projects/mcp-api-bridge",
    "evidenceLabel": "MCP API Bridge",
    "sections": [
      {
        "title": "Start with one repeatable handoff",
        "copy": "Most small businesses already have enough software. The problem is the gap between systems: an inquiry arrives in email, someone copies it into a tracker, and the next person has to ask what happened. I start with one handoff and map where it begins, what a usable record looks like, and who must act next. A good pilot can be explained in one sentence, such as “turn a complete service request into a reviewed task.” I would not begin by giving a model access to your entire inbox or asking everyone to adopt a new CRM. First, we make one real process easier to finish."
      },
      {
        "title": "Where AI helps and where it does not",
        "copy": "A model is useful when customers describe the same need in different words. It can suggest a category, pull likely dates from a message, or summarize a long exchange for the person who needs to make a decision. Dates, prices, assignment rules, and customer commitments need deterministic checks. If a lead omits a required field, the workflow should ask for the missing item, not guess. If a draft sounds confident about a discount it cannot verify, the review screen should make that obvious. The goal is to cut the mechanical work, not replace judgment or pretend you have a fully autonomous operations team."
      },
      {
        "title": "An example intake workflow",
        "copy": "Take a studio that receives both product shoots and podcasts. Its form can collect a shoot type, date, duration, equipment needs, and contact permission before opening its usual channel. A validator rejects impossible dates. A rule places requests in the right queue, while optional AI summarizes extra notes. The owner sees the source and proposed response together. Availability comes from the booking system, not the model, and quotes remain drafts until an authorized person approves them. If the destination is down, the source record stays visible and a retry does not create a duplicate. This example describes a proposed workflow, not a claimed client result."
      },
      {
        "title": "Work with the tools you already use",
        "copy": "I check whether your booking service, email provider, CRM, or spreadsheet has a supported interface and whether your account allows the needed access. Imports and exports may be safer and cheaper than a live integration. When an API is appropriate, I define what the integration can read, what it can write, and which requests need approval. Credentials live outside the frontend and belong to your organization. A separate test account avoids mixing sample data with real customer records. We also document the manual fallback so the team can still operate during an outage or after a vendor changes its pricing or permissions."
      },
      {
        "title": "Decide what counts as an improvement",
        "copy": "Before building, take a sample of recent inquiries and time the current process using the same start and end points you will use after launch. Useful measures include time to a usable record, missing-field follow-ups, routing errors, and the number of escalations a person actually needed to resolve. The first comparison should include incomplete and ambiguous cases, not just the clean examples. If there is no baseline, the pilot establishes one rather than promising a percentage saving. At handoff, you should know the limits, the ongoing operating costs, and how to disable the workflow without losing the original requests."
      },
      {
        "title": "What I would not automate",
        "copy": "Payments, refunds, access changes, and legal or medical decisions are not good candidates for a first workflow. I also avoid unsolicited bulk messaging, scraping private contact details, and systems that silently impersonate a staff member. If the best fix is a clearer form or a single notification rule, I will recommend that instead of adding a model. The service is a fit when you have repeat volume, a stable definition of a correct outcome, and someone available to review exceptions. If the process changes daily or nobody owns it, document the workflow first and revisit automation after the basics are stable."
      },
      {
        "title": "How to start",
        "copy": "Send the public URL and describe one workflow a visitor or staff member should be able to finish. Tell me what currently happens, who owns the process, and one common example of where it goes wrong. A sanitized example is enough for the first conversation. I will suggest a scoped starting point, spell out the assumptions and dependencies, and separate a pilot from ongoing support. Before changing anything live, we agree on the deliverables, a test procedure, and a rollback path. If existing software can solve the same problem with less maintenance, that is a good outcome. You do not need to share access credentials or commit to a full rebuild to get a useful recommendation."
      }
    ],
    "faq": [
      {
        "question": "Do we need to replace our CRM?",
        "answer": "Usually not. I check the current system’s permissions and supported exports before proposing a replacement; a simple intake layer may be enough."
      },
      {
        "question": "Will messages go out automatically?",
        "answer": "The initial pilot drafts external messages for review. Anything sent later needs explicit scope, permission and an agreed approval process."
      },
      {
        "question": "Can I see your integration approach?",
        "answer": "The MCP API Bridge case study shows how an API description becomes a typed interface with validation. It is engineering work, not a claimed client engagement."
      }
    ],
    "deliverables": [
      "A scoped workflow and agreed acceptance checklist",
      "A tested implementation with documented limits and handoff",
      "A rollback path and a clear record of what is not automated"
    ],
    "priceFrom": null,
    "durationEstimate": null,
    "eligibility": [
      "A defined workflow and a person who owns it"
    ]
  },
  {
    "id": "rag-pipelines",
    "slug": "rag-pipelines",
    "name": "AI automation for document-heavy teams",
    "shortDescription": "Build a retrieval pipeline that answers questions about internal documents and lets people inspect the evidence before relying on it.",
    "kind": "rag-pipelines",
    "evidenceUrl": "/projects/resoagent",
    "evidenceLabel": "Reso Agent",
    "sections": [
      {
        "title": "Build for a specific set of questions",
        "copy": "A useful document assistant starts with questions your team actually gets. An operations team may need to find the current return policy. A training team may need the section explaining a qualification. A support team may need to compare two versions of a guide. Those are different from asking a model to make a policy decision. In the first conversation, we choose the documents, the people allowed to read them, and the kinds of questions that should produce a refusal or escalation. I would rather demonstrate dependable answers on a small collection than advertise search across every folder with no way to tell whether it works."
      },
      {
        "title": "Keep the original evidence attached",
        "copy": "A source is more useful than a filename at the end of a paragraph. The pipeline should preserve document identity, page or section, ingestion date, and any version or scope restrictions relevant to the answer. For a PDF, the link should take the reader to the right page when the viewer supports it, and the displayed excerpt should give enough context to check the claim. Tables and scanned pages may need a different extraction path from clean text. If the underlying evidence is incomplete or contradictory, the assistant should disclose that instead of turning several weak matches into a polished but misleading answer."
      },
      {
        "title": "Choose retrieval to match the corpus",
        "copy": "Keyword search is often strong for model numbers, dates, and exact policy names. Vector search can recover wording that differs from the document. Combining them can help, but only if the evaluation shows a benefit on representative questions. I measure retrieval first, then look at answer quality; an excellent writing model cannot cite text it never received. Index updates should be reproducible so edits, deletions, and model changes can be handled without guessing what was indexed. Embeddings, document processing, retrieval, and answer generation should have clear versions and separate failure messages so the pipeline is straightforward to investigate later."
      },
      {
        "title": "Treat workspace boundaries as part of the product",
        "copy": "A shared index does not automatically mean shared access. Permission checks must happen before a user sees either an answer or the passages used to generate it. For a team setup, I ask who can upload, search, delete, and administer each workspace, and what should happen when a document is removed or an employee leaves. Sample data is preferable during the first test. Hosted models may receive retrieved excerpts, even when files and embeddings stay local. I document that data flow, discuss an appropriate provider or local option, and avoid vague promises like “everything is private” without a precise deployment boundary."
      },
      {
        "title": "Agree on an evaluation before a demo",
        "copy": "I prefer a small evaluation set with known answers, source locations, unanswerable questions, and a few messy edge cases. We check whether the right evidence was retrieved, whether cited pages support each material claim, and whether the system abstains when it should. We also track failed ingestion and answer latency separately; a beautiful response to one test question is not a performance result. If the corpus includes sensitive material, we test with a safe surrogate or arrange an approved environment rather than moving documents to a developer’s personal account. The handoff includes how to rerun the checks when content, prompts, and providers change."
      },
      {
        "title": "What a scoped first release looks like",
        "copy": "A first release can cover one file family, one workspace, a documented ingestion path, and a short list of evaluated questions. It should include a clear uploader or import procedure, storage and deletion instructions, and a visible way to open evidence. A small local prototype can use Ollama for embeddings, but hardware, update cadence, access control, and hosting will determine the final design. If your materials are mostly scans or spreadsheets, I call out OCR and structured parsing as separate work. The point is to build a tool operators can support rather than hide a fragile system behind a generalized chat interface."
      },
      {
        "title": "How to start",
        "copy": "Send the public URL and describe one workflow a visitor or staff member should be able to finish. Tell me what currently happens, who owns the process, and one common example of where it goes wrong. A sanitized example is enough for the first conversation. I will suggest a scoped starting point, spell out the assumptions and dependencies, and separate a pilot from ongoing support. Before changing anything live, we agree on the deliverables, a test procedure, and a rollback path. If existing software can solve the same problem with less maintenance, that is a good outcome. You do not need to share access credentials or commit to a full rebuild to get a useful recommendation."
      }
    ],
    "faq": [
      {
        "question": "Can it work entirely locally?",
        "answer": "A local deployment is possible for some workloads. Whether it suits your documents depends on available compute, model requirements and how your team will access it."
      },
      {
        "question": "What happens when a document does not answer a question?",
        "answer": "The assistant should say it lacks evidence, show what it checked where appropriate, and point the user toward a human or alternate source rather than invent a policy."
      },
      {
        "question": "Do you have an example to inspect?",
        "answer": "Reso Agent demonstrates PDF retrieval and page citations. Its case study explains the workflow and limitations; it does not claim production outcomes for a client."
      }
    ],
    "deliverables": [
      "A scoped workflow and agreed acceptance checklist",
      "A tested implementation with documented limits and handoff",
      "A rollback path and a clear record of what is not automated"
    ],
    "priceFrom": null,
    "durationEstimate": null,
    "eligibility": [
      "A defined workflow and a person who owns it"
    ]
  },
  {
    "id": "full-stack",
    "slug": "full-stack",
    "name": "AI automation for appointment and booking businesses",
    "shortDescription": "Build a mobile-first website and a reliable backend for booking, custom orders, and customer inquiries, with AI only where it adds value.",
    "kind": "full-stack",
    "evidenceUrl": "/projects/motionweb",
    "evidenceLabel": "MotionWeb",
    "sections": [
      {
        "title": "Make the next step easy to understand",
        "copy": "A customer who lands on a café, salon, or studio site typically wants a few practical answers. What is available? What does it cost? How long will it take? What happens after they tap the button? I build the page around those questions, not around technology labels. For a salon, that might mean service durations and an appointment request. For a bakery, it might mean a custom cake brief and a distinct flow for standard orders. For a studio, it could mean collecting the setup type and equipment needs. The site should help customers decide without forcing them into a long messaging thread."
      },
      {
        "title": "Define the booking before writing the UI",
        "copy": "A booking request is not a confirmed reservation. A good flow distinguishes between a customer’s preferred slot and availability the business has actually committed to. I map service durations, buffers, staff schedules, capacity, cancellation rules, and the person who can change a booking. If an existing booking provider already handles the calendar well, I would keep it and improve the handoff rather than rebuild it. If a custom backend is warranted, availability and conflict rules live on the server. The confirmation screen explains whether the customer is booked, waiting for review, or needs to choose an alternative, so the business does not accidentally promise two people the same slot."
      },
      {
        "title": "Design the mobile experience beyond the homepage",
        "copy": "The customer journey includes service details, form inputs, errors, confirmation, and recovery when something fails. I design for a small phone screen, a slow connection, and a person who may return to the browser after switching apps. Labels and buttons stay readable, the form keeps important information when a validation error occurs, and a keyboard user can finish the same tasks. Photos are sized for the layout rather than loaded at full resolution by default. Motion can improve feedback, but it is not required to understand the page or submit a request. A user who prefers reduced motion gets an equally usable flow."
      },
      {
        "title": "Keep administration simple and understandable",
        "copy": "Staff should not need to learn an engineering dashboard to change hours, see pending requests, or respond to a customer. I keep roles clear and only build the administrative actions the team needs, such as reviewing a request, viewing a calendar handoff, correcting service information, or exporting records. The backend validates incoming data. Sensitive configuration stays on the server, and delivery errors should be observable without dumping customer details into logs. AI may help summarize a custom order or suggest which service a message describes, but it should not override a staff decision or silently alter an appointment. Simple rule-based routing is often good enough."
      },
      {
        "title": "Verify how the business will use it",
        "copy": "We define a short acceptance checklist before launch. A customer can choose a service on a phone, request a time, understand whether it is confirmed, and see how to change it. Staff can handle duplicates and view failed deliveries. Search engines can reach the important public pages without logging in, while booking records and administrative routes remain out of the public index. Check title and description, link destinations, visual contrast, and performance for a typical visitor. If someone asks whether conversion improved, compare agreed before-and-after measures over a comparable period instead of treating a redesign as proof that revenue increased."
      },
      {
        "title": "Scope, handoff, and ownership",
        "copy": "A first phase can be one service catalog, one request flow, and an admin view or existing calendar integration. Payments, deposits, multi-location scheduling, CRM migrations, and multilingual content are separate decisions rather than assumed features. Before committing to them, we discuss ongoing costs, support, who owns the domain and accounts, and how records can be exported. At handoff, you should know how the code is deployed, how content gets updated, and what to do if the form or provider stops working. If a link to your current booking service fixes the problem, I will say so before proposing a full custom app."
      },
      {
        "title": "How to start",
        "copy": "Send the public URL and describe one workflow a visitor or staff member should be able to finish. Tell me what currently happens, who owns the process, and one common example of where it goes wrong. A sanitized example is enough for the first conversation. I will suggest a scoped starting point, spell out the assumptions and dependencies, and separate a pilot from ongoing support. Before changing anything live, we agree on the deliverables, a test procedure, and a rollback path. If existing software can solve the same problem with less maintenance, that is a good outcome. You do not need to share access credentials or commit to a full rebuild to get a useful recommendation."
      }
    ],
    "faq": [
      {
        "question": "Can you keep our current booking tool?",
        "answer": "Yes, when it supports the flow you need. I can improve the steps before booking and retain the existing calendar and confirmations."
      },
      {
        "question": "Does the project require AI?",
        "answer": "No. Forms, validation, scheduling, and confirmations usually work best as predictable software. AI is optional for tasks such as categorizing an inquiry for review."
      },
      {
        "question": "What should I share for an estimate?",
        "answer": "Send the existing site, a short description of the workflow, and any vendor you need to keep. Do not send passwords, payment data, or a real customer list."
      }
    ],
    "deliverables": [
      "A scoped workflow and agreed acceptance checklist",
      "A tested implementation with documented limits and handoff",
      "A rollback path and a clear record of what is not automated"
    ],
    "priceFrom": null,
    "durationEstimate": null,
    "eligibility": [
      "A defined workflow and a person who owns it"
    ]
  }
];
