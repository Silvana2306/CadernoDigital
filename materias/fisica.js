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
