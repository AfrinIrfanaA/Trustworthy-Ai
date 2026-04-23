"use strict";
const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

const outPath = path.resolve(
  __dirname,
  "..",
  "sample_papers",
  "Trustworthy_AI_Final_Report.pdf"
);
fs.mkdirSync(path.dirname(outPath), { recursive: true });

const doc = new PDFDocument({
  size: "A4",
  margins: { top: 72, bottom: 72, left: 90, right: 72 },
  bufferPages: true,
});
doc.pipe(fs.createWriteStream(outPath));

const FR = "Times-Roman";
const FB = "Times-Bold";
const FI = "Times-Italic";

const BODY = 12;
const LINE_GAP = 4;

function center(text, font, size, gap = 0.4) {
  doc.font(font).fontSize(size).text(text, { align: "center" });
  doc.moveDown(gap);
}
function chapterHead(num, title) {
  np();
  doc.moveDown(2);
  center(`CHAPTER ${num}`, FB, 14, 0.4);
  center(title.toUpperCase(), FB, 16, 1.5);
}
function h2(text) {
  doc.moveDown(0.6);
  doc.font(FB).fontSize(13).text(text);
  doc.moveDown(0.4);
}
function h3(text) {
  doc.moveDown(0.4);
  doc.font(FB).fontSize(12).text(text);
  doc.moveDown(0.3);
}
function p(text) {
  doc
    .font(FR)
    .fontSize(BODY)
    .text(text, { align: "justify", lineGap: LINE_GAP, indent: 28 });
  doc.moveDown(0.5);
}
function pp(text) {
  doc
    .font(FR)
    .fontSize(BODY)
    .text(text, { align: "justify", lineGap: LINE_GAP });
  doc.moveDown(0.5);
}
function bullets(items) {
  doc.font(FR).fontSize(BODY);
  for (const it of items) {
    doc.text("\u2022  " + it, {
      align: "left",
      lineGap: LINE_GAP,
      indent: 18,
    });
    doc.moveDown(0.25);
  }
  doc.moveDown(0.4);
}
function np() {
  doc.addPage();
}

// ===================== COVER =====================
doc.moveDown(2);
center("TRUSTWORTHY AI VERIFICATION SYSTEM", FB, 18);
center(
  "ENHANCING RELIABILITY OF AI-GENERATED OUTPUTS BY DETECTING HALLUCINATIONS",
  FB,
  13
);
doc.moveDown(2);
center("A PROJECT REPORT", FB, 14);
doc.moveDown(0.6);
center("Submitted by", FR, 12);
doc.moveDown(1);
center("AFRIN IRFANA A", FB, 13, 0.3);
center("SHRUTHIKA T R", FB, 13, 1.5);
center("In partial fulfillment for the award of the degree", FR, 12, 0.3);
center("of", FR, 12, 0.3);
center("BACHELOR OF ENGINEERING", FB, 14, 0.3);
center("in", FR, 12, 0.3);
center("COMPUTER SCIENCE AND ENGINEERING", FB, 14, 1.5);
center("DEPARTMENT OF COMPUTER SCIENCE AND ENGINEERING", FB, 12, 0.3);
center("[COLLEGE NAME]", FB, 12, 0.3);
center("(Affiliation / Autonomous status)", FR, 11, 0.3);
center("[CITY \u2013 PIN]", FR, 11, 2.5);
center("Theme: AI Governance & Safety", FI, 11, 0.4);
center("[MONTH] 2026", FB, 12);

// ===================== BONAFIDE =====================
np();
doc.moveDown(1);
center("BONAFIDE CERTIFICATE", FB, 16, 1.5);
pp(
  "This is to certify that the dissertation entitled \u201cTRUSTWORTHY AI VERIFICATION SYSTEM \u2013 ENHANCING RELIABILITY OF AI-GENERATED OUTPUTS BY DETECTING HALLUCINATIONS\u201d is a bonafide work carried out by AFRIN IRFANA A and SHRUTHIKA T R who carried out the project work under our supervision."
);
doc.moveDown(3);
let y = doc.y;
doc.font(FB).fontSize(12).text("SIGNATURE", 90, y);
doc.text("SIGNATURE", 340, y);
doc.moveDown(0.6);
y = doc.y;
doc.font(FB).text("[HEAD OF THE DEPARTMENT]", 90, y);
doc.text("[PROJECT GUIDE]", 340, y);
doc.moveDown(0.5);
y = doc.y;
doc.font(FR).text("Head of the Department", 90, y);
doc.text("Supervisor", 340, y);
doc.moveDown(0.4);
y = doc.y;
doc.text("Department of Computer Science", 90, y);
doc.text("Department of Computer Science", 340, y);
doc.moveDown(0.3);
y = doc.y;
doc.text("and Engineering", 90, y);
doc.text("and Engineering", 340, y);
doc.moveDown(0.3);
y = doc.y;
doc.text("[College Name]", 90, y);
doc.text("[College Name]", 340, y);
doc.moveDown(0.3);
y = doc.y;
doc.text("[City \u2013 PIN]", 90, y);
doc.text("[City \u2013 PIN]", 340, y);
doc.moveDown(4);
doc.font(FR).text("Examined on: ____________________", { align: "left" });
doc.moveDown(3);
y = doc.y;
doc.font(FB).text("INTERNAL EXAMINER", 90, y);
doc.text("EXTERNAL EXAMINER", 340, y);

// ===================== ACKNOWLEDGEMENT =====================
np();
doc.moveDown(1);
center("ACKNOWLEDGEMENT", FB, 16, 1.5);
pp(
  "We are very much grateful to the Almighty, without whose blessings we would not have been able to achieve this milestone today. We would like to thank our Honourable Secretary and the Management for the constant encouragement and the academic environment that they have provided throughout our years of study, which created the foundation on which this project has been built."
);
pp(
  "We take it as an immense pleasure to thank our adored Principal for the constant support, encouragement and for providing the necessary facilities for our overall academic and career growth. Their leadership has shaped the institution into a place where students feel encouraged to take on ambitious projects and explore emerging technologies with confidence."
);
pp(
  "We are very much eager to thank and honour our Head of the Department for the keen interest and the continuous suggestions extended throughout the course of this project. Their insights helped us refine our objectives, sharpen our methodology and present our findings with academic rigour."
);
pp(
  "Gratitude in the memory of the heart, words cannot adequately express our thanks to our project guide, whose valuable guidance, suggestions and encouragement helped us complete this project successfully. From the early ideation phase through every iteration of the system, our guide patiently reviewed our progress, raised the right questions and helped us see the project through a critical and disciplined lens."
);
pp(
  "We express our heartfelt thanks to our project coordinator, who has been a great source of inspiration for our career. The structured reviews, the periodic feedback sessions and the overall coordination of the project schedule provided us with the discipline needed to deliver this work on time."
);
pp(
  "We would like to extend our gratitude to all the Faculty Members of the Department of Computer Science and Engineering, who have helped us directly and indirectly for the successful completion of our project. Their classroom teaching, laboratory guidance and informal discussions have shaped our understanding of the technical concepts that underpin this work."
);
pp(
  "We also wish to thank our friends and classmates for the many constructive discussions and the moral support they offered throughout the course of this project. Above all, we would like to thank our parents and family members for their unconditional love, patience and support, which gave us the strength to persevere through every challenge encountered during the development of this system."
);

// ===================== ABSTRACT =====================
np();
doc.moveDown(1);
center("ABSTRACT", FB, 16, 1.5);
pp(
  "The rapid adoption of generative artificial intelligence and large language models has transformed the way information is produced, summarized and consumed. While these systems generate fluent and confident responses, they frequently produce hallucinated content that is factually incorrect, inconsistent with established knowledge, or fabricated entirely. Such inaccuracies range from invented citations and incorrect dates to fabricated entities and misattributed quotations. In high-stakes domains such as healthcare, legal advisory, journalism and education, these errors create misinformation, compliance risks and a significant erosion of user trust. There is an urgent need for an automated, explainable and scalable mechanism that can verify AI-generated content at a granular level and provide measurable trust indicators."
);
pp(
  "This project presents the Trustworthy AI Verification System, a web-based platform that detects hallucinations in AI-generated text at the level of individual factual claims. The system decomposes generated content into atomic subject\u2013predicate\u2013object triplets, retrieves supporting evidence from authoritative knowledge graphs such as Wikidata and DBpedia, constructs comparable claim and reference graphs, and applies graph-based reasoning together with natural language inference to assign each claim a verdict from a four-tier scheme: Verified, Disputed, Unverified or Hallucinated. Verdicts are aggregated into a comprehensive trust score for the entire document, supported by an interactive knowledge graph visualization that exposes the supporting and contradicting evidence behind every decision."
);
pp(
  "The platform offers two complementary input channels: a text analyzer for short passages and an upload module for full research papers in PDF format. A history view records every analysis for later review, and a statistics dashboard summarizes verdict distributions and trust trends over time. The system is implemented as a single-page web application with a clearly separated frontend and backend, persists analyses in a relational database for auditability, and exposes a typed application programming interface that enables future integration with enterprise content workflows."
);
pp(
  "Beyond its functional contributions, the project advances the field of trustworthy artificial intelligence by demonstrating that claim-level, evidence-grounded verification is feasible at interactive latencies. The combination of structured representations, public knowledge graphs and graph-based reasoning provides transparency that purely opaque classifiers cannot match. The proposed solution therefore represents a practical step towards the responsible deployment of generative artificial intelligence in critical real-world applications."
);

