/* ============================================================================
   MATÉRIA: Química
   Para adicionar novos tópicos, basta inserir blocos { ... } em topics: [ ]
   ============================================================================ */
STUDY_DATA.push({
  id: "quimica",
  name: "Química",
  icon: "🧪",
  accent: "#3B7A9E",
  accentBg: "#DCEBF2",
  topics: [{
      id: "qui-basica",
      title: "Química Básica",
      mindmap: {
        rootTitle: "Química Básica",
        rootSub: "Matéria, Mudanças de Estado, Substâncias, Alotropia e Separação de Misturas — Os conceitos fundamentais mais cobrados nas questões ambientais e cotidianas do ENEM",
        nodes: [
          {
            title: "Matéria, Propriedades e Fases de Agregação",
            tone: "tone-lilac",
            fullWidth: true,
            items: [
              "<strong>Hierarquia:</strong> Matéria (tem massa e ocupa lugar no espaço) → Corpo (porção limitada da matéria, ex.: tora de madeira) → Objeto (corpo moldado para uso, ex.: cadeira).",
              "<strong>Propriedades Específicas (Identificam a substância):</strong> Densidade (d = m / V), Ponto de Fusão (PF), Ponto de Ebulição (PE), solubilidade, viscosidade e tensão superficial."
            ],
            table: [
              ["Estado Físico", "Forma e Volume", "Organização das Partículas", "Energia Cinética"],
              ["<strong>Sólido</strong>", "Forma e volume constantes", "Muito próximas e organizadas (retículo cristalino)", "Baixa (apenas vibração)"],
              ["<strong>Líquido</strong>", "Forma variável e volume constante", "Próximas, mas deslizando entre si", "Intermediária"],
              ["<strong>Gasoso</strong>", "Forma e volume variáveis", "Muito afastadas e caóticas (alta compressibilidade)", "Alta"]
            ],
            formula: "<strong>Fórmula de Ouro — Densidade Absoluta:</strong><br>d = m / V (Unidades comuns: g/cm³ ou g/mL | 1 g/cm³ = 1.000 kg/m³)<br>Se d_corpo &lt; d_líquido ⇒ flutua (ex.: óleo na água) | Se d_corpo &gt; d_líquido ⇒ afunda"
          },
          {
            title: "Mudanças de Estado Físico & Gráficos de Aquecimento",
            tone: "tone-amber",
            items: [
              "<strong>Transformações:</strong><br>• <em>Endotérmicas (Absorvem calor):</em> Fusão (S → L), Vaporização (L → G) e Sublimação (S → G).<br>• <em>Exotérmicas (Liberam calor):</em> Solidificação (L → S), Condensação/Liquefação (G → L) e Ressublimação (G → S).",
              "<strong>Tipos de Vaporização:</strong><br>• <em>Evaporação:</em> Lenta e natural, ocorre na superfície a qualquer temperatura (ex.: roupa secando, suor resfriando a pele ao retirar calor do corpo).<br>• <em>Ebulição:</em> Rápida e turbulenta, com formação de bolhas em temperatura fixa (PE).<br>• <em>Calefação:</em> Instantânea, por choque térmico (ex.: gota d'água na chapa quente).",
              "<strong>Leitura dos Gráficos (Temperatura × Tempo):</strong><br>• <em>Substância Pura:</em> Dois patamares constantes (PF fixo e PE fixo).<br>• <em>Mistura Comum:</em> Sem patamar fixo (temperatura varia na fusão e na ebulição).<br>• <em>Mistura Eutética:</em> PF constante (ex.: solda) e PE variável.<br>• <em>Mistura Azeotrópica:</em> PE constante (ex.: álcool 96° GL) e PF variável."
            ],
            formula: "<strong>Regra Prática (Estado Físico à Temperatura T):</strong><br>T &lt; PF ⇒ SÓLIDO | PF &lt; T &lt; PE ⇒ LÍQUIDO | T &gt; PE ⇒ GASOSO"
          },
          {
            title: "Substâncias, Sistemas & Alotropia",
            tone: "tone-indigo",
            items: [
              "<strong>Substância Pura:</strong> Único tipo de unidade estrutural (PF e PE fixos).<br>• <em>Simples:</em> Apenas um elemento químico (ex.: O₂, N₂, Fe, Au).<br>• <em>Composta:</em> Dois ou mais elementos químicos diferentes (ex.: H₂O, CO₂, NaCl).",
              "<strong>Misturas &amp; Sistemas:</strong><br>• <em>Homogênea (Solução):</em> 1 única fase visual (ex.: água + sal dissolvido, ar filtrado, ligas metálicas).<br>• <em>Heterogênea:</em> 2 ou mais fases visuais (ex.: água + óleo, granito, água gaseificada com bolhas).",
              "<strong>Alotropia:</strong> Mesmo elemento formando substâncias simples diferentes (atomicidade ou arranjo cristalino):<br>• <em>Carbono (C):</em> Diamante (rede 3D isolante), Grafite (camadas condutoras), Fulereno (C₆₀) e Grafeno.<br>• <em>Oxigênio (O):</em> Gás oxigênio (O₂) e Gás ozônio (O₃).<br>• <em>Fósforo (P):</em> Fósforo branco (P₄, tóxico e inflamável) e Fósforo vermelho (Pₙ, caixa de fósforo).<br>• <em>Enxofre (S):</em> Enxofre rômbico (S₈) e monoclínico (S₈)."
            ]
          },
          {
            title: "Separação de Misturas (Análise Imediata — Campeão no ENEM!)",
            tone: "tone-emerald",
            fullWidth: true,
            table: [
              ["Tipo de Mistura", "Método de Separação", "Propriedade Física Explorada", "Exemplo Cotidiano / ENEM"],
              ["Sólido + Sólido", "Catação / Peneiração", "Tamanho das partículas", "Escolher feijão / peneirar areia"],
              ["Sólido + Sólido", "Ventilação / Levigação", "Densidade (corrente de ar ou água)", "Separar casca de arroz / garimpo de ouro"],
              ["Sólido + Sólido", "Separação Magnética", "Magnetismo (atração por ímã)", "Limalha de ferro + areia"],
              ["Sólido + Sólido", "Dissolução Fracionada", "Solubilidade em um solvente", "Sal + areia (adiciona água e filtra)"],
              ["Sólido + Líquido (Het.)", "Filtração (Comum / Vácuo)", "Tamanho de partícula (barreira porosa)", "Coar café / aspirador de pó"],
              ["Sólido + Líquido (Het.)", "Decantação / Centrifugação", "Densidade (gravidade / rotação)", "Estação de Tratamento de Água (ETA) / exames de sangue"],
              ["Líquido + Líquido (Het.)", "Funil de Decantação (Bromo)", "Imiscibilidade e densidade", "Água + óleo"],
              ["Sólido + Líquido (Hom.)", "Evaporação / Destilação Simples", "Ponto de ebulição (volatilidade)", "Salinas (sal marinho) / dessalinização da água"],
              ["Líquido + Líquido (Hom.)", "Destilação Fracionada", "Diferença nos Pontos de Ebulição", "Refino do petróleo / produção de álcool"]
            ]
          }
        ]
      },
      practice: [
        {
          question: "Alguns fenômenos observados no cotidiano estão relacionados com as mudanças ocorridas no estado físico da matéria. Por exemplo, no sistema constituído por água em um recipiente de barro (moringa), a água mantém-se fresca mesmo em dias quentes. A explicação para o fenômeno descrito é que, nas proximidades da superfície do recipiente, a:<br>a) condensação do líquido libera energia para o meio.<br>b) solidificação do líquido libera energia para o meio.<br>c) evaporação do líquido retira energia do sistema.<br>d) sublimação do sólido retira energia do sistema.<br>e) fusão do sólido retira energia do sistema.",
          answer: "c) evaporação do líquido retira energia do sistema.",
          steps: "<strong>1. Analisar a estrutura do recipiente:</strong><br>O barro é um material poroso que permite que pequenas quantidades de água atravessem a parede e cheguem à superfície externa.<br><br><strong>2. Identificar a mudança de fase:</strong><br>Em contato com o ar, essa película externa de água sofre <strong>EVAPORAÇÃO</strong> (passagem do estado líquido para o gasoso).<br><br><strong>3. Relacionar o fluxo de energia (calor):</strong><br>A evaporação é um processo <strong>ENDOTÉRMICO</strong> — ou seja, absorve calor. Para evaporar, a água retira energia térmica da própria moringa e da água interna, provocando o resfriamento do líquido.<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "A farinha de linhaça dourada é rica em óleo (substâncias lipossolúveis), fibras proteicas insolúveis em água, celulose e sais minerais hidrossolúveis. No processo de extração:<br>1. Adiciona-se éter etílico (solvente orgânico) à farinha, agita-se e faz-se uma filtração, separando o Resíduo 1 (sólido) do Extrato etéreo (líquido orgânico).<br>2. O Extrato etéreo passa por uma destilação, gerando o Destilado 1 e o Resíduo 4.<br>Em qual fração o óleo de linhaça será obtido?<br>a) Destilado 1 | b) Destilado 2 | c) Resíduo 2 | d) Resíduo 3 | e) Resíduo 4",
          answer: "e) Resíduo 4",
          steps: "<strong>1. Etapa 1 — Dissolução Fracionada + Filtração:</strong><br>• O éter etílico é apolar/orgânico, portanto dissolve o óleo de linhaça (substância lipossolúvel).<br>• Na filtração, as fibras e sais ficam retidos no papel (Resíduo 1), enquanto a mistura homogênea [éter + óleo] passa para o Extrato etéreo.<br><br><strong>2. Etapa 2 — Destilação Simples do Extrato etéreo:</strong><br>• O éter etílico é muito volátil (baixo ponto de ebulição ≈ 35 °C), enquanto o óleo tem massa molecular elevada e alto ponto de ebulição.<br>• Ao aquecer, o éter evapora primeiro, condensa e sai como <strong>DESTILADO 1</strong>.<br>• O óleo de linhaça permanece no balão de destilação como <strong>RESÍDUO 4</strong>.<br><br><strong>Gabarito: E</strong>"
        },
        {
          question: "Considere os seguintes combustíveis e suas temperaturas de fusão (PF) e ebulição (PE) a 1 atm:<br>• Butano: PF = -135 °C | PE = -0,5 °C<br>• Etanol: PF = -112 °C | PE = 78 °C<br>• Metano: PF = -183 °C | PE = -162 °C<br>• Metanol: PF = -98 °C | PE = 65 °C<br>• Octano: PF = -57 °C | PE = 126 °C<br>Quais desses combustíveis encontram-se no estado líquido à temperatura ambiente de 25 °C?<br>a) Butano, etanol e metano | b) Etanol, metanol e octano | c) Metano, metanol e octano | d) Metanol e metano | e) Octano e butano",
          answer: "b) Etanol, metanol e octano",
          steps: "<strong>1. Aplicar a regra de estado físico para T = 25 °C:</strong><br>Condição para ser LÍQUIDO: PF &lt; 25 °C &lt; PE.<br><br><strong>2. Testar cada combustível:</strong><br>• Butano: 25 °C &gt; -0,5 °C (já passou do PE) ⇒ GASOSO<br>• Etanol: -112 °C &lt; 25 °C &lt; 78 °C ⇒ <strong>LÍQUIDO</strong><br>• Metano: 25 °C &gt; -162 °C (já passou do PE) ⇒ GASOSO<br>• Metanol: -98 °C &lt; 25 °C &lt; 65 °C ⇒ <strong>LÍQUIDO</strong><br>• Octano: -57 °C &lt; 25 °C &lt; 126 °C ⇒ <strong>LÍQUIDO</strong><br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual propriedade específica explica por que o óleo de cozinha flutua e forma uma película na superfície da água?",
          highlight: "Menor densidade (d_óleo < d_água) e imiscibilidade",
          explanation: "Por ser menos denso e apolar, o óleo não se mistura com a água e fica na superfície, bloqueando trocas gasosas."
        },
        {
          front: "Como diferenciar visualmente o gráfico de aquecimento de uma mistura eutética e de uma mistura azeotrópica?",
          highlight: "Eutética = PF constante (1º patamar reto); Azeotrópica = PE constante (2º patamar reto)",
          explanation: "Dica: Eutética lembra Esquenta primeiro (fusão reta); Azeotrópica lembra Acaba reto (ebulição reta)."
        },
        {
          front: "O que é alotropia e quais são os dois alótropos mais cobrados do elemento Oxigênio?",
          highlight: "Capacidade de um elemento formar substâncias simples diferentes",
          explanation: "No oxigênio, são o gás oxigênio (O₂) e o gás ozônio (O₃) — diferem na atomicidade."
        },
        {
          front: "A água mineral gaseificada (com bolhas visíveis) é uma substância pura ou uma mistura? Quantas fases possui?",
          highlight: "Mistura heterogênea bifásica (2 fases)",
          explanation: "Possui fase líquida (água + sais + gás dissolvido) e fase gasosa (bolhas de CO₂ escapando)."
        },
        {
          front: "Na Estação de Tratamento de Água (ETA), qual método separa os flocos de sujeira mais densos no fundo do tanque?",
          highlight: "Decantação (sedimentação)",
          explanation: "Após a floculação, a água fica em repouso e a gravidade deposita os flocos sólidos no fundo por diferença de densidade."
        },
        {
          front: "Qual é a diferença de aplicação entre destilação simples e destilação fracionada?",
          highlight: "Simples separa sólido + líquido; Fracionada separa líquido + líquido",
          explanation: "Exemplos: água + sal (simples) e petróleo ou água + etanol (fracionada). Ambas se baseiam na diferença de Ponto de Ebulição (PE)."
        },
        {
          front: "Qual fenômeno permite que o etanol suba por uma tira de papel de filtro vencendo a gravidade?",
          highlight: "Capilaridade",
          explanation: "Resulta das forças de adesão entre as moléculas do líquido e as fibras porosas do papel aliadas à tensão superficial."
        },
        {
          front: "Como calcular a densidade (d) de um material e qual unidade equivale diretamente a 1 g/cm³?",
          highlight: "d = m / V (massa dividida pelo volume)",
          explanation: "Lembre-se: 1 g/cm³ = 1 g/mL = 1.000 kg/m³ (densidade da água pura a 4 °C)."
        }
      ],
      fillblanks: [
        {
          type: "Mudanças de Fase (Termoquímica Cotidiana)",
          template: "Quando saímos da piscina e sentimos frio ao vento, ocorre a ___ da água na pele, que é um processo ___, pois retira calor do nosso corpo.",
          answers: ["evaporação", "endotérmico"],
          distractors: ["condensação", "exotérmico", "sublimação"],
          explanation: "A evaporação da água é um processo endotérmico: ela absorve calor da nossa pele para passar do estado líquido para o gasoso."
        },
        {
          type: "Gráficos de Fase (Misturas Especiais)",
          template: "O álcool hidratado (96% etanol e 4% água) entra em ebulição a uma temperatura constante de 78,2 °C, comportando-se como uma mistura ___, que apresenta ponto de ___ fixo e ponto de fusão variável.",
          answers: ["azeotrópica", "ebulição"],
          distractors: ["eutética", "fusão", "sublimação"],
          explanation: "Misturas azeotrópicas possuem ponto de ebulição (PE) constante, comportando-se como substância pura na ebulição."
        },
        {
          type: "Alotropia (Substâncias Simples)",
          template: "O diamante e o grafite são variedades alotrópicas do elemento ___ que apresentam propriedades físicas distintas porque possuem diferentes ___.",
          answers: ["carbono", "estruturas cristalinas"],
          distractors: ["oxigênio", "números atômicos", "massas molares"],
          explanation: "Ambos são formados apenas por átomos de carbono (C), mas com arranjos cristalinos distintos (rede 3D no diamante vs. camadas no grafite)."
        },
        {
          type: "Análise Imediata (Separação de Misturas)",
          template: "Para separar uma mistura homogênea de água e sal de cozinha recuperando tanto a água doce quanto o sal sólido, utiliza-se a ___, processo que explora a diferença nos ___ dos componentes.",
          answers: ["destilação simples", "pontos de ebulição"],
          distractors: ["filtração comum", "tamanhos de partícula", "magnetismos"],
          explanation: "Na destilação simples, a água vaporiza primeiro (menor PE) e é condensada em outro recipiente, deixando o sal sólido no balão."
        },
        {
          type: "Extração & Polaridade (Teste da Gasolina)",
          template: "No teste para verificar o teor de etanol na gasolina, adiciona-se água salgada à amostra: o álcool migra para a fase aquosa, formando um sistema ___ que pode ser separado em laboratório usando um ___.",
          answers: ["heterogêneo", "funil de decantação"],
          distractors: ["homogêneo", "papel de filtro", "ímã"],
          explanation: "Água + etanol formam uma fase polar e a gasolina forma outra fase apolar (sistema heterogêneo líquido-líquido), separável por funil de decantação."
        },
        {
          type: "Cálculo de Densidade (Propriedade Específica)",
          template: "Uma peça metálica maciça tem massa de 540 g e ocupa um volume de 200 cm³. Sua densidade vale ___ e, se for colocada em um tanque com mercúrio líquido (d = 13,6 g/cm³), ela irá ___.",
          answers: ["2,7 g/cm³", "flutuar"],
          distractors: ["0,37 g/cm³", "afundar", "dissolver"],
          explanation: "d = 540 g / 200 cm³ = 2,7 g/cm³. Como 2,7 g/cm³ é menor que 13,6 g/cm³, a peça flutua no mercúrio."
        }
      ]
    }]
});
