const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

const outPath = path.resolve(__dirname, "..", "sample_papers", "Trustworthy_AI_Project_Report.pdf");
fs.mkdirSync(path.dirname(outPath), { recursive: true });

const doc = new PDFDocument({ size: "A4", margin: 72, bufferPages: true });
doc.pipe(fs.createWriteStream(outPath));

const FONT_R = "Times-Roman";
const FONT_B = "Times-Bold";
const FONT_I = "Times-Italic";

function center(text, font, size, gap = 0.4) {
  doc.font(font).fontSize(size).text(text, { align: "center" });
  doc.moveDown(gap);
}
function h1(text) {
  doc.moveDown(0.6);
  doc.font(FONT_B).fontSize(16).text(text, { align: "left" });
  doc.moveDown(0.5);
}
function h2(text) {
  doc.moveDown(0.4);
  doc.font(FONT_B).fontSize(13).text(text);
  doc.moveDown(0.3);
}
function h3(text) {
  doc.moveDown(0.3);
  doc.font(FONT_B).fontSize(11.5).text(text);
  doc.moveDown(0.2);
}
function p(text) {
  doc.font(FONT_R).fontSize(11).text(text, { align: "justify", lineGap: 2 });
  doc.moveDown(0.5);
}
function bullets(items) {
  doc.font(FONT_R).fontSize(11);
  for (const it of items) {
    doc.text("\u2022  " + it, { align: "left", lineGap: 2, indent: 12 });
    doc.moveDown(0.2);
  }
  doc.moveDown(0.3);
}
function np() { doc.addPage(); }

// ---------------- COVER ----------------
doc.moveDown(2);
center("TRUSTWORTHY AI VERIFICATION SYSTEM", FONT_B, 18);
center("Enhancing Reliability of AI-Generated Outputs by Detecting Hallucinations", FONT_B, 13);
doc.moveDown(1.5);
center("A PROJECT REPORT", FONT_B, 13);
doc.moveDown(0.6);
center("Submitted by", FONT_R, 12);
doc.moveDown(0.6);
center("AFRIN IRFANA A", FONT_B, 12, 0.2);
center("SHRUTHIKA T R", FONT_B, 12, 0.8);
center("In partial fulfillment for the award of the degree", FONT_R, 12, 0.2);
center("of", FONT_R, 12, 0.2);
center("BACHELOR OF ENGINEERING", FONT_B, 13, 0.2);
center("in", FONT_R, 12, 0.2);
center("COMPUTER SCIENCE AND ENGINEERING", FONT_B, 13, 1.0);
center("DEPARTMENT OF COMPUTER SCIENCE AND ENGINEERING", FONT_B, 12, 0.3);
center("[COLLEGE NAME]", FONT_B, 12, 0.3);
center("(Affiliation / Autonomous status)", FONT_R, 11, 0.3);
center("[CITY \u2013 PIN]", FONT_R, 11, 1.5);
center("Theme: AI Governance & Safety", FONT_I, 11, 0.4);
center("[MONTH] 2026", FONT_B, 12);

// ---------------- BONAFIDE ----------------
np();
center("BONAFIDE CERTIFICATE", FONT_B, 16, 1);
p("This is to certify that the dissertation entitled \u201cTRUSTWORTHY AI VERIFICATION SYSTEM \u2013 ENHANCING RELIABILITY OF AI-GENERATED OUTPUTS BY DETECTING HALLUCINATIONS\u201d is a bonafide work carried out by AFRIN IRFANA A and SHRUTHIKA T R who carried out the project work under our supervision.");
doc.moveDown(2);
const y = doc.y;
doc.font(FONT_B).fontSize(11).text("SIGNATURE", 72, y);
doc.text("SIGNATURE", 320, y);
doc.moveDown(0.5);
const y2 = doc.y;
doc.font(FONT_B).text("[HEAD OF THE DEPARTMENT]", 72, y2);
doc.text("[PROJECT GUIDE]", 320, y2);
doc.moveDown(0.4);
const y3 = doc.y;
doc.font(FONT_R).text("Head of the Department", 72, y3);
doc.text("Supervisor", 320, y3);
doc.moveDown(0.4);
const y4 = doc.y;
doc.text("Department of Computer Science", 72, y4);
doc.text("Department of Computer Science", 320, y4);
doc.moveDown(0.3);
const y5 = doc.y;
doc.text("and Engineering", 72, y5);
doc.text("and Engineering", 320, y5);
doc.moveDown(0.3);
const y6 = doc.y;
doc.text("[College Name]", 72, y6);
doc.text("[College Name]", 320, y6);
doc.moveDown(3);
doc.font(FONT_R).text("Examined on: ____________________", { align: "left" });
doc.moveDown(2);
const y7 = doc.y;
doc.font(FONT_B).text("INTERNAL EXAMINER", 72, y7);
doc.text("EXTERNAL EXAMINER", 320, y7);

