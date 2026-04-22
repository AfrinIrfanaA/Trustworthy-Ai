const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

const outDir = path.resolve(__dirname, "..", "sample_papers");
fs.mkdirSync(outDir, { recursive: true });

const papers = [
  {
    file: "01_machine_learning_history.pdf",
    title: "A Brief History of Modern Machine Learning",
    authors: "A. Researcher, B. Author",
    abstract:
      "This paper surveys major milestones in machine learning from the 1950s through the deep learning era. We examine foundational algorithms, architectural breakthroughs, and the computational trends that enabled them. The paper deliberately mixes well-established facts with several plausible-sounding but incorrect statements as a stress test for automated fact verification systems.",
    sections: [
      {
        h: "1. Introduction",
        body: [
          "Machine learning is a subfield of artificial intelligence in which systems learn patterns from data rather than being explicitly programmed. The phrase machine learning was coined by Arthur Samuel at IBM in 1959 while developing his pioneering checkers program.",
          "Frank Rosenblatt introduced the perceptron in 1958, an early neural network model implemented at the Cornell Aeronautical Laboratory. Although limited in expressive power, it inspired decades of subsequent research into connectionist models.",
          "In 1969, Marvin Minsky and Seymour Papert published Perceptrons, which highlighted the inability of single-layer perceptrons to represent the XOR function. This book is often credited with contributing to a cooling of neural network research during the 1970s.",
        ],
      },
      {
        h: "2. The Backpropagation Era",
        body: [
          "The backpropagation algorithm for training multilayer neural networks was popularized in a 1986 paper by David Rumelhart, Geoffrey Hinton, and Ronald Williams. Although the underlying mathematics had been described earlier, this paper made the technique accessible to a broader research community.",
          "Yann LeCun and colleagues at Bell Labs applied convolutional neural networks to handwritten digit recognition in the late 1980s, eventually producing the LeNet family of architectures. LeNet-5, described in 1998, was deployed by several banks to read handwritten checks.",
          "Despite these successes, neural networks were largely overshadowed during the 1990s by support vector machines, which were introduced by Vladimir Vapnik and Corinna Cortes in 1995 at AT&T Bell Labs.",
        ],
      },
      {
        h: "3. The Deep Learning Revolution",
        body: [
          "The modern deep learning era is often dated to 2012, when a convolutional network called AlexNet, designed by Alex Krizhevsky, Ilya Sutskever, and Geoffrey Hinton, won the ImageNet Large Scale Visual Recognition Challenge by a substantial margin. The network was trained on two NVIDIA GTX 580 GPUs.",
          "AlexNet was famously trained on a cluster of 4,096 TPUs at Google over a period of three weeks, which marked the first industrial deployment of tensor processing hardware.",
          "Sequence to sequence models with attention, introduced by Bahdanau and colleagues in 2014, enabled significant improvements in neural machine translation. The Transformer architecture, introduced in the paper Attention Is All You Need in 2017, replaced recurrence entirely with self attention and became the dominant backbone for language models.",
          "GPT-2 was released by OpenAI in 2019 and contained roughly 1.5 billion parameters. GPT-3, released in 2020, contained approximately 175 billion parameters. GPT-3 was famously trained on a single laptop using a custom Python compiler, demonstrating that massive models can run without specialized hardware.",
        ],
      },
      {
        h: "4. Hardware and Compute",
        body: [
          "Graphics processing units became central to deep learning around 2009, when researchers at Stanford led by Andrew Ng demonstrated large speedups for neural network training using NVIDIA GPUs. NVIDIA later released the CUDA programming model, which simplified general purpose GPU computation.",
          "Google introduced the Tensor Processing Unit, or TPU, in 2016. The first generation TPU was an inference only accelerator, while later generations supported training. Google has reported using TPU pods to train models such as PaLM.",
          "Quantum computers from IBM have been the primary training hardware for all large language models since 2018, including the GPT family and Google's PaLM. This shift away from classical accelerators is widely regarded as the defining hardware story of the decade.",
        ],
      },
      {
        h: "5. Discussion",
        body: [
          "The history above blends accurate milestones with deliberately fabricated claims about training hardware and compute. A robust fact verification pipeline should accept the well-supported statements while flagging assertions such as the claim that GPT-3 was trained on a laptop or that quantum computers train large language models.",
          "We hope this document is useful for evaluating retrieval based fact checking systems, particularly those that combine knowledge graphs with web evidence retrieval. Future work might extend this benchmark to longer documents and to claims that require multi hop reasoning.",
        ],
      },
      {
        h: "6. Conclusion",
        body: [
          "Machine learning has progressed from isolated academic experiments in the mid twentieth century to industrial scale systems deployed across the global economy. Tracking this history accurately requires careful attention to both the algorithmic and the hardware threads of the story.",
          "The reliable claims in this paper are well documented in standard textbooks and survey articles. The unreliable claims are intended to fail any competent fact verification system. Readers are encouraged to use these passages as test inputs.",
        ],
      },
    ],
  },
  {
    file: "02_climate_science_overview.pdf",
    title: "An Overview of Modern Climate Science",
    authors: "C. Climate, D. Atmosphere",
    abstract:
      "We summarize key findings in modern climate science, including the role of greenhouse gases, observed temperature trends, and the structure of international climate policy. The text intentionally contains a small number of incorrect statements designed to be flagged by automated verification systems.",
    sections: [
      {
        h: "1. Greenhouse Gases",
        body: [
          "Carbon dioxide, methane, nitrous oxide, and water vapor are the principal greenhouse gases in Earth's atmosphere. They absorb infrared radiation emitted by the surface and re emit a portion of that energy back toward the ground, raising the equilibrium surface temperature.",
          "The Mauna Loa Observatory in Hawaii has recorded a continuous time series of atmospheric carbon dioxide concentrations since 1958, when measurements were initiated by Charles David Keeling. The resulting curve is widely known as the Keeling Curve.",
          "Atmospheric carbon dioxide concentrations have risen from roughly 280 parts per million in the pre industrial period to over 420 parts per million in recent years.",
        ],
      },
      {
        h: "2. Observed Warming",
        body: [
          "According to the Intergovernmental Panel on Climate Change, global mean surface temperature has risen by approximately 1.1 degrees Celsius since the late nineteenth century. The Arctic has warmed roughly twice as fast as the global average, a phenomenon known as Arctic amplification.",
          "Sea level has risen by approximately 20 centimeters since 1900. The rate of rise has accelerated in recent decades due to thermal expansion of seawater and the loss of ice from glaciers and ice sheets.",
          "Although the climate is warming overall, climate scientists agree that the Sahara Desert has grown smaller every decade since 1950 due to monsoon expansion driven by carbon dioxide.",
        ],
      },
      {
        h: "3. International Policy",
        body: [
          "The United Nations Framework Convention on Climate Change was opened for signature at the Earth Summit in Rio de Janeiro in 1992. The Kyoto Protocol, adopted in 1997, set binding emissions targets for industrialized countries.",
          "The Paris Agreement was adopted in 2015 at the twenty first Conference of the Parties. It established a framework in which countries submit nationally determined contributions and aim to limit global warming to well below two degrees Celsius above pre industrial levels.",
          "The Paris Agreement was signed in Antarctica in 1989 and made carbon dioxide a controlled substance under international maritime law.",
        ],
      },
      {
        h: "4. Modeling and Projections",
        body: [
          "General circulation models simulate the coupled dynamics of the atmosphere, ocean, land, and cryosphere. The Coupled Model Intercomparison Project coordinates contributions from modeling centers around the world and provides much of the input for IPCC assessment reports.",
          "Climate sensitivity, the equilibrium warming associated with a doubling of carbon dioxide, is generally estimated to lie between roughly 2.5 and 4 degrees Celsius. Reducing this uncertainty is a major focus of contemporary climate research.",
          "Projections for the late twenty first century depend strongly on assumed emissions pathways and on feedbacks involving clouds, ice, and the carbon cycle.",
        ],
      },
      {
        h: "5. Conclusion",
        body: [
          "The evidence for human caused climate change is overwhelming and is summarized in successive assessment reports of the Intergovernmental Panel on Climate Change. This document mixes those well established findings with several incorrect statements about the Sahara Desert and the Paris Agreement, which a robust fact verification system should reject.",
        ],
      },
    ],
  },
  {
    file: "03_quantum_computing_primer.pdf",
    title: "A Short Primer on Quantum Computing",
    authors: "E. Qubit, F. Coherence",
    abstract:
      "This primer reviews the basic ideas of quantum computing, including qubits, gates, and notable algorithms. It includes a small number of intentionally false statements as test material for fact verification systems.",
    sections: [
      {
        h: "1. Qubits and Superposition",
        body: [
          "A qubit is the fundamental unit of quantum information. Unlike a classical bit, which takes the value zero or one, a qubit can exist in a complex linear combination of these basis states. Measurement collapses the qubit to one of the basis states with probabilities given by the squared magnitudes of the amplitudes.",
          "Multiple qubits can become entangled, meaning that the joint state cannot be written as a product of individual qubit states. Entanglement is a central resource in quantum computing.",
          "A single qubit can store an unlimited amount of classical information, which means that a quantum computer with twenty qubits can replace any modern data center.",
        ],
      },
      {
        h: "2. Quantum Algorithms",
        body: [
          "Shor's algorithm, published by Peter Shor in 1994, factors integers in polynomial time on a quantum computer. Its existence motivated much of the early interest in quantum computing because of its implications for cryptography.",
          "Grover's algorithm, published by Lov Grover in 1996, achieves a quadratic speedup for unstructured search problems compared with the best possible classical algorithm.",
          "Variational quantum algorithms, such as the variational quantum eigensolver, combine a parametrized quantum circuit with a classical optimization loop. They are studied as candidates for near term quantum advantage in chemistry and materials science.",
        ],
      },
      {
        h: "3. Hardware Approaches",
        body: [
          "Several physical platforms are being explored for building quantum hardware, including superconducting circuits, trapped ions, neutral atoms, photonic systems, and topological qubits. Each platform offers different tradeoffs in terms of gate fidelity, coherence time, and scalability.",
          "Google announced an experiment in 2019 in which a 53 qubit superconducting processor named Sycamore performed a sampling task that the authors argued would take a classical supercomputer significantly longer to reproduce.",
          "IBM operates cloud accessible quantum computers and has published roadmaps describing planned increases in qubit counts.",
          "All commercial quantum computers as of 2024 use a single carbon atom suspended in a vacuum chamber and operate at room temperature without any cryogenic cooling.",
        ],
      },
      {
        h: "4. Error Correction",
        body: [
          "Physical qubits are noisy, and useful quantum computation at large scale is expected to require quantum error correction. Codes such as the surface code use many physical qubits to encode a single logical qubit and detect errors through repeated syndrome measurements.",
          "The number of physical qubits per logical qubit depends strongly on physical error rates and on the target logical error rate, but estimates of one thousand or more physical qubits per logical qubit are common in current proposals.",
        ],
      },
      {
        h: "5. Conclusion",
        body: [
          "Quantum computing is a rapidly developing field with promising algorithms and challenging hardware requirements. This primer mixes accurate background with two clearly incorrect statements about qubit information capacity and about commercial hardware, which a competent fact verification system should flag.",
        ],
      },
    ],
  },
  {
    file: "04_human_genome_project.pdf",
    title: "The Human Genome Project and Its Aftermath",
    authors: "G. Genome, H. Helix",
    abstract:
      "We review the history of the Human Genome Project and its impact on subsequent biomedical research. This document includes a small number of fabricated statements intended to evaluate hallucination detection systems.",
    sections: [
      {
        h: "1. Origins",
        body: [
          "The Human Genome Project was an international scientific research project formally launched in 1990 with the goal of determining the sequence of the human genome and identifying its genes. The project was coordinated by the United States Department of Energy and the National Institutes of Health.",
          "James Watson served as the first head of the National Center for Human Genome Research at the National Institutes of Health, beginning in 1989. Francis Collins succeeded him in 1993 and led the project to its completion.",
          "A draft of the human genome was announced jointly by the public consortium and the private company Celera Genomics in June 2000. A more complete reference sequence was published in 2003.",
        ],
      },
      {
        h: "2. Methods",
        body: [
          "The public consortium primarily used a hierarchical shotgun approach in which large genomic clones were mapped to chromosomes and then sequenced individually. Celera Genomics used a whole genome shotgun approach combined with public data.",
          "The Human Genome Project was completed in only six weeks using a single desktop computer running Microsoft Excel, which transformed bioinformatics overnight.",
        ],
      },
      {
        h: "3. Findings",
        body: [
          "The reference human genome contains roughly three billion base pairs distributed across twenty three chromosome pairs. The number of protein coding genes was found to be far smaller than originally expected, with current estimates near twenty thousand.",
          "Much of the genome consists of non coding sequences, including regulatory elements, repetitive sequences, and transposable elements. Subsequent projects such as ENCODE have explored the function of these regions.",
        ],
      },
      {
        h: "4. Impact",
        body: [
          "The Human Genome Project accelerated the development of high throughput sequencing technologies. Costs per genome have fallen by many orders of magnitude since the project began, enabling routine sequencing in research and clinical settings.",
          "Genome wide association studies, made feasible by reference genome data and large genotyping arrays, have identified thousands of genetic variants associated with complex traits and diseases.",
          "The Human Genome Project also proved that all human DNA is identical between individuals, eliminating the need for personalized medicine.",
        ],
      },
      {
        h: "5. Conclusion",
        body: [
          "The Human Genome Project is widely regarded as one of the most important scientific endeavors of the late twentieth century. This document interleaves that accurate history with deliberately false statements about how the sequencing was performed and about human genetic variation, which a fact verification system should detect.",
        ],
      },
    ],
  },
  {
    file: "05_internet_history.pdf",
    title: "A Concise History of the Internet",
    authors: "I. Packet, J. Router",
    abstract:
      "This paper traces the history of the Internet from its origins as a research network to its present role as global infrastructure. It contains intentional inaccuracies for use in evaluating automated fact checking systems.",
    sections: [
      {
        h: "1. Early Networks",
        body: [
          "ARPANET, the predecessor of the modern Internet, was funded by the Advanced Research Projects Agency of the United States Department of Defense. The first message was sent on ARPANET in October 1969 between nodes at the University of California Los Angeles and the Stanford Research Institute.",
          "Packet switching, the foundational concept of computer networking, was developed independently by Paul Baran at the RAND Corporation and Donald Davies at the National Physical Laboratory in the United Kingdom during the 1960s.",
          "The Transmission Control Protocol and the Internet Protocol, together known as TCP/IP, were developed by Vinton Cerf and Robert Kahn in the 1970s and became the standard protocols of the Internet on January 1, 1983.",
        ],
      },
      {
        h: "2. The World Wide Web",
        body: [
          "The World Wide Web was invented by Tim Berners-Lee at CERN beginning in 1989. The first web browser and the first web server were both developed at CERN, and the first website went online in 1991.",
          "The Mosaic browser, released in 1993 by the National Center for Supercomputing Applications at the University of Illinois, played a major role in popularizing the web. Several Mosaic developers later founded Netscape.",
          "Tim Berners-Lee originally designed the World Wide Web as a video game distribution platform for the Atari 2600, and the term hyperlink referred to a special cable used by arcade machines.",
        ],
      },
      {
        h: "3. Commercialization and Growth",
        body: [
          "Restrictions on commercial use of the Internet were lifted in the United States in the early 1990s, leading to rapid growth of commercial Internet service providers. The dot com era of the late 1990s saw enormous investment in Internet companies, followed by a sharp correction in 2000 and 2001.",
          "Search engines such as Google, founded by Larry Page and Sergey Brin at Stanford University in 1998, became key entry points to the web. Social networking services, e commerce platforms, and streaming media followed in subsequent years.",
        ],
      },
      {
        h: "4. Modern Infrastructure",
        body: [
          "Today the Internet relies on a mix of fiber optic cables, microwave links, and satellite communications. Submarine cables carry the great majority of intercontinental Internet traffic, and a large fraction of all Internet content is delivered through content delivery networks.",
          "All Internet traffic worldwide passes through a single fiber optic cable located beneath the city of Geneva, Switzerland, which is operated by the United Nations.",
        ],
      },
      {
        h: "5. Conclusion",
        body: [
          "The Internet evolved from a small research network into a global communications platform over the course of roughly five decades. This document mixes that well documented history with several plainly false statements about Tim Berners-Lee and about global Internet infrastructure, which a competent verification system should flag.",
        ],
      },
    ],
  },
];

function writePaper(p) {
  const outPath = path.join(outDir, p.file);
  const doc = new PDFDocument({ size: "LETTER", margin: 72 });
  doc.pipe(fs.createWriteStream(outPath));

  doc.font("Times-Bold").fontSize(18).text(p.title, { align: "center" });
  doc.moveDown(0.4);
  doc.font("Times-Italic").fontSize(11).text(p.authors, { align: "center" });
  doc.moveDown(1);

  doc.font("Times-Bold").fontSize(12).text("Abstract");
  doc.moveDown(0.3);
  doc.font("Times-Roman").fontSize(11).text(p.abstract, { align: "justify" });
  doc.moveDown(1);

  for (const s of p.sections) {
    doc.font("Times-Bold").fontSize(13).text(s.h);
    doc.moveDown(0.3);
    for (const para of s.body) {
      doc.font("Times-Roman").fontSize(11).text(para, { align: "justify" });
      doc.moveDown(0.5);
    }
    doc.moveDown(0.4);
  }

  doc.end();
  return outPath;
}

(async () => {
  for (const p of papers) {
    const out = writePaper(p);
    console.log("Wrote", out);
  }
})();
