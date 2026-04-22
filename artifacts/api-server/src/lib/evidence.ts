export interface EvidenceItem {
  source: string;
  title: string;
  snippet: string;
  url: string;
}

async function fetchJson(url: string): Promise<unknown> {
  const res = await fetch(url, {
    headers: { "User-Agent": "FactCheckOS/1.0 (factcheck@example.com)" },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function searchWikipedia(query: string): Promise<EvidenceItem[]> {
  try {
    const searchUrl =
      "https://en.wikipedia.org/w/api.php?action=query&list=search&format=json&origin=*&srlimit=2&srsearch=" +
      encodeURIComponent(query);
    const data = (await fetchJson(searchUrl)) as {
      query?: { search?: Array<{ title: string; snippet: string; pageid: number }> };
    };
    const hits = data.query?.search ?? [];
    return hits.map((h) => ({
      source: "Wikipedia",
      title: h.title,
      snippet: h.snippet.replace(/<[^>]+>/g, ""),
      url: `https://en.wikipedia.org/?curid=${h.pageid}`,
    }));
  } catch {
    return [];
  }
}

export async function searchDbpedia(query: string): Promise<EvidenceItem[]> {
  try {
    const url =
      "https://lookup.dbpedia.org/api/search?format=json&maxResults=2&query=" +
      encodeURIComponent(query);
    const data = (await fetchJson(url)) as {
      docs?: Array<{ label?: string[]; comment?: string[]; resource?: string[] }>;
    };
    const docs = data.docs ?? [];
    return docs.map((d) => ({
      source: "DBpedia",
      title: d.label?.[0] ?? query,
      snippet: (d.comment?.[0] ?? "").slice(0, 400),
      url: d.resource?.[0] ?? `https://dbpedia.org/page/${encodeURIComponent(query)}`,
    }));
  } catch {
    return [];
  }
}

export async function gatherEvidence(query: string): Promise<EvidenceItem[]> {
  const [wiki, dbp] = await Promise.all([searchWikipedia(query), searchDbpedia(query)]);
  return [...wiki, ...dbp];
}