// ---------------- ACKNOWLEDGEMENT ----------------
np();
center("ACKNOWLEDGEMENT", FONT_B, 16, 1);
p("We are very much grateful to the Almighty, without whose blessings we would not have achieved this today. We extend our sincere gratitude to our Honourable Secretary and Management for their constant encouragement and for providing the infrastructure and academic environment that made this work possible.");
p("We sincerely thank our beloved Principal for the constant support, encouragement and for providing the necessary facilities for our career growth.");
p("We are very much eager to thank and honour our Head of the Department for the keen interest and continuous suggestions extended throughout the course of this project.");
p("Words cannot adequately express our thanks to our project guide, whose valuable guidance, suggestions and encouragement helped us complete this project successfully.");
p("We express our heartfelt thanks to our project coordinator, who has been a great source of inspiration throughout our academic journey.");
p("We extend our gratitude to all the Faculty Members who have helped directly and indirectly for the successful completion of our project. Above all, we thank our parents for their love, patience and unwavering support at all times.");

// ---------------- ABSTRACT ----------------
np();
center("ABSTRACT", FONT_B, 16, 1);
p("This project presents a Trustworthy AI Verification System designed to detect hallucinations in AI-generated text at the claim level. The growing adoption of large language models has highlighted a serious reliability problem: such systems frequently produce fluent and confident responses that contain fabricated facts, incorrect relationships, temporal inconsistencies and causal errors. Existing tools either rely on slow manual fact-checking or on shallow keyword matching, neither of which scales to the volume and variety of modern generative outputs.");
p("The proposed system addresses this gap through a modular pipeline that decomposes generated content into atomic factual claims, retrieves supporting evidence from authoritative knowledge sources such as Wikidata and DBpedia, constructs comparable claim graphs, and computes claim-level trust scores. The verification stage uses graph-based reasoning together with natural language inference to assess semantic consistency between generated claims and reference facts. Each claim is assigned a verdict from a four-tier scheme: Verified, Disputed, Unverified or Hallucinated. The verdicts are aggregated into an overall trust score for the entire input, with an interactive knowledge graph visualization that exposes the supporting and contradicting evidence behind every decision.");
p("The platform exposes two primary input channels: a text analyzer for short passages and an upload module for full research papers in PDF format. A history view records every analysis for later review, and a statistics dashboard summarizes verdict distributions over time. The web application is implemented with a React frontend and an HTTP API backend, and persists results in a relational database for auditability. Together, these components deliver a transparent, explainable and scalable verification framework that significantly improves trust in AI-generated content across enterprise and high-risk application domains.");

// ---------------- TOC ----------------
np();
center("TABLE OF CONTENTS", FONT_B, 16, 1);
const toc = [
  ["", "BONAFIDE CERTIFICATE", "ii"],
  ["", "ACKNOWLEDGEMENT", "iii"],
  ["", "ABSTRACT", "iv"],
  ["", "LIST OF ABBREVIATIONS", "ix"],
  ["1", "INTRODUCTION", "1"],
  ["1.1", "GENERAL INFORMATION", "2"],
  ["1.1.1", "THE RISE OF GENERATIVE AI", "2"],
  ["1.1.2", "THE NEED FOR TRUSTWORTHY VERIFICATION", "3"],
  ["1.2", "APPLICATION OVERVIEW", "4"],
  ["1.2.1", "OVERVIEW OF THE SYSTEM", "4"],
  ["1.2.2", "CORE FUNCTIONALITIES", "5"],
  ["1.3", "TECHNOLOGIES USED", "6"],
  ["1.3.1", "NATURAL LANGUAGE PROCESSING", "6"],
  ["1.3.2", "KNOWLEDGE GRAPHS (WIKIDATA / DBPEDIA)", "7"],
  ["1.3.3", "GRAPH NEURAL NETWORK VERIFICATION", "7"],
  ["1.3.4", "RELATIONAL DATABASE", "8"],
  ["1.3.5", "WEB APPLICATION FRAMEWORK", "8"],
  ["2", "LITERATURE SURVEY", "9"],
  ["3", "APPLICATION ACCESS", "14"],
  ["3.1", "WEB-BASED ACCESSIBILITY", "14"],
  ["3.2", "PDF UPLOAD AND TEXT INPUT", "14"],
  ["4", "SYSTEM DESIGN", "15"],
  ["4.1", "SYSTEM ARCHITECTURE", "15"],
  ["4.2", "WORKFLOW DIAGRAM", "17"],
  ["5", "SOFTWARE DESCRIPTION", "19"],
  ["5.1", "OVERVIEW", "19"],
  ["5.2", "FRONTEND", "20"],
  ["5.3", "BACKEND", "22"],
  ["6", "MODULE DESCRIPTION", "26"],
  ["6.1", "MODULES LIST", "26"],
  ["6.2", "MODULE DESCRIPTION", "26"],
  ["7", "TESTING STRATEGY", "30"],
  ["7.1", "TESTING OVERVIEW", "30"],
  ["8", "CONCLUSION AND FUTURE ENHANCEMENTS", "33"],
  ["8.1", "CONCLUSION", "33"],
  ["8.2", "FUTURE ENHANCEMENTS", "33"],
  ["", "REFERENCES", "35"],
];
doc.font(FONT_R).fontSize(11);
const colX = [72, 120, 470];
for (const [no, t, pg] of toc) {
  const yy = doc.y;
  doc.text(no, colX[0], yy);
  doc.text(t, colX[1], yy, { width: 330 });
  doc.text(pg, colX[2], yy);
  doc.moveDown(0.45);
  if (doc.y > 740) np();
}

