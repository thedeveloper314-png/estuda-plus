(function () {
  const data = window.STUDY_DATA = window.STUDY_DATA || { subjects: [], summaries: [], decks: [], quizzes: [] };

  // ============================================================
  // RESUMOS — ESPANHOL
  // ============================================================
  data.summaries.push({
    id: "esp-numeros-hora-data",
    subjectId: "espanhol",
    title: "Números, horas e datas em espanhol",
    body: "**Números cardinais.** Em espanhol, de 0 a 30 as formas são muitas vezes uma só palavra: *cero, uno, dos, tres... quince, dieciséis, diecisiete, dieciocho, diecinueve, veinte, veintiuno, veintidós, veintitrés, veintiséis, treinta*. A partir de 31, usa-se *y*: *treinta y uno, cuarenta y cinco*. Diante de substantivo masculino, *uno* vira **un** (*un libro*) e *veintiuno* vira *veintiún* (*veintiún alumnos*). Nas centenas, decore as formas irregulares: *cien* (exato) / *ciento* (com outros números), *quinientos* (500), *setecientos* (700) e *novecientos* (900).\n\n**As horas.** Pergunte *¿Qué hora es?* e responda *Es la una* (só 1h usa singular) ou *Son las dos, las tres...*. Para os minutos: *y cuarto* (15), *y media* (30), *menos cuarto* (45), *menos diez* (50). *En punto* indica hora exata. Para marcar um horário, use *a las*: *La clase empieza a las ocho de la mañana*. *Mediodía* (12h) e *medianoche* (0h) dispensam artigo.\n\n**Dias, meses e datas.** Os dias e meses são escritos com minúscula: *lunes, martes, miércoles, jueves, viernes, sábado, domingo*; *enero, febrero, marzo, abril, mayo, junio, julio, agosto, septiembre, octubre, noviembre, diciembre*. A data segue dia + de + mês + de + ano: *Hoy es lunes, 5 de mayo de 2026*. No primeiro dia, usa-se *el primero de enero* ou *el 1 de enero*.\n\n**Ordinais.** De 1.º a 10.º: *primero, segundo, tercero, cuarto, quinto, sexto, séptimo, octavo, noveno, décimo*. Antes de substantivo masculino singular, *primero* e *tercero* perdem o -o: *el primer día*, *el tercer piso*. Ordinais também concordam em gênero e número: *la primera vez*, *las primeras semanas*.",
    keyPoints: [
      "De 0 a 30 as formas são escritas juntas (veintiuno, veintidós); de 31 em diante usa-se y (treinta y uno).",
      "Centenas irregulares: cien/ciento, quinientos, setecientos e novecientos; uno vira un e veintiuno vira veintiún antes de substantivo masculino.",
      "Horas: Es la una (singular) e Son las dos; y cuarto, y media, menos cuarto; para marcar horário usa-se a las.",
      "Datas: dia + de + mês (minúsculo) + de + ano; no dia 1 usa-se el primero de enero ou el 1 de enero.",
      "Ordinais de 1.º a 10.º: primero, segundo, tercero...; primero e tercero perdem o -o antes de substantivo masculino singular."
    ],
    tags: ["Espanhol", "Números", "Horas e datas", "Básico"]
  });

  data.summaries.push({
    id: "esp-ser-estar-hay",
    subjectId: "espanhol",
    title: "Ser, estar, hay e tener: existir, localizar e descrever",
    body: "**Ser: identidade e características.** Use **ser** para nome, nacionalidade, origem, profissão, características estáveis, horas, datas e eventos: *Soy brasileño* (Sou brasileiro), *Ella es profesora* (Ela é professora), *Somos de Recife*, *Hoy es lunes*, *La fiesta es en mi casa*. Conjugação: *soy, eres, es, somos, sois, son*. Com profissão, o artigo costuma ser omitido: *Él es médico*, e não *Él es un médico*.\n\n**Estar: estado e localização.** Use **estar** para estados temporários, localização de pessoas e coisas já conhecidas, e para a forma progressiva: *Estoy cansado* (Estou cansado), *¿Dónde está la biblioteca?*, *Estamos en el aula*. Conjugação: *estoy, estás, está, estamos, estáis, están*. Compare: *Pedro es alegre* (é uma pessoa alegre, característica) x *Pedro está alegre hoy* (está feliz hoje).\n\n**Hay: existência.** **Hay** é a forma impessoal de *haber* e significa 'existe/existem' ou 'há'. É invariável: *Hay un parque*, *Hay muchos libros*, *¿Hay agua?*. Compare **hay** (indefinido, novidade) com **está/están** (definido, algo já conhecido): *Hay una farmacia en la esquina* x *La farmacia está en la esquina*. A expressão *hay que + infinitivo* indica obrigação impessoal: *Hay que estudiar*.\n\n**Tener: posse, idade e sensações.** **Tener** é irregular: *tengo, tienes, tiene, tenemos, tenéis, tienen*. Usamos para posse (*Tengo un cuaderno*), idade (*Tengo catorce años*) e sensações: *tener hambre, sed, sueño, frío, calor, prisa, razón* — nunca *ser hambre*. Com obrigação pessoal: *tener que + infinitivo* (*Tengo que hacer la tarea*).\n\n**Muito e muito.** *Muy* vem antes de adjetivos e advérbios (*muy alto, muy bien*); *mucho* vem antes de substantivos (*mucho tiempo, mucha hambre*) ou depois de verbos (*Trabajo mucho*).",
    keyPoints: [
      "Ser: identidade, origem, profissão sem artigo, características estáveis, horas e datas (soy, eres, es, somos, sois, son).",
      "Estar: estados temporários e localização de algo definido (estoy, estás, está, estamos, estáis, están).",
      "Hay: existência, invariável, para algo indefinido (Hay un parque / Hay muchos libros); hay que + infinitivo = obrigação impessoal.",
      "Tener: posse, idade (Tengo catorce años), sensações (tener hambre/sueño/frío) e obrigação pessoal (tener que + infinitivo).",
      "Muy vem antes de adjetivo ou advérbio; mucho vem antes de substantivo ou depois de verbo."
    ],
    tags: ["Espanhol", "Gramática", "Verbos", "Básico"]
  });

  data.summaries.push({
    id: "esp-verbos-irregulares-presente",
    subjectId: "espanhol",
    title: "Verbos irregulares no presente do indicativo",
    body: "**Verbos que mudam a raiz (e→ie, o→ue, e→i).** Muitos verbos em -*ar*, -*er* e -*ir* trocam a vogal tônica na raiz nas pessoas do singular e na 3ª do plural; *nosotros* e *vosotros* mantêm a vogal original. **e→ie**: *pensar → pienso, piensas, piensa, pensamos, pensáis, piensan* (como *empezar, cerrar, entender, perder, querer, preferir, sentir*). **o→ue**: *poder → puedo, puedes, puede, podemos, podéis, pueden* (como *dormir, volver, encontrar, contar, recordar, almorzar, costar*). **u→ue**: *jugar → juego, juegas...*. **e→i**: *pedir → pido, pides, pide, pedimos, pedís, piden* (como *seguir, conseguir, repetir, vestirse*).\n\n**Irregulares só na 1ª pessoa.** Alguns verbos mudam apenas em *yo*: *hacer → hago*, *poner → pongo*, *salir → salgo*, *traer → traigo*, *caer → caigo*, *conocer → conozco*, *conducir → conduzco*, *dar → doy*, *ver → veo*, *saber → sé*.\n\n**Totalmente irregulares.** *Ser: soy, eres, es, somos, sois, son. Estar: estoy, estás, está, estamos, estáis, están. Ir: voy, vas, va, vamos, vais, van. Haber: he, has, ha/hay, hemos, habéis, han. Tener: tengo, tienes, tiene, tenemos, tenéis, tienen. Venir: vengo, vienes, viene, venimos, venís, vienen. Decir: digo, dices, dice, decimos, decís, dicen. Oír: oigo, oyes, oye, oímos, oís, oyen.*\n\n**Armadilhas e uso.** Não diga *yo gusto*; o verbo *gustar* concorda com a coisa: *Me gusta el cine*, *Me gustan los videojuegos*. *Costar* também concorda: *¿Cuánto cuesta?* / *¿Cuánto cuestan?*. Na América Latina, é comum o **voseo** em algumas regiões: *vos sos, vos tenés, vos podés*. Para planos futuros, use *ir a + infinitivo* (*Voy a estudiar*), muito frequente na fala, ao lado do futuro simples.",
    keyPoints: [
      "Verbos com mudança de raiz (e→ie, o→ue, e→i) mudam nas pessoas do singular e na 3ª do plural; nosotros e vosotros mantêm a vogal.",
      "Exemplos: pensar → pienso; poder → puedo; jugar → juego; pedir → pido.",
      "Irregulares só em yo: hago, pongo, salgo, traigo, conozco, conduzco, doy, veo, sé.",
      "Totalmente irregulares: ser, estar, ir, haber, tener, venir, decir e oír.",
      "Gustar e costar concordam com a coisa (Me gusta el cine / Me gustan los videojuegos; ¿Cuánto cuesta? / ¿Cuánto cuestan?)."
    ],
    tags: ["Espanhol", "Gramática", "Verbos irregulares", "Presente"]
  });

  data.summaries.push({
    id: "esp-por-para-preposiciones",
    subjectId: "espanhol",
    title: "Por e para: usos, diferenças e expressões com preposições",
    body: "**Para:** finalidade ou objetivo (*Estudio para aprender*; *¿Para qué sirve?*), destinatário (*Este libro es para ti*), destino ou direção (*Salgo para Madrid mañana*), prazo (*La tarea es para el lunes*), opinião (*Para mí, es difícil*). Em geral, *para* olha para a frente: objetivo, destino ou prazo.\n\n**Por:** causa ou motivo (*No fui por la lluvia*; *por eso*; *¿Por qué?*), meio ou caminho (*Hablo por teléfono*; *Caminé por la ciudad*), troca ou preço (*Cambié el libro por un cuaderno*; *Lo compré por veinte euros*), distribuição (*Dos veces por semana*), agente da passiva (*Escrito por Cervantes*) e partes do dia (*por la mañana, por la tarde, por la noche*). Em geral, *por* olha para trás: causa, meio ou passagem.\n\n**Pares que confundem.** *Estudio para viajar* (objetivo) x *Estudio por necesidad* (motivo); *Es para ti* (destinatário) x *Lo hago por ti* (em seu benefício ou por sua causa); *Salí para el aeropuerto* (destino) x *Salí por la puerta* (passagem). Guarde a família de *por qué*: *¿Por qué?* (pergunta), *porque* (resposta), *el porqué* (substantivo) e *por que* (por qual).\n\n**Outras preposições frequentes.** *A* indica direção ou tempo (*Voy a casa*, *a las ocho*) e contrai com *el*: *a + el = al* (*Voy al cine*). *De* indica origem, posse, material ou característica (*Soy de Brasil*, *el libro de Ana*, *una mesa de madera*) e contrai em *de + el = del* (*Vengo del trabajo*). *En* indica lugar fixo (*Estoy en casa*) e meio de transporte (*en autobús*), exceto *a pie* e *a caballo*. Verbos com preposição fixa: *pensar en*, *depender de*, *soñar con*, *casarse con*, *enamorarse de*.",
    keyPoints: [
      "Para: finalidade, destinatário, destino, prazo e opinião (Estudio para viajar; Es para ti; Para mí...).",
      "Por: causa, meio ou caminho, troca ou preço, distribuição, agente da passiva e partes do dia (por la mañana).",
      "Compare: Estudio para viajar (objetivo) x Estudio por necesidad (motivo); Salí para el aeropuerto x Salí por la puerta.",
      "¿Por qué? (pergunta), porque (resposta), el porqué (substantivo) e por que (por qual).",
      "Contrações obrigatórias: a + el = al e de + el = del; en = lugar fixo e transporte (en autobús), exceto a pie."
    ],
    tags: ["Espanhol", "Gramática", "Preposições", "ENEM"]
  });

  data.summaries.push({
    id: "esp-perifrasis-verbales",
    subjectId: "espanhol",
    title: "Perífrases verbais: estar + gerundio, ir a + infinitivo e obrigações",
    body: "**Estar + gerundio: ação em andamento.** O gerúndio se forma com -*ando* (verbos em -*ar*: *hablando*) e -*iendo* (em -*er/-ir*: *comiendo, viviendo*). Há irregulares: *leyendo, yendo, pidiendo, durmiendo, diciendo, viniendo, sintiendo*. Com **estar** (ou *seguir/continuar*), indica ação acontecendo: *Estoy estudiando*, *Sigue lloviendo*. Também se usa *llevar + tempo + gerundio*: *Llevo dos horas esperando*.\n\n**Ir a + infinitivo e acabar de + infinitivo.** *Ir a + infinitivo* expressa futuro próximo e é muito comum na fala: *Voy a hacer la tarea*, *¿Vas a venir?*. *Acabar de + infinitivo* indica ação recém-concluída: *Acabo de llegar* (Cheguei agora). *Estar a punto de + infinitivo* significa 'estar prestes a': *Está a punto de llover*. **Soler + infinitivo** indica hábito: *Suelo desayunar temprano* (irregular o→ue: *suelo, sueles, suele, solemos, soléis, suelen*).\n\n**Obrigações e necessidades.** *Tener que + infinitivo* marca obrigação pessoal e concreta: *Tengo que estudiar para el examen*. *Deber + infinitivo* expressa dever moral ou recomendação: *Debes respetar a los demás*. *Hay que + infinitivo* é obrigação impessoal, sem sujeito definido: *Hay que reciclar*. Para necessidades e conselhos, use *es importante / es necesario + infinitivo* ou *que + subjuntivo*: *Es importante estudiar todos los días*.\n\n**Outras perífrases e armadilhas.** *Poder + infinitivo* (possibilidade ou permissão: *No puedo salir hoy*), *querer + infinitivo* (vontade: *Quiero aprender*), *empezar a* (começar a), *terminar de* (terminar de), *dejar de* (parar de: *Dejó de llover*), *volver a* (fazer de novo: *Volvió a llamar*). Não use *estar + gerundio* para futuro: *Mañana estoy estudiando* é incorreto; diga *Mañana voy a estudiar*. Com pronomes, há duas posições: *Voy a hacerlo* ou *Lo voy a hacer*; *Estoy haciéndolo* ou *Lo estoy haciendo*.",
    keyPoints: [
      "Gerúndio: -ando (verbos em -ar) e -iendo (em -er/-ir); irregulares: leyendo, yendo, pidiendo, durmiendo, diciendo, viniendo, sintiendo.",
      "Estar + gerundio = ação em andamento (Estoy estudiando); llevar + tempo + gerundio = Llevo dos horas esperando.",
      "Ir a + infinitivo = futuro próximo; acabar de + infinitivo = ação recém-concluída; soler + infinitivo = hábito (suelo, sueles...).",
      "Tener que = obrigação pessoal; deber = dever moral; hay que = obrigação impessoal (Hay que reciclar).",
      "Não use estar + gerundio para futuro (Mañana voy a estudiar); pronomes podem vir antes do verbo conjugado ou após o infinitivo/gerúndio."
    ],
    tags: ["Espanhol", "Gramática", "Perífrases", "ENEM"]
  });

  // ============================================================
  // BARALHO — ESPANHOL
  // ============================================================
  data.decks.push({
    id: "deck-esp-gramatica-essencial",
    subjectId: "espanhol",
    title: "Espanhol — Gramática Essencial: do Básico ao ENEM",
    cards: [
      { front: "Como se pergunta e se responde pela hora em espanhol?", back: "¿Qué hora es? — Es la una (só para 1h) ou Son las dos, las tres... Para minutos: y cuarto, y media, menos cuarto, en punto. Para marcar horário: a las ocho." },
      { front: "Como se escrevem 100, 500, 700 e 900 em espanhol?", back: "cien (exato) / ciento (seguido de número), quinientos, setecientos e novecientos. De 31 em diante usa-se y: treinta y uno." },
      { front: "Como se escreve uma data em espanhol?", back: "Dia + de + mês (minúsculo) + de + ano: 'Hoy es lunes, 5 de mayo de 2026'. No dia 1: 'el primero de enero' ou 'el 1 de enero'." },
      { front: "Qual a diferença entre ser e estar?", back: "Ser indica identidade, origem, profissão, características estáveis, horas e datas (Soy brasileño, Ella es alta). Estar indica estado temporário e localização (Estoy cansado, Estamos en el aula)." },
      { front: "Hay x está/están: qual usar?", back: "Hay indica existência de algo indefinido e é invariável (Hay un parque / Hay muchos libros). Está/están localiza algo definido e concorda (La farmacia está en la esquina)." },
      { front: "Quais usos de tener e como conjugá-lo no presente?", back: "tengo, tienes, tiene, tenemos, tenéis, tienen. Usa-se para posse, idade (Tengo catorce años), sensações (tener hambre/sueño/frío) e obrigação (tener que + infinitivo)." },
      { front: "Muy x mucho: qual a diferença?", back: "muy vem antes de adjetivos e advérbios (muy alto, muy bien); mucho vem antes de substantivos (mucho tiempo, mucha hambre) ou depois de verbos (Trabajo mucho)." },
      { front: "Como se conjugam pensar, poder e pedir no presente?", back: "e→ie: pienso, piensas, piensa, pensamos, pensáis, piensan. o→ue: puedo, puedes, puede, podemos, podéis, pueden. e→i: pido, pides, pide, pedimos, pedís, piden. Nosotros e vosotros mantêm a vogal." },
      { front: "Quais verbos são irregulares apenas na 1ª pessoa do singular?", back: "hacer → hago; poner → pongo; salir → salgo; traer → traigo; conocer → conozco; conducir → conduzco; dar → doy; ver → veo; saber → sé." },
      { front: "Conjugue ser, ir, estar e tener no presente do indicativo.", back: "ser: soy, eres, es, somos, sois, son. ir: voy, vas, va, vamos, vais, van. estar: estoy, estás, está, estamos, estáis, están. tener: tengo, tienes, tiene, tenemos, tenéis, tienen." },
      { front: "Para que serve a preposição para, e para que serve por?", back: "Para: finalidade, destinatário, destino, prazo e opinião (Estudio para viajar; Es para ti). Por: causa, meio, troca, agente da passiva e partes do dia (Estudio por necesidad; por la mañana)." },
      { front: "Como se usam ¿Por qué?, porque, el porqué e por que?", back: "¿Por qué? = pergunta (Por que?); porque = resposta (porque); el porqué = substantivo (o porquê); por que = por qual (la razón por que). Ex.: ¿Por qué no viniste? — Porque estaba enfermo." },
      { front: "Quais são as formas irregulares do gerúndio?", back: "leyendo (leer), yendo (ir), pidiendo (pedir), durmiendo (dormir), diciendo (decir), viniendo (venir), sintiendo (sentir). Regulares: -ar → -ando; -er/-ir → -iendo." },
      { front: "Qual a diferença entre ir a + infinitivo e acabar de + infinitivo?", back: "Ir a + infinitivo indica futuro próximo: 'Voy a estudiar' (Vou estudar). Acabar de + infinitivo indica ação recém-concluída: 'Acabo de llegar' (Acabei de chegar)." },
      { front: "Diferencie tener que, deber e hay que.", back: "Tener que + infinitivo = obrigação pessoal concreta (Tengo que estudiar). Deber + infinitivo = dever moral ou recomendação (Debes respetar). Hay que + infinitivo = obrigação impessoal (Hay que reciclar)." },
      { front: "O que significa soler + infinitivo e quais são as formas no presente?", back: "Indica hábito ('costumar'): Suelo desayunar temprano (Costumo tomar café da manhã cedo). Formas: suelo, sueles, suele, solemos, soléis, suelen." }
    ]
  });

  // ============================================================
  // QUIZZES — ESPANHOL
  // ============================================================
  data.quizzes.push({
    id: "quiz-esp-ser-estar-tempo",
    subjectId: "espanhol",
    title: "Espanhol — Ser, Estar, Hay, Números e Tempo",
    questions: [
      {
        prompt: "São 2h45. Qual é a forma correta de dizer as horas em espanhol?",
        options: [
          "Es las dos y tres cuartos.",
          "Son las tres menos cuarto.",
          "Son las dos menos cuarto.",
          "Es la una y cuarenta y cinco."
        ],
        answer: 1,
        explanation: "Para 2h45 usa-se 'Son las tres menos cuarto' (faltam quinze minutos para as três). O verbo fica no plural (son) porque são duas horas; o singular 'es la una' só vale para 1h."
      },
      {
        prompt: "Qual frase diz corretamente que hoje é terça-feira, 3 de junho?",
        options: [
          "Hoy es martes, 3 de junio.",
          "Hoy es martes, 3 de Junio.",
          "Hoy es martes, 3 del junio.",
          "Hoy es terça, 3 de junio."
        ],
        answer: 0,
        explanation: "Em espanhol, dias e meses são escritos com minúscula e a data segue dia + de + mês: 'martes, 3 de junio'. 'Terça' não existe em espanhol (é 'martes') e não se usa 'del' antes do mês."
      },
      {
        prompt: "Complete: '¿Dónde ___ mis llaves? — ___ en la mesa.'",
        options: [
          "hay / Están",
          "están / Hay",
          "están / Están",
          "está / Está"
        ],
        answer: 2,
        explanation: "'Mis llaves' é algo definido e está no plural, então se usa 'están' nas duas lacunas: pergunta-se a localização e responde-se com a localização. 'Hay' seria usado para algo indefinido ('Hay unas llaves en la mesa')."
      },
      {
        prompt: "Complete: 'En la plaza ___ dos supermercados y el centro comercial ___ cerca del metro.'",
        options: [
          "están / es",
          "hay / está",
          "hay / es",
          "son / está"
        ],
        answer: 1,
        explanation: "'Hay' indica existência de algo indefinido ('dos supermercados') e é invariável; 'está' localiza um lugar definido ('el centro comercial'). 'Es' seria usado para características, não para localização."
      },
      {
        prompt: "Complete: 'Tengo ___ hambre y trabajo ___.'",
        options: [
          "mucha / mucho",
          "muy / mucho",
          "mucho / mucho",
          "mucha / muy"
        ],
        answer: 0,
        explanation: "'Hambre' é substantivo feminino (usa-se 'el hambre' por causa do som, mas o adjetivo é 'mucha'), então vai 'mucha hambre'. Em 'trabalho muito', 'mucho' é advérbio e vem depois do verbo; 'muy' fica antes de adjetivos e advérbios."
      },
      {
        prompt: "Qual frase está correta em espanhol para dizer a idade?",
        options: [
          "Yo soy catorce años.",
          "Yo estoy catorce años.",
          "Yo hago catorce años.",
          "Yo tengo catorce años."
        ],
        answer: 3,
        explanation: "A idade em espanhol é expressa com 'tener': 'Tengo catorce años'. 'Ser', 'estar' e 'hacer' não são usados com esse sentido; em português também dizemos 'tenho catorze anos'."
      },
      {
        prompt: "Qual é a escrita correta de 700 e de 21 em espanhol?",
        options: [
          "setecientos / veinte y uno",
          "siete cientos / veintiuno",
          "setecientos / veintiuno",
          "septcientos / veintiuno"
        ],
        answer: 2,
        explanation: "700 é 'setecientos' (forma irregular) e 21 é 'veintiuno', escrito junto. De 31 em diante a forma é separada com 'y' (treinta y uno). Antes de substantivo masculino, 'veintiuno' vira 'veintiún' (veintiún alumnos)."
      },
      {
        prompt: "Complete: 'Mi hermana ___ alta, pero hoy ___ cansada.'",
        options: [
          "está / es",
          "es / es",
          "está / está",
          "es / está"
        ],
        answer: 3,
        explanation: "'Ser' expressa característica estável (alta); 'estar' expressa estado temporário (cansada hoje). Por isso a sequência correta é 'es / está'."
      }
    ]
  });

  data.quizzes.push({
    id: "quiz-esp-verbos-preposicoes",
    subjectId: "espanhol",
    title: "Espanhol — Verbos Irregulares, Por/Para e Perífrases",
    questions: [
      {
        prompt: "Complete: 'Yo ___ que este ejercicio es más fácil de lo que parece.'",
        options: [
          "penso",
          "pienso",
          "pienzo",
          "pensé"
        ],
        answer: 1,
        explanation: "'Pensar' é irregular com mudança de raiz e→ie: pienso, piensas, piensa, pensamos, pensáis, piensan. 'Penso' existe em português, mas não em espanhol, e 'pensé' é pretérito."
      },
      {
        prompt: "Complete: 'Nosotros no ___ salir hoy porque ___ estudiar para el examen.'",
        options: [
          "podemos / tenemos que",
          "puedemos / tenemos que",
          "podemos / hay que",
          "puedemos / hay que"
        ],
        answer: 0,
        explanation: "Em 'nosotros', 'poder' mantém a vogal da raiz: podemos (não 'puedemos'). Para obrigação pessoal com sujeito definido usa-se 'tenemos que'; 'hay que' é impessoal, sem sujeito ('Hay que estudiar')."
      },
      {
        prompt: "Complete: 'Yo ___ la tarea y después ___ de casa temprano.'",
        options: [
          "haco / salo",
          "hago / salo",
          "hago / salgo",
          "hazo / salgo"
        ],
        answer: 2,
        explanation: "'Hacer' e 'salir' são irregulares apenas na 1ª pessoa do singular: hago e salgo. As formas 'haco', 'hazo' e 'salo' não existem em espanhol."
      },
      {
        prompt: "Complete: 'Estudio español ___ viajar a España el año que viene.'",
        options: [
          "por",
          "de",
          "para",
          "con"
        ],
        answer: 2,
        explanation: "'Para' indica finalidade ou objetivo (estudar com o objetivo de viajar). 'Por' indicaria causa ou motivo ('Estudio por necesidad'), e 'de' e 'con' não expressam finalidade."
      },
      {
        prompt: "Complete o diálogo: '¿___ no viniste a clase? — ___ estaba enfermo.'",
        options: [
          "Por qué / Porque",
          "Porque / Por qué",
          "Porqué / Porque",
          "Por que / Porque"
        ],
        answer: 0,
        explanation: "A pergunta usa '¿Por qué?' (separado e com acento, 'por que motivo'); a resposta usa 'porque' (junto, 'pois'). 'Porqué' é substantivo ('el porqué' = o motivo) e 'por que' aparece em estruturas como 'la razón por que'."
      },
      {
        prompt: "Complete: 'Acabo de ___ a casa; ahora voy a ___ un rato.'",
        options: [
          "llegando / estudiar",
          "llegar / estudiando",
          "llegué / estudiar",
          "llegar / estudiar"
        ],
        answer: 3,
        explanation: "As duas perífrases pedem infinitivo: 'acabar de + infinitivo' (ação recém-concluída: Acabo de llegar) e 'ir a + infinitivo' (futuro próximo: voy a estudiar). O gerúndio só acompanha 'estar' na forma progressiva ('Estoy llegando')."
      },
      {
        prompt: "Complete: 'Ahora mismo ___ leyendo un libro sobre la historia de Lima.'",
        options: [
          "soy",
          "tengo",
          "voy",
          "estoy"
        ],
        answer: 3,
        explanation: "A ação em andamento se forma com 'estar + gerundio': 'estoy leyendo'. 'Soy' não se usa com gerúndio, 'tengo' exigiria um particípio ou substantivo e 'voy' precisaria de 'a + infinitivo' ('voy a leer')."
      },
      {
        prompt: "Qual frase indica um hábito e está correta em espanhol?",
        options: [
          "Yo suelgo desayunar antes de la escuela.",
          "Yo suelo desayunar antes de la escuela.",
          "Yo suelo desayunando antes de la escuela.",
          "Yo suelo desayuno antes de la escuela."
        ],
        answer: 1,
        explanation: "'Soler + infinitivo' indica hábito ('costumar'). O verbo é irregular o→ue, mas a 1ª pessoa fica 'suelo' (não 'suelgo'), e o segundo verbo fica no infinitivo: 'suelo desayunar'."
      }
    ]
  });

  // ============================================================
  // RESUMOS — EDUCAÇÃO FINANCEIRA
  // ============================================================
  data.summaries.push({
    id: "fin-custo-oportunidade",
    subjectId: "ed-financeira",
    title: "Custo de oportunidade: toda escolha envolve abrir mão de algo",
    body: "**O que é custo de oportunidade.** Toda escolha tem um custo de oportunidade: aquilo de que você abre mão ao decidir. Se você tem R$ 40 e escolhe ir ao cinema, o custo de oportunidade não são apenas os R$ 40 gastos, mas a *melhor alternativa* que deixou de lado — por exemplo, o livro que poderia ter comprado ou os R$ 40 que poderiam ficar guardados. O conceito vale para dinheiro, tempo, atenção e recursos naturais.\n\n**Exemplos do dia a dia.** Uma tarde livre usada para maratonar séries tem como custo de oportunidade o tempo que poderia ter sido dedicado a estudar, praticar um esporte ou encontrar amigos. Guardar R$ 50 por mês em vez de gastar com delivery tem custo de oportunidade (o prazer do delivery), mas cria um benefício futuro. Até não fazer nada tem custo: dinheiro parado não rende e perde poder de compra com a inflação.\n\n**Por que isso importa.** Decisões financeiras responsáveis comparam alternativas antes de escolher. Antes de comprar, pergunte: *do que estou abrindo mão?*, *essa é a melhor forma de usar esse dinheiro agora?*, *existem custos escondidos* (frete, manutenção, assinatura recorrente, tempo de deslocamento)? Planejar não significa nunca gastar: lazer e descanso também têm valor. O objetivo é escolher com consciência, e não por impulso ou culpa.\n\n**No orçamento e no ENEM.** Em questões de prova, o custo de oportunidade aparece em situações de comparação entre alternativas de produção, consumo ou uso do tempo. A pergunta central é sempre: qual foi a melhor opção abandonada? Em casa, decisões que envolvem dinheiro da família devem ser conversadas com pai, mãe ou responsável — inclusive para definir prioridades e metas coletivas.",
    keyPoints: [
      "Custo de oportunidade é o valor da melhor alternativa de que se abre mão ao tomar uma decisão — não é apenas o dinheiro gasto.",
      "Vale também para o tempo e para recursos: uma tarde de série pode custar horas de estudo ou descanso.",
      "Antes de comprar, compare alternativas e considere custos escondidos (frete, manutenção, assinaturas recorrentes).",
      "Planejar não é nunca gastar: lazer tem valor; a meta é escolher com consciência, sem impulso.",
      "Decisões com dinheiro da família devem ser conversadas com pai, mãe ou responsável."
    ],
    tags: ["Ed. Financeira", "Decisões", "Orçamento", "ENEM"]
  });

  data.summaries.push({
    id: "fin-golpes-seguranca",
    subjectId: "ed-financeira",
    title: "Golpes financeiros e engenharia social: como se proteger",
    body: "**Engenharia social.** Golpes financeiros quase nunca começam com tecnologia avançada, mas com **engenharia social**: o golpista manipula emoções como pressa, medo, ganância ou confiança para conseguir dados, códigos ou dinheiro. Exemplos comuns: o falso parente que diz estar com um número novo e pede um Pix urgente; o falso funcionário do banco que liga pedindo senha ou código de verificação; o falso sorteio ou prêmio; a falsa loja com preços muito abaixo do mercado; e o falso investimento com 'rendimento garantido'.\n\n**Sinais de alerta.** Desconfie de qualquer contato que peça **urgência** ('pague agora ou perde a vaga'), **sigilo** ('não conte a ninguém'), códigos de verificação, senhas ou instalação de aplicativos de acesso remoto. Promessas de ganho garantido ou muito acima do normal são uma armadilha: investimentos têm risco, e ninguém garante lucro. Preços absurdamente baixos, lojas recém-criadas, erros de português e pedidos para pagar só por transferência a estranhos também acendem o alerta.\n\n**Como se proteger.** Não clique em links recebidos por mensagem: acesse o site ou aplicativo oficial digitando o endereço. Ative a verificação em duas etapas e nunca compartilhe códigos. Se um parente pedir dinheiro por um número novo, ligue para o número antigo ou confirme pessoalmente. Guarde comprovantes e confira extratos com frequência. Se perceber o golpe, avise imediatamente um responsável, contate o banco pelos canais oficiais e registre boletim de ocorrência.\n\n**Decisão responsável.** Crianças e adolescentes não devem fazer pagamentos, investimentos ou informar dados bancários sozinhos: essas decisões envolvem pai, mãe ou responsável. Na dúvida, pare e confirme por um canal oficial — o golpe depende da pressa.",
    keyPoints: [
      "Engenharia social é manipular emoções (pressa, medo, confiança, ganância) para obter dados ou dinheiro.",
      "Sinais de alerta: urgência, pedido de sigilo, senhas ou códigos, promessa de rendimento garantido e preços baixos demais.",
      "Não clique em links: acesse o site ou aplicativo oficial digitando o endereço; ative a verificação em duas etapas.",
      "Se um parente pedir dinheiro por número novo, confirme por outro canal antes de qualquer pagamento.",
      "Vítima de golpe: avisar um responsável, contatar o banco por canal oficial e registrar boletim de ocorrência."
    ],
    tags: ["Ed. Financeira", "Segurança digital", "Golpes", "Cidadania"]
  });

  data.summaries.push({
    id: "fin-cet-dividas",
    subjectId: "ed-financeira",
    title: "CET e comparação de crédito: o custo real antes de assinar",
    body: "**Crédito é dinheiro emprestado.** Quando alguém compra parcelado ou usa o limite do cartão, está pedindo dinheiro emprestado e pagará juros por isso. Os juros remuneram o tempo e o risco de quem emprestou. Uma taxa de 5% ao mês não é 'pouca coisa': em juros compostos, a dívida cresce sobre a dívida. Por isso, antes de assinar qualquer contrato, compare o custo total, não só o valor da parcela.\n\n**O que é CET.** O **Custo Efetivo Total (CET)** é a taxa que reúne juros, tarifas, seguros e outros encargos obrigatórios da operação. Ele deve ser informado antes da contratação, em percentual (ao mês e ao ano) e também em valor total. Empréstimos com a mesma taxa podem custar diferente por causa de tarifas e seguros; o CET permite comparar propostas. Pagar '12x de R$ 100' significa R$ 1.200 no total: se o preço à vista era R$ 1.000, o acréscimo foi de R$ 200, ou 20%.\n\n**Dívidas que crescem rápido.** O **rotativo do cartão** e o **cheque especial** costumam cobrar os juros mais altos do mercado. Quem paga apenas o valor mínimo da fatura joga a diferença no rotativo e vê a dívida aumentar a cada mês. Exemplo hipotético: R$ 500 no rotativo a 12% ao mês viram cerca de R$ 627 em dois meses e quase R$ 1.948 em doze meses. Parcelar também não é automaticamente vantajoso: prazo longo e juros embutidos elevam muito o total pago.\n\n**Decidir com responsabilidade.** Leia o contrato com calma, procure o CET, simule quanto será pago no total e avalie se a parcela cabe no orçamento sem comprometer o essencial. Nunca empreste nome, documento ou cartão. Como crédito é uma decisão de longo prazo, conte sempre com pai, mãe ou responsável e desconfie de ofertas de dinheiro fácil.",
    keyPoints: [
      "Crédito é dinheiro emprestado: além do valor da parcela, é preciso comparar o custo total e os juros embutidos.",
      "CET (Custo Efetivo Total) reúne juros, tarifas e seguros obrigatórios, em percentual e em valor; serve para comparar propostas.",
      "Exemplo: 12x de R$ 100 = R$ 1.200; sobre R$ 1.000 à vista, o acréscimo é de R$ 200 (20%).",
      "Rotativo do cartão e cheque especial têm juros altos; pagar só o mínimo faz a dívida crescer sobre a dívida.",
      "Leia o contrato, simule o total, evite emprestar nome ou cartão e envolva pai, mãe ou responsável nas decisões."
    ],
    tags: ["Ed. Financeira", "Crédito", "Juros", "Consumo"]
  });

  data.summaries.push({
    id: "fin-publicidade-consumo",
    subjectId: "ed-financeira",
    title: "Publicidade, influenciadores e consumo: quem decide a sua compra?",
    body: "**Publicidade não é só informar.** A publicidade apresenta produtos, mas também procura **persuadir** e criar desejo. Para isso usa técnicas conhecidas: escassez artificial ('últimas unidades', contagem regressiva), prova social ('milhares de clientes satisfeitos', depoimentos e influenciadores), preço-âncora ('de R$ 300 por R$ 199'), brindes e frete 'grátis' (que já podem estar embutidos no preço) e parcelamento em destaque ('12x de R$ 19,90' esconde o total pago).\n\n**Influenciadores e algoritmos.** Muitas recomendações são **conteúdo patrocinado** — uma publicidade disfarçada de opinião sincera. Nas redes sociais, algoritmos mostram aquilo que prende a atenção e costuma gerar comparação com vidas perfeitas, estimulando compras por identificação ou inveja. Curtir, compartilhar e assistir a vídeos de unboxing também faz parte do funil de vendas.\n\n**Ferramentas de defesa do consumidor.** Antes de comprar, separe **necessidade** de **desejo** e espere 24 ou 48 horas antes de decisões por impulso. Compare o **preço por unidade**: divida o preço pela quantidade (R$/kg, R$/L, R$ por folha). Por exemplo, 2 kg de sabão em pó por R$ 18,00 custam R$ 9,00/kg, enquanto 500 g por R$ 5,00 custam R$ 10,00/kg — a embalagem maior é mais vantajosa. Some o total das parcelas e compare com o preço à vista. Confira reputação da loja, política de troca e garantia.\n\n**Consumo consciente.** Comprar menos e melhor também é escolha inteligente: avaliar durabilidade, reparo, empréstimo e segunda mão reduz desperdício. Compras on-line com cartão devem ser feitas com orientação de um responsável, em sites confiáveis e com os dados protegidos. Consumo consciente é usar o dinheiro de acordo com os próprios valores e prioridades, não com a pressa que o anúncio tenta criar.",
    keyPoints: [
      "Técnicas de persuasão: escassez artificial, prova social, preço-âncora, brinde/frete 'grátis' e parcelamento em destaque.",
      "Conteúdo patrocinado (publipost) é publicidade disfarçada de opinião de influenciador; algoritmos estimulam comparação e desejo.",
      "Separe necessidade de desejo e espere 24 a 48 horas antes de compras por impulso.",
      "Compare o preço por unidade (R$/kg, R$/L) e o total parcelado com o preço à vista.",
      "Compras on-line com cartão devem contar com orientação de um responsável e sites confiáveis."
    ],
    tags: ["Ed. Financeira", "Consumo", "Publicidade", "ENEM"]
  });

  data.summaries.push({
    id: "fin-sistema-financeiro",
    subjectId: "ed-financeira",
    title: "Sistema financeiro e Banco Central: quem organiza o dinheiro no Brasil",
    body: "**O que é o sistema financeiro.** O sistema financeiro é o conjunto de instituições, mercados e órgãos que conectam quem tem dinheiro sobrando com quem precisa de crédito. Bancos, cooperativas, corretoras, seguradoras e fintechs captam recursos (por exemplo, pelos depósitos) e concedem empréstimos, financiamentos e investimentos. O **spread bancário** é a diferença entre a taxa que a instituição paga para captar e a que cobra para emprestar; ele cobre custos administrativos, impostos, risco de inadimplência e lucro.\n\n**O papel do Banco Central.** O **Banco Central do Brasil (BCB)** é a autoridade monetária do país. Entre suas funções estão emitir a moeda, autorizar e fiscalizar instituições financeiras, administrar reservas internacionais, regular o câmbio e operar a política monetária. As diretrizes gerais vêm do Conselho Monetário Nacional (CMN); o BCB executa e fiscaliza, além de oferecer canais oficiais para reclamações contra bancos.\n\n**Política monetária e Selic.** A **taxa Selic** é a taxa básica de juros da economia, decidida pelo Comitê de Política Monetária (Copom). Ela serve de referência para todas as outras taxas de crédito. Quando a inflação sobe, o Banco Central tende a elevar a Selic: o crédito fica mais caro, o consumo e o investimento desaceleram e a pressão sobre os preços diminui. Quando a inflação está sob controle, a Selic pode cair para estimular a economia.\n\n**Proteção ao poupador e ao cidadão.** Depósitos à vista, poupança e alguns títulos de renda fixa contam com o **Fundo Garantidor de Créditos (FGC)**, que cobre até R$ 250 mil por CPF e por instituição, dentro de um limite global, em caso de intervenção ou falência. Ainda assim, o cidadão deve acompanhar extratos, guardar contratos, comparar o CET e usar os canais oficiais de reclamação. Decisões de investimento ou crédito devem sempre passar pela orientação de pai, mãe ou responsável.",
    keyPoints: [
      "Sistema financeiro conecta quem poupa e quem precisa de crédito; o spread bancário é a diferença entre a taxa captada e a cobrada.",
      "Banco Central: emite moeda, autoriza e fiscaliza instituições, administra reservas, regula o câmbio e opera a política monetária.",
      "Selic é a taxa básica de juros, decidida pelo Copom; juros mais altos encarecem o crédito e ajudam a conter a inflação.",
      "FGC garante até R$ 250 mil por CPF e por instituição em depósitos à vista, poupança e parte da renda fixa, dentro de um limite global.",
      "Acompanhe extratos, guarde contratos, compare o CET e envolva pai, mãe ou responsável em decisões de crédito ou investimento."
    ],
    tags: ["Ed. Financeira", "Sistema financeiro", "Banco Central", "Cidadania"]
  });

  // ============================================================
  // BARALHO — EDUCAÇÃO FINANCEIRA
  // ============================================================
  data.decks.push({
    id: "deck-fin-decisoes-conscientes",
    subjectId: "ed-financeira",
    title: "Ed. Financeira — Decisões Conscientes: Orçamento, Crédito e Segurança",
    cards: [
      { front: "O que é custo de oportunidade?", back: "É o valor da melhor alternativa de que se abre mão ao tomar uma decisão. Não é só o dinheiro gasto: inclui tempo, lazer ou outra compra que deixou de ser feita." },
      { front: "Qual a diferença entre necessidades e desejos?", back: "Necessidades são aquilo de que precisamos para viver e estudar (moradia, alimentação, transporte, saúde). Desejos são vontades que podem esperar e ser planejadas." },
      { front: "Para que serve o orçamento pessoal ou familiar?", back: "Para registrar entradas e saídas, ver o que sobra, priorizar gastos e planejar metas. Deve incluir gastos fixos, variáveis, parcelas e uma reserva para imprevistos." },
      { front: "O que é reserva de emergência e como se organiza?", back: "É um valor guardado para imprevistos (saúde, conserto, perda de renda), em aplicação segura e de resgate rápido. Como referência, de 3 a 6 meses de despesas essenciais, sempre com orientação de um responsável." },
      { front: "Diferencie juros simples e juros compostos.", back: "Nos juros simples, o juro incide sempre sobre o capital inicial (J = C·i·t). Nos compostos, o juro é incorporado ao capital e passa a render também ('juros sobre juros': M = C·(1 + i)^t)." },
      { front: "O que é inflação e como afeta o dinheiro guardado?", back: "É a alta generalizada dos preços. Com o tempo, a mesma quantia compra menos; se a aplicação rende menos que a inflação, o poder de compra diminui." },
      { front: "O que é CET (Custo Efetivo Total)?", back: "É a taxa que reúne juros, tarifas, seguros e demais encargos de um crédito, informada em % e em valor total. Serve para comparar propostas e deve constar do contrato." },
      { front: "Por que o rotativo do cartão é tão perigoso?", back: "Porque cobra juros muito altos sobre o saldo não pago da fatura. Quem paga só o mínimo entra em uma bola de neve: os juros do mês seguinte incidem sobre uma dívida maior." },
      { front: "O que fazer se a fatura do cartão não couber no orçamento?", back: "Evitar o rotativo, conversar com o responsável, priorizar despesas essenciais e procurar o banco para renegociar ou antecipar parcelas. Nunca esconder a dívida nem pegar novo empréstimo para pagar outro." },
      { front: "O que é engenharia social no contexto de golpes?", back: "É a manipulação das emoções da vítima (pressa, medo, confiança, ganância) para que ela forneça dados, códigos ou dinheiro. Ex.: falso parente pedindo Pix urgente ou falso funcionário de banco." },
      { front: "Cite três sinais de alerta de golpe financeiro.", back: "Urgência ('pague agora'), promessa de rendimento garantido ou altíssimo, pedido de senha ou código de verificação, pedido para instalar app de acesso remoto e preços muito abaixo do mercado." },
      { front: "O que é phishing e como se proteger?", back: "É tentar obter dados pessoais e bancários por mensagens, e-mails ou sites falsos que imitam os oficiais. Não clique em links: acesse o site digitando o endereço e confirme com um responsável." },
      { front: "O que é publipost (conteúdo patrocinado)?", back: "É uma publicidade disfarçada de conteúdo ou opinião de influenciador. Mesmo quando há sinalização, a recomendação é paga e busca estimular o consumo." },
      { front: "Como comparar embalagens pelo preço por unidade?", back: "Divida o preço pela quantidade na mesma unidade (R$/kg, R$/L, R$ por folha ou por unidade). Assim fica visível qual opção custa menos por quantidade de produto." },
      { front: "Quais são as principais funções do Banco Central do Brasil?", back: "Emitir moeda, autorizar e fiscalizar instituições financeiras, administrar reservas internacionais, regular o câmbio e conduzir a política monetária (com o Copom)." },
      { front: "O que é a taxa Selic e o que é o FGC?", back: "Selic é a taxa básica de juros da economia, definida pelo Copom e referência para o crédito. O FGC garante até R$ 250 mil por CPF e por instituição em depósitos à vista, poupança e parte da renda fixa." }
    ]
  });

  // ============================================================
  // QUIZZES — EDUCAÇÃO FINANCEIRA
  // ============================================================
  data.quizzes.push({
    id: "quiz-fin-consumo-golpes",
    subjectId: "ed-financeira",
    title: "Ed. Financeira — Custo de Oportunidade, Consumo e Golpes",
    questions: [
      {
        prompt: "Ana tem R$ 80 e precisa escolher entre ir ao cinema com os amigos ou comprar um livro que deseja. Ela escolhe ir ao cinema. O custo de oportunidade dessa escolha é:",
        options: [
          "Os R$ 80 pagos pelo ingresso e pelo lanche.",
          "O livro que ela deixou de comprar.",
          "O tempo que passou no cinema, apenas.",
          "Nada, porque escolher o cinema foi uma boa decisão."
        ],
        answer: 1,
        explanation: "Custo de oportunidade é o valor da melhor alternativa abandonada: no caso, o livro. Os R$ 80 gastos são o custo direto da escolha, e o tempo faz parte dos recursos usados; uma decisão boa continua tendo custo de oportunidade."
      },
      {
        prompt: "Um celular custa R$ 1.800,00 à vista, mas pode ser pago em 12 parcelas de R$ 180,00 (R$ 2.160,00 no total). Qual afirmativa está correta?",
        options: [
          "O acréscimo é de R$ 360,00, ou seja, 20% sobre o preço à vista.",
          "O parcelamento é sempre mais vantajoso, pois divide o valor.",
          "O acréscimo é de R$ 360,00, ou seja, 10% sobre o preço à vista.",
          "Não é possível comparar, porque as formas de pagamento são diferentes."
        ],
        answer: 0,
        explanation: "O total parcelado é 12 × 180 = R$ 2.160,00. A diferença em relação a R$ 1.800,00 é R$ 360,00, e 360 ÷ 1.800 = 0,20 = 20%. Parcelar não é sempre vantajoso: depende do juro embutido e do impacto no orçamento."
      },
      {
        prompt: "Qual estratégia abaixo é típica de um anúncio que tenta apressar a decisão de compra?",
        options: [
          "Informar com transparência o preço total e as condições.",
          "Divulgar a garantia e a política de troca da loja.",
          "Exibir contagem regressiva e a frase 'últimas unidades' para criar sensação de urgência.",
          "Publicar o valor à vista e o valor total parcelado."
        ],
        answer: 2,
        explanation: "Contagem regressiva e falsa escassez são gatilhos de urgência para que o consumidor decida sem comparar. As demais alternativas são práticas de transparência, e não de pressão."
      },
      {
        prompt: "Uma loja vende sabão em pó em duas embalagens: 2 kg por R$ 18,00 e 500 g por R$ 5,00. Qual tem o menor preço por quilograma?",
        options: [
          "A embalagem de 2 kg, pois custa R$ 9,00/kg.",
          "A embalagem de 500 g, pois custa R$ 10,00/kg.",
          "As duas têm o mesmo preço por quilograma.",
          "A embalagem de 500 g, pois o preço total é menor."
        ],
        answer: 0,
        explanation: "Para comparar, dividimos preço pela quantidade na mesma unidade: 18 ÷ 2 = R$ 9,00/kg e 5 ÷ 0,5 = R$ 10,00/kg. A embalagem de 2 kg é mais barata por kg, embora a de 500 g tenha preço total menor."
      },
      {
        prompt: "Você recebe uma mensagem de um número desconhecido dizendo ser seu tio, com um 'número novo', pedindo um Pix urgente para pagar um hospital. O que você deve fazer?",
        options: [
          "Fazer o Pix imediatamente, pois a situação é urgente.",
          "Pedir que ele envie a senha do banco para conferir se é ele mesmo.",
          "Compartilhar o código de verificação recebido por SMS para confirmar a identidade.",
          "Não enviar dinheiro e confirmar com seu tio por outro canal (o número antigo ou um responsável), avisando a família."
        ],
        answer: 3,
        explanation: "Esse é um golpe clássico de engenharia social: o criminoso usa a urgência e a confiança para obter dinheiro. Nunca se compartilham códigos nem senhas; a verificação deve ser feita por outro canal e sempre com um responsável."
      },
      {
        prompt: "Uma pessoa oferece um 'investimento' com rendimento garantido de 10% ao mês, dizendo que é oportunidade única. Qual é a leitura correta?",
        options: [
          "É uma oportunidade segura, pois o rendimento está garantido.",
          "É um investimento normal, porque 10% ao mês é pouco.",
          "É um sinal de alerta: não existe rendimento garantido e tão alto; é preciso desconfiar e buscar orientação.",
          "Basta começar com pouco dinheiro para não correr risco."
        ],
        answer: 2,
        explanation: "Investimentos têm risco, e ninguém garante rendimento. Promessas de lucro fixo e muito acima do normal são típicas de pirâmides financeiras e golpes; a decisão deve envolver pai, mãe ou responsável e fontes oficiais."
      },
      {
        prompt: "Qual informação é mais útil para comparar duas propostas de empréstimo?",
        options: [
          "Apenas o valor da parcela.",
          "O CET (Custo Efetivo Total) e o valor total pago ao final.",
          "O nome do gerente da agência.",
          "A cor do contrato e o brinde oferecido."
        ],
        answer: 1,
        explanation: "O valor da parcela isolado esconde o prazo e o custo total. O CET reúne juros, tarifas e seguros, e o total pago mostra a diferença real entre as propostas; compare sempre os dois."
      },
      {
        prompt: "Você recebe um e-mail com o link de uma 'promoção imperdível' pedindo número do cartão, senha e código de verificação. Qual atitude é segura?",
        options: [
          "Preencher os dados, porque o e-mail parece oficial.",
          "Clicar no link e só desistir se o site pedir muitos dados.",
          "Responder ao e-mail pedindo mais informações e enviar a senha.",
          "Não clicar no link nem informar dados; acessar o site oficial digitando o endereço, com ajuda de um responsável."
        ],
        answer: 3,
        explanation: "Mensagens que pedem senha, código ou dados do cartão são tentativas de phishing. Nunca acesse bancos ou lojas por links suspeitos: entre no site ou aplicativo oficial e confirme com um responsável."
      }
    ]
  });

  data.quizzes.push({
    id: "quiz-fin-juros-sistema",
    subjectId: "ed-financeira",
    title: "Ed. Financeira — Juros, Inflação, Impostos e Sistema Financeiro",
    questions: [
      {
        prompt: "Um capital de R$ 1.000,00 é aplicado a 10% ao mês, em juros compostos, por 2 meses. Qual é o montante?",
        options: [
          "R$ 1.100,00",
          "R$ 1.200,00",
          "R$ 1.210,00",
          "R$ 1.220,00"
        ],
        answer: 2,
        explanation: "M = C·(1 + i)^t = 1.000 × (1,10)^2 = 1.000 × 1,21 = R$ 1.210,00. Os juros do 2º mês incidem também sobre os R$ 100 de juros do 1º mês, totalizando R$ 210 de juros. Em juros simples, o montante seria R$ 1.200,00."
      },
      {
        prompt: "Um empréstimo de R$ 600,00 a 2% ao mês, em juros simples, durante 5 meses, renderá quanto de juros?",
        options: [
          "R$ 60,00",
          "R$ 72,00",
          "R$ 50,00",
          "R$ 660,00"
        ],
        answer: 0,
        explanation: "J = C·i·t = 600 × 0,02 × 5 = R$ 60,00 de juros, e o montante seria R$ 660,00. A alternativa R$ 72,00 corresponderia a 12% de 600; R$ 660,00 é o montante, não os juros."
      },
      {
        prompt: "O CET (Custo Efetivo Total) de uma operação de crédito inclui:",
        options: [
          "Apenas a taxa nominal de juros.",
          "Somente o valor da parcela, sem encargos.",
          "Apenas os impostos federais da operação.",
          "Juros, tarifas, seguros e outros encargos, em percentual e em valor total."
        ],
        answer: 3,
        explanation: "O CET reúne todos os custos relevantes do crédito — juros, tarifas, seguros e encargos — e deve ser informado antes da contratação. Por isso é o indicador mais adequado para comparar propostas, e não a taxa nominal isolada."
      },
      {
        prompt: "Se a inflação de um ano foi de 5% e uma aplicação rendeu 3% no mesmo período, o poder de compra do dinheiro aplicado:",
        options: [
          "Aumentou cerca de 2%.",
          "Permaneceu igual.",
          "Diminuiu cerca de 2%.",
          "Aumentou cerca de 8%."
        ],
        answer: 2,
        explanation: "A aplicação perdeu para a inflação: 1,03 ÷ 1,05 ≈ 0,981, ou seja, cerca de 1,9% menos poder de compra (aproximadamente 2%). Não se somam nem subtraem percentuais diretamente; é preciso comparar o rendimento com a inflação."
      },
      {
        prompt: "O ICMS embutido no preço de um produto é um exemplo de imposto:",
        options: [
          "Direto, calculado sobre a renda do trabalhador.",
          "Indireto, já incluído no preço final e repassado ao consumidor.",
          "Voluntário, pago apenas por quem quer.",
          "Cobrado exclusivamente sobre produtos importados."
        ],
        answer: 1,
        explanation: "Impostos indiretos incidem sobre o consumo de bens e serviços e já estão embutidos no preço pago pelo consumidor (como ICMS e IPI). Impostos diretos incidem sobre renda e patrimônio, como o Imposto de Renda."
      },
      {
        prompt: "Qual destas é uma função do Banco Central do Brasil?",
        options: [
          "Definir os preços dos alimentos no supermercado.",
          "Aprovar os impostos federais do país.",
          "Garantir lucro a todos os investidores.",
          "Emitir moeda, fiscalizar instituições financeiras e conduzir a política monetária."
        ],
        answer: 3,
        explanation: "O Banco Central emite moeda, autoriza e fiscaliza instituições, regula o câmbio e opera a política monetária (com o Copom). Definir preços não é sua função, impostos são aprovados pelo Congresso e não existe garantia de lucro em investimentos."
      },
      {
        prompt: "Quando o Copom eleva a taxa Selic, o efeito esperado na economia é:",
        options: [
          "O crédito fica mais caro e o consumo desacelera, ajudando a conter a inflação.",
          "O crédito fica mais barato e o consumo aumenta rapidamente.",
          "A inflação sobe imediatamente por causa dos juros maiores.",
          "Nenhum, pois a Selic não tem relação com o crédito."
        ],
        answer: 0,
        explanation: "A Selic é a taxa básica de juros e serve de referência para o crédito. Elevá-la encarece empréstimos e financiamentos, desestimula o consumo e o investimento e ajuda a controlar a alta de preços."
      },
      {
        prompt: "O Fundo Garantidor de Créditos (FGC) cobre:",
        options: [
          "Qualquer prejuízo em ações negociadas na bolsa.",
          "Depósitos à vista, poupança e parte dos títulos de renda fixa, até R$ 250 mil por CPF e por instituição.",
          "Todos os valores mantidos em qualquer corretora, sem limite.",
          "Empréstimos que o cliente deixa de pagar ao banco."
        ],
        answer: 1,
        explanation: "O FGC garante depósitos à vista, poupança e alguns títulos de renda fixa até R$ 250 mil por CPF e por instituição, dentro de um limite global, em caso de intervenção ou falência. Ele não cobre prejuízos com ações nem dívidas do cliente."
      }
    ]
  });
})();
