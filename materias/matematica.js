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
              "<strong>Hierarquia:</strong>  ℕ (Naturais: 0, 1, 2...) ⊂ ℤ (Inteiros: negativos e positivos) ⊂ ℚ (Racionais: frações a/b com b ≠ 0, decimais exatos e dízimas) ⊂ ℝ (Reais: ℚ ∪ 𝕀).",
              "<strong>Irracionais (𝕀): </strong> Decimais infinitos e não periódicos (ex.: π ≈ 3,14, √2 ≈ 1,41). Não viram fração.",
              "<strong>Fração Geratriz (Dízimas):</strong> :<br>• Dízima Simples: 0,555... = 5 / 9 (um 9 por algarismo do período)<br>• Dízima Composta: 0,2555... = (25 - 2) / 90 = 23 / 90<br><em>Regra:</em> (parte não periódica + período) - (parte não periódica) sobre um 9 por algarismo periódico + um 0 por intruso."
            ],
            formula: "∈: pertence | ⊂: está contido | ⊃: contém | ∩: interseção |<br> ∪: união | ∅: vazio"
          },
          {
            title: " Divisibilidade, Primos, MMC e MDC",
            tone: "tone-amber",
            items: [
              "<strong>P/ agilizar:</strong> <br> • Por 3 ou 9: Soma dos algarismos divisível por 3 ou 9. <br> • Por 4: Dois últimos algarismos divisíveis por 4. <br> • Por 6: Divisível por 2 e por 3 ao mesmo tempo.",
   "<strong>Fatoração Prima:</strong><br> Todo número composto se escreve como produto de primos (ex.: 120 = 2³ · 3 · 5).",
               "<strong> MMC:</strong> Fatora tudo até chegar a 1 e multiplica todos os primos",
	"<strong> MDC:</strong> Fatora e multiplica apenas os números que fatoraram a fileira inteira"
	]
	},
	{
	title: "Potenciação, Radiciação & Notação Científica",
            tone: "tone-pink",
            items: [
				"<strong>Propriedades de Potência & Raiz:</strong> aᵐ · aⁿ = aᵐ⁺ⁿ | aᵐ ÷ aⁿ = aᵐ⁻ⁿ | (aᵐ)ⁿ = aᵐ·ⁿ <br>Expoente negativo:   a⁻ⁿ = (1 / a)ⁿ<br>Expoente fração:     a^(m/n) = ⁿ√(aᵐ)<br>Cuidado na raiz:     √(a²) = |a|  (ex.: √49 = 7, sempre positivo)",
				"<strong>Notação Científica </strong> N · 10ˣ, onde 1 ≤ N < 10 e x ∈ ℤ.<br><i>Vírgula anda para a esquerda: expoente aumenta (4.500 = 4,5 · 10³).</i><br><i>Vírgula anda para a direita: expoente diminui (0,0045 = 4,5 · 10⁻³).</i>",
				]
				},
	title: "Sistema Métrico & Conversões <u>(Campeão no ENEM!)</u>",
          tone: "tone-emerald",
          table: [
            ["Grandeza", "Escala de Conversão", "Passo entre casas"],
            ["Comprimento", "km – hm – dam – <strong>m</strong> – dm – cm – mm", "× 10 (direita) / ÷ 10 (esquerda)"],
            ["Área", "km² – hm² – dam² – <strong>m²</strong> – dm² – cm² – mm²", "× 100 (direita) / ÷ 100 (esquerda)"],
            ["Volume", "km³ – hm³ – dam³ – <strong>m³</strong> – dm³ – cm³ – mm³", "× 1.000 (direita) / ÷ 1.000 (esquerda)"],
            ["Capacidade", "kL – hL – daL – <strong>L</strong> – dL – cL – mL", "× 10 (direita) / ÷ 10 (esquerda)"]
          ],
		formula: "<strong>Volume ↔ Capacidade</strong><br>1 cm³ = 1 mL | 1 dm³ = 1 L | 1 m³ = 1.000 L"
            ]
          },
		title: "Produtos notáveis, fatoração e equações",
		tone: "tone-lilac",
		items: [
			"<strong>Produtos Notáveis & Equações:</strong> (a + b)² = a² + 2ab + b² | (a - b)² = a² - 2ab + b² | (a + b)(a - b) = a² - b² (Diferença de quadrados)<br>Equação do 2º Grau (ax² + bx + c = 0):<br>• Bhaskara: Δ = b² - 4ac e x = (-b ± √Δ) / (2a)<br>• Soma e Produto: S = x₁ + x₂ = -b / a e P = x₁ · x₂ = c / a			
        ]
      },
      practice: [
        {
          question: "Uma cooperativa láctea destinou 4 m³ de leite, do total produzido, para análise em um laboratório da região, separados igualmente em 4.000 embalagens de mesma capacidade. Qual o volume de leite, em mililitro, contido em cada embalagem?",
          answer: "1.000,0mL",
          steps: "1. Converter m³ para litros (L):<br>Como 1 m³ = 1.000 L  ⇒  4 m³ = 4 · 1.000 L = 4.000 L<br>2. Dividir pelas 4.000 embalagens:<br> Volume por embalagem = 4.000 L ÷ 4.000 = 1 L<br>3. Converter litros (L) para mililitros (mL):<br>1 L = 1.000 mL"
        }
      ],
      flashcards: [
        {
          front: "Pergunta da frente do cartão aqui?",
          highlight: "Resposta curta em destaque",
          explanation: "Explicação rápida no verso do cartão."
        }
      ],
      fillblanks: [
        {
          type: "Fórmula ou Cálculo",
          template: "Escreva a frase ou conta usando ___ para cada lacuna, como ___.",
          answers: ["resposta 1", "resposta 2"],
          distractors: ["pegadinha 1", "pegadinha 2"],
          explanation: "Explicação que aparece depois que o aluno acerta."
        }
      ]
    }
  ]
});