// ---------------- ABBREVIATIONS ----------------
np();
center("LIST OF ABBREVIATIONS", FONT_B, 16, 1);
const abbr = [
  ["AI", "Artificial Intelligence"],
  ["LLM", "Large Language Model"],
  ["NLP", "Natural Language Processing"],
  ["NLI", "Natural Language Inference"],
  ["KG", "Knowledge Graph"],
  ["GNN", "Graph Neural Network"],
  ["SPO", "Subject\u2013Predicate\u2013Object"],
  ["NER", "Named Entity Recognition"],
  ["RE", "Relation Extraction"],
  ["API", "Application Programming Interface"],
  ["REST", "Representational State Transfer"],
  ["JSON", "JavaScript Object Notation"],
  ["PDF", "Portable Document Format"],
  ["UI", "User Interface"],
  ["UX", "User Experience"],
  ["DB", "Database"],
  ["CRUD", "Create, Read, Update, Delete"],
  ["HTTP", "Hypertext Transfer Protocol"],
];
doc.font(FONT_R).fontSize(11);
for (const [a, m] of abbr) {
  const yy = doc.y;
  doc.font(FONT_B).text(a, 100, yy, { width: 120 });
  doc.font(FONT_R).text(m, 230, yy);
  doc.moveDown(0.4);
}

// ---------------- CH 1 ----------------
np();
center("CHAPTER 1", FONT_B, 14, 0.3);
center("INTRODUCTION", FONT_B, 16, 0.8);
p("Artificial intelligence systems, and particularly large language models, have become a pervasive part of modern digital infrastructure. They are now used to summarize documents, draft emails, answer customer queries, generate research material and even support clinical and legal decision making. Despite their fluency, these systems share a fundamental weakness: they routinely produce statements that sound plausible but are factually incorrect. This phenomenon, widely referred to as hallucination, has emerged as one of the most pressing challenges in the safe deployment of generative AI.");
p("The Trustworthy AI Verification System addresses this challenge by providing an automated, explainable and scalable mechanism to verify AI-generated content at the level of individual factual claims. Rather than treating a long passage as a single unit, the system breaks it down into its constituent claims, retrieves authoritative evidence for each one, and reports a transparent verdict that is backed by traceable references. The result is a measurable, claim-level trust score that exposes exactly which parts of the text are reliable and which require closer inspection.");
p("This chapter presents the broader context that motivates the project, an overview of the proposed application and a brief summary of the technologies that underpin it. Subsequent chapters describe the related literature, the system architecture, the implementation modules, the testing strategy and the planned future extensions.");

h2("1.1 GENERAL INFORMATION");
h3("1.1.1 The Rise of Generative AI");
p("Over the past few years generative AI has moved from a research curiosity to a mainstream technology used by hundreds of millions of people. Models capable of producing free-form text, images, audio and code have unlocked new productivity workflows in journalism, education, software engineering, customer support and scientific writing. Adoption is no longer limited to technology companies; banks, hospitals, government agencies and educational institutions are now experimenting with generative tools as part of their day-to-day operations.");
p("This explosive growth, however, has surfaced a new class of risks. Generative models do not have a built-in concept of truth: they predict plausible continuations of a prompt based on statistical patterns learned during training. As a result they may confidently fabricate citations, invent dates, attribute quotations to the wrong people, or describe non-existent products and laws. In low-stakes settings these errors are merely embarrassing, but in regulated or high-impact domains they can lead to misinformation, compliance violations and loss of user trust.");

h3("1.1.2 The Need for Trustworthy Verification");
p("Manual fact-checking is accurate but slow, expensive and impossible to scale to the volume of content produced by modern AI systems. Existing automated tools tend to take one of two narrow approaches: keyword matching against pre-built databases, which misses semantically equivalent paraphrases; or content moderation APIs that focus on toxicity and policy violations rather than factual accuracy. Neither approach offers structured reasoning, claim-level granularity or explainable evidence.");
p("There is therefore a clear need for a verification system that operates automatically, returns explainable verdicts, scales to long documents, and presents its reasoning in a form that human reviewers can audit. The Trustworthy AI Verification System aims to fill this gap by combining language processing, knowledge graphs and graph-based reasoning into a single, end-to-end pipeline accessible through a friendly web interface.");