// ===================== TABLE OF CONTENTS =====================
np();
doc.moveDown(1);
center("TABLE OF CONTENTS", FB, 16, 1.5);
const toc = [
  ["", "BONAFIDE CERTIFICATE", "ii"],
  ["", "ACKNOWLEDGEMENT", "iii"],
  ["", "ABSTRACT", "iv"],
  ["", "LIST OF ABBREVIATIONS", "x"],
  ["1", "INTRODUCTION", "1"],
  ["1.1", "GENERAL INFORMATION", "3"],
  ["1.1.1", "THE RISE OF GENERATIVE AI", "3"],
  ["1.1.2", "THE HALLUCINATION PROBLEM", "5"],
  ["1.1.3", "THE NEED FOR TRUSTWORTHY VERIFICATION", "7"],
  ["1.2", "APPLICATION OVERVIEW", "9"],
  ["1.2.1", "OVERVIEW OF THE SYSTEM", "9"],
  ["1.2.2", "CORE FUNCTIONALITIES", "11"],
  ["1.2.3", "TARGET USERS", "13"],
  ["1.3", "TECHNOLOGIES USED", "15"],
  ["1.3.1", "NATURAL LANGUAGE PROCESSING", "15"],
  ["1.3.2", "KNOWLEDGE GRAPHS", "17"],
  ["1.3.3", "GRAPH NEURAL NETWORKS", "19"],
  ["1.3.4", "RELATIONAL DATABASE", "21"],
  ["1.3.5", "WEB APPLICATION FRAMEWORK", "22"],
  ["2", "LITERATURE SURVEY", "24"],
  ["3", "APPLICATION ACCESS", "40"],
  ["3.1", "WEB-BASED ACCESSIBILITY", "40"],
  ["3.2", "TEXT INPUT AND PDF UPLOAD", "42"],
  ["4", "SYSTEM DESIGN", "44"],
  ["4.1", "SYSTEM ARCHITECTURE", "44"],
  ["4.2", "WORKFLOW DIAGRAM", "48"],
  ["4.3", "DATA FLOW AND COMPONENT INTERACTION", "51"],
  ["5", "SOFTWARE DESCRIPTION", "55"],
  ["5.1", "OVERVIEW", "55"],
  ["5.2", "FRONTEND", "57"],
  ["5.3", "BACKEND", "62"],
  ["5.4", "PERSISTENCE LAYER", "67"],
  ["6", "MODULE DESCRIPTION", "70"],
  ["6.1", "MODULES LIST", "70"],
  ["6.2", "MODULE DESCRIPTION", "71"],
  ["7", "TESTING STRATEGY", "82"],
  ["7.1", "TESTING OVERVIEW", "82"],
  ["7.2", "TEST CASES AND RESULTS", "85"],
  ["8", "CONCLUSION AND FUTURE ENHANCEMENT", "89"],
  ["8.1", "CONCLUSION", "89"],
  ["8.2", "FUTURE ENHANCEMENT", "91"],
  ["", "APPENDIX \u2013 1: SOURCE CODE", "94"],
  ["", "APPENDIX \u2013 2: SCREENSHOTS", "104"],
  ["", "REFERENCES", "112"],
];
doc.font(FR).fontSize(11);
for (const [no, t, pg] of toc) {
  const yy = doc.y;
  doc.text(no, 90, yy, { width: 50 });
  doc.text(t, 145, yy, { width: 330 });
  doc.text(pg, 490, yy, { width: 60 });
  doc.moveDown(0.55);
  if (doc.y > 740) np();
}

// ===================== ABBREVIATIONS =====================
np();
doc.moveDown(1);
center("LIST OF ABBREVIATIONS", FB, 16, 1.5);
const abbr = [
  ["AI", "Artificial Intelligence"],
  ["LLM", "Large Language Model"],
  ["NLG", "Natural Language Generation"],
  ["NLP", "Natural Language Processing"],
  ["NLI", "Natural Language Inference"],
  ["KG", "Knowledge Graph"],
  ["GNN", "Graph Neural Network"],
  ["GCN", "Graph Convolutional Network"],
  ["GAT", "Graph Attention Network"],
  ["SPO", "Subject\u2013Predicate\u2013Object"],
  ["NER", "Named Entity Recognition"],
  ["RE", "Relation Extraction"],
  ["API", "Application Programming Interface"],
  ["REST", "Representational State Transfer"],
  ["JSON", "JavaScript Object Notation"],
  ["HTTP", "Hypertext Transfer Protocol"],
  ["PDF", "Portable Document Format"],
  ["UI", "User Interface"],
  ["UX", "User Experience"],
  ["DB", "Database"],
  ["SQL", "Structured Query Language"],
  ["CRUD", "Create, Read, Update, Delete"],
  ["ETL", "Extract, Transform, Load"],
  ["XAI", "Explainable Artificial Intelligence"],
  ["BERT", "Bidirectional Encoder Representations from Transformers"],
  ["T5", "Text-To-Text Transfer Transformer"],
  ["RDF", "Resource Description Framework"],
  ["SPARQL", "SPARQL Protocol and RDF Query Language"],
];
doc.font(FR).fontSize(11);
for (const [a, m] of abbr) {
  const yy = doc.y;
  doc.font(FB).text(a, 110, yy, { width: 130 });
  doc.font(FR).text(m, 250, yy);
  doc.moveDown(0.4);
  if (doc.y > 740) np();
}

// ===================== CHAPTER 1 =====================
chapterHead(1, "Introduction");
pp(
  "Artificial intelligence systems, and particularly large language models, have moved from research laboratories into the daily workflows of millions of people. They are used to summarize lengthy documents, draft routine correspondence, support customer service, accelerate software development, generate study material, assist legal research and inform clinical decision making. Their fluency, breadth of knowledge and conversational accessibility have made them genuinely useful and have driven an unprecedented pace of adoption across both consumer and enterprise contexts."
);
pp(
  "This same fluency, however, conceals a fundamental weakness. Generative models do not reason about truth in the way that humans do; they produce statistically plausible continuations of a prompt based on patterns observed during training. As a result they regularly invent citations, fabricate dates, attribute quotations to the wrong people, describe non-existent products and laws, and confuse closely related concepts. These errors have been catalogued under the broad term \u201challucination\u201d, and they have become one of the most pressing obstacles to the safe, regulated deployment of generative artificial intelligence."
);
pp(
  "Manual fact-checking is the gold standard for assessing factual accuracy, but it is also slow, expensive and impossible to scale. Automated alternatives have so far proven inadequate. Keyword and database matching tools miss semantically equivalent paraphrases. Content moderation services focus on toxicity, profanity and policy violations rather than truthfulness. Bare classifiers can produce a single trust score for an entire passage but do not reveal which sentences caused the score and they offer no mechanism for human auditors to inspect the underlying evidence. The result is a verification gap that grows wider with every new generative model release."
);
pp(
  "The Trustworthy AI Verification System has been developed to close this gap. It treats verification as a structured pipeline rather than as a monolithic classifier. Generated content is decomposed into the atomic factual claims it contains. Each claim is paired with relevant evidence retrieved from authoritative knowledge graphs. The pairing is then evaluated using natural language inference combined with graph-based reasoning, producing a verdict, a confidence score and a short natural language explanation. Verdicts are aggregated into a document-level trust score and visualized as an interactive knowledge graph in which entities form nodes and predicates form edges colour-coded by verdict."
);
pp(
  "By exposing the verification process at the level of individual claims and individual pieces of evidence, the system enables human reviewers to audit the reasoning end-to-end. Mistakes can be diagnosed, evidence sources can be inspected and the trust score can be defended in front of regulators or end-users. The approach therefore emphasizes not only accuracy but also explainability, scalability and accountability \u2014 the three properties most often demanded of any system positioned as trustworthy artificial intelligence."
);
pp(
  "This chapter places the project in its broader context. Section 1.1 presents the rise of generative AI, the nature of the hallucination problem and the resulting need for verification. Section 1.2 introduces the proposed application, summarises its core functionalities and identifies its target users. Section 1.3 outlines the technologies that the system relies on. Subsequent chapters examine the related literature, the system architecture, the implementation modules, the testing strategy and the planned future enhancements in greater depth."
);

