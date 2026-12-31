const normalise = value => String(value ?? "").toLocaleLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();

export function searchRules(entries, query = "", category = "all") {
  const q = normalise(query);
  const terms = q ? q.split(/\s+/).filter(Boolean) : [];
  return (entries || [])
    .filter(entry => category === "all" || entry.category === category)
    .map(entry => {
      const title = normalise(entry.title);
      const keywords = normalise((entry.keywords || []).join(" "));
      const summary = normalise(entry.summary);
      const body = normalise((entry.body || []).join(" "));
      const haystack = `${title} ${keywords} ${summary} ${body}`;
      if (!terms.length) return { entry, score: 0 };
      if (!terms.every(term => haystack.includes(term))) return null;
      let score = 10;
      if (title === q) score += 120;
      else if (title.startsWith(q)) score += 95;
      else if (title.includes(q)) score += 75;
      if (terms.some(term => title.split(" ").includes(term))) score += 25;
      if (terms.every(term => keywords.includes(term))) score += 35;
      if (terms.every(term => summary.includes(term))) score += 15;
      return { entry, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title))
    .map(result => result.entry);
}

export function getPopularRules(entries, ids) {
  const byId = new Map((entries || []).map(entry => [entry.id, entry]));
  return (ids || []).map(id => byId.get(id)).filter(Boolean);
}