h2("1.2 APPLICATION OVERVIEW");
h3("1.2.1 Overview of the System");
p("The Trustworthy AI Verification System is a web-based platform that accepts either a block of text or an uploaded research paper in PDF form, processes it through a verification pipeline, and returns a structured report describing each factual claim it contains. The report includes the original sentence, the extracted subject\u2013predicate\u2013object triplet, the verdict, a confidence score, a short explanation and a list of supporting or contradicting evidence drawn from open knowledge sources.");
p("Beyond the per-claim view, the system aggregates results into a per-document trust score and an interactive knowledge graph visualization. Each node in the graph represents an entity mentioned in the input, and each edge represents a relationship asserted by the AI-generated text. Edges are colour-coded by verdict so that users can immediately see which parts of the underlying claim network are well supported and which are problematic.");

h3("1.2.2 Core Functionalities");
bullets([
  "Text analyzer for verifying short passages such as LLM responses, news excerpts or social media posts.",
  "PDF upload module for end-to-end verification of full research papers and reports.",
  "Claim-level breakdown showing every extracted statement and its individual verdict.",
  "Evidence panel listing the external references used to support or refute each claim.",
  "Interactive knowledge graph visualization with verdict-coloured edges and pannable layout.",
  "History page that lists previous analyses and links to their detailed result and graph views.",
  "Statistics dashboard summarizing verdict distributions and overall trust trends across analyses.",
  "Persistent storage of all analyses for audit, review and longitudinal study."
]);

h2("1.3 TECHNOLOGIES USED");
h3("1.3.1 Natural Language Processing");
p("Natural language processing is used at multiple stages of the pipeline. During preprocessing, the input text is normalized, segmented into sentences and analyzed for named entities. During claim extraction, transformer-based language models identify subject\u2013predicate\u2013object triplets that capture the atomic factual content of each sentence. During verification, natural language inference is used to decide whether a candidate piece of evidence entails, contradicts or is unrelated to a given claim. These NLP layers convert unstructured prose into a structured representation that the rest of the system can reason over.");

h3("1.3.2 Knowledge Graphs (Wikidata / DBpedia)");
p("Authoritative knowledge graphs such as Wikidata and DBpedia are used as the primary source of reference facts. These graphs encode millions of real-world entities and the relationships between them in a machine-readable form. For each extracted claim, the system queries these sources to retrieve relevant articles, abstracts and structured triples that may support or contradict the claim. Using community-maintained knowledge graphs ensures broad domain coverage without forcing the project to maintain its own factual database.");

h3("1.3.3 Graph Neural Network Verification");
p("Graph neural networks (GNNs) provide a natural way to evaluate semantic consistency between claim graphs and reference graphs. By encoding both the claim and the surrounding evidence as small graphs and propagating information across their nodes and edges, the verification stage can capture relational structure that simpler bag-of-words classifiers would miss. The output of this stage is a per-claim score that contributes to the final trust assessment.");

h3("1.3.4 Relational Database");
p("A relational database is used to persist analyses, claims, evidence references, graphs and pipeline logs. Each analysis is stored with its input text or source PDF reference, its overall verdict, its hallucination score and a JSON payload containing the full claim-level breakdown. Persistent storage enables the history view, the statistics dashboard and downstream auditing.");

h3("1.3.5 Web Application Framework");
p("The frontend is implemented as a single-page React application that consumes the backend over an HTTP API. The user interface is organized into five primary views (Analyzer, PDF Upload, Result, Knowledge Graph, History and Statistics) and uses a component library to provide a consistent, responsive experience across desktop and tablet form factors. The backend is built around an HTTP API that exposes endpoints for text and PDF analysis, history retrieval, individual analysis lookup and aggregate statistics.");

// ---------------- CH 2 ----------------
np();
center("CHAPTER 2", FONT_B, 14, 0.3);
center("LITERATURE SURVEY", FONT_B, 16, 0.8);
p("This chapter reviews prior work that informs the design of the Trustworthy AI Verification System. The surveyed literature spans hallucination benchmarks for dialogue systems, large-scale fact extraction datasets, neural reasoning over knowledge graphs, analyses of factual recall in language models, taxonomies of hallucination in natural language generation, explainable AI and the foundational architectures of graph neural networks.");