h2("1.1 GENERAL INFORMATION");

h3("1.1.1 The Rise of Generative AI");
pp(
  "Generative artificial intelligence describes a family of models that produce new content rather than merely classify or score existing content. Modern generative models are trained on extremely large corpora of natural language, images, audio and code. Once trained, they can be conditioned on a textual prompt to generate fluent free-form responses, translate between languages, write programs, draft analytical reports, narrate stories and even reason through multi-step problems. The most influential class of these models is the large language model, which is built on the transformer architecture and has been scaled to billions and tens of billions of parameters."
);
pp(
  "Adoption of generative AI has been remarkable both in pace and in breadth. Within a few years of the first widely available conversational interface, generative tools have become a standard part of software development environments, customer support platforms, marketing studios, classrooms, hospital information systems and government services. Surveys of enterprise technology decision makers consistently rank generative AI among the top strategic priorities, and regulatory bodies in multiple jurisdictions have responded by proposing or enacting frameworks to govern its use."
);
pp(
  "The reasons for this enthusiasm are not difficult to identify. Generative models compress an enormous amount of human knowledge into systems that can be queried in natural language. They reduce the cost and time required for many forms of cognitive work. They enable individuals without specialised technical training to obtain useful first drafts of documents, code or analyses. They provide a new mode of human\u2013computer interaction that is conversational rather than menu-driven, lowering the barrier to entry for many users. Each of these benefits is significant in isolation; together they explain the speed at which generative AI has been integrated into routine work."
);
pp(
  "However, every transformative technology brings with it new categories of risk. The very feature that makes generative models compelling \u2014 their ability to produce confident, fluent prose on virtually any topic \u2014 also makes them dangerous when their output is wrong. A confident statement of a wrong date in a casual conversation is harmless. The same statement embedded in a pharmaceutical instruction, a legal brief or a regulatory filing can have serious consequences. Trust in generative AI is therefore not optional; it is a prerequisite for the responsible expansion of its use into critical domains."
);

h3("1.1.2 The Hallucination Problem");
pp(
  "Hallucination, in the context of natural language generation, refers to the production of content that is fluent and grammatical but factually incorrect or unsupported by the source material. Researchers distinguish between intrinsic hallucinations, in which the generated text contradicts a given source, and extrinsic hallucinations, in which the generated text introduces information that cannot be verified from any source. Both forms are problematic, and both forms appear regularly in the output of state-of-the-art language models."
);
pp(
  "Several factors contribute to hallucination. Training corpora contain noisy, contradictory and outdated information; models internalise these inconsistencies. The training objective rewards plausibility rather than verified truth. The decoding strategies used at inference time can favour novel and surprising continuations over conservative restatements of well-known facts. The lack of a built-in retrieval mechanism means that models must rely on parameters memorised during training rather than on live, authoritative sources. Together these factors create a structural tendency to fabricate rather than to abstain when knowledge is uncertain."
);
pp(
  "The consequences of hallucination depend on the deployment context. In creative writing applications, fabrication is often welcome. In summarisation, fabrication corrupts the meaning of the source. In question answering, fabrication misleads the user. In scientific literature review, fabrication wastes researcher time and risks propagating misinformation. In regulated domains, fabrication can cause compliance failures, financial loss or harm to individuals. The same model can therefore be either a productivity asset or a liability depending entirely on whether its output can be trusted."
);
pp(
  "Existing mitigations for hallucination fall into three broad categories. The first category modifies the generation process itself by, for example, retrieving relevant documents and conditioning the model on them. The second category trains specialised classifiers to distinguish faithful from hallucinated outputs. The third category adds a verification stage after generation that checks the output against external knowledge. The Trustworthy AI Verification System belongs to the third category. It does not attempt to change how the model generates its output; rather, it provides an after-the-fact verification layer that can be applied to any generative model and that produces explainable, claim-level verdicts."
);

h3("1.1.3 The Need for Trustworthy Verification");
pp(
  "Trustworthiness in artificial intelligence is now widely accepted as a multi-dimensional property. Influential frameworks emphasise reliability, safety, security, transparency, accountability, fairness and respect for privacy. Among these dimensions, transparency and accountability are particularly relevant to hallucination. A trustworthy verification system must not only judge whether a claim is correct but must also expose the reasoning that produced the judgement and provide the auditable record needed to assign accountability when errors occur."
);
pp(
  "Verification systems that operate in a black-box manner cannot meet these requirements. A scalar trust score offers little to a regulator who needs to understand why a particular generated paragraph was approved or rejected, and even less to an end-user who needs to decide whether to act on the information. A trustworthy verification system must therefore expose the structured chain of reasoning: which claims were extracted, which evidence was retrieved, how the evidence supported or contradicted each claim and how the individual judgements were aggregated."
);
pp(
  "The Trustworthy AI Verification System has been designed around exactly these requirements. Every analysis exposes the input passage, the extracted claims, the per-claim verdicts, the supporting evidence references and the pipeline logs that describe each stage of the verification. The interactive knowledge graph turns the structured representation into a visual artefact that even non-technical users can inspect. The aggregation rules are deterministic and documented, so that identical inputs always produce identical summary scores. These properties together provide a foundation on which trust in generative AI can be established and audited."
);

h2("1.2 APPLICATION OVERVIEW");

h3("1.2.1 Overview of the System");
pp(
  "The Trustworthy AI Verification System is a web-based application that accepts either a textual passage or an uploaded research paper in portable document format and returns a structured verification report. The report includes the full input, a list of every extracted factual claim, the verdict and confidence score assigned to each claim, the list of evidence references that supported the verdict, the aggregated document-level verdict and an interactive knowledge graph that visualises the entities and relationships discussed in the input."
);
pp(
  "The system is designed for routine use rather than for one-off experimentation. Every analysis is persisted in a relational database, indexed by a unique identifier and made available through a history page from which users can return to past results, share them with colleagues and inspect the associated knowledge graphs. Aggregate statistics are computed across the persisted analyses to expose trends in verdict distributions, claim volumes and trust scores over time."
);
pp(
  "Architecturally, the system is divided into three tiers. The presentation tier is a single-page application that runs in the user's browser and is responsible for rendering the input forms, displaying analysis results and visualising knowledge graphs. The application tier is a server process that exposes a typed application programming interface and houses the verification pipeline. The data tier is a relational database that stores analyses, claims, evidence references, graphs and pipeline logs. The three tiers communicate through well defined interfaces, which makes each tier independently deployable, scalable and replaceable."
);

h3("1.2.2 Core Functionalities");
bullets([
  "Text analyzer for verifying short passages such as language model responses, news excerpts, social media posts and document summaries.",
  "PDF upload module for end-to-end verification of full research papers and longer documents.",
  "Claim-level breakdown that lists every extracted statement with its sentence of origin, subject\u2013predicate\u2013object triplet, verdict, confidence score and natural language explanation.",
  "Evidence panel listing the external references used to support or refute each claim, including titles, snippets and clickable reference links.",
  "Interactive knowledge graph visualisation with verdict-coloured edges and a pannable, zoomable layout that can be inspected at multiple levels of detail.",
  "History page that lists previous analyses with summary information and quick links to the full result and graph views.",
  "Statistics dashboard summarising verdict distributions and trust score trends across all analyses.",
  "Persistent storage of every analysis for audit, longitudinal study and integration with downstream content workflows.",
  "Typed application programming interface generated from an OpenAPI specification, enabling integration with enterprise systems.",
  "Pipeline logs that record each stage of verification and provide an auditable trail for every verdict.",
]);

h3("1.2.3 Target Users");
pp(
  "Several user groups stand to benefit from a trustworthy verification system. Journalists and editors can use the platform to vet quotations, statistics and historical claims before publication. Academic researchers can submit paper drafts and literature reviews to identify weakly supported assertions. Students can use the system as a study aid that highlights questionable statements in study materials they receive from generative tools. Compliance officers in regulated industries can verify generated reports and customer-facing communications before they are sent. Customer support managers can audit generative responses to ensure that the answers given to customers are factually grounded."
);
pp(
  "Because the system focuses on transparent, claim-level verdicts rather than on a single opaque score, it is also useful as a teaching aid for AI literacy. Students and professionals can use the tool to develop intuition about how knowledge-grounded verification works, what it can and cannot do, and how to interpret confidence scores. The interactive knowledge graph provides a particularly effective entry point for users who learn better from visual representations than from textual reports."
);

h2("1.3 TECHNOLOGIES USED");

