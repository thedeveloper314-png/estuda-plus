window.STUDY_DATA = window.STUDY_DATA || { subjects: [], summaries: [], decks: [], quizzes: [] };

/* ============================= MATEMÁTICA ============================= */

window.STUDY_DATA.subjects.push({
  id: "matematica",
  name: "Matemática",
  icon: "📐",
  color: "#6366f1",
  description: "Funções, proporcionalidade, porcentagem, estatística e probabilidade para o ENEM."
});

window.STUDY_DATA.summaries.push({
  id: "mat-funcoes",
  subjectId: "matematica",
  title: "Funções: domínio, imagem, afim e quadrática",
  body: "Uma **função** é uma relação entre dois conjuntos na qual cada elemento do conjunto de entrada (domínio) está associado a **exatamente um** elemento do conjunto de saída (contradomínio). Por isso, um mesmo valor de saída pode corresponder a várias entradas, mas uma mesma entrada nunca pode ter duas saídas diferentes: o gráfico de uma função corta qualquer reta vertical no máximo uma vez (teste da reta vertical). O **domínio** é o conjunto de valores que podem ser atribuídos à variável independente x sem gerar operações inválidas (divisão por zero ou raiz quadrada de número negativo, por exemplo), e a **imagem** é o conjunto dos valores de y efetivamente obtidos, sempre um subconjunto do contradomínio.\n\nNa **função afim** f(x) = ax + b, com a ≠ 0, o coeficiente a é a taxa de variação: se a > 0 a função é crescente, se a < 0 é decrescente, e se a = 0 ela se torna constante. O gráfico é uma reta que corta o eixo y em (0, b) e o eixo x na **raiz** (ou zero da função), obtida resolvendo ax + b = 0, ou seja, x = -b/a. Duas retas com o mesmo a são paralelas; com produto das inclinações igual a -1 são perpendiculares. Exemplo: em f(x) = 2x - 6, a raiz é x = 3 e a taxa de variação é 2 (a cada aumento de 1 em x, y aumenta 2).\n\nNa **função quadrática** f(x) = ax² + bx + c, com a ≠ 0, o gráfico é uma parábola com concavidade para cima se a > 0 (o vértice é um ponto de mínimo) e para baixo se a < 0 (máximo). O **discriminante** Δ = b² - 4ac determina o número de raízes reais de ax² + bx + c = 0: Δ > 0 dá duas raízes reais distintas, Δ = 0 dá uma raiz real dupla e Δ < 0 dá nenhuma raiz real. As raízes são dadas por Bhaskara, x = (-b ± √Δ)/(2a), e o vértice tem coordenadas x_v = -b/(2a) e y_v = -Δ/(4a), que fica exatamente na mediatriz entre as duas raízes.\n\nExemplo completo: para f(x) = x² - 4x + 3, temos a = 1, b = -4, c = 3 e Δ = 16 - 12 = 4. As raízes são x = (4 ± 2)/2, isto é, x = 1 e x = 3; o vértice é (2, -1), pois x_v = 4/2 = 2 e f(2) = 4 - 8 + 3 = -1. Como a > 0, a parábola abre para cima e o valor mínimo da função é -1, atingido em x = 2. Esses elementos permitem esboçar o gráfico sem construir uma tabela extensa e resolver desigualdades como f(x) ≤ 0, cujo conjunto solução é o intervalo [1, 3].",
  keyPoints: [
    "Em uma função, cada entrada tem uma única saída; teste da reta vertical.",
    "Domínio: entradas válidas; imagem: saídas realmente atingidas.",
    "Função afim f(x) = ax + b: taxa de variação a e raiz x = -b/a.",
    "Função quadrática: Δ = b² - 4ac, raízes por Bhaskara e vértice (-b/2a, -Δ/4a).",
    "Δ < 0 significa que a parábola não cruza o eixo x (nenhuma raiz real)."
  ],
  tags: ["Álgebra", "Funções", "ENEM"]
});

window.STUDY_DATA.summaries.push({
  id: "mat-proporcionalidade",
  subjectId: "matematica",
  title: "Razão, proporção, porcentagem e juros",
  body: "A **razão** entre duas grandezas a e b é o quociente a/b (com b ≠ 0), que compara suas medidas. Uma **proporção** é a igualdade entre duas razões, a/b = c/d, da qual decorre a propriedade fundamental ad = bc (produto dos meios igual ao dos extremos). A **regra de três** é a aplicação direta dessa igualdade: quando as grandezas são **diretamente proporcionais**, multiplica-se ou divide-se na mesma razão (y = kx, com k constante, logo y/x é constante); quando são **inversamente proporcionais**, o produto permanece constante (xy = k, logo y = k/x), de modo que aumentar uma grandeza faz a outra diminuir na mesma proporção.\n\n**Porcentagem** é uma razão com denominador 100: x% de N = (x/100) · N. Um aumento de p% sobre N resulta em N · (1 + p/100), enquanto um desconto de p% resulta em N · (1 - p/100). É fundamental aplicar aumentos e descontos sucessivos de forma **multiplicativa**, nunca somando as taxas: um desconto de 10% seguido de outro de 20% deixa o fator 0,90 · 0,80 = 0,72 do preço inicial, isto é, um desconto total de 28% (e não 30%). Da mesma forma, um aumento de 10% seguido de um desconto de 10% produz 1,10 · 0,90 = 0,99 do valor original: não se volta ao preço inicial, porque a base do desconto mudou.\n\nEm **juros simples**, o juro incide sempre sobre o capital inicial P: J = P · i · t e montante M = P + J = P(1 + i · t), com a taxa i e o tempo t expressos na mesma unidade (por exemplo, i ao mês e t em meses). Em **juros compostos**, os juros de cada período incorporam-se ao capital (capitalização), gerando M = P(1 + i)^t; por isso o crescimento é exponencial e, para t > 1 e i > 0, o montante composto supera o simples. Exemplo: R$ 1.000,00 a 10% ao mês durante 2 meses rendem M = 1000 · (1,10)² = R$ 1.210,00 em juros compostos, contra R$ 1.200,00 em juros simples.\n\nExemplo de regra de três: se 3 kg de arroz custam R$ 18,00 e o preço é diretamente proporcional à massa, 5 kg custam 18 · 5/3 = R$ 30,00 (preço unitário R$ 6,00/kg). Já em uma obra, se 4 trabalhadores concluem um serviço em 9 dias, 6 trabalhadores com o mesmo ritmo concluem em 9 · 4/6 = 6 dias, pois o número de trabalhadores e o tempo são inversamente proporcionais: 4 · 9 = 6 · 6 = 36 trabalhadores-dia.",
  keyPoints: [
    "Proporção a/b = c/d implica ad = bc.",
    "Direta: y = kx (razão constante). Inversa: xy = k (produto constante).",
    "Aumento p%: multiplicar por (1 + p/100); desconto: por (1 - p/100).",
    "Taxas sucessivas multiplicam-se: 10% e 20% de desconto dão 28%, não 30%.",
    "Juros simples: M = P(1 + it); compostos: M = P(1 + i)^t."
  ],
  tags: ["Razão e Proporção", "Porcentagem", "Financeira"]
});