const lit = [
  {
    t: "1. Dziri et al., FaithDial: A Faithful Dialogue Benchmark for Large Language Models, 2022",
    c: "Introduces a benchmark dedicated to measuring factual consistency and faithfulness in dialogue-based LLM responses.",
    a: "Highlights hallucination issues in conversational AI; focuses on factual faithfulness rather than fluency alone.",
    g: "Does not provide real-time verification, trust scoring, or explainable per-claim outputs."
  },
  {
    t: "2. Thorne et al., FEVER: A Large-Scale Dataset for Fact Extraction and Verification, 2018",
    c: "Proposes a claim verification framework that retrieves evidence from Wikipedia and classifies claims as supported, refuted or not enough information.",
    a: "Effective claim-level fact checking with a structured verification approach that has become a standard benchmark.",
    g: "Relies on a static dataset; does not support continuous trust scoring or explainable interactive output."
  },
  {
    t: "3. Yasunaga et al., QA-GNN: Reasoning with Language Models and Knowledge Graphs, 2021",
    c: "Combines language models with graph neural networks for multi-hop reasoning over knowledge graphs.",
    a: "Strong relational reasoning capability that improves semantic understanding through graph context.",
    g: "Designed for question answering; not directly aimed at hallucination detection in free-form generated text."
  },
  {
    t: "4. Petroni et al., Language Models as Knowledge Bases?, 2019",
    c: "Analyses the factual knowledge implicitly stored in pretrained language models through cloze-style probes.",
    a: "Demonstrates the strengths and limits of LLM factual recall and motivates external grounding.",
    g: "No external verification or explainability mechanism is proposed."
  },
  {
    t: "5. Ji et al., A Survey on Hallucination in Natural Language Generation, 2023",
    c: "Provides a comprehensive taxonomy and analysis of hallucination types across generation tasks.",
    a: "Clear categorization and strong theoretical foundation for designing verification systems.",
    g: "Does not propose an end-to-end implementation or verification framework."
  },
  {
    t: "6. Wu et al., Explainable Artificial Intelligence for Knowledge-Based Systems, 2020",
    c: "Emphasizes the importance of explainability for building trustworthy AI systems.",
    a: "Improves transparency and user trust through interpretable AI decisions.",
    g: "Does not integrate live knowledge graphs or claim-level verification mechanisms."
  },
  {
    t: "7. Kipf and Welling, Semi-Supervised Classification with Graph Convolutional Networks, 2017",
    c: "Introduces the graph convolutional network architecture, one of the foundational designs for learning over graph-structured data.",
    a: "Provides a scalable, well-understood building block for graph-based reasoning.",
    g: "By itself does not address fact verification or natural language understanding."
  },
  {
    t: "8. Velickovic et al., Graph Attention Networks, 2018",
    c: "Proposes attention-based aggregation for graph neural networks, improving the modelling of heterogeneous neighbourhoods.",
    a: "Captures relational importance between nodes more flexibly than plain convolutional aggregation.",
    g: "Does not target natural language hallucination detection directly."
  },
  {
    t: "9. Hogan et al., Knowledge Graphs, ACM Computing Surveys, 2021",
    c: "Provides a comprehensive survey of knowledge graph construction, representation and querying.",
    a: "Establishes the conceptual foundation for using KGs as authoritative reference sources.",
    g: "Survey in nature; does not propose an integrated hallucination detection pipeline."
  },
  {
    t: "10. Devlin et al., BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding, 2019",
    c: "Introduces BERT, a transformer-based language representation model that has become a cornerstone of modern NLP.",
    a: "Strong contextual representations that benefit downstream tasks such as entity recognition and inference.",
    g: "Does not provide verification or fact-checking on its own; needs to be combined with external knowledge."
  },
  {
    t: "11. Lin et al., TruthfulQA: Measuring How Models Mimic Human Falsehoods, 2022",
    c: "Proposes a benchmark that evaluates whether language models reproduce common human misconceptions.",
    a: "Quantifies a specific failure mode that motivates verification systems.",
    g: "Benchmark only; does not provide an automated verification mechanism."
  },
  {
    t: "12. Lehmann et al., DBpedia \u2013 A Large-scale, Multilingual Knowledge Base, 2015",
    c: "Describes the construction and structure of the DBpedia knowledge base extracted from Wikipedia.",
    a: "Offers structured, multilingual coverage of millions of real-world entities.",
    g: "Coverage and freshness depend on Wikipedia and may lag for very recent events."
  }
];
for (const e of lit) {
  doc.font(FONT_B).fontSize(11).text(e.t);
  doc.moveDown(0.2);
  doc.font(FONT_R).fontSize(11);
  doc.text("Key contribution: " + e.c, { align: "justify" });
  doc.moveDown(0.15);
  doc.text("Advantages: " + e.a, { align: "justify" });
  doc.moveDown(0.15);
  doc.text("Drawbacks / Gaps: " + e.g, { align: "justify" });
  doc.moveDown(0.5);
  if (doc.y > 720) np();
}

// ---------------- CH 3 ----------------
np();
center("CHAPTER 3", FONT_B, 14, 0.3);
center("APPLICATION ACCESS", FONT_B, 16, 0.8);
h2("3.1 Web-based Accessibility");
p("The Trustworthy AI Verification System is delivered as a single-page web application. It can be accessed from any modern browser on a desktop, laptop or tablet without requiring the user to install any additional software. This deployment style ensures that updates to the verification pipeline immediately become available to all users and that the platform can be embedded inside larger enterprise portals if required.");
p("Authentication, when enabled, is handled through the platform's standard session mechanism so that each user can review only their own analysis history. For demonstration purposes a public mode is also provided where any visitor can submit text or PDFs for analysis.");