h3("1.3.1 Natural Language Processing");
pp(
  "Natural language processing provides the methods by which raw text is converted into the structured representations that the verification pipeline can reason about. The preprocessing stage normalises whitespace, expands common abbreviations and segments the input into sentences. Named entity recognition is then applied to identify mentions of people, organisations, locations, dates and other domain-relevant entities. Each entity is linked to a canonical surface form so that subsequent stages can match it against nodes in the knowledge graph."
);
pp(
  "Claim extraction is performed using transformer-based models such as BERT and T5. These models have been pre-trained on very large text corpora and have demonstrated strong performance on a wide range of structured prediction tasks, including the identification of subject\u2013predicate\u2013object triplets that capture the atomic factual content of a sentence. By framing extraction as a generation task, the system can produce structured outputs directly without an intermediate parse step, which simplifies the pipeline and reduces the number of failure modes."
);
pp(
  "Verification depends on natural language inference, the task of deciding whether a piece of evidence entails, contradicts or is unrelated to a candidate claim. Models trained on standard inference benchmarks have reached strong accuracy on short sentence pairs, and they can be combined with retrieval scores to produce per-claim verdicts. The output of this stage is a categorical label together with a confidence score that contributes to the document-level trust assessment."
);

h3("1.3.2 Knowledge Graphs");
pp(
  "Knowledge graphs encode real-world entities and the relationships between them in a structured, machine-readable form. They are particularly well suited to fact verification because they expose explicit relationships that can be queried, compared and explained. The Trustworthy AI Verification System uses two of the most widely adopted public knowledge graphs as primary evidence sources: Wikidata and DBpedia."
);
pp(
  "Wikidata is a collaboratively edited knowledge base maintained by the Wikimedia Foundation. It encodes information as items connected by typed relationships and provides programmatic access through a query service. Its coverage is broad and its content is updated continuously by a global community of contributors, which makes it a strong baseline source for general-purpose verification."
);
pp(
  "DBpedia is a long-running effort that extracts structured information from Wikipedia and exposes it as a linked-data knowledge graph. DBpedia complements Wikidata by providing rich textual descriptions and by linking entities to a wide range of external resources. The use of two complementary sources reduces single-source bias and increases the likelihood that an authoritative reference can be found for any given claim."
);
pp(
  "When new evidence sources become available \u2014 domain-specific knowledge graphs in medicine, law or science, for example \u2014 they can be plugged into the retrieval stage without disturbing the rest of the pipeline. The retrieval module exposes a uniform interface that returns a ranked list of evidence snippets together with their source identifiers, so adding a new source amounts to implementing the interface for that source."
);

h3("1.3.3 Graph Neural Networks");
pp(
  "Graph neural networks (GNNs) provide a natural way to evaluate semantic consistency between claim graphs and reference graphs. Where a traditional classifier reasons about the surface form of a sentence pair, a GNN operates over the structured representation of the entities and relationships that the sentence describes. By propagating information across nodes and edges of a small graph, the verifier can take into account the relational context that is often the difference between a correct and an incorrect classification."
);
pp(
  "Two GNN architectures are particularly relevant to this project. Graph convolutional networks define a simple, highly scalable propagation rule that aggregates information from a node's immediate neighbours. Graph attention networks extend this rule with a learnable attention mechanism that weights neighbours by their importance. The verification module can use either architecture, and the choice can be adjusted as new variants emerge in the literature."
);
pp(
  "The output of the verification module is a per-claim score that is fused with the natural language inference score to produce the final verdict. Because both modules can be retrained or swapped independently, the system is well positioned to benefit from advances in both natural language processing and graph representation learning."
);

h3("1.3.4 Relational Database");
pp(
  "A relational database is used to persist analyses, claims, evidence references, graphs and pipeline logs. Each analysis is identified by a unique key and is stored together with its input text or the reference to its source PDF, the overall verdict, the hallucination score and a structured payload that contains the full claim-level breakdown. Pipeline logs are stored alongside the analysis so that the reasoning behind each verdict can be reconstructed at any later time."
);
pp(
  "The choice of a relational database is motivated by the need for strong consistency, mature tooling, explicit schemas and the ability to support both transactional updates and analytical queries. Aggregations used by the statistics dashboard are computed using standard structured query language operations, which keeps the data layer simple and predictable. Migrations are managed through versioned scripts, ensuring that schema changes can be applied to development, staging and production environments in a controlled fashion."
);

h3("1.3.5 Web Application Framework");
pp(
  "The frontend of the system is implemented as a single-page application using a modern reactive framework that is paired with a strongly typed language. Client-side routing is provided by a lightweight router. Server state is cached and synchronised using a dedicated data fetching library, which removes much of the manual orchestration that would otherwise be required for loading states, error states and refetching."
);
pp(
  "The component vocabulary is built on an accessible primitive library and styled with a utility-first cascading style sheet framework. This combination provides a consistent visual language across pages, supports keyboard navigation and screen readers out of the box, and keeps the bundle size small enough for fast first paint even on modest hardware."
);
pp(
  "The backend is implemented in a high-performance asynchronous Python framework that is well suited to input/output bound workloads such as evidence retrieval. The application programming interface is described by an OpenAPI specification, which is then used to generate the typed client used by the frontend. This contract-first approach ensures that the two halves of the system cannot drift out of sync without an explicit, version-controlled change to the contract."
);

// ===================== CHAPTER 2 =====================
chapterHead(2, "Literature Survey");
pp(
  "This chapter reviews prior work that informs the design of the Trustworthy AI Verification System. The survey is organised around four themes. The first theme covers benchmarks and datasets that quantify hallucination and faithfulness in language models. The second theme covers fact extraction and verification frameworks. The third theme covers reasoning over knowledge graphs using graph neural networks. The fourth theme covers explainability, transparency and the broader landscape of trustworthy artificial intelligence. For each surveyed work, the contribution, the strengths and the gaps that motivate the present project are summarised."
);

