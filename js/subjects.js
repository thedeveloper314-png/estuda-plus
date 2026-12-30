/* Cativo Estudos — grade curricular oficial, anos escolares e cores acessíveis. */
(function () {
  "use strict";

  const YEARS = [
    { id: "6ef", label: "6º ano", short: "6º EF", stage: "Ensino Fundamental" },
    { id: "7ef", label: "7º ano", short: "7º EF", stage: "Ensino Fundamental" },
    { id: "8ef", label: "8º ano", short: "8º EF", stage: "Ensino Fundamental" },
    { id: "9ef", label: "9º ano", short: "9º EF", stage: "Ensino Fundamental" },
    { id: "1em", label: "1º ano", short: "1º EM", stage: "Ensino Médio" },
    { id: "2em", label: "2º ano", short: "2º EM", stage: "Ensino Médio" },
    { id: "3em", label: "3º ano", short: "3º EM", stage: "Ensino Médio" },
    { id: "prevest", label: "Pré-Vestibular / ENEM", short: "ENEM", stage: "Pré-Vestibular" }
  ];

  // Ordem oficial definida para o Cativo Estudos.
  const SUBJECTS = [
    { id: "matematica", name: "Matemática", icon: "📐", color: "#FACC15", colorDark: "#EAB308", description: "Números, álgebra, geometria, funções, estatística e probabilidade." },
    { id: "fisica", name: "Física", icon: "⚛️", color: "#2DD4BF", colorDark: "#14B8A6", description: "Movimento, forças, energia, ondas, eletricidade e física moderna." },
    { id: "quimica", name: "Química", icon: "🧪", color: "#06B6D4", colorDark: "#0891B2", description: "Matéria, átomos, ligações, reações, soluções e química orgânica." },
    { id: "historia", name: "História", icon: "🏛️", color: "#F97316", colorDark: "#EA580C", description: "Das primeiras civilizações ao Brasil e ao mundo contemporâneo." },
    { id: "geografia", name: "Geografia", icon: "🌍", color: "#9333EA", colorDark: "#7E22CE", description: "Cartografia, natureza, população, economia e geopolítica." },
    { id: "biologia", name: "Biologia", icon: "🧬", color: "#22C55E", colorDark: "#16A34A", description: "Células, corpo humano, ecologia, genética e evolução." },
    { id: "ingles", name: "Inglês", icon: "🗣️", color: "#1E3A8A", colorDark: "#1D4ED8", description: "Gramática, vocabulário e leitura para entender o mundo." },
    { id: "espanhol", name: "Espanhol", icon: "💬", color: "#F43F5E", colorDark: "#BE123C", description: "Língua e cultura hispânica do básico à interpretação de texto." },
    { id: "redacao", name: "Redação", icon: "✍️", color: "#EF4444", colorDark: "#DC2626", description: "Da frase ao texto dissertativo-argumentativo nota 1000." },
    { id: "portugues", name: "Português", icon: "📖", color: "#DC2626", colorDark: "#B91C1C", description: "Leitura, gramática, literatura e produção de sentido." },
    { id: "filosofia-sociologia", name: "Filosofia e Sociologia", icon: "🧠", color: "#78350F", colorDark: "#92400E", description: "Filosofia, cidadania, sociedade, cultura e pensamento crítico." },
    { id: "ed-tecnologica", name: "Ed. Tecnológica", icon: "💻", color: "#64748B", colorDark: "#475569", description: "Pensamento computacional, programação, dados e cidadania digital." },
    { id: "ed-financeira", name: "Ed. Financeira", icon: "💰", color: "#059669", colorDark: "#047857", description: "Orçamento, consumo consciente, juros, investimentos e planejamento." },
    { id: "socioemocional", name: "Socioemocional / Projeto de Vida", icon: "🌱", color: "#6366F1", colorDark: "#4F46E5", description: "Autoconhecimento, emoções, hábitos, metas e projeto de vida." }
  ];

  const YEAR_IDS = YEARS.map((y) => y.id);
  const SUBJECT_IDS = SUBJECTS.map((s) => s.id);
  const byId = (id) => SUBJECTS.find((s) => s.id === id) || null;
  const yearById = (id) => YEARS.find((y) => y.id === id) || YEARS[4];

  // Calcula a cor de texto (preto ou branco) com melhor contraste sobre a cor de fundo.
  function contrastText(hex) {
    const c = String(hex || "").replace("#", "");
    const full = c.length === 3 ? c.split("").map((x) => x + x).join("") : c;
    if (!/^[0-9a-fA-F]{6}$/.test(full)) return "#ffffff";
    const r = parseInt(full.slice(0, 2), 16) / 255;
    const g = parseInt(full.slice(2, 4), 16) / 255;
    const b = parseInt(full.slice(4, 6), 16) / 255;
    const lin = (v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
    const L = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
    // Razão de contraste contra branco e contra preto; escolhe a maior.
    const againstWhite = 1.05 / (L + 0.05);
    const againstBlack = (L + 0.05) / 0.05;
    return againstBlack > againstWhite ? "#0c0c0b" : "#ffffff";
  }

  // Normaliza os dados legados do Estuda+ para a nova grade (Programação → Ed. Tecnológica).
  function normalizeData(data) {
    if (!data || typeof data !== "object") return data;
    const remap = (id) => (id === "programacao" ? "ed-tecnologica" : id);
    ["summaries", "decks", "quizzes"].forEach((key) => {
      if (Array.isArray(data[key])) data[key].forEach((item) => { item.subjectId = remap(item.subjectId); });
    });
    data.subjects = SUBJECTS.map((s) => ({
      id: s.id, name: s.name, icon: s.icon, color: s.color, colorDark: s.colorDark, description: s.description
    }));
    return data;
  }

  // Todos os anos oferecem a grade completa; o seletor filtra trilhas e contagens por ano.
  const availability = {};
  YEAR_IDS.forEach((y) => { availability[y] = SUBJECT_IDS.slice(); });

  function availableForYear(year) {
    const ids = availability[year] || SUBJECT_IDS;
    return SUBJECTS.filter((s) => ids.includes(s.id));
  }

  window.CativoSubjects = {
    years: YEARS, subjects: SUBJECTS, yearIds: YEAR_IDS, subjectIds: SUBJECT_IDS,
    byId, yearById, contrastText, normalizeData, availableForYear, availability
  };

  // Compatibilidade com a configuração de tema salva antes do carregamento.
  window.CATIVO_YEARS = YEARS;
  window.CATIVO_SUBJECTS = SUBJECTS;
})();
