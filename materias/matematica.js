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
	title: "Pegadinhas de Prova",
            tone: "tone-pink",
            items: [
            ]
          }
        ]
      },
      practice: [
        {
          question: "Enunciado da questão resolvida aqui.",
          answer: "Resposta final aqui.",
          steps: "Resolução passo a passo aqui."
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