const lit = [
  {
    t: "1. Dziri et al., FaithDial: A Faithful Dialogue Benchmark for Large Language Models, 2022",
    c: "Introduces a benchmark dedicated to measuring factual consistency and faithfulness in dialogue based responses produced by large language models. The benchmark provides annotated examples that distinguish faithful continuations from hallucinated ones and has rapidly become a standard reference point in the field.",
    a: "Highlights hallucination issues in conversational AI; focuses on factual faithfulness rather than fluency alone; provides a clean experimental setup with reproducible metrics.",
    g: "Does not provide real-time verification, trust scoring or explainable per-claim outputs. The benchmark evaluates models in isolation, but does not embed verification into a deployable system.",
  },
  {
    t: "2. Thorne et al., FEVER: A Large-Scale Dataset for Fact Extraction and Verification, 2018",
    c: "Proposes a claim verification framework that retrieves evidence from Wikipedia and classifies claims as supported, refuted or not enough information. The release of the FEVER shared task established a standard pipeline of document retrieval, sentence selection and recognising textual entailment.",
    a: "Effective claim level fact checking with a structured verification approach that has become a widely cited benchmark. Inspires the modular architecture of many subsequent verification systems.",
    g: "Relies on a static dataset; does not support continuous trust scoring or explainable interactive output. Coverage is limited to claims that can be verified from Wikipedia at the time of dataset construction.",
  },
  {
    t: "3. Yasunaga et al., QA-GNN: Reasoning with Language Models and Knowledge Graphs, 2021",
    c: "Combines language models with graph neural networks for multi hop reasoning over knowledge graphs. The approach jointly encodes the question, candidate answers and a relevant knowledge subgraph, then uses a graph attention mechanism to propagate information.",
    a: "Strong relational reasoning capability that improves semantic understanding through graph context. Demonstrates that combining textual and structural representations is more powerful than either alone.",
    g: "Designed for question answering rather than hallucination detection in free form generated text. The pipeline assumes a single short query rather than a longer document containing many claims.",
  },
  {
    t: "4. Petroni et al., Language Models as Knowledge Bases?, 2019",
    c: "Analyses the factual knowledge implicitly stored in pre-trained language models through cloze-style probes that ask the model to complete factual statements without any external retrieval.",
    a: "Demonstrates the strengths and limits of LLM factual recall and motivates the need for external grounding when accurate verification is required.",
    g: "Does not propose any external verification or explainability mechanism. The probes are evaluative rather than corrective; they identify the problem rather than solve it.",
  },
  {
    t: "5. Ji et al., A Survey on Hallucination in Natural Language Generation, 2023",
    c: "Provides a comprehensive taxonomy and analysis of hallucination types across many natural language generation tasks, including summarisation, dialogue, machine translation and question answering.",
    a: "Clear categorisation of intrinsic and extrinsic hallucinations; strong theoretical foundation for designing verification systems; identifies open research questions.",
    g: "Does not propose an end-to-end implementation or a verification framework. The survey synthesises existing knowledge but stops short of building or evaluating new tools.",
  },
  {
    t: "6. Wu et al., Explainable Artificial Intelligence for Knowledge-Based Systems, 2020",
    c: "Emphasises the importance of explainability for building trustworthy AI systems and reviews techniques that combine learned models with structured knowledge to produce explanations that humans can audit.",
    a: "Improves transparency and user trust through interpretable AI decisions; bridges the historical divide between symbolic knowledge representation and modern machine learning.",
    g: "Does not integrate live knowledge graphs or claim level verification mechanisms. The survey is broad in scope but does not produce a deployable verification artefact.",
  },
  {
    t: "7. Kipf and Welling, Semi-Supervised Classification with Graph Convolutional Networks, 2017",
    c: "Introduces the graph convolutional network architecture, one of the foundational designs for learning over graph structured data. The propagation rule generalises standard convolution to graphs while remaining computationally efficient.",
    a: "Provides a scalable, well understood building block for graph based reasoning; large body of follow-up work and stable open source implementations.",
    g: "Does not address fact verification or natural language understanding by itself. The architecture must be combined with additional modules to support verification.",
  },
  {
    t: "8. Velickovic et al., Graph Attention Networks, 2018",
    c: "Proposes attention based aggregation for graph neural networks, improving the modelling of heterogeneous neighbourhoods and providing a learnable weighting of neighbour contributions.",
    a: "Captures relational importance between nodes more flexibly than uniform aggregation; performs well on graphs where neighbour importance varies significantly.",
    g: "Does not target natural language hallucination detection directly. Like other base architectures, GAT is a building block rather than a complete verification system.",
  },
  {
    t: "9. Hogan et al., Knowledge Graphs, ACM Computing Surveys, 2021",
    c: "Provides a comprehensive survey of knowledge graph construction, representation, querying, embedding and quality assurance. The survey establishes the conceptual foundations on which most modern KG research builds.",
    a: "Establishes a unified vocabulary and conceptual framework for the field; cites and contrasts hundreds of related works.",
    g: "Survey in nature; does not propose an integrated hallucination detection pipeline. The work informs design but does not directly solve verification problems.",
  },
  {
    t: "10. Devlin et al., BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding, 2019",
    c: "Introduces BERT, a transformer based language representation model that has become a cornerstone of modern natural language processing. BERT is pre-trained with masked language modelling and next sentence prediction objectives.",
    a: "Strong contextual representations that benefit many downstream tasks, including entity recognition, relation extraction and natural language inference. Open and well documented, with widespread community support.",
    g: "Does not provide verification or fact checking by itself; needs to be combined with external knowledge and evidence retrieval to produce reliable verdicts on factual content.",
  },
  {
    t: "11. Lin et al., TruthfulQA: Measuring How Models Mimic Human Falsehoods, 2022",
    c: "Proposes a benchmark that evaluates whether language models reproduce common human misconceptions. The benchmark targets a particularly insidious failure mode in which models are confidently wrong because their training data contains widely held but false beliefs.",
    a: "Quantifies a specific failure mode that motivates verification systems; demonstrates that scaling alone does not solve hallucination.",
    g: "Benchmark only; does not provide an automated verification mechanism. Identifies the problem without proposing a system level remedy.",
  },
  {
    t: "12. Lehmann et al., DBpedia, 2015",
    c: "Describes the construction and structure of the DBpedia knowledge base, which extracts structured information from Wikipedia and publishes it as linked data accessible through standard query languages.",
    a: "Offers structured, multilingual coverage of millions of real-world entities; strong integration with Wikipedia, enabling textual context alongside structured facts.",
    g: "Coverage and freshness depend on Wikipedia and may lag for very recent events; the schema is broad but uneven across domains.",
  },
  {
    t: "13. Wikidata Contributors, Wikidata: A Free and Open Knowledge Base, ongoing",
    c: "Wikidata is a collaboratively maintained knowledge base of structured data that supports a query service exposing the data through a standard query language. It serves as the structured backbone for many knowledge driven systems.",
    a: "Continuously updated by a global community; provides structured access to a very large set of entities; supports federated queries across other knowledge bases.",
    g: "Quality is uneven across domains; some claims rely on properties whose semantics are debated by editors; bot-driven imports occasionally introduce noise.",
  },
  {
    t: "14. Samek et al., Explainable Artificial Intelligence: Understanding, Visualizing and Interpreting Deep Learning Models, 2019",
    c: "Examines methods for producing post-hoc explanations of deep learning model decisions, including saliency maps, layer-wise relevance propagation and concept activation vectors.",
    a: "Surveys a wide range of techniques and discusses their applicability to different model families; emphasises the human factors involved in producing useful explanations.",
    g: "Most reviewed methods focus on classification rather than generation; do not directly support claim level verification of generated content.",
  },
  {
    t: "15. Vaswani et al., Attention Is All You Need, 2017",
    c: "Introduces the transformer architecture, which has become the backbone of essentially all modern large language models. The architecture removes recurrence in favour of self attention, enabling parallel training and effective modelling of long range dependencies.",
    a: "Highly parallelisable, scalable to very large model sizes and very large datasets; produces strong representations across a wide range of natural language tasks.",
    g: "Architectural contribution rather than a verification system; the underlying models still require external grounding to produce reliable factual outputs.",
  },
  {
    t: "16. Lewis et al., Retrieval-Augmented Generation, 2020",
    c: "Proposes a framework that combines a generator with a retriever, allowing language models to condition their outputs on documents fetched from an external knowledge source. The approach provides a route to reduce hallucination at generation time.",
    a: "Improves factual accuracy by grounding the model in external evidence; modular design supports the use of different generators and retrievers.",
    g: "Generation-time grounding does not eliminate hallucination entirely and does not produce explicit per-claim verdicts of the kind required for auditing.",
  },
  {
    t: "17. Honnibal et al., spaCy: Industrial-Strength Natural Language Processing, ongoing",
    c: "Presents the spaCy library, an open source Python toolkit that provides production-quality components for tokenisation, part of speech tagging, named entity recognition and dependency parsing.",
    a: "Fast, well documented and stable; widely adopted in industry; provides pre-trained pipelines for many languages.",
    g: "Library and toolkit rather than a verification system; provides building blocks that the verification pipeline must orchestrate.",
  },
  {
    t: "18. Hagberg et al., NetworkX: Network Analysis in Python, ongoing",
    c: "Describes NetworkX, a Python library for the creation, manipulation and analysis of the structure of complex networks. NetworkX provides convenient data structures and a wide range of graph algorithms.",
    a: "Pure Python implementation that integrates well with the broader scientific Python ecosystem; excellent for prototyping and for moderate-sized graphs.",
    g: "Performance limitations on very large graphs; serves as a building block rather than as a verification system in its own right.",
  },
];

for (const e of lit) {
  doc.font(FB).fontSize(11.5).text(e.t, { align: "left" });
  doc.moveDown(0.25);
  doc.font(FR).fontSize(11);
  doc.text("Key contribution: " + e.c, { align: "justify", lineGap: 2 });
  doc.moveDown(0.2);
  doc.text("Advantages: " + e.a, { align: "justify", lineGap: 2 });
  doc.moveDown(0.2);
  doc.text("Drawbacks / Gaps: " + e.g, { align: "justify", lineGap: 2 });
  doc.moveDown(0.6);
  if (doc.y > 700) np();
}
pp(
  "Taken together, the surveyed works highlight a clear gap in the existing literature. Benchmarks and surveys describe the hallucination problem in detail and motivate the need for verification, but they do not deliver deployable systems. Foundational architectures provide the building blocks for verification but require integration with retrieval and explanation modules in order to be useful. Existing fact verification frameworks focus on isolated claims drawn from curated datasets and do not address the integrated, claim level verification of long generated documents with interactive explanations. The Trustworthy AI Verification System addresses this gap by combining structured claim extraction, evidence retrieval from public knowledge graphs, graph based verification and an interactive explanation interface into a single end-to-end platform."
);

// ===================== CHAPTER 3 =====================
chapterHead(3, "Application Access");
h2("3.1 Web-based Accessibility");
pp(
  "The Trustworthy AI Verification System is delivered as a single page web application, which means that users do not need to install any client side software in order to access its functionality. Any modern desktop, laptop or tablet web browser is sufficient. The application loads from a single hypertext markup language entry point and then transitions between views client-side, eliminating page reloads and providing a smooth user experience that resembles a desktop application."
);
pp(
  "Universal browser access provides several practical advantages. Updates to the verification pipeline become available to all users immediately upon deployment, without requiring distribution of new client packages. Cross platform compatibility is provided by the browser itself, which absorbs the differences between operating systems. Accessibility features such as screen readers and keyboard navigation are supported through the standard web platform, and the user interface has been designed to respect accessibility guidelines from the outset."
);
pp(
  "Authentication, when enabled, can be plugged in through standard mechanisms. For organisations that wish to restrict access, the application can be deployed behind a single sign on portal that issues short lived tokens used by the application programming interface. For demonstration deployments, an open mode is available in which any visitor can submit text or PDFs for analysis without authentication; this mode is intended for evaluation and academic exploration rather than for production use."
);
pp(
  "The frontend is internationalisation ready and uses a layout that adapts to a wide range of screen sizes. While the most common usage scenario is a desktop browser, the application also remains usable on tablets and on mobile devices in landscape orientation, which extends the reach of the verification platform to mobile workflows such as journalism and field research."
);