window.STUDY_DATA.summaries.push({
  id: "mat-estatistica-probabilidade",
  subjectId: "matematica",
  title: "Estatística descritiva e probabilidade básica",
  body: "A **média aritmética simples** de n valores é x̄ = (x₁ + x₂ + ... + xₙ)/n, enquanto a **média ponderada** é x̄ = Σ(xᵢ · pᵢ)/Σpᵢ, usada quando cada valor tem um peso diferente (como notas com pesos distintos ou média de turmas com números diferentes de alunos). A **mediana** é o valor central da lista depois de ordenada: se n é ímpar, toma-se o elemento da posição (n + 1)/2; se n é par, faz-se a média dos dois elementos centrais. A **moda** é o valor que aparece com maior frequência (pode haver mais de uma ou nenhuma), e a **amplitude** é a diferença entre o maior e o menor valor (R = máx - mín).\n\nA **variância** mede a dispersão em torno da média: σ² = (1/n) · Σ(xᵢ - x̄)², e o **desvio padrão** é σ = √σ², expresso na mesma unidade dos dados. Um desvio padrão pequeno indica dados concentrados perto da média; grande indica grande espalhamento. Exemplo com o conjunto {2, 4, 4, 4, 5, 5, 7, 9}: a soma é 40 e n = 8, logo a média é 5; a mediana é (4 + 5)/2 = 4,5; a moda é 4 (aparece 3 vezes) e a amplitude é 9 - 2 = 7.\n\nNa **probabilidade clássica**, quando todos os resultados de um experimento aleatório são igualmente possíveis, P(A) = (número de casos favoráveis a A)/(número total de casos possíveis), sempre entre 0 e 1. O **evento complementar** de A (não ocorrer A) tem P(Aᶜ) = 1 - P(A). Para **eventos mutuamente exclusivos** (que não podem ocorrer juntos), P(A ∪ B) = P(A) + P(B). Em geral, porém, deve-se usar a regra da inclusão-exclusão: P(A ∪ B) = P(A) + P(B) - P(A ∩ B), para não contar duas vezes a interseção. Se A e B são **independentes** (a ocorrência de um não altera a do outro), P(A ∩ B) = P(A) · P(B).\n\nExemplo com um dado honesto: P(par) = 3/6 = 1/2 e P(maior que 4) = 2/6 = 1/3. Esses eventos **não** são mutuamente exclusivos, pois o resultado 6 pertence a ambos (interseção {6}, com P = 1/6). Assim, P(par ou maior que 4) = 1/2 + 1/3 - 1/6 = 4/6 = 2/3, confirmado pela contagem direta dos resultados {2, 4, 5, 6}. Já ao lançar dois dados, os resultados são independentes, de modo que P(ambos saírem 6) = (1/6) · (1/6) = 1/36.",
  keyPoints: [
    "Média simples = soma/n; ponderada = Σ(xᵢpᵢ)/Σpᵢ.",
    "Mediana exige ordenar os dados; se n é par, média dos dois centrais.",
    "Amplitude = máximo - mínimo; desvio padrão = √variância.",
    "Complementar: P(Aᶜ) = 1 - P(A); exclusivos: P(A ∪ B) = P(A) + P(B).",
    "Independentes: P(A ∩ B) = P(A) · P(B); em geral, subtrair a interseção na união."
  ],
  tags: ["Estatística", "Probabilidade", "ENEM"]
});

window.STUDY_DATA.decks.push({
  id: "deck-mat-funcoes",
  subjectId: "matematica",
  title: "Funções, Porcentagem e Estatística — Flashcards",
  cards: [
    { front: "O que caracteriza uma relação como função?", back: "Cada elemento do domínio (entrada) está associado a exatamente um elemento do contradomínio (saída)." },
    { front: "Qual a diferença entre domínio e imagem de uma função?", back: "Domínio é o conjunto de entradas válidas para a fórmula; imagem é o subconjunto do contradomínio formado pelas saídas realmente atingidas." },
    { front: "Como encontrar a raiz de f(x) = ax + b (a ≠ 0)?", back: "Fazendo ax + b = 0: x = -b/a. É a abscissa onde a reta cruza o eixo x." },
    { front: "Qual é o discriminante de uma equação do 2º grau e o que ele indica?", back: "Δ = b² - 4ac. Δ > 0: duas raízes reais distintas; Δ = 0: raiz dupla; Δ < 0: nenhuma raiz real." },
    { front: "Qual a fórmula de Bhaskara?", back: "x = (-b ± √Δ)/(2a), com Δ = b² - 4ac e a ≠ 0." },
    { front: "Como calcular as coordenadas do vértice de uma parábola?", back: "x_v = -b/(2a) e y_v = -Δ/(4a) (ou y_v = f(x_v)). É mínimo se a > 0 e máximo se a < 0." },
    { front: "Equação de grandezas diretamente proporcionais", back: "y = kx, com k constante; a razão y/x permanece constante." },
    { front: "Equação de grandezas inversamente proporcionais", back: "xy = k, ou seja, y = k/x; o produto permanece constante." },
    { front: "Como aplicar um aumento de p% e um desconto de p% sobre N?", back: "Aumento: N · (1 + p/100). Desconto: N · (1 - p/100)." },
    { front: "Um produto sofre descontos sucessivos de 10% e 20%. Qual o desconto total?", back: "Fator final = 0,90 · 0,80 = 0,72 do preço inicial, logo desconto total de 28% (não 30%)." },
    { front: "Fórmulas de montante em juros simples e compostos", back: "Simples: M = P(1 + it). Compostos: M = P(1 + i)^t, com i e t na mesma unidade." },
    { front: "Como calcular mediana e probabilidade de eventos independentes?", back: "Mediana: valor central após ordenar (média dos dois centrais se n for par). Independentes: P(A ∩ B) = P(A) · P(B)." }
  ]
});

window.STUDY_DATA.quizzes.push({
  id: "quiz-mat-funcoes",
  subjectId: "matematica",
  title: "Funções, Porcentagem e Estatística — Quiz",
  questions: [
    {
      prompt: "Para a função f(x) = 2x² - 8x + 6, qual é a abscissa (coordenada x) do vértice da parábola?",
      options: ["1", "2", "-2", "4"],
      answer: 1,
      explanation: "Com a = 2 e b = -8, x_v = -b/(2a) = 8/4 = 2. De fato, f(2) = 8 - 16 + 6 = -2, o valor mínimo (a > 0). As raízes são x = 1 e x = 3, simétricas em torno de x = 2."
    },
    {
      prompt: "Se o discriminante Δ = b² - 4ac de ax² + bx + c = 0 é negativo, então a equação:",
      options: ["tem duas raízes reais distintas", "tem uma raiz real dupla", "não tem raízes reais", "tem duas raízes iguais a zero"],
      answer: 2,
      explanation: "Como Δ < 0, não existe raiz quadrada real de Δ em Bhaskara, logo a parábola não intercepta o eixo x e a equação não tem solução real (tem duas raízes complexas conjugadas)."
    },
    {
      prompt: "Um produto custa R$ 200,00, sofre aumento de 10% e, em seguida, desconto de 10%. Qual é o preço final?",
      options: ["R$ 200,00", "R$ 198,00", "R$ 202,00", "R$ 220,00"],
      answer: 1,
      explanation: "Aumento: 200 · 1,10 = R$ 220,00. Desconto sobre o novo preço: 220 · 0,90 = R$ 198,00. O fator combinado é 1,10 · 0,90 = 0,99, pois a base de cálculo mudou na segunda etapa."
    },
    {
      prompt: "Duas grandezas x e y são inversamente proporcionais. Qual relação é sempre verdadeira?",
      options: ["y = kx", "x + y = k", "xy = k", "y = x + k"],
      answer: 2,
      explanation: "Na proporcionalidade inversa, o produto xy é constante (k), equivalente a y = k/x: se x dobra, y cai pela metade. Já y = kx caracteriza proporcionalidade direta."
    },
    {
      prompt: "Qual é a média aritmética dos valores {2, 4, 4, 4, 5, 5, 7, 9}?",
      options: ["4", "4,5", "5", "5,5"],
      answer: 2,
      explanation: "A soma é 2 + 4 + 4 + 4 + 5 + 5 + 7 + 9 = 40 e há 8 valores, logo 40/8 = 5. (A mediana desse conjunto é 4,5 e a moda é 4.)"
    },
    {
      prompt: "Ao lançar um dado honesto uma vez, qual a probabilidade de sair um número par ou maior que 4?",
      options: ["1/2", "1/3", "2/3", "5/6"],
      answer: 2,
      explanation: "Par = {2, 4, 6} e maior que 4 = {5, 6}. A união é {2, 4, 5, 6}, com 4 resultados favoráveis entre 6 possíveis: 4/6 = 2/3. Não se pode somar 1/2 + 1/3 diretamente, pois o resultado 6 está nas duas situações."
    },
    {
      prompt: "Qual o montante de R$ 1.000,00 aplicados a 10% ao mês, em juros compostos, durante 2 meses?",
      options: ["R$ 1.200,00", "R$ 1.210,00", "R$ 1.220,00", "R$ 1.100,00"],
      answer: 1,
      explanation: "M = P(1 + i)^t = 1000 · (1,10)² = 1000 · 1,21 = R$ 1.210,00. No 1º mês rende R$ 100,00 e no 2º mês os 10% incidem sobre R$ 1.100,00, somando mais R$ 110,00."
    },
    {
      prompt: "Qual das funções abaixo tem domínio restrito a todos os reais exceto x = 3?",
      options: ["f(x) = 3x + 1", "f(x) = x² - 3", "f(x) = 1/(x - 3)", "f(x) = √(x - 3)"],
      answer: 2,
      explanation: "Em 1/(x - 3), o denominador não pode ser zero, exigindo x ≠ 3. As polinomiais aceitam todo real, e √(x - 3) exige x ≥ 3 (restrição diferente, não apenas x ≠ 3)."
    }
  ]
});

/* ============================== FÍSICA ============================== */

window.STUDY_DATA.subjects.push({
  id: "fisica",
  name: "Física",
  icon: "⚡",
  color: "#f59e0b",
  description: "Cinemática, leis de Newton, trabalho e energia, e circuitos elétricos."
});

