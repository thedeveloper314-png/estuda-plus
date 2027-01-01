(function () {
  const data = window.STUDY_DATA = window.STUDY_DATA || { subjects: [], summaries: [], decks: [], quizzes: [] };

  // ============================================================
  // FILOSOFIA E SOCIOLOGIA — RESUMOS
  // ============================================================
  data.summaries.push({
    id: "fil-logica-falacias",
    subjectId: "filosofia-sociologia",
    title: "Lógica, Argumentação e Falácias",
    body: "**O que é um argumento.** Argumento é um conjunto de premissas que sustentam uma conclusão. A lógica estuda a forma, não o conteúdo: a proposição é verdadeira ou falsa; o argumento é válido ou inválido. Num argumento dedutivo válido, premissas verdadeiras garantem conclusão verdadeira. 'Todos os humanos são mortais; Sócrates é humano; logo, Sócrates é mortal' é válido; 'Alguns estudantes leem Machado; Ana é estudante; logo, Ana lê Machado' é inválido.\n\n**Tipos de raciocínio.** Na **dedução**, a conclusão decorre com necessidade das premissas. Na **indução**, generaliza-se a partir de casos particulares, com conclusão apenas provável: ver mil cisnes brancos não prova que todos sejam brancos (o problema da indução, de Hume). Na **abdução**, busca-se a melhor explicação, como o médico diante dos sintomas.\n\n**Silogismo e lógica proposicional.** O silogismo de Aristóteles tem premissa maior, menor e conclusão, com três termos: o **termo médio** aparece nas premissas e não na conclusão. A condicional 'se p, então q' só é falsa quando p é verdadeiro e q é falso. São válidos o **modus ponens** (p→q; p; logo q) e o **modus tollens** (p→q; não q; logo não p); são falácias formais afirmar o consequente e negar o antecedente.\n\n**Falácias informais.** São erros comuns no debate: **ad hominem** (atacar a pessoa, não o argumento), **espantalho** (distorcer a tese alheia), **apelo à autoridade** (aceitar algo só porque alguém famoso defende), **apelo à ignorância** (concluir que algo é verdadeiro porque não se provou o contrário), **falsa causa** (supor que um fato anterior causou o seguinte), **generalização apressada** (tirar regra geral de poucos casos) e **falso dilema** (só duas opções).\n\n**No ENEM.** Avaliar um argumento é diferente de concordar com ele: identifique a tese e as razões; para refutar, mostre que uma premissa é falsa ou que a conclusão não decorre delas.",
    keyPoints: [
      "Verdade pertence a proposições; validade pertence à forma do argumento: premissas verdadeiras + forma válida garantem conclusão verdadeira.",
      "Dedução produz conclusão necessária; indução produz conclusão provável; abdução busca a melhor explicação.",
      "Modus ponens e modus tollens são válidos; afirmar o consequente e negar o antecedente são falácias formais.",
      "Ad hominem, espantalho, apelo à autoridade, apelo à ignorância, generalização apressada e falso dilema são falácias informais frequentes.",
      "A condicional 'se p, então q' só é falsa quando p é verdadeiro e q é falso."
    ],
    tags: ["filosofia", "lógica", "argumentação", "falácias"]
  });

  data.summaries.push({
    id: "fil-medieval-escolastica",
    subjectId: "filosofia-sociologia",
    title: "Filosofia Medieval: Fé, Razão e Escolástica",
    body: "**Contexto.** A filosofia medieval se desenvolve entre a queda de Roma, a expansão do cristianismo e o surgimento das universidades (séculos XI a XIV). Sua tarefa foi articular a fé cristã com a herança grega: Platão e, depois, Aristóteles, comentado por árabes como Avicena e Averróis. O período se divide em **patrística** (Padres da Igreja) e **escolástica** (método das universidades, com autoridades, perguntas e disputas).\n\n**Agostinho de Hipona (354–430).** Neoplatônico cristão, resume a relação entre fé e razão em 'crer para compreender': a fé ilumina o entendimento. Em *Confissões* e *A Cidade de Deus*, trata da interioridade, do tempo como distensão da alma, do mal como privação do bem e das duas cidades.\n\n**Anselmo de Cantuária (1033–1109).** Define a teologia como 'fé que busca entender'. No *Proslogion*, apresenta o **argumento ontológico**: Deus é 'aquilo maior do que o qual nada pode ser pensado'; se existisse só no pensamento, poderíamos pensar algo maior, logo existe. Gaunilo contestou com a ilha perfeita, e Kant alegou que existência não é predicado.\n\n**Tomás de Aquino (1225–1274).** Realiza a síntese aristotélico-cristã na *Suma Teológica*. Distingue essência e existência (em Deus, ambas coincidem) e formula as **cinco vias**, que partem dos efeitos do mundo (movimento, causa eficiente, contingência, perfeição e finalidade) para chegar a Deus. Razão e fé não se contradizem, pois ambas vêm de Deus, e a graça aperfeiçoa a natureza. Desenvolve a **lei natural**, participação da lei eterna na razão humana.\n\n**Crise e legado.** No fim da Idade Média, Duns Scotus e **Guilherme de Ockham** (c. 1287–1347) separam mais nitidamente razão e fé. A 'navalha de Ockham' recomenda não multiplicar entidades sem necessidade; o nominalismo sustenta que os universais são nomes, não coisas. A escolástica legou vocabulário filosófico e problemas sobre liberdade, lei e conhecimento.",
    keyPoints: [
      "A escolástica buscou articular fé cristã e filosofia grega, sobretudo Platão (patrística) e Aristóteles (síntese de Tomás de Aquino).",
      "Agostinho: 'crer para compreender', interioridade, tempo como distensão da alma e Cidade de Deus.",
      "Anselmo: argumento ontológico (Deus como o maior do que o qual nada pode ser pensado), criticado por Gaunilo e por Kant.",
      "Tomás de Aquino: essência e existência, cinco vias a partir dos efeitos e lei natural como participação da lei eterna na razão.",
      "Ockham: nominalismo e separação mais nítida entre razão e fé no declínio da escolástica."
    ],
    tags: ["filosofia", "filosofia medieval", "escolástica", "religião"]
  });

  data.summaries.push({
    id: "fil-nietzsche-existencialismo",
    subjectId: "filosofia-sociologia",
    title: "Nietzsche, Existencialismo e o Sentido da Vida",
    body: "**Nietzsche (1844–1900).** Criticou a moral ocidental, a metafísica e a religião. Na *Genealogia da Moral*, distingue a 'moral dos senhores' da 'moral dos escravos', nascida do ressentimento. Em *A Gaia Ciência*, anuncia que 'Deus está morto': diagnóstico da perda de fundamentos absolutos, que abre o risco do **niilismo**. Propõe a transvaloração dos valores, a **vontade de potência**, o **além-do-homem** (Übermensch) e o **eterno retorno** como teste de afirmação da vida. Sua obra foi distorcida pelo nazismo.\n\n**Existencialismo.** Corrente do século XX com precursor em **Kierkegaard** (1813–1855), que analisou a angústia, o desespero e o salto da fé. Reúne autores com temas comuns: a existência individual, a liberdade, a escolha e a ausência de uma essência prévia que defina o ser humano.\n\n**Sartre (1905–1980).** Em *O Ser e o Nada* (1943) e *O Existencialismo é um Humanismo* (1946), sustenta que **a existência precede a essência**: primeiro existimos e só depois nos definimos pelas escolhas. Por isso 'o homem está condenado a ser livre': não há natureza humana que o dispense de escolher. A **má-fé** é fugir da liberdade atribuindo a si mesmo um papel inescapável; a responsabilidade é individual e envolve a humanidade.\n\n**Beauvoir e Camus.** **Simone de Beauvoir**, em *O Segundo Sexo* (1949), afirma que 'não se nasce mulher, torna-se mulher': a feminilidade é construção social, e a mulher foi constituída como o 'Outro'. **Albert Camus**, em *O Mito de Sísifo* (1942), parte do **absurdo**, descompasso entre a exigência humana de sentido e o silêncio do mundo, e responde com revolta, liberdade e paixão.\n\n**Método de estudo.** O ENEM relaciona autor, obra e conceito. Não misture Nietzsche com os existencialistas franceses: ele critica a moral e a metafísica; Sartre, Beauvoir e Camus desenvolvem o existencialismo no século XX.",
    keyPoints: [
      "Nietzsche: crítica da moral, 'Deus está morto' como diagnóstico do niilismo, além-do-homem, vontade de potência, eterno retorno.",
      "Sartre: a existência precede a essência; o ser humano é livre e responsável, e a má-fé é a fuga dessa liberdade.",
      "Beauvoir: 'não se nasce mulher, torna-se mulher' — gênero como construção social e a mulher como o Outro.",
      "Camus: o absurdo entre a busca de sentido e o silêncio do mundo; resposta na revolta e na afirmação da vida.",
      "Kierkegaard é precursor do existencialismo; Heidegger trata da existência, da angústia e do ser-para-a-morte."
    ],
    tags: ["filosofia", "nietzsche", "existencialismo", "ética"]
  });

  data.summaries.push({
    id: "fil-frankfurt-gramsci-bourdieu",
    subjectId: "filosofia-sociologia",
    title: "Escola de Frankfurt, Gramsci e Bourdieu: Cultura, Ideologia e Poder",
    body: "**Escola de Frankfurt.** O Instituto de Pesquisa Social de Frankfurt (1923) criou a **Teoria Crítica**: em vez de só descrever a sociedade, deveria revelar as dominações e contribuir para a emancipação. Horkheimer e Adorno, em *Dialética do Esclarecimento* (1947), mostram que a razão moderna se tornou **razão instrumental** — cálculo de meios para fins eficientes —, instrumento de domínio. Na mesma obra analisam a **indústria cultural**: cultura produzida em série como mercadoria, que padroniza o gosto e enfraquece a crítica.\n\n**Outros frankfurtianos.** Walter Benjamin, em *A Obra de Arte na Era de sua Reprodutibilidade Técnica* (1936), discute a perda da 'aura' da obra de arte. Herbert Marcuse, em *O Homem Unidimensional* (1964), mostra como a sociedade industrial neutraliza a crítica.\n\n**Gramsci e a hegemonia.** O italiano **Antonio Gramsci** (1891–1937), preso pelo fascismo, escreveu os *Cadernos do Cárcere*. Para ele, a **hegemonia** é o poder que não se sustenta só pela coerção (força), mas pelo consentimento organizado na sociedade civil (escola, igreja, mídia, partidos). A visão dominante é difundida como universal, formando um **bloco histórico**. Gramsci distingue o **intelectual tradicional** do **intelectual orgânico**, ligado a uma classe.\n\n**Bourdieu e a reprodução.** **Pierre Bourdieu** (1930–2002) elabora uma sociologia das práticas. O **habitus** é o conjunto de disposições incorporadas que orienta percepção, gosto e escolhas. Os agentes disputam capitais econômico, cultural, social e **simbólico** em campos com regras próprias. A **violência simbólica** impõe categorias de percepção e gosto como legítimas, com cumplicidade dos dominados; em *A Reprodução* (1970), com Passeron, mostra como a escola reproduz desigualdades ao valorizar o capital cultural das elites.\n\n**Síntese.** Os três partem de Marx, mas deslocam o foco para a cultura e as instituições: Gramsci enfatiza o consentimento político; os frankfurtianos, a razão instrumental e a indústria cultural; Bourdieu, as disposições incorporadas e a reprodução escolar.",
    keyPoints: [
      "Teoria Crítica (Frankfurt): razão instrumental, indústria cultural (Adorno e Horkheimer), perda da aura (Benjamin) e homem unidimensional (Marcuse).",
      "Gramsci: hegemonia é domínio pelo consentimento na sociedade civil, não apenas coerção; intelectual orgânico e bloco histórico.",
      "Bourdieu: habitus, campo, capitais (econômico, cultural, social, simbólico) e violência simbólica.",
      "Em Bourdieu, a escola pode reproduzir desigualdades ao tratar o capital cultural das elites como padrão universal.",
      "Todos analisam como a cultura legitima o poder, mas diferem no foco: consentimento político, crítica da razão ou reprodução social."
    ],
    tags: ["sociologia", "filosofia", "cultura", "poder"]
  });

  data.summaries.push({
    id: "socio-contemporanea-movimentos",
    subjectId: "filosofia-sociologia",
    title: "Sociologia Contemporânea: Identidade, Gênero, Raça e Movimentos Sociais",
    body: "**Identidade e diferença.** A identidade não é essência fixa: é construída socialmente na família, na escola e na mídia. Stuart Hall mostra que as identidades são plurais e mutáveis. Distinga **diferença** (diversidade de culturas e modos de vida) de **desigualdade** (acesso desigual a direitos, renda e poder). A **interseccionalidade**, de Kimberlé Crenshaw (1989), mostra que raça, gênero e classe se cruzam e produzem opressões específicas.\n\n**Gênero.** Sexo refere-se a características biológicas; **gênero**, a papéis construídos socialmente. Beauvoir abriu caminho ao dizer que 'não se nasce mulher, torna-se mulher'. Joan Scott propôs o gênero como categoria de análise do poder, e Judith Butler, em *Problemas de Gênero* (1990), trata da performatividade: o gênero se produz por práticas reiteradas, não por uma essência interior. No Brasil, há a Lei Maria da Penha (2006) e a Lei do Feminicídio (2015).\n\n**Raça e etnia.** O racismo não se reduz a atitudes individuais: é **estrutural**, presente nas instituições, na economia e no cotidiano. Silvio Almeida (*Racismo Estrutural*, 2019), Lélia Gonzalez e Kabengele Munanga mostram como ele organiza a sociedade e como o mito da 'democracia racial' mascara desigualdades. Como enfrentamento, há as ações afirmativas, como a Lei de Cotas (Lei 12.711/2012), atualizada em 2023.\n\n**Movimentos sociais.** São ações coletivas que disputam sentidos, instituições e políticas públicas. Os 'novos movimentos sociais' do século XX — negro, feminista, ambientalista, LGBTQIA+, indígena — não se limitam à pauta econômica: reivindicam reconhecimento, autonomia e direitos culturais. Seus repertórios incluem marchas, protestos e mobilização digital. No Brasil, exemplos são o Movimento Negro Unificado (1978), as Diretas Já e o MST.\n\n**Leitura crítica.** Respeito à diversidade não é só tolerância, mas garantia de direitos. No ENEM, desconfie de generalizações e relacione reconhecimento e redistribuição; desigualdades aparecem em indicadores de renda, violência e representação política.",
    keyPoints: [
      "Identidade é construção social e plural; diferença não é sinônimo de desigualdade.",
      "Interseccionalidade (Kimberlé Crenshaw, 1989): raça, gênero e classe se cruzam e produzem opressões específicas.",
      "Gênero é construção social; Butler trata da performatividade, e Beauvoir destaca que 'não se nasce mulher, torna-se mulher'.",
      "Racismo estrutural: o racismo integra instituições e relações sociais, não apenas condutas individuais.",
      "Novos movimentos sociais articulam redistribuição e reconhecimento por meio de múltiplos repertórios de ação."
    ],
    tags: ["sociologia", "identidade", "gênero", "movimentos sociais"]
  });

  // FILOSOFIA E SOCIOLOGIA — BARALHO
  data.decks.push({
    id: "deck-fil-argumentacao-poder",
    subjectId: "filosofia-sociologia",
    title: "Filosofia e Sociologia — Argumentação, Poder e Cidadania",
    cards: [
      { front: "Qual é a diferença entre verdade e validade em lógica?", back: "Verdade é propriedade de proposições (uma frase é verdadeira ou falsa); validade é propriedade de argumentos (a forma garante que, se as premissas forem verdadeiras, a conclusão será verdadeira). Um argumento pode ser válido com premissas falsas." },
      { front: "O que é a falácia ad hominem?", back: "É atacar ou desqualificar a pessoa que argumenta em vez de refutar o conteúdo do argumento. Exemplo: 'Você não entende de economia porque é jovem'." },
      { front: "O que dizem o modus ponens e o modus tollens?", back: "Modus ponens: se p, então q; p; logo q. Modus tollens: se p, então q; não q; logo não p. Ambos são formas válidas de inferência." },
      { front: "Em um silogismo categórico, qual é o papel do termo médio?", back: "É o termo que aparece nas duas premissas e não aparece na conclusão; ele faz a ligação entre o termo maior e o termo menor." },
      { front: "Quando a condicional 'se p, então q' é falsa?", back: "Somente quando o antecedente (p) é verdadeiro e o consequente (q) é falso. Nos demais casos, ela é verdadeira." },
      { front: "Diferencie dedução, indução e abdução.", back: "Dedução: do geral ao particular, conclusão necessária se as premissas forem verdadeiras. Indução: do particular ao geral, conclusão apenas provável. Abdução: inferência para a melhor explicação disponível." },
      { front: "Segundo Agostinho, qual é a relação entre fé e razão?", back: "Expressa na fórmula 'crer para compreender': a fé ilumina o entendimento e a razão busca compreender aquilo em que se crê. Em Agostinho também aparecem a interioridade e o tempo como distensão da alma." },
      { front: "Como Tomás de Aquino articula razão e fé?", back: "Sustenta que razão e fé não se contradizem, pois ambas têm origem em Deus; a graça aperfeiçoa a natureza. As cinco vias partem dos efeitos do mundo sensível para chegar a Deus." },
      { front: "O que é o argumento ontológico de Anselmo e qual crítica recebeu?", back: "Deus é 'aquilo maior do que o qual nada pode ser pensado'; se só existisse no pensamento, poderíamos pensar algo maior, logo existe na realidade. Gaunilo contestou com a ilha perfeita, e Kant alegou que existência não é predicado." },
      { front: "O que Nietzsche quer dizer com 'Deus está morto'?", back: "É um diagnóstico: os fundamentos absolutos (religiosos e metafísicos) perderam credibilidade na cultura moderna, abrindo o risco do niilismo. Não é uma comemoração nem uma afirmação ateísta simples." },
      { front: "Explique 'a existência precede a essência' em Sartre.", back: "O ser humano primeiro existe e só depois se define por meio de suas escolhas e ações. Não há natureza humana pronta que determine o que ele deve ser; por isso ele é livre e responsável." },
      { front: "O que é a má-fé em Sartre?", back: "É a tentativa de negar a própria liberdade, atribuindo a si mesmo um papel, uma essência ou uma determinação social como se fossem inevitáveis, para fugir da responsabilidade pelas escolhas." },
      { front: "O que significa a frase de Beauvoir 'não se nasce mulher, torna-se mulher'?", back: "Que a feminilidade não é um dado natural, mas uma construção social e histórica. A mulher foi definida como o 'Outro' em relação ao homem, e a liberdade exige superar essa posição subordinada." },
      { front: "Qual é o ponto de partida do pensamento de Camus?", back: "O absurdo: o descompasso entre a exigência humana de sentido e o silêncio do mundo. Diante dele, Camus propõe revolta, liberdade e paixão, como em O Mito de Sísifo." },
      { front: "O que é a indústria cultural para Adorno e Horkheimer?", back: "É a transformação da cultura em mercadorias padronizadas produzidas em série, que conformam o gosto e enfraquecem a capacidade crítica do público. Relaciona-se à razão instrumental, que reduz a razão ao cálculo de meios." },
      { front: "Explique hegemonia em Gramsci e habitus em Bourdieu.", back: "Hegemonia (Gramsci): domínio que se exerce pelo consentimento construído na sociedade civil (escola, igreja, mídia), além da coerção. Habitus (Bourdieu): disposições incorporadas que orientam percepção, gosto e práticas, reproduzindo hierarquias." }
    ]
  });

  // FILOSOFIA E SOCIOLOGIA — QUIZZES
  data.quizzes.push({
    id: "quiz-fil-logica-medieval",
    subjectId: "filosofia-sociologia",
    title: "Quiz de Filosofia: Lógica, Argumentação e Filosofia Medieval",
    questions: [
      {
        prompt: "Considere o argumento: 'Se chove, a rua fica molhada. A rua está molhada. Logo, choveu.' Qual é a melhor avaliação lógica desse argumento?",
        options: [
          "É válido, pois segue o modus ponens.",
          "É inválido, pois afirma o consequente: a rua pode estar molhada por outro motivo.",
          "É válido, pois segue o modus tollens.",
          "É inválido apenas porque a primeira premissa é falsa."
        ],
        answer: 1,
        explanation: "A forma é 'se p, então q; q; logo p', que afirma o consequente e é inválida. O modus ponens concluiria q a partir de p, e o modus tollens concluiria 'não p' a partir de 'não q'. A validade depende da forma, não da verdade das premissas."
      },
      {
        prompt: "Em um debate, uma pessoa responde a uma proposta econômica dizendo: 'Você nem tem empresa, então sua proposta não vale nada.' Essa fala é exemplo de qual falácia?",
        options: [
          "Falso dilema.",
          "Generalização apressada.",
          "Ad hominem.",
          "Petição de princípio."
        ],
        answer: 2,
        explanation: "O ad hominem ataca quem argumenta em vez de examinar o argumento. Falso dilema seria reduzir as opções a duas; generalização apressada seria concluir uma regra a partir de poucos casos; petição de princípio seria supor o que se quer provar."
      },
      {
        prompt: "Um estudante observa que os cinco professores que conhece gostam de café e conclui que 'todos os professores gostam de café'. Esse raciocínio é:",
        options: [
          "Uma dedução válida, pois parte de premissas verdadeiras.",
          "Um modus tollens correto.",
          "Uma abdução que busca a melhor explicação.",
          "Uma indução com conclusão apenas provável, que generaliza a partir de poucos casos."
        ],
        answer: 3,
        explanation: "Ir de casos particulares a uma regra geral é indução, e a conclusão é provável, não necessária. Generalizar a partir de cinco pessoas é uma generalização apressada. O problema da indução foi destacado por Hume."
      },
      {
        prompt: "Qual das alternativas abaixo é uma inferência dedutiva válida?",
        options: [
          "Todos os mamíferos respiram; o golfinho é mamífero; logo, o golfinho respira.",
          "Alguns peixes voam; o peixe-voador é peixe; logo, todos os peixes voam.",
          "Se estudo, passo; passei; logo, estudei.",
          "Nenhum metal é líquido; o mercúrio é líquido; logo, o mercúrio é metal."
        ],
        answer: 0,
        explanation: "A alternativa A tem a forma 'todo A é B; C é A; logo C é B', válida pela regra do silogismo. B é generalização indutiva; C afirma o consequente; D tira conclusão incompatível com as premissas (seria válido concluir que o mercúrio não é metal)."
      },
      {
        prompt: "Para Agostinho de Hipona, a relação entre fé e razão pode ser resumida na ideia de que:",
        options: [
          "a razão deve ser eliminada para que a fé permaneça pura.",
          "fé e razão são domínios totalmente separados, sem diálogo possível.",
          "a fé ilumina o entendimento e a razão busca compreender aquilo em que se crê.",
          "a filosofia grega deve ser rejeitada por ser incompatível com o cristianismo."
        ],
        answer: 2,
        explanation: "Agostinho valoriza a razão e a filosofia grega (especialmente o neoplatonismo) como auxiliares da fé: crê-se para compreender. Ele não separa radicalmente fé e razão nem rejeita a filosofia; a fórmula da separação total será mais associada a certas tendências posteriores."
      },
      {
        prompt: "Sobre a síntese de Tomás de Aquino, é correto afirmar que:",
        options: [
          "apoiou-se apenas em Platão, rejeitando Aristóteles e a ciência natural.",
          "articulou o cristianismo com Aristóteles e defendeu que razão e fé não se contradizem, pois ambas vêm de Deus.",
          "negou a existência de Deus por meio das cinco vias.",
          "defendeu que a ética humana independe completamente de qualquer lei natural."
        ],
        answer: 1,
        explanation: "Tomás de Aquino realizou a grande síntese aristotélico-cristã na Escolástica. As cinco vias são argumentos a favor da existência de Deus, e a lei natural é a participação da lei eterna na razão humana. Rejeitar Aristóteles ou separar fé e razão não corresponde ao seu pensamento."
      },
      {
        prompt: "O argumento ontológico de Santo Anselmo procura provar a existência de Deus:",
        options: [
          "a partir da observação do movimento e da ordem do universo.",
          "a partir do consenso de todos os povos.",
          "por meio de dados empíricos sobre o cosmos.",
          "a partir do próprio conceito de Deus como 'aquilo maior do que o qual nada pode ser pensado'."
        ],
        answer: 3,
        explanation: "Anselmo parte do conceito (a priori): se Deus existisse só no pensamento, poderíamos pensar algo maior existente na realidade, o que seria contraditório. As alternativas A e C descrevem argumentos a posteriori, como as vias de Tomás; o consenso não é a base do argumento."
      },
      {
        prompt: "A chamada 'navalha de Ockham' e o nominalismo de Guilherme de Ockham são associados, na passagem para a modernidade, à ideia de que:",
        options: [
          "não se devem multiplicar entidades sem necessidade, e a razão e a fé têm domínios mais claramente distintos.",
          "tudo o que existe são ideias universais independentes dos indivíduos.",
          "a fé deve submeter inteiramente a investigação racional da natureza.",
          "a filosofia de Aristóteles é infalível e dispensa qualquer revisão."
        ],
        answer: 0,
        explanation: "Ockham defende que os universais são conceitos ou nomes, não coisas separadas (nominalismo), e que a razão não pode demonstrar tudo o que a fé afirma. A navalha recomenda não supor entidades além do necessário, o que estimulou a investigação empírica."
      }
    ]
  });

  // FILOSOFIA E SOCIOLOGIA — QUIZZES (continuação)
  data.quizzes.push({
    id: "quiz-socio-poder-contemporanea",
    subjectId: "filosofia-sociologia",
    title: "Quiz de Sociologia: Cultura, Poder e Movimentos Sociais",
    questions: [
      {
        prompt: "Para Adorno e Horkheimer, a 'indústria cultural' caracteriza-se por:",
        options: [
          "produzir bens culturais padronizados como mercadorias, conformando o gosto e enfraquecendo a crítica.",
          "estimular a produção artesanal e única de obras de arte.",
          "democratizar espontaneamente o acesso à alta cultura.",
          "substituir a ciência pela religião na sociedade moderna."
        ],
        answer: 0,
        explanation: "Na Dialética do Esclarecimento, a cultura é produzida em série segundo a lógica da mercadoria, padronizando gostos e integrando o público. Não se trata de arte artesanal ou de democratização espontânea, mas de um mecanismo de conformismo."
      },
      {
        prompt: "A noção de 'razão instrumental', criticada pela Escola de Frankfurt, refere-se à:",
        options: [
          "valorização da razão como fim último da emancipação humana.",
          "redução da razão ao cálculo de meios eficientes para atingir fins, tornando-se instrumento de dominação.",
          "recusa de qualquer uso da técnica e da ciência na vida social.",
          "defesa de que a razão é idêntica à fé religiosa."
        ],
        answer: 1,
        explanation: "A razão instrumental é a razão que se limita a calcular os meios mais eficazes, sem questionar os fins, transformando o conhecimento em técnica de domínio sobre a natureza e sobre as pessoas. A Teoria Crítica não rejeita a razão em si, mas essa forma reduzida."
      },
      {
        prompt: "Segundo Antonio Gramsci, a hegemonia se sustenta principalmente:",
        options: [
          "apenas no monopólio estatal da força policial e militar.",
          "apenas na propriedade privada dos meios de produção.",
          "exclusivamente em acordos econômicos entre empresas.",
          "na construção de consentimento na sociedade civil por meio da escola, da igreja, da mídia e de outras instituições."
        ],
        answer: 3,
        explanation: "Para Gramsci, a dominação combina coerção e consenso: a hegemonia é a direção intelectual e moral exercida na sociedade civil, fazendo com que a visão da classe dominante seja aceita como natural. Reduzir o poder à força ou à economia ignora essa dimensão cultural."
      },
      {
        prompt: "Em Pierre Bourdieu, o conceito de 'habitus' designa:",
        options: [
          "as leis escritas que organizam o campo jurídico.",
          "a soma dos salários recebidos pelos trabalhadores.",
          "disposições incorporadas que orientam a percepção, o gosto e as práticas dos agentes.",
          "o conjunto de meios de comunicação de massa de uma sociedade."
        ],
        answer: 2,
        explanation: "O habitus é o conjunto de disposições sociais internalizadas ao longo da trajetória, que funciona como uma 'segunda natureza' e orienta escolhas aparentemente pessoais. Não é lei escrita nem renda, mas um princípio gerador de práticas e percepções."
      },
      {
        prompt: "Uma escola exige dos alunos um repertório cultural (museus, livros, viagens) que só algumas famílias proporcionam e trata quem não o possui como 'atrasado'. Para Bourdieu, essa situação é exemplo de:",
        options: [
          "mobilidade social garantida pelo mérito.",
          "violência simbólica, pois impõe como legítimo o capital cultural das classes dominantes.",
          "ação comunicativa orientada pelo diálogo.",
          "hegemonia das classes trabalhadoras."
        ],
        answer: 1,
        explanation: "A violência simbólica impõe categorias de percepção e critérios de valor como universais, fazendo os dominados reconhecerem sua própria suposta inferioridade. Ela se apoia no capital cultural valorizado socialmente e ajuda a reproduzir desigualdades escolares."
      },
      {
        prompt: "O conceito de interseccionalidade, formulado por Kimberlé Crenshaw, destaca que:",
        options: [
          "raça, gênero, classe e outras marcas sociais se cruzam e produzem experiências específicas de opressão.",
          "as desigualdades de gênero são sempre idênticas às desigualdades de classe.",
          "basta analisar a classe econômica para compreender todas as formas de discriminação.",
          "as identidades são fixas e determinadas biologicamente."
        ],
        answer: 0,
        explanation: "A interseccionalidade mostra que opressões não se somam de forma isolada: elas se entrecruzam. Uma mulher negra e pobre, por exemplo, enfrenta discriminações que não se explicam olhando apenas para raça, gênero ou classe separadamente."
      },
      {
        prompt: "Ao afirmar que o gênero é performativo, Judith Butler quer dizer que:",
        options: [
          "o gênero é determinado pelos cromossomos e pelos hormônios.",
          "o gênero é uma escolha individual feita uma única vez na vida.",
          "o gênero não existe nas relações sociais.",
          "o gênero é produzido por práticas e normas repetidas que criam a ilusão de uma essência interior."
        ],
        answer: 3,
        explanation: "Para Butler, o gênero não expressa uma essência prévia: ele se constitui por meio de atos e normas reiteradas socialmente. Por isso é performativo. Isso não significa escolha voluntária e pontual nem determinação biológica."
      },
      {
        prompt: "Os chamados 'novos movimentos sociais' surgidos no século XX, como o feminista, o negro e o ambientalista, caracterizam-se por:",
        options: [
          "defender exclusivamente aumento imediato de salários.",
          "recusar qualquer forma de ação coletiva ou protesto público.",
          "articular reivindicações de reconhecimento cultural e de direitos com lutas por redistribuição e políticas públicas.",
          "limitar-se a temas econômicos sindicais, sem pauta cultural."
        ],
        answer: 2,
        explanation: "Os novos movimentos sociais ampliam a pauta para além do econômico, questionando identidades, valores e instituições, sem abandonar direitos materiais. Suas formas de ação incluem marchas, campanhas, arte e mobilização digital."
      }
    ]
  });

  // ============================================================
  // PORTUGUÊS — RESUMOS
  // ============================================================
  data.summaries.push({
    id: "por-morfologia-classes",
    subjectId: "portugues",
    title: "Morfologia: Classes de Palavras e Formação de Palavras",
    body: "**O que a morfologia estuda.** A morfologia analisa a estrutura, a formação e a classificação das palavras. São dez classes: substantivo, artigo, adjetivo, numeral, pronome, verbo, advérbio, preposição, conjunção e interjeição. As seis primeiras são **variáveis** (flexionam em gênero, número, pessoa, tempo ou grau); as quatro últimas, **invariáveis**. A classe depende do contexto: em 'o **jantar** estava ótimo', *jantar* é substantivo; em 'vou **jantar** agora', verbo.\n\n**Nomes e determinantes.** O **substantivo** nomeia seres (comum ou próprio, concreto ou abstrato, simples ou composto, primitivo ou derivado, coletivo). O **adjetivo** caracteriza o substantivo e pode vir como locução adjetiva ('de ouro' = dourado). O **artigo** determina o substantivo ('o saber'). O **numeral** indica quantidade, ordem ou fração. Os **pronomes** substituem ou acompanham substantivos: pessoais, possessivos, demonstrativos, relativos, interrogativos e indefinidos. A colocação pronominal segue próclise (atraída por 'não', 'que', 'já'), ênclise (depois do verbo) e mesóclise (futuro do presente e do pretérito).\n\n**Verbo, advérbio e conectivos.** O **verbo** expressa ação, estado ou fenômeno e flexiona em tempo, modo (indicativo, subjuntivo, imperativo), pessoa, número e voz; tem formas nominais (infinitivo, gerúndio, particípio). O **advérbio** modifica verbo, adjetivo ou outro advérbio e indica circunstância (tempo, lugar, modo, intensidade, dúvida, afirmação, negação). A **preposição** liga termos; a **conjunção** liga orações ou termos equivalentes; a **interjeição** expressa emoção.\n\n**Formação de palavras.** Há **derivação** prefixal ('infeliz'), sufixal ('felicidade'), parassintética ('entardecer', 'esfriar'), regressiva ('o embarque') e imprópria ou conversão ('o jantar'). Há **composição** por justaposição ('beija-flor', 'girassol') e por aglutinação ('planalto', 'vinagre'). Ocorrem ainda hibridismo ('automóvel'), onomatopeia, sigla e abreviação.\n\n**No ENEM.** A morfologia aparece na interpretação e na coesão: entender o valor de um pronome relativo, de um advérbio ou de um conectivo ajuda a compreender o texto. Nunca classifique a palavra isolada: pergunte qual função ela exerce na frase.",
    keyPoints: [
      "Dez classes de palavras: seis variáveis (substantivo, artigo, adjetivo, numeral, pronome, verbo) e quatro invariáveis (advérbio, preposição, conjunção, interjeição).",
      "A classe de uma palavra depende do contexto: 'o jantar' (substantivo) x 'vou jantar' (verbo).",
      "Verbos flexionam em tempo, modo, pessoa, número e voz; formas nominais: infinitivo, gerúndio e particípio.",
      "Derivação (prefixal, sufixal, parassintética, regressiva, conversão) x composição (justaposição e aglutinação).",
      "Colocação pronominal: próclise (atraída por 'não', 'que', 'já'), ênclise e mesóclise."
    ],
    tags: ["português", "gramática", "morfologia", "classes de palavras"]
  });

  data.summaries.push({
    id: "por-ortografia-accentuacao",
    subjectId: "portugues",
    title: "Ortografia, Acentuação e Uso dos Porquês",
    body: "**O Acordo Ortográfico.** Em vigor no Brasil desde 2009, eliminou o trema (exceto em nomes próprios estrangeiros e derivados), retirou o acento de paroxítonas com ditongo oral ('ideia', 'jiboia', 'heroico') e de formas como 'voo', 'enjoo', 'leem', 'creem' e 'veem'. Permanecem os acentos diferenciais de 'pôde' x 'pode', 'pôr' x 'por' e 'têm'/'vêm' x 'tem'/'vem'.\n\n**Regras de acentuação.** Acentuam-se as **oxítonas** terminadas em a, e, o, em (seguidos ou não de s) e em ditongos abertos éu, éi, ói ('café', 'cipó'); as **paroxítonas** terminadas em i, is, us, ã, ãs, ão, ãos, um, uns, l, n, r, x, ps ou ditongo ('lápis', 'órgão', 'fácil', 'caráter'); todas as **proparoxítonas** ('médico', 'lâmpada'); e os **monossílabos tônicos** em a, e, o ('pá', 'pôs'). Nos **hiatos**, acentuam-se i e u tônicos sozinhos ou com s ('saída', 'baú'), mas não antes de l, m, n, r, z ou nh ('juiz', 'cair').\n\n**Os quatro porquês.** 'Por que' separado aparece em perguntas diretas e indiretas e equivale a 'pelo qual' ('o motivo por que luto'). 'Por quê' separado e acentuado surge no fim de frase ('Saiu por quê?'). 'Porque' junto e átono é conjunção causal ('Não fui porque chovia'). 'Porquê' junto e tônico é substantivo ('o porquê da discussão').\n\n**Outras confusões.** 'Há' indica passado ('Há duas semanas'); 'a' indica futuro ou distância. 'Senão' significa 'do contrário' ou 'a não ser'; 'se não' marca condição ('Se não estudar, será reprovado'). 'Afim' significa semelhante; 'a fim de' indica finalidade. 'Mal' é advérbio (oposto de bem); 'mau' é adjetivo (oposto de bom). 'Acerca de' equivale a 'sobre'; 'cerca de', a 'aproximadamente'.\n\n**Homônimos e parônimos.** Não confunda 'concerto' (música) com 'conserto' (reparo); 'emergir' (sair da água) com 'imergir' (mergulhar); 'descrição' (descrever) com 'discrição' (ser discreto); 'infringir' (violar) com 'infligir' (aplicar pena); 'retificar' (corrigir) com 'ratificar' (confirmar).",
    keyPoints: [
      "Acordo Ortográfico: sem trema, sem acento em 'ideia', 'jiboia', 'voo', 'leem'; pôde/pode, pôr/por e têm/tem continuam distintos.",
      "Oxítonas (a, e, o, em), paroxítonas (i, is, us, ã, ão, um, l, r, x, ps, ditongo), todas as proparoxítonas e monossílabos tônicos em a, e, o.",
      "Hiatos: acentuam-se i e u tônicos sozinhos ou com s, mas não antes de l, m, n, r, z, nh.",
      "Por que (pergunta e 'pelo qual'), por quê (fim de frase), porque (conjunção) e porquê (substantivo).",
      "Parônimos: concerto/conserto, emergir/imergir, descrição/discrição, infringir/infligir, retificar/ratificar."
    ],
    tags: ["português", "ortografia", "acentuação", "gramática"]
  });

  data.summaries.push({
    id: "por-periodo-simples-termos",
    subjectId: "portugues",
    title: "Sintaxe do Período Simples: Termos da Oração e Vozes Verbais",
    body: "**Frase, oração e período.** Frase é qualquer enunciado com sentido completo ('Socorro!'). Oração é a frase com verbo; período é o enunciado de uma ou mais orações. O **período simples** tem uma única oração. Para analisá-lo, localize o verbo e pergunte quem pratica ou sofre a ação: esse é o sujeito; o restante, com o verbo, forma o predicado.\n\n**Termos essenciais.** O **sujeito** pode ser simples (um núcleo), composto (dois ou mais), oculto ('Chegamos cedo'), indeterminado (verbo na 3ª pessoa do plural sem sujeito identificável: 'Bateram à porta'; ou VTI com 'se': 'Precisa-se de voluntários') ou inexistente, na **oração sem sujeito**, com verbos impessoais: 'Havia livros', 'Choveu muito'. O **predicado** pode ser verbal ('Comprei pão'), nominal (verbo de ligação + predicativo: 'Ela parece cansada') ou verbo-nominal (verbo nocional + predicativo: 'Os alunos saíram felizes').\n\n**Termos integrantes e acessórios.** Integrantes: **objeto direto** (completa VTD, sem preposição obrigatória: 'Comprei pão'), **objeto indireto** (VTI, com preposição: 'Gosto de música'), **complemento nominal** (completa substantivo, adjetivo ou advérbio, com preposição e sentido paciente: 'Amor aos pais') e **agente da passiva** ('A casa foi construída por operários'). Acessórios: **adjunto adnominal** (caracteriza substantivo: 'O carro do vizinho'), **adjunto adverbial** ('Chegou ontem'), **aposto** ('Ela, minha prima, chegou') e **vocativo** ('Ana, venha aqui!'), que ficam fora do sujeito e do predicado.\n\n**Distinções.** Objeto indireto completa verbo; complemento nominal completa nome. Em 'A construção do prédio' (paciente), há complemento nominal; em 'A construção do engenheiro' (agente), adjunto adnominal.\n\n**Vozes verbais.** Na **ativa**, o sujeito pratica a ação ('O menino chutou a bola'). Na **passiva analítica**, ser + particípio + agente da passiva ('A bola foi chutada pelo menino'). Na **passiva sintética**, VTD + se + sujeito paciente ('Vendem-se casas'). Não confunda com o **se** índice de indeterminação do sujeito, com VTI, VI ou VL ('Precisa-se de ajuda').",
    keyPoints: [
      "Período simples = uma oração; localize o verbo para identificar sujeito e predicado.",
      "Sujeito indeterminado: verbo na 3ª pessoa do plural sem sujeito identificável ou VTI + se. Oração sem sujeito: verbos impessoais (haver = existir, fazer indicando tempo, fenômenos da natureza).",
      "Predicado nominal (verbo de ligação + predicativo), verbal (verbo nocional + complementos) e verbo-nominal.",
      "Objeto direto sem preposição obrigatória; objeto indireto com preposição; complemento nominal completa nome e tem sentido paciente.",
      "Passiva sintética = VTD + se + sujeito paciente ('Vendem-se casas'); VTI/VI + se = índice de indeterminação do sujeito ('Aqui se vive bem')."
    ],
    tags: ["português", "gramática", "sintaxe", "vozes verbais"]
  });

  data.summaries.push({
    id: "por-literatura-colonial",
    subjectId: "portugues",
    title: "Literatura Colonial: Quinhentismo, Barroco e Arcadismo",
    body: "**Quinhentismo (século XVI).** A literatura brasileira nasce ligada à colonização. A *Carta* de Pero Vaz de Caminha a El-Rei D. Manuel (1500) é a certidão de nascimento da literatura de informação: cartas, crônicas e relatos que descrevem a terra e os indígenas para a Coroa, com olhar etnocêntrico. A literatura de catequese é representada pelo jesuíta **José de Anchieta**, autor de autos, poemas e da primeira gramática do tupi.\n\n**Barroco (1601–1768).** O marco inicial é *Prosopopeia*, de Bento Teixeira (1601). O Barroco expressa o conflito entre fé e razão, espírito e matéria, sagrado e profano, com antíteses, paradoxos e hipérboles. Conviveram o **cultismo** (jogo de palavras, influência de Gôngora) e o **conceptismo** (jogo de ideias, influência de Quevedo). O principal poeta é **Gregório de Matos** (1636–1696), a 'Boca do Inferno', autor de poesia religiosa, amorosa e satírica. Na prosa, **Padre Antônio Vieira** (1608–1697) escreveu sermões conceptistas com crítica política, como o *Sermão da Sexagésima* (1655) e o *Sermão de Santo Antônio aos Peixes* (1654), contra os colonos do Maranhão.\n\n**Arcadismo (1768–1836).** O marco inicial é *Obras*, de Cláudio Manuel da Costa (1768). Influenciado pelo Iluminismo, o árcade busca equilíbrio e simplicidade, com as convenções *fugere urbem* (fugir da cidade), *carpe diem* (aproveitar o dia), *aurea mediocritas* (mediocridade dourada), pastoralismo e pseudônimos greco-latinos, como Glauceste Saturnio e Dirceu (Tomás Antônio Gonzaga). As obras principais são *Marília de Dirceu* (1792), de Gonzaga, *O Uraguai* (1769), de Basílio da Gama, e *Caramuru* (1781), de Santa Rita Durão.\n\n**Como cair no ENEM.** Compare as tensões barrocas (antítese, exagero, conflito interior) com a serenidade árcade (equilíbrio, natureza idealizada, bucolismo). Os textos costumam cobrar contexto histórico (Companhia de Jesus, mineração, Iluminismo) e marcas estilísticas: reconheça no trecho o cultismo, o conceptismo e o pastoralismo.",
    keyPoints: [
      "Quinhentismo: literatura de informação (Carta de Caminha, 1500) e de catequese (Anchieta); olhar europeu sobre a colônia.",
      "Barroco: tensão entre fé e razão, cultismo (jogo de palavras) e conceptismo (jogo de ideias); Gregório de Matos e Padre Antônio Vieira.",
      "Arcadismo: convenções fugere urbem, carpe diem e aurea mediocritas; pseudônimos greco-latinos e pastoralismo.",
      "Obras-chave: Prosopopeia (1601), Sermão de Santo Antônio aos Peixes (1654), Obras de Cláudio Manuel da Costa (1768), Marília de Dirceu (1792), O Uraguai (1769) e Caramuru (1781)."
    ],
    tags: ["português", "literatura", "barroco", "arcadismo"]
  });

  data.summaries.push({
    id: "por-redacao-enem",
    subjectId: "portugues",
    title: "Redação do Enem: Competências, Estrutura e Proposta de Intervenção",
    body: "**O que a prova pede.** A redação do Enem é um texto **dissertativo-argumentativo** em prosa, com até 30 linhas, sobre um tema social, científico, cultural ou político. O texto defende uma tese com argumentos e apresenta uma proposta de intervenção. A nota vai de 0 a 1000 e é a soma de cinco competências, cada uma valendo 200 pontos.\n\n**As cinco competências.** A **C1** avalia a norma-padrão (ortografia, pontuação, concordância, regência). A **C2** verifica a compreensão do tema, o tipo textual e o repertório sociocultural comprovável (dados, autores, obras, leis), usado a serviço da argumentação, não como citação decorativa. A **C3** avalia o projeto de texto e a argumentação em defesa da tese. A **C4** cobra coerência e coesão (conectivos, retomadas). A **C5** avalia a proposta de intervenção.\n\n**Estrutura recomendada.** Na introdução, contextualize o tema com repertório, apresente o problema e formule a tese. No desenvolvimento (dois parágrafos), cada um deve ter tópico frasal, repertório, explicação e fechamento. Na conclusão, retome a tese e apresente a proposta. Boas estratégias são causa e consequência, dados estatísticos, comparação histórica e exemplificação.\n\n**Proposta de intervenção.** Para os 200 pontos, a proposta deve conter cinco elementos: **agente** (quem age), **ação** (o que será feito), **meio ou modo** (como), **finalidade** (para quê) e **detalhamento** (explicação de um elemento, com exemplos). Precisa ser viável, ligada ao tema e respeitar os direitos humanos. Evite fórmulas vazias como 'conscientizar a população': indique órgãos, programas ou leis concretas.\n\n**Erros que derrubam a nota.** A redação recebe nota zero com fuga ao tema, tipo textual inadequado, texto com até 10 linhas, cópia dos motivadores, sinais de identificação ou proposta que desrespeite os direitos humanos. Também reduzem pontos o tangenciamento do tema, o uso de primeira pessoa e clichês. O título é opcional e não é avaliado.",
    keyPoints: [
      "Texto dissertativo-argumentativo, até 30 linhas, nota de 0 a 1000, cinco competências de 200 pontos cada.",
      "C1 norma-padrão; C2 tema, tipo textual e repertório legitimado e pertinente; C3 projeto de texto e argumentação; C4 coesão e coerência; C5 proposta de intervenção.",
      "Proposta completa: agente + ação + meio/modo + finalidade + detalhamento, sempre viável e respeitando os direitos humanos.",
      "Estrutura: introdução com tese, dois parágrafos de desenvolvimento e conclusão com proposta de intervenção.",
      "Nota zero: fuga ao tema, tipo textual inadequado, até 10 linhas, cópia dos motivadores, sinais de identificação ou proposta que desrespeite direitos humanos."
    ],
    tags: ["português", "redação", "enem", "argumentação"]
  });

  // PORTUGUÊS — BARALHO
  data.decks.push({
    id: "deck-por-morfologia-ortografia-sintaxe",
    subjectId: "portugues",
    title: "Português — Morfologia, Ortografia, Sintaxe e Redação",
    cards: [
      { front: "Quais são as classes variáveis e as invariáveis de palavras?", back: "Variáveis: substantivo, artigo, adjetivo, numeral, pronome e verbo. Invariáveis: advérbio, preposição, conjunção e interjeição." },
      { front: "Qual a diferença entre derivação e composição?", back: "Derivação forma palavras novas a partir de uma palavra primitiva (prefixal, sufixal, parassintética, regressiva, conversão). Composição une dois ou mais radicais, por justaposição (beija-flor) ou aglutinação (planalto)." },
      { front: "Classifique a formação de 'entardecer', 'planalto' e 'beija-flor'.", back: "'Entardecer' = parassintética (en- + tarde + -ecer); 'planalto' = composição por aglutinação (plano + alto, com perda de elemento); 'beija-flor' = composição por justaposição." },
      { front: "Quais são os modos e as formas nominais do verbo?", back: "Modos: indicativo, subjuntivo e imperativo. Formas nominais: infinitivo (-r), gerúndio (-ndo) e particípio (-do)." },
      { front: "Explique os quatro usos de por que, por quê, porque e porquê.", back: "'Por que' separado: perguntas diretas e indiretas e sentido de 'pelo qual'. 'Por quê' separado e acentuado: fim de frase ou antes de pausa. 'Porque' junto e átono: conjunção causal ou explicativa. 'Porquê' junto e tônico: substantivo (o motivo)." },
      { front: "Como ficam 'ideia', 'voo', 'pôde', 'pode', 'pôr' e 'por' depois do Acordo Ortográfico?", back: "'Ideia', 'voo', 'pode' (presente) e 'por' (preposição) não têm acento. 'Pôde' (passado) e 'pôr' (verbo) mantêm o acento diferencial." },
      { front: "Qual é a regra de acentuação das paroxítonas?", back: "Acentuam-se as paroxítonas terminadas em i, is, us, ã, ãs, ão, ãos, um, uns, l, n, r, x, ps ou ditongo: lápis, órgão, fácil, caráter, tórax, bíceps, história. Todas as proparoxítonas são acentuadas." },
      { front: "Quando o sujeito é indeterminado e quando a oração é sem sujeito?", back: "Indeterminado: verbo na 3ª pessoa do plural sem sujeito identificável ('Bateram à porta') ou VTI + se ('Precisa-se de médicos'). Oração sem sujeito: verbos impessoais, como haver (= existir), fazer indicando tempo e fenômenos da natureza ('Havia livros', 'Faz anos', 'Chovia')." },
      { front: "Diferencie predicado verbal, nominal e verbo-nominal.", back: "Verbal: verbo nocional + complementos ('Ela comprou pão'). Nominal: verbo de ligação + predicativo ('Ela está cansada'). Verbo-nominal: verbo nocional + predicativo ('Ela chegou cansada')." },
      { front: "Como distinguir objeto direto de complemento nominal?", back: "O objeto direto completa verbo transitivo direto ('Amo meus pais'); o complemento nominal completa substantivo, adjetivo ou advérbio, com preposição, e tem sentido paciente ('Amor aos pais', 'Amor ao próximo')." },
      { front: "Como distinguir voz passiva sintética de índice de indeterminação do sujeito?", back: "Passiva sintética: verbo transitivo direto + se + sujeito paciente ('Vendem-se casas'). Índice de indeterminação: verbo transitivo indireto, intransitivo ou de ligação + se ('Aqui se vive bem', 'Precisa-se de ajuda')." },
      { front: "Qual a diferença entre literatura de informação e literatura de catequese no Quinhentismo?", back: "A de informação (Carta de Caminha, crônicas de viagem) descreve a terra e os indígenas para a Coroa. A de catequese (autos e poemas de Anchieta) busca converter os indígenas ao cristianismo." },
      { front: "Diferencie cultismo e conceptismo no Barroco.", back: "Cultismo: jogo de palavras, linguagem rebuscada e sensorial (Gôngora). Conceptismo: jogo de ideias e argumentação lógica (Quevedo), presente nos sermões de Padre Antônio Vieira." },
      { front: "Quais são as convenções do Arcadismo?", back: "Fugere urbem (fugir da cidade), carpe diem (aproveitar o dia), aurea mediocritas (vida simples e equilibrada), pastoralismo e pseudônimos greco-latinos, como Dirceu (Gonzaga) e Glauceste Saturnio (Cláudio Manuel da Costa)." },
      { front: "Quais são os cinco elementos de uma proposta de intervenção completa?", back: "Agente (quem), ação (o que), meio ou modo (como), finalidade (para quê) e detalhamento (explicação de um dos elementos)." },
      { front: "Quais erros podem zerar a redação do Enem?", back: "Fuga ao tema, não atender ao tipo dissertativo-argumentativo, até 10 linhas, cópia dos textos motivadores, sinais de identificação e proposta de intervenção que desrespeite os direitos humanos." }
    ]
  });

  // PORTUGUÊS — QUIZZES
  data.quizzes.push({
    id: "quiz-por-morfologia-ortografia-sintaxe",
    subjectId: "portugues",
    title: "Quiz de Português: Morfologia, Ortografia e Sintaxe",
    questions: [
      {
        prompt: "Em 'O professor corrigiu as provas que os alunos entregaram', a palavra 'que' pertence à classe dos:",
        options: [
          "artigos, pois acompanha um substantivo.",
          "advérbios, pois modifica o verbo entregar.",
          "pronomes relativos, pois retoma 'as provas' e introduz uma oração subordinada.",
          "conjunções coordenativas aditivas."
        ],
        answer: 2,
        explanation: "'Que' retoma o antecedente 'as provas' e exerce a função de objeto direto de 'entregaram', por isso é pronome relativo. A classe das palavras depende da função no contexto: 'que' também pode ser conjunção, pronome interrogativo ou advérbio."
      },
      {
        prompt: "Assinale a alternativa em que a palavra foi formada por derivação parassintética.",
        options: [
          "Beija-flor.",
          "Infeliz.",
          "Planalto.",
          "Anoitecer."
        ],
        answer: 3,
        explanation: "'Anoitecer' vem de noite + prefixo a- + sufixo -ecer, com acréscimo simultâneo de prefixo e sufixo: derivação parassintética. 'Beija-flor' é composição por justaposição, 'infeliz' é derivação prefixal e 'planalto' é composição por aglutinação."
      },
      {
        prompt: "Em 'Ela não saiu de casa ____ estava chovendo muito e não tinha guarda-chuva. ____ você não levou o seu?', as lacunas são preenchidas corretamente por:",
        options: [
          "por que / Porque",
          "porque / Por que",
          "por quê / Porquê",
          "porquê / Por que"
        ],
        answer: 1,
        explanation: "Na primeira lacuna, 'porque' junto e átono é conjunção causal. Na segunda, 'Por que' separado aparece em pergunta direta. 'Por quê' fica no fim da frase, e 'porquê' é substantivo ('o motivo')."
      },
      {
        prompt: "Assinale a alternativa em que todas as palavras estão grafadas e acentuadas corretamente de acordo com o Acordo Ortográfico e a norma-padrão.",
        options: [
          "ideia, voo, herói, pôde, pôr.",
          "idéia, vôo, heroi, pôde, por.",
          "ideia, vôo, herói, pode, pôr.",
          "idéia, voo, herói, pôde, por."
        ],
        answer: 0,
        explanation: "Pelo Acordo Ortográfico, 'ideia' e 'voo' perdem o acento, e 'herói' mantém o acento por ser oxítona terminada em ditongo aberto. 'Pôde' (passado) e 'pôr' (verbo) conservam o acento diferencial."
      },
      {
        prompt: "Em 'Houve muitos problemas na escola, mas ninguém reclamou', como se classificam o sujeito de 'Houve' e o sujeito de 'reclamou'?",
        options: [
          "Sujeito simples em ambas as orações.",
          "Sujeito indeterminado em ambas as orações.",
          "Oração sem sujeito em ambas as orações.",
          "Oração sem sujeito em 'Houve' e sujeito oculto (elíptico) em 'reclamou'."
        ],
        answer: 3,
        explanation: "'Haver' no sentido de existir é impessoal, formando oração sem sujeito; 'muitos problemas' é objeto direto. Em 'reclamou', o sujeito é oculto (ninguém), identificável pela desinência verbal e pelo contexto. Não confunda sujeito oculto com sujeito indeterminado."
      },
      {
        prompt: "Em 'Os alunos saíram felizes da prova', o predicado e o termo 'felizes' classificam-se, respectivamente, como:",
        options: [
          "predicado nominal e objeto direto.",
          "predicado verbal e adjunto adverbial.",
          "predicado verbo-nominal e predicativo do sujeito.",
          "predicado verbo-nominal e complemento nominal."
        ],
        answer: 2,
        explanation: "Há dois núcleos significativos: o verbo nocional 'saíram' (ação) e o adjetivo 'felizes', que atribui estado ao sujeito (predicativo do sujeito). Por isso o predicado é verbo-nominal. Se o verbo fosse de ligação ('estavam felizes'), seria predicado nominal."
      },
      {
        prompt: "Em 'A destruição da cidade pelos invasores foi rápida', o termo 'da cidade' e o termo 'pelos invasores' classificam-se, respectivamente, como:",
        options: [
          "adjunto adnominal e agente da passiva.",
          "complemento nominal e adjunto adnominal.",
          "complemento nominal e agente da passiva.",
          "objeto indireto e predicativo do sujeito."
        ],
        answer: 2,
        explanation: "'Da cidade' completa o sentido do substantivo abstrato 'destruição' e tem valor paciente (a cidade é destruída): complemento nominal. 'Pelos invasores' pratica a ação expressa na voz passiva: agente da passiva. Se fosse 'a destruição dos invasores' (agente), seria adjunto adnominal."
      },
      {
        prompt: "Assinale a alternativa que apresenta voz passiva sintética correta e sujeito paciente.",
        options: [
          "Vendem-se casas no centro da cidade.",
          "Precisa-se de vendedores para a loja.",
          "Aqui se vive tranquilo.",
          "Vende-se casas no centro da cidade."
        ],
        answer: 0,
        explanation: "Em 'Vendem-se casas', o verbo transitivo direto 'vender' acompanha o pronome apassivador 'se' e concorda com o sujeito paciente 'casas' (casas são vendidas). 'Precisa-se de...' e 'Aqui se vive...' têm índice de indeterminação do sujeito (VTI e VI), e a última opção erra a concordância."
      }
    ]
  });

  // PORTUGUÊS — QUIZZES (continuação)
  data.quizzes.push({
    id: "quiz-por-literatura-redacao",
    subjectId: "portugues",
    title: "Quiz de Português: Literatura Colonial e Redação do Enem",
    questions: [
      {
        prompt: "A Carta de Pero Vaz de Caminha, escrita em 1500 ao rei de Portugal, é considerada um marco do Quinhentismo porque:",
        options: [
          "é um poema épico sobre a Inconfidência Mineira.",
          "é o primeiro documento literário que descreve a terra e os indígenas sob o olhar europeu, inaugurando a literatura de informação.",
          "pertence à literatura de catequese escrita por Anchieta.",
          "inaugura o romantismo indianista no Brasil."
        ],
        answer: 1,
        explanation: "A Carta é uma crônica de viagem que relata a chegada dos portugueses e descreve a nova terra para a Coroa, com olhar europeu e etnocêntrico. A literatura de catequese é representada por Anchieta, e o indianismo romântico surge séculos depois."
      },
      {
        prompt: "Sobre o Barroco brasileiro, assinale a alternativa correta.",
        options: [
          "Caracteriza-se pela simplicidade da linguagem e pela valorização da vida campestre.",
          "Tem como marco inicial O Uraguai, de Basílio da Gama.",
          "Expressa a tensão entre contrários por meio de antíteses, paradoxos e hipérboles, com cultismo e conceptismo.",
          "Foi um movimento exclusivamente satírico, sem produção religiosa."
        ],
        answer: 2,
        explanation: "O Barroco é marcado pelo conflito entre fé e razão, carne e espírito e por figuras como antítese e paradoxo, além do cultismo (jogo de palavras) e do conceptismo (jogo de ideias). O marco inicial é Prosopopeia (1601), e Gregório de Matos produziu também poesia religiosa."
      },
      {
        prompt: "O Sermão de Santo Antônio aos Peixes (1654), do Padre Antônio Vieira, é conhecido por:",
        options: [
          "usar a alegoria dos peixes para criticar os colonos do Maranhão e falar dos vícios humanos.",
          "defender a escravidão indígena como projeto de catequese.",
          "ser um poema lírico de inspiração pastoral.",
          "inaugurar a poesia satírica de Gregório de Matos."
        ],
        answer: 0,
        explanation: "Vieira escolhe os peixes como imagem dos homens para criticar os colonos do Maranhão que exploravam os indígenas. O sermão é exemplo de conceptismo barroco, com argumentação engenhosa e linguagem simbólica. Vieira era jesuíta e defensor dos indígenas."
      },
      {
        prompt: "São características do Arcadismo brasileiro, exceto:",
        options: [
          "uso de pseudônimos greco-latinos, como Dirceu.",
          "valorização da vida simples no campo e da natureza idealizada.",
          "ideais como fugere urbem, carpe diem e aurea mediocritas.",
          "culto ao exagero verbal, com antíteses e paradoxos como recurso central."
        ],
        answer: 3,
        explanation: "O culto ao exagero e às antíteses é característica do Barroco. O Arcadismo busca equilíbrio, simplicidade, pastoralismo, convenções clássicas e pseudônimos greco-latinos, como Dirceu (Tomás Antônio Gonzaga)."
      },
      {
        prompt: "Relacione as obras da literatura colonial aos seus autores e assinale a correspondência correta.",
        options: [
          "O Uraguai — Tomás Antônio Gonzaga; Caramuru — Cláudio Manuel da Costa.",
          "Marília de Dirceu — Tomás Antônio Gonzaga; O Uraguai — Basílio da Gama.",
          "Caramuru — Basílio da Gama; Marília de Dirceu — Santa Rita Durão.",
          "O Uraguai — Santa Rita Durão; Marília de Dirceu — Basílio da Gama."
        ],
        answer: 1,
        explanation: "Marília de Dirceu é de Tomás Antônio Gonzaga; O Uraguai, poema épico sobre a Guerra Guaranítica, é de Basílio da Gama; e Caramuru, de Santa Rita Durão, trata da colonização na Bahia. O marco inicial do Arcadismo é Obras (1768), de Cláudio Manuel da Costa."
      },
      {
        prompt: "Na redação do Enem, qual competência avalia especificamente a elaboração de uma proposta de intervenção que contemple agente, ação, meio/modo, finalidade e detalhamento?",
        options: [
          "Competência 1.",
          "Competência 2.",
          "Competência 5.",
          "Competência 3."
        ],
        answer: 2,
        explanation: "A Competência 5 avalia a proposta de intervenção. A Competência 1 trata da norma-padrão; a 2, da compreensão do tema e do repertório; a 3, do projeto de texto e da argumentação; a 4, da coesão e coerência."
      },
      {
        prompt: "Uma proposta de intervenção bem avaliada no Enem deve:",
        options: [
          "indicar agente, ação, meio ou modo, finalidade e detalhamento, sendo viável e respeitando os direitos humanos.",
          "limitar-se a dizer que o governo deve 'conscientizar a população', sem especificar como.",
          "propor medidas que contrariem direitos fundamentais em nome da ordem.",
          "tratar de um assunto diferente do tema apenas para inovar."
        ],
        answer: 0,
        explanation: "A proposta completa articula os cinco elementos e mantém vínculo com a discussão do texto. Fórmulas genéricas como 'conscientizar' rendem pouco, e propostas que desrespeitam os direitos humanos podem zerar a redação. Fugir do tema também compromete a avaliação."
      },
      {
        prompt: "Qual das situações abaixo pode resultar em nota zero na redação do Enem?",
        options: [
          "Usar repertório de sociologia e história de forma pertinente.",
          "Ultrapassar ligeiramente as 30 linhas permitidas.",
          "Omitir o título da redação.",
          "Fugir completamente do tema proposto."
        ],
        answer: 3,
        explanation: "A fuga ao tema é uma das situações previstas para nota zero, assim como não respeitar o tipo dissertativo-argumentativo, escrever até 10 linhas, copiar os textos motivadores, inserir sinais de identificação ou propor intervenção que desrespeite os direitos humanos. O título é opcional e não é avaliado; o que excede as 30 linhas é desconsiderado."
      }
    ]
  });

  // ============================================================
  // INGLÊS — RESUMOS
  // ============================================================
  data.summaries.push({
    id: "ing-articles-quantifiers",
    subjectId: "ingles",
    title: "Articles, Nouns and Quantifiers",
    body: "**Countable and uncountable nouns.** Contáveis têm plural e aceitam a/an (*a book / two books*). Incontáveis não têm plural nem a/an: *water, information, advice, news, furniture, money, bread, work, homework, equipment*. Para quantificá-los, use partitivos: *a piece of advice, a glass of water*. Lembre: *people* é plural (*People are...*) e *news* é singular (*The news is good*).\n\n**Articles.** Usa-se **a/an** com contável singular não específico e com profissões (*She is a teacher*). A escolha depende do **som**: *an hour, an honest man*, mas *a university, a European country, a one-way street*. Usa-se **the** para referente conhecido ou único (*the sun*), superlativos, ordinais, rios, oceanos e instrumentos. Não se usa artigo em generalizações (*Books are expensive*), refeições, línguas, esportes e expressões como *go to bed, at school, by car*. Compare *go to bed* (dormir) x *go to the bed* (ir até a cama).\n\n**Quantifiers.** **Some** aparece em afirmativas e ofertas (*Would you like some coffee?*); **any**, em negativas e perguntas; **no** = *not any*. **Much** acompanha incontáveis e **many**, contáveis; **a lot of / lots of** servem para ambos. **A few / few** + contável e **a little / little** + incontável: com artigo, ideia positiva ('alguns, um pouco'); sem artigo, negativa ('quase nenhum'). Também são frequentes *several, enough, too much, too many*.\n\n**Outros determinantes.** *Each* e *every* + singular; *both, either, neither* para dois; *all, none* para três ou mais; *another* + singular (*another book*); *other* + plural (*other books*); *others* como pronome.\n\n**Erros comuns.** 'I have a lot of informations' → *information*; 'some advices' → *advice*; 'The life is beautiful' → *Life is beautiful*; 'I go to the bed' → *I go to bed*. No ENEM, eles indicam se o substantivo é contável, definido ou genérico.",
    keyPoints: [
      "Contáveis aceitam plural e a/an; incontáveis (information, advice, news, furniture, money, bread) não têm plural nem a/an.",
      "a/an depende do som: an hour, an honest man; a university, a European country, a one-way street.",
      "Sem artigo em generalizações (Books are expensive), refeições, línguas, esportes e expressões como go to bed, at school, by car.",
      "some (afirmativas/ofertas) x any (negativas/perguntas); much + incontável, many + contável, a lot of para ambos.",
      "a few/a little (ideia positiva) x few/little (ideia negativa); people e news: people are, news is."
    ],
    tags: ["inglês", "gramática", "articles", "quantifiers"]
  });

  data.summaries.push({
    id: "ing-comparatives-superlatives",
    subjectId: "ingles",
    title: "Comparatives and Superlatives",
    body: "**Comparative.** Adjetivos curtos (uma sílaba, ou duas terminadas em -y, -er, -ow, -le) usam **-er + than**: *taller, nicer, easier, narrower, simpler*. Monossílabos CVC dobram a consoante final: *big → bigger, hot → hotter*. Adjetivos longos usam **more + adjetivo + than**: *more expensive, more interesting*. Não misture as formas: 'more taller' está errado.\n\n**Superlative.** O superlativo indica o extremo de um grupo: **the + -est** para os curtos (*the tallest, the biggest, the easiest*) e **the most + adjetivo** para os longos (*the most expensive, the most interesting*). Use *in* para lugar ou grupo (*the best student in the class*) e *of* para período ou conjunto (*the best day of my life*). Para reforçar: *by far*.\n\n**Formas irregulares.** *good/well → better → the best*; *bad/badly → worse → the worst*; *far → farther/further → the farthest/furthest* (*further* também significa 'adicional'); *little → less → the least*; *much/many → more → the most*; *old → older/elder → the oldest/eldest* (*elder/eldest* só antes de substantivo, na família). Em registro padrão, *fun* faz *more fun*.\n\n**Estruturas de comparação.** Igualdade: **as + adjetivo/advérbio + as** (*She is as tall as her brother*); negativa: *not as ... as*. Inferioridade: *less + adjetivo + than* e *the least + adjetivo*. Proporcional: **the more ..., the more ...** (*The more you study, the more confident you feel*); progressiva: *bigger and bigger*. Também são úteis *prefer X to Y*, *would rather X than Y* e *different from*.\n\n**Advérbios e modificadores.** Advérbios também se comparam: *faster, more carefully, earlier, later, better*. Para intensificar um comparativo, use *much, far, a lot, a bit, slightly* (*much better, slightly more expensive*): **very** não combina com comparativo ('very better' está errado). Na leitura, *than, the most* e *less* ajudam a identificar comparações.",
    keyPoints: [
      "Curtos: -er + than (bigger, easier, narrower). Longos: more + adjetivo + than (more interesting).",
      "Superlativo: the + -est ou the most + adjetivo; in para lugar/grupo, of para período/conjunto.",
      "Irregulares: good/well → better → the best; bad → worse → the worst; far → farther/further → the farthest/furthest; little → less → the least.",
      "as ... as (igualdade), not as ... as, less ... than, the more ..., the more ... e comparativo + and + comparativo.",
      "Use much, far, a lot, a bit, slightly com comparativos; 'very better' está incorreto."
    ],
    tags: ["inglês", "gramática", "comparatives", "superlatives"]
  });

  data.summaries.push({
    id: "ing-prepositions-time-place",
    subjectId: "ingles",
    title: "Prepositions of Time, Place and Movement",
    body: "**Tempo: at, on, in.** Use **at** para horas e momentos precisos (*at 7 o'clock, at night, at the weekend* no inglês britânico); **on** para dias e datas (*on Monday, on May 5th, on my birthday*) e *on the weekend* no inglês americano; **in** para períodos maiores (*in January, in 2026, in the morning*) e com sentido de 'daqui a' (*in two hours*). Não se usa preposição com *today, tomorrow, yesterday, next week, last year*.\n\n**Lugar: in, on, at.** **In** indica espaço fechado ou área (*in the room, in Brazil, in a car*); **on**, superfície ou transporte (*on the table, on the wall, on the bus*); **at**, ponto ou local específico (*at the door, at school, at home, at work*). Há ainda *under, over, between, among, behind, in front of, next to* e *near*.\n\n**Movimento.** **To** indica destino (*go to school*); **into** e **onto**, entrada ou subida (*walk into the room*); **out of** e **off**, saída (*get off the bus*); **through** atravessa por dentro (*through the tunnel*); **across** atravessa uma superfície (*across the street*); **along** segue ao longo de (*along the beach*); *towards* indica direção; *from ... to ...* marca origem e destino.\n\n**For, since, during, while, by, until.** **For** + período (*for two years*); **since** + ponto de início (*since 2020*); **during** + substantivo; **while** + oração (*while I was studying*); **until/till** indica até quando algo continua; **by** indica prazo limite (*finish it by Friday*).\n\n**Combinações fixas.** *Good at, interested in, afraid of, proud of, worried about, famous for, different from, married to, depend on, listen to, look forward to (+ -ing), arrive in* (cidade) / *arrive at* (local), *agree with, pay for*. Erros comuns: 'depend of' → *depend on*; 'married with' → *married to*; 'good in' → *good at*.",
    keyPoints: [
      "Tempo: at + hora/momento (at night, at noon), on + dia/data (on Monday, on my birthday), in + período maior (in July, in summer, in two hours).",
      "Sem preposição com today, tomorrow, yesterday, next week, last year, every day.",
      "Lugar: in (espaço fechado/área), on (superfície/transporte), at (ponto/local específico).",
      "Movimento: into/onto, out of/off, through (por dentro), across (superfície), along, around, towards, from...to.",
      "for + período, since + ponto de início, during + substantivo, while + oração, by (prazo) x until (continuação); good at, depend on, married to, interested in."
    ],
    tags: ["inglês", "gramática", "prepositions", "vocabulário"]
  });

  data.summaries.push({
    id: "ing-gerund-infinitive-patterns",
    subjectId: "ingles",
    title: "Gerund and Infinitive: Verb Patterns",
    body: "**Gerund (-ing).** O gerúndio funciona como substantivo e é obrigatório depois de preposições (*good at cooking*). Usa-se depois de verbos como *enjoy, finish, mind, suggest, avoid, keep, consider, imagine, miss* (*She enjoys reading*). Aparece em *go + -ing* (*go swimming*), em *look forward to / can't help / feel like* (*I can't help laughing*) e em *it's no use, be worth + -ing* (*The film is worth watching*). Negativa: *not + -ing* (*He apologized for not calling*).\n\n**Infinitive (to + verbo).** Usa-se o infinitivo depois de adjetivos (*happy to help*), para expressar propósito (*I study to learn*), depois de *too* e *enough* (*too tired to walk*) e depois de verbos como *want, need, decide, hope, plan, promise, agree, refuse, offer, learn, manage, afford, seem* (*They decided to stay*).\n\n**Verbo + objeto + to-infinitive.** Com *ask, tell, want, expect, encourage, remind, advise, allow*, o objeto fica entre o verbo e o infinitivo: *She asked me to help*. Já verbos de percepção (*see, hear, feel, watch*) e os causativos *make* e *let* usam o **infinitivo sem to**: *She made me cry*. Na passiva, *make* recupera o *to*: *He was made to work*.\n\n**Mudança de sentido.** *Remember to do* (lembrar de fazer) x *remember doing* (lembrar de ter feito); *forget to do* (esquecer de fazer) x *forget doing* (esquecer que fez); *stop to do* (parar para fazer outra coisa) x *stop doing* (parar de fazer); *try to do* (esforçar-se) x *try doing* (experimentar); *regret to do* (lamentar ter de informar) x *regret doing* (arrepender-se); *go on to do* (passar a outra coisa) x *go on doing* (continuar).\n\n**Formas passivas e dica.** Combine padrões com a passiva: *She hates being interrupted*. Agrupe os verbos por padrão e pratique em frases inteiras: no ENEM, aparecem em lacunas, reescritas e interpretação de diálogos.",
    keyPoints: [
      "Gerúndio após preposições e verbos como enjoy, finish, mind, avoid, suggest, keep, consider, practise, recommend.",
      "Infinitivo após adjetivos, para propósito, após too/enough e verbos como decide, hope, plan, promise, agree, refuse, manage, afford.",
      "ask/tell/want/expect/remind + objeto + to + verbo; make/let e verbos de percepção + objeto + infinitivo sem to.",
      "Mudança de sentido: stop to do x stop doing; remember to do x remember doing; try to do x try doing; forget to do x forget doing.",
      "be worth + -ing, look forward to + -ing, can't help + -ing; passivas: hates being interrupted, wants to be chosen."
    ],
    tags: ["inglês", "gramática", "gerund", "infinitive"]
  });

  data.summaries.push({
    id: "ing-questions-agreement",
    subjectId: "ingles",
    title: "Questions, Word Order and Subject–Verb Agreement",
    body: "**Ordem básica e advérbios.** A ordem padrão da afirmativa é **sujeito + verbo + objeto** (*The students read the book*). Advérbios de frequência (*always, usually, often, never*) vêm antes do verbo principal, mas depois do verbo *to be*: *She always arrives early* x *She is always late*. Lugar costuma vir antes de tempo.\n\n**Perguntas yes/no e wh-.** A pergunta sim/não começa pelo auxiliar (*do/does/did, be, have*, modal) + sujeito + verbo principal: *Do you like coffee? Does she speak English?* O *-s* da terceira pessoa fica no auxiliar, nunca no verbo principal. Com palavra interrogativa: *Where do you live?* Quando *who/what* é o sujeito, não se usa auxiliar: *Who called you?* Compare com a pergunta de objeto: *Who did you call?*\n\n**Question tags e perguntas indiretas.** As *tag questions* repetem o auxiliar e o sujeito, invertendo a polaridade: *You are a student, aren't you? She doesn't like coffee, does she?* Casos especiais: *Let's go, shall we?* Nas **perguntas indiretas**, a ordem volta a ser de afirmativa: *Could you tell me where the station is?* (não 'where is the station'), e usa-se *if/whether* para sim/não.\n\n**Concordância sujeito-verbo.** No presente simples, a 3ª pessoa do singular recebe *-s/-es* (*He works*); no plural não há *-s*. Com sujeitos ligados por *and*, o verbo vai ao plural. Com *or/nor*, concorda com o mais próximo. Pronomes indefinidos (*everyone, somebody, nobody, each, neither*) pedem singular: *Everyone is here; Each of the students has a book*. Substantivos em *-s* podem ser plurais (*clothes, police*) ou singulares (*news, mathematics*). *People* é plural.\n\n**Erros comuns.** 'I have 16 years' → *I am 16 years old*; 'He don't like' → *He doesn't like*; 'She works here?' → *Does she work here?*. Na prova, atenção à concordância e à ordem nas perguntas indiretas.",
    keyPoints: [
      "Ordem: sujeito + verbo + objeto; advérbio de frequência antes do verbo principal e depois de to be.",
      "Perguntas: auxiliar + sujeito + verbo principal (Does she speak...?); who/what como sujeito não leva auxiliar (Who called you?).",
      "Question tags invertem a polaridade (isn't she? doesn't he?); let's → shall we?; imperativo → will you?",
      "Perguntas indiretas usam ordem de afirmativa: Could you tell me where the station is?",
      "Everyone/each + singular; people e police + plural; news e mathematics + singular; there is/there are."
    ],
    tags: ["inglês", "gramática", "questions", "concordância"]
  });

  // INGLÊS — BARALHO
  data.decks.push({
    id: "deck-ing-nouns-prepositions-verbs",
    subjectId: "ingles",
    title: "Inglês — Articles, Comparatives, Prepositions e Verb Patterns",
    cards: [
      { front: "Quando usar a e an? Dê exemplos de som, não de letra.", back: "Usa-se a antes de som de consoante (a university, a European country, a one-way street) e an antes de som de vogal (an hour, an honest man, an umbrella)." },
      { front: "Cite três substantivos incontáveis e seus partitivos.", back: "information → a piece of information; advice → a piece of advice; bread → a loaf of bread (também water → a glass of water, furniture → a piece of furniture)." },
      { front: "Qual a diferença entre some e any?", back: "Some aparece em afirmativas e em ofertas ou pedidos (Would you like some coffee?). Any aparece em negativas e perguntas (I don't have any money. Do you have any questions?). No = not any." },
      { front: "Diferencie few x a few e little x a little.", back: "Few + contável plural e little + incontável têm sentido negativo (poucos, quase nenhum). A few + contável plural e a little + incontável têm sentido positivo (alguns, um pouco)." },
      { front: "Como se forma o comparativo e o superlativo de adjetivos curtos e longos?", back: "Curtos: -er + than / the + -est (taller, the tallest; big → bigger, the biggest; easy → easier, the easiest). Longos: more + adjetivo + than / the most + adjetivo (more interesting, the most expensive)." },
      { front: "Quais são os comparativos e superlativos irregulares mais comuns?", back: "good/well → better → the best; bad/badly → worse → the worst; far → farther/further → the farthest/furthest; little → less → the least; much/many → more → the most." },
      { front: "Como intensificar um comparativo e formar comparações proporcionais?", back: "Use much, far, a lot, a bit, slightly (much better, slightly more expensive) — nunca very. Proporcional: the more ..., the more ... (The more you study, the more confident you feel). Progressiva: bigger and bigger." },
      { front: "Complete com at, on ou in: ___ 7 o'clock, ___ Monday, ___ July, ___ night, ___ my birthday, ___ two hours.", back: "at 7 o'clock; on Monday; in July; at night; on my birthday; in two hours (= daqui a duas horas)." },
      { front: "Complete com in, on ou at: ___ the room, ___ the table, ___ school, ___ the bus, ___ Brazil, ___ home.", back: "in the room; on the table; at school; on the bus; in Brazil; at home." },
      { front: "Diferencie through, across e along (e dê exemplos com into/off).", back: "Through atravessa por dentro (walk through the tunnel); across atravessa uma superfície (swim across the river); along segue ao longo de (walk along the beach). Into/onto indicam entrada ou subida; out of/off, saída (get off the bus)." },
      { front: "Qual a diferença entre for, since, during, while, by e until?", back: "For + período (for two years); since + ponto de início (since 2020); during + substantivo (during the class); while + oração (while I was studying); by = prazo limite (by Friday); until = até quando continua (until Friday)." },
      { front: "Corrija as preposições: 'She is good in math and married with a doctor.'", back: "She is good at math and married to a doctor. Outras combinações: interested in, afraid of, proud of, depend on, listen to, look forward to (+ -ing), arrive in a city / arrive at a place." },
      { front: "Depois de quais verbos se usa o gerúndio (-ing)?", back: "Depois de preposições e de verbos como enjoy, finish, mind, suggest, avoid, keep, consider, imagine, practise, miss, deny, recommend, risk (She enjoys reading). Também em go swimming, look forward to seeing, can't help laughing, be worth watching." },
      { front: "Quais verbos pedem infinitivo com to, e como funciona a estrutura verbo + objeto + to + verbo?", back: "want, need, decide, hope, plan, promise, agree, refuse, offer, learn, manage, afford, seem, expect, pretend, fail. Com ask, tell, want, expect, remind, advise, encourage: She asked me to help; He told us not to be late." },
      { front: "Explique a diferença entre stop to do x stop doing e remember to do x remember doing.", back: "Stop to do = parar para fazer outra coisa (He stopped to rest); stop doing = parar de fazer (He stopped smoking). Remember to do = lembrar de fazer algo futuro (Remember to call me); remember doing = lembrar de ter feito (I remember locking the door)." },
      { front: "Complete: 'Everyone ___ (be) here, and the news ___ (be) good.' E 'The police ___ (be) investigating.'", back: "Everyone is here, and the news is good. The police are investigating. Everyone/each/nobody pedem singular; news e mathematics são singulares; people e police são plurais." }
    ]
  });

  // INGLÊS — QUIZZES
  data.quizzes.push({
    id: "quiz-ing-articles-comparatives",
    subjectId: "ingles",
    title: "Quiz de Inglês: Articles, Quantifiers and Comparatives",
    questions: [
      {
        prompt: "Choose the correct option: 'She waited for ___ hour and then took ___ taxi to the university.'",
        options: [
          "a / a",
          "an / an",
          "an / a",
          "a / an"
        ],
        answer: 2,
        explanation: "'Hour' começa com som de vogal (o h é mudo), por isso 'an hour'. 'Taxi' começa com som de consoante, por isso 'a taxi'. A escolha de a/an depende do som inicial, não da letra."
      },
      {
        prompt: "Choose the correct option: 'I don't have ___ money, but I can lend you ___ dollars if you need.'",
        options: [
          "some / any",
          "any / some",
          "no / many",
          "any / much"
        ],
        answer: 1,
        explanation: "Em frase negativa, usa-se 'any' (I don't have any money). Em frase afirmativa com sentido de 'algum, alguns', usa-se 'some' (lend you some dollars). 'Dollars' é contável plural, então 'much' não serve."
      },
      {
        prompt: "Complete the sentence: 'I have ___ friends in this city, so I feel a bit lonely.'",
        options: [
          "few",
          "a few",
          "little",
          "a little"
        ],
        answer: 0,
        explanation: "'Friends' é contável plural, então se usa few/few. 'Few' tem sentido negativo (poucos, quase nenhum), o que combina com 'I feel a bit lonely'; 'a few' teria sentido positivo (alguns). 'Little/a little' só acompanham incontáveis."
      },
      {
        prompt: "Which sentence is grammatically correct?",
        options: [
          "She gave me some interesting informations about the course.",
          "I need to buy a furniture for my new apartment.",
          "The teacher gave us many homeworks last week.",
          "He gave me some useful advice about the interview."
        ],
        answer: 3,
        explanation: "'Advice' é incontável, por isso 'some useful advice' está correto. 'Information', 'furniture' e 'homework' também são incontáveis e não aceitam plural nem 'a' ou 'many'."
      },
      {
        prompt: "Complete the sentence: 'This book is ___ than the one I read last month.'",
        options: [
          "more interesting that",
          "more interesting than",
          "more interesting of",
          "interesting more than"
        ],
        answer: 1,
        explanation: "O comparativo de adjetivos longos é 'more + adjetivo + than': 'more interesting than'. 'That' não funciona como conectivo de comparação, e a ordem 'interesting more' está incorreta."
      },
      {
        prompt: "Complete the sentence: 'That was ___ film I have ever seen.'",
        options: [
          "the best",
          "the better",
          "the most good",
          "best"
        ],
        answer: 0,
        explanation: "O superlativo de 'good' é 'the best' (irregular). 'The better' é comparativo; 'the most good' não existe no inglês padrão; e o superlativo exige o artigo 'the'."
      },
      {
        prompt: "Choose the correct option: 'This neighborhood has become ___ than it was ten years ago.'",
        options: [
          "very safer",
          "more safe",
          "much safer",
          "safer much"
        ],
        answer: 2,
        explanation: "O comparativo de 'safe' é 'safer'. Para intensificá-lo, usa-se 'much' (much safer); 'very' não acompanha comparativos, e 'more safe' é evitado no inglês padrão (usa-se safer)."
      },
      {
        prompt: "Complete the sentence: '___ you practise, ___ confident you will feel before the exam.'",
        options: [
          "The most / the most",
          "More / the most",
          "The more / the more",
          "As more / as more"
        ],
        answer: 2,
        explanation: "A estrutura proporcional é 'the + comparativo ..., the + comparativo ...': 'The more you practise, the more confident you will feel'. 'More' concorda com o verbo 'practise' e intensifica o adjetivo 'confident'."
      }
    ]
  });

  // INGLÊS — QUIZZES (continuação)
  data.quizzes.push({
    id: "quiz-ing-prepositions-verbpatterns",
    subjectId: "ingles",
    title: "Quiz de Inglês: Prepositions, Gerunds, Infinitives and Agreement",
    questions: [
      {
        prompt: "Complete the sentence: 'I have an appointment ___ 3 p.m. ___ Monday.'",
        options: [
          "in / on",
          "at / on",
          "on / at",
          "at / in"
        ],
        answer: 1,
        explanation: "Usa-se 'at' para horas (at 3 p.m.) e 'on' para dias da semana (on Monday). 'In' seria usado para períodos maiores, como meses, anos ou partes do dia (in the morning)."
      },
      {
        prompt: "Complete the sentence: 'She has lived in Recife ___ 2018, and she has studied English ___ six years.'",
        options: [
          "since / for",
          "for / since",
          "since / since",
          "for / for"
        ],
        answer: 0,
        explanation: "'Since' marca o ponto de início (2018) e 'for' acompanha a duração (six years). Usar 'for 2018' ou 'since six years' são erros comuns porque misturam ponto de partida e período."
      },
      {
        prompt: "Complete the sentence: 'My brother is really good ___ maths, and he is also interested ___ engineering.'",
        options: [
          "in / at",
          "at / on",
          "for / in",
          "at / in"
        ],
        answer: 3,
        explanation: "As combinações fixas são 'good at' e 'interested in'. Outras úteis: afraid of, proud of, depend on, married to, look forward to (+ -ing)."
      },
      {
        prompt: "Complete the sentence: 'We walked ___ the tunnel and then ___ the bridge to reach the other side of the river.'",
        options: [
          "across / through",
          "through / across",
          "along / into",
          "into / along"
        ],
        answer: 1,
        explanation: "'Through' indica atravessar por dentro (o túnel); 'across' indica atravessar uma superfície (a ponte). 'Along' significa ao longo de, e 'into' indica entrada."
      },
      {
        prompt: "Complete the sentence: 'I'm looking forward to ___ my cousins at the weekend, and I can't help ___ excited.'",
        options: [
          "see / feel",
          "seeing / to feel",
          "seeing / feeling",
          "to see / feeling"
        ],
        answer: 2,
        explanation: "Em 'look forward to', o 'to' é preposição, por isso se usa o gerúndio: 'looking forward to seeing'. A expressão 'can't help' também pede gerúndio: 'can't help feeling excited'."
      },
      {
        prompt: "Complete the sentence: 'After two hours of running, she stopped ___ a glass of water.'",
        options: [
          "to drink",
          "drinking",
          "drink",
          "to drinking"
        ],
        answer: 0,
        explanation: "'Stop to drink' significa parar a atividade para beber algo. 'Stop drinking' significaria parar de beber, o que não faz sentido no contexto. Depois de 'stop', usa-se infinitivo com to ou gerúndio, nunca 'to + -ing'."
      },
      {
        prompt: "Complete the sentence: 'The teacher told us ___ late for the exam.'",
        options: [
          "don't be",
          "to not being",
          "not being",
          "not to be"
        ],
        answer: 3,
        explanation: "A estrutura é 'tell somebody (not) to do something': 'told us not to be late'. O 'not' vem antes de 'to', e o verbo fica no infinitivo, não no gerúndio."
      },
      {
        prompt: "Choose the correct option: 'Everyone in the class ___ ready, and the news about the trip ___ very good.'",
        options: [
          "are / are",
          "is / is",
          "are / is",
          "is / are"
        ],
        answer: 1,
        explanation: "'Everyone' é pronome indefinido e pede verbo no singular ('is'), assim como 'news', que é incontável e singular ('is'). Já 'people' e 'police' são plurais ('People are...', 'The police are...')."
      }
    ]
  });
})();
