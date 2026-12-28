(function () {
  const data = window.STUDY_DATA = window.STUDY_DATA || { subjects: [], summaries: [], decks: [], quizzes: [] };

  // ============================================================
  // MATÉRIA
  // ============================================================
  data.subjects.push({ id: "redacao", name: "Redação", icon: "✍️", color: "#e11d48", description: "Do texto dissertativo-argumentativo às competências do ENEM: tese, argumentação, repertório, coesão e proposta de intervenção." });

  // ============================================================
  // RESUMOS — PORTUGUÊS
  // ============================================================
  data.summaries.push({
    id: "port-variacao-funcoes",
    subjectId: "portugues",
    title: "Variação Linguística e Funções da Linguagem",
    body: "A **variação linguística** é a propriedade de toda língua viva de mudar e de apresentar formas diferentes entre falantes. O português falado no Nordeste difere do falado no Sul, o registro de um cientista difere do de uma conversa de bar e o texto de Camões difere de uma mensagem de celular. Essas diferenças não são erros: são **variedades** adequadas a contextos diferentes.\n\nAs principais dimensões da variação são: **regional** (dialetos: 'aipim', 'macaxeira' e 'mandioca' para o mesmo tubérculo), **social** (gírias, jargões profissionais, marcas de grupos), **histórica** (mudança ao longo do tempo: 'vossa mercê' virou 'você') e **estilística** (grau de formalidade conforme a situação: fala com amigos x entrevista de emprego). Julgar uma variedade inferior por causa do grupo que a usa é **preconceito linguístico**, e não um fato da língua.\n\nA **norma-padrão** é a variedade de prestígio ensinada na escola e usada em textos oficiais, científicos e jornalísticos: segue a gramática normativa e evita marcas de oralidade e gírias. Dominá-la amplia o acesso a instâncias públicas, mas não torna uma variedade melhor que outra. O critério para avaliar um texto é a **adequação** ao contexto, ao interlocutor e ao propósito comunicativo: 'me vê um café' numa padaria e um parecer técnico são igualmente adequados em seus lugares.\n\nAs **funções da linguagem**, sistematizadas por Roman Jakobson, ligam-se aos seis elementos da comunicação: emissor, receptor, mensagem, código, canal e referente. **Referencial**: informar com objetividade e 3ª pessoa (notícias, manuais, ciência). **Emotiva**: centra-se no emissor, com 1ª pessoa e exclamações ('Que saudade!'). **Conativa**: busca influenciar o receptor, com imperativo, vocativo e 2ª pessoa (anúncios, campanhas). **Fática**: testa ou mantém o canal aberto, sem conteúdo novo ('Alô?', 'Entendeu?'). **Metalinguística**: a linguagem fala de si mesma (dicionários, definições, gramáticas). **Poética**: valoriza a forma da mensagem, com ritmo, som e figuras (poemas, slogans).\n\nNa prova, identifique o **elemento em destaque**: informar = referencial; expressar sentimento = emotiva; persuadir = conativa; manter contato = fática; explicar a própria linguagem = metalinguística; cuidar da forma = poética. Um mesmo texto costuma combinar funções, com uma delas predominante.",
    keyPoints: [
      "Toda língua viva varia (regional, social, histórica e estilisticamente); variedade não é erro.",
      "A norma-padrão é a variedade de prestígio; o critério de avaliação é a adequação ao contexto.",
      "Funções: referencial (informar), emotiva (emissor), conativa (receptor), fática (canal), metalinguística (código) e poética (forma).",
      "A função predominante liga-se ao elemento da comunicação em destaque no texto.",
      "Preconceito linguístico é julgar uma variedade inferior por razões sociais, não linguísticas."
    ],
    tags: ["Variação Linguística", "Funções da Linguagem", "Interpretação", "ENEM"]
  });

  data.summaries.push({
    id: "port-semantica-coesao",
    subjectId: "portugues",
    title: "Semântica, Coesão e Coerência",
    body: "A **semântica** estuda os significados das palavras e das frases. **Denotação** é o sentido literal, de dicionário ('A pedra é dura'); **conotação** é o sentido figurado, dependente do contexto ('Que coração de pedra!'). A **polissemia** é a capacidade de uma mesma palavra assumir vários sentidos conforme o uso: 'manga' (fruta ou roupa), 'pé' (do corpo ou da mesa), 'banco' (assento ou instituição). A **ambiguidade** ocorre quando uma frase admite mais de uma leitura ('Vi o aluno com o binóculo'); na redação, deve ser evitada, mas em publicidade e humor pode ser um recurso expressivo.\n\nA **sinonímia** aproxima palavras de sentido equivalente, embora nenhum sinônimo seja perfeito: 'casa', 'lar' e 'residência' têm matizes de sentido e de registro. A **antonímia** opõe sentidos (claro/escuro, vida/morte, comprar/vender). Escolher bem o vocábulo é uma questão de precisão e de adequação: em texto formal, 'obter' soa melhor que 'arrumar'.\n\nA **coesão** é a ligação entre as partes do texto, feita por recursos linguísticos. Na **coesão referencial**, um termo retoma outro: por pronome ('João chegou; ele estava cansado'), por sinônimo ('O animal... o felino'), por expressão resumitiva ('Essa situação...'), por elipse (omissão de termo já citado) ou por repetição controlada. Quando o referente vem antes, há **anáfora** ('Maria saiu; ela...'); quando vem depois, **catáfora** ('Era isto o que eu queria: estudar').\n\nNa **coesão sequencial**, os **conectivos** sinalizam a relação entre ideias: adição (além disso, outrossim), oposição (mas, entretanto, porém), causa (porque, pois, uma vez que), consequência (portanto, logo, de modo que), conclusão (em síntese, em suma), finalidade (a fim de, para que), concessão (embora, ainda que, apesar de), condição (se, caso), explicação (ou seja, isto é) e comparação (assim como, como). Trocar o conectivo muda o sentido: 'Ele estudou, **porque** passou' não é o mesmo que 'Ele estudou, **portanto** passou'.\n\nA **coerência** é a relação lógica entre as ideias, construída na mente do leitor com base no texto e em conhecimentos de mundo. Um texto pode ter coesão (frases bem ligadas) e não ter coerência (contradições, saltos, fuga do tema). Para escrever bem: planeje a ordem das ideias, não repita por repetir, evite contradição e garanta que cada parágrafo avance o sentido.",
    keyPoints: [
      "Denotação é sentido literal; conotação é sentido figurado dependente do contexto.",
      "Polissemia é a multiplicidade de sentidos de uma palavra; ambiguidade é a dupla leitura de um enunciado.",
      "Coesão referencial retoma termos (anáfora, catáfora, pronomes, sinônimos, elipse); sequencial usa conectivos.",
      "Coesão é a ligação formal entre as partes; coerência é a relação lógica entre as ideias.",
      "Conectivo inadequado muda o sentido e compromete a coerência do texto."
    ],
    tags: ["Semântica", "Coesão", "Coerência", "Gramática"]
  });

  data.summaries.push({
    id: "port-interpretacao-generos",
    subjectId: "portugues",
    title: "Interpretação de Texto e Gêneros Textuais",
    body: "Interpretar é construir o sentido global do texto, articulando informações explícitas e implícitas. A **ideia central** (tese) costuma aparecer no início ou no fechamento, mas pode ser inferida; diferencie **fato** (o que aconteceu) de **opinião** (o que se pensa sobre o fato) e **causa** de **consequência**. A **inferência** é uma conclusão autorizada pelas pistas do texto somadas ao conhecimento prévio do leitor: não é adivinhação.\n\nDois erros comuns: a **extrapolação**, quando o leitor acrescenta ideias que o texto não sustenta; e a **redução**, quando fica preso a um trecho isolado. Palavras como 'sempre', 'nunca', 'apenas', 'todos' e 'exclusivamente' em alternativas costumam indicar generalizações que o texto não faz. Volte ao trecho citado no enunciado para justificar cada escolha.\n\nNo **texto argumentativo**, identifique a tese, os argumentos (autoridade, dados, exemplos, comparação, causa e consequência) e os recursos persuasivos (ironia, hipérbole, escolha lexical). Em textos literários, separe **autor**, **narrador** e **personagem**: a opinião do narrador não é necessariamente a do autor. A **intertextualidade** ocorre quando um texto dialoga com outro: citação, alusão, paráfrase, paródia (que subverte com humor) e pastiche.\n\nOs **gêneros** são formas sociais de texto. **Jornalísticos**: notícia (informar, com o lide respondendo a quê, quem, quando, onde, como e por quê), reportagem (aprofundamento), editorial (opinião institucional do veículo), artigo de opinião (assinado) e charge (crítica pela imagem). **Publicitários**: anúncio e campanha, que unem imagem e palavra para persuadir, com funções conativa e poética. **Literários**: conto, crônica, poema e romance, com ficcionalidade e linguagem conotativa. **Digitais**: post, meme, tuíte, vídeo curto e fanfic, marcados pela multimodalidade, brevidade e circulação em rede.\n\nNo ENEM, são frequentes textos curtos, híbridos e multimodais (gráficos, charges, tirinhas). Leia o enunciado, identifique o gênero e o objetivo do autor, desconfie de respostas que repetem palavras do texto sem explicar o sentido e jamais escolha uma alternativa 'bonita', mas que o texto não comprova.",
    keyPoints: [
      "Interpretar é articular informações explícitas e implícitas para construir o sentido global.",
      "Inferência se apoia em pistas do texto; extrapolação acrescenta ideias sem sustentação.",
      "Palavras como 'sempre', 'nunca' e 'apenas' costumam marcar generalizações indevidas.",
      "Intertextualidade é o diálogo entre textos: citação, alusão, paráfrase, paródia e pastiche.",
      "Cada gênero tem finalidade e estrutura próprias: notícia informa, editorial opina, anúncio persuade."
    ],
    tags: ["Interpretação de Texto", "Gêneros Textuais", "Intertextualidade", "ENEM"]
  });

  data.summaries.push({
    id: "red-dissertacao-estrutura",
    subjectId: "redacao",
    title: "Estrutura do Texto Dissertativo-Argumentativo",
    body: "O **texto dissertativo-argumentativo** defende um ponto de vista sobre um tema com base em argumentos. Sua estrutura clássica tem quatro ou cinco parágrafos: introdução, dois desenvolvimentos e conclusão. Antes de escrever, faça o **projeto de texto**: defina a tese, os dois ou três argumentos, o repertório e a proposta, garantindo que cada parte cumpra uma função e que nada fique solto.\n\nNa **introdução**, apresente o tema com uma **contextualização** pertinente (repertório histórico, filosófico, literário, dado ou atualidade), exponha a problemática e formule a **tese** de forma clara, isto é, o posicionamento que será defendido. Evite fórmulas vazias como 'Desde os tempos remotos' e não use 1ª pessoa. A tese deve responder diretamente ao tema e anunciar o rumo do texto.\n\nCada **desenvolvimento** começa com um **tópico frasal**, a ideia-núcleo do parágrafo, seguido de **repertório**, explicação e articulação com a tese. Um bom parágrafo faz seu repertório 'trabalhar': apresenta o dado ou a citação e, em seguida, explica como ele comprova o argumento. Divida os parágrafos por ângulos diferentes: causas, consequências, setores envolvidos (família, escola, Estado, mídia) ou grupos afetados.\n\nA **conclusão** retoma a tese e fecha o raciocínio, sem introduzir argumento novo. Quando o tema apresenta um problema social, deve trazer uma **proposta de intervenção** (agente, ação, meio, finalidade e detalhamento). A proposta precisa estar ligada aos problemas discutidos no desenvolvimento; caso contrário, parece desligada do texto.\n\nErros que derrubam a nota: **fuga ao tema** (ou tangenciamento), cópia dos textos motivadores, desrespeito aos direitos humanos, marcas de oralidade, uso de 1ª pessoa, número de linhas insuficiente ou ultrapassado, texto em versos e ausência de conclusão. Treine o esquema: introdução com tese, dois desenvolvimentos com tópico frasal e repertório, conclusão com proposta — cada parágrafo com função definida no projeto de texto.",
    keyPoints: [
      "Estrutura: introdução com tese, dois desenvolvimentos e conclusão com proposta.",
      "Projeto de texto é o planejamento das ideias, do repertório e da ordem dos parágrafos.",
      "Cada desenvolvimento parte de um tópico frasal e faz o repertório trabalhar na prova da tese.",
      "A conclusão retoma a tese, não traz argumento novo e apresenta a proposta de intervenção.",
      "Fuga ao tema, cópia dos motivadores e 1ª pessoa comprometem o texto."
    ],
    tags: ["Redação", "Dissertação", "Estrutura", "ENEM"]
  });

  data.summaries.push({
    id: "red-competencias-enem",
    subjectId: "redacao",
    title: "As Cinco Competências da Redação do ENEM",
    body: "A redação do ENEM avalia o texto dissertativo-argumentativo com proposta de intervenção em **cinco competências**, cada uma valendo até **200 pontos**, num total de **1.000**. Cada competência é corrigida em seis faixas: **0, 40, 80, 120, 160 e 200**. As regras e a cartilha podem ser atualizadas a cada edição: confira sempre o edital e a cartilha oficial do ano da prova.\n\n**Competência 1 — Domínio da norma-padrão.** Avalia ortografia, acentuação, pontuação, concordância, regência, crase, paralelismo e adequação vocabular. O nível 200 exige domínio excelente, com pouquíssimos desvios; erros sistemáticos e marcas de oralidade reduzem a nota.\n\n**Competência 2 — Compreensão do tema e repertório.** Exige demonstrar entendimento do recorte temático (não fugir nem tangenciar) e usar repertório sociocultural pertinente, legitimado e produtivo, articulado à argumentação. **Competência 3 — Projeto de texto e argumentação.** Avalia selecionar, relacionar, organizar e interpretar informações em defesa de um ponto de vista, com autoria, encadeamento lógico e coerência entre as partes.\n\n**Competência 4 — Coesão e coerência.** Verifica o uso dos mecanismos linguísticos de construção da argumentação: conectivos, retomadas por pronomes e sinônimos, elipses, pontuação e progressão das ideias. Repetições desnecessárias e conectivos usados de forma inadequada são penalizados.\n\n**Competência 5 — Proposta de intervenção.** Deve apresentar proposta que respeite os direitos humanos e a diversidade, com **agente, ação, meio/modo, finalidade e detalhamento**; a proposta detalhada exige explicar pelo menos um desses elementos além do básico. Proposta genérica ou que fira direitos humanos recebe nota zero ou mínima nesta competência.\n\nA redação pode receber **nota zero** em casos como: fuga ao tema, até 7 linhas, texto em branco, cópia dos textos motivadores, desrespeito aos direitos humanos, texto ilegível ou que não seja dissertativo-argumentativo. Tangenciar o tema reduz a Competência 2. Para somar pontos, treine cada competência separadamente e revise seus textos com uma lista de verificação.",
    keyPoints: [
      "São cinco competências de até 200 pontos cada, com faixas de 0, 40, 80, 120, 160 e 200, totalizando 1.000.",
      "C1: norma-padrão; C2: tema e repertório; C3: projeto de texto e argumentação; C4: coesão e coerência; C5: proposta de intervenção.",
      "A proposta precisa respeitar os direitos humanos e trazer agente, ação, meio, finalidade e detalhamento.",
      "Fuga ao tema, cópia dos motivadores, desrespeito aos direitos humanos e texto com até 7 linhas zeram a redação.",
      "As regras podem mudar: consulte sempre o edital e a cartilha oficial do ano."
    ],
    tags: ["Redação", "ENEM", "Competências", "Avaliação"]
  });

  data.summaries.push({
    id: "red-argumentacao-repertorio",
    subjectId: "redacao",
    title: "Argumentação e Repertório Sociocultural",
    body: "**Argumentar** é sustentar uma tese com razões, e não apenas repetir opiniões. Os tipos de argumento mais cobrados são: **autoridade** (citação de especialista, instituição ou obra reconhecida), **exemplo** (caso concreto), **dados/estatísticas** (números com fonte), **comparação** (confronto com situação semelhante), **causa e consequência** (relações de origem e efeito) e **raciocínio lógico** (dedução e analogia).\n\nTodo argumento bem construído tem três movimentos: **afirmação** (a ideia que defende a tese), **repertório** (a prova: citação, dado, obra, fato histórico) e **explicação** (a articulação que mostra por que a prova sustenta a afirmação). Muitos textos falham aqui: citam um filósofo ou um livro e o abandonam, sem explicar sua relação com o tema. Repertório sem explicação é enfeite, não argumento.\n\nO **repertório sociocultural** precisa ser **legitimado** (ter procedência reconhecida, não inventada), **pertinente** (ligar-se ao recorte temático) e **produtivo** (ser usado para defender ou aprofundar a tese). Fontes variadas fortalecem o texto: **filosofia** (Rousseau e o contrato social; Hobbes; Foucault e as instituições), **história** (escravidão, Era Vargas, ditadura, Constituição de 1988), **literatura** ('Vidas Secas', 'O Cortiço', 'Quarto de Despejo'), **ciência e dados** (IBGE, OMS, ONU, legislação), **atualidades** e **vivência coletiva**.\n\nUse o repertório com naturalidade: apresente-o, explique e conecte à sua tese com expressões que mostrem a relação ('isso ocorre porque...', 'tal cenário dialoga com...'). Não há necessidade de citar autores difíceis: pertinência vale mais que erudição. Evite 'receita de bolo', citações decoradas sem sentido e dados inventados — erro grave e facilmente identificado pelo corretor.\n\nCuidado também com o uso da **vivência**: ela pode ilustrar um argumento, mas deve ser coletiva e impessoal ('é comum que estudantes...'), nunca baseada em 'eu acho' ou em experiência pessoal. Repertório diversificado, explicado e conectado ao tema é o que a Competência 2 espera.",
    keyPoints: [
      "Tipos de argumento: autoridade, exemplo, dados, comparação, causa e consequência, raciocínio lógico.",
      "Um argumento completo une afirmação, repertório e explicação que o conecta à tese.",
      "Repertório deve ser legitimado, pertinente e produtivo, nunca apenas citado.",
      "Filosofia, história, literatura, ciência, atualidades e vivência coletiva são fontes válidas.",
      "Pertinência vale mais que erudição: evite citações decoradas e dados inventados."
    ],
    tags: ["Redação", "Argumentação", "Repertório", "ENEM"]
  });

  data.summaries.push({
    id: "red-coesao-proposta",
    subjectId: "redacao",
    title: "Coesão, Conectivos e Proposta de Intervenção",
    body: "Na redação, a **coesão** aparece em dois planos. A **referencial** retoma termos sem repetição desnecessária: pronomes ('Essa política... ela...'), sinônimos, elipse e expressões resumitivas ('tal cenário', 'esse problema'). A **sequencial** liga parágrafos e frases por **conectivos**, tornando explícita a relação de sentido entre as ideias.\n\nPrincipais relações e conectivos: **adição** (além disso, outrossim, em segundo lugar); **oposição** (entretanto, contudo, porém, todavia); **causa** (porque, pois, uma vez que, haja vista); **consequência** (portanto, logo, assim, de modo que); **conclusão** (em síntese, em suma, portanto); **finalidade** (a fim de, para que); **concessão** (embora, ainda que, apesar de); **exemplificação** (por exemplo, a saber); **explicação** (ou seja, isto é). Conectivo errado muda o sentido e compromete a coerência.\n\nA **progressão textual** exige que cada parágrafo avance: a introdução apresenta a tese, cada desenvolvimento acrescenta um argumento novo e a conclusão fecha o raciocínio. Evite parágrafos circulares, que repetem a mesma ideia com outras palavras, e retome os termos-chave ao longo do texto para garantir unidade temática.\n\nA **proposta de intervenção** completa tem cinco elementos: **agente** (quem faz), **ação** (o que faz), **meio/modo** (como, com quais recursos), **finalidade** (para quê) e **detalhamento** (explicação de qualquer um dos elementos). Exemplo: o Ministério da Educação (agente) deve promover (ação) campanhas de leitura nas escolas públicas, por meio de parcerias com bibliotecas comunitárias e escritores locais (meio), a fim de formar leitores críticos (finalidade), aproveitando o horário das aulas de língua portuguesa (detalhamento).\n\nA proposta deve ser **viável**, específica e ligada ao problema discutido. Nunca proponha medidas que violem os **direitos humanos** ou a diversidade: violência, discriminação, censura ou punições a grupos são reprovadas e podem zerar a Competência 5 (ou a redação, quando o texto ofende direitos humanos). Evite também propostas genéricas como 'o governo deve investir mais', sem agente, meio e finalidade definidos.",
    keyPoints: [
      "Coesão referencial retoma termos; coesão sequencial usa conectivos para ligar ideias.",
      "Conectivos devem expressar a relação correta: oposição, causa, consequência, concessão, finalidade.",
      "Progressão textual significa avançar a argumentação a cada parágrafo, sem repetição circular.",
      "Proposta completa: agente, ação, meio/modo, finalidade e detalhamento.",
      "A proposta deve ser viável, específica, ligada ao tema e respeitar os direitos humanos."
    ],
    tags: ["Redação", "Coesão", "Proposta de Intervenção", "ENEM"]
  });

  // ============================================================
  // RESUMOS — HISTÓRIA
  // ============================================================
  data.summaries.push({
    id: "hist-antiguidade-medieval",
    subjectId: "historia",
    title: "Antiguidade e Idade Média: Grécia, Roma, Feudalismo e Islã",
    body: "Na **Grécia Antiga**, a unidade política era a **pólis**, cidade-Estado independente como Atenas e Esparta. Atenas desenvolveu a **democracia** no século V a.C., com Clístenes e Péricles, mas restrita a homens adultos livres e cidadãos: mulheres, escravizados e estrangeiros (metecos) estavam excluídos. A Grécia também deu origem à filosofia ocidental, com Sócrates, Platão e Aristóteles; após as conquistas de Alexandre, o período **helenístico** difundiu a cultura grega pelo Oriente.\n\n**Roma** passou por Monarquia, **República** (509–27 a.C.) e **Império** (27 a.C.–476 d.C.). Na República, o Senado e os magistrados governavam, enquanto os plebeus lutavam por direitos com os tribunos da plebe; a expansão militar levou à crise e às guerras civis. O **direito romano** (Lei das XII Tábuas e, depois, o Corpus Juris Civilis de Justiniano) influencia até hoje os sistemas jurídicos. O **cristianismo**, perseguido no início, foi tolerado por Constantino (313) e oficializado por Teodósio (380).\n\nA partir do século IV, migrações de **povos germânicos** e a crise interna enfraqueceram o Império Romano do Ocidente, que caiu em **476**; o Oriente sobreviveu como **Império Bizantino**, com capital em Constantinopla, até **1453**, quando foi tomado pelos otomanos. Nele se destacam o Código de Justiniano e o **Cisma do Oriente** (1054), que separou as igrejas católica e ortodoxa. Entre os francos, Carlos Magno foi coroado imperador em **800**, e o Tratado de Verdun (843) dividiu seu império.\n\nO **feudalismo** organizou a Europa ocidental entre os séculos IX e XIII: poder político fragmentado, relações de **suserania e vassalagem** (homenagem e fidelidade em troca de feudo) e **servidão** camponesa (o servo trabalhava na terra do senhor, pagando obrigações como corveia e talha). A economia era agrária e local. A **Igreja Medieval** acumulou poder espiritual e temporal, influenciou a cultura e promoveu as **Cruzadas** (séculos XI–XIII) e a Inquisição, enquanto a **Escolástica** (Tomás de Aquino) buscou conciliar fé e razão.\n\nO **mundo islâmico** nasceu no século VII com Maomé e a **Hégira** (622), expandindo-se rapidamente pelo Oriente Médio, Norte da África e Península Ibérica. Os califados preservaram e ampliaram o saber grego em matemática (álgebra), medicina, astronomia e filosofia, em contato com a Europa medieval.",
    keyPoints: [
      "Democracia ateniense: direta, mas excluía mulheres, escravizados e estrangeiros.",
      "Roma: República (509–27 a.C.) e Império (27 a.C.–476); cristianismo oficializado em 380.",
      "Império Bizantino sobreviveu até 1453; Cisma do Oriente em 1054.",
      "Feudalismo: suserania e vassalagem, servidão, poder fragmentado e economia agrária.",
      "Islã: Hégira (622), rápida expansão e avanço científico dos califados."
    ],
    tags: ["Antiguidade", "Idade Média", "Grécia", "Roma", "Feudalismo"]
  });

  data.summaries.push({
    id: "hist-mundo-moderno",
    subjectId: "historia",
    title: "Formação do Mundo Moderno: Renascimento, Reformas e Navegações",
    body: "O **Renascimento** (séculos XIV–XVI) retomou a cultura greco-romana e valorizou o **humanismo**, o antropocentrismo e a racionalidade. Florença foi seu centro, com o mecenato dos Médici, e as artes floresceram com Leonardo da Vinci, Michelangelo e Rafael; a **imprensa** de Gutenberg (c. 1450) multiplicou a circulação de ideias.\n\nA **Reforma Protestante** rompeu a unidade religiosa da Europa: em 1517, **Lutero** divulgou suas 95 teses, defendendo a justificação pela fé; **Calvino** desenvolveu a doutrina da predestinação em Genebra; na Inglaterra, **Henrique VIII** criou o anglicanismo (Ato de Supremacia, 1534). A **Contrarreforma** católica respondeu com o **Concílio de Trento** (1545–1563), a Companhia de Jesus e a Inquisição.\n\nAs **Grandes Navegações** ampliaram o mundo conhecido: Portugal foi pioneiro (Ceuta em 1415, Bartolomeu Dias em 1488, Vasco da Gama em 1498, Cabral em 1500), a Espanha chegou à América com Colombo (1492), e o **Tratado de Tordesilhas** (1494) dividiu as terras 'descobertas' e as que viessem a ser descobertas. Obtiveram-se especiarias, metais e novas rotas, ao custo de violência contra povos nativos e da escravidão africana.\n\nOs **Estados Modernos** se centralizaram nas monarquias nacionais, com o **absolutismo** legitimado por teóricos como Bossuet e Maquiavel ('O Príncipe', 1513). A política econômica foi o **mercantilismo**: metalismo, busca de balança comercial favorável, monopólios e o **pacto colonial**, que obrigava a colônia a comerciar apenas com a metrópole.\n\nNa **colonização da América**, Espanha e Portugal exploraram metais preciosos (como a prata de Potosí), implantaram a **plantation** (latifúndio, monocultura, trabalho escravo) e impuseram sistemas de castas e trabalho forçado (encomienda, mita). No Brasil, após o pau-brasil e as capitanias hereditárias (1534), o Governo-Geral (1549) e a economia açucareira consolidaram a colônia. Resistências indígenas e africanas e o debate de Las Casas sobre os 'justos títulos' mostraram a contestação à conquista.",
    keyPoints: [
      "Renascimento: humanismo, antropocentrismo, mecenato e imprensa de Gutenberg (c. 1450).",
      "Reforma: Lutero (1517), Calvino e anglicanismo (1534); Contrarreforma: Concílio de Trento (1545–1563).",
      "Navegações: Ceuta (1415), Colombo (1492), Tordesilhas (1494), Vasco da Gama (1498), Cabral (1500).",
      "Mercantilismo: metalismo, balança comercial favorável, monopólios e pacto colonial.",
      "Colonização da América: plantation, trabalho forçado, escravidão e resistências."
    ],
    tags: ["Idade Moderna", "Renascimento", "Reforma", "Navegações", "Mercantilismo"]
  });

  data.summaries.push({
    id: "hist-revolucoes",
    subjectId: "historia",
    title: "Iluminismo, Revoluções e Independências na América",
    body: "O **Iluminismo** (séculos XVII–XVIII) valorizou a razão e criticou o Antigo Regime. **Locke** defendeu direitos naturais e o consentimento dos governados; **Montesquieu** propôs a separação dos poderes ('O Espírito das Leis', 1748); **Rousseau** falou de soberania popular e contrato social (1762); **Voltaire** atacou a intolerância religiosa. Na economia, **Adam Smith** defendeu o livre mercado ('A Riqueza das Nações', 1776).\n\nA **Independência dos Estados Unidos** (1775–1783) resultou das tensões entre as Treze Colônias e a Inglaterra, que criou novos impostos (Lei do Selo, 1765; Lei do Chá, 1773). Após a Declaração de Independência (4 de julho de 1776), a guerra terminou com o reconhecimento inglês (1783); a Constituição de 1787 criou uma federação presidencialista, mas manteve a escravidão no Sul.\n\nA **Revolução Industrial** iniciou-se na Inglaterra na segunda metade do século XVIII, com cercamentos, acumulação de capital, carvão, ferro, máquina a vapor e a indústria têxtil. Na **segunda fase** (fins do século XIX), surgiram eletricidade, petróleo, aço, química e a linha de montagem. As consequências incluíram urbanização acelerada, formação do proletariado, jornadas exaustivas e conflitos sociais que alimentaram o sindicalismo, o cartismo e os socialismos de Owen, Proudhon e Marx e Engels ('Manifesto Comunista', 1848).\n\nA **Revolução Francesa** (1789–1799) derrubou o Antigo Regime, com a queda da Bastilha (14 de julho de 1789) e a Declaração dos Direitos do Homem e do Cidadão (1789). Passou por fases: Monarquia Constitucional, Convenção (República e Terror jacobino de Robespierre, 1793–1794) e Diretório. **Napoleão Bonaparte** tomou o poder em 1799, criou o Código Civil (1804) e espalhou os ideais revolucionários pela Europa, mas foi derrotado em Waterloo (1815); o Congresso de Viena (1814–1815) tentou restaurar o Antigo Regime.\n\nNa América, os ideais iluministas e o exemplo francês inspiraram as independências: o **Haiti** (1804) foi a única revolução de escravizados vitoriosa; na América espanhola, **Bolívar** e **San Martín** lideraram a emancipação; no Brasil (1822), a independência preservou a monarquia e a escravidão. Novas ondas revolucionárias surgiriam em 1830 e 1848 ('Primavera dos Povos').",
    keyPoints: [
      "Iluminismo: Locke, Montesquieu (1748), Rousseau (1762), Voltaire e Adam Smith (1776).",
      "EUA: Declaração de Independência em 4 de julho de 1776 e Constituição de 1787.",
      "Revolução Industrial: Inglaterra, século XVIII; 2ª fase com eletricidade, petróleo e aço.",
      "Revolução Francesa (1789–1799): Bastilha, Declaração de 1789, Terror (1793–1794), Diretório.",
      "Napoleão: Código Civil (1804), Waterloo (1815) e Congresso de Viena (1814–1815).",
      "América: Haiti (1804), Bolívar e San Martín; Brasil (1822) manteve monarquia e escravidão."
    ],
    tags: ["Revoluções", "Iluminismo", "Revolução Francesa", "Revolução Industrial"]
  });

  data.summaries.push({
    id: "hist-brasil-pos-1945",
    subjectId: "historia",
    title: "Brasil de 1945 à Redemocratização",
    body: "**Dutra (1946–1951)** promulgou a Constituição de 1946, cassou o registro do PCB (1947) e alinhou o país aos EUA na Guerra Fria. **Getúlio Vargas (1951–1954)** voltou eleito e adotou o nacional-desenvolvimentismo: criou o BNDE (1952) e a **Petrobras** (1953), após a campanha 'O petróleo é nosso'. Pressionado por escândalos e pelo atentado da Rua Tonelero (1954), suicidou-se em 24 de agosto de 1954.\n\n**JK (1956–1961)** lançou o Plano de Metas ('50 anos em 5'), com investimentos em energia, transporte, indústria e educação, e construiu **Brasília**, inaugurada em 21 de abril de 1960 (projeto de Lúcio Costa e Oscar Niemeyer). O crescimento veio acompanhado de inflação e dívida externa. **Jânio Quadros** renunciou em agosto de 1961; a posse de **Jango** foi garantida pela Campanha da Legalidade, e um parlamentarismo provisório (1961–1963) tentou conter a crise. As **reformas de base** de Jango (agrária, educacional, tributária) mobilizaram a oposição.\n\nO **golpe militar** de 31 de março de 1964 depôs Jango. O regime editou os **Atos Institucionais**: AI-1 (cassações), AI-2 (bipartidarismo ARENA-MDB) e o **AI-5** (1968), que fechou o Congresso, suspendeu o habeas corpus e ampliou a repressão, com tortura e censura. Sob Médici (1969–1974), o 'milagre econômico' combinou crescimento acelerado com concentração de renda, arrocho salarial e aumento da dívida externa.\n\nA **resistência** ao regime veio de estudantes, sindicalistas, da Igreja, da imprensa alternativa, de artistas e de grupos armados, duramente reprimidos. A abertura 'lenta, gradual e segura' começou com Geisel (1974–1979); a **Lei da Anistia** (1979) e o pluripartidarismo vieram no governo Figueiredo (1979–1985). Em 1984, a campanha das **Diretas Já** mobilizou multidões, mas a emenda Dante de Oliveira foi rejeitada. Em 1985, **Tancredo Neves** foi eleito indiretamente e morreu antes da posse, assumindo **José Sarney**. A **Constituição de 1988**, a 'Constituição Cidadã', ampliou direitos sociais e políticos.",
    keyPoints: [
      "Vargas (1951–1954): nacional-desenvolvimentismo, BNDE (1952), Petrobras (1953) e suicídio em 1954.",
      "JK (1956–1961): Plano de Metas e Brasília, inaugurada em 21 de abril de 1960.",
      "Ditadura militar (1964–1985): AI-1, AI-2, AI-5 (1968), milagre econômico e resistência.",
      "Abertura: Lei da Anistia (1979), Diretas Já (1983–1984) e eleição indireta de Tancredo Neves (1985).",
      "Constituição de 1988, a 'Constituição Cidadã', promulgada em 5 de outubro de 1988."
    ],
    tags: ["Brasil República", "Era Vargas", "Ditadura Militar", "Redemocratização"]
  });

  data.summaries.push({
    id: "hist-mundo-pos-guerra-fria",
    subjectId: "historia",
    title: "Pós-Guerra Fria: Descolonização, Globalização e Conflitos",
    body: "Após 1945, o fim dos impérios coloniais na **Ásia e na África** redesenhou o mapa mundial. A Índia tornou-se independente em 1947 (com partição e criação do Paquistão); a Indonésia, em 1949; a Argélia, após guerra de libertação (1954–1962); Angola e Moçambique, em 1975, após a Revolução dos Cravos em Portugal (1974). Na África do Sul, o **apartheid** (1948–1994) terminou com Mandela eleito em 1994. A **Conferência de Bandung** (1955) e o **Movimento dos Não Alinhados** (1961) uniram países do 'Terceiro Mundo', liderados por Nehru, Nasser e Tito.\n\nNa América Latina, a **Revolução Cubana** (1959), liderada por Fidel Castro e Che Guevara, derrubou Batista e aproximou Cuba da URSS, gerando o embargo norte-americano (1962) e a Crise dos Mísseis (1962). Nos EUA, a Doutrina de Segurança Nacional apoiou golpes e ditaduras: no Chile, Allende foi deposto por Pinochet em 1973; no Brasil, na Argentina e em outros países, regimes militares se instalaram. A Nicarágua viveu a revolução sandinista (1979).\n\nO fim da Guerra Fria veio das transformações internas da URSS: Gorbachev (1985) lançou a **perestroika** (reformas econômicas) e a **glasnost** (transparência), mas a crise se aprofundou. Em **9 de novembro de 1989** caiu o Muro de Berlim; em dezembro de 1991, a **URSS foi dissolvida**, deixando os EUA como única superpotência.\n\nA **Nova Ordem Mundial** consolidou a globalização: blocos econômicos (União Europeia, Mercosul, NAFTA), empresas transnacionais, avanços informacionais e financeirização. Ao lado da integração, surgiram desigualdades e a exclusão digital. O período também teve **conflitos étnico-nacionais** e guerras: a fragmentação da Iugoslávia (anos 1990, com o genocídio de Srebrenica), o **genocídio de Ruanda** (1994, cerca de 800 mil mortos) e o terrorismo, com o ataque de **11 de setembro de 2001** e a 'guerra ao terror'.\n\nNeste cenário, ganharam peso as **potências emergentes**, agrupadas no **BRICS** (Brasil, Rússia, Índia, China e África do Sul, criado em 2009 e ampliado depois), e a China se tornou a segunda maior economia do mundo. A ordem multipolar convive com nacionalismos, disputas comerciais e desafios globais como as mudanças climáticas, que exigem coordenação internacional.",
    keyPoints: [
      "Descolonização: Índia (1947), Argélia (1962), Angola e Moçambique (1975); Bandung (1955) e Não Alinhados (1961).",
      "América Latina: Revolução Cubana (1959), Crise dos Mísseis (1962), Chile de Pinochet (1973), sandinistas (1979).",
      "Fim da URSS: perestroika e glasnost, Muro de Berlim (1989) e dissolução em 1991.",
      "Nova Ordem Mundial: globalização, blocos econômicos, genocídio de Ruanda (1994) e 11 de Setembro (2001).",
      "Potências emergentes: BRICS (2009) e China como segunda maior economia do mundo."
    ],
    tags: ["Guerra Fria", "Descolonização", "Globalização", "Conflitos"]
  });

  // ============================================================
  // DECKS
  // ============================================================
  data.decks.push({
    id: "deck-port-semantica-interpretacao",
    subjectId: "portugues",
    title: "Variação, Semântica, Coesão e Interpretação",
    cards: [
      { front: "O que é variação linguística?", back: "É a propriedade de toda língua viva de mudar e de apresentar formas diferentes conforme região, grupo social, época e situação. Nenhuma variedade é linguisticamente superior a outra." },
      { front: "Qual a diferença entre norma-padrão e as demais variedades?", back: "A norma-padrão é a variedade de prestígio ensinada na escola e usada em textos formais; as outras variedades são legítimas em seus contextos. O critério de avaliação é a adequação ao contexto." },
      { front: "Cite as quatro dimensões da variação linguística.", back: "Regional (dialetos de lugares diferentes), social (gírias e jargões de grupos), histórica (mudança ao longo do tempo) e estilística (grau de formalidade conforme a situação)." },
      { front: "O que é preconceito linguístico?", back: "É julgar uma variedade como errada ou inferior por causa do grupo social que a usa, e não por critérios linguísticos." },
      { front: "Quais são os seis elementos da comunicação de Jakobson?", back: "Emissor, receptor, mensagem, código, canal e referente. A função predominante no texto está ligada ao elemento em destaque." },
      { front: "Função referencial: o que é e quando aparece?", back: "Informar sobre o mundo com objetividade e 3ª pessoa, centrada no referente. Aparece em notícias, manuais e textos científicos." },
      { front: "Diferencie função emotiva e função conativa.", back: "Emotiva: centra-se no emissor, expressa sentimentos com 1ª pessoa e exclamações ('Que saudade!'). Conativa: busca influenciar o receptor, com imperativo, vocativo e 2ª pessoa (anúncios, campanhas)." },
      { front: "Diferencie função fática e função metalinguística.", back: "Fática: testa ou mantém o canal aberto, sem conteúdo novo ('Alô?', 'Entendeu?'). Metalinguística: a linguagem fala de si mesma (dicionários, definições, gramática)." },
      { front: "Onde predomina a função poética da linguagem?", back: "Em textos que valorizam a forma da mensagem: ritmo, sonoridade, figuras de linguagem. Aparece em poemas, slogans e provérbios criativos." },
      { front: "Diferencie denotação, conotação e polissemia.", back: "Denotação é o sentido literal ('pedra dura'); conotação é o sentido figurado ('coração de pedra'); polissemia é uma palavra com vários sentidos conforme o contexto ('manga', 'pé', 'banco')." },
      { front: "Quais gêneros jornalísticos informam, aprofundam e opinam?", back: "Notícia (informa, com o lide: o quê, quem, quando, onde, como, por quê); reportagem (aprofundamento); editorial (opinião institucional do veículo) e artigo de opinião (assinado)." },
      { front: "Que marcas caracterizam anúncios, textos literários e gêneros digitais?", back: "Anúncios: persuasão com imagem e palavra (conativa e poética). Literários: ficcionalidade e conotação. Digitais: multimodalidade, brevidade e circulação em rede (memes, posts, vídeos curtos)." },
      { front: "O que é coesão referencial e sequencial?", back: "Referencial: retomada de termos por pronomes, sinônimos, elipse e expressões resumitivas (anáfora e catáfora). Sequencial: ligação de ideias por conectivos (oposição, causa, conclusão etc.)." },
      { front: "Inferência e extrapolação: qual a diferença?", back: "Inferência é concluir com base em pistas do texto somadas ao conhecimento prévio; extrapolação é acrescentar ideias que o texto não sustenta." }
    ]
  });

  data.decks.push({
    id: "deck-redacao-estrutura-competencias",
    subjectId: "redacao",
    title: "Estrutura da Dissertação e Competências do ENEM",
    cards: [
      { front: "Qual é a estrutura clássica do texto dissertativo-argumentativo?", back: "Introdução com tese, dois parágrafos de desenvolvimento com repertório e argumentos, e conclusão com retomada e proposta de intervenção. Em geral, 4 ou 5 parágrafos." },
      { front: "O que é projeto de texto?", back: "É o planejamento que define tese, argumentos, repertório, ordem dos parágrafos e conclusão, garantindo que cada parte cumpra uma função." },
      { front: "O que deve conter uma introdução?", back: "Contextualização pertinente (histórico, filosófico, literário, dado ou atualidade), apresentação do tema e tese clara, sem fórmulas vazias nem 1ª pessoa." },
      { front: "O que é tese e como deve ser?", back: "É o posicionamento defendido no texto. Deve responder ao tema com clareza, aparecer na introdução e ser retomada e comprovada nos desenvolvimentos." },
      { front: "O que é tópico frasal?", back: "É a ideia-núcleo que abre o parágrafo de desenvolvimento e será provada com repertório e explicação articulada à tese." },
      { front: "Como fazer o repertório 'trabalhar' no parágrafo?", back: "Apresente o dado ou citação e, em seguida, explique com connectivos e verbos adequados por que ele comprova a tese ('isso ocorre porque...', 'tal fato evidencia...')." },
      { front: "O que deve conter a conclusão?", back: "Retomada da tese e fechamento do raciocínio, sem argumento novo. Se o tema é um problema social, inclui proposta de intervenção ligada ao que foi discutido." },
      { front: "Como são pontuadas as competências do ENEM?", back: "São cinco competências, cada uma valendo até 200 pontos, com seis faixas (0, 40, 80, 120, 160 e 200), totalizando 1.000 pontos." },
      { front: "O que avalia a Competência 1?", back: "O domínio da norma-padrão: ortografia, acentuação, pontuação, concordância, regência, crase, paralelismo e adequação vocabular." },
      { front: "O que avalia a Competência 2?", back: "A compreensão do tema (sem fuga nem tangenciamento) e o uso de repertório sociocultural pertinente, legitimado e produtivo em relação ao recorte proposto." },
      { front: "O que avalia a Competência 3?", back: "Selecionar, relacionar, organizar e interpretar informações em defesa de um ponto de vista, com projeto de texto, autoria e argumentação consistente." },
      { front: "O que avalia a Competência 4?", back: "Coesão e coerência: uso de conectivos, retomadas por pronomes/sinônimos, pontuação e progressão lógica das ideias entre parágrafos e frases." },
      { front: "O que avalia a Competência 5?", back: "A proposta de intervenção com agente, ação, meio/modo, finalidade e detalhamento, além do respeito aos direitos humanos e à diversidade." },
      { front: "Que situações podem zerar a redação do ENEM?", back: "Fuga ao tema, até 7 linhas, texto em branco, cópia dos textos motivadores, desrespeito aos direitos humanos, texto ilegível ou que não seja dissertativo-argumentativo." }
    ]
  });

  data.decks.push({
    id: "deck-redacao-argumentacao-proposta",
    subjectId: "redacao",
    title: "Argumentação, Repertório, Coesão e Proposta",
    cards: [
      { front: "Quais são os principais tipos de argumento?", back: "Autoridade (especialista, instituição, obra), exemplo (caso concreto), dados/estatísticas, comparação, causa e consequência e raciocínio lógico (dedução, analogia)." },
      { front: "Como funciona o argumento de autoridade?", back: "Baseia-se em uma fonte reconhecida (filósofo, cientista, instituição, lei, obra) para sustentar a afirmação. A fonte precisa ser confiável e pertinente ao tema." },
      { front: "Como usar dados e causa/consequência?", back: "Dados exigem fonte confiável (IBGE, OMS, ONU) e explicação; causa/consequência mostra a origem e o efeito de um problema, aprofundando a análise." },
      { front: "Quais são os três movimentos de um argumento completo?", back: "Afirmação (ideia que defende a tese), repertório (prova: citação, dado, obra, fato) e explicação (articulação que mostra por que a prova sustenta a afirmação)." },
      { front: "O repertório deve ser legitimado, pertinente e produtivo. Explique.", back: "Legitimado: tem procedência reconhecida, não inventada. Pertinente: liga-se ao recorte do tema. Produtivo: é usado para defender ou aprofundar a tese." },
      { front: "Como usar filosofia e história como repertório?", back: "Filosofia: Rousseau e o contrato social, Hobbes, Foucault e as instituições. História: escravidão, Era Vargas, ditadura militar, Constituição de 1988 — sempre explicando a relação com o tema." },
      { front: "Como usar literatura, ciência e vivência na argumentação?", back: "Literatura: 'Vidas Secas', 'O Cortiço', 'Quarto de Despejo'. Ciência e dados: pesquisas e órgãos oficiais. Vivência: tratada de forma coletiva e impessoal, nunca como 'eu acho'." },
      { front: "O que é repertório 'enfeite' e por que é um erro?", back: "É a citação ou o dado apresentado sem relação lógica com a tese ('Já disse Platão que...'). Não comprova nada e ainda expõe falta de projeto de texto." },
      { front: "Como garantir a coesão referencial na redação?", back: "Retomar termos com pronomes, sinônimos, elipses e expressões resumitivas ('tal cenário', 'essa situação'), evitando repetições desnecessárias e ambiguidades." },
      { front: "Cite conectivos para oposição, causa, consequência e conclusão.", back: "Oposição: entretanto, contudo, porém. Causa: porque, pois, uma vez que. Consequência: portanto, logo, de modo que. Conclusão: em síntese, em suma." },
      { front: "O que é progressão textual?", back: "É o avanço da argumentação: a introdução apresenta a tese, cada desenvolvimento acrescenta um argumento novo e a conclusão fecha o raciocínio, sem repetição circular." },
      { front: "Quais são os cinco elementos da proposta de intervenção?", back: "Agente (quem), ação (o que), meio/modo (como), finalidade (para quê) e detalhamento (explicação de um desses elementos)." },
      { front: "Qual a diferença entre proposta simples e detalhada?", back: "Simples: agente, ação, meio e finalidade, sem explicação. Detalhada: desenvolve pelo menos um desses elementos, explicando como ou por que a medida funciona." },
      { front: "Que cuidados a proposta deve ter em relação aos direitos humanos?", back: "Não propor violência, discriminação, censura ou punição a grupos; respeitar a diversidade. Proposta que fere direitos humanos pode zerar a Competência 5." }
    ]
  });

  data.decks.push({
    id: "deck-hist-antiguidade-medieval-moderna",
    subjectId: "historia",
    title: "Antiguidade, Idade Média e Formação do Mundo Moderno",
    cards: [
      { front: "O que era a pólis grega e quem participava da democracia ateniense?", back: "Pólis era a cidade-Estado independente (Atenas, Esparta). A democracia ateniense do século V a.C. era direta, mas restrita a homens adultos livres e cidadãos: excluía mulheres, escravizados e estrangeiros (metecos)." },
      { front: "Quais foram os principais filósofos gregos e o que foi o helenismo?", back: "Sócrates, Platão e Aristóteles. O helenismo foi a difusão da cultura grega pelo Oriente após as conquistas de Alexandre, no século IV a.C." },
      { front: "Como funcionava a República romana?", back: "O Senado e os magistrados governavam; os plebeus conquistaram direitos com os tribunos da plebe. A expansão militar e as disputas sociais levaram às guerras civis e ao fim da República (27 a.C.)." },
      { front: "Como o cristianismo se tornou religião oficial de Roma?", back: "Após perseguições, foi tolerado pelo Édito de Milão (313), de Constantino, e oficializado por Teodósio em 380." },
      { front: "Quais são as contribuições do direito romano e do Império Bizantino?", back: "O direito romano (Lei das XII Tábuas, Corpus Juris Civilis de Justiniano) influencia os sistemas atuais. O Império Bizantino, herdeiro do Oriente, durou até 1453 e viveu o Cisma do Oriente (1054)." },
      { front: "O que ocorreu com o Império Romano do Ocidente e com os francos?", back: "O Ocidente caiu em 476, após migrações germânicas e crise interna. Entre os francos, Carlos Magno foi coroado imperador em 800, e o Tratado de Verdun (843) dividiu o império." },
      { front: "O que era a relação de suserania e vassalagem?", back: "Relação de fidelidade e homenagem: o suserano concedia um feudo (terra) e o vassalo devia auxílio militar e conselho. O poder político era fragmentado entre senhores." },
      { front: "O que caracterizou a servidão e a economia feudal?", back: "O servo estava preso à terra e devia obrigações ao senhor (corveia, talha); a economia era agrária, local e de subsistência, com pouco comércio." },
      { front: "Qual foi o papel da Igreja na Idade Média?", back: "Acumulou poder espiritual e temporal, influenciou a cultura, promoveu as Cruzadas (séculos XI–XIII) e a Inquisição, e desenvolveu a Escolástica (Tomás de Aquino), que buscava conciliar fé e razão." },
      { front: "Como surgiu e se expandiu o mundo islâmico?", back: "Com Maomé, no século VII, e a Hégira (622). Os califados se expandiram pelo Oriente Médio, Norte da África e Península Ibérica, preservando e ampliando o saber grego (álgebra, medicina, astronomia, filosofia)." },
      { front: "O que foi o Renascimento?", back: "Movimento cultural dos séculos XIV–XVI que retomou a cultura greco-romana e valorizou o humanismo, o antropocentrismo e a razão. Florença foi seu centro, com mecenato dos Médici; a imprensa de Gutenberg (c. 1450) difundiu ideias." },
      { front: "Relacione Reforma e Contrarreforma.", back: "Lutero (95 teses, 1517) defendeu a justificação pela fé; Calvino, a predestinação; Henrique VIII criou o anglicanismo (1534). A Contrarreforma respondeu com o Concílio de Trento (1545–1563), a Companhia de Jesus e a Inquisição." },
      { front: "Quais marcos das Grandes Navegações e o que foi Tordesilhas?", back: "Ceuta (1415), Bartolomeu Dias (1488), Colombo (1492), Vasco da Gama (1498) e Cabral (1500). O Tratado de Tordesilhas (1494) dividiu as terras entre Portugal e Espanha." },
      { front: "Defina mercantilismo, pacto colonial e plantation.", back: "Mercantilismo: política de metalismo, balança comercial favorável e monopólios. Pacto colonial: comércio exclusivo colônia-metrópole. Plantation: latifúndio monocultor com trabalho escravo, típico da América." }
    ]
  });

  data.decks.push({
    id: "deck-hist-revolucoes",
    subjectId: "historia",
    title: "Iluminismo, Revoluções e Independências",
    cards: [
      { front: "Qual é a ideia central do Iluminismo?", back: "A razão como guia do conhecimento e da sociedade, com crítica ao Antigo Regime (absolutismo, privilégios, intolerância religiosa) e defesa de direitos naturais." },
      { front: "Relacione Locke, Montesquieu e Rousseau e suas ideias.", back: "Locke: direitos naturais e consentimento dos governados. Montesquieu: separação dos poderes ('O Espírito das Leis', 1748). Rousseau: soberania popular e contrato social (1762)." },
      { front: "Qual a contribuição de Adam Smith para o liberalismo econômico?", back: "Defendeu o livre mercado e a mínima intervenção do Estado ('A Riqueza das Nações', 1776), contra o mercantilismo e as restrições monopolistas." },
      { front: "Quais foram as causas da Independência dos Estados Unidos?", back: "As medidas inglesas sobre as Treze Colônias (Lei do Selo, 1765; Lei do Chá, 1773), as ideias iluministas e os interesses das colônias, levando à guerra (1775–1783)." },
      { front: "Datas e características da independência dos EUA:", back: "Declaração de Independência em 4 de julho de 1776; reconhecimento inglês em 1783; Constituição de 1787 (federação presidencialista), mantendo a escravidão no Sul." },
      { front: "Quais condições favoreceram a Revolução Industrial na Inglaterra?", back: "Acumulação de capital, cercamentos (mão de obra disponível), carvão e ferro, estabilidade política, mercado consumidor e desenvolvimento do comércio colonial." },
      { front: "Diferencie a 1ª e a 2ª fase da Revolução Industrial.", back: "1ª (2ª metade do séc. XVIII): carvão, ferro, máquina a vapor, indústria têxtil. 2ª (fins do séc. XIX): eletricidade, petróleo, aço, química e linha de montagem." },
      { front: "Quais foram as consequências sociais da Revolução Industrial?", back: "Urbanização acelerada, formação do proletariado urbano, jornadas exaustivas, exploração do trabalho infantil e concentração de riqueza, gerando conflitos sociais." },
      { front: "O que foram o cartismo e o Manifesto Comunista?", back: "Cartismo: movimento operário inglês pela Carta do Povo (voto secreto, sufrágio masculino, melhores condições). Manifesto Comunista (1848): Marx e Engels propõem a crítica ao capitalismo e a luta de classes." },
      { front: "Quais foram as causas da Revolução Francesa?", back: "Crise do Antigo Regime: endividamento do Estado, privilégios do clero e da nobreza, crise agrícola e de subsistência, além das ideias iluministas e do exemplo norte-americano." },
      { front: "Quais são as fases da Revolução Francesa?", back: "Assembleia Nacional e queda da Bastilha (14 de julho de 1789), Monarquia Constitucional (1791), Convenção (1792–1794, República e Terror), Diretório (1795–1799) e ascensão de Napoleão." },
      { front: "Como Napoleão marcou a Europa e qual seu fim?", back: "Golpe em 1799, Código Civil (1804) e expansão dos ideais revolucionários; derrotado em Waterloo (1815). O Congresso de Viena (1814–1815) tentou restaurar o Antigo Regime e o equilíbrio europeu." },
      { front: "Relacione as revoluções às independências na América.", back: "Iluminismo e exemplos francês e norte-americano inspiraram as independências. Haiti (1804) foi a única revolução de escravizados vitoriosa; Bolívar e San Martín lideraram a América espanhola; no Brasil (1822), manteve-se monarquia e escravidão." }
    ]
  });

  data.decks.push({
    id: "deck-hist-brasil-mundo-pos-1945",
    subjectId: "historia",
    title: "Brasil e Mundo de 1945 à Nova Ordem Mundial",
    cards: [
      { front: "Quais marcas do governo Dutra (1946–1951)?", back: "Constituição de 1946, cassação do registro do PCB (1947), alinhamento aos EUA na Guerra Fria e o Plano SALTE." },
      { front: "O que caracterizou o segundo governo Vargas (1951–1954)?", back: "Nacional-desenvolvimentismo: BNDE (1952), Petrobras (1953), campanha 'O petróleo é nosso'. Pressionado pelo atentado da Rua Tonelero (1954), Vargas suicidou-se em 24 de agosto de 1954." },
      { front: "Quais foram as principais realizações de JK (1956–1961)?", back: "Plano de Metas ('50 anos em 5'), com investimentos em energia, transporte, indústria e educação, e a construção de Brasília (Lúcio Costa e Oscar Niemeyer), inaugurada em 21 de abril de 1960." },
      { front: "O que ocorreu entre a renúncia de Jânio Quadros e a posse de Jango?", back: "Jânio renunciou em agosto de 1961. A Campanha da Legalidade garantiu a posse de Jango, e um parlamentarismo provisório (1961–1963) tentou conter a crise; em 1963, um plebiscito restaurou o presidencialismo." },
      { front: "O que foram as reformas de base e o golpe de 1964?", back: "Reformas propostas por Jango (agrária, educacional, tributária) que mobilizaram a oposição. Em 31 de março de 1964, um golpe militar depôs Jango e instalou a ditadura." },
      { front: "O que foram o AI-2 e o AI-5?", back: "O AI-2 (1965) acabou com os partidos e criou ARENA e MDB. O AI-5 (13 de dezembro de 1968) fechou o Congresso, suspendeu o habeas corpus e ampliou a repressão, com tortura e censura." },
      { front: "O que foi o 'milagre econômico' (1969–1973)?", back: "Crescimento rápido do PIB, no governo Médici, mas com concentração de renda, arrocho salarial, inflação e aumento da dívida externa." },
      { front: "Quem resistiu à ditadura militar?", back: "Estudantes (UNE), sindicalistas, setores da Igreja, imprensa alternativa, artistas e grupos armados, todos duramente reprimidos." },
      { front: "Como se deu a abertura política e o fim do regime militar?", back: "Geisel iniciou a abertura 'lenta, gradual e segura'; a Lei da Anistia (1979) e o pluripartidarismo vieram com Figueiredo (1979–1985). Em 1983–1984, as Diretas Já foram rejeitadas (emenda Dante de Oliveira); em 1985, Tancredo Neves foi eleito indiretamente e morreu antes da posse, assumindo José Sarney." },
      { front: "Qual a importância da Constituição de 1988?", back: "Conhecida como 'Constituição Cidadã', foi promulgada em 5 de outubro de 1988 e ampliou direitos sociais, políticos e trabalhistas após o regime militar." },
      { front: "O que foi a Conferência de Bandung (1955) e o Movimento dos Não Alinhados (1961)?", back: "Reuniram países da Ásia e da África recém-independentes que buscavam uma via própria na Guerra Fria, sem alinhamento automático a EUA ou URSS. Líderes: Nehru, Nasser e Tito." },
      { front: "O que foi a Revolução Cubana e seus desdobramentos?", back: "Em 1959, Fidel Castro e Che Guevara derrubaram Batista; Cuba aproximou-se da URSS, gerando o embargo dos EUA, a Baía dos Porcos (1961) e a Crise dos Mísseis (1962)." },
      { front: "Como terminou a URSS e Guerra Fria?", back: "Gorbachev lançou perestroika e glasnost (1985); o Muro de Berlim caiu em 9 de novembro de 1989 e a URSS foi dissolvida em dezembro de 1991." },
      { front: "Cite marcas da Nova Ordem Mundial.", back: "Globalização, blocos econômicos (UE, Mercosul, NAFTA), empresas transnacionais e avanços informacionais; conflitos étnico-nacionais (Iugoslávia, Ruanda em 1994), 11 de Setembro de 2001 e ascensão do BRICS." }
    ]
  });

  // ============================================================
  // QUIZZES
  // ============================================================
  data.quizzes.push({
    id: "quiz-port-semantica-interpretacao",
    subjectId: "portugues",
    title: "Variação, Semântica, Coesão e Interpretação",
    questions: [
      {
        prompt: "Leia o slogan de uma campanha: 'Aqui você fala como quiser — e o português continua sendo português.' A ideia central do enunciado é:",
        options: [
          "O português correto é apenas o da norma-padrão.",
          "Toda variedade da língua é legítima, e não existe uma única forma certa de falar.",
          "A língua falada deve ser evitada em qualquer situação.",
          "Quem fala diferente não é compreendido."
        ],
        answer: 1,
        explanation: "O slogan relativiza a ideia de erro único e reconhece a legitimidade das variedades. As alternativas A, C e D defendem preconceito linguístico, contrariando o texto."
      },
      {
        prompt: "Um texto de divulgação científica afirma: 'Pesquisadores do Instituto Butantan anunciaram nesta terça-feira o início dos testes de um novo soro contra a picada de jararaca. O estudo terá 120 voluntários.' Predomina nesse trecho a função:",
        options: ["Emotiva", "Conativa", "Poética", "Referencial"],
        answer: 3,
        explanation: "O trecho informa fatos com objetividade e 3ª pessoa, centrado no referente: função referencial. Emotiva e conativa destacariam emissor e receptor, e a poética exigiria trabalho expressivo com a forma."
      },
      {
        prompt: "Em uma embalagem de shampoo lê-se: 'Descubra o poder da natureza nos seus cabelos. Hidratação profunda em 3 minutos!' Nesse texto, as funções predominantes são:",
        options: [
          "Conativa e poética",
          "Metalinguística e fática",
          "Referencial e emotiva",
          "Fática e metalinguística"
        ],
        answer: 0,
        explanation: "O imperativo 'Descubra' busca convencer o consumidor (conativa), e a construção expressiva sugere a função poética. Fática e metalinguística não aparecem, pois não há teste de canal nem explicação da própria linguagem."
      },
      {
        prompt: "Em uma aula de inglês, o professor diz: 'Você notou que a palavra work pode ser verbo (trabalhar) e substantivo (trabalho)? Isso se chama polissemia.' Nessa explicação, predomina a função:",
        options: ["Fática", "Conativa", "Metalinguística", "Referencial"],
        answer: 2,
        explanation: "A linguagem está explicando uma palavra, ou seja, falando do próprio código: função metalinguística. Fática testaria o canal, conativa tentaria influenciar o interlocutor e referencial se limitaria a informar fatos."
      },
      {
        prompt: "Assinale a frase em que a palavra 'coração' foi empregada em sentido conotativo:",
        options: [
          "Aquele jogador não tem coração: cometeu faltas violentas sem se importar.",
          "O exame de imagem mostrou que o coração do paciente estava saudável.",
          "O coração é um órgão muscular que bombeia o sangue.",
          "A cirurgia cardíaca corrigiu um problema no coração da menina."
        ],
        answer: 0,
        explanation: "Em A, 'coração' significa compaixão e sensibilidade, sentido figurado (conotação). Nas demais, o termo é usado literalmente, como órgão do corpo (denotação)."
      },
      {
        prompt: "Leia o trecho: 'João foi ao mercado. Lá, ele comprou frutas. Elas estavam baratas.' Os termos 'ele' e 'Elas' retomam, respectivamente:",
        options: [
          "'mercado' e 'frutas'",
          "'João' e 'mercado'",
          "'João' e 'frutas'",
          "'frutas' e 'João'"
        ],
        answer: 2,
        explanation: "'Ele' retoma 'João', e 'Elas' retoma 'frutas'; ambos são casos de coesão referencial anafórica. O termo que retoma 'mercado' é o advérbio 'Lá'."
      },
      {
        prompt: "Complete: 'O projeto foi aprovado; ______, a verba ainda não foi liberada.' O conectivo que mantém a coerência de oposição é:",
        options: ["portanto", "além disso", "por isso", "entretanto"],
        answer: 3,
        explanation: "Há contraste entre a aprovação e a falta de verba, relação marcada por 'entretanto'. 'Portanto' e 'por isso' indicam consequência, e 'além disso' indicaria adição."
      },
      {
        prompt: "Em um texto sobre redes sociais, um estudante escreveu: 'A internet aproxima as pessoas; logo, ninguém se sente sozinho.' O problema desse raciocínio é que ele:",
        options: [
          "usa linguagem informal.",
          "generaliza de forma indevida, extrapolando a relação de causa e efeito.",
          "apresenta apenas dados estatísticos.",
          "não usa conectivo entre as orações."
        ],
        answer: 1,
        explanation: "A conclusão 'ninguém se sente sozinho' é absoluta e não decorre necessariamente da premissa: é uma generalização indevida. Há conectivo adequado à relação pretendida ('logo'), e não há dados nem informalidade."
      },
      {
        prompt: "Um jornal publica, sem assinatura, texto que expressa a posição institucional do veículo sobre uma reforma tributária. Esse gênero é:",
        options: ["notícia", "reportagem", "editorial", "anúncio publicitário"],
        answer: 2,
        explanation: "O editorial expressa a opinião institucional do jornal, sem assinatura. A notícia é informativa e objetiva, a reportagem aprofunda um tema e o anúncio busca persuadir o consumidor."
      },
      {
        prompt: "Em uma tirinha, um personagem pergunta no cartório: 'Quanto custa mudar de vida?'; o atendente responde: 'Tem que protocolar o pedido.' O efeito humorístico vem de:",
        options: [
          "tomar a expressão figurada 'mudar de vida' em sentido literal, como um serviço burocrático.",
          "usar a norma-padrão de forma inadequada.",
          "informar dados objetivos sobre cartórios.",
          "reproduzir a fala do narrador em 3ª pessoa."
        ],
        answer: 0,
        explanation: "O humor explora a polissemia da expressão: o personagem fala em sentido figurado, e o atendente a interpreta literalmente. Não há erro gramatical, dado estatístico ou interferência de narrador."
      }
    ]
  });

  data.quizzes.push({
    id: "quiz-redacao-estrutura-competencias",
    subjectId: "redacao",
    title: "Estrutura da Dissertação e Competências do ENEM",
    questions: [
      {
        prompt: "Um estudante inicia a introdução assim: 'Na sociedade contemporânea, o uso excessivo de celulares por crianças tem gerado debates. Este texto discutirá o tema.' O maior problema dessa introdução é que ela:",
        options: [
          "usa repertório histórico inadequado.",
          "apresenta a proposta de intervenção antes da tese.",
          "não apresenta tese clara, apenas anuncia o tema.",
          "foge da norma-padrão."
        ],
        answer: 2,
        explanation: "A frase 'Este texto discutirá' anuncia o assunto, mas não revela o posicionamento do autor, ou seja, falta a tese. Não há repertório, proposta ou desvio gramatical no trecho que justifiquem as outras alternativas."
      },
      {
        prompt: "Sobre o projeto de texto, assinale a alternativa correta:",
        options: [
          "É o planejamento que define tese, argumentos, repertório, ordem das ideias e proposta, garantindo unidade ao texto.",
          "É o rascunho final, escrito diretamente na folha oficial.",
          "É a lista de conectivos que serão usados.",
          "É a conclusão, que deve surpreender o leitor."
        ],
        answer: 0,
        explanation: "Projeto de texto é o planejamento da articulação entre tese, argumentos e conclusão. Não se confunde com rascunho, lista de conectivos ou apenas a conclusão."
      },
      {
        prompt: "Em um parágrafo de desenvolvimento, o tópico frasal serve para:",
        options: [
          "finalizar a proposta de intervenção.",
          "citar o repertório obrigatoriamente.",
          "transcrever um texto motivador.",
          "anunciar a ideia-núcleo do parágrafo, que será desenvolvida e ligada à tese."
        ],
        answer: 3,
        explanation: "O tópico frasal apresenta a ideia central do parágrafo. O repertório aparece depois, a serviço desse tópico, e a proposta fica na conclusão."
      },
      {
        prompt: "Sobre a conclusão do texto dissertativo-argumentativo, é correto afirmar:",
        options: [
          "Deve trazer um argumento novo para convencer o leitor.",
          "Retoma a tese e, quando o tema pede, apresenta proposta de intervenção ligada ao que foi discutido.",
          "Pode ser substituída por uma pergunta retórica sem resposta.",
          "Deve sempre começar com 'Portanto, conclui-se que'."
        ],
        answer: 1,
        explanation: "A conclusão fecha o raciocínio retomando a tese e, se o problema foi discutido, propõe intervenção coerente. Inserir argumento novo rompe a estrutura, e não há fórmula obrigatória de abertura."
      },
      {
        prompt: "Na redação do ENEM, as cinco competências são avaliadas, cada uma, em:",
        options: [
          "nível de 0 a 100 pontos, totalizando 500.",
          "nível único, sem pontuação parcial.",
          "duas faixas: 0 ou 200 pontos.",
          "seis faixas (0, 40, 80, 120, 160 e 200), totalizando 1.000 pontos."
        ],
        answer: 3,
        explanation: "Cada competência vale até 200 pontos, distribuídos em seis níveis, somando 1.000. As demais alternativas não correspondem às faixas de correção."
      },
      {
        prompt: "Qual competência avalia especificamente a ortografia, a pontuação, a concordância e a regência?",
        options: ["Competência 2", "Competência 1", "Competência 5", "Competência 3"],
        answer: 1,
        explanation: "A Competência 1 trata do domínio da norma-padrão. A 2 envolve tema e repertório, a 3 o projeto de texto e a argumentação, e a 5 a proposta de intervenção."
      },
      {
        prompt: "Um texto tem boa gramática, mas aborda o recorte do tema de forma ampla demais, sem aprofundar o que foi pedido. Nesse caso, ocorre:",
        options: [
          "tangenciamento, que compromete especialmente a Competência 2.",
          "fuga total ao tema, com nota zero automático.",
          "desvio exclusivo de coesão, avaliado na Competência 4.",
          "falha na proposta de intervenção, avaliada na Competência 5."
        ],
        answer: 0,
        explanation: "Abordar o tema de forma superficial ou ampla demais é tangenciar, o que reduz a nota na Competência 2. A fuga total é situação diferente e gera nota zero."
      },
      {
        prompt: "A Competência 4 verifica:",
        options: [
          "o respeito aos direitos humanos na proposta.",
          "a originalidade da tese e o uso de autores.",
          "a coesão e a coerência, como o uso de conectivos e retomadas ao longo do texto.",
          "apenas o número de linhas e a caligrafia."
        ],
        answer: 2,
        explanation: "A Competência 4 avalia os mecanismos linguísticos que constroem a argumentação (coesão e coerência). Direitos humanos são avaliados na 5, e tema/repertório na 2."
      },
      {
        prompt: "Uma proposta de intervenção diz apenas: 'O governo deve investir mais na educação'. Ela é considerada inadequada porque:",
        options: [
          "é vaga e carece de detalhamento que explique como, por quem e com qual finalidade a medida será feita.",
          "menciona um agente, o que é proibido pela cartilha.",
          "respeita os direitos humanos, e por isso perde pontos.",
          "apresenta excesso de detalhes, o que penaliza a Competência 5."
        ],
        answer: 0,
        explanation: "Propostas genéricas, sem detalhamento, perdem pontos. Mencionar agente é exigido, respeitar direitos humanos não gera penalidade e o excesso de detalhes não é punido."
      },
      {
        prompt: "Assinale a situação que leva a redação do ENEM à nota zero:",
        options: [
          "Uso de citação de um filósofo.",
          "Tese contrária à maioria da turma.",
          "Proposta de intervenção com apenas um elemento.",
          "Texto que desrespeita os direitos humanos."
        ],
        answer: 3,
        explanation: "Desrespeitar os direitos humanos é uma das situações que zeram a redação, assim como fuga ao tema, cópia dos textos motivadores e texto com até 7 linhas. Citar filósofo ou ter proposta incompleta não zera o texto."
      }
    ]
  });

  data.quizzes.push({
    id: "quiz-redacao-argumentacao-proposta",
    subjectId: "redacao",
    title: "Argumentação, Repertório, Coesão e Proposta",
    questions: [
      {
        prompt: "Um estudante escreve: 'Segundo o IBGE, milhões de brasileiros ainda vivem sem coleta adequada de esgoto.' Que tipo de argumento ele utilizou?",
        options: ["Dados estatísticos", "Autoridade filosófica", "Exemplo fictício", "Analogia"],
        answer: 0,
        explanation: "O estudante usa um dado de instituição oficial para sustentar a afirmação: argumento com dados. Não há filósofo, caso inventado nem comparação entre situações."
      },
      {
        prompt: "Em um texto sobre acesso à cultura, um estudante cita o livro 'Vidas Secas', de Graciliano Ramos, para discutir a exclusão de personagens pobres. Para que a citação seja produtiva, ele deve:",
        options: [
          "apenas informar a data de publicação do livro.",
          "substituir a obra por uma frase de efeito.",
          "explicar como a situação retratada na obra se relaciona com o tema e sustenta sua tese.",
          "contar um resumo completo do enredo."
        ],
        answer: 2,
        explanation: "Repertório produtivo é aquele que trabalha a favor da tese: precisa ser apresentado e explicado. Data e resumo completo não cumprem essa função, e trocar por frase de efeito empobrece o argumento."
      },
      {
        prompt: "Assinale o repertório que é pertinente e legitimado para uma redação sobre mobilidade urbana no Brasil:",
        options: [
          "Uma estatística inventada pelo próprio autor sobre trânsito.",
          "Dados de uma pesquisa do Instituto de Pesquisa Econômica Aplicada (Ipea) sobre tempo de deslocamento.",
          "A opinião de um influenciador digital sobre seu carro novo.",
          "A vivência pessoal do autor no ônibus escolar."
        ],
        answer: 1,
        explanation: "Dados de uma instituição de pesquisa reconhecida são legitimados e diretamente ligados ao tema. Estatística inventada não é legítima, a opinião do influenciador é pouco pertinente e a vivência pessoal não é repertório legitimado."
      },
      {
        prompt: "Qual das frases abaixo evidencia um 'repertório enfeite', usado sem articulação com a tese?",
        options: [
          "Como lembra Rousseau, a liberdade exige participação política; nesse sentido, a baixa representatividade agrava a crise democrática.",
          "O filósofo Aristóteles definia o ser humano como animal político, ideia que ajuda a explicar a importância do voto consciente.",
          "Segundo dados do IBGE, o analfabetismo funcional atinge milhões de adultos, o que compromete o exercício pleno da cidadania.",
          "Já disse Platão que vivemos em um mundo de ideias; portanto, o problema do lixo precisa ser resolvido."
        ],
        answer: 3,
        explanation: "Em D, a citação de Platão não tem relação lógica com o problema do lixo, funcionando apenas como enfeite. Em A, B e C, o repertório é explicado e conectado ao argumento."
      },
      {
        prompt: "Sobre o uso de vivências na redação dissertativa-argumentativa, a orientação correta é:",
        options: [
          "Contar um episódio pessoal para provar que uma experiência individual vale como lei geral.",
          "Preferir experiências coletivas e impessoais, que ilustrem um problema social sem se apoiar em 'eu acho'.",
          "Substituir o repertório por histórias da vida familiar.",
          "Iniciar todos os parágrafos com 'Na minha opinião'."
        ],
        answer: 1,
        explanation: "A redação exige impessoalidade e argumentos de alcance social; vivências podem ilustrar, se tratadas de forma coletiva. Experiência pessoal tomada como prova e marcas de 1ª pessoa enfraquecem a argumentação."
      },
      {
        prompt: "Leia: 'A violência nas escolas é um problema grave. Além disso, muitos alunos têm medo de frequentar as aulas. Em segundo lugar, os professores estão sobrecarregados.' A principal falha de progressão do trecho é:",
        options: [
          "usar conectivos de adição de modo mecânico, apenas enumerando frases, sem aprofundar a primeira ideia nem explicar a relação entre elas.",
          "excesso de repertório de autoridade.",
          "fuga ao tema proposto.",
          "falta de tese no primeiro período."
        ],
        answer: 0,
        explanation: "O primeiro período já apresenta a tese; o problema é que os conectivos apenas acumulam informações soltas, sem aprofundar o argumento. Não há excesso de repertório nem fuga ao tema."
      },
      {
        prompt: "Em um texto sobre desinformação, o conectivo mais adequado para iniciar o parágrafo que apresenta um contraponto ao argumento anterior é:",
        options: ["Além disso", "Logo", "Por exemplo", "Contudo"],
        answer: 3,
        explanation: "Para introduzir um contraponto, usa-se conectivo adversativo, como 'Contudo'. 'Além disso' somaria ideias, 'Logo' concluiria e 'Por exemplo' exemplificaria."
      },
      {
        prompt: "Uma proposta contém: 'O Ministério da Educação deve criar campanhas de leitura (agente e ação), por meio de parcerias com bibliotecas e escritores locais (meio), a fim de formar leitores críticos (finalidade), aproveitando as aulas de língua portuguesa (detalhamento).' Qual elemento está ausente?",
        options: ["Agente", "Finalidade", "Nenhum: todos os cinco elementos estão presentes.", "Meio/modo"],
        answer: 2,
        explanation: "O trecho traz agente (MEC), ação (criar campanhas), meio (parcerias), finalidade (formar leitores) e detalhamento (uso das aulas de português). A alternativa C erra ao apontar ausência inexistente."
      },
      {
        prompt: "Assinale a proposta de intervenção que viola os direitos humanos e, por isso, é inaceitável:",
        options: [
          "Ampliar a rede de atendimento psicológico nas escolas públicas, com equipes multiprofissionais.",
          "Criar programas de mediação de conflitos com participação de estudantes e famílias.",
          "Promover formação continuada de professores sobre saúde mental.",
          "Punir coletivamente os estudantes de escolas com maiores índices de violência, transferindo-os de bairro."
        ],
        answer: 3,
        explanation: "Punir coletivamente alunos por sua origem ou localização fere a dignidade e a igualdade, princípios dos direitos humanos. As demais propostas são preventivas, viáveis e respeitam a diversidade."
      },
      {
        prompt: "Sobre a proposta de intervenção detalhada, é correto dizer que:",
        options: [
          "explica, com mais desenvolvimento, pelo menos um dos elementos (agente, ação, meio, finalidade), tornando a medida mais específica.",
          "dispensa agente e finalidade.",
          "só existe quando há mais de um ministério envolvido.",
          "é sinônimo de proposta válida para qualquer país do mundo."
        ],
        answer: 0,
        explanation: "Detalhar é desenvolver pelo menos um dos elementos, explicando como ou por que a ação funciona. A proposta continua exigindo os demais elementos, não depende do número de ministérios e deve servir ao tema discutido."
      }
    ]
  });

  data.quizzes.push({
    id: "quiz-hist-antiguidade-medieval-moderna",
    subjectId: "historia",
    title: "Antiguidade, Idade Média e Mundo Moderno",
    questions: [
      {
        prompt: "A democracia ateniense do século V a.C. é lembrada como uma inovação política. Uma característica que a diferencia das democracias atuais é que:",
        options: [
          "não admitia assembleias de cidadãos.",
          "não permitia a participação de homens livres.",
          "era controlada por um imperador hereditário.",
          "excluía da cidadania mulheres, escravizados e estrangeiros."
        ],
        answer: 3,
        explanation: "A democracia ateniense era direta, mas restrita aos homens livres e cidadãos, filhos de pais atenienses. Mulheres, escravizados e metecos não participavam. As demais alternativas descrevem sistemas contrários ao funcionamento ateniense."
      },
      {
        prompt: "A Lei das XII Tábuas e a elaboração do Corpus Juris Civilis sob Justiniano são contribuições de qual povo?",
        options: ["Grego", "Romano", "Persa", "Egípcio"],
        answer: 1,
        explanation: "São contribuições do direito romano, que influenciou os sistemas jurídicos posteriores. O Corpus Juris Civilis foi organizado no Império Bizantino, herdeiro de Roma."
      },
      {
        prompt: "Sobre o cristianismo no Império Romano, é correto afirmar:",
        options: [
          "Passou de religião perseguida a tolerada pelo Édito de Milão (313) e oficializada por Teodósio (380).",
          "Foi oficializado por Júlio César no século I a.C.",
          "Nunca enfrentou perseguições no período imperial.",
          "Desapareceu após a queda de Roma, em 476."
        ],
        answer: 0,
        explanation: "O cristianismo passou por perseguições, tolerância (313) e oficialização (380). Júlio César é anterior ao cristianismo, e a religião sobreviveu e se expandiu após 476."
      },
      {
        prompt: "No feudalismo, a relação entre suserano e vassalo se baseava em:",
        options: [
          "compra de terras com moedas e contratos bancários.",
          "escravidão por dívidas no interior das cidades.",
          "fidelidade e obrigações militares em troca de um feudo.",
          "eleição do senhor feudal pelos camponeses livres."
        ],
        answer: 2,
        explanation: "A vassalagem envolvia homenagem e fidelidade, com serviços militares em troca de um feudo (terra). As demais alternativas descrevem relações típicas de outros contextos, como o capitalismo comercial."
      },
      {
        prompt: "A Igreja Medieval exerceu papel central na Europa. Entre suas ações, destaca-se:",
        options: [
          "A proibição de atividades religiosas nos mosteiros.",
          "A defesa da separação total entre poder espiritual e poder temporal.",
          "A convocação das Cruzadas e a formulação da Escolástica, que buscava conciliar fé e razão.",
          "A criação de universidades leigas financiadas por banqueiros italianos."
        ],
        answer: 2,
        explanation: "A Igreja convocou as Cruzadas e desenvolveu a Escolástica, com destaque para Tomás de Aquino. Nesse período, também acumulou poder político, ao contrário do que afirma a alternativa B."
      },
      {
        prompt: "O Império Bizantino (Império Romano do Oriente) chegou ao fim em:",
        options: [
          "476, com a queda de Roma Ocidental.",
          "800, com a coroação de Carlos Magno.",
          "1099, com a tomada de Jerusalém.",
          "1453, com a conquista de Constantinopla pelos otomanos."
        ],
        answer: 3,
        explanation: "Roma Ocidental caiu em 476, mas o Império do Oriente se manteve por quase mil anos, até 1453. A coroação de Carlos Magno (800) e a tomada de Jerusalém (1099) pertencem a outros processos."
      },
      {
        prompt: "A Reforma Protestante iniciada em 1517 por Martinho Lutero:",
        options: [
          "defendia a venda de indulgências como caminho de salvação.",
          "criticou práticas da Igreja, como a venda de indulgências, e defendeu a justificação pela fé.",
          "foi adotada imediatamente por toda a Europa sem oposição.",
          "originou o anglicanismo, criado pelo próprio Lutero na Inglaterra."
        ],
        answer: 1,
        explanation: "Lutero questionou a venda de indulgências e defendeu a salvação pela fé. A difusão foi conflituosa, e o anglicanismo resultou da ação do rei Henrique VIII, não de Lutero."
      },
      {
        prompt: "O Tratado de Tordesilhas (1494) é importante porque:",
        options: [
          "dividiu as terras recém-descobertas e as que viessem a ser descobertas entre Portugal e Espanha.",
          "criou a Companhia das Índias Ocidentais.",
          "encerrou a Guerra dos Cem Anos.",
          "formalizou a independência das colônias americanas."
        ],
        answer: 0,
        explanation: "O tratado traçou um meridiano e repartiu as terras do Atlântico entre Portugal e Espanha, com apoio papal. Não se relaciona com companhias de comércio, com a Guerra dos Cem Anos ou com as independências."
      },
      {
        prompt: "Analise o texto: 'O soberano só presta contas a Deus e sua autoridade não admite limites humanos.' Essa justificativa corresponde ao pensamento de qual teórico e a que regime?",
        options: ["Rousseau — democracia", "Bossuet — absolutismo", "Montesquieu — república", "Gutenberg — feudalismo"],
        answer: 1,
        explanation: "A defesa do direito divino dos reis é de Jacques Bossuet, típica do absolutismo. Rousseau e Montesquieu defenderam limites ao poder, e Gutenberg é associado à imprensa."
      },
      {
        prompt: "Sobre a colonização da América no início da Era Moderna, é correto afirmar:",
        options: [
          "Os europeus respeitaram as formas de organização política dos povos originários.",
          "A mão de obra escrava africana foi dispensada nas plantations.",
          "Não houve resistência indígena nem africana à colonização.",
          "A exploração aplicou modelos como o pacto colonial, a plantation e o trabalho forçado, com forte resistência dos povos submetidos."
        ],
        answer: 3,
        explanation: "A colonização combinou exploração econômica, trabalho forçado e escravidão, com resistências constantes. As demais alternativas negam fatos históricos consolidados."
      }
    ]
  });

  data.quizzes.push({
    id: "quiz-hist-revolucoes",
    subjectId: "historia",
    title: "Iluminismo, Revoluções e Independências",
    questions: [
      {
        prompt: "A frase 'O homem nasce livre, e por toda parte encontra-se a ferros', de Rousseau, critica a sociedade de seu tempo e fundamenta:",
        options: [
          "o absolutismo de direito divino.",
          "a soberania popular e a ideia de contrato social.",
          "o mercantilismo e o exclusivo colonial.",
          "o determinismo geográfico da Revolução Industrial."
        ],
        answer: 1,
        explanation: "Rousseau defendia que a autoridade legítima nasce de um pacto entre cidadãos livres. A frase critica a dominação, não a legitima, e não trata de economia colonial ou determinismo."
      },
      {
        prompt: "A Declaração de Independência dos Estados Unidos foi adotada em:",
        options: ["4 de julho de 1776.", "14 de julho de 1789.", "15 de novembro de 1889.", "7 de setembro de 1822."],
        answer: 0,
        explanation: "A declaração foi aprovada pelo Congresso Continental em 1776. 14 de julho de 1789 é a queda da Bastilha, e as outras datas relacionam-se à Proclamação da República e à Independência do Brasil."
      },
      {
        prompt: "A Revolução Industrial teve início na Inglaterra porque, entre outros fatores, o país:",
        options: [
          "mantinha o feudalismo como base econômica principal.",
          "não possuía navegação comercial nem colônias.",
          "reunia capital acumulado, mão de obra disponível após os cercamentos, carvão e ferro e mercado consumidor.",
          "era governado por uma república socialista."
        ],
        answer: 2,
        explanation: "Cercamentos, capital comercial, estabilidade política, carvão e ferro e mercado consumidor e externo favoreceram a Inglaterra. As demais alternativas contrariam as condições históricas do período."
      },
      {
        prompt: "Durante a Revolução Industrial, o movimento operário inglês que reivindicava voto secreto, sufrágio universal masculino e melhores condições de trabalho ficou conhecido como:",
        options: ["Abolicionismo", "Jacobinismo", "Nacionalismo", "Cartismo"],
        answer: 3,
        explanation: "O cartismo surgiu da Carta do Povo, com reivindicações políticas e trabalhistas. Jacobinismo é da Revolução Francesa, abolicionismo refere-se ao fim da escravidão e nacionalismo é uma ideologia de outro tipo."
      },
      {
        prompt: "A queda da Bastilha, em 14 de julho de 1789, é considerada marco do início da Revolução Francesa porque:",
        options: [
          "simbolizou a contestação popular ao poder absoluto e à prisão de opositores pelo rei.",
          "significou a execução de Luís XVI.",
          "pôs fim ao Terror jacobino.",
          "instaurou o Diretório na França."
        ],
        answer: 0,
        explanation: "A Bastilha era fortaleza e prisão política; sua tomada simbolizou o avanço revolucionário. Luís XVI só foi executado em 1793, e o Terror e o Diretório vieram depois."
      },
      {
        prompt: "A fase do Terror (1793–1794), conduzida por Robespierre e os jacobinos:",
        options: [
          "fortaleceu a monarquia absoluta de Luís XVI.",
          "teve o apoio entusiástico de toda a nobreza.",
          "encerrou a Revolução e restaurou o Antigo Regime.",
          "suspendeu garantias e executou milhares de opositores em nome da revolução."
        ],
        answer: 3,
        explanation: "O Comitê de Salvação Pública e o Tribunal Revolucionário empregaram repressão maciça contra nobres, girondinos e depois jacobinos. O Terror terminou com a queda de Robespierre, em 1794."
      },
      {
        prompt: "O Código Civil Napoleônico (1804) teve como uma de suas características:",
        options: [
          "a restauração dos privilégios feudais e da servidão.",
          "a abolição da propriedade privada.",
          "a consolidação de princípios como a igualdade perante a lei e a garantia da propriedade.",
          "a criação do absolutismo de direito divino na França."
        ],
        answer: 2,
        explanation: "O Código manteve conquistas burguesas, como igualdade jurídica e propriedade, e serviu de modelo para outros países. Não restaurou o feudalismo, não aboliu a propriedade e não criou o absolutismo."
      },
      {
        prompt: "A independência do Haiti (1804) é um caso singular na história das revoluções atlânticas porque:",
        options: [
          "manteve a escravidão e a monarquia absolutista.",
          "resultou de uma revolução de pessoas escravizadas que criou um Estado independente e aboliu a escravidão.",
          "foi liderada pelo próprio Napoleão Bonaparte.",
          "ocorreu sem relação com os ideais da Revolução Francesa."
        ],
        answer: 1,
        explanation: "Liderada por Toussaint Louverture e depois Dessalines, a revolução haitiana venceu as forças francesas e proclamou a independência em 1804, abolindo a escravidão. Foi influenciada pela França, mas realizada por ex-escravizados."
      },
      {
        prompt: "O Congresso de Viena (1814–1815), após a derrota de Napoleão, teve como objetivo:",
        options: [
          "expandir os princípios revolucionários para toda a Europa.",
          "criar a Comunidade Europeia do Carvão e do Aço.",
          "dividir a África entre as potências europeias.",
          "restabelecer o equilíbrio de poder e restaurar monarquias, na lógica da Santa Aliança."
        ],
        answer: 3,
        explanation: "O Congresso buscou conter a onda revolucionária, restaurando dinastias e redimensionando fronteiras. Não incentivou revoluções, não criou instituições do século XX nem se dedicou à partilha da África."
      },
      {
        prompt: "A independência do Brasil (1822) é diferente da independência da América espanhola porque:",
        options: [
          "foi conquistada por meio de uma guerra popular contra a escravidão.",
          "manteve a forma monárquica de governo e a escravidão, em vez de criar repúblicas.",
          "rompeu imediatamente com os interesses da elite agrária.",
          "ocorreu antes da Revolução Francesa."
        ],
        answer: 1,
        explanation: "O Brasil tornou-se Império, governado por D. Pedro I, preservando a escravidão e as estruturas econômicas. Na América espanhola, predominaram repúblicas, e a independência brasileira ocorreu depois de 1789."
      }
    ]
  });

  data.quizzes.push({
    id: "quiz-hist-brasil-mundo-pos-1945",
    subjectId: "historia",
    title: "Brasil e Mundo de 1945 à Nova Ordem Mundial",
    questions: [
      {
        prompt: "A criação da Petrobras em 1953 insere-se em qual contexto?",
        options: [
          "Política de privatização do governo Collor.",
          "Plano de Metas de JK.",
          "Campanha nacionalista 'O petróleo é nosso' e segundo governo Vargas.",
          "Programa de desestatização iniciado em 1964."
        ],
        answer: 2,
        explanation: "A Petrobras foi criada no governo Vargas (1951–1954), após mobilização nacionalista pelo monopólio estatal do petróleo. JK veio depois e não criou a empresa."
      },
      {
        prompt: "Sobre o governo JK (1956–1961), é correto afirmar:",
        options: [
          "Fechou o Congresso e implantou o bipartidarismo.",
          "Foi marcado pela redução da dívida externa e da inflação.",
          "Transferiu a capital para o Rio de Janeiro.",
          "Lançou o Plano de Metas e construiu Brasília, inaugurada em 1960, com crescimento econômico acompanhado de inflação e endividamento."
        ],
        answer: 3,
        explanation: "O Plano de Metas e Brasília (Lúcio Costa e Oscar Niemeyer) são marcas do governo JK, mas o '50 anos em 5' gerou inflação e dívida. O bipartidarismo e o fechamento do Congresso vieram com o regime militar."
      },
      {
        prompt: "O AI-5, editado em dezembro de 1968:",
        options: [
          "ampliou o pluripartidarismo e convocou eleições diretas.",
          "fechou o Congresso, suspendeu o habeas corpus para crimes políticos e ampliou a repressão.",
          "teve vigência de apenas um mês.",
          "foi revogado por Médici em 1970."
        ],
        answer: 1,
        explanation: "O AI-5 institucionalizou o endurecimento do regime, com cassações, censura e suspensão de garantias. Foi revogado em 1978, no processo de abertura política iniciado pelo governo Geisel."
      },
      {
        prompt: "O chamado 'milagre econômico' brasileiro (1969–1973) pode ser descrito como:",
        options: [
          "crescimento rápido do PIB com concentração de renda, arrocho salarial e aumento da dívida externa.",
          "distribuição igualitária de renda e queda da dívida.",
          "período de estagnação sem investimentos estatais.",
          "resultado exclusivo da anistia de 1979."
        ],
        answer: 0,
        explanation: "O período teve altas taxas de crescimento, mas com concentração de renda e endividamento, a partir de incentivos estatais. Não corresponde à anistia (1979) nem à estagnação."
      },
      {
        prompt: "A campanha das Diretas Já (1983–1984) reivindicava:",
        options: [
          "a continuidade do regime militar.",
          "a restauração do AI-5.",
          "a volta do bipartidarismo.",
          "eleições diretas para a presidência da República."
        ],
        answer: 3,
        explanation: "As Diretas Já mobilizaram milhões pelo voto direto, mas a emenda Dante de Oliveira foi rejeitada em 1984. Tancredo Neves acabou eleito indiretamente em 1985."
      },
      {
        prompt: "A Constituição de 1988, conhecida como 'Constituição Cidadã':",
        options: [
          "restabeleceu o texto autoritário de 1967.",
          "manteve o bipartidarismo e o voto censitário.",
          "ampliou direitos sociais, políticos e trabalhistas, após o fim do regime militar.",
          "foi outorgada pelo AI-5."
        ],
        answer: 2,
        explanation: "Promulgada em 5 de outubro de 1988, a Constituição consolidou direitos individuais, sociais e coletivos. O AI-5 é de 1968 e o bipartidarismo acabou em 1979."
      },
      {
        prompt: "A Conferência de Bandung (1955) e o Movimento dos Países Não Alinhados (1961) expressavam a posição de quais países na Guerra Fria?",
        options: [
          "Países africanos e asiáticos recém-independentes que buscavam não se alinhar automaticamente a EUA ou URSS.",
          "Países europeus membros da OTAN.",
          "Países do Pacto de Varsóvia.",
          "Colônias portuguesas na África, leais à metrópole."
        ],
        answer: 0,
        explanation: "Bandung reuniu países asiáticos e africanos, e os Não Alinhados (Nehru, Nasser e Tito) defenderam uma via própria. Não pertenciam aos blocos liderados pelas superpotências."
      },
      {
        prompt: "A Revolução Cubana (1959) desencadeou tensões que incluíram:",
        options: [
          "A adesão de Cuba à OTAN.",
          "O embargo dos EUA, a tentativa de invasão da Baía dos Porcos (1961) e a Crise dos Mísseis (1962).",
          "A independência de Cuba em relação à Espanha.",
          "A queda de Fidel Castro em 1959."
        ],
        answer: 1,
        explanation: "Após a revolução, Cuba aproximou-se da URSS, e os EUA articularam o embargo e a invasão da Baía dos Porcos; em 1962, a instalação de mísseis soviéticos gerou a Crise. Cuba já era independente da Espanha desde 1902."
      },
      {
        prompt: "Assinale a alternativa que associa corretamente eventos do fim da Guerra Fria:",
        options: [
          "Perestroika — guerra contra o Iraque; Glasnost — prisão de Mandela.",
          "Queda do Muro de Berlim (1989) — criação do Pacto de Varsóvia.",
          "Gorbachev — restauração do stalinismo.",
          "Perestroika e glasnost — reformas na URSS; queda do Muro (1989); dissolução da URSS (1991)."
        ],
        answer: 3,
        explanation: "Perestroika e glasnost foram as reformas de Gorbachev; o Muro caiu em novembro de 1989 e a URSS se dissolveu em dezembro de 1991. O Pacto de Varsóvia havia sido criado em 1955, no início da Guerra Fria."
      },
      {
        prompt: "Na Nova Ordem Mundial, o conflito étnico que resultou no genocídio de cerca de 800 mil pessoas em 1994 ocorreu:",
        options: ["na Iugoslávia.", "na Chechênia.", "em Ruanda.", "na Somália."],
        answer: 2,
        explanation: "O genocídio de 1994, que vitimou sobretudo tutsis e hutus moderados, ocorreu em Ruanda. A fragmentação da Iugoslávia teve outros episódios de violência étnica, como Srebrenica (1995)."
      }
    ]
  });

})();
