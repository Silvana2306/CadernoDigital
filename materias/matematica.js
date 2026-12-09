/* ============================================================================
   MATÉRIA: Matemática
   Para adicionar novos tópicos, basta inserir blocos { ... } em topics: [ ]
   ============================================================================ */
STUDY_DATA.push({
  id: "matematica",
  name: "Matemática",
  icon: "📐",
  accent: "#B84A4A",
  accentBg: "#F8DEDE",
  topics: [
    {
      id: "mat-basica",
      title: "Matemática Básica",
      mindmap: {
        rootTitle: "Conceitos Iniciais",
        rootSub: "Fundamentos, Proporção e Equações → Ferramentas essenciais para interpretação, cálculo rápido e resolução de problemas do ENEM",
        nodes: [
          {
            title: "Conjuntos Numéricos e Dízimas",
            tone: "tone-lilac",
            items: [
              "<strong>Hierarquia:</strong> ℕ (Naturais: 0, 1, 2...) ⊂ ℤ (Inteiros: negativos e positivos) ⊂ ℚ (Racionais: frações a/b com b ≠ 0, decimais exatos e dízimas) ⊂ ℝ (Reais: ℚ ∪ 𝕀).",
              "<strong>Irracionais (𝕀):</strong> Decimais infinitos e não periódicos (ex.: π ≈ 3,14, √2 ≈ 1,41). Não viram fração.",
              "<strong>Fração Geratriz (Dízimas):</strong><br>• Dízima Simples: 0,555... = 5 / 9 (um 9 por algarismo do período)<br>• Dízima Composta: 0,2555... = (25 - 2) / 90 = 23 / 90<br><em>Regra:</em> (parte não periódica + período) - (parte não periódica) sobre um 9 por algarismo periódico + um 0 por intruso."
            ],
            formula: "∈: pertence | ⊂: está contido | ⊃: contém | ∩: interseção |<br>∪: união | ∅: vazio"
          },
          {
            title: "Divisibilidade, Primos, MMC e MDC",
            tone: "tone-amber",
            items: [
              "<strong>P/ agilizar:</strong><br>• Por 3 ou 9: Soma dos algarismos divisível por 3 ou 9.<br>• Por 4: Dois últimos algarismos divisíveis por 4.<br>• Por 6: Divisível por 2 e por 3 ao mesmo tempo.",
              "<strong>Fatoração Prima:</strong><br>Todo número composto se escreve como produto de primos (ex.: 120 = 2³ · 3 · 5).",
              "<strong>MMC:</strong> Fatora tudo até chegar a 1 e multiplica todos os primos.",
              "<strong>MDC:</strong> Fatora e multiplica apenas os números que fatoraram a fileira inteira."
            ]
          },
          {
            title: "Potenciação, Radiciação & Notação Científica",
            tone: "tone-pink",
            items: [
              "<strong>Propriedades de Potência &amp; Raiz:</strong><br>• aᵐ · aⁿ = aᵐ⁺ⁿ | aᵐ ÷ aⁿ = aᵐ⁻ⁿ | (aᵐ)ⁿ = aᵐ·ⁿ<br>• Expoente negativo: a⁻ⁿ = (1 / a)ⁿ<br>• Expoente fração: a^(m/n) = ⁿ√(aᵐ)<br>• Cuidado na raiz: √(a²) = |a| (ex.: √49 = 7, sempre positivo).",
              "<strong>Notação Científica:</strong> N · 10ˣ, onde 1 ≤ N &lt; 10 e x ∈ ℤ.<br>• <em>Vírgula anda para a esquerda:</em> expoente <strong>aumenta</strong> (4.500 = 4,5 · 10³).<br>• <em>Vírgula anda para a direita:</em> expoente <strong>diminui</strong> (0,0045 = 4,5 · 10⁻³)."
            ]
          },
          {
            title: "Sistema Métrico & Conversões <u>(Campeão no ENEM!)</u>",
            tone: "tone-emerald",
            fullWidth: true,
            table: [
              ["Grandeza", "Escala de Conversão", "Passo entre casas"],
              ["Comprimento", "km – hm – dam – <strong>m</strong> – dm – cm – mm", "× 10 (direita) / ÷ 10 (esquerda)"],
              ["Área", "km² – hm² – dam² – <strong>m²</strong> – dm² – cm² – mm²", "× 100 (direita) / ÷ 100 (esquerda)"],
              ["Volume", "km³ – hm³ – dam³ – <strong>m³</strong> – dm³ – cm³ – mm³", "× 1.000 (direita) / ÷ 1.000 (esquerda)"],
              ["Capacidade", "kL – hL – daL – <strong>L</strong> – dL – cL – mL", "× 10 (direita) / ÷ 10 (esquerda)"]
            ],
            formula: "<strong>PONTES DE OURO (Volume ↔ Capacidade):</strong><br>1 cm³ = 1 mL | 1 dm³ = 1 L | 1 m³ = 1.000 L"
          },
          {
            title: "Razão, Proporção, Escala e Regra de Três",
            tone: "tone-indigo",
            items: [
              "<strong>Escala Cartográfica:</strong> Sempre na mesma unidade (geralmente cm). Para <strong>ÁREA</strong>, eleve a escala linear ao quadrado: (d / D)² = Área_desenho / Área_real.",
              "<strong>Regra de Três (Simples e Composta):</strong><br>• <em>Diretamente Proporcional:</em> As duas grandezas crescem ou diminuem juntas (multiplica cruzado).<br>• <em>Inversamente Proporcional:</em> Enquanto uma sobe, a outra desce — ex.: velocidade e tempo, operários e dias (multiplica em linha reta)."
            ],
            formula: "Escala = Medida no Desenho (d) / Medida Real (D)"
          },
          {
            title: "Porcentagem & Fator de Multiplicação",
            tone: "tone-amber",
            items: [
              "<strong>Cálculo Rápido:</strong> p% de V = (p / 100) · V.",
              "<strong>Fator de Atualização (Aumentos e Descontos Sucessivos):</strong><br>• Aumento de i%: Multiplique por (1 + i) → Ex.: +20% = × 1,20.<br>• Desconto de i%: Multiplique por (1 - i) → Ex.: -15% = × 0,85."
            ],
            formula: "Exemplo prático (+30%, depois -10% e -20%):<br>Fator final = 1,30 · 0,90 · 0,80 = 0,936 ⇒ Desconto final de 6,4%"
          },
          {
            title: "Produtos Notáveis, Fatoração e Equações",
            tone: "tone-lilac",
            items: [
              "<strong>Produtos Notáveis:</strong><br>• (a + b)² = a² + 2ab + b²<br>• (a - b)² = a² - 2ab + b²<br>• (a + b)(a - b) = a² - b² <em>(Diferença de quadrados)</em>",
              "<strong>Equação do 2º Grau (ax² + bx + c = 0):</strong><br>• <em>Bhaskara:</em> Δ = b² - 4ac e x = (-b ± √Δ) / (2a)<br>• <em>Soma e Produto:</em> S = x₁ + x₂ = -b / a e P = x₁ · x₂ = c / a"
            ]
          }
        ]
      },
      practice: [
        {
          question: "Uma cooperativa láctea destinou 4 m³ de leite, do total produzido, para análise em um laboratório da região, separados igualmente em 4.000 embalagens de mesma capacidade. Qual o volume de leite, em mililitro, contido em cada embalagem?<br>a) 0,1 | b) 1,0 | c) 10,0 | d) 100,0 | e) 1.000,0",
          answer: "e) 1.000,0 mL",
          steps: "<strong>1. Converter m³ para litros (L):</strong><br>Como 1 m³ = 1.000 L ⇒ 4 m³ = 4 · 1.000 L = 4.000 L.<br><br><strong>2. Dividir pelas 4.000 embalagens:</strong><br>Volume por embalagem = 4.000 L ÷ 4.000 = 1 L.<br><br><strong>3. Converter litros (L) para mililitros (mL):</strong><br>1 L = 1.000 mL.<br><br><strong>Gabarito: E</strong>"
        },
        {
          question: "Um maratonista americano conseguiu correr dez vezes mais que os 42 km de uma maratona tradicional. Um professor de Educação Física desenhou na lousa uma pista reta de 60 centímetros para representar o percurso referido. Qual seria a escala entre a pista feita pelo professor e a percorrida pelo atleta?<br>a) 1:700 | b) 1:7.000 | c) 1:70.000 | d) 1:700.000 | e) 1:7.000.000",
          answer: "d) 1:700.000",
          steps: "<strong>1. Calcular a distância real (D) em quilômetros:</strong><br>D = 10 · 42 km = 420 km.<br><br><strong>2. Igualar as unidades (converter km para cm multiplicando por 100.000):</strong><br>D = 420 km = 42.000.000 cm.<br><br><strong>3. Montar a razão da escala (d / D) e simplificar:</strong><br>Escala = 60 cm / 42.000.000 cm = 6 / 4.200.000 = 1 / 700.000.<br><br><strong>Gabarito: D</strong>"
        },
        {
          question: "Um fazendeiro doa uma área retangular de lados a e b para seu filho (100% cultivada). De acordo com a lei, deve-se ter uma reserva legal de 20% de sua área total (ou seja, a área cultivada deve corresponder a 80% do novo terreno total). Para cumprir a lei, o pai acrescenta uma faixa de largura x metros contornando dois lados adjacentes do terreno, formando um novo retângulo de lados (a + x) e (b + x). O dobro da largura x da faixa é:<br>a) 10%(a + b)² | b) 10%(a × b)² | c) √(a + b) - (a + b) | d) √[(a + b)² + ab] - (a + b) | e) √[(a + b)² + ab] + (a + b)",
          answer: "d) √[(a + b)² + ab] - (a + b)",
          steps: "<strong>1. Relacionar as áreas (cultivada = 80% da área total nova):</strong><br>a · b = 0,8 · (a + x)(b + x)<br><br><strong>2. Isolar o produto (a + x)(b + x), lembrando que 0,8 = 4/5:</strong><br>(a + x)(b + x) = (5/4)ab<br><br><strong>3. Desenvolver e montar a equação do 2º grau na incógnita x:</strong><br>ab + ax + bx + x² = (5/4)ab<br>x² + (a + b)x + ab - (5/4)ab = 0<br>x² + (a + b)x - (ab / 4) = 0<br><br><strong>4. Aplicar Bhaskara (considerando x > 0):</strong><br>Δ = (a + b)² - 4 · 1 · (-ab / 4) = (a + b)² + ab<br>x = [ -(a + b) + √((a + b)² + ab) ] / 2<br><br><strong>5. Calcular o dobro da largura (2x):</strong><br>2x = √[(a + b)² + ab] - (a + b)<br><br><strong>Gabarito: D</strong>"
        }
      ],
      flashcards: [
        {
          front: "Como calcular o MDC (Máximo Divisor Comum) pela fatoração simultânea e quando usá-lo?",
          highlight: "Multiplicar apenas os fatores primos comuns",
          explanation: "Use quando o problema pedir para dividir em partes iguais do maior tamanho possível, sem sobras."
        },
        {
          front: "Como calcular o MMC (Mínimo Múltiplo Comum) e qual palavra-chave o identifica nos problemas?",
          highlight: "Multiplicar todos os fatores primos até chegar a 1",
          explanation: "Identifique pela ideia de encontro simultâneo ou ciclos que voltam a acontecer juntos."
        },
        {
          front: "Como transformar uma dízima periódica simples (ex.: 0,232323...) em fração?",
          highlight: "Período sobre um 9 para cada algarismo do período",
          explanation: "Para 0,232323..., o período tem 2 algarismos, logo a fração é 23/99."
        },
        {
          front: "Na notação científica N · 10ˣ, o que acontece com o expoente x ao deslocar a vírgula para a direita?",
          highlight: "O expoente x diminui",
          explanation: "Lembre-se: 1 ≤ N < 10. Exemplo: 0,0000085 = 8,5 · 10⁻⁶ (andou 6 casas para a direita)."
        },
        {
          front: "Qual é a relação direta entre volume (m³ e dm³) e capacidade (Litros)?",
          highlight: "1 m³ = 1.000 L e 1 dm³ = 1 L",
          explanation: "Além disso, lembre-se de que 1 cm³ = 1 mL (muito cobrado em questões de reservatórios e embalagens)."
        },
        {
          front: "Como calcular a Escala e qual o cuidado obrigatório se a questão envolver área?",
          highlight: "Escala = Desenho / Real (mesma unidade)",
          explanation: "Para área, eleve a escala linear ao quadrado: (d / D)² = Área_desenho / Área_real."
        },
        {
          front: "Um produto sofreu um aumento de 20% e, depois, um desconto de 20%. Ele voltou ao preço original?",
          highlight: "Não! Teve desconto final de 4%",
          explanation: "Multiplique os fatores: 1,20 · 0,80 = 0,96 (o que representa 96% do valor inicial)."
        },
        {
          front: "Quais são as fórmulas de Soma (S) e Produto (P) das raízes de ax² + bx + c = 0?",
          highlight: "S = -b / a e P = c / a",
          explanation: "Atalho rápido para achar raízes inteiras sem precisar calcular o Δ de Bhaskara."
        }
      ],
      fillblanks: [
        {
          type: "Cálculo passo a passo (Notação Científica)",
          template: "Para escrever 0,000042 em notação científica, deslocamos a vírgula 5 casas para a ___, obtendo o número 4,2 · ___.",
          answers: ["direita", "10⁻⁵"],
          distractors: ["esquerda", "10⁵", "10⁻⁴"],
          explanation: "Ao deslocar a vírgula 5 casas para a direita, o expoente diminui 5 unidades: 0,000042 = 4,2 · 10⁻⁵."
        },
        {
          type: "Conversão de Unidades (Volume e Capacidade)",
          template: "Um reservatório com volume de 2,5 m³ comporta exatamente ___ litros de água, pois cada 1 m³ equivale a ___.",
          answers: ["2.500", "1.000 L"],
          distractors: ["250", "25.000", "100 L"],
          explanation: "Como 1 m³ = 1.000 L, multiplicamos 2,5 por 1.000, obtendo 2.500 litros."
        },
        {
          type: "Regra de Três (Grandezas Proporcionais)",
          template: "Se dobrarmos o número de máquinas iguais trabalhando no mesmo ritmo, o tempo para produzir um lote de peças cairá pela metade, pois essas grandezas são ___ proporcionais e, na montagem da conta, multiplicamos ___.",
          answers: ["inversamente", "em linha reta"],
          distractors: ["diretamente", "cruzado", "apenas os numeradores"],
          explanation: "Quando uma grandeza aumenta e a outra diminui na mesma proporção, elas são inversamente proporcionais (multiplica-se em linha reta)."
        },
        {
          type: "Porcentagem Rápida (Fator de Multiplicação)",
          template: "Para calcular o preço final de um produto de R$ 200,00 após um desconto de 15%, basta multiplicar o valor inicial pelo fator ___, resultando em ___.",
          answers: ["0,85", "R$ 170,00"],
          distractors: ["1,15", "0,15", "R$ 185,00"],
          explanation: "Desconto de 15% equivale ao fator (1 - 0,15) = 0,85; assim, 200 × 0,85 = R$ 170,00."
        },
        {
          type: "Escala Cartográfica (Razão Linear)",
          template: "Em um mapa de escala 1:500.000, cada 1 cm no desenho corresponde a 500.000 cm na realidade, o que equivale a ___ em metros ou ___ em quilômetros.",
          answers: ["5.000 m", "5 km"],
          distractors: ["50.000 m", "50 km", "0,5 km"],
          explanation: "Dividindo 500.000 cm por 100 temos 5.000 m; dividindo por 1.000 chegamos a 5 km."
        },
        {
          type: "Álgebra & Equações (Produtos Notáveis e 2º Grau)",
          template: "Na equação x² - 7x + 12 = 0, usando as relações de Girard, sabemos que a soma das raízes vale ___ e o produto delas vale ___.",
          answers: ["7", "12"],
          distractors: ["-7", "-12", "5"],
          explanation: "Soma S = -b / a = -(-7) / 1 = 7 e Produto P = c / a = 12 / 1 = 12 (as raízes são 3 e 4)."
        }
      ]
    }
  ]
});