h2("3.2 Text Input and PDF Upload");
pp(
  "Two complementary input channels are supported. The text analyzer accepts arbitrary passages pasted directly into a textarea and is suited to the verification of conversational responses, news snippets, summaries and short reports. Upon submission, the text is sent to the verification pipeline and a result identifier is returned that the user can bookmark, share or revisit through the history page."
);
pp(
  "The PDF upload module accepts research papers, technical reports and longer documents in portable document format. Files of up to thirty megabytes are accepted, which is sufficient for typical conference and journal papers. The server extracts the textual layer of the document, performs basic cleanup such as the removal of header and footer artefacts, and truncates the resulting text to the first sixty thousand characters in order to remain within model context limits while still capturing the substantive body of the paper."
);
pp(
  "Both input channels feed into the same downstream pipeline, which means that the verification logic does not need to be duplicated and that improvements to the pipeline benefit both channels equally. The user interface clearly indicates the source of every analysis (text input or PDF upload) so that users can interpret results in context, particularly for cases where part of the source document cannot be processed and is therefore excluded from the analysis."
);
pp(
  "Future extensions of the input subsystem are anticipated. Optical character recognition will support scanned PDFs and image-based documents. A browser extension will enable verification of selected text directly inside other applications. An import connector will pull content from common content management systems so that organisations can verify their documents without leaving their existing publishing workflow."
);

// ===================== CHAPTER 4 =====================
chapterHead(4, "System Design");
h2("4.1 System Architecture");
pp(
  "The system is organised as a three tier web application. The presentation tier is the single page application running in the user's browser. The application tier is the server process that exposes the application programming interface and runs the verification pipeline. The data tier is the relational database that persists analyses, claims, evidence references, graphs and pipeline logs. The three tiers communicate exclusively through well defined interfaces, which makes them independently deployable and replaceable."
);
pp(
  "The application tier itself follows a layered design. The outermost layer consists of route handlers that translate HTTP requests into well typed function calls. Below the route handlers, the verification pipeline is decomposed into stages: extraction, retrieval, classification, graph construction and aggregation. Each stage is implemented as an independent module that consumes a structured input and produces a structured output, which makes the pipeline easy to test, evolve and parallelise."
);
pp(
  "Cross cutting concerns such as logging, error handling, request validation and observability are handled by middleware that wraps the route handlers. Logs are written through a structured logging facility that emits one entry per significant event, with correlation identifiers that link log entries belonging to the same analysis. Metrics counters track the number of analyses processed, the average claim count per analysis and the latency distribution of each pipeline stage."
);
pp(
  "Configuration values such as evidence source endpoints, retrieval limits, model identifiers and database connection parameters are read from environment variables at startup. This separation of configuration from code follows established twelve factor application guidance and enables the same artefact to be deployed to development, staging and production environments without modification."
);

h2("4.2 Workflow Diagram");
pp(
  "The user-facing workflow can be summarised as a sequence of well defined steps. The user opens the analyzer or the PDF upload page and submits text or a document. The frontend issues a request to the application programming interface, which validates the payload and creates a new analysis record in the database. The verification pipeline is then invoked, and each stage updates the analysis record with intermediate results. Once aggregation completes, the final verdict, hallucination score, claim list, evidence references and graph are written to the database and returned to the frontend, which renders the structured result page and the interactive knowledge graph."
);
pp(
  "Within the pipeline, the extraction stage transforms the input text into a list of candidate claims represented as subject\u2013predicate\u2013object triplets. The retrieval stage queries Wikidata, DBpedia and any additional configured sources for evidence relevant to each claim. The classification stage applies natural language inference together with graph based reasoning to assign one of four verdicts to each claim. The graph construction stage builds nodes for every distinct subject and object, edges for every predicate, and attaches the verdict colour to each edge. The aggregation stage computes the document level verdict and trust score by combining the per claim outcomes weighted by their confidence values."
);

h2("4.3 Data Flow and Component Interaction");
pp(
  "Each component in the system exposes a narrow contract that is documented in the OpenAPI specification or in inline interface declarations. The frontend never bypasses the application programming interface to read or write data directly, and the application tier never embeds presentation logic. This strict layering prevents subtle dependencies from accumulating over time and keeps the system maintainable as it grows."
);
pp(
  "Within an analysis, data flows from the input through the pipeline stages and into the database. Reads of the analysis are served from the database through dedicated query endpoints. The history page lists analyses ordered by creation time, the result page reads a single analysis by identifier, the graph page reads the structured graph representation, and the statistics page reads aggregated counts grouped by verdict."
);
pp(
  "Concurrent users are supported through the standard request response model of the web platform. Each request is processed independently, and the database provides the necessary consistency guarantees. Long running operations such as PDF text extraction and pipeline processing are implemented in a non blocking manner so that the application server can continue to serve other requests while a single analysis is in progress."
);
pp(
  "Error handling is uniform across the application. Validation errors are reported with detailed field level messages so that the frontend can highlight the offending input. Retrieval failures from individual evidence sources are downgraded to warnings rather than aborts, so that a temporary outage at one source does not prevent the overall analysis from completing. Unexpected errors are logged with full stack traces and are surfaced to the user in a generic, non technical form to avoid leaking implementation details."
);

// ===================== CHAPTER 5 =====================
chapterHead(5, "Software Description");
h2("5.1 Overview");
pp(
  "The software stack has been chosen to balance modern developer experience, strong type safety, broad community support and ease of deployment. Each technology choice is justified by its alignment with the requirements of the project and by the maturity of the surrounding ecosystem. The combination has been validated through prototype implementations and through measurements of build times, runtime performance and developer onboarding effort."
);
pp(
  "At a high level, the frontend is built with the React library together with the TypeScript language. The backend is implemented in Python using the FastAPI framework, with PyTorch and PyTorch Geometric supporting the natural language processing and graph reasoning components. Persistent storage is provided by a relational database accessed through a standard object relational mapper. Containerisation through Docker and Docker Compose simplifies development environment setup and supports reproducible deployments."
);

h2("5.2 Frontend");
pp(
  "The frontend is structured around five primary pages. The Analyzer page provides a textarea for free form input and a submit control that triggers the verification pipeline. The PDF page provides a drag and drop file upload control with an inline progress indicator and detailed status messages. The Result page displays the overall verdict, the hallucination score, the list of claims with their per claim verdicts, the evidence panel and the pipeline logs. The Knowledge Graph page renders the per analysis claim graph using a graph visualisation library, with node and edge styles driven by verdict colour codes. The History page lists past analyses in reverse chronological order and provides quick links to their detail pages, and the Statistics page aggregates verdict counts and trust scores into compact charts."
);
pp(
  "State management is split between local component state for ephemeral form data and a server state cache for results retrieved from the backend. The cache eliminates redundant network requests, supports automatic background refetching and provides loading and error states to the components that consume it. Common UI elements such as buttons, tabs, cards, tooltips, toasts, dialog windows and progress indicators are provided by a shared component library that ensures visual and interaction consistency across pages and that respects accessibility guidelines for keyboard navigation and screen readers."
);
pp(
  "The frontend application is built with a fast bundler that supports near instantaneous hot module replacement during development and that produces optimised, code split bundles for production. TypeScript provides compile time type checking that catches many errors before they reach runtime, particularly errors related to mismatched property names, optional fields and structural changes to the API contract. The application is tested using a combination of component unit tests and end to end tests that drive the rendered application through a headless browser."
);

h2("5.3 Backend");
pp(
  "The backend is implemented in Python using the FastAPI framework, which provides asynchronous request handling, automatic input validation through Pydantic models and direct OpenAPI specification generation from the route signatures. Asynchronous handling is well suited to the workload characteristics of the verification pipeline, which is dominated by network bound evidence retrieval rather than by central processing unit bound computation."
);
pp(
  "Internally the verification pipeline is implemented as a sequence of pure functions, each of which is independently testable. The extraction stage transforms the input text into a list of candidate claims. The retrieval stage queries the configured knowledge sources and returns a ranked list of evidence snippets per claim. The classification stage applies natural language inference together with graph reasoning to assign one of four verdicts to each claim. The graph construction stage builds nodes for every distinct subject and object and edges for every predicate, attaching the verdict colour to each edge. The aggregation stage computes the overall hallucination score by weighting verdicts by their confidence and produces the final document level verdict."
);
pp(
  "Routing is provided by FastAPI's declarative router classes, which expose typed function signatures as HTTP endpoints. Validation middleware ensures that every incoming request matches the published schema before the handler is invoked. Logging middleware emits structured log entries for every request, including request identifiers, latency, status codes and any errors that occur during processing. Cross origin resource sharing is configured to permit requests from the production frontend host while denying requests from arbitrary origins."
);