window.STUDY_DATA.summaries.push({
  id: "fis-cinematica",
  subjectId: "fisica",
  title: "Cinemática: MRU, MRUV e queda livre",
  body: "A **cinemática** descreve o movimento sem investigar suas causas. Toda descrição depende de um **referencial** (origem e eixos orientados), pois posição, deslocamento e velocidade mudam conforme o observador. No Sistema Internacional, usam-se metro (m), segundo (s), velocidade em m/s e aceleração em m/s². A **velocidade média** é v_m = Δs/Δt (deslocamento dividido pelo intervalo de tempo), enquanto a **rapidez média** é a distância percorrida dividida pelo tempo; por isso, em um trajeto de ida e volta ao ponto inicial, o deslocamento é zero e a velocidade média é zero, mas a rapidez média não é. A **velocidade instantânea** é a derivada da posição em relação ao tempo, e a aceleração é a derivada da velocidade.\n\nNo **movimento retilíneo uniforme (MRU)**, a velocidade é constante (a = 0) e a posição obedece a s(t) = s₀ + v · t. No gráfico posição × tempo a trajetória é uma reta cuja inclinação é a velocidade; no gráfico velocidade × tempo é uma reta horizontal, e **a área sob o gráfico v × t fornece o deslocamento** (com sinal, de acordo com o referencial). Essa relação entre área e deslocamento vale para qualquer movimento unidimensional, não apenas para o MRU.\n\nNo **movimento retilíneo uniformemente variado (MRUV)**, a aceleração a é constante e valem as três equações fundamentais: **v = v₀ + a·t**, **s = s₀ + v₀·t + (1/2)·a·t²** e **v² = v₀² + 2·a·(s - s₀)**, além de Δs = ((v₀ + v)/2)·t. Os sinais de v e a são essenciais: velocidade e aceleração de mesmo sinal indicam aceleração do movimento (aumento da rapidez), e sinais opostos indicam frenagem até a parada e posterior inversão do sentido. Exemplo: um carro parte do repouso (v₀ = 0) com a = 2 m/s² durante 5 s; então v = 0 + 2·5 = 10 m/s e Δs = (1/2)·2·5² = 25 m.\n\nA **queda livre** é um MRUV vertical com aceleração da gravidade g ≈ 9,8 m/s² (frequentemente aproximada a 10 m/s² em problemas do ENEM), apontando para baixo. Se o corpo é abandonado (v₀ = 0), então Δh = (1/2)·g·t² e v = g·t. Se é lançado verticalmente para cima com v₀, temos v = v₀ - g·t; no ponto mais alto v = 0, logo t_subida = v₀/g e h_máx = v₀²/(2g). Na subida e na descida, a aceleração é sempre g para baixo, inclusive no instante de velocidade nula no topo: não se deve confundir velocidade zero com aceleração zero.",
  keyPoints: [
    "Velocidade média = Δs/Δt; rapidez média usa distância percorrida.",
    "Área sob o gráfico v × t = deslocamento; inclinação do gráfico s × t = velocidade.",
    "MRUV: v = v₀ + at; s = s₀ + v₀t + ½at²; v² = v₀² + 2aΔs.",
    "Gravidade aponta para baixo em todo o trajeto, inclusive no topo da subida.",
    "No topo de um lançamento vertical: v = 0, t = v₀/g e h_máx = v₀²/(2g)."
  ],
  tags: ["Cinemática", "Movimento", "ENEM"]
});

window.STUDY_DATA.summaries.push({
  id: "fis-dinamica",
  subjectId: "fisica",
  title: "Dinâmica: leis de Newton e forças",
  body: "A **dinâmica** estuda as causas do movimento, ou seja, as **forças**. Força é uma grandeza vetorial (intensidade, direção e sentido), medida em newton (N = kg·m/s²), capaz de alterar o estado de movimento ou deformar um corpo. A **1ª lei de Newton (inércia)** afirma que, se a força resultante sobre o corpo é nula, ele permanece em repouso ou continua em movimento retilíneo uniforme; a inércia é a resistência à mudança de velocidade e tem a massa como medida quantitativa. A **2ª lei** estabelece F_resultante = m · a: a aceleração tem a direção e o sentido da força resultante e intensidade proporcional a ela e inversamente proporcional à massa. A **3ª lei (ação e reação)** diz que, sempre que um corpo A exerce uma força sobre B, B exerce sobre A uma força de mesma intensidade, mesma direção e sentido oposto — mas **as duas forças atuam em corpos diferentes**, portanto nunca se anulam no diagrama de forças de um único corpo.\n\nAs principais forças de contato e de campo são: **peso** P = m·g, vertical e para baixo (força gravitacional da Terra, distinta da massa, que é escalar em kg); **força normal** N, perpendicular à superfície de contato; **força de atrito**, paralela à superfície e oposta ao movimento ou à tendência de movimento, com módulo limitado por f ≤ μ·N (no atrito estático, f_e ≤ μ_e·N; no cinético, f_c = μ_c·N); **tração** T, exercida por cordas ou cabos ideais (de massa desprezível e inextensíveis), de mesmo módulo ao longo de todo o cabo; e **força elástica** de uma mola ideal, F = k·x (lei de Hooke), em que k é a constante elástica e x a deformação.\n\nEm superfícies **inclinadas** de ângulo θ em relação à horizontal, convém decompor o peso em duas componentes: paralela à rampa, P·sen θ (aponta rampa abaixo), e perpendicular à rampa, P·cos θ. Na ausência de outras forças perpendiculares, a normal vale N = P·cos θ, e o atrito máximo é μ·N. Note que, a ângulo θ maior, a componente paralela aumenta e a normal diminui, facilitando o deslizamento. Em sistemas com mais de um corpo (blocos ligados por corda ou polias ideais), deve-se isolar cada corpo, desenhar seu diagrama de forças e aplicar F_resultante = m·a a cada um, respeitando a aceleração comum imposta pela corda inextensível.\n\nExemplo: um bloco de 5 kg sobre piso horizontal é puxado por uma força de 30 N e sofre atrito de 10 N. Na vertical, N - P = 0 (sem aceleração vertical); na horizontal, F_resultante = 30 - 10 = 20 N, logo a = 20/5 = 4 m/s². Se a força aplicada fosse apenas 8 N, o atrito estático se ajustaria a 8 N (desde que ≤ μ_e·N) e o bloco permaneceria em repouso: o atrito estático não é obrigatoriamente igual a μN, esse valor é apenas seu limite máximo.",
  keyPoints: [
    "1ª lei: inércia; 2ª lei: F_res = m·a; 3ª lei: ação e reação em corpos diferentes.",
    "Peso P = m·g (N) é força; massa m (kg) mede inércia.",
    "Atrito: f ≤ μN; estático vai até μ_e·N, cinético vale μ_c·N.",
    "Plano inclinado: componentes P·sen θ (paralela) e P·cos θ (perpendicular).",
    "Resolva problemas isolando cada corpo e aplicando ΣF = m·a em cada eixo."
  ],
  tags: ["Dinâmica", "Forças", "Newton"]
});

window.STUDY_DATA.summaries.push({
  id: "fis-energia-eletricidade",
  subjectId: "fisica",
  title: "Trabalho, energia e circuitos elétricos",
  body: "O **trabalho** realizado por uma força constante é W = F · d · cos α, em que α é o ângulo entre a força e o deslocamento; a unidade é o joule (1 J = 1 N·m). Se α = 0°, W = F·d (positivo); se α = 180°, W = -F·d (negativo, como no atrito); se α = 90°, W = 0 (a força normal em piso horizontal não trabalha). A **potência** é a taxa de realização de trabalho, P = W/Δt, medida em watt (1 W = 1 J/s). A **energia cinética** é E_c = (1/2)·m·v² e a **energia potencial gravitacional** é E_p = m·g·h, sempre relativa a um nível de referência escolhido para h = 0.\n\nPara forças **conservativas** (como peso e força elástica ideal), o trabalho independe do caminho e depende apenas dos pontos inicial e final, permitindo definir energia potencial. Quando apenas forças conservativas atuam, a **energia mecânica** E_m = E_c + E_p é conservada: E_c,i + E_p,i = E_c,f + E_p,f. Quando há forças dissipativas (atrito), a variação da energia mecânica iguala o trabalho das forças não conservativas: ΔE_m = W_nc, que é negativo no caso do atrito, convertendo energia mecânica em energia térmica. Exemplo: um corpo de 2 kg a 10 m/s tem E_c = (1/2)·2·10² = 100 J; se sobe até parar (sem atrito, g = 10 m/s²), toda essa energia vira E_p = m·g·h = 100 J, logo h = 100/(2·10) = 5 m.\n\nEm **circuitos elétricos**, a **intensidade de corrente** é I = ΔQ/Δt (1 A = 1 C/s), e a **diferença de potencial (tensão)** entre dois pontos é U = W/q (1 V = 1 J/C). A **lei de Ohm**, U = R·I, vale para resistores ôhmicos (condutores metálicos a temperatura constante), com R em ohm (Ω). Na **associação em série**, a corrente é a mesma em todos os resistores, a tensão se divide proporcionalmente às resistências e R_eq = R₁ + R₂ + ... . Na **associação em paralelo**, a tensão é a mesma em todos os ramos, a corrente se divide e 1/R_eq = 1/R₁ + 1/R₂ + ... ; para dois resistores, R_eq = (R₁·R₂)/(R₁ + R₂), sempre menor que o menor deles.\n\nA **potência elétrica** dissipada em um resistor é P = U·I = R·I² = U²/R (efeito Joule), e a **energia elétrica** consumida é E = P·Δt; 1 kWh = 3,6 × 10⁶ J. Exemplo: resistores de 6 Ω e 3 Ω em paralelo equivalem a R_eq = (6·3)/(6 + 3) = 2 Ω. Ligados a uma fonte de 12 V, a corrente total é I = U/R_eq = 12/2 = 6 A (2 A no ramo de 6 Ω e 4 A no de 3 Ω), e a potência total é P = U·I = 12·6 = 72 W.",
  keyPoints: [
    "Trabalho W = F·d·cos α (J); potência P = W/Δt (W).",
    "E_c = ½mv²; E_p = mgh; conservação: E_c + E_p = constante sem atrito.",
    "Com atrito: ΔE_mec = W_forças não conservativas (< 0).",
    "Lei de Ohm: U = R·I; série: mesma I, R_eq = ΣR; paralelo: mesma U, 1/R_eq = Σ1/R.",
    "Potência dissipada: P = U·I = R·I² = U²/R; 1 kWh = 3,6 × 10⁶ J."
  ],
  tags: ["Energia", "Eletrodinâmica", "ENEM"]
});

