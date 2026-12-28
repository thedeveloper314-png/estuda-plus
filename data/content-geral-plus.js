(function () {
  const data = window.STUDY_DATA = window.STUDY_DATA || { subjects: [], summaries: [], decks: [], quizzes: [] };

  // ============================================================
  // MATÉRIA — FILOSOFIA E SOCIOLOGIA
  // ============================================================
  data.subjects.push({
    id: "filosofia-sociologia",
    name: "Filosofia e Sociologia",
    icon: "🧠",
    color: "#64748b",
    description: "Ideias, autores e conceitos para entender a vida em sociedade: filosofia, ética, política e sociologia."
  });

  // ============================================================
  // RESUMOS — INGLÊS
  // ============================================================
  data.summaries.push({
    id: "ing-passive-reported-relative",
    subjectId: "ingles",
    title: "Passive Voice, Reported Speech e Relative Clauses",
    body: "**Voz passiva: formação.** A voz passiva destaca a ação e o receptor, não quem a pratica. Forma-se com **be no tempo do verbo principal + particípio passado**: 'The book is read by many students' (present), 'The bridge was built in 1970' (past), 'The road is being repaired' (present continuous), 'The letter has been sent' (present perfect), 'The results will be announced' (future) e 'The rules must be followed' (modal). O agente entra com **by** e é omitido quando desconhecido ou irrelevante. Com dois objetos há duas passivas: 'They gave me a book' → 'I was given a book' ou 'A book was given to me'.\n\n**Reported speech: recuo dos tempos.** No discurso indireto relatamos o que alguém disse sem citar as palavras exatas. Com o verbo introdutor no passado, os tempos recuam (backshift): present simple → past simple; present continuous → past continuous; past simple e present perfect → past perfect; will → would; can → could; must → had to. Assim, 'I am tired' vira He said (that) he was tired, e 'I have finished' vira He said he had finished.\n\n**Pronomes, marcadores e perguntas.** Os pronomes se ajustam à perspectiva de quem relata ('I' → he/she; 'my' → his/her) e as expressões de tempo e lugar mudam: now → then, today → that day, tomorrow → the next day, yesterday → the day before, here → there, this → that. Perguntas perdem a inversão e o auxiliar: He asked, 'Where do you live?' → He asked where I lived. Yes/no questions usam if/whether (He asked if I was ready). Ordens e pedidos usam told/asked + objeto + to + verbo: 'The teacher told us to be quiet' / 'not to be late'.\n\n**Relative clauses: pronomes e função.** As orações relativas modificam um substantivo e são introduzidas por **who** (pessoas), **which** (coisas), **whose** (posse), **where** (lugar), **when** (tempo) e **that** (defining clauses). Exemplos: 'The woman who called you is my aunt'; 'The city where I was born is small'; 'The student whose notebook was lost is here'. Quando é objeto do verbo, o pronome relativo pode ser omitido na defining clause: 'The film (that/which) I watched was great'.\n\n**Defining x non-defining.** A **defining** (restritiva) identifica o substantivo, não leva vírgulas e admite that: 'The students who studied passed'. A **non-defining** (explicativa) acrescenta informação extra, fica entre vírgulas e não admite that: 'My brother, who lives in Recife, is a doctor'. Se a oração puder ser retirada sem alterar quem é o substantivo, ela é non-defining — equivale a 'que, aliás, ...'.",
    keyPoints: [
      "Passiva = be no tempo do verbo principal + particípio passado (is built, was built, is being built, has been sent, will be announced).",
      "Discurso indireto com verbo introdutor no passado recua os tempos: present → past, present perfect → past perfect, will → would, can → could.",
      "Perguntas relatadas perdem auxiliar e inversão (He asked where I lived); ordens usam told/asked + objeto + to + verbo.",
      "who = pessoas; which = coisas; whose = posse; that só em defining clauses.",
      "Defining identifica e não leva vírgulas; non-defining acrescenta informação, fica entre vírgulas e não admite that."
    ],
    tags: ["Inglês", "Gramática", "Voz passiva", "Discurso indireto"]
  });

  data.summaries.push({
    id: "ing-vocab-tematico",
    subjectId: "ingles",
    title: "Vocabulário Temático, Falsos Cognatos e Phrasal Verbs",
    body: "**Tecnologia e internet.** *to browse* (navegar), *to stream* (transmitir online), *to download/upload*, *to log in* (entrar), *to sign up* (cadastrar-se), *password* (senha), *device* (dispositivo), *to share* (compartilhar), *screen time* (tempo de tela), *data privacy* (privacidade de dados), *fake news* e *cyberbullying*.\n\n**Meio ambiente.** *climate change* (mudança climática), *global warming* (aquecimento global), *greenhouse gases* (gases do efeito estufa), *carbon footprint* (pegada de carbono), *deforestation* (desmatamento), *renewable energy* (energia renovável), *fossil fuels* (combustíveis fósseis), *drought* (seca), *flood* (enchente), *waste* (resíduo), *to recycle* e *sustainable development*.\n\n**Saúde e bem-estar.** *healthy habits*, *balanced diet* (alimentação equilibrada), *mental health*, *to work out* (malhar), *well-being* (bem-estar), *stress*, *to feel overwhelmed* (sentir-se sobrecarregado), *prevention* e *vaccination* (vacinação).\n\n**Mídia, consumo e cidadania.** *media* (mídia), *headline* (manchete), *to broadcast* (transmitir), *advertisement/ad* (anúncio), *target audience* (público-alvo), *brand* (marca), *consumer* (consumidor), *citizenship* (cidadania), *rights and duties* (direitos e deveres), *to vote*, *inequality* (desigualdade) e *to volunteer* (ser voluntário).\n\n**Falsos cognatos.** *actually* = na verdade ('atualmente' = currently); *eventually* = finalmente ('eventualmente' = occasionally); *pretend* = fingir ('pretender' = intend); *push* = empurrar ('puxar' = pull); *library* = biblioteca ('livraria' = bookstore); *parents* = pais ('parentes' = relatives); *sensible* = sensato ('sensível' = sensitive); *realize* = perceber ('realizar' = carry out); *attend* = assistir ou frequentar ('atender' = answer); *lecture* = aula ou palestra; *fabric* = tecido; *exit* = saída.\n\n**Phrasal verbs frequentes.** *look for* (procurar), *look after* (cuidar), *look forward to* (aguardar com expectativa; + -ing), *give up* (desistir; + -ing), *carry out* (realizar), *put off* (adiar), *find out* (descobrir), *take part in* (participar), *come up with* (ter uma ideia), *run out of* (ficar sem), *get along with* (dar-se bem), *give in* (ceder), *bring up* (criar ou trazer à tona), *point out* (apontar) e *keep up with* (acompanhar).",
    keyPoints: [
      "Domine listas de vocabulário por tema: tecnologia, meio ambiente, saúde, mídia, consumo e cidadania.",
      "Falsos cognatos: actually = na verdade; eventually = finalmente; library = biblioteca; parents = pais; sensible = sensato.",
      "attend = assistir/frequentar; realize = perceber; push = empurrar; pretend = fingir.",
      "Phrasal verbs: look for (procurar), give up (desistir), carry out (realizar), put off (adiar), find out (descobrir).",
      "look forward to e give up são seguidos de verbo em -ing."
    ],
    tags: ["Inglês", "Vocabulário", "Falsos cognatos", "ENEM"]
  });

  data.summaries.push({
    id: "ing-reading-inferencia",
    subjectId: "ingles",
    title: "Leitura em Inglês: Main Idea, Inferência e Tom",
    body: "**Main idea e topic sentence.** A *main idea* é a mensagem central do texto e costuma aparecer na *topic sentence*, geralmente na primeira ou na última frase do parágrafo. As outras frases são *supporting details* (exemplos, dados, causas). Pergunte 'What is the text mostly about?' e desconfie de alternativas amplas demais ou que repetem só um detalhe.\n\n**Inferência.** *Inference* é concluir o que está implícito com base em pistas do texto, não é adivinhar. De 'People left the beach when the first drops fell' inferimos que começou a chover. Alternativas com termos extremos (*always, never, all, only*) ou que exigem informação de fora do texto costumam estar erradas.\n\n**Purpose e tone.** O *author's purpose* pode ser informar, persuadir, entreter, criticar ou alertar. O *tone* aparece nos adjetivos, modais e escolhas de palavras: objetivo, crítico, irônico, otimista, preocupado. Conectivos como *however* e *but* indicam mudança de direção — a ideia principal costuma vir depois deles.\n\n**Reference words.** Pronomes retomam termos anteriores: *it, they, them* (o substantivo mais próximo compatível), *this/that* (podem resumir toda a ideia anterior), *such*, *the former* (o primeiro), *the latter* (o último) e *who/which*. Substitua o pronome pelo candidato e veja se a frase continua fazendo sentido.\n\n**Fact x opinion.** Um *fact* pode ser verificado (datas, dados, fatos); uma *opinion* expressa avaliação (*best, worst, should, probably*). Expressões como *according to* e *studies show* introduzem fatos atribuídos a uma fonte; adjetivos e advérbios avaliativos revelam opinião.\n\n**Dicas para não travar.** Leia o enunciado, faça uma leitura geral (*skimming*) e depois volte às passagens pedidas. Não pare em palavras desconhecidas: use o contexto, prefixos e sufixos (*un-*, *-less*), cognatos (com cautela, por causa dos falsos cognatos), exemplos e pontuação. Evite traduzir palavra por palavra; título, fonte e imagens também informam.",
    keyPoints: [
      "A main idea costuma estar na topic sentence; as outras frases são supporting details.",
      "Inferência se apoia em pistas do texto: desconfie de termos extremos (always, never, all) e de conclusões que exigem informação externa.",
      "Author's purpose: informar, persuadir, entreter, criticar ou alertar; tone: objetivo, crítico, irônico, otimista etc.",
      "Palavras de referência (it, this, the former, the latter) retomam termos ou ideias anteriores.",
      "Fact é verificável; opinion expressa avaliação (best, should, probably)."
    ],
    tags: ["Inglês", "Leitura", "Interpretação", "ENEM"]
  });

  data.summaries.push({
    id: "ing-writing-connectors",
    subjectId: "ingles",
    title: "Writing: Paragraph Structure, Connectors e Registro",
    body: "**Estrutura do parágrafo.** Um parágrafo bem escrito tem uma **topic sentence** (frase-tópico que anuncia a ideia central, em geral no início), **supporting sentences** (detalhes, exemplos e dados que sustentam a ideia) e, quando cabe, uma **concluding sentence** (fecha o raciocínio ou retoma a ideia sem repetir as mesmas palavras). Um parágrafo deve desenvolver uma única ideia central.\n\n**Contraste e causa.** *However, nevertheless, on the other hand* vêm seguidos de vírgula e ligam orações: 'The plan was cheap; however, it failed.' *Although, though, even though* introduzem oração com sujeito e verbo: 'Although the plan was cheap, it failed.' *Despite* e *in spite of* vêm antes de substantivo ou gerúndio: 'despite the rain', 'in spite of being tired'. Causa: *because, since, as*. Consequência: *therefore, thus, consequently, as a result*.\n\n**Adição, exemplo e ordem.** Para acrescentar: *moreover, in addition, furthermore, besides, also*. Para exemplificar: *for example, for instance, such as, including* (*such as* vem antes de exemplos, sem vírgula depois). Para ordenar: *first, then, after that, finally*. Para concluir: *in short, to sum up, in conclusion*. Para enfatizar: *indeed, in fact*.\n\n**Coesão e coerência.** *Cohesion* é a ligação entre as partes do texto: conectivos, pronomes, demonstrativos, repetição intencional, sinônimos e substituição. *Coherence* é a unidade lógica das ideias. Evite repetir sempre as mesmas palavras e garanta que cada pronome tenha um referente claro.\n\n**Registro formal x informal.** No registro **formal**, evite contrações (*do not*, e não *don't*), gírias e *phrasal verbs* quando houver equivalente mais preciso (*discover* em vez de *find out*); use voz passiva e construções impessoais quando couber. No **informal**, contrações, verbos frasais e frases curtas são naturais. Escolha o registro conforme o destinatário.\n\n**Carta e e-mail.** Estrutura: saudação (*Dear Mr. Silva,* / *Hi Ana,*), abertura com o objetivo (*I am writing to ask about...*), desenvolvimento em parágrafos, fechamento (*I look forward to hearing from you.*) e despedida (*Sincerely,* / *Best regards,* / *Take care,*), seguida do nome. No e-mail formal, use assunto claro, evite emojis e gírias e revise pontuação e ortografia.",
    keyPoints: [
      "Parágrafo = topic sentence + supporting sentences + concluding sentence, com uma única ideia central.",
      "However e therefore ligam orações com vírgula; although vem antes de oração; despite vem antes de substantivo ou gerúndio.",
      "Conectivos de adição (moreover, in addition), exemplo (for instance, such as), ordem (first, then) e conclusão (to sum up).",
      "Coesão liga as partes (conectivos, pronomes, sinônimos); coerência é a unidade lógica das ideias.",
      "Registro formal evita contrações, gírias e phrasal verbs desnecessários; e-mail formal tem saudação, objetivo, fechamento e despedida."
    ],
    tags: ["Inglês", "Escrita", "Conectivos", "ENEM"]
  });

  // ============================================================
  // RESUMOS — FILOSOFIA E SOCIOLOGIA
  // ============================================================
  data.summaries.push({
    id: "filo-antiga",
    subjectId: "filosofia-sociologia",
    title: "Filosofia Antiga: dos Pré-socráticos às Escolas Helenísticas",
    body: "**Do mito ao logos.** A filosofia ocidental nasce na Grécia antiga, nas colônias da Jônia, no século VI a.C., quando a explicação do mundo passa a buscar causas naturais e argumentos racionais (**logos**) em vez de apenas narrativas míticas (**mythos**). Os **pré-socráticos** investigam a *arché*, o princípio originário de tudo: **Tales de Mileto** apontou a água; Anaximandro, o ápeiron (o indeterminado); Anaxímenes, o ar.\n\n**Heráclito, Parmênides e Demócrito.** Heráclito de Éfeso defendia que a realidade é fluxo permanente ('tudo flui') e que a tensão entre contrários gera harmonia. Parmênides de Eleia afirmava o oposto: o ser é uno, eterno e imutável, e a mudança pertence ao mundo sensível da opinião (*doxa*), não ao caminho da verdade (*aletheia*). Demócrito explicou a realidade por átomos indivisíveis movendo-se no vazio, o **atomismo**.\n\n**Sofistas e Sócrates.** Os **sofistas** (Protágoras, Górgias) ensinavam retórica na Atenas democrática; para Protágoras, 'o homem é a medida de todas as coisas'. **Sócrates** (469–399 a.C.) nada escreveu; conhecemos seu pensamento por Platão. Seu método era o diálogo: a **ironia** levava o interlocutor a reconhecer sua ignorância, e a **maiêutica** (arte de partejar) o ajudava a conceber o conceito. Identificava virtude e conhecimento; foi condenado à morte em 399 a.C.\n\n**Platão.** Na teoria das **Ideias** (ou Formas), o mundo sensível é cópia imperfeita do mundo inteligível, eterno e imutável. A **alegoria da caverna** (*A República*, livro VII) representa a educação como libertação: sair das sombras para a luz das Ideias. A alma imortal é tripartida (razão, coragem e apetite) e espelha a cidade justa: governantes, guardiões e produtores.\n\n**Aristóteles.** Para ele, a forma está na própria coisa (matéria + forma), e a **metafísica** estuda o ser enquanto ser. Criou a **lógica** formal (silogismo), defendeu na ética as **virtudes** como meio-termo entre excesso e falta, guiadas pela prudência (*phronesis*), com a felicidade (*eudaimonia*) como fim, e definiu o homem como animal político.\n\n**Escolas helenísticas.** Após Alexandre, a filosofia busca a vida boa. O **epicurismo** (Epicuro) entende o prazer como ausência de dor e de perturbação (*ataraxia*). O **estoicismo** (Zenão e, depois, Sêneca, Epicteto e Marco Aurélio) ensina a viver conforme a natureza e a razão, sendo a virtude o único bem. O **ceticismo** (Pirro) suspende o juízo (*epoché*) diante da impossibilidade de conhecer, buscando a tranquilidade.",
    keyPoints: [
      "Pré-socráticos buscam a arché: Tales (água), Anaximandro (ápeiron), Anaxímenes (ar); Heráclito (fluxo), Parmênides (ser imutável), Demócrito (átomos).",
      "Sócrates: ironia (reconhecer a ignorância) e maiêutica (conceber o conceito pelo diálogo); nada escreveu.",
      "Platão: mundo das Ideias x mundo sensível; alegoria da caverna = educação como libertação; alma tripartida e cidade justa.",
      "Aristóteles: forma na coisa, lógica, virtude como meio-termo guiado pela prudência, felicidade (eudaimonia) e homem como animal político.",
      "Helenísticas: epicurismo (prazer sem perturbação), estoicismo (viver conforme a natureza e a razão), ceticismo (suspensão do juízo)."
    ],
    tags: ["Filosofia", "Filosofia antiga", "Ética", "ENEM"]
  });

  data.summaries.push({
    id: "filo-moderna-epistemologia",
    subjectId: "filosofia-sociologia",
    title: "Filosofia Moderna: Conhecimento, Contrato e Ciência",
    body: "**Racionalismo: Descartes.** Para **Descartes** (1596–1650), a verdade deve ser encontrada pela razão, com o método da dúvida: duvidar de tudo o que admite dúvida (sentidos, sonho, um deus enganador) até chegar a algo indubitável. Mesmo duvidando, não posso duvidar de que penso: **cogito ergo sum** ('penso, logo existo'). Daí distingue a substância pensante (*res cogitans*) da substância extensa (*res extensa*) — o dualismo — e admite ideias inatas, como Deus, o eu e o infinito.\n\n**Empirismo: Locke, Berkeley e Hume.** Para os empiristas, todo conhecimento vem da experiência. **Locke** (1690) compara a mente a uma folha em branco (*tabula rasa*): as ideias derivam de sensações e reflexões, e há qualidades primárias (extensão, movimento) e secundárias (cor, som). **Berkeley** radicaliza: 'ser é ser percebido' (*esse est percipi*), não há matéria independente da percepção. **Hume** mostra que a causalidade não é observada, mas inferida pelo hábito: vemos a sucessão constante de fatos, não uma conexão necessária.\n\n**Criticismo: Kant.** **Kant** (1724–1804), na *Crítica da Razão Pura* (1781), propõe uma 'revolução copernicana': os objetos se conformam às formas do sujeito. Espaço e tempo são formas a priori da sensibilidade, e as categorias (como a causalidade) organizam a experiência. Conhecemos apenas o **fenômeno**; a **coisa em si** (*noumenon*) é incognoscível. Os **juízos sintéticos a priori** ampliam o conhecimento e, ao mesmo tempo, são universais e necessários.\n\n**Contratualistas.** **Hobbes** (*Leviatã*, 1651) parte do estado de natureza como guerra de todos contra todos e justifica um soberano forte como saída. **Locke** (1690) defende direitos naturais à vida, à liberdade e à propriedade: o governo só é legítimo por consentimento e, se trair esse fim, há direito de resistência. **Rousseau** (*O Contrato Social*, 1762) afirma que a sociedade corrompe o homem naturalmente bom e que o pacto legítimo expressa a **vontade geral**, com soberania popular.\n\n**Nascimento da ciência moderna.** **Francis Bacon** (*Novum Organum*, 1620) valoriza o método indutivo e experimental e critica preconceitos ('ídolos'): saber é poder. **Galileu** une observação, experimento e linguagem matemática (leis da queda dos corpos, telescópio) e é condenado em 1633 por defender o heliocentrismo. **Newton** (*Principia*, 1687) formula as leis do movimento e a gravitação universal, unindo razão e experiência.",
    keyPoints: [
      "Descartes: dúvida metódica leva ao cogito ('penso, logo existo') e ao dualismo res cogitans x res extensa.",
      "Empirismo: Locke (tabula rasa), Berkeley (esse est percipi) e Hume (causalidade como hábito, não conexão observada).",
      "Kant: 'revolução copernicana', juízos sintéticos a priori, fenômeno conhecível x coisa em si incognoscível.",
      "Contratualistas: Hobbes (soberano forte contra a guerra de todos), Locke (direitos naturais e resistência), Rousseau (vontade geral e soberania popular).",
      "Ciência moderna: Bacon (método indutivo-experimental), Galileu (observação e matemática), Newton (leis do movimento e gravitação)."
    ],
    tags: ["Filosofia", "Epistemologia", "Filosofia moderna", "ENEM"]
  });

  data.summaries.push({
    id: "filo-etica-politica",
    subjectId: "filosofia-sociologia",
    title: "Ética e Filosofia Política: Virtude, Dever, Justiça e Direitos",
    body: "**Ética das virtudes.** Em vez de perguntar apenas 'o que devo fazer?', pergunta 'que tipo de pessoa devo ser?'. Para **Aristóteles**, a virtude é hábito e meio-termo entre excesso e falta — a coragem fica entre a covardia e a temeridade —, e a prudência (*phronesis*) permite julgar cada caso. O fim da vida é a felicidade (*eudaimonia*). No século XX, foi retomada por Elizabeth Anscombe, Alasdair MacIntyre e Martha Nussbaum.\n\n**Utilitarismo.** Para **Jeremy Bentham**, a ação correta é a que produz mais prazer e menos dor para o maior número de pessoas (princípio da utilidade). **John Stuart Mill** (1806–1873) refinou a proposta: há prazeres superiores e inferiores ('melhor ser Sócrates insatisfeito do que um tolo satisfeito'), e a utilidade deve considerar a qualidade, não só a quantidade.\n\n**Deontologia kantiana.** Para **Kant**, a moral não depende das consequências, mas da intenção de agir por dever. O **imperativo categórico** manda agir somente segundo uma máxima que possa ser universalizada e tratar a humanidade, em si e nos outros, sempre como fim, nunca apenas como meio. Pessoas têm dignidade e autonomia, não preço.\n\n**Ética do cuidado.** Carol Gilligan, em *Uma Voz Diferente* (1982), criticou teorias morais centradas apenas na justiça por ignorarem a experiência da responsabilidade concreta com o outro; Nel Noddings sistematizou a ética do cuidado como relação e atenção ao outro particular. O cuidado aparece em debates sobre saúde, infância e o trabalho doméstico, historicamente atribuído às mulheres e pouco valorizado.\n\n**Justiça e liberdade.** **Rawls** (*Uma Teoria da Justiça*, 1971) usa o 'véu da ignorância': sem saber nossa posição social, escolheríamos liberdades básicas iguais e só aceitaríamos desigualdades que beneficiassem os menos favorecidos (princípio da diferença). **Nozick** critica a redistribuição forçada e defende um Estado mínimo, com direitos individuais invioláveis. **Hannah Arendt** desloca a política para a ação plural no espaço público; no julgamento de Eichmann (1963), fala em 'banalidade do mal' para a irreflexão que permite a pessoas comuns colaborar com atrocidades.\n\n**Direitos humanos e democracia.** A **Declaração Universal dos Direitos Humanos** (ONU, 1948) responde ao Holocausto e proclama direitos universais e indivisíveis; Arendt formula o 'direito a ter direitos'. No Brasil, a Constituição de 1988 é chamada 'Constituição Cidadã'. Democracia é governo do povo, sempre em tensão entre igualdade formal e participação efetiva.",
    keyPoints: [
      "Virtudes (Aristóteles): meio-termo entre excesso e falta, guiado pela prudência; fim é a eudaimonia.",
      "Utilitarismo: Bentham (maior prazer para o maior número) e Mill (qualidade dos prazeres; 'melhor ser Sócrates insatisfeito...').",
      "Kant: imperativo categórico — universalizar a máxima e tratar a humanidade como fim, nunca apenas como meio.",
      "Ética do cuidado (Gilligan, Noddings): responsabilidade concreta e atenção ao outro particular.",
      "Rawls (véu da ignorância e princípio da diferença) x Nozick (Estado mínimo); Arendt: ação plural, banalidade do mal, direito a ter direitos."
    ],
    tags: ["Filosofia", "Ética", "Filosofia política", "ENEM"]
  });

  data.summaries.push({
    id: "socio-classicos",
    subjectId: "filosofia-sociologia",
    title: "Sociologia Clássica: Comte, Durkheim, Weber e Marx",
    body: "**Contexto.** A Sociologia surge no século XIX, na Europa, após as Revoluções Industrial e Francesa (1789): urbanização, êxodo rural, proletariado e fim da ordem feudal impuseram entender a nova sociedade. **Auguste Comte** (1798–1857) criou o termo 'sociologia' e propôs a lei dos três estados (teológico, metafísico e positivo), confiando na ciência para a ordem e o progresso.\n\n**Durkheim.** Para **Émile Durkheim** (1858–1917), a Sociologia estuda os **fatos sociais**: maneiras de agir, pensar e sentir exteriores ao indivíduo, coercitivas e gerais, que devem ser tratadas 'como coisas'. Em *Da Divisão do Trabalho Social* (1893), distingue a **solidariedade mecânica** (sociedades tradicionais, consciência coletiva forte, semelhança entre os membros) da **solidariedade orgânica** (sociedades modernas, divisão do trabalho e interdependência). Em *O Suicídio* (1897), mostra que até o ato mais pessoal tem origem social e estuda os tipos egoísta, altruísta e anômico; **anomia** é o enfraquecimento das normas.\n\n**Weber.** **Max Weber** (1864–1920) define a Sociologia como a ciência que busca **compreender a ação social** — conduta dotada de sentido voltada para outros. Distingue quatro tipos de ação: racional com relação a fins, racional com relação a valores, afetiva e tradicional. A dominação legítima pode ser **tradicional, carismática ou racional-legal** (a burocracia moderna é seu exemplo típico). Em *A Ética Protestante e o Espírito do Capitalismo* (1904–1905), relaciona a ascese calvinista à formação do capitalismo, sem defender causalidade simples.\n\n**Marx.** Para **Karl Marx** (1818–1883), a história se explica pela **luta de classes** e pelos **modos de produção** (base material), sobre os quais se ergue a superestrutura (Estado, direito, religião, ideologia). No capitalismo, a burguesia se apropria do trabalho do proletariado: a **mais-valia** é o valor produzido pelo trabalhador e não pago no salário, fonte do lucro. O trabalhador também se **aliena**, pois não controla o produto, o processo nem a própria vida; a ideologia faz os interesses da classe dominante parecerem universais.\n\n**Herança contemporânea.** Durkheim inspira o funcionalismo (Parsons e Merton, com funções manifestas e latentes); Weber, a sociologia compreensiva; Marx, a teoria crítica (Escola de Frankfurt) e os estudos sobre classes e trabalho. Autores como Bourdieu (capital cultural, *habitus*) renovam essas heranças. As três tradições convivem e rendem mais combinadas do que tratadas como escolhas exclusivas.",
    keyPoints: [
      "Sociologia nasce no século XIX, após as Revoluções Industrial e Francesa; Comte cria o termo e a lei dos três estados.",
      "Durkheim: fato social = exterior, coercitivo e geral; solidariedade mecânica x orgânica; anomia; suicídio como fato social.",
      "Weber: ação social e seus quatro tipos; dominação tradicional, carismática e racional-legal; burocracia; ética protestante.",
      "Marx: modos de produção, mais-valia, alienação, ideologia e luta de classes.",
      "Herança: Durkheim → funcionalismo; Weber → sociologia compreensiva; Marx → teoria crítica."
    ],
    tags: ["Sociologia", "Clássicos", "Teoria social", "ENEM"]
  });

  data.summaries.push({
    id: "socio-brasil-cultura",
    subjectId: "filosofia-sociologia",
    title: "Sociedade Brasileira, Cidadania e Cultura",
    body: "**Formação social do Brasil.** A colonização portuguesa, a partir de 1500, organizou-se em torno do latifúndio, da monocultura (pau-brasil, açúcar, café) e do trabalho escravo, voltada à exportação — leitura de Caio Prado Júnior em *Formação do Brasil Contemporâneo* (1942). A abolição, em 13 de maio de 1888 (Lei Áurea), não veio com políticas de integração, e a imigração europeia e asiática foi incentivada a partir do século XIX.\n\n**Desigualdade e racismo estrutural.** A República herdou a concentração de terras (Lei de Terras de 1850) e o racismo, que persiste em desigualdades de renda, escolaridade e violência. O **racismo estrutural** (Silvio Almeida) não é apenas atitude individual, mas parte das instituições e da economia. Os quilombos e o Movimento Negro são formas históricas de resistência.\n\n**Cidadania e Constituição de 1988.** Para T. H. Marshall, cidadania reúne direitos civis, políticos e sociais. No Brasil, José Murilo de Carvalho (*Cidadania no Brasil*, 2002) descreve uma cidadania 'concedida' pelo Estado, com direitos sociais antes dos políticos (CLT, 1943). A **Constituição de 1988**, a 'Constituição Cidadã', ampliou direitos fundamentais, sociais e políticos, mas sua efetivação enfrenta desigualdades e violência.\n\n**Movimentos sociais e globalização.** Os movimentos sociais são ações coletivas que reivindicam direitos: sindicatos e Diretas Já (1984), movimento negro (MNU, 1978), feminismo, MST (1984), movimento indígena e LGBTQIA+. A globalização intensifica fluxos econômicos, culturais e informacionais e a comunicação em redes (Manuel Castells), mas aprofunda desigualdades e provoca reações nacionalistas e conservadoras.\n\n**Cultura, identidade e etnocentrismo.** Cultura é o conjunto aprendido e compartilhado de símbolos, valores e práticas — não se confunde com erudição. **Etnocentrismo** é julgar outras culturas pelos próprios padrões (como o eurocentrismo); o **relativismo cultural** procura compreender cada cultura em seu contexto. Para Stuart Hall, a identidade cultural é processo e mistura, não essência fixa.\n\n**Indústria cultural e cultura de massa.** **Adorno e Horkheimer** (*Dialética do Esclarecimento*, 1947), da Escola de Frankfurt, criaram o termo **indústria cultural** para bens culturais produzidos como mercadorias padronizadas, que tendem ao conformismo. **Walter Benjamin** via na reprodução técnica a perda da 'aura' da obra de arte. A **cultura de massa** designa produtos para grandes públicos — que não são necessariamente passivos.",
    keyPoints: [
      "Colonização baseada em latifúndio, monocultura e escravidão; abolição em 13 de maio de 1888 sem políticas de integração.",
      "Racismo estrutural (Silvio Almeida): o racismo integra instituições e economia, não apenas atitudes individuais.",
      "Cidadania no Brasil (José Murilo de Carvalho): direitos 'concedidos' e sociais antes dos políticos; Constituição de 1988 é a 'Constituição Cidadã'.",
      "Cultura não é erudição; etnocentrismo julga outras culturas pelos próprios padrões, relativismo cultural busca compreendê-las no contexto.",
      "Indústria cultural (Adorno e Horkheimer): cultura como mercadoria padronizada; Benjamin: perda da aura com a reprodutibilidade técnica."
    ],
    tags: ["Sociologia", "Brasil", "Cidadania", "Cultura"]
  });

  // ============================================================
  // DECKS
  // ============================================================
  data.decks.push({
    id: "deck-ing-grammar-advanced",
    subjectId: "ingles",
    title: "Inglês Avançado: Passiva, Discurso Indireto e Relativas",
    cards: [
      { front: "Como se forma a voz passiva nos tempos principais? Dê exemplos.", back: "Com be no tempo do verbo principal + particípio passado: 'The house is cleaned every week' (present), 'The house was cleaned yesterday' (past) e 'The letter has been sent' (present perfect)." },
      { front: "Transforme em passiva: 'Someone stole my bike yesterday.'", back: "'My bike was stolen yesterday.' O agente (by someone) é omitido porque é desconhecido ou irrelevante." },
      { front: "Transforme em passiva: 'They are building a new school.'", back: "'A new school is being built.' O present continuous passivo usa is/are being + particípio." },
      { front: "Quantas passivas aceita 'The teacher gave me a book'? Escreva-as.", back: "Duas: 'I was given a book' (primeiro objeto como sujeito) e 'A book was given to me' (segundo objeto como sujeito)." },
      { front: "Em reported speech, como os tempos verbais recuam quando o verbo introdutor está no passado?", back: "Present simple → past simple; present continuous → past continuous; past simple e present perfect → past perfect; will → would; can → could; must → had to." },
      { front: "Passe para o discurso indireto: She said, 'I am writing a letter.'", back: "She said (that) she was writing a letter. O present continuous vira past continuous e 'I' vira 'she'." },
      { front: "Passe para o discurso indireto: He asked, 'Where do you live?'", back: "He asked where I lived. A pergunta perde o auxiliar e a inversão, e não leva ponto de interrogação." },
      { front: "Como se relatam ordens e pedidos em inglês?", back: "Com told/asked + objeto + to + verbo: 'She told me to wait' (ordem), 'He asked us to help' (pedido); na negativa, not to + verbo." },
      { front: "Que expressões de tempo e lugar mudam no discurso indireto?", back: "now → then, today → that day, tomorrow → the next day, yesterday → the day before, here → there, this → that, ago → before." },
      { front: "Qual a diferença entre who, which e whose?", back: "Who retoma pessoas, which retoma coisas e whose indica posse: 'The boy whose father is a teacher is my friend.'" },
      { front: "Defining x non-defining relative clause: qual a diferença?", back: "Defining identifica o substantivo, não leva vírgulas e admite that; non-defining acrescenta informação extra, fica entre vírgulas e não admite that." },
      { front: "Em que caso o pronome relativo pode ser omitido?", back: "Quando funciona como objeto do verbo na defining clause: 'The film (that/which) I watched was great.'" },
      { front: "Corrija a frase: 'The book was wrote by Machado de Assis.'", back: "'The book was written by Machado de Assis.' O particípio de write é written, não wrote." },
      { front: "Por que 'The bridge collapsed in 1970' não pode ir para a voz passiva?", back: "Porque collapse é verbo intransitivo: não tem objeto direto, e só verbos transitivos diretos admitem passiva." }
    ]
  });

  data.decks.push({
    id: "deck-ing-vocab-reading-writing",
    subjectId: "ingles",
    title: "Inglês: Vocabulário Temático, Leitura e Escrita",
    cards: [
      { front: "No contexto da internet, o que significam 'to browse' e 'to stream'?", back: "To browse = navegar (por sites, páginas); to stream = assistir ou ouvir conteúdo online sem precisar baixar o arquivo." },
      { front: "Traduza: 'deforestation', 'carbon footprint' e 'renewable energy'.", back: "Desmatamento, pegada de carbono e energia renovável." },
      { front: "O que significam 'well-being' e 'to work out'?", back: "Well-being = bem-estar (físico e mental); to work out = malhar, fazer exercício físico." },
      { front: "Explique a diferença entre 'actually' e 'currently'.", back: "Actually = na verdade (é falso cognato de 'atualmente'); 'atualmente' se diz currently ou nowadays." },
      { front: "O que significam 'library', 'parents' e 'sensible'? Cuidado com os falsos cognatos.", back: "Library = biblioteca (não livraria, que é bookstore); parents = pais (não parentes, relatives); sensible = sensato (não sensível, sensitive)." },
      { front: "'Push' e 'attend' são falsos cognatos. O que significam de fato?", back: "Push = empurrar (puxar = pull); attend = assistir ou frequentar (atender = answer)." },
      { front: "Dê o significado de 'give up', 'carry out' e 'put off'.", back: "Give up = desistir; carry out = realizar, executar (carry out research); put off = adiar." },
      { front: "O que significam 'find out', 'look for' e 'look forward to'?", back: "Find out = descobrir; look for = procurar; look forward to = aguardar com expectativa, sempre seguido de -ing ('I look forward to seeing you')." },
      { front: "O que é a topic sentence de um parágrafo?", back: "É a frase que anuncia a ideia central do parágrafo, geralmente no início; as demais são supporting sentences (detalhes e exemplos)." },
      { front: "Como se define 'inference' em leitura?", back: "É concluir o que está implícito no texto com base em pistas e evidências, sem adivinhar nem trazer opinião de fora." },
      { front: "'However' e 'although': qual a diferença de estrutura?", back: "However liga orações e vem com vírgula ('The plan was cheap; however, it failed'); although introduz oração com sujeito e verbo ('Although the plan was cheap, it failed')." },
      { front: "Depois de 'despite', que tipo de palavra aparece?", back: "Substantivo ou gerúndio: 'despite the rain', 'despite being tired'; não uma oração com sujeito e verbo (para isso usa-se although)." },
      { front: "Qual é a estrutura básica de um e-mail formal em inglês?", back: "Saudação (Dear Mr. Silva,), objetivo (I am writing to...), desenvolvimento em parágrafos, fechamento (I look forward to hearing from you.) e despedida (Sincerely, / Best regards,) seguida do nome." }
    ]
  });

  data.decks.push({
    id: "deck-filo-antiga-moderna",
    subjectId: "filosofia-sociologia",
    title: "Filosofia Antiga e Moderna: dos Pré-socráticos a Kant",
    cards: [
      { front: "O que investigavam os pré-socráticos e qual arché cada um propôs?", back: "Buscavam a arché (princípio originário de tudo) por causas naturais e racionais. Tales: a água; Anaximandro: o ápeiron (indeterminado); Anaxímenes: o ar." },
      { front: "Compare Heráclito e Parmênides sobre a mudança.", back: "Heráclito: tudo flui, a mudança é real e a tensão entre contrários gera harmonia. Parmênides: o ser é uno e imutável; a mudança pertence ao mundo sensível da opinião (doxa)." },
      { front: "O que são a ironia e a maiêutica de Sócrates?", back: "A ironia, pelas perguntas, leva o interlocutor a reconhecer sua ignorância; a maiêutica (arte de partejar) o ajuda a conceber o conceito. Sócrates nada escreveu." },
      { front: "O que representa a alegoria da caverna, de Platão?", back: "O caminho da educação (paideia): sair do mundo sensível das sombras para o mundo inteligível das Ideias, com a dificuldade do filósofo que retorna para libertar os outros." },
      { front: "Como Platão relaciona alma e cidade em A República?", back: "A alma tripartida (razão, coragem e apetite) espelha a cidade justa: governantes, guardiões e produtores, cada parte cumprindo sua função sob a razão." },
      { front: "Qual a diferença entre Platão e Aristóteles sobre as Ideias?", back: "Para Platão, as Ideias existem em um mundo inteligível separado do sensível; para Aristóteles, a forma está na própria coisa, que é composta de matéria e forma." },
      { front: "O que é a eudaimonia na ética aristotélica e como alcançá-la?", back: "É a felicidade, fim último da vida, alcançada pelo hábito das virtudes — meio-termo entre excesso e falta, discernido pela prudência (phronesis)." },
      { front: "Estoicismo, epicurismo e ceticismo: o que cada escola helenística busca?", back: "Todas buscam a vida boa: estoicos, viver conforme a natureza e a razão, sendo a virtude o único bem; epicuristas, o prazer como ausência de dor e perturbação; céticos, a suspensão do juízo (epoché)." },
      { front: "O que é o cogito de Descartes?", back: "É a primeira certeza a que chega a dúvida metódica: mesmo duvidando de tudo, não posso duvidar de que penso. 'Penso, logo existo' (cogito ergo sum)." },
      { front: "Qual a diferença entre racionalismo e empirismo?", back: "O racionalismo (Descartes) confia na razão e em ideias inatas; o empirismo (Locke, Berkeley, Hume) faz todo o conhecimento derivar da experiência — Locke fala em tabula rasa." },
      { front: "O que Berkeley e Hume acrescentam ao empirismo?", back: "Berkeley: 'ser é ser percebido' (esse est percipi), não há matéria independente da percepção. Hume: a causalidade não é observada, mas inferida pelo hábito de ver sucessões constantes." },
      { front: "Em Kant, o que é um juízo sintético a priori e qual a diferença entre fenômeno e coisa em si?", back: "O juízo sintético a priori amplia o conhecimento (sintético) e é universal e necessário (a priori), como 'todo acontecimento tem causa'. Conhecemos apenas o fenômeno, organizado por espaço, tempo e categorias; a coisa em si (noumenon) é incognoscível." },
      { front: "Compare Hobbes, Locke e Rousseau no contratualismo.", back: "Hobbes: o pacto entrega poder ao soberano para sair da guerra de todos contra todos. Locke: governo por consentimento para proteger vida, liberdade e propriedade. Rousseau: o contrato expressa a vontade geral e a soberania popular." },
      { front: "O que caracteriza a ciência moderna em Bacon, Galileu e Newton?", back: "Bacon: método indutivo e experimental e crítica aos 'ídolos' (saber é poder). Galileu: observação e matematização da natureza, contrariando o geocentrismo. Newton: leis do movimento e gravitação universal, unindo razão e experiência." }
    ]
  });

  data.decks.push({
    id: "deck-filo-etica-politica",
    subjectId: "filosofia-sociologia",
    title: "Ética e Filosofia Política: Virtude, Dever, Justiça e Direitos",
    cards: [
      { front: "O que a ética das virtudes pergunta e como Aristóteles define a virtude?", back: "Pergunta 'que tipo de pessoa devo ser?'. Para Aristóteles, a virtude é hábito e meio-termo entre excesso e falta, discernido pela prudência (phronesis), tendo a eudaimonia como fim." },
      { front: "Qual é o princípio da utilidade em Bentham?", back: "A ação correta é a que produz mais prazer e menos dor para o maior número de pessoas; a moral se mede pelas consequências." },
      { front: "O que Mill acrescentou ao utilitarismo?", back: "A distinção entre prazeres superiores e inferiores ('melhor ser Sócrates insatisfeito do que um tolo satisfeito'): a utilidade deve considerar a qualidade, não só a quantidade, do prazer." },
      { front: "Qual é a crítica mais comum ao utilitarismo?", back: "O cálculo utilitarista pode justificar o sacrifício de direitos individuais em nome da maioria, além de ser difícil medir e somar felicidade." },
      { front: "Quais são as duas formulações famosas do imperativo categórico de Kant?", back: "Agir somente segundo uma máxima que possa ser universalizada; e tratar a humanidade, em si e nos outros, sempre como fim, nunca apenas como meio." },
      { front: "O que é a 'boa vontade' para Kant?", back: "É agir por dever, e não por inclinação ou interesse nas consequências; a moralidade está na intenção, não no resultado da ação." },
      { front: "O que propõe a ética do cuidado e quem a formulou?", back: "Carol Gilligan (Uma Voz Diferente, 1982) e Nel Noddings destacam a responsabilidade concreta e a atenção ao outro em relações particulares, para além de princípios universais de justiça." },
      { front: "Como Rawls constrói a justiça como equidade?", back: "Na posição original, sob o 'véu da ignorância', escolheríamos liberdades básicas iguais, igualdade de oportunidades e o princípio da diferença: desigualdades só se beneficiarem os menos favorecidos." },
      { front: "Qual é a crítica de Nozick a Rawls?", back: "Defende um Estado mínimo e direitos individuais invioláveis: a redistribuição forçada de recursos violaria a liberdade das pessoas." },
      { front: "O que Hannah Arendt entende por política?", back: "A ação e o discurso plurais no espaço público; a liberdade política nasce da pluralidade, e o totalitarismo destrói esse espaço e a própria pluralidade." },
      { front: "O que é a 'banalidade do mal' em Hannah Arendt?", back: "No julgamento de Eichmann (1963), Arendt mostrou que pessoas comuns podem colaborar com atrocidades por irreflexão e ausência de pensamento crítico, não por serem monstros." },
      { front: "O que significa 'direito a ter direitos' em Arendt?", back: "É o direito de pertencer a uma comunidade política que reconheça a pessoa como sujeito de direitos; sem isso, os demais direitos ficam sem proteção." },
      { front: "Compare ética da justiça e ética do cuidado.", back: "A ética da justiça enfatiza princípios universais, imparcialidade e direitos; a ética do cuidado enfatiza relações concretas, responsabilidade e contexto. São complementares." },
      { front: "Quais marcos dos direitos humanos e da democracia estão ligados a esse debate?", back: "A Declaração Universal dos Direitos Humanos (ONU, 1948), resposta ao Holocausto, proclama direitos universais e indivisíveis; no Brasil, a Constituição de 1988 é a 'Constituição Cidadã'." }
    ]
  });

  data.decks.push({
    id: "deck-socio-classicos-brasil",
    subjectId: "filosofia-sociologia",
    title: "Sociologia Clássica e Sociedade Brasileira",
    cards: [
      { front: "Em que contexto histórico surge a Sociologia e qual foi o papel de Comte?", back: "Surge no século XIX, após as Revoluções Industrial e Francesa, diante da urbanização e do proletariado. Comte criou o termo 'sociologia', a lei dos três estados e o lema ordem e progresso." },
      { front: "O que é um fato social para Durkheim?", back: "É uma maneira de agir, pensar e sentir exterior ao indivíduo, coercitiva e geral; a Sociologia deve estudá-los como coisas." },
      { front: "Qual a diferença entre solidariedade mecânica e orgânica em Durkheim?", back: "Mecânica: sociedades tradicionais, consciência coletiva forte e semelhança entre os membros. Orgânica: sociedades modernas, divisão do trabalho e interdependência." },
      { front: "O que é anomia em Durkheim?", back: "É a ausência ou o enfraquecimento das normas sociais; aparece, por exemplo, no suicídio anômico, ligado a crises e mudanças rápidas." },
      { front: "O que Weber entende por ação social e quais são seus quatro tipos?", back: "Conduta carregada de sentido, orientada para outros. Tipos: racional com relação a fins, racional com relação a valores, afetiva e tradicional." },
      { front: "Quais são os três tipos puros de dominação legítima em Weber?", back: "Tradicional (costumes e patriarcado), carismática (qualidades excepcionais do líder) e racional-legal (leis, estatutos e burocracia)." },
      { front: "Qual é a tese de Weber em A Ética Protestante e o Espírito do Capitalismo?", back: "A disciplina ascética do calvinismo teria favorecido a formação do 'espírito' do capitalismo; Weber não afirma que a religião seja a causa única." },
      { front: "O que é a mais-valia para Marx?", back: "É o valor produzido pelo trabalhador e não pago no salário, apropriado pelo capitalista; é a fonte do lucro no capitalismo." },
      { front: "O que são alienação e ideologia em Marx?", back: "Alienação: o trabalhador não controla o produto nem o processo e se torna estranho a si mesmo. Ideologia: as ideias da classe dominante aparecem como universais, mascarando a dominação." },
      { front: "Como as três tradições clássicas influenciam a sociologia contemporânea?", back: "Durkheim inspira o funcionalismo; Weber, a sociologia compreensiva e estudos da ação; Marx, a teoria crítica e estudos sobre classes e trabalho." },
      { front: "Como se manifesta o racismo estrutural na sociedade brasileira?", back: "Herança da escravidão, abolida em 13 de maio de 1888 sem políticas de integração, o racismo integra instituições e economia, gerando desigualdades de renda, escolaridade e violência (Silvio Almeida)." },
      { front: "Como se deu a construção da cidadania no Brasil?", back: "José Murilo de Carvalho mostra uma cidadania 'concedida', com direitos sociais chegando antes dos políticos para grande parte da população (CLT, 1943); a Constituição de 1988 ampliou direitos e universalizou o voto." },
      { front: "Qual a diferença entre etnocentrismo e relativismo cultural?", back: "Etnocentrismo é julgar outras culturas pelos próprios padrões (como o eurocentrismo); relativismo cultural é procurar compreender cada cultura em seu contexto. Stuart Hall lembra que identidade cultural é processo e mistura." },
      { front: "O que é indústria cultural para Adorno e Horkheimer?", back: "É a transformação de bens culturais em mercadorias padronizadas para consumo massivo (Dialética do Esclarecimento, 1947); Benjamin, antes, falou da perda da 'aura' da obra de arte com a reprodutibilidade técnica." }
    ]
  });

  // ============================================================
  // QUIZZES
  // ============================================================
  data.quizzes.push({
    id: "quiz-ing-grammar-advanced",
    subjectId: "ingles",
    title: "Quiz de Inglês Avançado: Passiva, Discurso Indireto e Relativas",
    questions: [
      {
        prompt: "Leia a manchete: 'The new hospital ___ next year.' Qual alternativa completa corretamente a frase na voz passiva?",
        options: ["is built", "was built", "has built", "will be built"],
        answer: 3,
        explanation: "A passiva de futuro é formada por will + be + particípio passado: 'will be built'. 'Was built' indicaria passado, 'is built' indicaria presente e 'has built' está na voz ativa (alguém construiu)."
      },
      {
        prompt: "Transformando 'They are repairing the bridge' para a voz passiva, obtém-se:",
        options: ["The bridge is repaired.", "The bridge is being repaired.", "The bridge was being repaired.", "The bridge has been repaired."],
        answer: 1,
        explanation: "O present continuous passivo usa is/are + being + particípio: 'is being repaired'. 'Is repaired' é present simple passivo, 'was being repaired' é past continuous passivo e 'has been repaired' é present perfect passivo."
      },
      {
        prompt: "Choose the correct reported form for: She said, 'I have finished my homework.'",
        options: ["She said she has finished her homework.", "She said she finished my homework.", "She said she had finished her homework.", "She said I had finished her homework."],
        answer: 2,
        explanation: "Com verbo introdutor no passado, o present perfect recua para past perfect (had finished) e 'my' muda para 'her'. A opção A erra por não recuar o tempo, e a D troca o pronome ('I' em vez de 'she')."
      },
      {
        prompt: "In 'He asked, \"Do you like coffee?\"', the correct reported version is:",
        options: ["He asked if I liked coffee.", "He asked did I like coffee.", "He asked that I like coffee.", "He asked if I like coffee."],
        answer: 0,
        explanation: "Perguntas de yes/no são relatadas com if/whether, sem auxiliar e com o tempo recuado: 'He asked if I liked coffee.' A opção B mantém a ordem interrogativa, e a D não recua o present simple para past simple."
      },
      {
        prompt: "Complete: 'My sister, ___ lives in Salvador, is a biologist.'",
        options: ["that", "which", "whose", "who"],
        answer: 3,
        explanation: "O antecedente é uma pessoa (my sister) e a oração é uma non-defining clause (entre vírgulas), que admite who, mas não that. 'Which' seria para coisas e 'whose' indicaria posse."
      },
      {
        prompt: "Qual das frases emprega corretamente uma defining relative clause?",
        options: ["My father, who is a painter, loves art.", "The students who studied passed the exam.", "The city, where I live, is big.", "Ana, who works here, is my friend."],
        answer: 1,
        explanation: "A defining clause identifica o substantivo e não leva vírgulas: 'The students who studied passed' separa quais estudantes passaram. As demais frases trazem orações entre vírgulas, típicas de non-defining clauses."
      },
      {
        prompt: "A frase 'He said, \"I will call you tomorrow\"' em discurso indireto fica:",
        options: ["He said he would call me the next day.", "He said he will call me tomorrow.", "He said he would called me the next day.", "He said he calls me the next day."],
        answer: 0,
        explanation: "Will recua para would, 'you' vira 'me' e tomorrow vira the next day: 'He said he would call me the next day.' A opção B não faz o recuo, e a C usa o verbo na forma errada ('would called')."
      },
      {
        prompt: "Complete a frase na voz passiva: 'The rules ___ by all employees.' (must / follow)",
        options: ["must follow", "must been followed", "must be followed", "must to be followed"],
        answer: 2,
        explanation: "Com modais, a passiva é modal + be + particípio passado: 'must be followed'. 'Must follow' está na voz ativa, e 'must to be followed' erra por colocar to depois do modal."
      },
      {
        prompt: "Em 'The teacher told us, \"Don't arrive late\"', o discurso indireto correto é:",
        options: ["The teacher told us don't arrive late.", "The teacher told us to not arriving late.", "The teacher told us not arrive late.", "The teacher told us not to arrive late."],
        answer: 3,
        explanation: "Ordens negativas são relatadas com told/asked + objeto + not to + verbo: 'told us not to arrive late'. As outras opções mantêm a forma imperativa ou usam o gerúndio indevidamente."
      },
      {
        prompt: "Em qual frase o pronome relativo pode ser omitido sem prejuízo da gramática?",
        options: ["The woman who called you is my aunt.", "The movie that we watched was boring.", "The dog which barks a lot lives next door.", "The book, which I bought yesterday, is great."],
        answer: 1,
        explanation: "O pronome relativo pode ser omitido quando é objeto do verbo em uma defining clause: 'The movie (that) we watched was boring.' Nas frases A e C ele é sujeito (não pode ser omitido), e em D a oração é non-defining."
      }
    ]
  });

  data.quizzes.push({
    id: "quiz-ing-vocab-reading-writing",
    subjectId: "ingles",
    title: "Quiz de Inglês: Vocabulário, Leitura e Escrita",
    questions: [
      {
        prompt: "Uma reportagem afirma que 'the country promised to reduce its carbon footprint by 2030'. A expressão destacada indica:",
        options: ["o número de árvores plantadas pelo país até 2030.", "a quantidade de gases de efeito estufa emitida pelo país.", "o consumo total de energia elétrica do país.", "a área de florestas preservadas pelo país."],
        answer: 1,
        explanation: "Carbon footprint (pegada de carbono) é a quantidade de gases do efeito estufa emitida por uma pessoa, empresa ou país. As demais opções tratam de florestas e energia elétrica, temas próximos, mas não é isso que a expressão mede."
      },
      {
        prompt: "Read: 'The government decided to put off the vote on the new law until next month.' The phrasal verb 'put off' means:",
        options: ["cancel", "approve", "discuss in public", "postpone"],
        answer: 3,
        explanation: "'Put off' significa adiar, postergar (postpone): a votação foi adiada para o mês seguinte. 'Cancel' seria cancelar, que é diferente de adiar."
      },
      {
        prompt: "Read: 'After years of research, scientists found out that the lake had dried up.' The phrasal verb 'found out' means:",
        options: ["descobriram", "procuraram", "desistiram", "adiaram"],
        answer: 0,
        explanation: "'Find out' = descobrir; no passado, found out: os cientistas descobriram que o lago havia secado. 'Procuraram' seria 'looked for' e 'desistiram' seria 'gave up'."
      },
      {
        prompt: "A frase 'She looks forward to working with the new team.' está correta porque:",
        options: ["'look forward to' é sempre seguido de infinitivo com to.", "o verbo está conjugado no present continuous.", "em 'look forward to', o 'to' é preposição, por isso o verbo seguinte fica no gerúndio (-ing).", "'working' funciona aqui como substantivo composto."],
        answer: 2,
        explanation: "'Look forward to' significa aguardar com expectativa e, como o 'to' é preposição, pede verbo em -ing: 'look forward to seeing you'. O erro comum é usar o infinitivo ('look forward to see'), que quebra a regência."
      },
      {
        prompt: "Uma notícia diz: 'The library will host a lecture on climate change.' A tradução adequada é:",
        options: ["A livraria vai promover um leilão sobre mudanças climáticas.", "O laboratório vai ler um livro sobre o clima.", "A biblioteca vai publicar uma pesquisa sobre mudanças climáticas.", "A biblioteca vai sediar uma palestra sobre mudanças climáticas."],
        answer: 3,
        explanation: "Library = biblioteca (livraria é bookstore) e lecture = palestra ou aula expositiva. A opção A explora dois falsos cognatos (library e lecture), e as demais trocam o sentido dos termos."
      },
      {
        prompt: "Read the paragraph: 'Many cities are planting trees to reduce temperatures. Trees provide shade, absorb carbon dioxide and improve air quality. In some neighborhoods, they also lower energy bills and make streets more pleasant.' The main idea is that:",
        options: ["planting trees in cities brings environmental and social benefits.", "planting trees alone solves global warming.", "energy bills are rising in most cities.", "shade is the only benefit of urban trees."],
        answer: 0,
        explanation: "A primeira frase (topic sentence) anuncia a ideia central, e as seguintes trazem supporting details (sombra, absorção de CO2, ar, contas de luz, ruas agradáveis). A opção B é radical demais, e C e D tratam de detalhes que não resumem o parágrafo."
      },
      {
        prompt: "Read: 'When Julia arrived at the station, the platform was empty. The last train had left ten minutes before.' What can we infer from the text?",
        options: ["Julia arrived before the train left.", "The station was closed for the day.", "Julia missed her train.", "Julia works at the station."],
        answer: 2,
        explanation: "Se a plataforma estava vazia e o último trem tinha partido dez minutos antes, conclui-se que Julia perdeu o trem. Nada no texto permite afirmar que a estação estava fechada ou que ela trabalha lá, e A contradiz o trecho."
      },
      {
        prompt: "Read the advertisement: 'Buy now! This is the best smartphone on the market, and only today you can get 50% off!' The author's purpose is mainly to:",
        options: ["inform the reader objectively about smartphone technology.", "persuade the reader to buy a product.", "criticize advertising in general.", "entertain the reader with a story."],
        answer: 1,
        explanation: "O texto é um anúncio com imperativo ('Buy now!'), linguagem de urgência ('only today') e adjetivo avaliativo ('the best'), marcas típicas do propósito de persuadir. Informar objetivamente seria descrever o produto sem apelos ao consumo."
      },
      {
        prompt: "Read: 'The city council approved new bike lanes last week. This decision was celebrated by cyclists.' In this context, 'This decision' refers to:",
        options: ["the cyclists' celebration.", "the construction of new roads.", "last week.", "the approval of new bike lanes."],
        answer: 3,
        explanation: "O pronome demonstrativo mais o substantivo ('This decision') retoma a informação imediatamente anterior: a aprovação de novas ciclovias pelo conselho municipal. 'Last week' é tempo, não decisão."
      },
      {
        prompt: "Qual das frases abaixo é a mais adequada ao registro formal de uma carta ou e-mail?",
        options: ["I am writing to ask whether the course is still available.", "Hey, what's up? Is the course still going?", "Just dropping a line to know about the course lol.", "Wanna know if the course is on?"],
        answer: 0,
        explanation: "A opção A usa forma verbal completa (I am writing, não I'm), escolha vocabular formal e sem gírias. As outras trazem contrações, gírias, abreviações (lol, wanna) e perguntas diretas informais."
      }
    ]
  });

  data.quizzes.push({
    id: "quiz-filo-antiga-moderna",
    subjectId: "filosofia-sociologia",
    title: "Quiz de Filosofia Antiga e Moderna",
    questions: [
      {
        prompt: "Os pré-socráticos buscavam a arché, o princípio originário de tudo. A alternativa que associa corretamente autor e princípio é:",
        options: ["Parmênides — a água.", "Tales de Mileto — os átomos.", "Tales de Mileto — a água.", "Epicuro — o fogo."],
        answer: 2,
        explanation: "Tales de Mileto apontou a água como arché; Anaximandro propôs o ápeiron e Anaxímenes, o ar. Os átomos são ligados ao atomismo de Demócrito, e Epicuro é uma escola helenística, posterior a Sócrates."
      },
      {
        prompt: "A oposição entre Heráclito e Parmênides envolve o problema da mudança. Pode-se afirmar que:",
        options: ["para Heráclito, a realidade é marcada pelo fluxo e pela tensão dos contrários; para Parmênides, o ser é imutável e a mudança pertence à opinião.", "ambos defendiam que o ser é uno e imóvel.", "para Parmênides, tudo flui; para Heráclito, o ser é eterno e imutável.", "Heráclito negava a existência do logos; Parmênides afirmava o devir."],
        answer: 0,
        explanation: "Heráclito sustenta o fluxo permanente e a harmonia dos contrários, enquanto Parmênides separa a via da verdade (ser imutável) da opinião (mudança). As opções B e C trocam ou igualam os dois autores, e Heráclito não negava o logos, que compreende como razão que governa as coisas."
      },
      {
        prompt: "Sobre o método socrático, a 'ironia' e a 'maiêutica' consistem, respectivamente, em:",
        options: ["defender a retórica dos sofistas / escrever diálogos filosóficos.", "buscar o prazer e evitar a dor / suspender o juízo.", "provar a existência de Deus / contemplar o mundo das Ideias.", "levar o interlocutor a reconhecer sua ignorância / conduzi-lo, por perguntas, a conceber o conceito."],
        answer: 3,
        explanation: "A ironia socrática, pelas perguntas, revela a ignorância do interlocutor; a maiêutica (arte de partejar) o ajuda a dar à luz o conceito. Sócrates nada escreveu, e a retórica era a atividade dos sofistas."
      },
      {
        prompt: "Na alegoria da caverna, de Platão, a saída do prisioneiro para fora da caverna representa:",
        options: ["a passagem do mundo inteligível para o mundo sensível.", "o processo de educação como passagem do mundo das sombras ao das Ideias.", "a vitória da democracia ateniense sobre os sofistas.", "a recusa de Sócrates em participar da política."],
        answer: 1,
        explanation: "A caverna é o mundo sensível das aparências (sombras); sair para a luz representa a educação (paideia) que conduz a alma ao mundo inteligível das Ideias. A alternativa A inverte o sentido da alegoria."
      },
      {
        prompt: "Na ética aristotélica, a virtude moral caracteriza-se como:",
        options: ["obediência a um imperativo categórico universal.", "maximização do prazer para o maior número de pessoas.", "meio-termo entre excesso e falta, orientado pela prudência (phronesis).", "suspensão do juízo diante da impossibilidade de conhecer."],
        answer: 2,
        explanation: "Para Aristóteles, a virtude é hábito e justa medida entre extremos — a coragem, por exemplo, fica entre a covardia e a temeridade —, e a prudência permite discernir o meio-termo em cada caso. O imperativo categórico é de Kant, o cálculo utilitarista é de Bentham e a suspensão do juízo é cética."
      },
      {
        prompt: "Qual associação entre escola helenística e sua ideia central está correta?",
        options: ["Epicurismo — busca do prazer entendido como ausência de dor e de perturbação.", "Estoicismo — suspensão do juízo e busca da tranquilidade.", "Ceticismo — viver conforme a natureza e a razão universal.", "Epicurismo — culto ao dever e rejeição de todos os prazeres."],
        answer: 0,
        explanation: "Epicuro entende o prazer como ausência de dor no corpo e de perturbação na alma (ataraxia), valorizando amizades e prazeres simples. As opções B e C trocam estoicismo e ceticismo, e a D confunde o epicurismo com uma ética do dever."
      },
      {
        prompt: "A dúvida metódica de Descartes conduz a uma primeira certeza indubitável. Trata-se de:",
        options: ["'Os sentidos são a única fonte de conhecimento verdadeiro.'", "'O corpo é a única substância existente.'", "'Tudo o que penso existe fora de mim.'", "'Penso, logo existo' (cogito ergo sum)."],
        answer: 3,
        explanation: "Mesmo duvidando de tudo, não se pode duvidar de que se está pensando; daí a certeza do cogito. A valorização exclusiva dos sentidos é empirista, e a afirmação de que só existe o corpo contradiz o dualismo cartesiano."
      },
      {
        prompt: "Para Locke, a mente humana é comparável a uma folha em branco (tabula rasa) porque:",
        options: ["as ideias são inatas e anteriores à experiência.", "todo o conteúdo do conhecimento deriva da experiência (sensação e reflexão).", "as ideias matemáticas são independentes da experiência.", "o sujeito cria as coisas que percebe."],
        answer: 1,
        explanation: "Locke nega as ideias inatas e sustenta que a mente recebe seu conteúdo pelos sentidos e pela reflexão. As ideias inatas são defendidas por Descartes, e a ideia de que a mente constitui o que percebe se aproxima de Berkeley."
      },
      {
        prompt: "Em Kant, a distinção entre fenômeno e coisa em si significa que:",
        options: ["conhecemos apenas os fenômenos, organizados pelas formas a priori do sujeito (espaço, tempo e categorias), e não a coisa em si.", "as coisas em si são conhecidas graças à experiência sensível.", "fenômeno e coisa em si são sinônimos.", "a coisa em si é o que aparece sob as formas do espaço e do tempo."],
        answer: 0,
        explanation: "Para Kant, o sujeito organiza a experiência por meio das formas a priori, de modo que só conhecemos o fenômeno; a coisa em si (noumenon) permanece incognoscível. A alternativa D descreve justamente o fenômeno."
      },
      {
        prompt: "Qual comparação entre Hobbes, Locke e Rousseau é correta?",
        options: ["Todos defendem o poder absoluto e ilimitado do soberano.", "Hobbes vê o estado de natureza como harmônico; Rousseau, como guerra de todos contra todos.", "Para Hobbes, o pacto confere poder ao soberano para garantir a segurança; Locke limita o governo à proteção de direitos naturais; Rousseau aponta para a vontade geral.", "Para Locke, o governo pode violar impunemente a propriedade."],
        answer: 2,
        explanation: "Hobbes justifica o soberano forte contra a guerra de todos; Locke fala em direitos naturais à vida, à liberdade e à propriedade, com direito de resistência; Rousseau defende a vontade geral e a soberania popular. As outras opções trocam os autores justamente nas teses centrais."
      }
    ]
  });

  data.quizzes.push({
    id: "quiz-filo-etica-politica",
    subjectId: "filosofia-sociologia",
    title: "Quiz de Ética e Filosofia Política",
    questions: [
      {
        prompt: "A ética das virtudes tem como pergunta central:",
        options: ["Qual cálculo maximiza a utilidade de uma ação?", "Que tipo de pessoa devo ser para viver bem?", "Qual norma universal devo obedecer em qualquer circunstância?", "Quais consequências prováveis justificam a ação?"],
        answer: 1,
        explanation: "A ética das virtudes, de Aristóteles a MacIntyre e Nussbaum, desloca a pergunta moral para o caráter e o modo de vida. O cálculo de utilidade é utilitarista, e a norma universal é deontológica (Kant)."
      },
      {
        prompt: "A frase 'Melhor ser Sócrates insatisfeito do que um tolo satisfeito' expressa a posição de:",
        options: ["Bentham, pelo cálculo quantitativo de prazeres.", "Kant, pela valorização da boa vontade.", "Aristóteles, pelo meio-termo entre excessos.", "John Stuart Mill, que distingue prazeres superiores e inferiores."],
        answer: 3,
        explanation: "Mill reconhece que alguns prazeres valem mais que outros, mesmo quando em menor quantidade — daí a hierarquia qualitativa dos prazeres. Bentham tratava os prazeres de forma apenas quantitativa."
      },
      {
        prompt: "Uma pessoa pensa em mentir para conseguir um empréstimo. Segundo o imperativo categórico kantiano, isso é condenável porque:",
        options: ["a máxima de mentir não pode ser universalizada sem contradizer a própria prática da promessa.", "a mentira traz, na soma final, mais dor do que prazer.", "a mentira só é condenável se for descoberta.", "Kant julga a ação pelas consequências que dela resultam."],
        answer: 0,
        explanation: "O imperativo categórico manda agir somente segundo máximas universalizáveis; se todos mentissem para obter benefícios, a confiança e as promessas deixariam de funcionar. As outras opções avaliam consequências, e não a intenção do dever, como faz Kant."
      },
      {
        prompt: "A ética do cuidado, associada a Carol Gilligan e Nel Noddings, destaca:",
        options: ["o cumprimento abstrato de leis universais.", "o cálculo racional de custos e benefícios.", "a responsabilidade concreta e a atenção ao outro em relações particulares.", "a obediência inquestionável às tradições da comunidade."],
        answer: 2,
        explanation: "Gilligan criticou a centralidade exclusiva da justiça e dos princípios abstratos, e Noddings desenvolveu o cuidado como relação e responsabilidade concreta com o outro. A opção A descreve mais a ética deontológica."
      },
      {
        prompt: "Na teoria de Rawls, o 'véu da ignorância' tem a função de:",
        options: ["produzir desigualdades naturais consideradas justas.", "garantir imparcialidade na escolha dos princípios de justiça, pois ninguém sabe qual será sua posição social.", "permitir que cada indivíduo escolha o melhor para si na competição.", "justificar o Estado mínimo defendido por Nozick."],
        answer: 1,
        explanation: "Na posição original, os participantes desconhecem sua renda, classe ou talentos, o que os leva a escolher princípios que protejam quem estiver em pior situação. Estado mínimo e crítica à redistribuição são a posição de Nozick."
      },
      {
        prompt: "Nozick critica a justiça distributiva de Rawls porque:",
        options: ["defende a abolição da propriedade privada.", "considera necessário um Estado máximo para redistribuir renda.", "propõe que o Estado decida o que cada um deve produzir.", "entende que a redistribuição forçada viola direitos individuais e defende um Estado mínimo."],
        answer: 3,
        explanation: "Nozick parte de direitos individuais invioláveis e vê a taxação redistributiva como interferência na liberdade das pessoas. As demais opções atribuem a ele posições coletivistas que ele rejeita."
      },
      {
        prompt: "Para Hannah Arendt, a política se realiza principalmente:",
        options: ["na ação e no discurso plurais dos indivíduos em um espaço público.", "na administração burocrática da economia doméstica.", "na obediência a leis divinas.", "na esfera privada da família e das necessidades vitais."],
        answer: 0,
        explanation: "Arendt associa política à ação e ao discurso diante de outros, no espaço público, onde a pluralidade aparece. A categoria de 'política' não se confunde com o governo burocrático nem com a vida privada."
      },
      {
        prompt: "A expressão 'banalidade do mal', cunhada por Arendt ao analisar o julgamento de Eichmann, indica que:",
        options: ["os crimes nazistas foram atos sem importância.", "o mal é sempre praticado por pessoas loucas.", "pessoas comuns podem colaborar com atrocidades por irreflexão e falta de pensamento crítico.", "todos os alemães eram geneticamente maus."],
        answer: 2,
        explanation: "Arendt ficou impressionada com a mediocridade de Eichmann, que cumpria ordens sem refletir. A banalidade do mal não diminui a gravidade dos atos, mas aponta para a ausência de pensamento como fonte do mal."
      },
      {
        prompt: "A Declaração Universal dos Direitos Humanos, aprovada pela ONU em 1948:",
        options: ["é um tratado que vale apenas para países europeus.", "foi uma resposta ao Holocausto e proclama direitos universais e indivisíveis.", "trata apenas de direitos civis e exclui direitos sociais.", "foi a primeira constituição brasileira."],
        answer: 1,
        explanation: "A Declaração de 1948 surge no pós-Segunda Guerra como resposta às atrocidades do nazismo e afirma que os direitos humanos são universais e indivisíveis. Ela não cria a constituição de um país, e o Brasil só teria a Constituição Cidadã em 1988."
      },
      {
        prompt: "No Brasil, a Constituição de 1988 é chamada 'Constituição Cidadã' porque:",
        options: ["manteve a restrição do voto aos alfabetizados.", "criou o período da ditadura militar no país.", "excluiu direitos trabalhistas já garantidos.", "ampliou direitos fundamentais e sociais, como a saúde como direito de todos, e universalizou o voto."],
        answer: 3,
        explanation: "A Constituição de 1988 ampliou direitos civis, políticos e sociais, garantiu a saúde como direito de todos e do Estado e estendeu o voto aos analfabetos. As outras opções descrevem restrições anteriores ou o regime militar, que a Constituição encerrou."
      }
    ]
  });

  data.quizzes.push({
    id: "quiz-socio-classicos-brasil",
    subjectId: "filosofia-sociologia",
    title: "Quiz de Sociologia Clássica e Sociedade Brasileira",
    questions: [
      {
        prompt: "A Sociologia surge no século XIX como resposta às transformações trazidas principalmente por:",
        options: ["Revolução Científica do século XVII e Reforma Protestante.", "Revolução Cubana e Guerra Fria.", "Revolução Verde e globalização digital.", "Revolução Industrial e Revolução Francesa."],
        answer: 3,
        explanation: "A Sociologia nasce para explicar a sociedade industrial, urbana e pós-revolucionária que emergiu com a Revolução Industrial e a Revolução Francesa (1789). Os outros processos são posteriores ou não correspondem ao contexto de formação da disciplina."
      },
      {
        prompt: "Segundo Émile Durkheim, os fatos sociais caracterizam-se por:",
        options: ["serem exteriores aos indivíduos, coercitivos e gerais.", "serem subjetivos e particulares a cada pessoa.", "serem escolhas individuais de consumo.", "dependerem apenas da psicologia dos indivíduos."],
        answer: 0,
        explanation: "Para Durkheim, os fatos sociais são maneiras de agir, pensar e sentir externas ao indivíduo, que exercem coerção e são gerais em uma sociedade. Por isso a Sociologia deve estudá-los como coisas, de modo objetivo."
      },
      {
        prompt: "Para Durkheim, a passagem de uma sociedade de solidariedade mecânica para outra de solidariedade orgânica ocorre, sobretudo, com:",
        options: ["o aumento das punições públicas.", "a diminuição do papel do direito na sociedade.", "o aprofundamento da divisão do trabalho e da interdependência entre os indivíduos.", "o retorno às sociedades tradicionais."],
        answer: 2,
        explanation: "Na solidariedade mecânica, os membros se parecem e compartilham uma consciência coletiva forte; na orgânica, a divisão do trabalho torna as pessoas diferentes e interdependentes. O movimento é de modernização, e não de retorno ao passado."
      },
      {
        prompt: "Uma pessoa que abre mão de gastos hoje para guardar dinheiro e montar um negócio nos próximos anos realiza, para Weber, uma ação:",
        options: ["tradicional.", "racional com relação a fins.", "afetiva.", "racional com relação a valores."],
        answer: 1,
        explanation: "A ação racional com relação a fins calcula meios para alcançar um objetivo escolhido, como poupar para investir. A ação tradicional segue costumes, a afetiva é guiada por sentimentos e a racional com relação a valores é guiada por convicções, sem calcular o resultado."
      },
      {
        prompt: "A legitimidade do poder fundada em leis, estatutos e na organização burocrática é, em Weber, a dominação:",
        options: ["tradicional.", "carismática.", "patriarcal.", "racional-legal."],
        answer: 3,
        explanation: "A dominação racional-legal se apoia em regras estabelecidas e na burocracia, típica dos Estados modernos. A tradicional se apoia nos costumes e a carismática, nas qualidades extraordinárias do líder."
      },
      {
        prompt: "Em 'A Ética Protestante e o Espírito do Capitalismo', Weber argumenta que:",
        options: ["a disciplina ascética do calvinismo contribuiu para a formação do 'espírito' do capitalismo, sem que isso seja uma causa única.", "o capitalismo surgiu exclusivamente da ganância individual dos mercadores.", "a religião não tem relação alguma com a economia.", "o catolicismo criou diretamente o capitalismo."],
        answer: 0,
        explanation: "Weber relaciona a ética protestante — em especial a ascese calvinista, que valorizava o trabalho e o reinvestimento do lucro — à formação do espírito capitalista. Ele não defende causalidade única nem a tese de que a religião explicaria tudo."
      },
      {
        prompt: "Para Karl Marx, a mais-valia corresponde a:",
        options: ["o valor total das máquinas de uma fábrica.", "o salário justo pago ao trabalhador.", "o valor produzido pelo trabalhador e não pago no salário, apropriado pelo capitalista.", "o lucro obtido apenas na revenda de mercadorias pelo comércio."],
        answer: 2,
        explanation: "A mais-valia é a diferença entre o valor criado pelo trabalho e o valor recebido como salário, apropriada pelo dono dos meios de produção. Ela não se confunde com o lucro comercial nem com o custo das máquinas."
      },
      {
        prompt: "A 'alienação' do trabalho, em Marx, ocorre porque o trabalhador:",
        options: ["escolhe livremente o produto do seu trabalho.", "não se reconhece no produto do seu trabalho, não controla o processo e se torna estranho a si mesmo.", "recebe um salário superior ao valor que produz.", "participa das decisões sobre a produção na empresa."],
        answer: 1,
        explanation: "Sob o capitalismo, o produto pertence a outro, o processo é imposto e o trabalhador se relaciona com o trabalho como algo externo. A alienação não é escolha livre nem participação nas decisões."
      },
      {
        prompt: "O conceito de racismo estrutural, discutido por autores como Silvio Almeida, propõe que:",
        options: ["o racismo é apenas um problema de comportamento individual.", "o racismo desapareceu depois da Lei Áurea.", "o racismo existe somente nas relações econômicas entre países.", "o racismo é parte da organização das instituições e da sociedade, não apenas de atitudes individuais."],
        answer: 3,
        explanation: "Falar em racismo estrutural significa que o racismo integra instituições, economia e práticas sociais cotidianas, gerando desigualdades persistentes. Reduzi-lo a atitudes individuais ou supor que a abolição o encerrou é justamente o que o conceito questiona."
      },
      {
        prompt: "O conceito de 'indústria cultural', de Adorno e Horkheimer, refere-se à:",
        options: ["transformação de bens culturais em mercadorias padronizadas para consumo massivo.", "produção artesanal de obras únicas e autênticas.", "democratização espontânea da arte popular.", "divulgação científica feita em universidades públicas."],
        answer: 0,
        explanation: "Para a Escola de Frankfurt, a indústria cultural produz cultura em série, como mercadoria, com padronização e tendência ao conformismo. 'Indústria' aqui não é produção artesanal nem divulgação científica, mas a lógica industrial aplicada à cultura."
      }
    ]
  });
})();