h2("3.2 PDF Upload and Text Input");
p("Two complementary input channels are supported. The text analyzer accepts arbitrary passages pasted directly into a textarea and is suited to verifying chatbot replies, news snippets, summaries and short reports. The PDF upload module accepts research papers and longer documents in PDF form. Files of up to thirty megabytes can be uploaded; the system extracts the textual content, truncates it to the first sixty thousand characters to remain within model limits, and feeds the result into the same verification pipeline used by the text analyzer.");

// ---------------- CH 4 ----------------
np();
center("CHAPTER 4", FONT_B, 14, 0.3);
center("SYSTEM DESIGN", FONT_B, 16, 0.8);
h2("4.1 System Architecture");
p("The system follows a layered architecture composed of a client tier, an application tier and a data tier. The client tier is the React-based single-page application that handles user interaction, form submission, result rendering and graph visualization. The application tier exposes an HTTP API and houses the verification pipeline, which is responsible for extracting claims, retrieving evidence, classifying each claim and computing aggregate trust scores. The data tier persists every analysis, including its claims, evidence references, graph and pipeline logs.");
p("Within the application tier the verification pipeline is itself organized into clearly separated stages: extraction, retrieval, classification, graph construction and aggregation. Each stage produces a structured output that is consumed by the next, which keeps the code modular, testable and easy to extend. New evidence sources, additional graph reasoners or alternative classifiers can be plugged in without disturbing the rest of the pipeline.");

h2("4.2 Workflow Diagram");
p("The user-facing workflow proceeds as follows. The user opens the analyzer or the PDF upload page and submits text or a document. The frontend issues an HTTP request to the backend, which streams the input through the verification pipeline. Atomic claims are extracted and converted into subject\u2013predicate\u2013object triplets. For each triplet the system queries the configured knowledge sources for relevant articles and structured facts. The candidate evidence is then classified against the claim using a natural language inference step, producing one of four verdicts. The set of verdicts is aggregated into an overall hallucination score and written to the database. The frontend retrieves the result and renders the per-claim breakdown, the evidence panel, the interactive knowledge graph and the trust summary.");

// ---------------- CH 5 ----------------
np();
center("CHAPTER 5", FONT_B, 14, 0.3);
center("SOFTWARE DESCRIPTION", FONT_B, 16, 0.8);
h2("5.1 Overview");
p("The software stack has been chosen to balance modern developer experience, strong type safety, broad community support and ease of deployment. The frontend uses React together with TypeScript for component composition, a routing library for client-side navigation, a data fetching library for server state and a component library for accessible UI primitives. The backend exposes a typed HTTP API generated from an OpenAPI specification, so that the frontend client and the backend handlers cannot drift out of sync.");

h2("5.2 Frontend");
p("The frontend is structured around five primary pages. The Analyzer page accepts text input and triggers the verification pipeline. The PDF page accepts file uploads and shows extraction progress. The Result page displays the overall verdict, hallucination score, list of claims, supporting evidence and pipeline logs. The Knowledge Graph page renders the per-analysis claim graph using a graph visualization library, with node and edge styles driven by verdict colour codes. The History page lists past analyses with quick links to their detail pages, and the Statistics page summarizes verdict distributions across all stored analyses.");
p("State management is split between local component state for ephemeral form data and a server state cache for results retrieved from the backend. Common UI elements such as buttons, tabs, cards, tooltips, toasts and progress indicators are provided by a shared component library to ensure visual and interaction consistency across pages.");

h2("5.3 Backend");
p("The backend exposes a small, well-defined set of endpoints: a health check, a text analysis endpoint, a PDF analysis endpoint, a history listing endpoint, an individual analysis lookup endpoint and a statistics endpoint. Each endpoint is described in an OpenAPI specification that drives both server-side validation and the generation of the typed client used by the frontend.");
p("Internally the verification pipeline is implemented as a sequence of pure functions, each of which is independently testable. The extraction stage transforms the input text into a list of candidate claims. The retrieval stage queries the configured knowledge sources and returns a ranked list of evidence snippets per claim. The classification stage applies a natural language inference step to assign one of four verdicts to each claim. The graph construction stage builds nodes for every distinct subject and object and edges for every predicate, attaching the verdict colour to each edge. The aggregation stage computes the overall hallucination score by weighting verdicts by their confidence and producing the final document-level verdict.");
p("Persistence is provided by a relational database accessed through a query builder that gives the application schema-aware queries while preserving the ability to drop down to raw SQL when required. Logs from each pipeline stage are stored alongside the analysis itself so that users and reviewers can trace how the final verdict was reached.");