window.STUDY_DATA.decks.push({
  id: "deck-fisica",
  subjectId: "fisica",
  title: "Cinemática, Dinâmica, Energia e Circuitos — Flashcards",
  cards: [
    { front: "Equação da posição no MRU", back: "s(t) = s₀ + v·t, com velocidade v constante e aceleração nula." },
    { front: "Equações do MRUV (aceleração constante)", back: "v = v₀ + a·t; s = s₀ + v₀·t + ½·a·t²; v² = v₀² + 2·a·(s - s₀)." },
    { front: "O que representa a área sob o gráfico velocidade × tempo?", back: "O deslocamento Δs (com sinal). Já a inclinação do gráfico s × t dá a velocidade." },
    { front: "Valor e direção da aceleração da gravidade", back: "g ≈ 9,8 m/s² (aproximado a 10 m/s² em muitos exercícios), sempre voltada para baixo, inclusive no topo de um lançamento." },
    { front: "1ª lei de Newton (inércia)", back: "Com força resultante nula, o corpo permanece em repouso ou em movimento retilíneo uniforme." },
    { front: "2ª lei de Newton", back: "F_resultante = m·a; 1 N = 1 kg·m/s². A aceleração tem o sentido da força resultante." },
    { front: "3ª lei de Newton (ação e reação)", back: "Forças de mesma intensidade, mesma direção e sentidos opostos, mas aplicadas a corpos diferentes — por isso não se anulam." },
    { front: "Diferença entre massa e peso", back: "Massa m (kg) mede a inércia; peso P = m·g (N) é a força gravitacional exercida sobre a massa." },
    { front: "Limite da força de atrito", back: "f ≤ μ·N; no atrito estático f_e ≤ μ_e·N (ajusta-se à força aplicada), no cinético f_c = μ_c·N." },
    { front: "Componentes do peso em um plano inclinado de ângulo θ", back: "Paralela à rampa: P·sen θ (rampa abaixo); perpendicular: P·cos θ (igual à normal se não houver outras forças nesse eixo)." },
    { front: "Fórmulas de trabalho e energia cinética", back: "W = F·d·cos α (J; zero quando α = 90°); E_c = ½·m·v²." },
    { front: "Associação de resistores em paralelo", back: "1/R_eq = 1/R₁ + 1/R₂ + ...; para dois: R_eq = (R₁·R₂)/(R₁ + R₂). A tensão é a mesma em todos os ramos." }
  ]
});

window.STUDY_DATA.quizzes.push({
  id: "quiz-fisica",
  subjectId: "fisica",
  title: "Cinemática, Dinâmica, Energia e Circuitos — Quiz",
  questions: [
    {
      prompt: "Um carro parte do repouso com aceleração constante de 2 m/s² durante 5 s. Qual é o deslocamento percorrido?",
      options: ["10 m", "25 m", "50 m", "100 m"],
      answer: 1,
      explanation: "Com v₀ = 0, Δs = ½·a·t² = ½·2·5² = 25 m. A velocidade final é v = a·t = 10 m/s (valor que aparece na alternativa A como distorção)."
    },
    {
      prompt: "Um corpo é lançado verticalmente para cima com v₀ = 20 m/s. Adotando g = 10 m/s², qual é a altura máxima atingida?",
      options: ["2 m", "10 m", "20 m", "40 m"],
      answer: 2,
      explanation: "No topo, v = 0, então h_máx = v₀²/(2g) = 20²/(2·10) = 400/20 = 20 m. O tempo de subida é t = v₀/g = 2 s."
    },
    {
      prompt: "Um bloco de 4 kg em superfície horizontal sem atrito é submetido a uma força resultante de 12 N. Qual é sua aceleração?",
      options: ["0,33 m/s²", "3 m/s²", "8 m/s²", "48 m/s²"],
      answer: 1,
      explanation: "Pela 2ª lei de Newton, F_resultante = m·a, logo a = F_resultante/m = 12/4 = 3 m/s², na direção e sentido da força resultante. A alternativa 0,33 m/s² inverte a razão (m/F), 8 m/s² subtrai indevidamente a massa da força e 48 m/s² multiplica F por m."
    },
    {
      prompt: "Assinale a afirmativa correta sobre a 3ª lei de Newton:",
      options: [
        "ação e reação se anulam por atuarem no mesmo corpo",
        "a força de ação é sempre maior que a de reação",
        "ação e reação têm mesma intensidade e sentidos opostos, mas atuam em corpos diferentes",
        "a lei vale somente para corpos em repouso"
      ],
      answer: 2,
      explanation: "As forças de ação e reação são simultâneas, iguais em módulo e opostas em sentido, porém atuam em corpos distintos (ex.: o chão empurra você e você empurra o chão), logo não se somam no mesmo diagrama de forças."
    },
    {
      prompt: "Qual é a energia cinética de um corpo de 2 kg que se move com velocidade de 10 m/s?",
      options: ["20 J", "50 J", "100 J", "200 J"],
      answer: 2,
      explanation: "E_c = ½·m·v² = ½·2·10² = 100 J. A energia cinética depende do quadrado da velocidade: dobrar v quadrupla E_c."
    },
    {
      prompt: "Dois resistores de 6 Ω e 3 Ω associados em paralelo têm resistência equivalente de:",
      options: ["2 Ω", "4,5 Ω", "9 Ω", "18 Ω"],
      answer: 0,
      explanation: "Em paralelo, R_eq = (R₁·R₂)/(R₁ + R₂) = (6·3)/(6 + 3) = 18/9 = 2 Ω. A equivalência em paralelo é sempre menor que o menor resistor (3 Ω); 9 Ω seria o resultado da associação em série."
    },
    {
      prompt: "Um resistor de 4 Ω é percorrido por corrente de 3 A. Qual é a potência elétrica dissipada?",
      options: ["12 W", "24 W", "36 W", "48 W"],
      answer: 2,
      explanation: "Pela lei de Ohm, U = R·I = 4·3 = 12 V. A potência é P = R·I² = 4·3² = 36 W (equivalente a U·I = 12·3 = 36 W)."
    },
    {
      prompt: "Entre 0 s e 4 s, a velocidade de um corpo cresce linearmente de 0 até 8 m/s. Qual é o deslocamento nesse intervalo?",
      options: ["2 m", "8 m", "16 m", "32 m"],
      answer: 2,
      explanation: "A área sob o gráfico v × t é um triângulo: Δs = ½·base·altura = ½·4·8 = 16 m. A aceleração é a inclinação, 8/4 = 2 m/s²."
    }
  ]
});

/* ============================== QUÍMICA ============================== */

window.STUDY_DATA.subjects.push({
  id: "quimica",
  name: "Química",
  icon: "🧪",
  color: "#10b981",
  description: "Estrutura atômica, ligações, estequiometria, soluções e pH."
});

