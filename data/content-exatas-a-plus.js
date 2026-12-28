(function () {
  const data = window.STUDY_DATA = window.STUDY_DATA || { subjects: [], summaries: [], decks: [], quizzes: [] };

  /* ============================= MATEMÁTICA ============================= */

  data.summaries.push({
    id: "mat-geometria-plana",
    subjectId: "matematica",
    title: "Geometria plana: ângulos, polígonos, triângulos e círculo",
    body: "**Ângulos** são medidos em graus ou radianos. Dois ângulos são complementares quando somam 90° e suplementares quando somam 180°; a bissetriz divide um ângulo em dois iguais. Ângulos opostos pelo vértice são congruentes. Quando duas retas paralelas são cortadas por uma transversal, formam-se ângulos correspondentes e alternos internos congruentes, o que permite transferir medidas e resolver problemas com retas paralelas.\n\nEm um **polígono convexo** de n lados, a soma dos ângulos internos é Sᵢ = (n - 2) · 180° e a soma dos externos é sempre 360°. No polígono regular, todos os ângulos internos medem Sᵢ/n e cada externo mede 360°/n. O número de diagonais é d = n(n - 3)/2. Exemplo: no hexágono regular, Sᵢ = 720°, cada interno mede 120°, cada externo 60° e há 9 diagonais.\n\nEm **triângulos**, a soma dos ângulos internos é 180° e cada ângulo externo é igual à soma dos dois internos não adjacentes. Dois triângulos são congruentes por LLL, LAL, ALA ou LAA; são semelhantes quando têm ângulos congruentes (AA) ou lados proporcionais (LLL, LAL). Se a razão de semelhança é k, perímetros multiplicam por k e áreas por k². O **Teorema de Pitágoras** vale para triângulos retângulos: a² = b² + c², em que a é a hipotenusa; os triângulos 3-4-5 e 5-12-13 são úteis.\n\nAs principais **áreas planas** são: quadrado A = l²; retângulo A = b·h; paralelogramo A = b·h; triângulo A = b·h/2; trapézio A = (B + b)h/2; losango A = D·d/2. O perímetro é a soma dos lados. Exemplo: um triângulo de base 10 cm e altura 6 cm tem área 30 cm²; um trapézio com bases 8 cm e 4 cm e altura 3 cm tem área (8 + 4)·3/2 = 18 cm².\n\nNa **circunferência**, o comprimento é C = 2πr e a área do círculo é A = πr². O comprimento de um arco de ângulo central α (em graus) é (α/360°)·2πr, e a área de um setor é (α/360°)·πr². Uma reta tangente é perpendicular ao raio no ponto de contato, e um ângulo inscrito mede metade do arco correspondente. Exemplo: r = 5 cm dá C = 10π cm e A = 25π cm²; um setor de 90° tem área 25π/4 cm².",
    keyPoints: [
      "Soma dos ângulos internos de polígono convexo: (n - 2)·180°; externos: 360°.",
      "Triângulos semelhantes: perímetro escala por k e área por k².",
      "Pitágoras: a² = b² + c² em triângulos retângulos.",
      "Áreas: triângulo b·h/2, trapézio (B + b)h/2 e círculo πr².",
      "Circunferência: C = 2πr; setor de α graus tem área (α/360°)πr²."
    ],
    tags: ["Geometria Plana", "Ângulos", "Triângulos", "ENEM"]
  });

  data.summaries.push({
    id: "mat-geometria-espacial",
    subjectId: "matematica",
    title: "Geometria espacial: poliedros, sólidos e volumes",
    body: "Um **poliedro** é limitado por polígonos (faces), com arestas e vértices. Para poliedros convexos vale a relação de Euler V - A + F = 2. Um prisma tem duas bases paralelas congruentes e faces laterais retangulares (ou paralelogramos); uma pirâmide tem uma base e faces laterais triangulares que se encontram no vértice. Exemplo: um cubo tem 8 vértices, 12 arestas e 6 faces, e 8 - 12 + 6 = 2.\n\nEm **prismas**, o volume é V = A_b · h, em que A_b é a área da base, e a área total é A_T = 2A_b + A_L. No paralelepípedo retângulo, V = a·b·c e A_T = 2(ab + ac + bc); no cubo de aresta a, V = a³ e A_T = 6a². Exemplo: um cubo de aresta 3 cm tem V = 27 cm³ e A_T = 54 cm². Em unidades, 1 dm³ = 1 L e 1 m³ = 1 000 L.\n\nA **pirâmide** tem V = A_b·h/3, isto é, um terço do prisma de mesma base e altura. Em uma pirâmide regular, a área lateral é a soma de triângulos isósceles e A_T = A_b + A_L. No **cilindro** reto, V = πr²h, A_L = 2πrh e A_T = 2πr(r + h). No **cone** reto, g² = r² + h² (g é a geratriz), V = πr²h/3, A_L = πrg e A_T = πr(r + g). Exemplo: r = 3 e h = 4 dão g = 5, V = 12π cm³ e A_T = 24π cm².\n\nA **esfera** de raio r tem área da superfície A = 4πr² e volume V = (4/3)πr³. Não há área lateral separada: toda a superfície é curva. Exemplo: r = 3 cm dá A = 36π cm² e V = 36π cm³. Já uma **semiesfera** maciça tem metade desse volume, 2πr³/3, e superfície total formada pela metade da esfera mais o círculo da base, 3πr².\n\nNa **semelhança de sólidos**, se todas as medidas lineares são multiplicadas por k, as áreas (superfícies) multiplicam por k² e os volumes por k³. Assim, dobrar as dimensões de um sólido deixa a área 4 vezes maior e o volume 8 vezes maior. Isso vale para cubos, esferas, cones e qualquer par de sólidos semelhantes, e é a base para comparar maquetes, embalagens e recipientes em escala.",
    keyPoints: [
      "Euler: V - A + F = 2 em poliedros convexos.",
      "Prisma: V = A_b·h; cilindro: V = πr²h.",
      "Pirâmide e cone têm um terço do volume do prisma/cilindro correspondente.",
      "Cone: g² = r² + h² e área lateral πrg.",
      "Esfera: A = 4πr² e V = (4/3)πr³.",
      "Semelhança: medidas lineares por k, áreas por k² e volumes por k³."
    ],
    tags: ["Geometria Espacial", "Volumes", "Sólidos", "ENEM"]
  });

  data.summaries.push({
    id: "mat-trigonometria",
    subjectId: "matematica",
    title: "Trigonometria: triângulo retângulo, ciclo e leis",
    body: "No **triângulo retângulo**, escolhido um ângulo agudo θ, definimos: sen θ = cateto oposto/hipotenusa, cos θ = cateto adjacente/hipotenusa e tan θ = cateto oposto/cateto adjacente. Valem sen²θ + cos²θ = 1 e tan θ = sen θ/cos θ (quando cos θ ≠ 0). Exemplo: se a hipotenusa é 10 e θ = 30°, o cateto oposto mede 10·sen 30° = 5 e o adjacente mede 10·cos 30° = 5√3.\n\nOs **ângulos notáveis** aparecem com frequência: sen 30° = 1/2, cos 30° = √3/2 e tan 30° = √3/3; sen 45° = cos 45° = √2/2 e tan 45° = 1; sen 60° = √3/2, cos 60° = 1/2 e tan 60° = √3. Para ângulos entre 0° e 90°, seno e cosseno são positivos e o seno cresce enquanto o cosseno diminui.\n\nNo **ciclo trigonométrico**, o raio é 1 e um arco completo mede 360° = 2π rad. O ponto associado a um ângulo θ tem coordenadas (cos θ, sen θ), e tan θ é a razão entre seno e cosseno. Os sinais variam por quadrante: no 1º, sen e cos positivos; no 2º, sen positivo e cos negativo; no 3º, ambos negativos; no 4º, sen negativo e cos positivo. A redução ao 1º quadrante usa simetrias: 180° - θ, 180° + θ e 360° - θ.\n\nAs **funções** seno e cosseno têm domínio real, imagem [-1, 1] e período 2π; a tangente tem período π e não existe em π/2 + kπ. Multiplicar a função por uma constante altera a amplitude e somar uma constante desloca o gráfico verticalmente. Exemplo: y = 2 + 3·sen x oscila entre -1 e 5, pois 3·sen x varia de -3 a 3. A tangente é crescente em cada intervalo entre duas assíntotas consecutivas.\n\nPara **triângulos quaisquer**, a Lei dos Senos afirma que a/sen A = b/sen B = c/sen C. A Lei dos Cossenos é a² = b² + c² - 2bc·cos A, em que A é o ângulo oposto ao lado a; ela vira Pitágoras quando A = 90°. Exemplos: com A = 30°, B = 45° e a = 10, a Lei dos Senos dá b = 10·sen 45°/sen 30° = 10√2. Com lados 3 e 5 e ângulo entre eles de 120°, o terceiro lado mede 7, pois x² = 9 + 25 - 2·3·5·(-1/2) = 49.",
    keyPoints: [
      "Razões no retângulo: sen = oposto/hipotenusa, cos = adjacente/hipotenusa e tan = oposto/adjacente.",
      "Sen²θ + cos²θ = 1 e tan θ = sen θ/cos θ.",
      "Valores notáveis: sen 30° = 1/2, sen 45° = √2/2 e sen 60° = √3/2.",
      "Seno e cosseno têm período 2π e imagem [-1, 1]; tangente tem período π.",
      "Lei dos Senos: a/sen A = b/sen B = c/sen C.",
      "Lei dos Cossenos: a² = b² + c² - 2bc·cos A."
    ],
    tags: ["Trigonometria", "Ciclo Trigonométrico", "Lei dos Cossenos", "ENEM"]
  });

  data.summaries.push({
    id: "mat-geometria-analitica",
    subjectId: "matematica",
    title: "Geometria analítica: pontos, retas e circunferências",
    body: "O **plano cartesiano** associa cada ponto a um par ordenado (x, y): x é a abscissa e y a ordenada. Os eixos dividem o plano em quatro quadrantes. A **distância** entre P(x₁, y₁) e Q(x₂, y₂) é d = √[(x₂ - x₁)² + (y₂ - y₁)²], e o **ponto médio** é M = ((x₁ + x₂)/2, (y₁ + y₂)/2). Exemplo: entre (1, 2) e (4, 6), d = √(3² + 4²) = 5 e M = (2,5; 4).\n\nUma **reta** pode ser escrita na forma geral ax + by + c = 0, com a e b não ambos nulos, ou na forma reduzida y = mx + n, quando não é vertical. O **coeficiente angular** mede a inclinação: m = (y₂ - y₁)/(x₂ - x₁) = tan θ, em que θ é o ângulo que a reta forma com o eixo x. Se m > 0 a reta é crescente; se m < 0, decrescente; se m = 0, horizontal. Retas verticais têm equação x = k e não possuem coeficiente angular finito.\n\nCom um ponto (x₀, y₀) e a inclinação m, a equação é y - y₀ = m(x - x₀). Exemplo: a reta por (2, 3) e (4, 7) tem m = (7 - 3)/(4 - 2) = 2 e y - 3 = 2(x - 2), ou seja, y = 2x - 1. Duas retas não verticais são **paralelas** quando m₁ = m₂ e **perpendiculares** quando m₁·m₂ = -1; a reta perpendicular a m = 2 tem m = -1/2. O ponto de interseção de duas retas é a solução do sistema formado por suas equações.\n\nA **circunferência** de centro C(a, b) e raio r é o conjunto dos pontos que distam r de C, com equação (x - a)² + (y - b)² = r². Exemplo: (x - 2)² + (y + 3)² = 25 tem centro (2, -3) e raio 5. Na forma expandida x² + y² - 2ax - 2by + a² + b² - r² = 0, completar quadrados permite voltar à forma reduzida e identificar centro e raio.\n\nPara saber se um ponto pertence à circunferência, substituem-se as coordenadas na equação: se o resultado for zero, o ponto está sobre ela. A **distância de um ponto (x₀, y₀) à reta ax + by + c = 0** é d = |ax₀ + by₀ + c|/√(a² + b²). Exemplo: a distância de (0, 0) à reta 3x + 4y - 10 = 0 é |0 + 0 - 10|/√(9 + 16) = 10/5 = 2. Essas ferramentas resolvem problemas de posição, alinhamento e áreas no plano.",
    keyPoints: [
      "Distância: √[(x₂ - x₁)² + (y₂ - y₁)²]; ponto médio: média das coordenadas.",
      "Coeficiente angular: m = (y₂ - y₁)/(x₂ - x₁) = tan θ.",
      "Paralelas: m₁ = m₂; perpendiculares: m₁·m₂ = -1.",
      "Reta com ponto e inclinação: y - y₀ = m(x - x₀).",
      "Circunferência: (x - a)² + (y - b)² = r², centro (a, b) e raio r.",
      "Distância de ponto à reta: |ax₀ + by₀ + c|/√(a² + b²)."
    ],
    tags: ["Geometria Analítica", "Reta", "Circunferência", "ENEM"]
  });

  data.summaries.push({
    id: "mat-progressoes",
    subjectId: "matematica",
    title: "Progressões aritméticas e geométricas: fórmulas e aplicações",
    body: "Uma **progressão aritmética (PA)** é uma sequência em que cada termo, a partir do segundo, é obtido somando uma constante d, a **razão**. Assim, a_n = a₁ + (n - 1)d. Se d > 0 a PA é crescente; se d < 0, decrescente; se d = 0, constante. Entre três termos em PA, o do meio é a média aritmética dos outros: b = (a + c)/2. Exemplo: com a₁ = 3 e d = 4, a₁₀ = 3 + 9·4 = 39.\n\nA **soma dos n primeiros termos** de uma PA é S_n = n(a₁ + a_n)/2, ou S_n = n[2a₁ + (n - 1)d]/2. Exemplo: a soma dos números de 1 a 100 é 100·(1 + 100)/2 = 5 050. Em problemas de juros simples, o montante cresce em PA ao longo dos períodos, porque o juro é sempre calculado sobre o capital inicial.\n\nUma **progressão geométrica (PG)** é uma sequência em que cada termo é obtido multiplicando o anterior por uma constante q, a razão: a_n = a₁·q^(n - 1). Se a₁ > 0 e q > 1, é crescente; se 0 < q < 1, decrescente; se q = 1, constante; se q < 0, os sinais se alternam. Entre termos positivos, o termo médio é a média geométrica: b = √(a·c). Exemplo: a₁ = 2 e q = 3 dão a₅ = 2·3⁴ = 162.\n\nA **soma dos n primeiros termos** de uma PG é S_n = a₁(qⁿ - 1)/(q - 1) para q ≠ 1. Se q = 1, então S_n = n·a₁. Exemplo: em 2 + 6 + 18 + 54, com n = 4 e q = 3, S₄ = 2(3⁴ - 1)/(3 - 1) = 2·80/2 = 80. Quando |q| < 1 e a PG é infinita, os termos tendem a zero e a soma converge para S∞ = a₁/(1 - q). Exemplo: 1 + 1/2 + 1/4 + ... tem S∞ = 1/(1 - 1/2) = 2.\n\nAs progressões modelam **juros compostos**, crescimento populacional e depreciação. Juros compostos de taxa i por período produzem montante M = P(1 + i)^t: os montantes formam uma PG de razão 1 + i. Exemplo: R$ 1 000,00 a 10% ao mês por 3 meses dão M = 1000·(1,10)³ = R$ 1 331,00. Já a depreciação de 20% ao ano usa q = 0,8. Compare: juros simples geram PA (crescimento linear); juros compostos geram PG (crescimento exponencial), e por isso a diferença cresce com o tempo.",
    keyPoints: [
      "PA: a_n = a₁ + (n - 1)d e S_n = n(a₁ + a_n)/2.",
      "PG: a_n = a₁·q^(n - 1) e S_n = a₁(qⁿ - 1)/(q - 1), para q ≠ 1.",
      "PG infinita converge para S∞ = a₁/(1 - q) quando |q| < 1.",
      "Juros simples crescem como PA; juros compostos, como PG de razão 1 + i.",
      "Montante composto: M = P(1 + i)^t."
    ],
    tags: ["Progressões", "PA", "PG", "Matemática Financeira"]
  });

  data.summaries.push({
    id: "mat-combinatoria-probabilidade",
    subjectId: "matematica",
    title: "Análise combinatória e probabilidade: contagem e eventos",
    body: "O **princípio multiplicativo** diz que, se uma decisão pode ser tomada em etapas independentes, com p₁, p₂, ..., pₖ opções em cada uma, o total de possibilidades é p₁·p₂·...·pₖ. Exemplo: escolher uma camiseta entre 3 e uma calça entre 4 dá 3·4 = 12 combinações. Esse princípio é a base da análise combinatória e vale mesmo quando as etapas são diferentes entre si.\n\nUma **permutação** organiza todos os n elementos de um conjunto, sem repetir: Pₙ = n! = n(n - 1)···2·1, com 0! = 1. Se houver elementos repetidos, divide-se pelas permutações de cada repetição: por exemplo, a palavra ARARA tem 5!/(3!·2!) = 10 anagramas. Já um **arranjo** escolhe e ordena p elementos distintos entre n: A(n, p) = n!/(n - p)!. Uma **combinação** escolhe p elementos sem considerar a ordem: C(n, p) = n!/[p!(n - p)!]. Exemplo: entre 5 pessoas, escolher 2 para uma comissão dá C(5, 2) = 10; se as duas tiverem cargos diferentes, há A(5, 2) = 20 possibilidades.\n\nNa **probabilidade clássica**, com resultados igualmente prováveis, P(A) = número de casos favoráveis / número de casos possíveis, sempre entre 0 e 1. O **evento complementar** tem P(Aᶜ) = 1 - P(A). Exemplo: ao lançar um dado honesto, P(face par) = 3/6 = 1/2 e P(não sair 6) = 5/6. Quando os casos não são equiprováveis, é preciso usar as probabilidades de cada resultado ou dados experimentais.\n\nPara a **união** de dois eventos, P(A ∪ B) = P(A) + P(B) - P(A ∩ B), pois a interseção é contada duas vezes. Se A e B são **mutuamente exclusivos**, P(A ∩ B) = 0 e basta somar. Exemplo: no dado, A = {2, 4, 6} e B = {5, 6}; P(A ∪ B) = 1/2 + 1/3 - 1/6 = 2/3, pois a interseção é {6}. A **probabilidade condicional** é P(A|B) = P(A ∩ B)/P(B), com P(B) > 0, e representa a chance de A sabendo que B ocorreu.\n\nDois eventos são **independentes** quando a ocorrência de um não altera a probabilidade do outro, o que equivale a P(A ∩ B) = P(A)·P(B); nesse caso P(A|B) = P(A). Atenção: independentes não significa mutuamente exclusivos. Exemplo: lançar duas moedas dá P(cara nas duas) = 1/2·1/2 = 1/4. Já em três lançamentos, a probabilidade de exatamente duas caras é C(3, 2)·(1/2)²·(1/2) = 3/8, usando a combinação para escolher quais lançamentos dão cara.",
    keyPoints: [
      "Princípio multiplicativo: multiplicam-se as opções de cada etapa.",
      "Permutação: Pₙ = n!; com repetição, divide-se pelos fatoriais das repetições.",
      "Arranjo considera ordem; combinação não: C(n, p) = n!/[p!(n - p)!].",
      "Probabilidade clássica: casos favoráveis / casos possíveis; complementar: 1 - P(A).",
      "União: P(A ∪ B) = P(A) + P(B) - P(A ∩ B).",
      "Condicional: P(A|B) = P(A ∩ B)/P(B); independentes: P(A ∩ B) = P(A)·P(B)."
    ],
    tags: ["Combinatória", "Probabilidade", "Contagem", "ENEM"]
  });

  /* ============================= PROGRAMAÇÃO ============================= */

  data.summaries.push({
    id: "prog-estruturas-dados",
    subjectId: "programacao",
    title: "Estruturas de dados: listas, pilhas, filas, mapas e buscas",
    body: "**Listas e arrays** guardam vários valores em sequência e permitem acesso por índice. Em Python, uma list é dinâmica: cresce e diminui conforme a necessidade, e operações no fim, como append() e pop(), são rápidas. Em JavaScript, arrays também são dinâmicos e indexados a partir do zero. O acesso a um índice, como lista[3], custa O(1); já procurar um valor sem ordenação percorre a lista inteira, O(n). Exemplo em Python: notas = [7, 8, 10]; notas.append(9) acrescenta 9 ao final.\n\nUma **pilha (stack)** segue a regra LIFO (last in, first out): o último a entrar é o primeiro a sair. As operações são empilhar (push) e desempilhar (pop). Em Python, list.append() e list.pop() implementam uma pilha. Usa-se em desfazer ações, histórico de navegação e chamadas de funções. Exemplo: p = []; p.append(1); p.append(2); p.pop() devolve 2 e deixa [1].\n\nUma **fila (queue)** segue FIFO (first in, first out): o primeiro a entrar é o primeiro a sair. Em Python, collections.deque é indicado, com append() para entrar e popleft() para sair, ambos O(1); usar list.pop(0) funciona, mas desloca os elementos e custa O(n). Filas aparecem em atendimento bancário, buffers e processamento de tarefas em ordem de chegada. Exemplo: fila = deque([1, 2]); fila.append(3); fila.popleft() devolve 1.\n\n**Dicionários e mapas** associam uma chave a um valor, como um dicionário de língua. Em Python usa-se dict, com pares chave: valor; em JavaScript, Map ou objetos. A busca por chave tem custo médio O(1), porque tabelas hash calculam onde o par deve ficar; o pior caso é O(n), raro com boas funções de hash. Chaves em um mesmo dicionário são únicas. Exemplo: idade = {'Ana': 15, 'Bruno': 17}; idade['Ana'] = 16 atualiza o valor. Já um **conjunto (set)** guarda elementos únicos e serve para remover duplicatas e testar pertencimento em O(1) médio: set([1, 2, 2, 3]) resulta em {1, 2, 3}.\n\nNa **busca linear**, percorremos os elementos um a um até encontrar o valor procurado, o que custa O(n) no pior caso e funciona em qualquer lista. A **busca binária** é mais rápida, O(log n), mas exige uma lista ordenada: compara-se o valor com o elemento do meio e descarta-se metade da lista a cada passo. Exemplo em Python: em uma lista ordenada de 1 048 576 itens, a busca binária precisa de no máximo 20 comparações; a linear pode precisar de mais de um milhão.\n\nA escolha da **estrutura de dados** depende das operações mais frequentes. Listas servem para ordem e índice; pilhas e filas, para controlar a ordem de saída; dicionários, para associação e busca rápida por chave; conjuntos, para unicidade e pertencimento. Ordenar antes de buscar só compensa se houver muitas buscas. Em resumo: entenda o problema, veja qual operação se repete mais e escolha a estrutura que a torna barata, lembrando que velocidade extra geralmente consome mais memória.",
    keyPoints: [
      "Listas e arrays: acesso por índice O(1) e busca linear O(n).",
      "Pilha é LIFO; fila é FIFO; o deque do Python dá popleft em O(1).",
      "Dicionários guardam pares chave-valor e buscam em O(1) médio.",
      "Conjuntos (sets) eliminam duplicatas e testam pertencimento em O(1) médio.",
      "Busca binária é O(log n), mas exige dados ordenados."
    ],
    tags: ["Estruturas de Dados", "Python", "JavaScript", "Complexidade"]
  });

  data.summaries.push({
    id: "prog-complexidade",
    subjectId: "programacao",
    title: "Complexidade de algoritmos: Big-O, laços e ordenação",
    body: "**Complexidade de algoritmos** mede como o tempo de execução e o espaço de memória crescem quando o tamanho da entrada, chamado n, aumenta. O tempo conta operações básicas; o espaço conta memória auxiliar. A notação **Big-O** descreve um limite superior assintótico: ignoram-se constantes e termos menores, pois o que importa é o crescimento para n grande. Dizer que um algoritmo é O(n) significa que seu tempo cresce, no máximo, proporcionalmente a n.\n\nAs classes mais comuns são **O(1)**, tempo constante (acessar lista[5]); **O(log n)**, tempo logarítmico (busca binária); **O(n)**, linear (percorrer uma lista); **O(n log n)**, típico de boas ordenações por comparação; e **O(n²)**, quadrático (dois laços aninhados sobre a mesma entrada). Exemplo: para n = 1 000, O(n) faz cerca de mil passos, enquanto O(n²) faz cerca de um milhão. Para n = 1 000 000, O(log n) fica perto de 20 passos, O(n) em um milhão e O(n²) em um trilhão.\n\nPara analisar **laços**, olhe o código: um único for de 0 a n-1 é O(n); dois for aninhados, cada um de 0 a n-1, são O(n²), pois o corpo interno roda n·n vezes. Laços em sequência somam seus custos, e o maior termo domina: O(n) + O(n²) = O(n²). Já um laço que divide o problema pela metade a cada passo, como i = i * 2 enquanto i <= n, é O(log n).\n\nA **busca binária** é o exemplo clássico de O(log n): a cada comparação com o elemento do meio, metade das possibilidades é descartada, desde que a lista esteja ordenada. O número máximo de comparações é aproximadamente log₂ n. Em 10 000 elementos, são cerca de 14 comparações; em 1 000 000, cerca de 20. Por isso a ordenação e a busca binária são preferíveis à busca linear quando há muitas consultas.\n\nEntre os algoritmos de **ordenação simples**, bubble sort, selection sort e insertion sort comparam e movem elementos de forma local e costumam ser O(n²) no caso médio. O insertion sort tem um ponto forte: se a lista já está quase ordenada, aproxima-se de O(n). Já o **merge sort** divide a lista ao meio recursivamente, ordena as partes e intercala, garantindo O(n log n) em todos os casos, mas precisa de O(n) de memória auxiliar. O **quick sort** particiona em torno de um pivô e costuma ser muito rápido na prática, com média O(n log n) e pior caso O(n²), que pode ser mitigado com boa escolha de pivô.\n\nA complexidade importa quando os dados crescem. Em uma turma de 30 alunos, qualquer ordenação parece instantânea; em milhões de registros, O(n²) pode inviabilizar o programa, enquanto O(n log n) continua viável. A escolha também envolve **espaço**: um algoritmo pode ser mais rápido e gastar mais memória, ou ser mais lento e economizar memória. Em Python, sorted() e list.sort() usam o algoritmo Timsort, O(n log n), e são preferíveis a reinventar a ordenação no dia a dia.",
    keyPoints: [
      "Big-O descreve crescimento assintótico, ignorando constantes e termos menores.",
      "Ordem comum: O(1) < O(log n) < O(n) < O(n log n) < O(n²).",
      "Laços aninhados de tamanho n normalmente geram O(n²).",
      "Bubble, selection e insertion sort são O(n²) no caso médio.",
      "Merge sort é O(n log n) e usa O(n) de memória; quick sort tem média O(n log n) e pior caso O(n²)."
    ],
    tags: ["Complexidade", "Big-O", "Ordenação", "Algoritmos"]
  });

  data.summaries.push({
    id: "prog-orientacao-objetos",
    subjectId: "programacao",
    title: "Orientação a objetos: classes, encapsulamento e polimorfismo",
    body: "Na **orientação a objetos (POO)**, uma **classe** é um molde que define atributos (dados) e métodos (comportamentos), e um **objeto** é uma instância concreta dessa classe, com seus próprios valores. Exemplo em Python: class Conta: define os atributos titular e saldo e os métodos depositar() e sacar(). Ao criar c = Conta('Ana', 100), c é um objeto com atributos próprios; outra conta pode ter outros valores. Em JavaScript, usa-se class Conta { ... } e new Conta(...).\n\nO **construtor** é o método executado ao criar um objeto, responsável por inicializar seus atributos. Em Python chama-se __init__(self, ...); em JavaScript, constructor(...). O parâmetro self, em Python, referencia o próprio objeto, e this faz papel semelhante em JavaScript. Exemplo: def __init__(self, titular, saldo=0): self.titular = titular; self.saldo = saldo. Sem inicializar corretamente, atributos podem ficar indefinidos e gerar erros nos métodos.\n\nO **encapsulamento** protege o estado interno do objeto e expõe apenas uma interface segura. Em Python, usa-se uma convenção com _ ou __ no início do nome (por exemplo, _saldo) e métodos como depositar() que validam o valor; em JavaScript moderno, #saldo cria campos realmente privados. Assim, impede-se que alguém altere o saldo diretamente para um valor inválido. O encapsulamento não esconde por desconfiança: ele garante que regras, como não sacar mais do que o saldo, sejam sempre respeitadas.\n\nA **herança** permite criar uma classe nova reaproveitando atributos e métodos de outra, formando uma relação “é um”. Exemplo: class ContaPoupanca(Conta) herda de Conta e pode acrescentar render_juros(); em JavaScript, class ContaPoupanca extends Conta e super(...) chama o construtor da mãe. A classe filha pode sobrescrever métodos para mudar o comportamento. Já a **composição** ocorre quando um objeto contém outro, uma relação “tem um”: Pedido tem uma lista de Itens ou Cliente; em vez de herdar, o objeto delega funções ao componente.\n\nO **polimorfismo** é a capacidade de tratar objetos de classes diferentes por meio de uma mesma interface, fazendo cada um responder do seu jeito. Se Conta e ContaPoupanca têm o método extrato(), uma função que recebe qualquer conta pode chamar conta.extrato() sem saber a classe exata. Em Python, isso ocorre naturalmente (“duck typing”): se o objeto tem o método esperado, ele funciona. Em JavaScript, também vale a ideia de interface comum; o importante é que o método exista e cumpra o papel esperado.\n\nNa prática, use **herança** quando a relação for realmente “é um” e houver compartilhamento claro de comportamento; prefira **composição** quando um objeto apenas usa outro. Comece com classes pequenas, com uma responsabilidade principal cada, atributos privados e métodos que mantenham o objeto em estado válido. Exemplo completo em Python: uma classe Conta protege _saldo, valida saques e oferece extrato(); uma ContaPoupanca herda Conta e adiciona o rendimento. Esse desenho facilita testar, corrigir e estender o sistema.",
    keyPoints: [
      "Classe é o molde; objeto é uma instância com atributos e métodos próprios.",
      "Construtor (__init__ no Python, constructor no JS) inicializa o objeto.",
      "Encapsulamento protege atributos e valida alterações pelos métodos.",
      "Herança representa “é um”; composição representa “tem um”.",
      "Polimorfismo: objetos diferentes respondem ao mesmo método de formas próprias."
    ],
    tags: ["Orientação a Objetos", "Python", "JavaScript", "POO"]
  });

  data.summaries.push({
    id: "prog-web-html-css-dom",
    subjectId: "programacao",
    title: "Web: HTML, CSS, DOM e eventos com JavaScript",
    body: "A **web** funciona em um modelo cliente-servidor: o navegador (cliente) envia uma requisição HTTP/HTTPS ao servidor, que responde com arquivos como HTML, CSS, JavaScript, imagens e dados. O navegador interpreta o HTML para montar a estrutura, aplica o CSS para o visual e executa o JavaScript para comportamentos. Uma página estática não precisa de servidor próprio: os arquivos podem ser hospedados em serviços como o GitHub Pages.\n\nO **HTML** descreve a estrutura e o significado do conteúdo. Um documento começa com <!DOCTYPE html>, tem <html>, <head> (metadados, título, link para CSS) e <body> (conteúdo visível). Tags semânticas como <header>, <main>, <section>, <article> e <footer> organizam a página e ajudam leitores de tela e buscadores. Elementos como <h1>, <p>, <ul>, <img> (com alt) e <a href='...'> cumprem papéis específicos, e atributos ampliam a informação da tag.\n\nO **CSS** controla a apresentação. Os seletores escolhem elementos: p (todos os parágrafos), .destaque (classe), #menu (id) e article p (parágrafo dentro de article). A **cascata** define quem vence quando há regras conflitantes: origem e importância, especificidade (id > classe > elemento) e ordem, pois a regra posterior vence em empate. Exemplo: p {color: #333;} e .destaque {color: #b00;} aplicam vermelho a um parágrafo com class='destaque', por a classe ter maior especificidade.\n\nNo **box model**, cada elemento é uma caixa com conteúdo, padding (espaço interno), border (borda) e margin (espaço externo). Por padrão, width e height valem para o conteúdo; com * {box-sizing: border-box;}, passam a incluir padding e borda, o que facilita o layout. Elementos block ocupam a linha inteira; inline ficam no fluxo do texto. Flexbox (display: flex) e CSS Grid organizam itens em linhas e colunas com espaçamento e alinhamento.\n\nPara **responsividade**, inclui-se <meta name='viewport' content='width=device-width, initial-scale=1'> no head, usam-se unidades relativas (%, rem, vw) e media queries, como @media (max-width: 600px) { ... }, para adaptar o layout a telas pequenas. A abordagem mobile-first escreve primeiro o estilo para celular e depois amplia para telas maiores. Testar em larguras diferentes evita conteúdo cortado, texto pequeno demais e botões difíceis de tocar.\n\nO **DOM** é a árvore de objetos que o navegador cria a partir do HTML; o JavaScript pode ler e alterar essa árvore. document.querySelector('.botao') seleciona o primeiro elemento que casa com o seletor; textContent altera o texto, classList altera classes e addEventListener('click', função) registra eventos. Exemplo: const botao = document.querySelector('#somar'); const saida = document.querySelector('#total'); let total = 0; botao.addEventListener('click', () => { total++; saida.textContent = total; });. Coloque o script com defer ou antes de </body> para garantir que os elementos já existam.",
    keyPoints: [
      "Web: o navegador cliente envia requisição HTTP e recebe HTML, CSS e JS do servidor.",
      "HTML estrutura e dá significado; CSS apresenta; JavaScript adiciona comportamento.",
      "Cascata: especificidade e ordem decidem conflitos; id vence classe, que vence tag.",
      "Box model: conteúdo, padding, border e margin; border-box inclui padding e borda na largura.",
      "DOM é a árvore de elementos; eventos são tratados com addEventListener.",
      "Responsividade usa viewport, unidades relativas e media queries."
    ],
    tags: ["Desenvolvimento Web", "HTML", "CSS", "JavaScript", "DOM"]
  });

  data.summaries.push({
    id: "prog-git-terminal",
    subjectId: "programacao",
    title: "Terminal e Git: comandos, commits, branches e GitHub",
    body: "O **terminal** é uma interface de texto para controlar o computador por comandos. No Windows, usa-se PowerShell, Prompt de Comando ou Git Bash; no macOS e Linux, usa-se o Terminal. A noção de **diretório atual** é essencial: pwd mostra onde você está (no PowerShell, Get-Location), ls ou dir lista arquivos, cd pasta entra nela, cd .. volta ao diretório pai e cd ~ vai para a pasta do usuário. Caminhos absolutos partem da raiz (C:/Users/Ana ou /home/ana); caminhos relativos partem do diretório atual (./projetos ou ../pai).\n\nO **Git** é um sistema de controle de versão que registra a história do projeto em commits, enquanto o **GitHub** é um site que hospeda repositórios Git na nuvem. Para começar um repositório local, entre na pasta do projeto e rode git init. O fluxo básico é: git status para ver o que mudou; git add arquivo (ou git add .) para colocar alterações na área de staging; git commit -m 'mensagem' para gravar um commit. Antes, configure sua identidade com git config --global user.name 'Seu Nome' e git config --global user.email 'seu@email.com'.\n\nUm **commit** é uma fotografia do projeto naquele momento, com autor, data, mensagem e identificador. git log mostra o histórico e git diff mostra diferenças antes de commitar. O arquivo .gitignore lista o que não deve entrar no repositório, como pastas de dependências, arquivos temporários e arquivos .env com senhas. Nunca coloque tokens, senhas ou dados pessoais em commits: mesmo apagados depois, podem permanecer no histórico.\n\n**Branches** permitem trabalhar em uma linha paralela sem mexer na principal. git branch lista ramos; git switch -c nova-branch (ou git checkout -b) cria e entra em um; git switch main volta ao ramo principal. Para juntar, vá para o ramo de destino e rode git merge nova-branch. Se duas alterações mexerem na mesma linha, surge um conflito: o Git marca as partes com <<<<<<<, ======= e >>>>>>>; edite o arquivo escolhendo o resultado, rode git add e conclua com git commit.\n\nPara **enviar ao GitHub**, crie um repositório vazio no site, adicione o remoto com git remote add origin URL, envie a branch com git push -u origin main e, nas próximas vezes, basta git push. Para baixar mudanças use git pull; para copiar um repositório existente, git clone URL. Em equipe, o ciclo comum é git pull antes de começar, commits pequenos e push frequente. Não grave credenciais em arquivos nem em URLs de repositório.\n\nUm bom **commit** é pequeno, focado em uma mudança e tem mensagem clara no presente: 'Corrige validação do formulário' ou 'Adiciona botão de voltar', em vez de 'coisas' ou 'atualizações'. Se possível, separe mudanças de comportamento, estilo e documentação em commits diferentes. Comandos úteis no dia a dia: git restore para descartar alterações locais, git stash para guardar temporariamente o trabalho e git log --oneline para ver o histórico resumido. Praticar esse fluxo em um projeto pequeno torna o Git natural.",
    keyPoints: [
      "Terminal: pwd mostra o diretório, ls lista, cd navega e mkdir cria pasta.",
      "Git é controle de versão local; GitHub hospeda repositórios.",
      "Fluxo: git status, git add e git commit; commit é uma fotografia do projeto.",
      "Branches isolam trabalho e git merge integra; conflitos são resolvidos à mão e commitados.",
      "git push envia commits; git pull baixa e integra; git clone copia um repositório.",
      "Commits devem ser pequenos e ter mensagens claras; nunca grave senhas ou tokens."
    ],
    tags: ["Git", "Terminal", "GitHub", "Versionamento"]
  });

  data.summaries.push({
    id: "prog-sql-dados",
    subjectId: "programacao",
    title: "Banco de dados relacional e SQL básico",
    body: "Um **banco de dados relacional** organiza dados em tabelas, formadas por linhas (registros) e colunas (campos). Cada tabela deve ter uma **chave primária**: uma coluna ou conjunto de colunas que identifica cada linha de forma única, como id em alunos. Uma **chave estrangeira** é uma coluna que referencia a chave primária de outra tabela, como turma_id em alunos apontando para turmas.id; isso cria relações e evita dados soltos. O **SQL** é a linguagem padrão para consultar e modificar esses bancos, e SGBDs populares incluem PostgreSQL, MySQL, SQLite e SQL Server.\n\nPara **consultar**, usa-se SELECT. A cláusula WHERE filtra linhas antes de qualquer agrupamento; ORDER BY ordena o resultado (ASC crescente, padrão, e DESC decrescente); LIMIT restringe a quantidade de linhas. Exemplo: SELECT nome, nota FROM alunos WHERE nota >= 7 ORDER BY nota DESC; lista os aprovados do maior para o menor. Condições combinam com AND, OR e NOT; LIKE busca padrões com % (qualquer sequência) e _ (um caractere); BETWEEN e IN simplificam intervalos e listas; IS NULL testa ausência de valor. Strings em SQL usam aspas simples.\n\nAs **funções de agregação** resumem várias linhas: COUNT conta, SUM soma, AVG calcula a média, MIN e MAX acham extremos. Com GROUP BY, agrupam-se linhas com o mesmo valor e calcula-se um resultado por grupo. Exemplo: SELECT turma_id, AVG(nota) AS media FROM alunos GROUP BY turma_id; mostra a média de cada turma. O filtro sobre grupos é HAVING, e não WHERE: para exibir só médias acima de 8, acrescenta-se HAVING AVG(nota) > 8. WHERE filtra antes de agrupar; HAVING, depois.\n\nO **JOIN** combina linhas de duas tabelas por uma condição ON. O INNER JOIN retorna apenas as linhas que têm correspondência nas duas tabelas; o LEFT JOIN mantém todas as linhas da tabela da esquerda, preenchendo com NULL quando não há correspondência. Exemplo: SELECT alunos.nome, turmas.nome AS turma FROM alunos JOIN turmas ON alunos.turma_id = turmas.id; lista alunos com o nome de sua turma. Para incluir alunos ainda sem turma, troque JOIN por LEFT JOIN. Sem ON, um CROSS JOIN forma o produto cartesiano, geralmente não desejado.\n\nPara **alterar dados**, usam-se INSERT, UPDATE e DELETE. INSERT INTO alunos (nome, nota) VALUES ('Ana', 8.5); cria uma linha. UPDATE alunos SET nota = 9 WHERE id = 1; altera apenas a linha indicada. DELETE FROM alunos WHERE id = 2; apaga apenas aquela linha. Cuidado: sem WHERE, UPDATE e DELETE atingem todas as linhas da tabela. Em aplicações, use consultas parametrizadas em vez de montar SQL com texto do usuário, para evitar ataques de injeção de SQL.\n\nUm **exemplo prático**: loja com tabelas clientes(id, nome) e pedidos(id, cliente_id, valor). Para o total gasto por cliente: SELECT clientes.nome, SUM(pedidos.valor) AS total FROM clientes LEFT JOIN pedidos ON pedidos.cliente_id = clientes.id GROUP BY clientes.nome;. A chave estrangeira cliente_id liga cada pedido ao seu cliente, e SUM calcula o total. Se um cliente não tem pedidos, o LEFT JOIN seguido de COALESCE(SUM(pedidos.valor), 0) evita deixá-lo de fora e mostra zero. Esse conjunto de comandos cobre a maior parte do uso cotidiano de SQL.",
    keyPoints: [
      "Tabelas têm linhas e colunas; chave primária identifica linhas e estrangeira liga tabelas.",
      "SELECT filtra com WHERE, ordena com ORDER BY e limita com LIMIT.",
      "GROUP BY + COUNT/SUM/AVG/MIN/MAX resumem grupos; HAVING filtra grupos.",
      "INNER JOIN só traz correspondências; LEFT JOIN mantém a tabela da esquerda.",
      "INSERT cria, UPDATE altera e DELETE apaga linhas; sem WHERE, UPDATE/DELETE afetam a tabela toda."
    ],
    tags: ["SQL", "Banco de Dados", "Tabelas", "Consultas"]
  });

  /* ============================= DECKS ============================= */

  data.decks.push({
    id: "deck-mat-geometria-trigo",
    subjectId: "matematica",
    title: "Geometria Plana, Espacial, Trigonometria e Analítica — Flashcards",
    cards: [
      { front: "Qual a soma dos ângulos internos e o número de diagonais de um polígono convexo de n lados?", back: "Soma interna = (n - 2) · 180°; diagonais = n(n - 3)/2. A soma dos ângulos externos é sempre 360°." },
      { front: "Em triângulos semelhantes com razão de semelhança k, como ficam perímetro e área?", back: "O perímetro multiplica por k e a área por k². Exemplo: k = 3 torna a área 9 vezes maior." },
      { front: "Enuncie o Teorema de Pitágoras e dê um exemplo de terno pitagórico.", back: "Em triângulo retângulo, a² = b² + c², com a como hipotenusa. Exemplo: 6² + 8² = 10², então o terno é 6-8-10." },
      { front: "Quais são as fórmulas das áreas do triângulo e do trapézio?", back: "Triângulo: A = b·h/2. Trapézio: A = (B + b)·h/2, em que B e b são as bases." },
      { front: "Qual a área de um setor circular de ângulo central α em uma circunferência de raio r?", back: "A_setor = (α/360°) · πr²; o comprimento do arco é (α/360°) · 2πr. Para α = 90°, o setor é 1/4 do círculo." },
      { front: "Como se calculam os volumes de prisma, cilindro, pirâmide e cone?", back: "Prisma: V = A_b·h; cilindro: V = πr²h; pirâmide: V = A_b·h/3; cone: V = πr²h/3. No cone, g² = r² + h² e a área lateral é πrg." },
      { front: "Quais são a área e o volume de uma esfera de raio r?", back: "A = 4πr² e V = (4/3)πr³. Exemplo: r = 3 cm dá A = 36π cm² e V = 36π cm³." },
      { front: "Se um sólido é ampliado por um fator k, o que acontece com áreas e volumes?", back: "Áreas multiplicam por k² e volumes por k³. Dobrar as dimensões multiplica a área por 4 e o volume por 8." },
      { front: "Defina seno, cosseno e tangente em um triângulo retângulo e relacione-os.", back: "sen θ = oposto/hipotenusa; cos θ = adjacente/hipotenusa; tan θ = oposto/adjacente. Valem sen²θ + cos²θ = 1 e tan θ = sen θ/cos θ." },
      { front: "Quais são os valores de seno, cosseno e tangente para 30°, 45° e 60°?", back: "Na ordem sen, cos, tan: 30° = 1/2, √3/2, √3/3; 45° = √2/2, √2/2, 1; 60° = √3/2, 1/2, √3." },
      { front: "Quando usar a Lei dos Senos e a Lei dos Cossenos?", back: "Lei dos Senos: a/sen A = b/sen B = c/sen C, útil com lados e ângulos opostos. Lei dos Cossenos: a² = b² + c² - 2bc·cos A, útil com dois lados e o ângulo entre eles ou os três lados." },
      { front: "Como calcular distância entre dois pontos e ponto médio no plano cartesiano?", back: "d = √[(x₂ - x₁)² + (y₂ - y₁)²] e M = ((x₁ + x₂)/2, (y₁ + y₂)/2). Exemplo: (1, 2) e (4, 6) dão d = 5 e M = (2,5; 4)." },
      { front: "Como obter o coeficiente angular de uma reta e reconhecer retas paralelas e perpendiculares?", back: "m = (y₂ - y₁)/(x₂ - x₁) = tan θ. Paralelas têm m₁ = m₂; perpendiculares têm m₁·m₂ = -1. Reta vertical não tem coeficiente angular finito." },
      { front: "Qual a equação da circunferência de centro (a, b) e raio r, e como reconhecer centro e raio?", back: "(x - a)² + (y - b)² = r². Em (x - 2)² + (y + 3)² = 25, o centro é (2, -3) e o raio é 5." }
    ]
  });

  data.decks.push({
    id: "deck-mat-progressoes-combinatoria",
    subjectId: "matematica",
    title: "Progressões, Combinatória e Probabilidade — Flashcards",
    cards: [
      { front: "Qual é a fórmula do termo geral de uma PA?", back: "a_n = a₁ + (n - 1)d, em que d é a razão. Exemplo: a₁ = 3 e d = 4 dão a₁₀ = 3 + 9·4 = 39." },
      { front: "Como calcular a soma dos n primeiros termos de uma PA?", back: "S_n = n(a₁ + a_n)/2, ou S_n = n[2a₁ + (n - 1)d]/2. Exemplo: 1 + 2 + ... + 100 = 100·101/2 = 5 050." },
      { front: "Qual é a fórmula do termo geral de uma PG?", back: "a_n = a₁·q^(n - 1), em que q é a razão. Exemplo: a₁ = 2 e q = 3 dão a₅ = 2·3⁴ = 162." },
      { front: "Como calcular a soma dos n primeiros termos de uma PG?", back: "Para q ≠ 1, S_n = a₁(qⁿ - 1)/(q - 1). Se q = 1, então S_n = n·a₁." },
      { front: "Quando a soma de uma PG infinita converge e qual é a fórmula?", back: "Quando |q| < 1, os termos tendem a zero e S∞ = a₁/(1 - q). Exemplo: 1 + 1/2 + 1/4 + ... = 2." },
      { front: "Por que juros compostos formam uma PG e como calcular o montante?", back: "M = P(1 + i)^t; os montantes sucessivos têm razão 1 + i. Exemplo: R$ 1 000 a 10% ao mês por 2 meses dão R$ 1 210,00." },
      { front: "O que diz o princípio multiplicativo da contagem?", back: "Se há p₁ opções na primeira etapa, p₂ na segunda e assim por diante, o total é p₁·p₂·...·pₖ. Exemplo: 3 camisetas e 4 calças dão 12 combinações." },
      { front: "Qual a diferença entre permutação simples e permutação com repetição?", back: "Sem repetição, Pₙ = n!. Com repetições de a, b, ..., divide-se por a!·b!·...; por exemplo, ARARA tem 5!/(3!·2!) = 10 anagramas." },
      { front: "Qual a diferença entre arranjo e combinação, e quais são as fórmulas?", back: "Arranjo ordena p elementos escolhidos entre n: A(n, p) = n!/(n - p)!. Combinação não considera ordem: C(n, p) = n!/[p!(n - p)!]." },
      { front: "De quantas formas escolher 3 alunos entre 6, sem cargos definidos?", back: "C(6, 3) = 6!/(3!·3!) = 20. Se os 3 tivessem cargos diferentes, seria A(6, 3) = 6·5·4 = 120." },
      { front: "Como se calcula a probabilidade clássica e a probabilidade do evento complementar?", back: "P(A) = casos favoráveis / casos possíveis, com resultados equiprováveis; P(Aᶜ) = 1 - P(A). Exemplo: no dado, P(par) = 1/2 e P(não sair 6) = 5/6." },
      { front: "Qual a fórmula da probabilidade da união de dois eventos?", back: "P(A ∪ B) = P(A) + P(B) - P(A ∩ B). Se A e B são mutuamente exclusivos, a interseção é vazia e basta somar P(A) + P(B)." },
      { front: "O que é probabilidade condicional e qual é a fórmula?", back: "É a probabilidade de A sabendo que B ocorreu: P(A|B) = P(A ∩ B)/P(B), com P(B) > 0." },
      { front: "O que significa independência entre eventos e qual é a fórmula?", back: "A ocorrência de um não altera a probabilidade do outro: P(A ∩ B) = P(A)·P(B). Exemplo: duas moedas dão P(cara nas duas) = 1/2·1/2 = 1/4." }
    ]
  });

  data.decks.push({
    id: "deck-prog-estruturas-complexidade",
    subjectId: "programacao",
    title: "Estruturas de Dados e Complexidade — Flashcards",
    cards: [
      { front: "Como funciona uma lista (array) e qual é o custo de acessar um índice?", back: "Guarda valores em sequência, indexados a partir do zero. O acesso por índice é O(1); buscar um valor sem ordenação é O(n)." },
      { front: "O que é uma pilha (stack) e em que situações ela é usada?", back: "Estrutura LIFO: o último a entrar é o primeiro a sair. Usa-se em desfazer ações, histórico e chamadas de funções; em Python, list.append() e list.pop()." },
      { front: "O que é uma fila (queue) e qual estrutura do Python a implementa com eficiência?", back: "Estrutura FIFO: o primeiro a entrar é o primeiro a sair. collections.deque com append() e popleft() faz ambas as operações em O(1)." },
      { front: "Para que serve um dicionário (dict/Map) e qual é a complexidade média da busca por chave?", back: "Associa chaves únicas a valores. A busca por chave é O(1) médio, pois usa tabela hash; o pior caso é O(n)." },
      { front: "Para que serve um conjunto (set)?", back: "Guarda elementos únicos, sem repetição, e permite testar pertencimento em O(1) médio. Também é usado para remover duplicatas de uma coleção." },
      { front: "Qual a diferença de custo entre busca linear e busca binária?", back: "A busca linear percorre os elementos um a um, O(n), e funciona em qualquer lista. A busca binária descarta metade a cada passo, O(log n), mas exige lista ordenada." },
      { front: "Por que usar list.pop(0) como fila é ruim em listas Python comuns?", back: "Porque remover o primeiro elemento desloca todos os demais para a esquerda, custando O(n). O deque remove a ponta esquerda com popleft(), em O(1)." },
      { front: "O que a notação Big-O representa?", back: "Um limite superior para o crescimento do tempo ou espaço conforme o tamanho n da entrada aumenta. Ignoram-se constantes e termos menores." },
      { front: "Ordene do menor para o maior crescimento: O(n²), O(1), O(n log n), O(log n), O(n).", back: "O(1) < O(log n) < O(n) < O(n log n) < O(n²). Para n grande, a diferença entre essas classes é decisiva." },
      { front: "Qual a complexidade de dois laços for aninhados, cada um percorrendo n elementos?", back: "O(n²), pois o corpo interno executa n vezes para cada uma das n iterações externas. Já laços em sequência têm custos somados e dominados pelo maior termo." },
      { front: "Qual a complexidade de bubble sort, selection sort e insertion sort no caso médio?", back: "O(n²). O insertion sort se aproxima de O(n) quando a lista já está quase ordenada." },
      { front: "Qual a complexidade e o ponto fraco do merge sort?", back: "O(n log n) em todos os casos, pois divide a lista ao meio e intercala as partes ordenadas. Precisa de O(n) de memória auxiliar." },
      { front: "Qual a complexidade média e a do pior caso do quick sort?", back: "Média O(n log n); pior caso O(n²), quando a escolha de pivô gera partições muito desequilibradas. Um bom pivô ou embaralhar a lista reduz esse risco." },
      { front: "Por que a complexidade assintótica importa na prática?", back: "Porque para n pequeno qualquer algoritmo parece rápido, mas para milhões de dados O(n²) pode travar o programa. Também é preciso considerar o espaço extra: rapidez pode custar memória." }
    ]
  });

  data.decks.push({
    id: "deck-prog-oo-web-dados",
    subjectId: "programacao",
    title: "POO, Web, Git e SQL — Flashcards",
    cards: [
      { front: "Qual a diferença entre classe e objeto em orientação a objetos?", back: "A classe é o molde que define atributos e métodos; o objeto é uma instância concreta, criada pelo construtor, com valores próprios." },
      { front: "O que é encapsulamento e como ele aparece em Python e JavaScript?", back: "É proteger o estado interno do objeto e validar alterações pelos métodos. Em Python usa-se a convenção _atributo ou __atributo; em JavaScript, campos #privados." },
      { front: "O que é herança e quando ela faz sentido?", back: "É quando uma classe reaproveita atributos e métodos de outra, formando uma relação “é um”. Exemplo: ContaPoupanca herda de Conta e pode sobrescrever métodos." },
      { front: "O que é composição e qual sua diferença em relação à herança?", back: "É quando um objeto contém outro, uma relação “tem um”. Exemplo: Pedido tem Itens ou um Cliente; em vez de herdar, delega funções ao componente." },
      { front: "O que é polimorfismo?", back: "É a capacidade de objetos de classes diferentes responderem ao mesmo método cada um do seu jeito. Uma função pode chamar conta.extrato() sem saber se a conta é comum ou poupança." },
      { front: "Como funciona a web e quais são os papéis de HTML, CSS e JavaScript?", back: "O navegador envia uma requisição HTTP ao servidor e recebe arquivos. O HTML estrutura o conteúdo, o CSS cuida da apresentação e o JavaScript adiciona comportamento." },
      { front: "Como funciona a cascata do CSS na disputa entre regras?", back: "Valem origem e importância, depois especificidade (id > classe > tag) e, em empate, a regra declarada por último. Exemplo: .destaque vence p." },
      { front: "Quais são as camadas do box model e para que serve box-sizing: border-box?", back: "Conteúdo, padding, border e margin. Com border-box, width e height incluem conteúdo, padding e borda, facilitando o layout." },
      { front: "O que é necessário para deixar uma página responsiva?", back: "Declarar o viewport no HTML, usar unidades relativas e media queries para adaptar o layout, testando em telas de larguras diferentes. A abordagem mobile-first começa pelo celular." },
      { front: "O que é o DOM e como o JavaScript reage a cliques?", back: "É a árvore de objetos criada pelo navegador a partir do HTML. O JavaScript seleciona elementos com querySelector() e registra eventos com addEventListener()." },
      { front: "Qual é o fluxo básico para versionar um projeto com Git local?", back: "git init na pasta; git status para conferir; git add para preparar; git commit -m 'mensagem' para registrar. O commit é uma fotografia do projeto naquele momento." },
      { front: "Como funcionam branches, merge e o envio para o GitHub?", back: "git switch -c nova-branch cria um ramo paralelo; git merge integra outro ramo ao atual. git push envia commits ao remoto e git pull baixa e integra mudanças." },
      { front: "No SQL, qual a diferença entre WHERE, GROUP BY e HAVING?", back: "WHERE filtra linhas antes do agrupamento; GROUP BY reúne linhas com o mesmo valor; HAVING filtra os grupos depois das funções de agregação, como AVG ou SUM." },
      { front: "Diferencie INNER JOIN e LEFT JOIN e explique como alterar ou apagar linhas com segurança.", back: "INNER JOIN só traz linhas com correspondência nas duas tabelas; LEFT JOIN mantém todas as linhas da esquerda, com NULL quando não há par. UPDATE e DELETE devem sempre ter WHERE para não atingir a tabela inteira." }
    ]
  });

  /* ============================= QUIZZES ============================= */

  data.quizzes.push({
    id: "quiz-mat-geometria-trigo",
    subjectId: "matematica",
    title: "Geometria Plana, Espacial, Trigonometria e Analítica — Quiz",
    questions: [
      {
        prompt: "Uma quadra retangular tem 6 m de largura por 8 m de comprimento. Uma pessoa quer atravessá-la exatamente pela diagonal. Quantos metros ela percorre?",
        options: ["7 m", "12 m", "10 m", "14 m"],
        answer: 2,
        explanation: "A diagonal é a hipotenusa do triângulo retângulo de catetos 6 e 8: d² = 6² + 8² = 100, logo d = 10 m. A alternativa 14 m viria de somar 6 + 8, o que superestima o percurso; a diagonal é sempre menor que a soma dos lados."
      },
      {
        prompt: "A soma dos ângulos internos de um hexágono convexo é:",
        options: ["720°", "540°", "900°", "360°"],
        answer: 0,
        explanation: "Para n = 6, S = (n - 2)·180° = 4·180° = 720°. A alternativa 540° corresponde a (5 - 2)·180°, ou seja, a um pentágono, não a um hexágono."
      },
      {
        prompt: "Um cubo de aresta 4 cm tem volume igual a:",
        options: ["16 cm³", "48 cm³", "96 cm³", "64 cm³"],
        answer: 3,
        explanation: "O volume do cubo é a³ = 4³ = 64 cm³. A alternativa 96 cm³ corresponde à área total (6·4² = 96 cm²), que é medida em cm², não em cm³."
      },
      {
        prompt: "Um cone reto tem raio da base 3 cm e altura 4 cm. Qual é a área lateral desse cone?",
        options: ["12π cm²", "15π cm²", "24π cm²", "20π cm²"],
        answer: 1,
        explanation: "A geratriz é g = √(3² + 4²) = 5 cm, e a área lateral é πrg = π·3·5 = 15π cm². A alternativa 24π cm² é a área total, πr(r + g) = π·3·8, não apenas a lateral."
      },
      {
        prompt: "Qual é o valor da expressão sen 60° + cos 30°?",
        options: ["√3", "√3/2", "1", "2√3/3"],
        answer: 0,
        explanation: "Temos sen 60° = √3/2 e cos 30° = √3/2; somando, √3/2 + √3/2 = √3. A alternativa √3/2 é apenas o valor de cada termo, esquecendo a soma dos dois."
      },
      {
        prompt: "Em um triângulo, dois lados medem 5 cm e 7 cm e o ângulo entre eles mede 60°. Qual é a medida do terceiro lado?",
        options: ["8 cm", "√74 cm", "√39 cm", "6 cm"],
        answer: 2,
        explanation: "Pela Lei dos Cossenos: x² = 5² + 7² - 2·5·7·cos 60° = 25 + 49 - 35 = 39, logo x = √39 cm. A alternativa √74 cm ignora o termo do cosseno, como se o ângulo fosse 90°."
      },
      {
        prompt: "A reta que passa pelos pontos (1, 2) e (3, 8) tem coeficiente angular m e equação reduzida y = mx + n. Quais são m e n?",
        options: ["m = 2 e y = 2x", "m = 3 e y = 3x + 2", "m = 1/3 e y = x/3 + 5/3", "m = 3 e y = 3x - 1"],
        answer: 3,
        explanation: "m = (8 - 2)/(3 - 1) = 6/2 = 3; usando (1, 2), y - 2 = 3(x - 1), logo y = 3x - 1. A alternativa y = 3x + 2 usa o coeficiente angular correto, mas erra o coeficiente linear ao não substituir um ponto."
      },
      {
        prompt: "A circunferência de equação (x - 2)² + (y + 3)² = 25 tem centro e raio iguais a:",
        options: ["(2, 3) e 5", "(2, -3) e 5", "(-2, 3) e 25", "(2, -3) e 25"],
        answer: 1,
        explanation: "Na forma (x - a)² + (y - b)² = r², o centro é (a, b) e o raio é √r². Aqui, y + 3 = y - (-3), então o centro é (2, -3), e r = √25 = 5. A alternativa com raio 25 esquece de extrair a raiz quadrada."
      },
      {
        prompt: "Um triângulo tem lados 3 cm, 4 cm e 5 cm. Se ele for ampliado por um fator de escala 2, qual será seu novo perímetro e sua nova área?",
        options: ["24 cm e 12 cm²", "24 cm e 24 cm²", "12 cm e 24 cm²", "24 cm e 48 cm²"],
        answer: 1,
        explanation: "O perímetro original é 12 cm e a área é 3·4/2 = 6 cm² (triângulo retângulo). Com fator 2, o perímetro dobra para 24 cm e a área multiplica por 2² = 4, chegando a 24 cm². A alternativa 12 cm² esquece que a área cresce com o quadrado da razão."
      },
      {
        prompt: "Uma pizza circular tem 20 cm de raio. Qual é a área aproximada de uma fatia que corresponde a um setor de 90°? (Use π ≈ 3,14.)",
        options: ["314 cm²", "1 256 cm²", "628 cm²", "157 cm²"],
        answer: 0,
        explanation: "Um setor de 90° é 1/4 do círculo: A = (90/360)·π·20² = 100π ≈ 314 cm². A alternativa 1 256 cm² é a área do círculo inteiro (400π), sem dividir por 4."
      }
    ]
  });

  data.quizzes.push({
    id: "quiz-mat-progressoes-combinatoria",
    subjectId: "matematica",
    title: "Progressões, Combinatória e Probabilidade — Quiz",
    questions: [
      {
        prompt: "Em uma progressão aritmética, o primeiro termo é 3 e a razão é 4. Qual é o décimo termo?",
        options: ["36", "39", "40", "43"],
        answer: 1,
        explanation: "a₁₀ = a₁ + (10 - 1)·d = 3 + 9·4 = 39. A alternativa 43 usa 10·4 em vez de 9·4, esquecendo que são 9 passos do primeiro ao décimo termo."
      },
      {
        prompt: "Qual é a soma dos 20 primeiros termos da progressão aritmética (2, 5, 8, 11, ...)?",
        options: ["590", "600", "610", "620"],
        answer: 2,
        explanation: "A razão é 3 e a₂₀ = 2 + 19·3 = 59. Então S₂₀ = 20·(2 + 59)/2 = 10·61 = 610. A alternativa 600 usaria a₂₀ = 58, um passo a menos na PA."
      },
      {
        prompt: "Em uma progressão geométrica, a₁ = 2 e a razão é 3. Qual é o quinto termo?",
        options: ["162", "486", "54", "243"],
        answer: 0,
        explanation: "a₅ = a₁·q^(5 - 1) = 2·3⁴ = 2·81 = 162. A alternativa 486 usa expoente 5 em vez de 4, multiplicando por 3 uma vez a mais."
      },
      {
        prompt: "Qual é a soma da progressão geométrica infinita 1 + 1/3 + 1/9 + 1/27 + ...?",
        options: ["1", "2", "4/3", "3/2"],
        answer: 3,
        explanation: "Aqui a₁ = 1 e q = 1/3; como |q| < 1, S∞ = a₁/(1 - q) = 1/(1 - 1/3) = 3/2. A alternativa 2 apareceria se q fosse 1/2, não 1/3."
      },
      {
        prompt: "Um capital de R$ 2 000,00 é aplicado a juros compostos de 10% ao mês durante 2 meses. Qual é o montante?",
        options: ["R$ 2 420,00", "R$ 2 400,00", "R$ 2 200,00", "R$ 2 440,00"],
        answer: 0,
        explanation: "M = P(1 + i)^t = 2 000·(1,10)² = 2 000·1,21 = R$ 2 420,00. A alternativa R$ 2 400,00 corresponde a juros simples (10% de 2 000 por mês), sem juros sobre juros."
      },
      {
        prompt: "Quantos anagramas diferentes podem ser formados com as letras da palavra ARARA?",
        options: ["5", "10", "20", "120"],
        answer: 1,
        explanation: "A palavra tem 5 letras, com 3 A e 2 R: 5!/(3!·2!) = 120/(6·2) = 10. A alternativa 120 é a permutação simples 5!, que consideraria as letras repetidas como distintas."
      },
      {
        prompt: "De quantas maneiras diferentes 4 pessoas podem ocupar 4 cadeiras em uma fila?",
        options: ["4", "10", "16", "24"],
        answer: 3,
        explanation: "A ordem importa e todos são usados: P₄ = 4! = 4·3·2·1 = 24. A alternativa 16 vem de 4², que permitiria repetir pessoas, o que não faz sentido aqui."
      },
      {
        prompt: "Em uma turma de 6 alunos, quantas comissões diferentes de 3 membros podem ser formadas, sem cargos definidos?",
        options: ["120", "60", "20", "15"],
        answer: 2,
        explanation: "Como a ordem não importa, usa-se combinação: C(6, 3) = 6!/(3!·3!) = 20. A alternativa 120 é o arranjo A(6, 3) = 6·5·4, que conta a mesma comissão em ordens diferentes."
      },
      {
        prompt: "Ao lançar um dado comum de seis faces, qual é a probabilidade de sair um número par ou um número maior que 4?",
        options: ["2/3", "5/6", "1/2", "1/3"],
        answer: 0,
        explanation: "Par = {2, 4, 6} e maior que 4 = {5, 6}; a união é {2, 4, 5, 6}, com 4 casos em 6, ou 2/3. A alternativa 5/6 soma 3/6 + 2/6 sem descontar a interseção {6}, contada duas vezes."
      },
      {
        prompt: "Uma urna contém 5 bolas vermelhas e 3 bolas azuis. Duas bolas são retiradas ao acaso, sem reposição. Qual é a probabilidade de ambas serem vermelhas?",
        options: ["25/64", "15/56", "5/14", "3/28"],
        answer: 2,
        explanation: "A primeira deve ser vermelha: 5/8; depois restam 4 vermelhas entre 7 bolas: 4/7. Multiplicando, 5/8·4/7 = 20/56 = 5/14. A alternativa 25/64 seria correta com reposição, pois a probabilidade continuaria 5/8 na segunda retirada."
      }
    ]
  });

  data.quizzes.push({
    id: "quiz-prog-estruturas-complexidade",
    subjectId: "programacao",
    title: "Estruturas de Dados e Complexidade — Quiz",
    questions: [
      {
        prompt: "Qual estrutura de dados segue a regra LIFO (último a entrar, primeiro a sair)?",
        options: ["Fila", "Lista circular", "Dicionário", "Pilha"],
        answer: 3,
        explanation: "A pilha guarda elementos e remove sempre o último inserido, como uma pilha de pratos. A fila segue FIFO (primeiro a entrar, primeiro a sair), portanto não é a resposta."
      },
      {
        prompt: "Em uma lista ordenada com n elementos, qual é a complexidade de tempo da busca binária?",
        options: ["O(log n)", "O(n)", "O(n²)", "O(1)"],
        answer: 0,
        explanation: "A busca binária descarta metade dos elementos restantes a cada comparação, o que dá O(log n). O(n) é a busca linear, que pode precisar percorrer toda a lista."
      },
      {
        prompt: "Em uma lista Python (list), qual operação é O(1) no caso típico?",
        options: ["Inserir um elemento no início com insert(0, x)", "Buscar um valor qualquer com o operador in", "Acessar um elemento por índice, como lista[i]", "Remover a primeira ocorrência de um valor"],
        answer: 2,
        explanation: "O acesso por índice vai direto à posição, em tempo constante. As demais operações precisam percorrer a lista ou deslocar elementos, custando O(n) no pior caso."
      },
      {
        prompt: "Considere o trecho: for i in range(n): for j in range(n): cont += 1. Qual é a complexidade de tempo em função de n?",
        options: ["O(n)", "O(n²)", "O(log n)", "O(n log n)"],
        answer: 1,
        explanation: "O laço interno executa n vezes para cada uma das n iterações do externo, totalizando n·n = n² operações. A alternativa O(n) consideraria apenas um dos laços."
      },
      {
        prompt: "Entre os algoritmos abaixo, qual garante complexidade O(n log n) no pior caso?",
        options: ["Bubble sort", "Merge sort", "Selection sort", "Insertion sort"],
        answer: 1,
        explanation: "O merge sort sempre divide a lista ao meio e intercala as partes ordenadas, custando O(n log n) em todos os casos. Bubble, selection e insertion sort têm pior caso O(n²)."
      },
      {
        prompt: "Qual condição é necessária para que a busca binária funcione corretamente?",
        options: ["A lista não pode ter elementos repetidos", "A lista deve estar em ordem apenas decrescente", "A lista precisa estar armazenada em uma árvore", "A lista deve estar ordenada"],
        answer: 3,
        explanation: "A busca binária compara com o elemento do meio e decide em qual metade continuar, o que só funciona se os dados estiverem ordenados (crescentes ou decrescentes). Repetições não impedem a busca; apenas exigem cuidado para achar uma ou todas as ocorrências."
      },
      {
        prompt: "Em Python, qual estrutura é mais adequada para uma fila em que se remove sempre o primeiro elemento com eficiência?",
        options: ["collections.deque, usando popleft()", "list, usando pop(0)", "set, usando remove()", "dict, usando keys()"],
        answer: 0,
        explanation: "O deque foi feito para inserir e remover nas duas pontas em O(1), então popleft() é eficiente. Em uma list comum, pop(0) desloca todos os elementos e custa O(n)."
      },
      {
        prompt: "Qual estrutura armazena pares chave-valor e permite buscar um valor pela chave em tempo médio O(1)?",
        options: ["Lista (list)", "Conjunto (set)", "Dicionário (dict)", "Pilha (stack)"],
        answer: 2,
        explanation: "O dicionário associa cada chave a um valor e usa tabela hash para localizar a chave em O(1) médio. O set também usa hash, mas guarda apenas valores únicos, sem associar um valor a cada chave."
      },
      {
        prompt: "Qual é a complexidade do código abaixo? i = 1; while i <= n: print(i); i = i * 2",
        options: ["O(n)", "O(n log n)", "O(log n)", "O(1)"],
        answer: 2,
        explanation: "A variável i dobra a cada iteração (1, 2, 4, 8, ...), então o laço para depois de cerca de log₂ n passos. A alternativa O(n) valeria se i aumentasse de 1 em 1."
      },
      {
        prompt: "Você precisa verificar muitas vezes se um valor já apareceu em uma coleção de 1 milhão de itens que não está ordenada. Qual estratégia é mais adequada em média?",
        options: ["Fazer busca linear na lista a cada consulta", "Converter a coleção em um set e testar com o operador in", "Usar busca binária diretamente na lista desordenada", "Acessar lista[valor] como se o valor fosse um índice"],
        answer: 1,
        explanation: "O set usa tabela hash e responde se um valor pertence à coleção em O(1) médio, gastando memória extra para isso. A busca linear custa O(n) por consulta, e a busca binária exige a lista ordenada; listas não são indexadas pelo valor procurado."
      }
    ]
  });

  data.quizzes.push({
    id: "quiz-prog-oo-web-dados",
    subjectId: "programacao",
    title: "POO, Web, Git e SQL — Quiz",
    questions: [
      {
        prompt: "Em orientação a objetos, o que é um objeto?",
        options: ["Uma instância concreta de uma classe, com atributos e métodos próprios", "Um arquivo que guarda apenas código HTML", "Uma função que não devolve valor", "Um tipo de banco de dados relacional"],
        answer: 0,
        explanation: "A classe define o molde; ao criar uma instância com o construtor, surge um objeto com seus próprios valores de atributos. As demais alternativas descrevem elementos sem relação com o conceito."
      },
      {
        prompt: "Em Python, qual método é chamado automaticamente ao criar um objeto e serve para inicializar seus atributos?",
        options: ["constructor()", "start()", "__init__()", "create()"],
        answer: 2,
        explanation: "O método especial __init__() é o inicializador executado quando a instância é criada. Em JavaScript, o papel equivalente é do método constructor()."
      },
      {
        prompt: "Qual pilar da POO permite que uma classe reaproveite atributos e métodos de outra, criando uma relação do tipo “é um”?",
        options: ["Encapsulamento", "Herança", "Composição", "Polimorfismo"],
        answer: 1,
        explanation: "A herança cria uma classe filha que herda da classe-mãe, como ContaPoupanca herdando de Conta. Composição seria uma relação “tem um”, em que um objeto guarda outro objeto."
      },
      {
        prompt: "Em HTML, qual tag cria um link para outra página?",
        options: ["<img>", "<p>", "<h1>", "<a href='pagina.html'>"],
        answer: 3,
        explanation: "A tag <a> (âncora), com o atributo href, cria um hyperlink para a página indicada. A tag <img> insere imagem, <p> cria parágrafo e <h1> é um título."
      },
      {
        prompt: "Qual declaração CSS faz com que padding e border sejam incluídos na largura e na altura definidas para um elemento?",
        options: ["display: flex;", "margin: auto;", "box-sizing: border-box;", "position: absolute;"],
        answer: 2,
        explanation: "Com box-sizing: border-box, width e height passam a medir conteúdo + padding + borda, o que facilita o cálculo do layout. margin: auto centraliza horizontalmente um bloco, mas não muda o cálculo da caixa."
      },
      {
        prompt: "Qual método do JavaScript seleciona o primeiro elemento do DOM que corresponde a um seletor CSS?",
        options: ["document.querySelector()", "document.querySelectorAll()", "document.createElement()", "document.appendChild()"],
        answer: 0,
        explanation: "querySelector() devolve o primeiro elemento que casa com o seletor informado. querySelectorAll() devolve uma lista com todos os correspondentes, e createElement() cria um novo elemento."
      },
      {
        prompt: "Qual comando do Git grava as alterações que estão na área de staging em um novo commit no repositório local?",
        options: ["git add", "git commit", "git push", "git branch"],
        answer: 1,
        explanation: "git add prepara as alterações na área de staging; git commit registra esse conjunto como uma fotografia no histórico local. git push envia commits ao repositório remoto."
      },
      {
        prompt: "Qual comando envia os commits locais para um repositório remoto, como o GitHub?",
        options: ["git clone", "git pull", "git fetch", "git push"],
        answer: 3,
        explanation: "git push envia ao remoto as referências e commits que ainda não estão lá. git pull baixa e integra mudanças, git fetch apenas baixa, e git clone copia um repositório inteiro."
      },
      {
        prompt: "Em SQL, qual cláusula filtra linhas antes de as linhas serem agrupadas por GROUP BY?",
        options: ["ORDER BY", "GROUP BY", "HAVING", "WHERE"],
        answer: 3,
        explanation: "WHERE aplica condições a cada linha antes do agrupamento. HAVING é usado depois do GROUP BY, para filtrar os grupos já formados; ORDER BY apenas ordena o resultado."
      },
      {
        prompt: "Considere as tabelas alunos(id, nome, turma_id) e turmas(id, nome). Qual consulta lista o nome de todos os alunos e o nome de sua turma, incluindo alunos que ainda não têm turma?",
        options: ["SELECT alunos.nome, turmas.nome FROM alunos LEFT JOIN turmas ON alunos.turma_id = turmas.id;", "SELECT alunos.nome, turmas.nome FROM alunos INNER JOIN turmas ON alunos.turma_id = turmas.id;", "SELECT alunos.nome, turmas.nome FROM alunos CROSS JOIN turmas;", "SELECT alunos.nome, turmas.nome FROM alunos WHERE alunos.turma_id = turmas.id;"],
        answer: 0,
        explanation: "O LEFT JOIN mantém todas as linhas da tabela da esquerda (alunos) e preenche com NULL as colunas de turmas quando não há correspondência. O INNER JOIN excluiria os alunos sem turma, o CROSS JOIN geraria todas as combinações e a opção sem JOIN nem sequer relaciona as duas tabelas corretamente."
      }
    ]
  });

})();
