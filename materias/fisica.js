/* ============================================================================
   MATÉRIA: Física
   Para adicionar novos tópicos, basta inserir blocos { ... } em topics: [ ]
   ============================================================================ */
STUDY_DATA.push({
  id: "fisica",
  name: "Física",
  icon: "🚀",
  accent: "#3B73D1",
  accentBg: "#E3EEFF",
  topics: [
     {
      id: "fis-basica",
      title: "Física Básica",
      mindmap: {
        rootTitle: "Física Básica",
        rootSub: "Grandezas, Potência de 10, Conversões e Trigonometria — A base matemática indispensável para resolver qualquer questão de Física no ENEM",
        nodes: [
          {
            title: "Grandezas Físicas & Proporcionalidade",
            tone: "tone-lilac",
            items: [
              "<strong>Grandeza Escalar:</strong> Fica perfeitamente definida apenas com valor numérico + unidade (ex.: massa, tempo, temperatura, energia, distância).",
              "<strong>Grandeza Vetorial:</strong> Exige valor numérico + unidade + orientação (direção e sentido) (ex.: força, velocidade, aceleração, deslocamento).",
              "<strong>Análise de Proporção nas Fórmulas:</strong><br>• <em>Diretamente proporcional:</em> Grandezas no mesmo nível (ambas no numerador). Ex.: em F = m · a, dobrando <em>a</em> (com <em>m</em> fixo), dobra <em>F</em>.<br>• <em>Inversamente proporcional:</em> Uma no numerador e outra no denominador. Ex.: em v = ΔS / Δt, dobrando Δt (com ΔS fixo), <em>v</em> cai pela metade.<br>• <em>Atenção aos expoentes:</em> Na Lei da Gravitação F = G · m₁ · m₂ / d², F é inversamente proporcional ao quadrado da distância (d²). Se <em>d</em> triplica, F fica <strong>9 vezes menor</strong>!"
            ]
          },
          {
            title: "Potência de 10 & Ordem de Grandeza (OG)",
            tone: "tone-amber",
            items: [
              "<strong>Operações com Potência de 10:</strong><br>• <em>Multiplicação:</em> 10ᵃ · 10ᵇ = 10ᵃ⁺ᵇ (conserva a base e <strong>soma</strong> os expoentes).<br>• <em>Divisão:</em> 10ᵃ ÷ 10ᵇ = 10ᵃ⁻ᵇ (conserva a base e <strong>subtrai</strong> os expoentes).<br>• <em>Potenciação:</em> (10ᵃ)ⁿ = 10ᵃ·ⁿ (conserva a base e <strong>multiplica</strong> os expoentes).<br>• <em>Soma/Subtração:</em> SÓ pode fazer se os expoentes forem <strong>iguais</strong>! Ex.: 90 · 10³ + 4 · 10⁵ = 0,9 · 10⁵ + 4 · 10⁵ = 4,9 · 10⁵.",
              "<strong>Ordem de Grandeza (OG):</strong> Potência de 10 mais próxima do valor em notação científica (N · 10ˣ, com 1 ≤ N &lt; 10)."
            ],
            formula: "<strong>Ponto de corte exponencial: √10 ≈ 3,16</strong><br>Se N &lt; 3,16 ⇒ OG = 10ˣ (mantém o expoente)<br>Se N ≥ 3,16 ⇒ OG = 10ˣ⁺¹ (soma 1 ao expoente; cuidado: -8 + 1 = -7)"
          },
          {
            title: "Sistema Internacional (SI) & Prefixos Métricos",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Unidades Fundamentais do SI (Mecânica):</strong> Comprimento: <strong>metro (m)</strong> | Massa: <strong>quilograma (kg)</strong> | Tempo: <strong>segundo (s)</strong>."
            ],
            table: [
              ["Prefixo", "Símbolo", "Fator", "Prefixo", "Símbolo", "Fator"],
              ["giga", "G", "10⁹", "deci", "d", "10⁻¹"],
              ["mega", "M", "10⁶", "centi", "c", "10⁻²"],
              ["kilo", "k", "10³", "mili", "m", "10⁻³"],
              ["hecto", "h", "10²", "micro", "μ", "10⁻⁶"],
              ["deca", "da", "10¹", "nano", "n", "10⁻⁹"]
            ]
          },
          {
            title: "Conversões de Unidades (Tempo, Velocidade e Volume)",
            tone: "tone-emerald",
            items: [
              "<strong>Escalas Métricas:</strong><br>• <em>Comprimento (m):</em> cada casa anda × 10 (direita) ou ÷ 10 (esquerda).<br>• <em>Área (m²):</em> cada casa anda × 100 (direita) ou ÷ 100 (esquerda).<br>• <em>Volume (m³):</em> cada casa anda × 1.000 (direita) ou ÷ 1.000 (esquerda)."
            ],
            formula: "<strong>Atalhos Essenciais de Física:</strong><br>Tempo: 1 h = 60 min = 3.600 s | 1 min = 60 s<br>Velocidade: km/h —(÷ 3,6)→ m/s | m/s —(× 3,6)→ km/h<br>Capacidade: 1 m³ = 1.000 L | 1 dm³ = 1 L | 1 cm³ = 1 mL"
          },
          {
            title: "Triângulo Retângulo & Trigonometria na Física",
            tone: "tone-pink",
            items: [
              "<strong>Teorema de Pitágoras:</strong> Fundamental para somar vetores perpendiculares (ex.: deslocamentos Norte-Leste ou forças a 90°).<br>• <em>a² = b² + c²</em> (a = hipotenusa, oposta ao ângulo de 90°; b, c = catetos).<br>• <em>Triângulo Pitagórico Clássico (3, 4, 5):</em> Catetos 3 e 4 ⇒ Hipotenusa = 5 (vale para múltiplos: 6, 8, 10 / 9, 12, 15).",
              "<strong>Relações Trigonométricas (SOH-CAH-TOA):</strong> Muito usadas na decomposição de forças (Plano Inclinado) e lançamento oblíquo.<br>• sen(α) = Cateto Oposto / Hipotenusa<br>• cos(α) = Cateto Adjacente / Hipotenusa<br>• tg(α) = Cateto Oposto / Cateto Adjacente"
            ],
            formula: "<strong>Ângulos Notáveis:</strong><br>30°: sen = 1/2 | cos = √3/2 | tg = √3/3<br>45°: sen = √2/2 | cos = √2/2 | tg = 1<br>60°: sen = √3/2 | cos = 1/2 | tg = √3"
          }
        ]
      },
      practice: [
        {
          question: "O coração humano bate, em média, 70 vezes por minuto. Considerando que uma pessoa viva 80 anos (com 1 ano ≈ 365 dias), qual é a Ordem de Grandeza do número total de batimentos cardíacos dessa pessoa ao longo de toda a sua vida?<br>a) 10⁷ | b) 10⁸ | c) 10⁹ | d) 10¹⁰ | e) 10¹¹",
          answer: "c) 10⁹",
          steps: "<strong>1. Converter 80 anos para minutos:</strong><br>1 ano = 365 dias · 24 h · 60 min = 525.600 min<br>80 anos = 80 · 525.600 min = 42.048.000 min ≈ 4,2 · 10⁷ min<br><br><strong>2. Multiplicar pelos batimentos por minuto (70 bat/min):</strong><br>Total = 70 · (4,2 · 10⁷) = 294 · 10⁷ batimentos<br><br><strong>3. Escrever em Notação Científica (1 ≤ N &lt; 10):</strong><br>294 · 10⁷ = 2,94 · 10⁹ batimentos<br><br><strong>4. Determinar a Ordem de Grandeza (comparar N = 2,94 com √10 ≈ 3,16):</strong><br>Como 2,94 &lt; 3,16, mantemos o expoente 9 ⇒ OG = 10⁹<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "Para arrastar uma caixa pesada sobre um piso horizontal sem levantá-la, um trabalhador puxa uma corda inclinada de 30° em relação à horizontal, aplicando uma força de intensidade F = 200 N. Sabendo que sen(30°) = 0,50 e cos(30°) ≈ 0,87, qual é a intensidade da componente horizontal da força (Fx), responsável por puxar a caixa para a frente?<br>a) 100 N | b) 140 N | c) 174 N | d) 200 N | e) 230 N",
          answer: "c) 174 N",
          steps: "<strong>1. Identificar o triângulo retângulo formado pela força F (hipotenusa):</strong><br>• A componente horizontal (Fx) está 'colada' (adjacente) ao ângulo de 30°.<br>• A componente vertical (Fy) está oposta ao ângulo de 30°.<br><br><strong>2. Aplicar a relação do cosseno:</strong><br>cos(30°) = Cateto Adjacente / Hipotenusa = Fx / F<br><br><strong>3. Substituir os valores e calcular Fx:</strong><br>0,87 = Fx / 200<br>Fx = 200 · 0,87 = 174 N<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "Pela Segunda Lei de Newton, a força resultante (F) que atua sobre um corpo é dada por F = m · a, e pela Lei da Gravitação Universal, a atração gravitacional entre dois planetas é dada por Fg = G · M · m / d². Se a massa de um planeta (M) for dobrada e a distância (d) entre eles também for dobrada, o que acontece com a força gravitacional (Fg)?<br>a) Fica 4 vezes maior | b) Fica 2 vezes maior | c) Permanece igual | d) Cai pela metade | e) Fica 4 vezes menor",
          answer: "d) Cai pela metade",
          steps: "<strong>1. Analisar a fórmula Fg = (G · M · m) / d²:</strong><br>• M está no numerador (expoente 1) ⇒ dobrar M multiplica Fg por 2.<br>• d está no denominador ao quadrado (d²) ⇒ dobrar d divide Fg por 2² = 4.<br><br><strong>2. Combinar os dois fatores na nova força (Fg'):</strong><br>Fg' = (2 / 2²) · Fg = (2 / 4) · Fg = (1 / 2) · Fg<br><br><strong>Conclusão:</strong> A força gravitacional cai pela metade.<br><strong>Gabarito: D</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença fundamental entre uma grandeza escalar e uma grandeza vetorial?",
          highlight: "Orientação (direção e sentido)",
          explanation: "Grandezas escalares (massa, tempo) precisam só de valor e unidade; vetoriais (força, velocidade) exigem também direção e sentido."
        },
        {
          front: "Na Ordem de Grandeza de N · 10ˣ, qual é o número de corte que define se somamos +1 ao expoente x?",
          highlight: "√10 ≈ 3,16",
          explanation: "Se N < 3,16, mantém 10ˣ. Se N ≥ 3,16, soma 1 ao expoente (10ˣ⁺¹)."
        },
        {
          front: "Como somar ou subtrair dois números escritos em potência de 10 com expoentes diferentes (ex.: 4 · 10⁵ + 90 · 10³)?",
          highlight: "Igualar os expoentes primeiro",
          explanation: "Transforme 90 · 10³ em 0,9 · 10⁵ para depois somar os coeficientes: (4 + 0,9) · 10⁵ = 4,9 · 10⁵."
        },
        {
          front: "Quais potências de 10 representam os prefixos mili (m), micro (μ) e nano (n)?",
          highlight: "m = 10⁻³ | μ = 10⁻⁶ | n = 10⁻⁹",
          explanation: "Muito comuns em questões de corrente elétrica (mA), cargas elétricas (μC) e ondas (nm)."
        },
        {
          front: "Como converter rapidamente uma velocidade de km/h para m/s (unidade oficial do SI)?",
          highlight: "Dividir por 3,6",
          explanation: "Exemplo: 72 km/h ÷ 3,6 = 20 m/s. Para voltar de m/s para km/h, multiplique por 3,6."
        },
        {
          front: "Em uma fórmula como Ec = m · v² / 2, o que acontece com a energia cinética (Ec) se a velocidade (v) triplicar?",
          highlight: "Fica 9 vezes maior (3²)",
          explanation: "Como v está elevado ao quadrado, qualquer fator aplicado a v afeta Ec ao quadrado."
        },
        {
          front: "Sem fazer conta de raiz, qual é a hipotenusa de um triângulo retângulo de catetos 6 m e 8 m?",
          highlight: "10 m",
          explanation: "É o triângulo pitagórico clássico (3, 4, 5) multiplicado por 2 (6, 8, 10)."
        },
        {
          front: "Em um triângulo retângulo, como calcular o seno e o cosseno de um ângulo α?",
          highlight: "sen(α) = Oposto / Hipotenusa e cos(α) = Adjacente / Hipotenusa",
          explanation: "Dica: o cosseno está colado no ângulo!"
        }
      ],
      fillblanks: [
        {
          type: "Conversão de Unidades (Velocidade no SI)",
          template: "Um carro trafega a 108 km/h em uma rodovia. Para converter essa velocidade para a unidade oficial do Sistema Internacional (m/s), devemos ___ por 3,6, obtendo ___.",
          answers: ["dividir", "30 m/s"],
          distractors: ["multiplicar", "388,8 m/s", "3 m/s"],
          explanation: "De km/h para m/s dividimos sempre por 3,6: 108 ÷ 3,6 = 30 m/s."
        },
        {
          type: "Ordem de Grandeza (Notação Científica)",
          template: "A massa de uma gota d'água é 0,00005 kg, que em notação científica vale 5 · 10⁻⁵ kg. Como o fator 5 é ___, somamos 1 ao expoente (-5 + 1) e obtemos Ordem de Grandeza igual a ___.",
          answers: ["≥ 3,16", "10⁻⁴ kg"],
          distractors: ["< 3,16", "10⁻⁶ kg", "10⁻⁵ kg"],
          explanation: "Como 5 ≥ 3,16, somamos +1 ao expoente negativo (-5 + 1 = -4), resultando em OG = 10⁻⁴ kg."
        },
        {
          type: "Proporcionalidade (Leitura de Fórmulas)",
          template: "Na fórmula da intensidade do campo elétrico E = k · Q / d², se a distância d entre a carga e o ponto analisado dobrar, a intensidade do campo E ficará ___ vezes ___.",
          answers: ["4", "menor"],
          distractors: ["2", "maior", "igual"],
          explanation: "Como d está no denominador elevado ao quadrado (d²), dobrar a distância divide E por 2² = 4."
        },
        {
          type: "Prefixos do SI (Submúltiplos)",
          template: "Um capacitor possui capacitância de 20 μF (microfarads). Substituindo o prefixo micro (μ) pela sua potência de 10 correspondente e ajustando para notação científica, temos 20 · ___ F, que equivale a ___.",
          answers: ["10⁻⁶", "2 · 10⁻⁵ F"],
          distractors: ["10⁻³", "10⁻⁹", "2 · 10⁻⁷ F"],
          explanation: "Micro (μ) equivale a 10⁻⁶. Assim, 20 · 10⁻⁶ F = 2 · 10¹ · 10⁻⁶ F = 2 · 10⁻⁵ F."
        },
        {
          type: "Triângulo Retângulo (Vetores Perpendiculares)",
          template: "Um barco navega 9 km para o Norte e, em seguida, 12 km para o Leste. Como essas direções formam um ângulo de 90°, o deslocamento resultante é a hipotenusa de um triângulo múltiplo do clássico (3, 4, 5) e vale ___, enquanto a distância total percorrida foi de ___.",
          answers: ["15 km", "21 km"],
          distractors: ["10 km", "108 km", "3 km"],
          explanation: "O triângulo (9, 12, 15) é o (3, 4, 5) multiplicado por 3 (deslocamento = 15 km); já a distância total é a soma 9 + 12 = 21 km."
        },
        {
          type: "Trigonometria (Decomposição de Forças)",
          template: "Ao decompor um vetor velocidade v que forma um ângulo θ com a horizontal, a componente horizontal vx está adjacente ao ângulo e é calculada por v · ___, enquanto a componente vertical vy é calculada por v · ___.",
          answers: ["cos(θ)", "sen(θ)"],
          distractors: ["tg(θ)", "1 / cos(θ)", "1 / sen(θ)"],
          explanation: "A componente colada (adjacente) ao ângulo usa cosseno (vx = v · cos θ), e a oposta usa seno (vy = v · sen θ)."
        }
      ]
    },
    {
      id: "fis-fundamentos",
      title: "Cinemática: Fundamentos, OG e SI",
      mindmap: {
        rootTitle: "CINEMÁTICA: CONCEITOS INICIAIS, OG E SI",
        rootSub: "Estudo dos movimentos sem analisar suas causas",
        nodes: [
          {
            title: "Notação Científica",
            tone: "tone-lilac",
            items: [
              "Escrita padronizada para números muito grandes ou pequenos.",
              "O fator <strong>N</strong> deve sempre estar entre 1 e 9,99... (1 ≤ N &lt; 10)."
            ],
            formula: "N · 10ˣ   (onde 1 ≤ N < 10 e x ∈ ℤ)"
          },
          {
            title: "Ordem de Grandeza (OG)",
            tone: "tone-amber",
            items: [
              "Potência de 10 mais próxima do valor real (corte exponencial: √10 ≈ <strong>3,16</strong>).",
              "Se <strong>N &lt; 3,16</strong> → OG = <strong>10ˣ</strong> (mantém expoente).",
              "Se <strong>N ≥ 3,16</strong> → OG = <strong>10ˣ⁺¹</strong> (soma 1 ao expoente; cuidado com negativos: -8 + 1 = -7)."
            ]
          },
          {
            title: "Sistema Internacional (SI)",
            tone: "tone-indigo",
            table: [
              ["Grandeza", "Unidade SI", "Símbolo"],
              ["Comprimento", "Metro", "m"],
              ["Tempo", "Segundo", "s"],
              ["Massa", "Quilograma", "kg"],
              ["Velocidade", "Metro por segundo", "m/s"]
            ]
          },
          {
            title: "Referencial & Corpo",
            tone: "tone-pink",
            items: [
              "<strong>Referencial:</strong> Ponto adotado para definir repouso ou movimento.",
              "<strong>Ponto Material:</strong> Dimensões desprezíveis frente ao trajeto (carro na rodovia).",
              "<strong>Corpo Extenso:</strong> Dimensões importam (trem atravessando ponte)."
            ]
          },
          {
            title: "ΔS vs. Distância (d)",
            tone: "tone-emerald",
            items: [
              "<strong>Deslocamento (ΔS = S_final - S_inicial):</strong> Variação entre fim e início (volta completa na pista → ΔS = 0).",
              "<strong>Distância (d):</strong> Tudo que o móvel efetivamente percorreu."
            ]
          }
        ]
      },
      practice: [
        {
          question: "Um vírus tem diâmetro médio de 0,000000085 m. Qual é sua Ordem de Grandeza (OG) em metros?",
          answer: "10⁻⁷ m",
          steps: "1) Passe para notação científica: 0,000000085 = 8,5 · 10⁻⁸ m. 2) Compare N com 3,16: como 8,5 ≥ 3,16, somamos +1 ao expoente: -8 + 1 = -7. Logo, OG = 10⁻⁷ m."
        },
        {
          question: "Um corredor completa 2 voltas e meia em uma pista circular de 400 m. Qual foi a distância percorrida (d)?",
          answer: "d = 1.000 m",
          steps: "Cada volta mede 400 m: 2,5 × 400 m = 1.000 m. (Atenção: se o exercício pedisse o deslocamento escalar ΔS após 2 voltas inteiras, seria 0 m, pois voltaria à posição inicial.)"
        }
      ],
      flashcards: [
        {
          front: "Na notação científica N · 10ˣ, qual intervalo numérico o fator N deve obedecer?",
          highlight: "1 ≤ N < 10",
          explanation: "N deve ser maior ou igual a 1 e estritamente menor que 10 antes de comparar com 3,16."
        },
        {
          front: "Qual é o número de corte para determinar a Ordem de Grandeza (OG) e como aplicá-lo?",
          highlight: "3,16 (√10)",
          explanation: "Se N < 3,16, a OG é 10ˣ. Se N ≥ 3,16, a OG é 10ˣ⁺¹."
        },
        {
          front: "Qual é a Ordem de Grandeza de 8,5 · 10⁻⁸ m?",
          highlight: "10⁻⁷ m",
          explanation: "Como 8,5 ≥ 3,16, somamos 1 ao expoente: -8 + 1 = -7."
        },
        {
          front: "Quais são as unidades fundamentais do SI para comprimento, tempo e massa?",
          highlight: "Metro (m), Segundo (s) e Quilograma (kg)",
          explanation: "Sempre converta km, minutos/horas e gramas para essas unidades antes de usar fórmulas padrão."
        },
        {
          front: "Qual a diferença entre Ponto Material e Corpo Extenso?",
          highlight: "Desprezibilidade das dimensões",
          explanation: "Ponto material tem dimensões desprezíveis no fenômeno; corpo extenso tem dimensões relevantes (ex: baliza)."
        },
        {
          front: "Um atleta dá 3 voltas completas em uma pista circular de 400 m. Qual o ΔS e qual a distância d?",
          highlight: "ΔS = 0 m  |  d = 1.200 m",
          explanation: "Como voltou ao ponto de partida, S_final = S_inicial (ΔS = 0), mas percorreu 3 × 400 m = 1.200 m."
        }
      ],
      fillblanks: [
        {
          type: "Cálculo passo a passo",
          template: "Para 8,5 · 10⁻⁸ m: como 8,5 é ___, somamos 1 ao expoente (-8 + 1) e obtemos OG = ___.",
          answers: ["≥ 3,16", "10⁻⁷ m"],
          distractors: ["< 3,16", "10⁻⁸ m", "10⁻⁹ m"],
          explanation: "Como 8,5 ≥ 3,16 (√10), somamos 1 ao expoente negativo: -8 + 1 = -7 → OG = 10⁻⁷ m."
        },
        {
          type: "Cálculo passo a passo",
          template: "Um atleta dá 3 voltas completas numa pista circular de 400 m: seu deslocamento ΔS vale ___ e a distância percorrida vale ___.",
          answers: ["0 m", "1.200 m"],
          distractors: ["400 m", "800 m", "1.600 m"],
          explanation: "Ao completar voltas e retornar ao início, ΔS = 0 m; já a distância total percorrida é 3 × 400 m = 1.200 m."
        },
        {
          type: "Sistema Internacional",
          template: "No Sistema Internacional (SI), comprimento é medido em ___, tempo em ___ e massa em ___.",
          answers: ["metro (m)", "segundo (s)", "quilograma (kg)"],
          distractors: ["quilômetro (km)", "grama (g)", "hora (h)"],
          explanation: "As unidades padrão do SI para comprimento, tempo e massa são m, s e kg, respectivamente."
        }
      ]
    },
    {
      id: "fis-vm",
      title: "Velocidade Média (Vm)",
      mindmap: {
        rootTitle: "VELOCIDADE ESCALAR MÉDIA (Vm)",
        rootSub: "Razão entre o deslocamento escalar e o intervalo de tempo",
        nodes: [
          {
            title: "Definição Matemática",
            tone: "tone-lilac",
            items: [
              "Indica quão rápido a posição varia em média no intervalo Δt.",
              "Atenção: usa o <strong>ΔS</strong> (deslocamento), e não necessariamente a distância total."
            ],
            formula: "Vm = ΔS / Δt   (onde ΔS = S - S₀ e Δt = t - t₀)"
          },
          {
            title: "Conversão Obrigatória",
            tone: "tone-amber",
            items: [
              "<strong>km/h → m/s:</strong> Divide por <strong>3,6</strong>.",
              "<strong>m/s → km/h:</strong> Multiplica por <strong>3,6</strong>.",
              "Exemplos: 36 km/h = 10 m/s | 72 km/h = 20 m/s | 108 km/h = 30 m/s."
            ],
            diagramKey: "fis-conversao"
          },
          {
            title: "Pegadinha: Ida e Volta",
            tone: "tone-pink",
            items: [
              "Nunca faça média aritmética simples (V₁ + V₂)/2!",
              "Calcule o tempo de ida (t₁ = d/V₁) e de volta (t₂ = d/V₂) e divida 2d por (t₁ + t₂)."
            ],
            formula: "Atalho (distâncias iguais): Vm = (2 · V₁ · V₂) / (V₁ + V₂)"
          },
          {
            title: "Trechos com Paradas",
            tone: "tone-indigo",
            items: [
              "O tempo em que o veículo fica parado (abastecendo/descansando) <strong>entra</strong> no Δt total!",
              "Δt_total = t_viagem + t_parado."
            ]
          }
        ]
      },
      practice: [
        {
          question: "Um carro faz um trajeto de ida a 90 km/h e volta pelo mesmo caminho a 60 km/h. Qual é a velocidade média no percurso total?",
          answer: "Vm = 72 km/h",
          steps: "Não faça (90+60)/2! Como as distâncias de ida e volta são iguais, use a média harmônica: Vm = (2 · 90 · 60) / (90 + 60) = 10.800 / 150 = 72 km/h."
        },
        {
          question: "Um ônibus percorre 240 km em 3 horas, mas fica mais 1 hora parado no meio do caminho para refeição. Qual foi sua Vm total?",
          answer: "Vm = 60 km/h",
          steps: "O tempo parado entra no intervalo total: Δt = 3 h + 1 h = 4 h. Logo, Vm = ΔS / Δt = 240 / 4 = 60 km/h."
        }
      ],
      flashcards: [
        {
          front: "Como converter uma velocidade de km/h para m/s e vice-versa?",
          highlight: "km/h → m/s (÷ 3,6)  |  m/s → km/h (× 3,6)",
          explanation: "Pois 1 km = 1.000 m e 1 h = 3.600 s (3.600 ÷ 1.000 = 3,6)."
        },
        {
          front: "Quanto vale 72 km/h em metros por segundo (m/s)?",
          highlight: "20 m/s",
          explanation: "72 ÷ 3,6 = 20 m/s."
        },
        {
          front: "Um carro vai de A até B a 90 km/h e volta de B até A a 60 km/h. Qual a Vm no percurso todo?",
          highlight: "72 km/h",
          explanation: "Média harmônica: Vm = (2 × 90 × 60) / (90 + 60) = 10.800 / 150 = 72 km/h."
        },
        {
          front: "Em uma viagem de 3 horas, o motorista fica 1 hora parado almoçando. Esse tempo parado entra na Vm?",
          highlight: "Sim, entra no Δt total",
          explanation: "A velocidade média considera o intervalo de tempo total decorrido entre o início e o fim da viagem."
        },
        {
          front: "Se um ciclista mantém Vm = 10 m/s durante 40 segundos, qual distância ele percorre em km?",
          highlight: "0,4 km",
          explanation: "ΔS = 10 × 40 = 400 m. Dividindo por 1.000, temos 0,4 km."
        }
      ],
      fillblanks: [
        {
          type: "Cálculo passo a passo",
          template: "Para converter 72 km/h em m/s, dividimos por ___: 72 ÷ 3,6 = ___.",
          answers: ["3,6", "20 m/s"],
          distractors: ["10", "25 m/s", "259,2 m/s"],
          explanation: "De km/h para m/s dividimos sempre por 3,6: 72 ÷ 3,6 = 20 m/s."
        },
        {
          type: "Cálculo passo a passo",
          template: "Ida a 90 km/h e volta a 60 km/h: Vm = (2 · 90 · 60) / (90 + 60) = ___ / ___ = 72 km/h.",
          answers: ["10.800", "150"],
          distractors: ["5.400", "75", "30"],
          explanation: "Na média harmônica para distâncias iguais: 2 × 90 × 60 = 10.800 e 90 + 60 = 150 → 10.800 ÷ 150 = 72 km/h."
        },
        {
          type: "Cálculo passo a passo",
          template: "Um ciclista a Vm = 10 m/s durante 40 s percorre ΔS = 10 · 40 = ___, o que equivale a ___.",
          answers: ["400 m", "0,4 km"],
          distractors: ["40 m", "4 km", "4.000 m"],
          explanation: "ΔS = 10 × 40 = 400 m. Como 1 km = 1.000 m, 400 ÷ 1.000 = 0,4 km."
        }
      ]
    },
    {
      id: "fis-mu",
      title: "Movimento Uniforme (MU) e Gráficos",
      mindmap: {
        rootTitle: "MOVIMENTO UNIFORME (MU)",
        rootSub: "Velocidade escalar constante e ≠ 0 • Aceleração nula (a = 0)",
        nodes: [
          {
            title: "Função Horária (\"Sorvete\")",
            tone: "tone-lilac",
            items: [
              "<strong>S:</strong> Posição final | <strong>S₀:</strong> Posição inicial.",
              "<strong>v:</strong> Velocidade constante | <strong>t:</strong> Instante de tempo.",
              "<strong>Encontro de móveis:</strong> Iguale as funções (S_A = S_B)."
            ],
            formula: "S = S₀ + v · t"
          },
          {
            title: "Classificação do Movimento",
            tone: "tone-amber",
            items: [
              "<strong>Progressivo (v &gt; 0):</strong> Anda a favor da orientação positiva (S aumenta).",
              "<strong>Retrógrado (v &lt; 0):</strong> Anda contra a orientação positiva (S diminui)."
            ]
          },
          {
            title: "Velocidade Relativa (Encontro/Ultrapassagem)",
            tone: "tone-indigo",
            items: [
              "<strong>Sentidos opostos:</strong> V_rel = V_A + V_B (soma).",
              "<strong>Mesmo sentido:</strong> V_rel = |V_A - V_B| (subtrai).",
              "Tempo de encontro: t = ΔS_inicial / V_rel."
            ]
          },
          {
            title: "Os 4 Gráficos do Movimento Uniforme",
            tone: "tone-emerald",
            items: [
              "<strong>S × t:</strong> Reta inclinada (inclinação = velocidade).",
              "<strong>v × t:</strong> Reta horizontal (área sob a reta = deslocamento ΔS)."
            ],
            hasMuGraphs: true
          }
        ]
      },
      practice: [
        {
          question: "Dois carros partem simultaneamente em sentidos opostos, separados por 240 km, com velocidades constantes de 70 km/h e 50 km/h. Após quanto tempo se encontram?",
          answer: "t = 2 horas",
          steps: "1) Sentidos opostos → soma as velocidades: V_rel = 70 + 50 = 120 km/h. 2) Divide a distância inicial pela velocidade relativa: t = 240 / 120 = 2 horas."
        },
        {
          question: "Um móvel segue a função S = 20 - 5t (SI). Classifique o movimento e calcule em qual instante ele passa pela origem (S = 0).",
          answer: "Movimento Retrógrado; t = 4 s",
          steps: "Como v = -5 m/s (negativa), o movimento é retrógrado. Para passar pela origem, fazemos S = 0 → 0 = 20 - 5t → 5t = 20 → t = 4 segundos."
        }
      ],
      flashcards: [
        {
          front: "Qual é a principal característica da velocidade e da aceleração no Movimento Uniforme (MU)?",
          highlight: "Velocidade constante (≠ 0) e aceleração nula (a = 0)",
          explanation: "O móvel percorre distâncias iguais em intervalos de tempo iguais."
        },
        {
          front: "Qual é a diferença entre Movimento Progressivo e Movimento Retrógrado?",
          highlight: "Progressivo (v > 0) vs. Retrógrado (v < 0)",
          explanation: "No progressivo o móvel avança na trajetória; no retrógrado retorna contra a orientação."
        },
        {
          front: "Qual equação determina a posição de um móvel no MU em qualquer instante t?",
          highlight: "S = S₀ + v · t",
          explanation: "Conhecida como função horária da posição (\"Sorvete\")."
        },
        {
          front: "Dois carros estão a 240 km um do outro e partem em sentidos opostos a 70 km/h e 50 km/h. Em quanto tempo se encontram?",
          highlight: "2 horas",
          explanation: "Sentidos opostos → soma velocidades: V_rel = 70 + 50 = 120 km/h. Tempo = 240 / 120 = 2 h."
        },
        {
          front: "Como é o formato do gráfico Posição × Tempo (S × t) no Movimento Uniforme?",
          highlight: "Reta inclinada",
          explanation: "Crescente se v > 0 (progressivo) e decrescente se v < 0 (retrógrado)."
        },
        {
          front: "O que representa numericamente a ÁREA abaixo da linha no gráfico Velocidade × Tempo (v × t)?",
          highlight: "Deslocamento escalar (ΔS)",
          explanation: "Como o gráfico v × t é um retângulo, Área = base (Δt) × altura (v) = ΔS."
        }
      ],
      fillblanks: [
        {
          type: "Fórmula",
          template: "A função horária da posição no MU é S = ___ + ___ · t, com aceleração igual a ___.",
          answers: ["S₀", "v", "0"],
          distractors: ["a", "t²", "Δt"],
          explanation: "No Movimento Uniforme, a velocidade é constante (a = 0) e a posição segue a função S = S₀ + v · t."
        },
        {
          type: "Cálculo passo a passo",
          template: "Dois carros em sentidos opostos a 70 km/h e 50 km/h têm V_rel = ___. Separados por 240 km, encontram-se em t = 240 / 120 = ___.",
          answers: ["120 km/h", "2 h"],
          distractors: ["20 km/h", "12 h", "4 h"],
          explanation: "Em sentidos opostos somamos as velocidades (70 + 50 = 120 km/h) e dividimos a distância inicial por V_rel: 240 ÷ 120 = 2 h."
        },
        {
          type: "Leitura de gráfico",
          template: "No gráfico v × t do MU, a reta é horizontal e a ___ sob a reta representa o ___.",
          answers: ["área", "deslocamento (ΔS)"],
          distractors: ["inclinação", "aceleração (a)", "tempo inicial"],
          explanation: "A área do retângulo formado sob a reta v × t corresponde a base (Δt) × altura (v) = deslocamento (ΔS)."
        }
      ]
    }
  ]
});