window.STUDY_DATA.summaries.push({
  id: "qui-estrutura-atomica",
  subjectId: "quimica",
  title: "Estrutura atômica e tabela periódica",
  body: "O **átomo** é formado por um núcleo denso e positivo, composto de **prótons** (carga +1) e **nêutrons** (carga 0), envolvido por uma nuvem de **elétrons** (carga -1). O **número atômico Z** é o número de prótons e identifica o elemento químico; o **número de massa A** é a soma de prótons e nêutrons (A = Z + N), logo N = A - Z. Em um átomo eletricamente neutro, o número de elétrons iguala Z. Ao perder elétrons, forma-se um **cátion** (carga positiva: nº de elétrons = Z - carga); ao ganhar elétrons, forma-se um **ânion** (carga negativa: nº de elétrons = Z + |carga|). **Isótopos** são átomos do mesmo elemento (mesmo Z) com números diferentes de nêutrons e, portanto, massas diferentes.\n\nOs elétrons distribuem-se em **camadas (níveis de energia)**, designadas K, L, M, N..., cujas capacidades máximas são 2, 8, 18, 32 elétrons (para os elementos até o cálcio, Z = 20, a distribuição segue 2, 8, 8, 2). Os **elétrons de valência** são os da camada mais externa e determinam as propriedades químicas do elemento: os elementos de uma mesma família (coluna) possuem o mesmo número de elétrons de valência (entre as famílias representativas A) e, por isso, comportamentos semelhantes. Exemplo: o sódio (Z = 11) tem distribuição 2-8-1, possui 1 elétron de valência e perde-o facilmente formando Na⁺ com 10 elétrons (isoeletrônico ao neônio); o cloro (Z = 17) tem distribuição 2-8-7 e ganha 1 elétron formando Cl⁻ com 18 elétrons (isoeletrônico ao argônio).\n\nNa **tabela periódica**, as linhas horizontais são **períodos** e indicam o número de camadas ocupadas; as colunas verticais são **grupos ou famílias**. As famílias principais incluem os metais alcalinos (1A/1, 1 elétron de valência), alcalinos terrosos (2A/2, 2 elétrons), halogênios (7A/17, 7 elétrons) e gases nobres (8A/18, camada externa completa, muito pouco reativos). À esquerda e ao centro concentram-se os **metais** (tendem a perder elétrons, formando cátions, bons condutores, maleáveis e dúcteis); à direita estão os **ametais** (tendem a ganhar ou compartilhar elétrons); ao longo da linha em escala estão os **semimetais**, com propriedades intermediárias (como silício e germânio).\n\nA posição na tabela também permite comparar propriedades periódicas: o **raio atômico** tende a aumentar para baixo em uma família (nova camada) e a diminuir da esquerda para a direita em um período (aumento da carga nuclear efetiva atrai os elétrons mais fortemente). A **energia de ionização** (energia necessária para remover um elétron) e a **eletroafinidade** (tendência a ganhar elétrons) apresentam, em geral, tendência oposta à do raio: crescem da esquerda para a direita e diminuem para baixo, com exceções notáveis nos gases nobres e nos grupos 2A e 15 (camadas externas completas ou semipreenchidas, mais estáveis). Exemplo: entre Na, Mg e Al (mesmo período), o raio diminui Na > Mg > Al, enquanto a energia de ionização tende a crescer; entre Li, Na e K (mesma família), o raio cresce Li < Na < K.",
  keyPoints: [
    "Z = nº de prótons; A = Z + N; átomo neutro tem Z elétrons.",
    "Cátion perde elétrons (+); ânion ganha elétrons (-); isótopos têm mesmo Z e N diferente.",
    "Elétrons de valência (camada externa) governam a reatividade; mesmas famílias têm o mesmo nº.",
    "Período = nº de camadas; famílias 1A, 2A, 7A e 8A são as mais cobradas.",
    "Raio atômico: cresce para baixo e diminui da esquerda para a direita."
  ],
  tags: ["Atomística", "Tabela Periódica", "ENEM"]
});

window.STUDY_DATA.summaries.push({
  id: "qui-ligacoes-estequiometria",
  subjectId: "quimica",
  title: "Ligações químicas e cálculos estequiométricos",
  body: "As **ligações químicas** surgem para que os átomos atinjam maior estabilidade, em geral completando a camada de valência (regra do octeto, com exceções como H, que busca dupla). Na **ligação iônica**, tipicamente entre metal e ametal, há **transferência de elétrons**: o metal perde elétrons (cátion) e o ametal ganha (ânion), mantendo-se unidos pela atração eletrostática entre cargas opostas. Compostos iônicos têm altas temperaturas de fusão e ebulição, são frequentemente solúveis em água e **conduzem corrente elétrica quando fundidos ou em solução** (eletrólitos), mas não no estado sólido, pois os íons ficam presos no retículo. Na **ligação covalente**, entre ametais, os átomos **compartilham pares de elétrons**; se a diferença de eletronegatividade é apreciável, a ligação é **polar** (como em H₂O), e se os átomos são iguais ou têm eletronegatividades próximas, é **apolar** (como em O₂ e N₂). Na **ligação metálica**, cátions metálicos imersos em um mar de elétrons deslocalizados explicam a condutividade elétrica e térmica e a maleabilidade dos metais.\n\nA **estequiometria** faz os cálculos quantitativos das reações, apoiada na **conservação da massa** e no **balanciamento** da equação (mesmo número de átomos de cada elemento nos dois lados). A unidade central é o **mol**, que contém N_A ≈ 6,02 × 10²³ entidades (átomos, moléculas ou íons). A massa molar M (em g/mol) é a soma das massas atômicas multiplicadas pelos índices da fórmula: M(H₂O) = 2·1 + 16 = 18 g/mol. Assim, n = m/M, m = n·M e o número de entidades é N = n·N_A. Em condições normais de temperatura e pressão (**CNTP**: 0 °C e 1 atm), 1 mol de qualquer gás ideal ocupa **22,4 L**, logo V = n·22,4 L.\n\nAs relações molares da equação balanceada são o *caminho* do cálculo: converte-se a massa (ou volume) do dado em mols, aplica-se a razão dos coeficientes estequiométricos e converte-se o resultado na unidade pedida. Exemplo: 2 H₂ + O₂ → 2 H₂O. Com 4 g de H₂ (M = 2 g/mol), temos n(H₂) = 2 mol; como 2 mol de H₂ produzem 2 mol de H₂O, formam-se 2 mol de água, equivalentes a 2·18 = 36 g, consumindo 1 mol de O₂ (32 g). Observe que 4 g + 32 g = 36 g, verificando a conservação da massa.\n\nQuando os reagentes não estão nas proporções exatas da equação, identifica-se o **reagente limitante**, que é o primeiro a se esgotar e determina a quantidade máxima de produto; os demais ficam em excesso. Para isso, divide-se a quantidade disponível de cada reagente pelo seu coeficiente: o menor quociente indica o limitante. Na prática, o **rendimento** da reação é dado por rendimento = (massa obtida / massa teórica) · 100%, sempre menor ou igual a 100% devido a perdas ou reações paralelas.",
  keyPoints: [
    "Iônica: transferência (metal + ametal); covalente: compartilhamento (ametais); metálica: elétrons livres.",
    "Compostos iônicos conduzem corrente fundidos ou em solução, não sólidos.",
    "1 mol = 6,02 × 10²³ entidades; n = m/M; 1 mol de gás em CNTP = 22,4 L.",
    "Sempre balanceie a equação e trabalhe em mols usando os coeficientes.",
    "Reagente limitante: menor valor de n/coeficiente; rendimento = real/teórico × 100%."
  ],
  tags: ["Ligações", "Estequiometria", "Mols"]
});

