(function () {
  const data = window.STUDY_DATA = window.STUDY_DATA || { subjects: [], summaries: [], decks: [], quizzes: [] };

  /* ============================= FÍSICA — RESUMOS (B) ============================= */

  data.summaries.push({
    id: "fis-termologia",
    subjectId: "fisica",
    title: "Termologia e Termodinâmica: calor, gases e máquinas térmicas",
    body: "**Temperatura** mede o grau de agitação térmica das partículas de um corpo; **calor** é energia térmica em trânsito, que passa espontaneamente do corpo mais quente para o mais frio. As escalas relacionam-se por **T_C/5 = (T_F - 32)/9 = (T_K - 273,15)/5**: 0 °C = 32 °F = 273,15 K, e uma variação de 1 °C equivale a 1 K e a 1,8 °F. A escala **Kelvin** é absoluta: 0 K ≈ -273,15 °C é o limite mínimo de energia térmica.\n\nA **dilatação térmica** ocorre porque o aquecimento aumenta a distância média entre as partículas. Em sólidos isotrópicos: ΔL = L₀·α·ΔT (linear), ΔA = A₀·2α·ΔT (superficial) e ΔV = V₀·3α·ΔT (volumétrica), com β = 2α e γ = 3α. Exemplo: um trilho de 100 m com α = 1,2 × 10⁻⁵ °C⁻¹, aquecido em 25 °C, dilata ΔL = 100 · 1,2×10⁻⁵ · 25 = 0,03 m = 3 cm.\n\nCalor trocado sem mudança de estado é **calor sensível**: Q = m·c·ΔT; para a água, c = 1 cal/(g·°C) = 4 200 J/(kg·K). Na mudança de estado a temperatura fica constante e vale o **calor latente**: Q = m·L (fusão e vaporização) ou Q = -m·L (solidificação e condensação). Para a água, L_fusão ≈ 80 cal/g e L_vaporização ≈ 540 cal/g: por isso derreter gelo exige bem menos energia do que vaporizar a mesma massa de água.\n\nO calor se propaga por **condução** (contato entre partículas, típica de sólidos), **convecção** (correntes de fluido: o quente sobe, o frio desce) e **irradiação** (ondas eletromagnéticas, sobretudo infravermelho; é a única que ocorre no vácuo). A garrafa térmica combina paredes espelhadas e vácuo.\n\nUm **gás ideal** obedece a **pV = nRT**, com R = 8,31 J/(mol·K) e T em kelvin. Para massa fixa, pV/T = constante, o que resume três transformações: **isotérmica** (T constante: pV = cte, lei de Boyle), **isobárica** (p constante: V/T = cte, lei de Charles) e **isovolumétrica** (V constante: p/T = cte, lei de Gay-Lussac).\n\nNa **Primeira Lei da Termodinâmica**, **ΔU = Q - W**, em que W é o trabalho realizado pelo gás (W = p·ΔV em pressão constante). A **Segunda Lei** impede que uma máquina térmica converta em trabalho todo o calor recebido em um ciclo: sempre há rejeição para a fonte fria. O **rendimento** é η = W/Q_quente = 1 - Q_frio/Q_quente, e a máquina ideal de **Carnot** tem η = 1 - T_frio/T_quente (T em kelvin). Com T_frio = 300 K e T_quente = 600 K, η_máx = 1 - 300/600 = 50%.",
    keyPoints: [
      "Calor flui espontaneamente do mais quente para o mais frio; temperatura mede a agitação térmica.",
      "0 °C = 273,15 K; uma variação de 1 °C equivale a 1 K e a 1,8 °F.",
      "Dilatação: β = 2α e γ = 3α; no trilho, ΔL = L₀·α·ΔT.",
      "Calor sensível Q = m·c·ΔT; calor latente Q = m·L, com temperatura constante na mudança de estado.",
      "Condução, convecção e irradiação: só a irradiação ocorre no vácuo.",
      "Gás ideal pV = nRT; 1ª lei ΔU = Q - W; rendimento η = 1 - Q_frio/Q_quente, limitado por Carnot."
    ],
    tags: ["Termologia", "Termodinâmica", "Gases", "ENEM"]
  });

  data.summaries.push({
    id: "fis-optica-ondas",
    subjectId: "fisica",
    title: "Ondas, som e óptica geométrica: da acústica às lentes",
    body: "Uma **onda** é a propagação de energia sem transporte de matéria. Ondas **mecânicas** (som, ondas em corda) exigem meio material; **eletromagnéticas** (luz, rádio, raios X) propagam-se também no vácuo. São **longitudinais** quando a vibração coincide com a propagação (som no ar) e **transversais** quando é perpendicular (luz, corda). Vale **v = λ·f**, com f a frequência e T = 1/f o período. Ao mudar de meio, a **frequência não se altera** (depende da fonte), mas velocidade e comprimento de onda mudam.\n\nO **som** é onda mecânica longitudinal que precisa de meio material e, no ar a 20 °C, viaja a cerca de 340 m/s. A **altura** é a percepção da **frequência** (agudo = alta frequência; grave = baixa), a **intensidade** relaciona-se à **amplitude** e o **timbre** à forma da onda (harmônicos), distinguindo um violão de uma flauta na mesma nota. No **eco**, com o obstáculo a d metros, o atraso é Δt = 2d/v (ida e volta); para ser distinguido, exige-se atraso acima de ~0,1 s, ou seja, d ≳ 17 m no ar. O **efeito Doppler** é a mudança da frequência percebida com movimento relativo entre fonte e observador: aproximando-se, o som fica mais agudo; afastando-se, mais grave.\n\nNa **reflexão**, o ângulo de incidência é igual ao de reflexão (medidos em relação à normal). Na **refração**, n₁·sen θ₁ = n₂·sen θ₂ (Lei de Snell-Descartes), com n = c/v ≥ 1; em meio de maior índice a luz fica mais lenta e se aproxima da normal. O **espelho plano** forma imagem virtual, direita, do mesmo tamanho e simétrica. Em **espelhos esféricos**, f = R/2 e 1/f = 1/p + 1/p': o côncavo forma imagem real e invertida com o objeto além do foco e imagem virtual ampliada com o objeto entre foco e vértice (espelho de aumento); o convexo forma sempre imagem virtual, direita e reduzida (retrovisores).\n\n**Lentes** convergentes (f > 0) e divergentes (f < 0) seguem 1/f = 1/p + 1/p', com aumento A = -p'/p. Na **visão**, córnea e cristalino formam a imagem na retina: na **miopia** ela se forma antes da retina (olho alongado ou muito convergente) e corrige-se com lente **divergente**; na **hipermetropia** forma-se depois da retina e usa-se lente **convergente**. A **presbiopia** é a perda da acomodação com a idade.",
    keyPoints: [
      "v = λ·f; na refração a frequência não muda, mas velocidade e comprimento de onda mudam.",
      "Altura = frequência; intensidade = amplitude; timbre = forma da onda.",
      "Eco: Δt = 2d/v; no ar (340 m/s), d ≳ 17 m para atraso de 0,1 s.",
      "Efeito Doppler: aproximação ⇒ frequência percebida maior (som mais agudo).",
      "Espelho plano: imagem virtual, direita, igual e simétrica; espelhos esféricos: f = R/2.",
      "Miopia corrige-se com lente divergente; hipermetropia, com convergente."
    ],
    tags: ["Ondas", "Som", "Óptica", "Visão"]
  });

  data.summaries.push({
    id: "fis-hidrostatica",
    subjectId: "fisica",
    title: "Hidrostática: pressão, empuxo e flutuação",
    body: "Hidrostática é o estudo dos fluidos em repouso. A **massa específica** é μ = m/V; a **densidade** de um corpo é sua massa dividida pelo volume total. A água tem 1,0 g/cm³ = 1 000 kg/m³; o gelo, 0,92 g/cm³; o ferro, 7,9 g/cm³. Por isso o gelo flutua na água e o ferro afunda.\n\n**Pressão** é força por unidade de área: p = F/A, em pascal (1 Pa = 1 N/m²), grandeza **escalar**. A pressão **atmosférica** ao nível do mar vale ≈ 1,0 × 10⁵ Pa = 100 kPa ≈ 1 atm ≈ 760 mmHg ≈ 10 m de coluna d'água; cada 10 m de profundidade na água acrescentam cerca de 1 atm. A **pressão hidrostática** de uma coluna de fluido é p = d·g·h, com h a profundidade.\n\nO **Teorema de Stevin** afirma que Δp = d·g·Δh entre dois pontos de um líquido em repouso, independentemente do formato do recipiente. Pontos no mesmo nível horizontal têm a mesma pressão, e por isso o nível livre fica na mesma altura em vasos comunicantes. A pressão total a uma profundidade h é p = p_atm + d·g·h.\n\nO **Princípio de Pascal** diz que um aumento de pressão num fluido em equilíbrio se transmite integralmente a todos os pontos. É a base da **prensa hidráulica**: F₁/A₁ = F₂/A₂, em que uma força pequena num êmbolo pequeno gera força grande no êmbolo grande. A energia se conserva: o êmbolo maior se desloca proporcionalmente menos (F₁·d₁ = F₂·d₂), como nos elevadores de carros e nos freios hidráulicos.\n\nPelo **Princípio de Arquimedes**, todo corpo imerso recebe **empuxo** vertical para cima igual ao peso do fluido deslocado: **E = d_fluido · V_deslocado · g**. O empuxo depende do volume imerso, não da massa do corpo: se o peso supera o empuxo máximo, o corpo afunda; se iguala, fica em equilíbrio submerso; se é menor, flutua com parte emersa.\n\nNa flutuação, P = E, logo **V_imerso/V_total = d_corpo/d_fluido**: o gelo (0,92 g/cm³) flutua na água com 92% do volume imerso e 8% emerso. Um navio de aço flutua porque o casco oco desloca grande volume de água. O peso aparente dentro de um fluido é P_ap = P - E, e os submarinos ajustam a água nos tanques para subir ou afundar.",
    keyPoints: [
      "Massa específica μ = m/V; densidade do corpo = massa/volume total.",
      "Pressão p = F/A (Pa); pressão atmosférica ≈ 1,0×10⁵ Pa ≈ 10 m de coluna d'água.",
      "Stevin: Δp = d·g·Δh; pontos no mesmo nível horizontal têm a mesma pressão.",
      "Pascal: F₁/A₁ = F₂/A₂ nas prensas hidráulicas (força maior, deslocamento menor).",
      "Arquimedes: empuxo E = d_fluido · V_imerso · g.",
      "Flutuação: V_imerso/V_total = d_corpo/d_fluido (gelo na água: 92% imerso)."
    ],
    tags: ["Hidrostática", "Fluidos", "Empuxo", "ENEM"]
  });

  data.summaries.push({
    id: "fis-momento-colisoes",
    subjectId: "fisica",
    title: "Quantidade de movimento, impulso e colisões",
    body: "A **quantidade de movimento** (momento linear) de um corpo é o vetor **Q = m·v**, com unidade kg·m/s no SI. Ela aponta no sentido da velocidade e depende da massa e da velocidade do corpo. O **impulso** de uma força constante é o vetor **I = F·Δt**, em N·s (equivalente a kg·m/s). Pela Segunda Lei de Newton, o **Teorema do Impulso** afirma que **I = ΔQ**: o impulso da força resultante iguala a variação da quantidade de movimento. É por isso que o airbag e o cinto funcionam: aumentam o tempo de colisão e, para a mesma variação de Q, reduzem a força média sobre a pessoa.\n\nUm sistema está **isolado** quando a resultante das forças externas é nula; nesse caso, a quantidade de movimento total se conserva: **Q_antes = Q_depois** (soma vetorial). Exemplo: um canhão de 98 kg em repouso dispara um projétil de 2 kg a 300 m/s. Desprezando a massa de gases e pólvora, 2 · 300 = 98 · v, logo v ≈ 6,1 m/s de recuo, em sentido oposto ao do projétil. Numa explosão de um corpo em repouso, os fragmentos voam em direções que compensam os momentos, mantendo nula a soma vetorial.\n\nNas **colisões** de um sistema isolado, a quantidade de movimento sempre se conserva; a energia cinética, porém, pode não se conservar. O **coeficiente de restituição** mede isso: e = |v_rel(afastamento)| / |v_rel(aproximação)|. Na colisão **elástica**, e = 1 e conservam-se Q e energia cinética (bolas de aço e bilhar são aproximações). Na **parcialmente elástica**, 0 < e < 1: Q se conserva, mas parte da energia cinética vira calor, som e deformação. Na **perfeitamente inelástica**, e = 0 e os corpos seguem juntos depois do choque, com a **perda máxima** de energia cinética permitida pela conservação de Q.\n\nExemplo numérico: um carrinho de 2 kg a 6 m/s colide com outro de 4 kg parado e os dois seguem unidos. Antes: Q = 2 · 6 = 12 kg·m/s e Ec = (1/2)·2·6² = 36 J. Depois, v = 12/(2 + 4) = 2 m/s e Ec = (1/2)·6·2² = 12 J. Nas colisões perfeitamente inelásticas, a velocidade final é a média ponderada pelas massas: v = (m₁v₁ + m₂v₂)/(m₁ + m₂).\n\nO **centro de massa** é o ponto que representa a distribuição de massa do sistema: x_CM = Σ(m_i·x_i)/Σm_i, e de forma análoga em y e z. Sob força externa resultante nula, o centro de massa permanece em repouso ou em movimento retilíneo uniforme, mesmo que as partes do sistema se movam. Dois patinadores que se empurram se afastam mantendo o CM no lugar; um corpo lançado ao ar gira em torno do CM, que descreve uma parábola. Em corpos homogêneos e simétricos (barra uniforme, esfera, cubo), o CM coincide com o centro geométrico.",
    keyPoints: [
      "Quantidade de movimento: Q = m·v (vetorial), em kg·m/s.",
      "Impulso I = F·Δt e Teorema do Impulso: I = ΔQ; mais tempo de colisão ⇒ menos força (airbag).",
      "Sistema isolado (força externa resultante nula): Q total se conserva.",
      "Elástica (e = 1): conserva Q e energia cinética; inelástica (e = 0): conserva só Q e os corpos seguem juntos.",
      "Na colisão perfeitamente inelástica ocorre a maior perda possível de energia cinética.",
      "Centro de massa x_CM = Σm_i·x_i/Σm_i; sem força externa, fica em repouso ou em MRU."
    ],
    tags: ["Mecânica", "Impulso", "Colisões", "ENEM"]
  });

  data.summaries.push({
    id: "fis-eletromagnetismo",
    subjectId: "fisica",
    title: "Eletromagnetismo: cargas, corrente, magnetismo e indução",
    body: "A **eletrostática** estuda as cargas elétricas em repouso. A carga é quantizada (q = n·e, com e ≈ 1,6 × 10⁻¹⁹ C) e se conserva; um corpo se eletriza por atrito, contato ou indução. A **Lei de Coulomb** dá a força entre cargas puntiformes: **F = k·|q₁·q₂|/d²**, com k = 9,0 × 10⁹ N·m²/C² no vácuo. A força é repulsiva entre cargas de mesmo sinal e atrativa entre cargas de sinais opostos, e age igualmente nos dois corpos (3ª lei de Newton).\n\nO **campo elétrico** é a região em que uma carga sofre força: **E = F/q** (N/C). Para uma carga puntiforme, **E = k·|Q|/r²**, com direção radial: afastando-se de Q > 0 e aproximando-se de Q < 0. O **potencial elétrico** é energia potencial por unidade de carga: **V = k·Q/r** (volt = J/C), e a energia potencial de uma carga q é U = q·V. Num campo uniforme entre placas paralelas, a diferença de potencial é U = E·d.\n\nEm circuitos, a **corrente elétrica** é o fluxo ordenado de cargas: **i = ΔQ/Δt** (ampère = C/s). Nos metais, são os elétrons livres que se movem, no sentido oposto ao da corrente convencional. A **resistência** mede a oposição à passagem da corrente (R = U/i, em ohms) e, para resistores ôhmicos, vale a **Lei de Ohm**: **U = R·i**. A potência dissipada é **P = U·i = R·i² = U²/R**, e a energia consumida é E = P·Δt (o kWh é unidade de energia).\n\nO **magnetismo** aparece em ímãs e em correntes. Todo ímã tem polos norte e sul inseparáveis, e as linhas de campo saem do norte e entram no sul. Uma corrente cria campo magnético: num fio reto, **B = μ₀·i/(2π·r)**, com μ₀ = 4π × 10⁻⁷ T·m/A e linhas circulares dadas pela regra da mão direita; no interior de um solenoide, o campo é praticamente uniforme. Uma carga em movimento sofre **força magnética** **F = |q|·v·B·sen θ**, perpendicular à velocidade e ao campo, por isso não realiza trabalho; um fio de comprimento L percorrido por corrente sofre F = B·i·L·sen θ.\n\nA **indução eletromagnética** ocorre quando o fluxo magnético através de uma espira varia: **Φ = B·A·cos θ** e **ε = -ΔΦ/Δt** (Lei de Faraday, com o sinal da Lei de Lenz). Pela **Lei de Lenz**, a corrente induzida cria um campo que se opõe à variação do fluxo: se um ímã se aproxima, o campo induzido o repele. Esse é o princípio de geradores, transformadores e do freio regenerativo. Motores elétricos fazem o processo inverso: corrente em campo magnético gera movimento.",
    keyPoints: [
      "Carga se conserva e é quantizada (q = n·e); Lei de Coulomb: F = k·|q₁·q₂|/d².",
      "Campo E = k·|Q|/r² (N/C), com E = F/q, e potencial V = k·Q/r (V = J/C).",
      "Corrente i = ΔQ/Δt (A) e Lei de Ohm U = R·i; potência P = U·i = R·i².",
      "Ímãs têm polos inseparáveis; corrente reta gera B = μ₀·i/(2π·r).",
      "Força magnética F = |q|·v·B·sen θ é perpendicular a v e não realiza trabalho.",
      "Faraday-Lenz: ε = -ΔΦ/Δt, com Φ = B·A·cos θ; a corrente induzida se opõe à variação do fluxo."
    ],
    tags: ["Eletrostática", "Magnetismo", "Indução", "ENEM"]
  });

  data.summaries.push({
    id: "fis-gravitacao-estatica",
    subjectId: "fisica",
    title: "Gravitação universal, satélites, Kepler e estática",
    body: "Pela **Lei da Gravitação Universal**, dois corpos de massas m₁ e m₂, separados por d, atraem-se com **F = G·m₁·m₂/d²**, sendo G ≈ 6,67 × 10⁻¹¹ N·m²/kg². A força é sempre atrativa e tem o mesmo módulo nos dois corpos (3ª lei de Newton). Na superfície de um planeta, **g = G·M/R²**; na Terra, g ≈ 9,8 m/s², menor em grandes altitudes e um pouco menor no equador (Terra achatada e em rotação) do que nos polos.\n\nPara um **satélite** em órbita circular de raio r em torno de um astro de massa M, a gravidade é a resultante centrípeta: G·M·m/r² = m·v²/r, logo **v = √(GM/r)**. Órbitas maiores têm menor velocidade e maior período. O satélite **geoestacionário** tem período de 24 h, gira no mesmo sentido da Terra e fica sobre o equador, a cerca de 36 000 km de altitude. Astronautas parecem flutuar porque estão em **queda livre** junto com a nave, e não porque a gravidade sumiu.\n\n**Leis de Kepler**: 1ª) cada órbita é uma elipse com o Sol (ou o planeta) em um dos focos; 2ª) o raio vetor varre áreas iguais em tempos iguais, logo a velocidade é maior no **periélio** e menor no afélio; 3ª) **T²/r³ = constante** para órbitas em torno do mesmo astro. Exemplo: com órbita 4 vezes maior, o período fica 4^(3/2) = 8 vezes maior.\n\nA **estática** estuda o equilíbrio: um **ponto material** exige ΣF = 0, e um **corpo extenso** exige também ΣM = 0. O **momento** (torque) de uma força é **M = F·d·sen θ**, com d a distância do ponto de referência ao ponto de aplicação e θ o ângulo entre a força e o segmento que os une; a unidade é N·m. Em alavancas, F₁·b₁ = F₂·b₂, com os braços medidos perpendicularmente às forças. Exemplo: numa gangorra com apoio no centro, 300 N a 2 m equilibram 200 N a 3 m (300·2 = 200·3 = 600 N·m).\n\nNas alavancas **interfixas** (tesoura, gangorra), o apoio fica entre as forças; nas **interresistentes** (carrinho de mão, quebra-nozes), a carga fica entre o apoio e a força; nas **interpotentes** (pinça), a força é aplicada entre o apoio e a carga. Um corpo em equilíbrio estável tem o centro de gravidade na vertical da base de apoio: quanto mais baixo o centro de gravidade e mais larga a base, maior a estabilidade.",
    keyPoints: [
      "F = G·m₁·m₂/d², sempre atrativa; G ≈ 6,67 × 10⁻¹¹ N·m²/kg².",
      "g = G·M/R²; a gravidade diminui com a altitude.",
      "Satélite em órbita circular: v = √(GM/r); geoestacionário tem T = 24 h e fica sobre o equador.",
      "Kepler: órbitas elípticas; áreas iguais em tempos iguais; T²/r³ constante (T² ∝ r³).",
      "Equilíbrio: ΣF = 0 e ΣM = 0; momento M = F·d·sen θ, em N·m.",
      "Alavancas: F₁·b₁ = F₂·b₂ (interfixa, interresistente, interpotente)."
    ],
    tags: ["Gravitação", "Satélites", "Estática", "ENEM"]
  });

  /* ============================= QUÍMICA — RESUMOS (B) ============================= */

  data.summaries.push({
    id: "qui-termoquimica",
    subjectId: "quimica",
    title: "Termoquímica: entalpia, Lei de Hess e espontaneidade",
    body: "A **termoquímica** estuda a energia trocada como calor nas reações químicas. A **entalpia** (H) representa o conteúdo de energia do sistema a pressão constante; não se mede H em valor absoluto, mas sua variação: **ΔH = H_produtos - H_reagentes**. A convenção: **ΔH < 0** indica reação **exotérmica**, que libera calor para o ambiente (combustão, respiração celular); **ΔH > 0** indica reação **endotérmica**, que absorve calor (fotossíntese, decomposição da água). Nos diagramas de energia, produtos abaixo dos reagentes significam ΔH negativo. A quantidade de calor envolvida em n mol é Q = n · ΔH.\n\nO **calor de formação** (ΔH_f) é a variação de entalpia para formar 1 mol da substância a partir de substâncias simples no estado-padrão (25 °C, 1 atm). Por definição, **ΔH_f = 0** para as formas mais estáveis das substâncias simples: O₂(g), N₂(g), H₂(g), grafita, enxofre rômbico. O **calor de combustão** é o ΔH da queima completa de 1 mol de combustível com O₂ e é sempre negativo: CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l), ΔH ≈ -890 kJ/mol.\n\nPela **Lei de Hess**, o ΔH de uma reação não depende do caminho: se ela acontece em etapas, o ΔH total é a soma dos ΔH das etapas. Ao inverter uma equação, troca-se o sinal do ΔH; ao multiplicá-la por um fator, multiplica-se o ΔH. Também vale **ΔH = ΣΔH_f(produtos) - ΣΔH_f(reagentes)**. Exemplo: para C₂H₄(g) + 3 O₂(g) → 2 CO₂(g) + 2 H₂O(l), com valores aproximados ΔH_f(CO₂) = -394 kJ/mol, ΔH_f(H₂O, l) = -286 kJ/mol e ΔH_f(C₂H₄) = +52 kJ/mol, vem ΔH = [2(-394) + 2(-286)] - [52] = -1 412 kJ/mol.\n\nA **energia de ligação** é a energia absorvida para quebrar 1 mol de ligações no estado gasoso. Por isso **ΔH = ΣE(ligações rompidas) - ΣE(ligações formadas)**: romper sempre consome energia; a reação é exotérmica quando as ligações formadas nos produtos liberam mais do que se gastou ao romper as dos reagentes. Em H₂ + Cl₂ → 2 HCl, com E(H–H) = 436, E(Cl–Cl) = 243 e E(H–Cl) = 431 kJ/mol: ΔH = (436 + 243) - 2(431) = -183 kJ/mol.\n\nA **entropia** (S) mede a dispersão de energia ou desordem do sistema: aumenta na vaporização, na mistura de gases e em reações que produzem mais mols de gás. A **energia livre de Gibbs** é **ΔG = ΔH - T·ΔS** (T em kelvin): **ΔG < 0** ⇒ processo espontâneo; ΔG > 0 ⇒ não espontâneo; ΔG = 0 ⇒ equilíbrio. Assim, uma reação exotérmica (ΔH < 0) com aumento de desordem (ΔS > 0) é espontânea em qualquer temperatura; uma reação endotérmica com ΔS > 0 pode se tornar espontânea em temperaturas altas, pois o termo -T·ΔS fica muito negativo.",
    keyPoints: [
      "ΔH = H_produtos - H_reagentes; ΔH < 0: exotérmica; ΔH > 0: endotérmica.",
      "ΔH_f = 0 para substâncias simples no estado-padrão; combustão é sempre exotérmica.",
      "Lei de Hess: ΔH não depende do caminho; ΔH = ΣΔH_f(produtos) - ΣΔH_f(reagentes).",
      "Energia de ligação: ΔH = ΣE(rompidas) - ΣE(formadas); quebrar ligação absorve energia.",
      "ΔG = ΔH - T·ΔS; o processo é espontâneo quando ΔG < 0.",
      "Exotérmica com ΔS > 0 é espontânea em qualquer T; endotérmica com ΔS > 0, só em T alta."
    ],
    tags: ["Termoquímica", "Entalpia", "Lei de Hess", "ENEM"]
  });

  data.summaries.push({
    id: "qui-cinetica-equilibrio",
    subjectId: "quimica",
    title: "Cinética química, equilíbrio químico e hidrólise de sais",
    body: "A **cinética química** estuda a velocidade das reações: v = |Δ[reagente]|/Δt, em mol/(L·s). Se um reagente tem coeficiente 2 e o produto coeficiente 1, o reagente é consumido duas vezes mais rápido do que o produto se forma. Para reagir, as moléculas precisam colidir com orientação favorável e energia suficiente: a **energia de ativação** (Ea) é a barreira mínima das colisões eficazes.\n\nA velocidade aumenta com a **temperatura** (mais colisões por segundo e maior fração de moléculas acima de Ea; na prática, +10 °C pode dobrar a velocidade), com a **superfície de contato**, com a **concentração** dos reagentes e com a **pressão** em gases. O **catalisador** oferece um caminho com menor Ea, sem ser consumido, e não altera o ΔH nem o equilíbrio; a **enzima** é um catalisador biológico.\n\nO **equilíbrio químico** é dinâmico: em sistema fechado, as velocidades direta e inversa se igualam e as concentrações ficam constantes. Para aA + bB ⇌ cC + dD, **Kc = ([C]^c · [D]^d)/([A]^a · [B]^b)**, sem sólidos e líquidos puros; para gases, **Kp = (pC^c · pD^d)/(pA^a · pB^b)**. Kc ≫ 1 indica equilíbrio deslocado para produtos; K depende só da temperatura.\n\nPelo **Princípio de Le Chatelier**, o sistema se desloca para amenizar uma perturbação: aumentar a concentração de um reagente desloca para os produtos; aumentar a pressão (reduzir o volume) desloca para o lado com **menos mols de gás**; aumentar a temperatura desloca no sentido **endotérmico**. O catalisador não desloca o equilíbrio, pois acelera igualmente os dois sentidos.\n\nEm soluções aquosas, o **equilíbrio iônico** rege a ionização de ácidos e bases fracos: para CH₃COOH ⇌ H⁺ + CH₃COO⁻, Ka = [H⁺][CH₃COO⁻]/[CH₃COOH]. Na água, Kw = [H⁺][OH⁻] = 1,0 × 10⁻¹⁴ a 25 °C e pH + pOH = 14. Sais sofrem **hidrólise**: NaCl dá solução neutra; CH₃COONa, básica (CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻); NH₄Cl, ácida (NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺); CH₃COONH₄, aproximadamente neutra (Ka ≈ Kb).",
    keyPoints: [
      "Velocidade média = |Δ[reagente]|/Δt (mol·L⁻¹·s⁻¹); colisões eficazes exigem energia ≥ Ea.",
      "Temperatura, superfície de contato, concentração e pressão (gases) aumentam a velocidade.",
      "Catalisador baixa a Ea, acelera os dois sentidos e não desloca o equilíbrio nem altera o ΔH.",
      "Equilíbrio dinâmico: Kc ignora sólidos e líquidos puros e depende só da temperatura.",
      "Le Chatelier: mais pressão desloca para menos mols de gás; mais temperatura, no sentido endotérmico.",
      "Kw = 1,0 × 10⁻¹⁴ (25 °C); sal de ácido fraco com base forte gera solução básica."
    ],
    tags: ["Cinética", "Equilíbrio", "Le Chatelier", "ENEM"]
  });

  data.summaries.push({
    id: "qui-eletroquimica",
    subjectId: "quimica",
    title: "Eletroquímica: redox, pilhas, baterias e eletrólise",
    body: "O **número de oxidação (Nox)** é a carga atribuída a um átomo: substâncias simples têm Nox 0; íons monoatômicos, Nox igual à carga; H é +1 (hidretos: -1); O é -2 (peróxidos: -1; com flúor, +2). A soma dos Nox é 0 em molécula neutra e igual à carga em um íon. Em Fe + Cu²⁺ → Fe²⁺ + Cu, o Fe oxida (0 → +2) e é o agente **redutor**; o Cu²⁺ reduz (+2 → 0) e é o agente **oxidante**.\n\nUma **pilha** converte energia química em elétrica numa reação redox espontânea: no **ânodo** ocorre **oxidação** (polo negativo) e no **cátodo**, **redução** (polo positivo); os elétrons vão do ânodo ao cátodo pelo circuito externo. Calcula-se **E° = E°_red(cátodo) - E°_red(ânodo)**, e a reação é espontânea se **E° > 0**. Na pilha de Daniell (Zn e Cu), E° = 0,34 - (-0,76) = 1,10 V, com o zinco como ânodo.\n\nEntre as **baterias comuns**, a pilha de Leclanché e a alcalina fornecem cerca de 1,5 V e usam zinco como ânodo. A bateria de **chumbo-ácido**, recarregável, tem Pb no ânodo e PbO₂ no cátodo, com 2 V por célula (12 V por módulo de 6 células, como no carro). A bateria de **lítio** é recarregável e tem alta densidade de energia (celulares e notebooks).\n\nA **eletrólise** é o processo inverso e não espontâneo: uma fonte externa força a reação redox. Na **eletrólise ígnea** do NaCl fundido, obtêm-se Na metálico no cátodo (Na⁺ + e⁻ → Na) e Cl₂ no ânodo (2 Cl⁻ → Cl₂ + 2 e⁻). Na **eletrólise aquosa** com eletrodos de grafite, a água compete: formam-se H₂ no cátodo e Cl₂ no ânodo, e a solução fica básica (NaOH). Na eletrólise da água acidulada, H₂ e O₂ saem na proporção de volume 2:1.\n\nA carga que atravessa o circuito é Q = i·t, e 1 mol de elétrons corresponde a cerca de 96 500 C (constante de Faraday). A galvanoplastia (cromagem, prateação), a purificação eletrolítica do cobre e a produção de alumínio a partir da alumina fundida são aplicações industriais.",
    keyPoints: [
      "Nox: substância simples 0; H +1 (hidretos: -1); O -2 (peróxidos: -1); molécula neutra: soma 0.",
      "Na pilha: ânodo = oxidação (polo -); cátodo = redução (polo +).",
      "E° = E°_red(cátodo) - E°_red(ânodo); espontânea quando E° > 0; Daniell: 1,10 V.",
      "Leclanché/alcalina: ~1,5 V; chumbo-ácido: 2 V por célula (12 V por módulo), recarregável; lítio: recarregável.",
      "Eletrólise é não espontânea; NaCl aquoso: H₂ no cátodo, Cl₂ no ânodo, solução básica.",
      "Q = i·t; 1 mol de elétrons ≈ 96 500 C."
    ],
    tags: ["Eletroquímica", "Pilhas", "Eletrólise", "Redox"]
  });

  data.summaries.push({
    id: "qui-organica-funcoes",
    subjectId: "quimica",
    title: "Química orgânica: cadeias, funções e isomeria",
    body: "A **química orgânica** estuda os compostos do carbono. O carbono é **tetravalente** e forma cadeias por ligações covalentes simples (sp³), duplas (sp²) ou triplas (sp). **Hibridização**: sp³, quatro ligações simples, geometria tetraédrica (109°28'); sp², uma dupla e duas simples, geometria plana (120°); sp, uma tripla (ou duas duplas) e uma simples, geometria linear (180°). Exemplos: CH₄ (sp³), CH₂=CH₂ (sp²) e CH≡CH (sp). Na cadeia, o carbono é **primário**, **secundário**, **terciário** ou **quaternário** conforme se ligue a 1, 2, 3 ou 4 outros carbonos. As cadeias podem ser abertas (acíclicas) ou fechadas (cíclicas), normais ou ramificadas, homogêneas ou heterogêneas (com heteroátomo), saturadas ou insaturadas.\n\nOs **hidrocarbonetos** contêm apenas C e H: alcanos (só ligações simples, CnH2n+2; metano CH₄), alcenos (uma dupla, CnH2n; eteno CH₂=CH₂), alcinos (uma tripla, CnH2n-2; etino CH≡CH), cicloalcanos (fechados e saturados), aromáticos (anéis benzênicos; o benzeno C₆H₆ é plano, com ligações alternadas) e dienos (duas duplas).\n\nAs **funções oxigenadas** são: **álcool**, grupo –OH ligado a carbono saturado (etanol, CH₃CH₂OH); **fenol**, –OH ligado ao anel aromático (fenol, C₆H₅OH); **éter**, oxigênio entre dois carbonos (éter etílico, CH₃CH₂OCH₂CH₃); **aldeído**, grupo –CHO na extremidade da cadeia (metanal HCHO e etanal CH₃CHO); **cetona**, carbonila >C=O entre dois carbonos (propanona ou acetona, CH₃COCH₃); **ácido carboxílico**, grupo –COOH (ácido acético, CH₃COOH); **éster**, grupo –COO– entre duas cadeias (acetato de etila, aroma de frutas).\n\nAs **funções nitrogenadas** são: **amina**, N ligado a carbonos (metilamina CH₃NH₂; anilina C₆H₅NH₂) e **amida**, grupo –CO–NH₂ (etanoamida, CH₃CONH₂). A **ligação peptídica** entre aminoácidos é uma ligação amida, que une as cadeias das proteínas.\n\nA **isomeria plana** ocorre quando compostos têm a mesma fórmula molecular e fórmulas estruturais diferentes: de função (etanol e dimetil-éter, ambos C₂H₆O), de cadeia (n-butano e isobutano, C₄H₁₀), de posição (1-propanol e 2-propanol, C₃H₈O), de compensação ou metameria (acetato de etila e propanoato de metila, ambos C₄H₈O₂) e tautomeria (enol ⇌ aldeído ou cetona). A **isomeria geométrica** (cis-trans) exige ligação dupla com cada carbono ligado a dois grupos diferentes, ou anel com substituintes. No but-2-eno, o cis tem os grupos iguais do mesmo lado e o trans, em lados opostos; o 2-metilbut-2-eno não tem isômeros geométricos porque um carbono da dupla está ligado a duas metilas iguais. O ácido oleico (cis) é líquido, e o elaídico (trans), sólido.",
    keyPoints: [
      "Carbono é tetravalente; hibridização sp³ (109°28', tetraédrica), sp² (120°, plana) e sp (180°, linear).",
      "Carbono primário, secundário, terciário ou quaternário: ligado a 1, 2, 3 ou 4 carbonos.",
      "Alcanos CnH2n+2, alcenos CnH2n, alcinos CnH2n-2; hidrocarbonetos têm só C e H.",
      "Funções: –OH (álcool/fenol), –CHO (aldeído), >C=O (cetona), –COOH (ácido), –COO– (éster), amina e amida.",
      "Isomeria plana: função, cadeia, posição, metameria e tautomeria.",
      "Isomeria geométrica: cada carbono da dupla precisa de dois grupos diferentes; cis e trans."
    ],
    tags: ["Orgânica", "Funções", "Isomeria", "ENEM"]
  });

  data.summaries.push({
    id: "qui-organica-reacoes",
    subjectId: "quimica",
    title: "Reações orgânicas: substituição, adição, eliminação e polímeros",
    body: "Nas **reações orgânicas**, a classificação parte do que ocorre à molécula. Na **substituição**, um átomo ou grupo é trocado por outro: alcanos sofrem **halogenação** com Cl₂ ou Br₂ sob luz UV (CH₄ + Cl₂ → CH₃Cl + HCl), e o benzeno sofre **nitração** com HNO₃/H₂SO₄, formando nitrobenzeno e água.\n\nNa **adição**, átomos se somam aos carbonos de uma insaturação: eteno + Br₂ → 1,2-dibromoetano, que descora a água de bromo (teste de insaturação); eteno + H₂O (catálise ácida) → etanol. Em alcenos com carbonos desigualmente hidrogenados vale a **regra de Markovnikov** para HX: o H entra no carbono com mais hidrogênios (propeno + HBr → 2-bromopropano).\n\nNa **eliminação**, sai uma molécula pequena e forma-se uma insaturação: etanol com H₂SO₄ a cerca de 170 °C → eteno + água (desidratação); bromoetano com KOH alcoólico → eteno + KBr + água. Forma-se preferencialmente o alceno mais substituído (regra de Saytzeff).\n\nNa **oxidação**, álcool primário com KMnO₄ ou K₂Cr₂O₇ em meio ácido vira aldeído e depois ácido carboxílico (etanol → etanal → ácido acético); álcool secundário vira cetona (2-propanol → propanona); álcool terciário resiste. Na **redução**, aldeídos e cetonas com H₂/Ni viram álcoois (etanal → etanol). A fermentação da glicose por leveduras produz etanol: C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂.\n\nNa **esterificação** (catálise ácida), ácido carboxílico + álcool ⇌ éster + água (ácido acético + etanol ⇌ acetato de etila + água). A **hidrólise** é o inverso e, em meio básico (**saponificação**), dá sal de ácido graxo (sabão) e álcool; é o que ocorre com óleos e gorduras, liberando glicerol. A **transesterificação** de triglicerídeos com metanol produz biodiesel.\n\nNa **polimerização por adição**, monômeros insaturados se somam sem perder átomos: eteno → polietileno; cloreto de vinila → PVC. Na **polimerização por condensação**, há eliminação de molécula pequena, em geral água: ácido + álcool → poliéster (PET); diácido + diamina → poliamida (náilon); aminoácidos → proteínas (ligação peptídica).\n\nOs **sabões** são carboxilatos de sódio ou potássio (como o estearato de sódio, C₁₇H₃₅COONa), com cabeça iônica **hidrofílica** e cauda **lipofílica**: na água formam **micelas** que arrancam a gordura. Em água dura (Ca²⁺ e Mg²⁺), o sabão forma sais insolúveis; **detergentes** sulfonados não precipitam e funcionam em água dura.",
    keyPoints: [
      "Substituição: troca de átomo ou grupo (halogenação de alcano com Cl₂/UV; nitração do benzeno).",
      "Adição: insaturação vira ligação simples (eteno + Br₂ descora a água de bromo); Markovnikov para HX.",
      "Eliminação: sai molécula pequena e surge dupla (etanol + H₂SO₄ a 170 °C → eteno + H₂O).",
      "Oxidação: álcool primário → aldeído → ácido; secundário → cetona; terciário resiste.",
      "Esterificação: ácido + álcool ⇌ éster + água; hidrólise básica de éster = saponificação.",
      "Adição: PE, PVC, PS; condensação: PET, náilon, proteínas; sabões formam micelas."
    ],
    tags: ["Orgânica", "Reações", "Polímeros", "ENEM"]
  });

  data.summaries.push({
    id: "qui-gases-coligativas",
    subjectId: "quimica",
    title: "Gases ideais e propriedades coligativas",
    body: "Um **gás ideal** é um modelo em que as partículas têm volume desprezível e não interagem entre si, apenas colidem elasticamente. A **equação de estado** é **pV = nRT**, com R = 8,31 J/(mol·K) (p em Pa, V em m³, T em kelvin) ou R = 0,082 atm·L/(mol·K) (p em atm, V em L). Exemplo: 2 mol de gás a 300 K e 1 atm ocupam V = nRT/p = 2 · 0,082 · 300 / 1 ≈ 49,2 L. O modelo falha em pressões altas e temperaturas baixas, quando as interações entre as moléculas ficam importantes.\n\nPara massa fixa de gás, pV/T = constante, o que dá as **transformações gasosas**: **isotérmica** (lei de Boyle: pV = constante), **isobárica** (lei de Charles: V/T = constante) e **isovolumétrica** (lei de Gay-Lussac: p/T = constante), sempre com T em kelvin. A **densidade** de um gás é d = m/V = pM/(RT): nas mesmas condições, o gás de maior massa molar é mais denso (o CO₂, 44 g/mol, afunda; o H₂, 2 g/mol, sobe). Em **misturas gasosas** vale a lei de Dalton: p_total = Σp_i, e a fração em mol (x_i = n_i/n_total) é igual à fração em volume e à fração da pressão total (p_i = x_i · p_total).\n\nAs **propriedades coligativas** dependem apenas da quantidade de partículas de soluto não volátil, e não de sua natureza. Em solução molecular (glicose), conta-se o número de moléculas; em solução iônica, multiplica-se pelo número de íons por fórmula, o **fator de van't Hoff** (i): NaCl → 2; CaCl₂ → 3; Al₂(SO₄)₃ → 5. A fórmula geral é Δ = K · M · i, em que M é a **molalidade** (mol de soluto por kg de solvente).\n\n**Tonoscopia** (abaixamento da pressão de vapor): o soluto dificulta a evaporação do solvente e Δp/p₀ = K_t·M·i. **Ebulioscopia** (elevação do ponto de ebulição): ΔT_e = K_e·M·i; para a água, K_e = 0,52 °C·kg/mol, então 1 mol/kg de soluto molecular faz a água ferver a 100,52 °C e, com NaCl (i ≈ 2), a cerca de 101,04 °C. **Crioscopia** (abaixamento do ponto de congelamento): ΔT_c = K_c·M·i; para a água, K_c = 1,86 °C·kg/mol, logo 1 mol/kg molecular congela a -1,86 °C. É por isso que se joga sal nas estradas geladas e no gelo do sorveteiro.\n\n**Osmoscopia** (pressão osmótica): π = M_molar·R·T·i, com concentração em mol/L. A **osmose** é a passagem espontânea do solvente, através de membrana semipermeável, para a solução mais concentrada. O soro fisiológico (0,9% de NaCl ≈ 0,15 mol/L, cerca de 0,3 mol/L de partículas) é isotônico em relação ao sangue; por isso as hemácias não estouram nem murcham. Conservas em sal ou açúcar ficam hipertônicas e desidratam micro-organismos, evitando a deterioração.",
    keyPoints: [
      "Gás ideal: pV = nRT (R = 8,31 J/(mol·K) ou 0,082 atm·L/(mol·K)), com T em kelvin.",
      "Massa fixa: pV/T constante; Boyle (T cte), Charles (p cte) e Gay-Lussac (V cte).",
      "d = pM/(RT): maior massa molar ⇒ maior densidade; Dalton: p_total = Σp_i.",
      "Coligativas dependem do número de partículas: Δ = K·M·i (molalidade × fator de van't Hoff).",
      "Água: K_e = 0,52 °C·kg/mol e K_c = 1,86 °C·kg/mol; NaCl tem i ≈ 2.",
      "Osmose: π = M·R·T·i (mol/L); o soro fisiológico é isotônico ao sangue."
    ],
    tags: ["Gases", "Coligativas", "Soluções", "ENEM"]
  });

  /* ============================= BARALHOS (B) ============================= */

  data.decks.push({
    id: "deck-fis-termo-ondas-hidro",
    subjectId: "fisica",
    title: "Termologia, Ondas, Óptica e Hidrostática — Flashcards",
    cards: [
      { front: "Como converter uma temperatura de Celsius para Fahrenheit e para Kelvin?", back: "T_F = 1,8·T_C + 32 e T_K = T_C + 273,15. Exemplo: 25 °C = 77 °F = 298,15 K; uma variação de 1 °C vale 1 K e 1,8 °F." },
      { front: "Qual a diferença entre calor sensível e calor latente? Dê as fórmulas.", back: "Calor sensível (Q = m·c·ΔT) muda a temperatura; calor latente (Q = m·L) muda o estado físico com temperatura constante. Para a água, L_fusão ≈ 80 cal/g e L_vaporização ≈ 540 cal/g." },
      { front: "Quais são os três processos de propagação do calor e qual funciona no vácuo?", back: "Condução (contato, típica de sólidos), convecção (correntes de fluido) e irradiação (ondas eletromagnéticas). Somente a irradiação ocorre no vácuo." },
      { front: "Escreva a equação geral dos gases ideais e as leis das transformações isotérmica, isobárica e isovolumétrica.", back: "pV = nRT. Para massa fixa, pV/T = constante: T constante ⇒ pV = cte (Boyle); p constante ⇒ V/T = cte (Charles); V constante ⇒ p/T = cte (Gay-Lussac)." },
      { front: "Enuncie a 1ª Lei da Termodinâmica e calcule o rendimento máximo de Carnot entre 600 K e 300 K.", back: "ΔU = Q - W (W é o trabalho realizado pelo gás). η_Carnot = 1 - T_frio/T_quente = 1 - 300/600 = 0,50 = 50%. Nenhuma máquina real supera esse valor." },
      { front: "Uma onda passa do ar para a água. O que ocorre com a frequência, a velocidade e o comprimento de onda?", back: "A frequência não muda (depende da fonte). A velocidade diminui e, como v = λ·f, o comprimento de onda também diminui." },
      { front: "Relacione altura, intensidade e timbre do som às propriedades da onda.", back: "Altura ↔ frequência (agudo = alta frequência); intensidade ↔ amplitude; timbre ↔ forma da onda (harmônicos), que distingue instrumentos na mesma nota." },
      { front: "Uma pessoa grita a 34 m de uma parede e ouve o eco. Com v = 340 m/s, qual é o atraso?", back: "O som vai e volta: Δt = 2d/v = 68/340 = 0,2 s. É o dobro do tempo de ida, pois percorre 34 m duas vezes." },
      { front: "Uma ambulância se aproxima do observador com a sirene ligada. O som percebido fica mais agudo ou mais grave? Por quê?", back: "Mais agudo: pelo efeito Doppler, a aproximação aumenta a frequência percebida. Ao se afastar, a frequência percebida diminui e o som fica mais grave." },
      { front: "Qual a equação de Gauss para espelhos esféricos e lentes? Que tipo de imagem um espelho convexo forma?", back: "1/f = 1/p + 1/p', com f = R/2 em espelhos esféricos e aumento A = -p'/p. O espelho convexo forma sempre imagem virtual, direita e reduzida." },
      { front: "Onde se forma a imagem na miopia e na hipermetropia, e qual lente corrige cada uma?", back: "Miopia: imagem antes da retina; corrige-se com lente divergente. Hipermetropia: imagem depois da retina; corrige-se com lente convergente." },
      { front: "Enuncie o Teorema de Stevin e explique o que acontece em vasos comunicantes.", back: "Δp = d·g·Δh entre dois pontos de um líquido em repouso. Pontos no mesmo nível horizontal têm a mesma pressão, então o nível livre se iguala em ramos comunicantes com o mesmo líquido." },
      { front: "Como funciona uma prensa hidráulica e qual a relação entre as forças?", back: "Pelo Princípio de Pascal, a pressão se transmite integralmente: F₁/A₁ = F₂/A₂. Força pequena em êmbolo pequeno gera força grande no êmbolo grande, que se desloca proporcionalmente menos." },
      { front: "Um gelo de densidade 0,92 g/cm³ flutua na água (1,0 g/cm³). Que fração do volume fica imersa? Qual é a fórmula do empuxo?", back: "E = d_fluido·V_imerso·g e, na flutuação, V_imerso/V_total = d_corpo/d_fluido = 0,92: 92% do volume fica imerso e 8% emerso." }
    ]
  });

  data.decks.push({
    id: "deck-fis-eletromag-momento-grav",
    subjectId: "fisica",
    title: "Eletromagnetismo, Momento, Colisões, Gravitação e Estática — Flashcards",
    cards: [
      { front: "Duas cargas puntiformes de 1,0 μC cada estão no vácuo, separadas por 0,30 m. Qual é o módulo da força entre elas? (k = 9,0 × 10⁹ N·m²/C²)", back: "F = k·|q₁·q₂|/d² = 9,0×10⁹ · (1,0×10⁻⁶)² / (0,30)² = 9,0×10⁻³/0,09 = 0,10 N, repulsiva (cargas de mesmo sinal)." },
      { front: "Escreva as fórmulas do campo elétrico e do potencial elétrico de uma carga puntiforme Q.", back: "E = k·|Q|/r² (N/C), com direção radial, e V = k·Q/r (volt = J/C). Relacionam-se por E = F/q; a energia potencial de q é U = q·V." },
      { front: "Um chuveiro funciona em 220 V com potência de 5 500 W. Quais são a corrente e a resistência?", back: "i = P/U = 5 500/220 = 25 A. R = U²/P = 220²/5 500 = 48 400/5 500 = 8,8 Ω." },
      { front: "Cite propriedades dos ímãs e a fórmula do campo magnético gerado por um fio reto percorrido por corrente.", back: "Todo ímã tem polos norte e sul inseparáveis; as linhas de campo saem do norte e entram no sul externamente. Fio reto: B = μ₀·i/(2π·r), com linhas circulares em torno do fio." },
      { front: "Quando a força magnética sobre uma carga é nula? Escreva as fórmulas da força sobre carga e sobre fio.", back: "F = |q|·v·B·sen θ e F = B·i·L·sen θ. A força é nula se v = 0 ou se v for paralela a B (θ = 0° ou 180°), e é máxima se v ⊥ B; é sempre perpendicular à velocidade, logo não realiza trabalho." },
      { front: "Enuncie a Lei de Faraday-Lenz da indução eletromagnética e escreva a fórmula do fluxo magnético.", back: "Φ = B·A·cos θ e |ε| = |ΔΦ/Δt| (para N espiras, multiplica-se por N). A corrente induzida cria um campo que se opõe à variação do fluxo (Lei de Lenz): ímã se aproximando ⇒ campo induzido aponta para o ímã." },
      { front: "Defina quantidade de movimento e impulso e escreva o Teorema do Impulso.", back: "Q = m·v (kg·m/s, vetorial); I = F·Δt (N·s) para força constante; I = ΔQ. Por isso o airbag, ao aumentar o tempo de colisão, reduz a força média sobre a pessoa." },
      { front: "Um canhão de 98 kg em repouso dispara um projétil de 2 kg a 300 m/s. Qual é a velocidade de recuo, desprezando gases e pólvora?", back: "Q inicial = 0: 2·300 = 98·v ⇒ v ≈ 6,1 m/s, em sentido oposto ao do projétil. A quantidade de movimento se conserva porque a força externa resultante é desprezível durante o disparo." },
      { front: "Diferencie colisões elástica, parcialmente elástica e perfeitamente inelástica. O que mede o coeficiente de restituição?", back: "Elástica: e = 1, conserva Q e energia cinética; parcialmente elástica: 0 < e < 1, conserva Q, mas há perda de energia; perfeitamente inelástica: e = 0, os corpos seguem juntos e a perda de energia cinética é máxima. e = |v_rel afastamento| / |v_rel aproximação|." },
      { front: "Um carrinho de 2 kg a 6 m/s colide e gruda em outro de 4 kg em repouso. Qual a velocidade final e quanta energia cinética se perdeu?", back: "Q = 2·6 = 12 kg·m/s ⇒ v = 12/6 = 2 m/s. Antes Ec = 36 J; depois Ec = ½·6·2² = 12 J; perda de 24 J (vira calor, som e deformação)." },
      { front: "O que é centro de massa e como ele se move quando a força externa resultante é nula?", back: "x_CM = Σ(m_i·x_i)/Σm_i (e analogamente em y e z). Sem força externa resultante, o CM fica em repouso ou em MRU, mesmo que as partes do sistema se movam (ex.: patinadores que se empurram)." },
      { front: "Escreva a Lei da Gravitação Universal e a fórmula da aceleração da gravidade na superfície de um planeta. Por que g diminui com a altitude?", back: "F = G·m₁·m₂/d², com G ≈ 6,67×10⁻¹¹ N·m²/kg²; g = G·M/R². Com R maior (altitude), o denominador cresce e g diminui; a massa do corpo não muda, mas o peso (P = m·g) sim." },
      { front: "O que dizem a 2ª e a 3ª Leis de Kepler? O que caracteriza um satélite geoestacionário?", back: "2ª: o raio vetor varre áreas iguais em tempos iguais (maior velocidade no periélio). 3ª: T²/r³ = constante. Geoestacionário: período de 24 h, gira no sentido da Terra e fica sobre o equador; para órbitas circulares, v = √(GM/r)." },
      { front: "Calcule o momento da força em uma gangorra: uma criança de 300 N a 2 m do apoio e outra de 200 N a 3 m do outro lado. Há equilíbrio?", back: "M = F·b: 300·2 = 600 N·m horário; 200·3 = 600 N·m anti-horário. ΣM = 0 e ΣF = 0, logo a gangorra está em equilíbrio. Em alavancas, F₁·b₁ = F₂·b₂." }
    ]
  });

  data.decks.push({
    id: "deck-qui-termo-cinetica-eletro",
    subjectId: "quimica",
    title: "Termoquímica, Cinética, Equilíbrio e Eletroquímica — Flashcards",
    cards: [
      { front: "O que significa ΔH < 0 e ΔH > 0? Como isso aparece no diagrama de energia?", back: "ΔH = H_produtos - H_reagentes. ΔH < 0: reação exotérmica (produtos abaixo dos reagentes no diagrama). ΔH > 0: endotérmica (produtos acima dos reagentes)." },
      { front: "O que é entalpia de formação (ΔH_f)? Qual o valor para substâncias simples no estado-padrão e qual o sinal do calor de combustão?", back: "É o ΔH da formação de 1 mol da substância a partir de substâncias simples no estado-padrão (25 °C, 1 atm). Substâncias simples mais estáveis têm ΔH_f = 0 (O₂, N₂, H₂, grafita). A combustão é sempre exotérmica (ΔH < 0)." },
      { front: "Calcule o ΔH da combustão completa do acetileno: C₂H₂(g) + 5/2 O₂(g) → 2 CO₂(g) + H₂O(l), com ΔH_f(CO₂) = -394, ΔH_f(H₂O, l) = -286 e ΔH_f(C₂H₂) = +227 kJ/mol.", back: "ΔH = ΣΔH_f(produtos) - ΣΔH_f(reagentes) = [2(-394) + (-286)] - [227] = -1 074 - 227 = -1 301 kJ/mol (reação exotérmica)." },
      { front: "Calcule o ΔH de N₂(g) + 3 H₂(g) → 2 NH₃(g) usando E(N≡N) = 945, E(H–H) = 436 e E(N–H) = 391 kJ/mol.", back: "ΔH = ΣE(rompidas) - ΣE(formadas) = (945 + 3·436) - (6·391) = 2 253 - 2 346 = -93 kJ/mol. Reação exotérmica." },
      { front: "Como se calcula ΔG e o que significa ΔG < 0? Quando uma reação endotérmica pode ser espontânea?", back: "ΔG = ΔH - T·ΔS (T em kelvin); ΔG < 0 indica processo espontâneo. Se ΔH > 0 e ΔS > 0, o termo -T·ΔS fica muito negativo em temperaturas altas e a reação se torna espontânea." },
      { front: "Cite quatro fatores que aumentam a velocidade de uma reação e explique o efeito da temperatura.", back: "Concentração dos reagentes, temperatura, superfície de contato e pressão (para gases). A temperatura aumenta as colisões por segundo e a fração de moléculas com energia acima da Ea; na prática, um aumento de 10 °C pode dobrar a velocidade." },
      { front: "O que faz um catalisador? Ele desloca o equilíbrio ou altera o ΔH?", back: "Oferece um caminho alternativo com menor energia de ativação, sem ser consumido. Acelera os dois sentidos, não desloca o equilíbrio e não altera o ΔH; enzimas são catalisadores biológicos." },
      { front: "O que é equilíbrio químico dinâmico? Escreva Kc e Kp para N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g).", back: "As velocidades das reações direta e inversa se igualam e as concentrações ficam constantes. Kc = [NH₃]²/([N₂]·[H₂]³) e Kp = p(NH₃)²/(p(N₂)·p(H₂)³); sólidos e líquidos puros não entram, e K depende só da temperatura." },
      { front: "No processo Haber (N₂ + 3 H₂ ⇌ 2 NH₃, ΔH < 0), o que aumenta o rendimento de amônia?", back: "Aumentar a pressão (desloca para o lado com menos mols de gás: 2 mol contra 4 mol) e diminuir a temperatura (desloca no sentido exotérmico, para a direita). Retirar NH₃ também desloca para a direita; o catalisador só acelera, sem mudar o rendimento." },
      { front: "Qual o caráter (ácido, básico ou neutro) das soluções de NaCl, CH₃COONa e NH₄Cl? Justifique.", back: "NaCl: neutro (ácido forte + base forte, sem hidrólise). CH₃COONa: básico (CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻). NH₄Cl: ácido (NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺)." },
      { front: "Na reação 2 Al + 3 CuSO₄ → Al₂(SO₄)₃ + 3 Cu, qual elemento oxida e qual reduz? Quem é o agente oxidante?", back: "Al oxida (0 → +3, perde elétrons) e é o agente redutor; Cu²⁺ reduz (+2 → 0, ganha elétrons) e é o agente oxidante. O número de elétrons perdidos iguala o de elétrons ganhos." },
      { front: "Numa pilha, onde ocorrem a oxidação e a redução? Calcule E° da pilha Zn/Cu (E°red Zn²⁺/Zn = -0,76 V; Cu²⁺/Cu = +0,34 V).", back: "Ânodo: oxidação (polo negativo); cátodo: redução (polo positivo). E° = E°red(cátodo) - E°red(ânodo) = 0,34 - (-0,76) = 1,10 V; como E° > 0, a reação é espontânea." },
      { front: "Compare as pilhas/baterias: Leclanché (alcalina), chumbo-ácido e lítio.", back: "Leclanché e alcalina: cerca de 1,5 V por pilha, com Zn no ânodo. Chumbo-ácido: 2 V por célula (12 V por módulo de 6 células), recarregável, com Pb no ânodo e PbO₂ no cátodo. Lítio: recarregável e de alta densidade de energia." },
      { front: "Quais produtos se formam na eletrólise ígnea e na eletrólise aquosa de NaCl? A eletrólise é espontânea?", back: "Ígnea: Na metálico no cátodo e Cl₂ no ânodo. Aquosa (eletrodos de grafite): H₂ no cátodo e Cl₂ no ânodo, e a solução fica básica (NaOH). A eletrólise não é espontânea: exige fonte externa." }
    ]
  });

  data.decks.push({
    id: "deck-qui-organica-gases",
    subjectId: "quimica",
    title: "Química Orgânica, Reações, Gases e Coligativas — Flashcards",
    cards: [
      { front: "Relacione as hibridizações sp³, sp² e sp com a geometria e o ângulo aproximado das ligações.", back: "sp³: 4 ligações simples, geometria tetraédrica (109°28', ex.: CH₄); sp²: 1 dupla + 2 simples, plana (120°, ex.: CH₂=CH₂); sp: 1 tripla + 1 simples, linear (180°, ex.: CH≡CH)." },
      { front: "Dê as fórmulas gerais de alcanos, alcenos e alcinos, com exemplos. O que é o benzeno?", back: "Alcanos: CnH2n+2 (metano CH₄); alcenos: CnH2n (eteno CH₂=CH₂); alcinos: CnH2n-2 (etino CH≡CH). O benzeno (C₆H₆) é hidrocarboneto aromático, plano, com ligações alternadas." },
      { front: "Identifique a função de cada grupo: –OH em carbono saturado; –OH no anel aromático; –CHO; >C=O entre carbonos; –COOH; –COO–; –NH₂; –CO–NH₂.", back: "Álcool; fenol; aldeído; cetona; ácido carboxílico; éster; amina; amida. Exemplos: etanol, fenol, etanal, acetona, ácido acético, acetato de etila, metilamina e acetamida." },
      { front: "Explique a isomeria plana e a geométrica, dê exemplos de isomeria plana e a condição para haver cis-trans.", back: "Plana (mesma fórmula molecular, estruturas diferentes): função (etanol/dimetil-éter), cadeia (n-butano/isobutano), posição (1-propanol/2-propanol) e metameria (acetato de etila/propanoato de metila). Geométrica: cada carbono da dupla precisa de dois grupos diferentes; o but-2-eno tem cis e trans, o 2-metilbut-2-eno não." },
      { front: "Classifique: (a) CH₄ + Cl₂ sob luz UV → CH₃Cl + HCl; (b) benzeno + HNO₃/H₂SO₄ → nitrobenzeno + água.", back: "As duas são substituições: (a) halogenação de alcano e (b) nitração do benzeno. Um átomo de H é trocado por Cl e por NO₂, respectivamente." },
      { front: "O que ocorre em eteno + Br₂, eteno + H₂O (catálise ácida) e propeno + HBr? Que regra se aplica no último caso?", back: "Adição à dupla: 1,2-dibromoetano (descora a água de bromo), etanol e 2-bromopropano. Para HX em alceno desigualmente hidrogenado vale Markovnikov: o H vai para o carbono mais hidrogenado." },
      { front: "Quais são os produtos da desidratação do etanol com H₂SO₄ a 170 °C e da reação de bromoetano com KOH alcoólico?", back: "Ambas são eliminações e produzem eteno: etanol → eteno + água; bromoetano → eteno + KBr + água. Forma-se preferencialmente o alceno mais substituído (regra de Saytzeff)." },
      { front: "O que ocorre na oxidação de álcoois primário, secundário e terciário com KMnO₄ em meio ácido? E na fermentação da glicose?", back: "Primário: aldeído e depois ácido carboxílico (etanol → etanal → ácido acético); secundário: cetona (2-propanol → propanona); terciário: não oxida em condições brandas. Fermentação: C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂." },
      { front: "O que é esterificação e saponificação? Como o sabão limpa a gordura e por que perde eficiência em água dura?", back: "Esterificação: ácido + álcool ⇌ éster + água (ácido acético + etanol → acetato de etila). Saponificação: hidrólise básica de éster ou gordura → sabão (carboxilato) + glicerol. O sabão tem cabeça hidrofílica e cauda lipofílica e forma micelas; em água dura, Ca²⁺ e Mg²⁺ formam sais insolúveis. Detergentes sulfonados funcionam em água dura." },
      { front: "Diferencie polimerização por adição e por condensação, citando exemplos.", back: "Adição: monômeros insaturados se somam sem perder átomos (eteno → polietileno; cloreto de vinila → PVC; estireno → poliestireno). Condensação: união com eliminação de molécula pequena, em geral água (ácido + álcool → poliéster/PET; diácido + diamina → náilon; aminoácidos → proteínas)." },
      { front: "Escreva a equação de estado dos gases ideais e as relações das transformações isotérmica, isobárica e isovolumétrica.", back: "pV = nRT (R = 0,082 atm·L/(mol·K) ou 8,31 J/(mol·K); T em kelvin). Para massa fixa, pV/T = constante: isotérmica (Boyle): pV = cte; isobárica (Charles): V/T = cte; isovolumétrica (Gay-Lussac): p/T = cte." },
      { front: "Como se calcula a densidade de um gás? Enuncie a lei de Dalton e relacione fração molar e pressão parcial.", back: "d = pM/(RT): nas mesmas condições, maior M ⇒ maior densidade (CO₂ afunda, H₂ sobe). Dalton: p_total = Σp_i. A fração molar x_i = n_i/n_total é igual à fração em volume, e p_i = x_i·p_total." },
      { front: "Quais são as quatro propriedades coligativas? Do que elas dependem e qual é a fórmula geral? Dê K_e e K_c da água.", back: "Tonoscopia (Δp/p₀ = K_t·M·i), ebulioscopia (ΔT_e = K_e·M·i), crioscopia (ΔT_c = K_c·M·i) e osmoscopia (π = M·R·T·i). Dependem só do número de partículas (i de van't Hoff; M em mol/kg nas três primeiras). Água: K_e = 0,52 e K_c = 1,86 °C·kg/mol." },
      { front: "O que é osmose e por que o soro fisiológico (0,9% de NaCl) é usado em vez de água pura?", back: "Osmose é a passagem do solvente, por membrana semipermeável, para a solução mais concentrada. O soro 0,9% (≈ 0,15 mol/L de NaCl, ≈ 0,3 mol/L de partículas) é isotônico ao sangue e não deforma as hemácias; água pura seria hipotônica e as faria estourar." }
    ]
  });

  /* ============================= QUIZZES (B) ============================= */

  data.quizzes.push({
    id: "quiz-fis-termo-ondas-hidro",
    subjectId: "fisica",
    title: "Termologia, Ondas, Óptica e Hidrostática — Quiz",
    questions: [
      {
        prompt: "Em um dia de forte calor, um termômetro marcou 39,0 °C na sombra. Qual é esse valor na escala Fahrenheit?",
        options: ["70,2 °F", "102,2 °F", "102,0 °F", "99,0 °F"],
        answer: 1,
        explanation: "Usando T_F = 1,8·T_C + 32: T_F = 1,8·39,0 + 32 = 70,2 + 32 = 102,2 °F. A alternativa 70,2 °F esquece de somar 32 (que é apenas a multiplicação por 1,8). As demais não respeitam a proporção entre as escalas (cada 1 °C vale 1,8 °F)."
      },
      {
        prompt: "Uma barra de aço de 30 m tem coeficiente de dilatação linear α = 1,0 × 10⁻⁵ °C⁻¹. Ao sofrer uma variação de temperatura de 40 °C, sua dilatação linear será de:",
        options: ["1,2 cm", "0,12 cm", "12 cm", "0,012 cm"],
        answer: 0,
        explanation: "ΔL = L₀·α·ΔT = 30 · 1,0×10⁻⁵ · 40 = 0,012 m = 1,2 cm. A opção 0,12 cm erra a potência de 10 ao converter; 12 cm superestima a dilatação em dez vezes."
      },
      {
        prompt: "Para preparar uma bebida gelada, coloca-se 100 g de gelo a 0 °C em um copo. Qual é a quantidade de calor necessária para derreter totalmente o gelo, mantendo a água resultante a 0 °C? (calor latente de fusão da água = 80 cal/g)",
        options: ["80 cal", "800 cal", "8 000 cal", "80 000 cal"],
        answer: 2,
        explanation: "Como a temperatura não muda durante a fusão, usa-se o calor latente: Q = m·L = 100 g · 80 cal/g = 8 000 cal = 8 kcal. A opção 80 cal seria o calor para apenas 1 g; 800 cal corresponde a 10 g, e 80 000 cal tem fator 10 a mais."
      },
      {
        prompt: "Um balão flexível contém um gás ideal ocupando 2,0 L a 300 K. O gás é aquecido até 600 K, mantendo-se a pressão constante. O novo volume será de:",
        options: ["1,0 L", "2,0 L", "6,0 L", "4,0 L"],
        answer: 3,
        explanation: "Na transformação isobárica, V/T é constante: V₂ = V₁·T₂/T₁ = 2,0 · 600/300 = 4,0 L. A opção 1,0 L corresponderia a resfriar o gás pela metade, e as temperaturas devem ser usadas em kelvin (a razão 600/300 já está adequada)."
      },
      {
        prompt: "Uma máquina térmica recebe 800 J de calor da fonte quente e realiza 240 J de trabalho útil por ciclo. O rendimento da máquina e o calor rejeitado para a fonte fria são, respectivamente:",
        options: ["30% e 560 J", "30% e 1 040 J", "33% e 560 J", "70% e 560 J"],
        answer: 0,
        explanation: "η = W/Q_quente = 240/800 = 0,30 = 30%. Pela conservação da energia, Q_quente = W + Q_fria, logo Q_fria = 800 - 240 = 560 J. Os 70% representam a fração de calor rejeitada, não o rendimento, e 1 040 J viria de somar em vez de subtrair o trabalho."
      },
      {
        prompt: "Uma emissora de rádio FM transmite em 100 MHz. Considerando a velocidade das ondas de rádio no ar igual a 3,0 × 10⁸ m/s, o comprimento de onda dessa transmissão é de aproximadamente:",
        options: ["3,0 m", "0,33 m", "30 m", "3,0 × 10¹⁶ m"],
        answer: 0,
        explanation: "De v = λ·f, λ = v/f = 3,0×10⁸/(100×10⁶) = 3,0 m. A opção 0,33 m inverte a razão (f/v), e 3,0 × 10¹⁶ m viria de multiplicar v por f em vez de dividir."
      },
      {
        prompt: "Uma pessoa deixa escapar um grito a 34 m de uma parede plana e ouve o eco. Sendo 340 m/s a velocidade do som no ar, o intervalo de tempo entre o grito e a audição do eco é de:",
        options: ["0,1 s", "0,4 s", "0,2 s", "1,0 s"],
        answer: 2,
        explanation: "O som precisa ir até a parede e voltar, percorrendo 2d = 68 m: Δt = 2d/v = 68/340 = 0,2 s. A opção 0,1 s considera apenas a ida, esquecendo o percurso de volta."
      },
      {
        prompt: "Uma ambulância se aproxima de uma praça com a sirene ligada. Para uma pessoa parada na praça, em relação ao som emitido pela sirene, o som percebido tem:",
        options: ["frequência menor e é percebido como mais grave", "a mesma frequência, apenas mais intenso", "frequência maior e se propaga mais rápido no ar", "frequência maior e é percebido como mais agudo"],
        answer: 3,
        explanation: "Pelo efeito Doppler, a aproximação relativa entre fonte e observador aumenta a frequência percebida, tornando o som mais agudo. A velocidade do som no ar depende do meio (sobretudo da temperatura), e não do movimento da sirene, por isso a opção que fala em propagação mais rápida está errada."
      },
      {
        prompt: "Uma pessoa com miopia não enxerga bem objetos distantes porque, sem correção, a imagem se forma ____ da retina. A lente adequada para corrigir esse defeito é ____.",
        options: ["convergente — depois", "divergente — antes", "convergente — antes", "divergente — depois"],
        answer: 1,
        explanation: "Na miopia, o olho é alongado ou o sistema refrator é muito convergente, e a imagem se forma antes da retina; a lente divergente afasta os raios, deslocando a imagem até a retina. Na hipermetropia ocorre o oposto: imagem depois da retina, corrigida com lente convergente."
      },
      {
        prompt: "Um mergulhador está a 20 m de profundidade em água de massa específica 1 000 kg/m³, em um local com g = 10 m/s² e pressão atmosférica de 1,0 × 10⁵ Pa na superfície. A pressão total a que o mergulhador está submetido é de:",
        options: ["1,0 × 10⁵ Pa", "2,0 × 10⁵ Pa", "3,0 × 10⁵ Pa", "4,0 × 10⁵ Pa"],
        answer: 2,
        explanation: "Pelo Teorema de Stevin, p = p_atm + d·g·h = 1,0×10⁵ + 1 000·10·20 = 1,0×10⁵ + 2,0×10⁵ = 3,0×10⁵ Pa. A opção 2,0×10⁵ Pa esquece de somar a pressão atmosférica sobre a superfície livre."
      }
    ]
  });

  data.quizzes.push({
    id: "quiz-fis-eletromag-momento-grav",
    subjectId: "fisica",
    title: "Eletromagnetismo, Momento, Colisões, Gravitação e Estática — Quiz",
    questions: [
      {
        prompt: "Duas pequenas esferas carregadas com q₁ = 2,0 μC e q₂ = 3,0 μC estão no vácuo, separadas por 0,30 m. A força elétrica entre elas tem módulo de: (k = 9,0 × 10⁹ N·m²/C²)",
        options: ["0,60 N", "0,18 N", "6,0 N", "1,8 N"],
        answer: 0,
        explanation: "Pela Lei de Coulomb, F = k·|q₁·q₂|/d² = 9,0×10⁹ · (2,0×10⁻⁶ · 3,0×10⁻⁶)/(0,30)² = 0,054/0,09 = 0,60 N. A opção 0,18 N usa a distância sem elevar ao quadrado (0,054/0,30), e 6,0 N erra a potência de 10 no denominador."
      },
      {
        prompt: "Uma carga puntiforme Q = 4,0 μC está no vácuo. O módulo do campo elétrico criado por ela em um ponto a 20 cm de distância é de: (k = 9,0 × 10⁹ N·m²/C²)",
        options: ["1,8 × 10⁵ N/C", "3,6 × 10⁵ N/C", "9,0 × 10⁵ N/C", "9,0 × 10⁶ N/C"],
        answer: 2,
        explanation: "E = k·|Q|/r² = 9,0×10⁹ · 4,0×10⁻⁶/(0,20)² = 3,6×10⁴/0,04 = 9,0×10⁵ N/C. A opção 1,8×10⁵ N/C divide por r (0,20) sem elevar ao quadrado; 9,0×10⁶ N/C erra a potência de 10 em uma casa."
      },
      {
        prompt: "Um resistor de resistência 20 Ω é ligado a uma fonte de 12 V. A corrente que o atravessa e a potência dissipada são, respectivamente:",
        options: ["0,60 A e 3,6 W", "0,60 A e 7,2 W", "1,7 A e 20 W", "0,30 A e 3,6 W"],
        answer: 1,
        explanation: "Pela Lei de Ohm, i = U/R = 12/20 = 0,60 A; a potência é P = U·i = 12 · 0,60 = 7,2 W (ou U²/R = 144/20). A opção 3,6 W usa metade da corrente (0,30 A), ignorando que a corrente é 12/20."
      },
      {
        prompt: "Uma espira plana de área 0,50 m² está perpendicular a um campo magnético uniforme que varia de 0,40 T para zero em 0,20 s. A força eletromotriz média induzida na espira é de:",
        options: ["0,20 V", "0,40 V", "1,0 V", "4,0 V"],
        answer: 2,
        explanation: "O fluxo inicial é Φ = B·A = 0,40 · 0,50 = 0,20 Wb e o final é zero. Pela Lei de Faraday, ε = |ΔΦ|/Δt = 0,20/0,20 = 1,0 V. A opção 0,20 V corresponde apenas ao fluxo inicial e esquece de dividir pelo intervalo de tempo."
      },
      {
        prompt: "Uma bola de 0,50 kg chega a uma parede com velocidade de 10 m/s e retorna na mesma direção com 8,0 m/s. Considerando positiva a direção de chegada, qual é o módulo do impulso exercido pela parede sobre a bola?",
        options: ["1,0 N·s", "4,5 N·s", "9,0 N·s", "18 N·s"],
        answer: 2,
        explanation: "Q_inicial = 0,50 · 10 = 5,0 kg·m/s e Q_final = 0,50 · (-8,0) = -4,0 kg·m/s (sentido invertido). I = ΔQ = -4,0 - 5,0 = -9,0 N·s, cujo módulo é 9,0 N·s. A opção 1,0 N·s usa apenas a diferença de velocidades (2 m/s) sem considerar a inversão de sentido."
      },
      {
        prompt: "Um canhão de massa 98 kg, inicialmente em repouso, dispara horizontalmente um projétil de 2,0 kg a 300 m/s. Desprezando a massa dos gases e da pólvora, o módulo da velocidade de recuo do canhão é de aproximadamente:",
        options: ["6,1 m/s", "12 m/s", "3,0 m/s", "300 m/s"],
        answer: 0,
        explanation: "A quantidade de movimento total se conserva: 0 = 2,0·300 + 98·v ⇒ v = -600/98 ≈ -6,1 m/s. O sinal negativo indica sentido oposto ao do projétil. A opção 12 m/s viria de uma razão incorreta entre as massas."
      },
      {
        prompt: "Um carrinho de 2,0 kg, movendo-se a 6,0 m/s, colide frontalmente com um carrinho de 4,0 kg em repouso. Após o choque, os dois seguem juntos. A velocidade do conjunto é de:",
        options: ["1,0 m/s", "3,0 m/s", "4,0 m/s", "2,0 m/s"],
        answer: 3,
        explanation: "Como a colisão é perfeitamente inelástica, conserva-se a quantidade de movimento: 2,0·6,0 = (2,0 + 4,0)·v ⇒ 12 = 6,0·v ⇒ v = 2,0 m/s. A opção 3,0 m/s divide 12 apenas por 4,0 (massa do carrinho parado), esquecendo o primeiro carrinho."
      },
      {
        prompt: "Duas esferas de massas 10 kg e 40 kg estão separadas por 1,0 m. A que distância da esfera de 10 kg o campo gravitacional resultante se anula?",
        options: ["0,20 m", "0,33 m", "0,50 m", "0,67 m"],
        answer: 1,
        explanation: "No ponto de campo nulo, G·10/x² = G·40/(1 - x)² ⇒ (1 - x)² = 4x² ⇒ 1 - x = 2x ⇒ x = 1/3 m ≈ 0,33 m. O ponto fica mais próximo da massa menor, pois a distância compensa a diferença de massa. 0,67 m corresponde a medi-lo a partir da esfera de 40 kg."
      },
      {
        prompt: "Dois satélites, A e B, percorrem órbitas circulares em torno da Terra. O raio da órbita de B é quatro vezes maior que o raio da órbita de A. A razão T_B/T_A entre os períodos orbitais é de:",
        options: ["2", "4", "16", "8"],
        answer: 3,
        explanation: "Pela 3ª Lei de Kepler, T²/r³ é constante para órbitas em torno da mesma massa, logo T ∝ r^(3/2). Assim, T_B/T_A = 4^(3/2) = (√4)³ = 2³ = 8. A opção 2 usaria uma proporção linear e 16 viria de elevar 4 ao quadrado em vez de 4^(3/2)."
      },
      {
        prompt: "Uma tábua homogênea de 20 kg e 4,0 m está apoiada em dois cavaletes, um em cada extremidade. Um pacote de 40 kg é colocado sobre a tábua a 1,0 m da extremidade esquerda. Adotando g = 10 m/s², as forças normais nos apoios esquerdo e direito são, respectivamente:",
        options: ["400 N e 200 N", "200 N e 400 N", "300 N e 300 N", "450 N e 150 N"],
        answer: 0,
        explanation: "O peso total é 400 N (pacote) + 200 N (tábua) = 600 N. Tomando momentos em relação ao apoio esquerdo: N_D·4,0 = 400·1,0 + 200·2,0 = 800 ⇒ N_D = 200 N. Como em equilíbrio ΣF = 0, N_E = 600 - 200 = 400 N. A opção 200 N e 400 N inverteria os apoios, mas a carga está mais perto do esquerdo, que suporta mais."
      }
    ]
  });

  data.quizzes.push({
    id: "quiz-qui-termo-cinetica-eletro",
    subjectId: "quimica",
    title: "Termoquímica, Cinética, Equilíbrio e Eletroquímica — Quiz",
    questions: [
      {
        prompt: "A combustão completa do hidrogênio é representada por 2 H₂(g) + O₂(g) → 2 H₂O(l), com ΔH = -572 kJ por equação. A entalpia de formação da água líquida, em kJ/mol, é:",
        options: ["-572", "-286", "+286", "+572"],
        answer: 1,
        explanation: "A entalpia de formação se refere à formação de 1 mol da substância: basta dividir a equação por 2, o que divide o ΔH por 2: -572/2 = -286 kJ/mol. O valor -572 kJ corresponde à formação de 2 mol de água, e o sinal positivo contraria o fato de a combustão ser exotérmica."
      },
      {
        prompt: "Considere: I. C(grafita) + O₂(g) → CO₂(g), ΔH = -394 kJ/mol; II. H₂(g) + ½ O₂(g) → H₂O(l), ΔH = -286 kJ/mol; III. CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l), ΔH = -890 kJ/mol. Pela Lei de Hess, a entalpia de formação do metano, C(grafita) + 2 H₂(g) → CH₄(g), é:",
        options: ["+76 kJ/mol", "-1 856 kJ/mol", "-68 kJ/mol", "-76 kJ/mol"],
        answer: 3,
        explanation: "Somam-se I + 2·II e inverte-se III: -394 + 2(-286) - (-890) = -394 - 572 + 890 = -76 kJ/mol. A opção +76 kJ/mol inverte o sinal final, e -1 856 kJ/mol soma todos os valores sem inverter a combustão do metano."
      },
      {
        prompt: "Na síntese da amônia, N₂(g) + 3 H₂(g) → 2 NH₃(g), sabendo que as energias de ligação são E(N≡N) = 945 kJ/mol, E(H–H) = 436 kJ/mol e E(N–H) = 391 kJ/mol, o ΔH da reação é:",
        options: ["-93 kJ/mol", "+93 kJ/mol", "-2 346 kJ/mol", "-1 308 kJ/mol"],
        answer: 0,
        explanation: "ΔH = ΣE(rompidas) - ΣE(formadas) = (945 + 3·436) - (6·391) = 2 253 - 2 346 = -93 kJ/mol. A opção +93 kJ/mol troca a ordem da subtração, e -2 346 kJ/mol considera apenas a energia liberada na formação das ligações, sem descontar a energia gasta para romper as dos reagentes."
      },
      {
        prompt: "Uma reação apresenta ΔH = -50 kJ/mol e ΔS = +100 J/(mol·K). A 300 K, a variação da energia livre de Gibbs (ΔG) e a conclusão sobre a espontaneidade são:",
        options: ["-80 kJ/mol; espontânea", "-20 kJ/mol; espontânea", "+80 kJ/mol; não espontânea", "-14 kJ/mol; espontânea"],
        answer: 0,
        explanation: "ΔG = ΔH - T·ΔS = -50 000 J/mol - 300 K · 100 J/(mol·K) = -50 000 - 30 000 = -80 000 J/mol = -80 kJ/mol. Como ΔG < 0, a reação é espontânea a 300 K. O valor -20 kJ/mol viria de somar T·ΔS em vez de subtrair, errando o sinal."
      },
      {
        prompt: "Em um laboratório, ao se aquecer o sistema reagente, a velocidade de formação dos produtos aumenta. A explicação correta é que o aumento da temperatura:",
        options: ["aumenta a energia de ativação da reação", "diminui a energia de ativação da reação", "aumenta a fração de colisões eficazes, pois mais moléculas superam a energia de ativação", "aumenta o ΔH da reação, tornando-a mais exotérmica"],
        answer: 2,
        explanation: "Com mais energia térmica, as moléculas colidem mais vezes por segundo e uma fração maior delas possui energia igual ou superior à energia de ativação, aumentando as colisões eficazes. A energia de ativação depende do caminho da reação (um catalisador a reduz), e não da temperatura, e o ΔH não é alterado dessa forma."
      },
      {
        prompt: "Um catalisador adequado é adicionado a uma reação reversível que já está em equilíbrio. Sobre o efeito observado, assinale a alternativa correta:",
        options: ["Aumenta o rendimento, deslocando o equilíbrio para os produtos", "Aumenta a energia de ativação da reação direta", "Abaixa a energia de ativação e acelera os dois sentidos, sem alterar o equilíbrio", "Altera a entalpia da reação, tornando-a exotérmica"],
        answer: 2,
        explanation: "O catalisador oferece um caminho alternativo com menor energia de ativação, o que acelera igualmente as reações direta e inversa. Com isso, o equilíbrio é atingido mais rápido, mas a composição final e o valor de K não mudam, e o ΔH permanece o mesmo, pois depende apenas dos estados inicial e final."
      },
      {
        prompt: "No processo Haber, N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g), com ΔH < 0, para aumentar o rendimento de amônia no equilíbrio, deve-se:",
        options: ["aumentar a pressão e diminuir a temperatura", "aumentar a temperatura e diminuir a pressão", "adicionar catalisador e aumentar a temperatura", "diminuir a pressão e diminuir a temperatura"],
        answer: 0,
        explanation: "Aumentar a pressão desloca o equilíbrio para o lado com menos mols de gás (2 mol de NH₃ contra 4 mol de reagentes, para a direita). Como a reação direta é exotérmica, diminuir a temperatura também desloca para a direita. O catalisador não desloca o equilíbrio, e diminuir a pressão deslocaria para a esquerda."
      },
      {
        prompt: "Em um laboratório, três soluções aquosas de mesma concentração foram preparadas com NaCl, CH₃COONa e NH₄Cl. Os valores de pH esperados para essas soluções são, respectivamente:",
        options: ["ácido, neutro e básico", "básico, neutro e ácido", "neutro, básico e ácido", "neutro, ácido e básico"],
        answer: 2,
        explanation: "NaCl é sal de ácido forte e base forte: nenhum íon hidrolisa e a solução é neutra. CH₃COONa tem o ânion acetato, que hidrolisa (CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻) e deixa a solução básica. NH₄Cl tem o cátion amônio, que hidrolisa (NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺) e deixa a solução ácida."
      },
      {
        prompt: "Na reação 2 Al(s) + 3 CuSO₄(aq) → Al₂(SO₄)₃(aq) + 3 Cu(s), qual espécie é oxidada e qual é o agente oxidante?",
        options: ["O Al é oxidado e atua como agente oxidante", "O Cu²⁺ é oxidado e atua como agente redutor", "O Al é reduzido e atua como agente redutor", "O Al é oxidado e o Cu²⁺ atua como agente oxidante"],
        answer: 3,
        explanation: "O Al passa de Nox 0 para +3, perde elétrons e portanto sofre oxidação, atuando como agente redutor. O Cu²⁺ passa de +2 para 0, ganha elétrons e sofre redução, atuando como agente oxidante. A opção que chama o Al de agente oxidante confunde a substância oxidada com o agente oxidante."
      },
      {
        prompt: "Sobre a eletrólise aquosa de NaCl com eletrodos de grafite, assinale a alternativa correta:",
        options: ["No cátodo deposita-se sódio metálico e no ânodo forma-se cloro gasoso", "No cátodo forma-se H₂, no ânodo forma-se Cl₂ e a solução resultante fica básica", "No cátodo forma-se O₂ e no ânodo forma-se H₂, e a solução fica ácida", "O processo é espontâneo e ocorre sem fonte externa, como numa pilha"],
        answer: 1,
        explanation: "Na eletrólise aquosa, a água compete com os íons: no cátodo ocorre redução da água (formando H₂ e OH⁻), em vez de deposição de sódio, e no ânodo de grafite o cloreto se oxida a Cl₂. Os OH⁻ deixados na solução tornam o meio básico. A eletrólise é não espontânea e exige uma fonte externa de energia."
      }
    ]
  });

  data.quizzes.push({
    id: "quiz-qui-organica-gases",
    subjectId: "quimica",
    title: "Química Orgânica, Reações, Gases e Coligativas — Quiz",
    questions: [
      {
        prompt: "A substância de fórmula estrutural CH₃–CO–CH₃ (propanona, também chamada de acetona) pertence à função:",
        options: ["aldeído", "cetona", "éster", "álcool"],
        answer: 1,
        explanation: "A propanona tem o grupo carbonila (>C=O) entre dois carbonos, o que caracteriza a função cetona. Um aldeído teria o grupo –CHO na extremidade (como o propanal, CH₃CH₂CHO), um éster teria –COO– e um álcool teria –OH, grupos ausentes nessa estrutura."
      },
      {
        prompt: "O composto de fórmula CH₃CH₂COOCH₃ (propanoato de metila) pertence à função:",
        options: ["ácido carboxílico", "éter", "éster", "cetona"],
        answer: 2,
        explanation: "O grupo –COO– ligando duas cadeias carbônicas caracteriza um éster, no caso o propanoato de metila. O ácido carboxílico teria –COOH (ácido propanoico), o éter teria apenas C–O–C sem carbonila e a cetona teria >C=O entre carbonos, sem o oxigênio ligado a outra cadeia."
      },
      {
        prompt: "No eteno (CH₂=CH₂) e no etino (CH≡CH), a hibridização dos átomos de carbono é, respectivamente:",
        options: ["sp² e sp", "sp³ e sp²", "sp² e sp³", "sp e sp²"],
        answer: 0,
        explanation: "No eteno há uma ligação dupla e duas simples em cada carbono, o que corresponde à hibridização sp² (geometria plana, ângulos de 120°). No etino há uma tripla e uma simples, correspondendo à hibridização sp (geometria linear, 180°). A hibridização sp³ aparece apenas quando o carbono faz quatro ligações simples, como no etano."
      },
      {
        prompt: "Qual dos pares abaixo representa isômeros de função?",
        options: ["n-butano e isobutano", "1-propanol e 2-propanol", "cis-but-2-eno e trans-but-2-eno", "etanol e dimetil-éter"],
        answer: 3,
        explanation: "Etanol (CH₃CH₂OH) e dimetil-éter (CH₃OCH₃) têm a mesma fórmula molecular C₂H₆O, mas funções diferentes (álcool e éter): é a isomeria de função. n-butano e isobutano são isômeros de cadeia; 1-propanol e 2-propanol, de posição; cis e trans-but-2-eno, isômeros geométricos."
      },
      {
        prompt: "Qual dos compostos abaixo NÃO apresenta isomeria geométrica cis-trans?",
        options: ["But-2-eno", "2-metilbut-2-eno", "Pent-2-eno", "1,2-dicloroeteno"],
        answer: 1,
        explanation: "No 2-metilbut-2-eno, um dos carbonos da dupla está ligado a duas metilas iguais, condição que impede a existência de cis-trans. No but-2-eno (CH₃ e H em cada carbono), no pent-2-eno e no 1,2-dicloroeteno (H e Cl em cada carbono) os dois carbonos da dupla têm grupos diferentes, portanto há isomeria geométrica."
      },
      {
        prompt: "A reação CH₃CH₂OH → CH₂=CH₂ + H₂O, em presença de H₂SO₄ concentrado e aquecimento a cerca de 170 °C, é classificada como:",
        options: ["substituição", "adição", "eliminação", "oxidação"],
        answer: 2,
        explanation: "A molécula de água é retirada do álcool (desidratação) e surge uma ligação dupla entre os carbonos, o que caracteriza uma eliminação. A adição seria o processo inverso, a substituição trocaria um grupo por outro e a oxidação de álcool primário formaria aldeído ou ácido carboxílico."
      },
      {
        prompt: "O PET, usado em garrafas, é produzido pela reação entre ácido tereftálico e etilenoglicol, com eliminação de moléculas de água. Esse processo é um exemplo de:",
        options: ["polimerização por adição", "hidrólise de éster", "polimerização por condensação", "saponificação"],
        answer: 2,
        explanation: "Os monômeros se unem formando o poliéster (PET) e eliminando água, o que caracteriza a polimerização por condensação. A polimerização por adição ocorre com monômeros insaturados e não elimina átomos (como no polietileno e no PVC); hidrólise e saponificação são quebras de ésteres."
      },
      {
        prompt: "A densidade do oxigênio gasoso (M = 32 g/mol) a 1,0 atm e 300 K é aproximadamente: (R = 0,082 atm·L/(mol·K))",
        options: ["1,30 g/L", "13,0 g/L", "0,77 g/L", "32 g/L"],
        answer: 0,
        explanation: "Pela equação dos gases ideais, d = p·M/(R·T) = 1,0 · 32/(0,082 · 300) = 32/24,6 ≈ 1,30 g/L. A opção 0,77 g/L inverte a relação (24,6/32), e 32 g/L ignora a temperatura ao confundir a massa molar com a densidade."
      },
      {
        prompt: "Considerando soluções aquosas de mesma molalidade (1 mol de soluto por kg de água), qual delas provoca o maior efeito coligativo?",
        options: ["Glicose (C₆H₁₂O₆)", "Cloreto de sódio (NaCl)", "Cloreto de cálcio (CaCl₂)", "Sulfato de alumínio (Al₂(SO₄)₃)"],
        answer: 3,
        explanation: "Os efeitos coligativos dependem do número de partículas em solução, dado pelo fator de van't Hoff (i): glicose (molecular) tem i = 1; NaCl libera 2 íons por fórmula; CaCl₂ libera 3; Al₂(SO₄)₃ libera 5 (2 Al³⁺ + 3 SO₄²⁻). Por isso o sulfato de alumínio produz o maior efeito."
      },
      {
        prompt: "Uma solução aquosa contém 1 mol de glicose dissolvido em 1 kg de água. Sabendo que K_e = 0,52 °C·kg/mol e K_c = 1,86 °C·kg/mol, as temperaturas de ebulição e de congelamento da solução, sob 1 atm, são aproximadamente:",
        options: ["100,52 °C e -1,86 °C", "100,52 °C e -3,72 °C", "101,04 °C e -3,72 °C", "100,26 °C e -0,93 °C"],
        answer: 0,
        explanation: "A glicose é molecular, então i = 1, e a molalidade é 1 mol/kg. Na ebulioscopia, ΔT_e = K_e·M·i = 0,52 °C, logo a ebulição ocorre a 100,52 °C; na crioscopia, ΔT_c = K_c·M·i = 1,86 °C, logo a solução congela a -1,86 °C. Os valores 101,04 °C e -3,72 °C corresponderiam a um soluto iônico com i = 2, como o NaCl."
      }
    ]
  });

})();