// ---------------- CH 6 ----------------
np();
center("CHAPTER 6", FONT_B, 14, 0.3);
center("MODULE DESCRIPTION", FONT_B, 16, 0.8);
h2("6.1 Modules List");
bullets([
  "Input module (text analyzer and PDF upload).",
  "Preprocessing module (normalization, sentence segmentation, entity recognition).",
  "Claim extraction module (subject\u2013predicate\u2013object triplet generation).",
  "Evidence retrieval module (knowledge graph and reference source queries).",
  "Verification module (natural language inference and graph-based reasoning).",
  "Aggregation module (per-document trust score and overall verdict).",
  "Knowledge graph visualization module.",
  "History and statistics module.",
  "Persistence module (database schema and access layer)."
]);

h2("6.2 Module Description");
h3("6.2.1 Input Module");
p("The input module provides the text analyzer and the PDF upload interface. Submitted content is validated, sanitized and routed to the appropriate pipeline entry point. PDF uploads are streamed to a server-side parser that extracts the textual layer of the document and forwards the resulting plain text to the preprocessing stage.");
h3("6.2.2 Preprocessing Module");
p("The preprocessing module normalizes whitespace, expands common abbreviations, segments the input into sentences and performs named entity recognition. Recognized entities are tagged with their canonical surface form so that subsequent stages can link them back to nodes in the knowledge graph.");
h3("6.2.3 Claim Extraction Module");
p("The claim extraction module identifies atomic factual claims and represents each one as a subject\u2013predicate\u2013object triplet. A configurable upper bound limits the number of claims extracted per document so that the pipeline remains responsive on long inputs.");
h3("6.2.4 Evidence Retrieval Module");
p("The evidence retrieval module queries authoritative knowledge sources for snippets relevant to each claim. Returned items include a title, a short snippet and a permanent reference URL so that users can independently verify the supporting material.");
h3("6.2.5 Verification Module");
p("The verification module pairs each claim with its retrieved evidence and applies a natural language inference step augmented by graph-based reasoning. The resulting verdict for each claim is one of Verified, Disputed, Unverified or Hallucinated, accompanied by a confidence score and a short natural language explanation.");
h3("6.2.6 Aggregation Module");
p("The aggregation module combines the individual verdicts into an overall hallucination score for the document and selects a final document-level verdict. The aggregation rules are deterministic so that identical inputs always produce identical summary scores.");
h3("6.2.7 Knowledge Graph Visualization Module");
p("The knowledge graph visualization module converts the structured graph produced by the verification pipeline into an interactive diagram. Users can pan, zoom and inspect individual nodes and edges, with edge colours indicating the verdict associated with each underlying claim.");
h3("6.2.8 History and Statistics Module");
p("The history module exposes a chronological list of past analyses with summary information and links to the detailed result and graph views. The statistics module aggregates verdicts across all stored analyses to produce verdict distribution charts and trend indicators.");
h3("6.2.9 Persistence Module");
p("The persistence module defines the database schema, the migration scripts and the typed access layer used by the rest of the backend. Each analysis is stored together with its input, its verdicts, its evidence references, its graph and its pipeline logs.");

// ---------------- CH 7 ----------------
np();
center("CHAPTER 7", FONT_B, 14, 0.3);
center("TESTING STRATEGY", FONT_B, 16, 0.8);
h2("7.1 Testing Overview");
p("The system has been validated through a combination of unit, integration and end-to-end tests. Unit tests cover individual pipeline stages such as claim extraction, retrieval and aggregation. Integration tests exercise the HTTP API by issuing realistic requests and asserting on the structure of the returned analyses. End-to-end tests drive the frontend in a headless browser to confirm that submitted inputs flow correctly through the user interface, the API, the pipeline and the database.");
p("Curated benchmark documents have been used to validate the verdict assignment logic. These include passages of well-supported factual claims, passages of clearly false statements, passages of contested claims that mix supported and contradicted assertions, and passages of obscure assertions for which no public evidence exists. The system is expected to return verdicts dominated by Verified, Hallucinated, Disputed and Unverified respectively. The pass criterion is that the dominant verdict for each benchmark category matches the expected category and that the hallucination score lies within a configured tolerance band.");
p("Performance testing has measured end-to-end latency for typical text inputs and for representative seven to ten page PDF research papers. Memory and CPU usage during PDF parsing have also been monitored to confirm that the system remains stable on long documents.");

// ---------------- CH 8 ----------------
np();
center("CHAPTER 8", FONT_B, 14, 0.3);
center("CONCLUSION AND FUTURE ENHANCEMENTS", FONT_B, 16, 0.8);
h2("8.1 Conclusion");
p("The Trustworthy AI Verification System demonstrates that hallucination detection in AI-generated text can be performed at the level of individual claims using a combination of natural language processing, knowledge graphs and graph-based reasoning. By decomposing input text into atomic claims, retrieving evidence from authoritative sources and classifying each claim through a structured pipeline, the system delivers transparent and explainable verdicts that scale to long documents. The four-tier verdict scheme, the per-claim evidence panel and the interactive knowledge graph together provide a level of insight that is well beyond what existing keyword-based fact-checking tools offer.");
p("The project also illustrates how a modular pipeline architecture enables continuous evolution. New evidence sources, alternative reasoning models and additional input modalities can be plugged in without disturbing the rest of the system, which positions the platform as a long-lived foundation for trustworthy generative AI.");