window.STUDY_DATA.summaries.push({
  id: "qui-solucoes-ph",
  subjectId: "quimica",
  title: "Soluções, concentração e pH",
  body: "Uma **solução** é uma mistura homogênea formada por **soluto** (em menor quantidade, dissolvido) e **solvente** (meio dispersante, em geral água nas soluções aquosas). A concentração comum é C_g = m_soluto/V_solução (em g/L), mas a mais usada em reações é a **concentração molar** (molaridade), C = n_soluto/V_solução(L), expressa em mol/L (mol·L⁻¹). Atenção: o volume que entra no denominador é o da **solução final**, não o do solvente puro. Na **diluição**, adiciona-se solvente sem acrescentar nem remover soluto, de modo que o número de mols se conserva: **C₁ · V₁ = C₂ · V₂** (com as volumes na mesma unidade). Exemplo: diluir 100 mL de HCl 2 mol/L até 500 mL resulta em C₂ = (2 · 100)/500 = 0,4 mol/L.\n\nSegundo **Arrhenius**, um **ácido** libera íons H⁺ (ou H₃O⁺, íon hidrônio, em água) e uma **base** libera íons OH⁻; segundo **Brønsted–Lowry**, ácido é doador de próton (H⁺) e base é aceitador de próton, conceito mais amplo (ex.: NH₃ é base mesmo sem OH⁻ na fórmula, pois aceita H⁺ formando NH₄⁺). A **neutralização** entre ácido e base produz sal e água: HCl + NaOH → NaCl + H₂O (proporção 1:1). Nos ácidos e bases fortes, a dissociação é completa em água; nos fracos, é parcial e estabelece um equilíbrio. O pH mede a acidez: **pH = -log[H⁺]**, onde [H⁺] é a concentração molar de íons hidrogênio.\n\nA 25 °C, o produto iônico da água vale [H⁺] · [OH⁻] = 1 × 10⁻¹⁴, o que implica **pH + pOH = 14**, com pOH = -log[OH⁻]. Assim: pH < 7 é **ácido**, pH = 7 é **neutro** e pH > 7 é **básico** (alcalino). Para um ácido forte monoprótico de concentração C, [H⁺] = C; para uma base forte com um OH⁻ por fórmula, [OH⁻] = C. Exemplos: HCl 0,01 mol/L = 10⁻² mol/L dá pH = 2; NaOH 0,001 mol/L = 10⁻³ mol/L dá pOH = 3 e, portanto, pH = 14 - 3 = 11. Cada variação de 1 unidade no pH corresponde a uma mudança de **10 vezes** na concentração de H⁺: pH 3 é dez vezes mais ácido que pH 4.\n\nEm misturas de ácido e base fortes, calculam-se os mols de H⁺ e de OH⁻ (n = C · V), subtrai-se o menor do maior e divide-se o excesso pelo volume total da mistura antes de obter o pH. Exemplo: misturar 100 mL de HCl 0,1 mol/L (0,010 mol de H⁺) com 100 mL de NaOH 0,1 mol/L (0,010 mol de OH⁻) dá neutralização completa: excesso zero, solução neutra com pH = 7 (a 25 °C), formando NaCl. Se o ácido estivesse em excesso, o cálculo seguiria com [H⁺] = excesso/0,200 L.",
  keyPoints: [
    "Concentração molar C = n/V(L); diluição: C₁V₁ = C₂V₂.",
    "Arrhenius: ácido libera H⁺ (H₃O⁺); base libera OH⁻; Brønsted: doador/aceitador de próton.",
    "pH = -log[H⁺]; pOH = -log[OH⁻]; a 25 °C, pH + pOH = 14.",
    "Ácido forte 10⁻² mol/L → pH 2; base forte 10⁻³ mol/L → pH 11.",
    "Cada unidade de pH equivale a um fator 10 na concentração de H⁺."
  ],
  tags: ["Soluções", "Ácidos e Bases", "pH"]
});

window.STUDY_DATA.decks.push({
  id: "deck-quimica",
  subjectId: "quimica",
  title: "Atomística, Ligações, Estequiometria e pH — Flashcards",
  cards: [
    { front: "O que é o número atômico Z?", back: "É o número de prótons no núcleo e identifica o elemento; no átomo neutro, também é o número de elétrons." },
    { front: "Como calcular o número de nêutrons?", back: "N = A - Z, em que A é o número de massa (prótons + nêutrons) e Z é o número atômico." },
    { front: "O que são isótopos?", back: "Átomos do mesmo elemento (mesmo Z) com diferentes números de nêutrons, logo massas diferentes." },
    { front: "Diferença entre cátion e ânion", back: "Cátion: átomo que perdeu elétrons (carga positiva). Ânion: átomo que ganhou elétrons (carga negativa)." },
    { front: "O que são elétrons de valência e por que importam?", back: "São os elétrons da camada mais externa; determinam a reatividade, e elementos da mesma família têm o mesmo número deles (famílias A)." },
    { front: "Características da ligação iônica", back: "Transferência de elétrons de metal para ametal; atração entre íons; alta temperatura de fusão; conduz corrente quando fundida ou dissolvida." },
    { front: "Características da ligação covalente", back: "Compartilhamento de pares de elétrons entre ametais; pode ser polar (diferentes eletronegatividades) ou apolar." },
    { front: "Por que os metais conduzem eletricidade?", back: "Na ligação metálica, os elétrons de valência ficam deslocalizados (mar de elétrons) e se movem livremente pelo retículo." },
    { front: "Relações do mol", back: "1 mol = 6,02 × 10²³ entidades (N_A); n = m/M; em CNTP (0 °C, 1 atm), 1 mol de gás ocupa 22,4 L." },
    { front: "Fórmula da concentração molar", back: "C = n_soluto / V_solução(L), em mol/L; o volume é da solução final." },
    { front: "Equação da diluição", back: "C₁ · V₁ = C₂ · V₂, pois a quantidade de mols de soluto não se altera ao adicionar solvente." },
    { front: "Relação entre pH, pOH e acidez a 25 °C", back: "pH = -log[H⁺]; pH + pOH = 14; pH < 7 ácido, pH = 7 neutro, pH > 7 básico." }
  ]
});

window.STUDY_DATA.quizzes.push({
  id: "quiz-quimica",
  subjectId: "quimica",
  title: "Atomística, Ligações, Estequiometria e pH — Quiz",
  questions: [
    {
      prompt: "Um átomo neutro tem número atômico Z = 12 e número de massa A = 24. Quantos nêutrons ele possui?",
      options: ["10", "12", "24", "36"],
      answer: 1,
      explanation: "N = A - Z = 24 - 12 = 12 nêutrons. Esse átomo é o magnésio-24, com distribuição eletrônica 2-8-2 (2 elétrons de valência)."
    },
    {
      prompt: "Quantos elétrons possui o íon Mg²⁺ (Z = 12)?",
      options: ["10", "12", "14", "2"],
      answer: 0,
      explanation: "O cátion Mg²⁺ formou-se pela perda de 2 elétrons do átomo neutro (12 elétrons): 12 - 2 = 10 elétrons, ficando isoeletrônico ao neônio."
    },
    {
      prompt: "Qual tipo de ligação química resulta da transferência de elétrons entre um metal e um ametal?",
      options: ["covalente", "iônica", "metálica", "ponte de hidrogênio"],
      answer: 1,
      explanation: "Na ligação iônica, o metal perde elétrons (cátion) e o ametal os recebe (ânion), mantendo-se unidos por atração eletrostática, como em NaCl (Na⁺ e Cl⁻). A ligação covalente envolve compartilhamento entre ametais, a metálica ocorre entre átomos de metais (mar de elétrons) e a ponte de hidrogênio é uma interação intermolecular, não uma ligação química principal entre átomos."
    },
    {
      prompt: "Quantos mols de água (M = 18 g/mol) existem em 36 g de H₂O?",
      options: ["0,5 mol", "1 mol", "2 mol", "36 mol"],
      answer: 2,
      explanation: "n = m/M = 36/18 = 2 mol. Cada mol contém 6,02 × 10²³ moléculas, logo são 1,204 × 10²⁴ moléculas de água."
    },
    {
      prompt: "Na reação balanceada 2 H₂ + O₂ → 2 H₂O, quantos mols de água se formam a partir de 3 mol de H₂, com O₂ em excesso?",
      options: ["1,5 mol", "2 mol", "3 mol", "6 mol"],
      answer: 2,
      explanation: "Os coeficientes mostram a razão H₂ : H₂O = 2 : 2 = 1 : 1. Portanto, 3 mol de H₂ (limitante) produzem 3 mol de H₂O, consumindo 1,5 mol de O₂."
    },
    {
      prompt: "50 mL de uma solução de concentração 4 mol/L são diluídos até o volume final de 200 mL. Qual a nova concentração?",
      options: ["0,5 mol/L", "1 mol/L", "2 mol/L", "8 mol/L"],
      answer: 1,
      explanation: "Pela conservação dos mols de soluto, C₁V₁ = C₂V₂: 4 · 50 = C₂ · 200, logo C₂ = 200/200 = 1 mol/L."
    },
    {
      prompt: "Qual é o pH de uma solução aquosa de HCl 0,01 mol/L (ácido forte, dissociação completa) a 25 °C?",
      options: ["1", "2", "12", "0,01"],
      answer: 1,
      explanation: "Sendo ácido forte, [H⁺] = 0,01 = 10⁻² mol/L. Assim, pH = -log(10⁻²) = 2."
    },
    {
      prompt: "Qual é o pH de uma solução de NaOH 0,001 mol/L (base forte) a 25 °C?",
      options: ["3", "7", "11", "13"],
      answer: 2,
      explanation: "[OH⁻] = 0,001 = 10⁻³ mol/L, logo pOH = 3. Como pH + pOH = 14 a 25 °C, pH = 14 - 3 = 11, caracterizando solução básica."
    }
  ]
});

/* ========================== PROGRAMAÇÃO ========================== */

window.STUDY_DATA.subjects.push({
  id: "programacao",
  name: "Programação",
  icon: "💻",
  color: "#06b6d4",
  description: "Algoritmos, variáveis, funções, estruturas de dados e lógica booleana em Python e JavaScript."
});

