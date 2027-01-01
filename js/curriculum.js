/* Cativo Estudos — carregamento modular do currículo por matéria e ano escolar. */
(function () {
  "use strict";

  const BASE = "data/curriculum/";
  // Versão do cache: fura caches antigos do service worker e do navegador.
  const ASSET_V = "10";
  const cache = new Map();
  const inflight = new Map();
  let manifest = null;
  let manifestPromise = null;

  async function fetchJson(url) {
    const res = await fetch(url, { cache: "no-cache" });
    if (!res.ok) throw new Error(`Falha ao carregar ${url} (${res.status})`);
    return res.json();
  }

  function loadManifest() {
    if (manifest) return Promise.resolve(manifest);
    if (!manifestPromise) {
      manifestPromise = fetchJson(BASE + "manifest.json?v=" + ASSET_V)
        .then((data) => { manifest = data; return data; })
        .catch((err) => { manifestPromise = null; throw err; });
    }
    return manifestPromise;
  }

  async function getSubjectYear(subjectId, year) {
    const key = `${subjectId}:${year}`;
    if (cache.has(key)) return cache.get(key);
    if (inflight.has(key)) return inflight.get(key);
    const p = fetchJson(`${BASE}${encodeURIComponent(subjectId)}/${encodeURIComponent(year)}.json?v=${ASSET_V}`)
      .then((data) => {
        cache.set(key, data);
        inflight.delete(key);
        return data;
      })
      .catch((err) => { inflight.delete(key); throw err; });
    inflight.set(key, p);
    return p;
  }

  async function getYearData(year, opts = {}) {
    const mf = opts.manifest || await loadManifest();
    const subjects = (mf.subjects || []).filter((s) => (s.counts?.[year] || 0) > 0);
    const results = await Promise.allSettled(subjects.map((s) => getSubjectYear(s.id, year)));
    const data = [];
    const errors = [];
    results.forEach((r, i) => {
      if (r.status === "fulfilled" && r.value) data.push(r.value);
      else errors.push({ subjectId: subjects[i].id, error: String(r.reason || "erro") });
    });
    return { year, subjects: data, errors };
  }

  function countFor(subjectId, year) {
    const s = manifest && (manifest.subjects || []).find((x) => x.id === subjectId);
    return s && s.counts ? Number(s.counts[year] || 0) : 0;
  }

  function totalModules(year) {
    if (!manifest) return 0;
    return (manifest.subjects || []).reduce((sum, s) => sum + (year ? Number(s.counts?.[year] || 0) : Number(s.total || 0)), 0);
  }

  function findModule(yearData, moduleId) {
    if (!yearData || !yearData.subjects) return null;
    for (const block of yearData.subjects) {
      const m = (block.modules || []).find((x) => x.id === moduleId);
      if (m) return { module: m, subjectId: block.subjectId, year: block.year };
    }
    return null;
  }

  window.CativoCurriculum = { loadManifest, getSubjectYear, getYearData, countFor, totalModules, findModule, BASE };
})();