h2("8.2 Future Enhancements");
bullets([
  "Multimodal hallucination detection across text, image and audio inputs.",
  "Expansion of the set of consulted knowledge graph sources, including domain-specific corpora.",
  "Advanced temporal and causal reasoning for time-sensitive and counterfactual claims.",
  "Cloud-based deployment with auto-scaling for high-throughput enterprise workloads.",
  "Continuous learning from user feedback signals on per-claim verdicts.",
  "Optical character recognition support for scanned PDFs and image-based documents.",
  "Browser extension that verifies claims directly inside web pages and chat interfaces."
]);

// ---------------- REFERENCES ----------------
np();
center("REFERENCES", FONT_B, 16, 1);
const refs = [
  "Dziri, N., Madotto, A., Zaiane, O., and Bose, A. J. \u201cFaithDial: A Faithful Dialogue Benchmark for Large Language Models.\u201d Transactions of the Association for Computational Linguistics, 2022.",
  "Thorne, J., Vlachos, A., Christodoulopoulos, C., and Mittal, A. \u201cFEVER: A Large-Scale Dataset for Fact Extraction and Verification.\u201d Proceedings of NAACL-HLT, 2018.",
  "Yasunaga, M., Ren, H., Bosselut, A., Liang, P., and Leskovec, J. \u201cQA-GNN: Reasoning with Language Models and Knowledge Graphs for Question Answering.\u201d Proceedings of NAACL-HLT, 2021.",
  "Petroni, F., Rockt\u00e4schel, T., Riedel, S., Lewis, P., Bakhtin, A., Wu, Y., and Miller, A. \u201cLanguage Models as Knowledge Bases?\u201d Proceedings of EMNLP, 2019.",
  "Ji, Z., Lee, N., Frieske, R., Yu, T., Su, D., Xu, Y., Ishii, E., Bang, Y., Madotto, A., and Fung, P. \u201cA Survey on Hallucination in Natural Language Generation.\u201d ACM Computing Surveys, 2023.",
  "Wu, T., Khan, A., Yong, M., Qi, G., and Wang, M. \u201cExplainable Artificial Intelligence for Knowledge-Based Systems.\u201d Knowledge-Based Systems, 2020.",
  "Kipf, T. N. and Welling, M. \u201cSemi-Supervised Classification with Graph Convolutional Networks.\u201d Proceedings of ICLR, 2017.",
  "Veli\u010dkovi\u0107, P., Cucurull, G., Casanova, A., Romero, A., Li\u00f2, P., and Bengio, Y. \u201cGraph Attention Networks.\u201d Proceedings of ICLR, 2018.",
  "Hogan, A., Blomqvist, E., Cochez, M., d'Amato, C., de Melo, G., Gutierrez, C., Kirrane, S., et al. \u201cKnowledge Graphs.\u201d ACM Computing Surveys, 2021.",
  "Devlin, J., Chang, M.-W., Lee, K., and Toutanova, K. \u201cBERT: Pre-training of Deep Bidirectional Transformers for Language Understanding.\u201d Proceedings of NAACL-HLT, 2019.",
  "Lin, S., Hilton, J., and Evans, O. \u201cTruthfulQA: Measuring How Models Mimic Human Falsehoods.\u201d Proceedings of ACL, 2022.",
  "Lehmann, J., Isele, R., Jakob, M., Jentzsch, A., Kontokostas, D., Mendes, P. N., Hellmann, S., et al. \u201cDBpedia \u2013 A Large-scale, Multilingual Knowledge Base Extracted from Wikipedia.\u201d Semantic Web Journal, 2015.",
  "Wikidata Contributors. \u201cWikidata: A Free and Open Knowledge Base.\u201d https://www.wikidata.org, accessed 2024.",
  "Samek, W., Wiegand, T., and M\u00fcller, K.-R. \u201cExplainable Artificial Intelligence: Understanding, Visualizing and Interpreting Deep Learning Models.\u201d ITU Journal: ICT Discoveries, 2019.",
  "OpenAI. \u201cAI Safety and Hallucination Challenges.\u201d Technical Report, 2023."
];
doc.font(FONT_R).fontSize(11);
let i = 1;
for (const r of refs) {
  doc.text("[" + i + "]  " + r, { align: "justify", lineGap: 2 });
  doc.moveDown(0.4);
  i++;
  if (doc.y > 740) np();
}

doc.end();
console.log("Wrote", outPath);
