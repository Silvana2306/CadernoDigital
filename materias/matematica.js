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
              "<strong>Notação Científica:</strong> N · 10ˣ, onde 1 ≤ N &lt; 10 e x ∈ ℤ.<br>• <em>Vírgula anda para a esquerda:</em> expoente <strong>aumenta</strong> (4.500 = 4,5 · 10³).<br>• <em>Vírgula anda para a direita:</em> expoente <strong>diminui</strong> (0,0045 = 4,5 · 10⁻³).",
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
          }.