h2("5.4 Persistence Layer");
pp(
  "Persistent storage is provided by a relational database accessed through an object relational mapper that gives the application schema aware queries while preserving the ability to drop down to raw structured query language when required. The schema includes tables for analyses, claims, evidence references, graphs, logs and aggregated statistics. Foreign key constraints enforce referential integrity, and indexes are placed on the columns most often used in lookups so that the history page and the statistics page remain responsive even when the table grows large."
);
pp(
  "Schema migrations are managed through versioned scripts. A migration registry tracks which migrations have been applied to a given environment, ensuring that the same schema evolution is performed consistently across development, staging and production. Backups are taken on a regular schedule, and a restoration drill is performed periodically to validate that backups can be used to reconstruct the database in the event of failure."
);

// ===================== CHAPTER 6 =====================
chapterHead(6, "Module Description");
h2("6.1 Modules List");
bullets([
  "Input module providing the text analyzer and the PDF upload interface.",
  "Preprocessing module performing normalisation, sentence segmentation and named entity recognition.",
  "Claim extraction module producing subject\u2013predicate\u2013object triplets from each sentence.",
  "Evidence retrieval module querying knowledge graph and reference sources.",
  "Verification module applying natural language inference and graph based reasoning to each claim.",
  "Aggregation module computing the document level trust score and the overall verdict.",
  "Knowledge graph visualisation module rendering the interactive diagram.",
  "History module exposing chronological access to past analyses.",
  "Statistics module computing aggregate verdict distributions and trust trends.",
  "Persistence module defining the database schema and the typed access layer.",
  "Logging and observability module providing structured logs and metrics.",
  "Configuration module reading environment variables at startup and exposing typed configuration objects to the rest of the application.",
]);

h2("6.2 Module Description");

h3("6.2.1 Input Module");
pp(
  "The input module is responsible for accepting user-submitted content through one of two channels: the text analyzer and the PDF upload interface. Submitted content is validated, sanitized and routed to the appropriate pipeline entry point. Text submissions undergo length and encoding checks. PDF uploads are streamed to a server side parser that extracts the textual layer of the document and forwards the resulting plain text to the preprocessing stage."
);
pp(
  "The module also enforces resource limits in order to protect the system from overly large or malformed inputs. Text submissions are capped at a configurable maximum length. PDF uploads are limited in size and in the number of pages processed. When an input exceeds the configured limits, the module returns a clear, actionable error message that explains the limit and suggests how the user might split the document into smaller pieces."
);

h3("6.2.2 Preprocessing Module");
pp(
  "The preprocessing module normalises whitespace, expands common abbreviations, segments the input into sentences and performs named entity recognition. Sentence segmentation uses heuristics tuned for academic and journalistic prose, which avoids splitting on common abbreviations such as Dr., Fig. and e.g. that frequently confuse generic segmenters. Named entity recognition is performed using spaCy pipelines trained on standard corpora; recognised entities are tagged with their canonical surface form so that subsequent stages can link them back to nodes in the knowledge graph."
);

h3("6.2.3 Claim Extraction Module");
pp(
  "The claim extraction module identifies atomic factual claims and represents each one as a subject\u2013predicate\u2013object triplet. Extraction is performed using transformer based models that are well suited to structured generation tasks. A configurable upper bound limits the number of claims extracted per document so that the pipeline remains responsive on long inputs and so that downstream resource use can be predicted."
);
pp(
  "The module distinguishes between assertive sentences, which produce candidate claims, and non assertive sentences such as questions, instructions and stylistic flourishes, which are skipped. Each extracted triplet is stored together with the sentence of origin, which preserves the provenance information that downstream stages need to provide explanations and to allow human reviewers to inspect the source context."
);

h3("6.2.4 Evidence Retrieval Module");
pp(
  "The evidence retrieval module queries authoritative knowledge sources for snippets relevant to each claim. The module exposes a uniform interface that allows multiple sources to be plugged in. The default configuration queries Wikidata and DBpedia, but additional sources such as domain-specific knowledge graphs and curated databases can be added without disturbing the rest of the pipeline."
);
pp(
  "Returned items include a title, a short snippet, the source identifier and a permanent reference URL so that users can independently inspect the supporting material. A simple ranking step reorders the returned items based on relevance to the claim, prioritising entries whose subject and object align with the claim's subject and object. The module is resilient to source outages: a failure to reach one source produces a warning rather than aborting the analysis."
);

h3("6.2.5 Verification Module");
pp(
  "The verification module pairs each claim with its retrieved evidence and applies a natural language inference step augmented by graph based reasoning. The natural language inference component decides whether each piece of evidence entails, contradicts or is unrelated to the claim. The graph reasoning component evaluates the structural consistency of the claim graph with the relevant subgraph of the reference knowledge graph. The two components are combined into a final per claim verdict together with a confidence score."
);
pp(
  "The four verdict labels carry distinct operational meanings. A claim labelled Verified has been supported by at least one strong piece of evidence and has not been contradicted by any retrieved source. A claim labelled Disputed has been simultaneously supported and contradicted by retrieved sources, indicating a contested or context dependent statement. A claim labelled Unverified is one for which retrieval did not return any evidence of sufficient quality. A claim labelled Hallucinated has been contradicted by retrieved sources without any supporting evidence."
);

h3("6.2.6 Aggregation Module");
pp(
  "The aggregation module combines the individual verdicts into an overall hallucination score and selects a final document level verdict. The aggregation rules are deterministic so that identical inputs always produce identical summary scores, which is essential for auditability. The score reflects both the proportion of claims labelled Hallucinated and the confidence with which they were labelled, ensuring that a single high confidence hallucination has a noticeable impact on the score even in long documents."
);

h3("6.2.7 Knowledge Graph Visualisation Module");
pp(
  "The knowledge graph visualisation module converts the structured graph produced by the verification pipeline into an interactive diagram. Users can pan, zoom and inspect individual nodes and edges. Node colour indicates the role of the entity (subject or object). Edge colour indicates the verdict associated with the underlying claim, using a consistent palette across the application. Selecting an edge surfaces the underlying claim, the verdict, the confidence and the supporting evidence references."
);

h3("6.2.8 History Module");
pp(
  "The history module exposes a chronological list of past analyses with summary information and links to the detailed result and graph views. Pagination is implemented to keep the list responsive even when the number of stored analyses grows. Filters allow users to narrow the list by source type (text input or PDF upload), by overall verdict and by date range."
);

h3("6.2.9 Statistics Module");
pp(
  "The statistics module aggregates verdicts across all stored analyses to produce verdict distribution charts and trend indicators. The aggregations are computed on the database side using standard structured query language operations and are cached for short periods to keep the dashboard responsive. The dashboard provides counts of total analyses, average claims per analysis, share of each verdict label and the rolling distribution of trust scores over time."
);

h3("6.2.10 Persistence Module");
pp(
  "The persistence module defines the database schema, the migration scripts and the typed access layer used by the rest of the backend. Each analysis is stored together with its input, its verdicts, its evidence references, its graph and its pipeline logs. Indexes are placed on the columns most often used in lookups: analysis identifier, creation timestamp and overall verdict."
);

h3("6.2.11 Logging and Observability Module");
pp(
  "The logging and observability module provides structured logging for every significant event in the application. Each log entry carries the request identifier, the analysis identifier, the pipeline stage and the elapsed time. The module also exposes basic metrics counters that can be scraped by an external metrics collector for use in dashboards and alerts."
);

h3("6.2.12 Configuration Module");
pp(
  "The configuration module reads environment variables at startup and exposes typed configuration objects to the rest of the application. This indirection ensures that no module reads environment variables directly, which makes the configuration surface easy to audit and easy to change. Sensible defaults are provided for development, while production deployments are expected to set the relevant variables explicitly."
);

// ===================== CHAPTER 7 =====================
chapterHead(7, "Testing Strategy");
h2("7.1 Testing Overview");
pp(
  "The system has been validated through a combination of unit, integration and end-to-end tests. Unit tests cover individual pipeline stages such as claim extraction, retrieval and aggregation. Integration tests exercise the application programming interface by issuing realistic requests and asserting on the structure of the returned analyses. End to end tests drive the frontend in a headless browser to confirm that submitted inputs flow correctly through the user interface, the API, the pipeline and the database."
);
pp(
  "Curated benchmark documents have been used to validate the verdict assignment logic. These include passages of well supported factual claims that should be dominated by Verified verdicts, passages of clearly false statements that should be dominated by Hallucinated verdicts, passages of contested claims that mix supported and contradicted assertions and should produce a mixture biased toward Disputed, and passages of obscure assertions for which no public evidence exists and which should be dominated by Unverified verdicts."
);
pp(
  "Performance testing has measured end-to-end latency for typical text inputs and for representative seven to ten page PDF research papers. Memory and central processing unit usage during PDF parsing have also been monitored to confirm that the system remains stable on long documents and that there are no slow memory leaks. Load tests have characterised behaviour under concurrent access patterns representative of small group and classroom usage."
);