window.STUDY_DATA.summaries.push({
  id: "prog-algoritmos-controle",
  subjectId: "programacao",
  title: "Algoritmos, variáveis e controle de fluxo",
  body: "Um **algoritmo** é uma sequência finita, ordenada e inequívoca de instruções que resolve um problema ou executa uma tarefa. Para ser bem definido, deve ter **finitude** (termina em algum momento), **determinismo** (cada passo tem um único significado), **entradas** (dados recebidos, possivelmente nulas), **saídas** (resultado esperado) e **viabilidade** (executável com os recursos disponíveis). Antes de codificar, vale fazer uma **simulação em papel** (dry run) com valores de teste, incluindo casos extremos como lista vazia, zero e números negativos, para validar a lógica.\n\n**Variáveis** são nomes que referenciam valores armazenados na memória. Os tipos básicos incluem inteiro (int), real/float, texto (string/str) e lógico (bool, true/false em JavaScript; True/False em Python). Em **atribuição** (`x = 10`), o valor à direita é calculado e associado ao nome à esquerda — não é uma igualdade matemática, por isso `x = x + 1` é válido e incrementa x em 1. Operadores aritméticos (+, -, *, /, %, ** em Python / Math.pow em JS) seguem precedência, e o operador **módulo (%)** devolve o resto da divisão, muito usado para testar paridade (`n % 2 == 0`). Para comparações, use `==` (igualdade de valor), `!=` (diferente), `<`, `>`, `<=`, `>=`; em JavaScript, prefira **`===`** e **`!==`**, que comparam valor **e** tipo sem conversão implícita, evitando surpresas como `5 == '5'` ser verdadeiro.\n\nO **controle de fluxo** permite desvios e repetições. A estrutura condicional `if / else if / else` (em Python: `if / elif / else`) executa um bloco apenas quando sua condição lógica é verdadeira; a indentação (Python) ou chaves `{}` (JavaScript) definem o bloco. Os laços **for** são indicados quando se conhece a quantidade de iterações ou se percorre uma coleção (`for i in range(1, 6):` em Python percorre 1 a 5, pois o limite final é exclusivo; `for (let i = 0; i < 5; i++)` em JS vai de 0 a 4). Os laços **while** repetem enquanto uma condição for verdadeira e exigem que algo mude a cada iteração, sob pena de **laço infinito**. Em JavaScript, o laço `do...while` é uma variante que executa o bloco **antes** de testar a condição, garantindo pelo menos uma execução mesmo quando a condição já começa falsa. Dentro de qualquer laço, `break` encerra imediatamente a repetição e `continue` salta diretamente para a próxima iteração.\n\nExemplo em Python: somar os números pares de 1 a 10 pode ser feito com `s = 0`, seguido de `for n in range(1, 11):` e `if n % 2 == 0: s += n`, resultando em 2 + 4 + 6 + 8 + 10 = 30. Em JavaScript, o mesmo resultado: `let s = 0; for (let n = 1; n <= 10; n++) { if (n % 2 === 0) s += n; }`. Quanto à **complexidade**, um laço simples sobre n elementos custa O(n), dois laços aninhados sobre n elementos custam O(n²), e acessar um elemento por índice ou executar uma operação aritmética fixa custa O(1); essas noções ajudam a escolher algoritmos eficientes.",
  keyPoints: [
    "Algoritmo: finito, determinístico, com entradas e saídas definidas.",
    "Atribuição `=` não é igualdade; em JS use `===` para comparar valor e tipo.",
    "Módulo `%` dá o resto da divisão (útil para par/ímpar).",
    "for: contagem/coleção; while: condição (evite laço infinito); break e continue.",
    "Complexidade: acesso direto O(1), laço simples O(n), laços aninhados O(n²)."
  ],
  tags: ["Algoritmos", "Python", "JavaScript"]
});

window.STUDY_DATA.summaries.push({
  id: "prog-funcoes-estruturas",
  subjectId: "programacao",
  title: "Funções, listas/arrays e dicionários/objetos",
  body: "**Funções** agrupam instruções reutilizáveis com um nome, recebem **parâmetros** (variáveis definidas na assinatura) e podem devolver um valor com `return`. Em Python: `def dobro(x): return x * 2`; em JavaScript: `function dobro(x) { return x * 2; }` ou na forma de função flecha `const dobro = x => x * 2;`. Os **argumentos** são os valores efetivamente passados na chamada (`dobro(4)` devolve 8). Se não houver `return` explícito, Python devolve `None` e JavaScript devolve `undefined` — **retornar** um valor é diferente de apenas **imprimi-lo** (`print` / `console.log`), pois o valor impresso não fica disponível para outras partes do programa. Variáveis criadas dentro da função têm **escopo local** e não existem fora dela. A **recursão** (função que chama a si mesma) exige um **caso-base** que encerre as chamadas, além de aproximar o problema de forma progressiva.\n\n**Listas** (Python) e **arrays** (JavaScript) armazenam valores ordenados e mutáveis, acessados por **índice começando em zero**: em `const arr = [10, 20, 30];`, temos `arr[0] === 10`, `arr[1] === 20` e `arr.length === 3` (em Python, `len(lista)` e o índice negativo `lista[-1]` acessa o último elemento). Erros de **índice fora dos limites** (off-by-one) são comuns: o último índice válido é sempre `tamanho - 1`. Strings são sequências de caracteres, mas **imutáveis** nas duas linguagens: não se atribui diretamente `texto[0] = 'A'`; para transformar uma string, cria-se uma nova (por exemplo, `texto.replace(...)` ou fatiamento). Também é preciso cuidado com **aliasing**: em Python e JavaScript, atribuir `b = a` quando `a` é uma lista/array faz `b` apontar para o **mesmo objeto**, de modo que modificar `b` altera `a`. Para copiar, use `a.copy()` / `a[:]` em Python ou `[...a]` / `a.slice()` em JS.\n\n**Dicionários** (Python, `dict`) e **objetos** (JavaScript) associam **chaves** a **valores**, permitindo acesso rápido por nome: `{'nome': 'Ana', 'idade': 20}` em Python acessado por `d['nome']`; `{ nome: 'Ana', idade: 20 }` em JS acessado por `obj.nome` ou `obj['nome']`. São ideais para registrar atributos de entidades e contar frequências (ex.: incrementar `contador[palavra] += 1`). Estruturas de dados comuns incluem **pilha** (LIFO: último a entrar é o primeiro a sair, com `append`/`pop` em Python ou `push`/`pop` em JS) e **fila** (FIFO: primeiro a entrar é o primeiro a sair).\n\nExemplo clássico: encontrar o maior elemento de uma lista de números que podem ser negativos. A inicialização correta é `maior = lista[0]`, percorrendo os demais com `for x in lista[1:]: if x > maior: maior = x`. Começar com `maior = 0` falha para `[-5, -2]`, pois devolveria 0, que nem pertence à lista. Sempre verifique também o caso de lista vazia antes de acessar `lista[0]`.",
  keyPoints: [
    "Funções recebem parâmetros e devolvem valores com return (sem return: None em Python, undefined em JS).",
    "Índices começam em 0; o último índice válido é tamanho - 1.",
    "Listas/arrays são mutáveis; strings são imutáveis.",
    "`b = a` para listas/arrays cria referência ao mesmo objeto; copie com `a.copy()` ou `[...a]`.",
    "Dicionários/objetos guardam pares chave-valor; pilha é LIFO e fila é FIFO."
  ],
  tags: ["Funções", "Estruturas de Dados", "Python", "JavaScript"]
});

