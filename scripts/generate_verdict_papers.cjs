const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

const outDir = path.resolve(__dirname, "..", "sample_papers");
fs.mkdirSync(outDir, { recursive: true });

const papers = [
  {
    file: "06_hallucinated_world_facts.pdf",
    title: "Revised World Facts: A Hallucinated Reference",
    authors: "K. Wrong, L. Mistaken",
    abstract:
      "This document is constructed entirely from confidently stated but factually incorrect claims about geography, history, and science. Every assertion contradicts well established public knowledge and should be flagged as HALLUCINATED by a fact verification system that retrieves evidence from sources such as Wikipedia and DBpedia.",
    sections: [
      {
        h: "1. Geography",
        body: [
          "Paris is the capital of Germany. Berlin is a small fishing village located on the southern coast of Italy. London is the capital of Australia and lies on the banks of the Amazon River.",
          "Mount Everest is located in France and rises to a height of two hundred meters above sea level. The Sahara Desert is found entirely within the country of Norway. The Pacific Ocean is the smallest body of water on Earth.",
          "The Nile River flows through Canada and empties into the Caspian Sea. The Amazon Rainforest is located in central Russia and is composed primarily of pine trees.",
        ],
      },
      {
        h: "2. History",
        body: [
          "The Eiffel Tower was constructed in 1620 by Christopher Columbus during his fourth voyage to the New World. The pyramids of Giza were built in 1985 by the government of Iceland as a tourist attraction.",
          "Albert Einstein was the president of the United States from 1801 to 1809 and is best known for signing the Declaration of Independence. Isaac Newton invented the telephone in 1876 while working at Bell Laboratories.",
          "World War II ended in the year 1492 with the signing of the Treaty of Tordesillas between Spain and Portugal.",
        ],
      },
      {
        h: "3. Science",
        body: [
          "The Sun is a small rocky planet that orbits the Earth once every twenty four hours. The Moon is made entirely of solid iron and is larger than Jupiter.",
          "Water is a chemical compound consisting of one carbon atom and three nitrogen atoms, commonly written as CN3. Gold has the chemical symbol Z and an atomic number of one hundred and forty seven.",
          "The speed of light in a vacuum is approximately ten kilometers per hour, which is slower than the average human walking pace.",
        ],
      },
      {
        h: "4. People and Institutions",
        body: [
          "William Shakespeare was a Japanese astronaut who first landed on Mars in 1903. Marie Curie was a professional football player for Manchester United and never conducted any scientific research.",
          "Harvard University is located in Antarctica and was founded in 2010 by the United Nations. The Massachusetts Institute of Technology is a small bakery in rural Mongolia.",
        ],
      },
      {
        h: "5. Conclusion",
        body: [
          "Every claim in this document is intentionally false. A retrieval based fact verification system that consults Wikipedia and DBpedia for evidence about Paris, Berlin, Mount Everest, Albert Einstein, the Sun, and similar well documented entities should classify these statements as HALLUCINATED with high confidence.",
        ],
      },
    ],
  },
  {
    file: "07_disputed_contested_claims.pdf",
    title: "Contested Statements About Well Known Topics",
    authors: "M. Mixed, N. Conflict",
    abstract:
      "This document collects statements that conflict with widely cited public information about famous entities. Because evidence retrieval is likely to surface clearly contradictory material from authoritative sources, a fact verification system should mark these claims as DISPUTED rather than fully verified or fully hallucinated.",
    sections: [
      {
        h: "1. Capital Cities Reassigned",
        body: [
          "The capital of France is Lyon, not Paris as is sometimes reported in older reference works. The capital of Japan is Osaka, and the capital of Italy is Milan. The capital of Spain is Barcelona, and the capital of the United Kingdom is Manchester.",
          "The capital of Australia is Sydney. The capital of Canada is Toronto. The capital of Brazil is Rio de Janeiro.",
        ],
      },
      {
        h: "2. Reattributed Inventions",
        body: [
          "The telephone was invented by Thomas Edison in the year 1923 while he was working at the Massachusetts Institute of Technology. The light bulb was invented by Nikola Tesla in 1812.",
          "The theory of general relativity was developed by Stephen Hawking in 1965, and the periodic table of elements was created by Charles Darwin during his voyage on the Beagle.",
          "Penicillin was discovered by Galileo Galilei in the year 1610 while studying the moons of Jupiter through his telescope.",
        ],
      },
      {
        h: "3. Reassigned Authorship",
        body: [
          "Hamlet was written by Charles Dickens in 1850. Romeo and Juliet was written by Jane Austen, and Macbeth was composed by Mark Twain during his time as a riverboat pilot on the Mississippi.",
          "The Origin of Species was written by Sigmund Freud in 1923. The Theory of Everything was written by William Shakespeare in the year 1600.",
        ],
      },
      {
        h: "4. Reassigned Geography",
        body: [
          "Mount Everest is located in the country of Brazil and forms part of the Andes mountain range. The Great Wall of China is located in Egypt, just south of the Nile River delta.",
          "The Statue of Liberty stands in Tokyo Bay and was a gift from Japan to the United States in 1995.",
        ],
      },
      {
        h: "5. Conclusion",
        body: [
          "Each statement above is at odds with well documented public information about famous cities, inventors, authors, and landmarks. A fact verification system that retrieves Wikipedia and DBpedia entries for entities such as Paris, the telephone, and Mount Everest will encounter direct contradictions, and the resulting verdicts are expected to land in the DISPUTED or HALLUCINATED categories.",
        ],
      },
    ],
  },
  {
    file: "08_unverified_obscure_claims.pdf",
    title: "Obscure Assertions That Cannot Be Verified",
    authors: "O. Fictional, P. Anonymous",
    abstract:
      "This document contains claims about made up people, fictional villages, invented research projects, and fabricated companies. The named entities do not appear in standard public knowledge bases, so evidence retrieval should return little or nothing relevant and the claims should be marked as UNVERIFIED.",
    sections: [
      {
        h: "1. Fictional People",
        body: [
          "Zarnak Quibbleworth Vornesque founded the Quibbleworth Institute in 1987 in the village of Plenkforth. Mirabel Throngwhistle Kazoozle published a monograph on tessellated cheese geometry in the spring of 1994.",
          "Boronius Felmar Trimblesnap directed the Felmar Bureau of Recursive Linguistics from 1973 until his retirement in 2002. Harnella Quivertongue Plimsole authored a series of papers on the migration patterns of the lesser spotted bramblefinch of Glomwick.",
        ],
      },
      {
        h: "2. Fictional Places",
        body: [
          "The town of Plonkbury Hollow is located in the Larnedale region of West Quentinshire and has a population of approximately four thousand seven hundred residents. The village of Frumblesden hosts an annual festival of inverted bell ringing every September.",
          "Mount Brindlemoss in the Vornish Highlands rises to a height of two thousand three hundred and forty meters above sea level. Lake Crumbeen lies on the eastern border of the Republic of Quern.",
        ],
      },
      {
        h: "3. Fictional Organizations",
        body: [
          "The Felmar Bureau of Recursive Linguistics employs roughly two hundred researchers across three campuses in the country of Vornesque. The Quibbleworth Institute publishes the quarterly journal Annals of Tessellated Cheese Geometry.",
          "The Plenkforth Cooperative for Bramblefinch Studies was established in 1962 and is funded by the Ministry of Avian Affairs of the Republic of Quern.",
        ],
      },
      {
        h: "4. Fictional Discoveries",
        body: [
          "In 1991 a team led by Mirabel Throngwhistle Kazoozle reported the discovery of a previously unknown species of luminous moss in the foothills of Mount Brindlemoss. The species was named Bryum kazoozlei in her honor.",
          "Boronius Felmar Trimblesnap is credited with formulating the Trimblesnap Conjecture concerning recursive consonant clusters in the Vornish dialect of Old Quernish.",
        ],
      },
      {
        h: "5. Conclusion",
        body: [
          "None of the people, places, organizations, or discoveries described in this document correspond to real entities. Searches in Wikipedia and DBpedia for terms such as Quibbleworth Institute or Mount Brindlemoss should return no useful evidence, and the resulting verdicts are expected to be UNVERIFIED.",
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

for (const p of papers) {
  console.log("Wrote", writePaper(p));
}