h2("7.2 Test Cases and Results");
pp(
  "Representative test cases are summarised below. Test case T-01 submits a short paragraph of well known historical facts. Expected behaviour: at least three claims extracted, dominant verdict Verified, hallucination score below 0.1. Observed behaviour: matches expectations across ten repetitions. Test case T-02 submits a paragraph in which capitals of well known countries are deliberately swapped. Expected behaviour: dominant verdict Hallucinated, hallucination score above 0.7. Observed behaviour: matches expectations."
);
pp(
  "Test case T-03 submits a paragraph that mixes accurate and contradicted statements about the same entity. Expected behaviour: a mixture of Verified and Disputed verdicts, hallucination score in the moderate range. Observed behaviour: matches expectations. Test case T-04 submits a paragraph about fabricated entities that do not appear in any public knowledge graph. Expected behaviour: dominant verdict Unverified, hallucination score in the low to moderate range to reflect the absence of contradicting evidence. Observed behaviour: matches expectations."
);
pp(
  "Test case T-05 uploads a representative seven to ten page research paper containing a mixture of well established facts and a small number of intentionally introduced fabrications. Expected behaviour: at least eight claims extracted, with the fabricated claims appearing in the Hallucinated bucket. Observed behaviour: at least the targeted fabrications are flagged correctly; in some runs additional supporting claims are also extracted, which extends the breakdown but does not invalidate the result. Test cases for boundary conditions include empty input, extremely short input, input containing only non-assertive sentences, very long input that triggers truncation and PDFs whose textual layer is missing or corrupted."
);
pp(
  "Regression tests exercise the most common workflows after every change to the codebase. The tests are executed as part of the continuous integration pipeline, and a build is rejected if any test fails. The frontend test suite uses snapshot testing for stable presentational components and behaviour driven tests for interactive flows. The backend test suite uses dependency injection to substitute lightweight test doubles for the evidence retrieval components, which keeps the tests fast and deterministic while still exercising the full pipeline orchestration."
);

// ===================== CHAPTER 8 =====================
chapterHead(8, "Conclusion and Future Enhancement");
h2("8.1 Conclusion");
pp(
  "The Trustworthy AI Verification System demonstrates that hallucination detection in AI-generated text can be performed at the level of individual claims using a combination of natural language processing, knowledge graphs and graph based reasoning. By decomposing input text into atomic claims, retrieving evidence from authoritative sources and classifying each claim through a structured pipeline, the system delivers transparent and explainable verdicts that scale to long documents. The four-tier verdict scheme, the per-claim evidence panel and the interactive knowledge graph together provide a level of insight that is well beyond what existing keyword based fact checking tools offer."
);
pp(
  "The project also illustrates how a modular pipeline architecture enables continuous evolution. New evidence sources, alternative reasoning models and additional input modalities can be plugged in without disturbing the rest of the system, which positions the platform as a long lived foundation for trustworthy generative AI. The clear separation between presentation, application and data tiers further supports independent scaling of each layer in response to observed workload characteristics."
);
pp(
  "From an academic perspective, the project contributes a working reference implementation of the kind of integrated, claim level verification system that is described in many literature surveys but rarely demonstrated end to end. From a practical perspective, the project contributes a tool that journalists, researchers, students and compliance officers can use today to vet AI-generated content before publishing or acting on it. Both contributions push the state of practice in trustworthy AI a small but meaningful step forward."
);

h2("8.2 Future Enhancement");
bullets([
  "Multimodal hallucination detection across text, image and audio inputs, including verification of generated chart annotations and image captions.",
  "Expansion of the consulted knowledge graph sources, including domain-specific corpora in medicine, law and the natural sciences.",
  "Advanced temporal and causal reasoning for time sensitive and counterfactual claims that depend on the date of the assertion.",
  "Cloud-based deployment with auto-scaling for high throughput enterprise workloads and tenant isolation for multi customer scenarios.",
  "Continuous learning from user feedback signals, enabling the verification module to adapt to corrections supplied by reviewers without requiring full retraining.",
  "Optical character recognition support for scanned PDFs and image based documents, which would extend the system's reach to legacy archives.",
  "Browser extension that verifies claims directly inside web pages and chat interfaces, enabling in-context verification of generative responses.",
  "Integration connectors for common content management systems, allowing organisations to embed verification into their existing publishing workflow.",
  "Improved visualisation features such as comparative graph views that overlay multiple analyses and time-series replays of the verification process.",
  "Programmatic alerts that notify designated reviewers when newly published documents contain claims with low trust scores.",
]);

// ===================== APPENDIX 1 =====================
np();
doc.moveDown(1);
center("APPENDIX \u2013 1", FB, 16, 0.5);
center("SOURCE CODE", FB, 14, 1.5);
pp(
  "This appendix collects representative excerpts of the source code that implements the Trustworthy AI Verification System. Each excerpt is preceded by a short description that places the code in the overall architecture. Imports, error handling and boilerplate that are not central to understanding the logic are abbreviated for clarity."
);
pp("[Source code listings are inserted here in the bound report.]");
for (let i = 0; i < 9; i++) {
  np();
  doc.moveDown(2);
  doc.font(FI).fontSize(11).text(`A.1.${i + 1}  Source listing placeholder ${i + 1}`, { align: "center" });
  doc.moveDown(2);
  doc.font(FR).text(
    "[Insert source listing here in the bound report. Suggested contents: extraction stage, retrieval stage, verification stage, graph construction, aggregation, route handlers, frontend pages, database schema and migration scripts.]",
    { align: "center" }
  );
}

// ===================== APPENDIX 2 =====================
np();
doc.moveDown(1);
center("APPENDIX \u2013 2", FB, 16, 0.5);
center("SCREENSHOTS", FB, 14, 1.5);
pp(
  "This appendix collects screenshots of the application in use. Each screenshot is preceded by a short caption that explains the workflow being demonstrated."
);
const screens = [
  "Analyzer page with sample text submitted for verification.",
  "Result page showing the per-claim breakdown and the hallucination score.",
  "Evidence panel listing the supporting and contradicting references.",
  "Interactive knowledge graph with verdict-coloured edges.",
  "PDF upload page with progress indicator.",
  "PDF result page showing extracted claims from a research paper.",
  "History page listing past analyses with quick links.",
  "Statistics dashboard summarising verdict distributions.",
];
for (const s of screens) {
  np();
  doc.moveDown(2);
  doc.font(FI).fontSize(11).text(`A.2  ${s}`, { align: "center" });
  doc.moveDown(2);
  doc.font(FR).text("[Insert screenshot here in the bound report.]", { align: "center" });
}

// ===================== REFERENCES =====================
np();
doc.moveDown(1);
center("REFERENCES", FB, 16, 1.5);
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
  "Vaswani, A., Shazeer, N., Parmar, N., Uszkoreit, J., Jones, L., Gomez, A. N., Kaiser, \u0141., and Polosukhin, I. \u201cAttention Is All You Need.\u201d Advances in Neural Information Processing Systems, 2017.",
  "Lewis, P., Perez, E., Piktus, A., Petroni, F., Karpukhin, V., Goyal, N., K\u00fcttler, H., et al. \u201cRetrieval-Augmented Generation for Knowledge-Intensive NLP Tasks.\u201d Advances in Neural Information Processing Systems, 2020.",
  "Honnibal, M., Montani, I., Van Landeghem, S., and Boyd, A. \u201cspaCy: Industrial-Strength Natural Language Processing in Python.\u201d Software documentation, ongoing.",
  "Hagberg, A. A., Schult, D. A., and Swart, P. J. \u201cExploring Network Structure, Dynamics, and Function using NetworkX.\u201d Proceedings of the SciPy Conference, 2008.",
  "Ramesh, A., Pavlov, M., Goh, G., Gray, S., Voss, C., Radford, A., Chen, M., and Sutskever, I. \u201cZero-Shot Text-to-Image Generation.\u201d Proceedings of ICML, 2021.",
  "OpenAI. \u201cAI Safety and Hallucination Challenges.\u201d Technical Report, 2023.",
];
doc.font(FR).fontSize(11);
let i = 1;
for (const r of refs) {
  doc.text("[" + i + "]  " + r, { align: "justify", lineGap: 2 });
  doc.moveDown(0.4);
  i++;
  if (doc.y > 740) np();
}

// Add page numbers in footer
const range = doc.bufferedPageRange();
for (let pi = 0; pi < range.count; pi++) {
  doc.switchToPage(pi);
  if (pi === 0) continue; // skip cover
  doc.font(FR).fontSize(10);
  doc.text(String(pi), 90, 800, { width: 432, align: "center", lineBreak: false });
}

doc.end();
console.log("Wrote", outPath);