window.STUDY_DATA.summaries.push({
  id: "prog-logica-booleana",
  subjectId: "programacao",
  title: "Lógica booleana, condições e testes",
  body: "A **lógica booleana** trabalha com dois valores, verdadeiro e falso, combinados pelos operadores **AND** (`and` em Python, `&&` em JS), **OR** (`or` / `||`) e **NOT** (`not` / `!`). O AND só é verdadeiro quando **ambos** os operandos são verdadeiros; o OR é verdadeiro quando **pelo menos um** é verdadeiro; o NOT inverte o valor lógico. As **leis de De Morgan** permitem reescrever negações de forma equivalente: `!(A && B)` equivale a `!A || !B`, e `!(A || B)` equivale a `!A && !B`. Por exemplo, a negação de «x está entre 0 e 10, inclusive» (`x >= 0 && x <= 10`) é `x < 0 || x > 10`. Montar **tabelas-verdade** (testando as combinações de true/false) é a forma mais segura de conferir expressões lógicas.\n\nUm detalhe importante é a **avaliação de curto-circuito**: em `false && expressao`, a segunda parte não precisa ser avaliada (o resultado já é falso); em `true || expressao`, o mesmo ocorre (o resultado já é verdadeiro). Isso é útil para proteger operações arriscadas, como `if (lista != null && lista.length > 0)` em JavaScript, que evita o erro de acessar `.length` de `null`. Em Python, `and` e `or` também fazem curto-circuito e retornam o valor de um dos operandos, não necessariamente um booleano (por isso `0 or 'padrao'` devolve `'padrao'`).\n\nDiferenças importantes entre linguagens: em **Python**, é válido encadear comparações, como `0 <= x <= 10`, que significa `0 <= x and x <= 10`. Em **JavaScript**, essa escrita está **errada**: `(0 <= x)` produz um booleano que é convertido para 0 ou 1 na comparação com 10, e tanto 0 quanto 1 são ≤ 10, de modo que `0 <= x <= 10` avalia sempre como `true` — inclusive para x = -5 ou x = 100. A forma correta em JS é `x >= 0 && x <= 10`. Outra armadilha comum é confundir atribuição (`=`) com comparação (`==` ou `===`) dentro de um `if`.\n\nA **testagem** verifica se o código produz os resultados esperados: escolha casos típicos, valores de **fronteira** (para a faixa 0 a 10, teste -1, 0, 5, 10 e 11) e entradas inválidas. Quando algo falha, a **depuração** consiste em reproduzir o erro, inspecionar os valores das variáveis passo a passo (com impressões ou depurador), formular uma hipótese e corrigir a causa, não apenas o sintoma. Escrever testes automaticamente (por exemplo, verificando que `dobro(3) === 6` e `dobro(-2) === -4`) documenta o comportamento esperado e evita regressões ao alterar o código.",
  keyPoints: [
    "AND: ambos verdadeiros; OR: ao menos um; NOT: inverte o valor.",
    "De Morgan: !(A && B) = !A || !B e !(A || B) = !A && !B.",
    "Curto-circuito: false && X e true || X não avaliam X.",
    "Python aceita 0 <= x <= 10; em JS é obrigatório x >= 0 && x <= 10.",
    "Teste casos típicos, de fronteira e inválidos; depure inspecionando variáveis."
  ],
  tags: ["Lógica", "Booleano", "Testes"]
});

window.STUDY_DATA.decks.push({
  id: "deck-programacao",
  subjectId: "programacao",
  title: "Algoritmos, Código e Lógica — Flashcards",
  cards: [
    { front: "O que é um algoritmo?", back: "Sequência finita, ordenada e inequívoca de passos que resolve um problema, com entradas, saídas, determinismo e finitude." },
    { front: "Diferença entre =, == e === em JavaScript", back: "`=` atribui; `==` compara convertendo tipos (5 == '5' é true); `===` compara valor e tipo sem conversão (5 === '5' é false)." },
    { front: "Quando usar for e quando usar while?", back: "for: repetição com contador ou percorrimento de coleção com número conhecido de passos. while: enquanto uma condição for verdadeira (garanta que ela mude a cada iteração)." },
    { front: "Diferença entre break e continue", back: "break encerra o laço imediatamente; continue pula o restante do bloco e vai para a próxima iteração." },
    { front: "Qual laço em JavaScript executa o bloco pelo menos uma vez?", back: "`do...while`: executa o bloco primeiro e só depois avalia a condição. Já `for` e `while` testam a condição antes da primeira execução." },
    { front: "Como criar e retornar valor de uma função em Python?", back: "`def nome(parametros):` seguido de bloco indentado; `return expressao` devolve o valor (sem return, a função devolve None)." },
    { front: "Como criar uma função em JavaScript?", back: "`function dobro(x) { return x * 2; }` ou `const dobro = x => x * 2;` (sem return, devolve undefined)." },
    { front: "Qual é o índice do primeiro e do último elemento de um array?", back: "O primeiro é índice 0; o último é `tamanho - 1` (`arr[arr.length - 1]` em JS). Em Python, `lista[-1]` acessa o último diretamente." },
    { front: "Como representar pares chave-valor?", back: "Python: dicionário `{'nome': 'Ana', 'idade': 20}`; JavaScript: objeto `{ nome: 'Ana', idade: 20 }`. Acesso por `['nome']` (e `.nome` em JS)." },
    { front: "Leis de De Morgan", back: "`!(A && B)` equivale a `!A || !B`; `!(A || B)` equivale a `!A && !B`." },
    { front: "O que é avaliação de curto-circuito?", back: "Em `false && X` ou `true || X`, X não é avaliado; serve para evitar acessos inseguros, como `x !== null && x.length > 0`." },
    { front: "Como testar se x está entre 0 e 10 (inclusive) em Python e em JS?", back: "Python: `0 <= x <= 10`. JavaScript: `x >= 0 && x <= 10` (a forma encadeada em JS sempre dá true)." },
    { front: "Complexidade de laço simples e laços aninhados", back: "Um laço sobre n elementos: O(n). Dois laços aninhados cada um sobre n: O(n²). Acesso por índice: O(1)." }
  ]
});

window.STUDY_DATA.quizzes.push({
  id: "quiz-programacao",
  subjectId: "programacao",
  title: "Algoritmos, Código e Lógica — Quiz",
  questions: [
    {
      prompt: "Para `const arr = [10, 20, 30, 40];` em JavaScript, qual é o valor de `arr[2]`?",
      options: ["10", "20", "30", "40"],
      answer: 2,
      explanation: "Arrays são indexados a partir de 0: arr[0] = 10, arr[1] = 20, arr[2] = 30 e arr[3] = 40. O último índice válido é arr.length - 1 = 3."
    },
    {
      prompt: "Em JavaScript, com `const x = 5;`, o que a expressão `x == '5'` retorna?",
      options: ["true, pois == faz conversão de tipos", "false, pois os tipos são diferentes", "erro de sintaxe", "undefined"],
      answer: 0,
      explanation: "O operador `==` converte os operandos antes de comparar: a string '5' vira número 5, logo o resultado é true. Com `===` (comparação estrita), o resultado seria false."
    },
    {
      prompt: "Qual estrutura de repetição executa seu bloco pelo menos uma vez, mesmo que a condição já seja falsa no início?",
      options: ["for", "while", "do...while", "for...of"],
      answer: 2,
      explanation: "No laço `do...while` (JavaScript), o bloco é executado primeiro e a condição é verificada ao final, garantindo no mínimo uma execução. Já `for` e `while` testam a condição antes de entrar."
    },
    {
      prompt: "Em Python, dado `def f(x): return x * 2`, qual é o valor de `f(3) + f(4)`?",
      options: ["7", "12", "14", "24"],
      answer: 2,
      explanation: "f(3) = 3 · 2 = 6 e f(4) = 4 · 2 = 8, logo 6 + 8 = 14. A função multiplica cada argumento por 2 antes da soma; 7 seria o resultado de somar os argumentos sem aplicar f, e 24 viria de multiplicar os dois resultados."
    },
    {
      prompt: "Qual o valor lógico de `!(A && B)` quando A = true e B = false?",
      options: ["false", "true", "undefined", "depende da ordem dos operandos"],
      answer: 1,
      explanation: "Como B = false, A && B é false (o AND só é true quando ambos são true), e a negação de false é true. Pela lei de De Morgan: !(A && B) = !A || !B = false || true = true. O resultado depende apenas dos valores lógicos, não da ordem dos operandos: AND e OR são comutativos."
    },
    {
      prompt: "Em JavaScript, qual condição verifica corretamente se x está entre 0 e 10, incluindo os extremos?",
      options: ["0 <= x <= 10", "x >= 0 || x <= 10", "x >= 0 && x <= 10", "x > 0 && x < 10"],
      answer: 2,
      explanation: "É preciso exigir as duas condições simultaneamente com &&. A opção A é a armadilha do encadeamento inválido em JS (sempre true), B é sempre true para qualquer número, e D exclui 0 e 10."
    },
    {
      prompt: "Em Python, qual é o valor de `s` após `s = 0` e `for i in range(1, 6): s += i`?",
      options: ["10", "15", "20", "21"],
      answer: 1,
      explanation: "`range(1, 6)` gera 1, 2, 3, 4 e 5 (o limite 6 não é incluído). A soma é 1 + 2 + 3 + 4 + 5 = 15."
    },
    {
      prompt: "Ao implementar uma busca pelo maior elemento de uma lista não vazia de números (que podem ser negativos), qual inicialização está correta?",
      options: ["maior = 0", "maior = lista[0]", "maior = 1", "maior = -1"],
      answer: 1,
      explanation: "Iniciar com o primeiro elemento garante que a comparação comece com um valor real da lista. Se a lista for [-5, -2], começar em 0, 1 ou -1 retornaria um valor que não pertence à lista (ou maior que todos), produzindo um resultado errado."
    }
  ]
});
