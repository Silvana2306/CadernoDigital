/* ============================================================================
   MATÉRIA: Biologia
   Para adicionar novos tópicos, basta inserir blocos { ... } em topics: [ ]
   ============================================================================ */
STUDY_DATA.push({
  id: "biologia",
  name: "Biologia",
  icon: "🧬",
  accent: "#4D8B47",
  accentBg: "#E3F2DD",
  topics: [
    {
      id: "bio-glicidios",
      title: "Glicídios (Carboidratos)",
      mindmap: {
        rootTitle: "GLICÍDIOS (Carboidratos / Açúcares)",
        rootSub: "Compostos orgânicos: C, H e O • Fórmula geral: Cₙ(H₂O)ₙ",
        nodes: [
          {
            title: "Origem & Respiração Celular",
            tone: "tone-amber",
            items: [
              "<strong>Fotossíntese (autótrofos):</strong> converte luz solar em energia química armazenada na glicose (<span class=\"chem-pill\">C₆H₁₂O₆</span>).",
              "<strong>Respiração celular (aeróbia):</strong> oxida a glicose na presença de <span class=\"chem-pill\">O₂</span> para gerar <span class=\"chem-pill\">ATP</span>."
            ],
            formula: "Fotossíntese: 6 CO₂ + 6 H₂O —(Luz/Clorofila)→ C₆H₁₂O₆ + 6 O₂<br>Respiração: C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + ATP"
          },
          {
            title: "Funções Biológicas",
            tone: "tone-lilac",
            items: [
              "<strong>Energética (primária):</strong> Fonte rápida de <span class=\"chem-pill\">ATP</span> (Glicose).",
              "<strong>Reserva:</strong> Amido (plantas/algas) e Glicogênio (animais/fungos).",
              "<strong>Estrutural:</strong> Celulose (parede vegetal) e Quitina (artrópodes/fungos).",
              "<strong>Informacional:</strong> Ribose (<span class=\"chem-pill\">RNA</span>) e Desoxirribose (<span class=\"chem-pill\">DNA</span>)."
            ]
          },
          {
            title: "1. Monossacarídeos (Simples)",
            tone: "tone-indigo",
            items: [
              "Não sofrem hidrólise (3 a 7 carbonos; fórmula <span class=\"chem-pill\">Cₙ(H₂O)ₙ</span>).",
              "<strong>Pentoses (5C):</strong> Ribose (<span class=\"chem-pill\">RNA</span>/<span class=\"chem-pill\">ATP</span>) e Desoxirribose (<span class=\"chem-pill\">DNA</span>).",
              "<strong>Hexoses (6C):</strong> Glicose (sangue), Frutose (frutas) e Galactose (leite)."
            ]
          },
          {
            title: "2. Dissacarídeos (2 Monos)",
            tone: "tone-pink",
            items: [
              "Unidos por <strong>ligação glicosídica</strong> (síntese por desidratação: libera 1 <span class=\"chem-pill\">H₂O</span>)."
            ],
            table: [
              ["Dissacarídeo", "Composição", "Fonte"],
              ["Sacarose", "Glicose + Frutose", "Cana-de-açúcar"],
              ["Lactose", "Glicose + Galactose", "Leite"],
              ["Maltose", "Glicose + Glicose", "Malte / Amido"]
            ],
            diagramKey: "glicidios-ligacao"
          },
          {
            title: "3. Polissacarídeos (Polímeros)",
            tone: "tone-emerald",
            items: [
              "Centenas/milhares de monossacarídeos; insolúveis em <span class=\"chem-pill\">H₂O</span> e não doces.",
              "<strong>Amido:</strong> Reserva vegetal (raízes, caules, sementes).",
              "<strong>Glicogênio:</strong> Reserva animal (fígado e músculos) e fungos.",
              "<strong>Celulose:</strong> Parede celular vegetal (fibra alimentar).",
              "<strong>Quitina:</strong> Único nitrogenado; exoesqueleto de artrópodes e parede de fungos."
            ]
          }
        ]
      },
      practice: [
        {
          question: "Por que pessoas com intolerância à lactose apresentam diarreia após consumir leite?",
          answer: "Porque a lactose não digerida torna o interior do intestino hipertônico, atraindo água por osmose.",
          steps: "Sem a enzima lactase, a lactose (dissacarídeo) não é quebrada em glicose + galactose e acumula-se no lúmen intestinal. O excesso de soluto puxa água das células intestinais para o interior do intestino, deixando as fezes líquidas (diarreia osmótica)."
        },
        {
          question: "Qual polissacarídeo atua na reserva energética dos animais e qual forma o exoesqueleto de insetos?",
          answer: "Glicogênio (reserva animal) e Quitina (exoesqueleto de artrópodes).",
          steps: "1) Reserva energética: Amido em plantas; Glicogênio em animais (fígado e músculos) e fungos. 2) Estrutural: Celulose na parede vegetal; Quitina (polissacarídeo nitrogenado) no exoesqueleto de insetos/artrópodes e na parede de fungos."
        }
      ],
      flashcards: [
        {
          front: "Qual é o processo biológico que origina os glicídios nos seres autótrofos?",
          highlight: "Fotossíntese",
          explanation: "Equação: CO₂ + H₂O (com luz e clorofila) → C₆H₁₂O₆ (glicose) + O₂."
        },
        {
          front: "A lactose não digerida no intestino torna o lúmen intestinal ________ (hipertônico / hipotônico).",
          highlight: "hipertônico",
          explanation: "O acúmulo de lactose atrai água por osmose para o interior do intestino, causando diarreia osmótica."
        },
        {
          front: "Quais são as duas principais pentoses (5C) e onde cada uma atua?",
          highlight: "Ribose e Desoxirribose",
          explanation: "Ribose compõe o RNA e o ATP; Desoxirribose compõe o DNA."
        },
        {
          front: "Quais são as três principais hexoses (6C) com função energética?",
          highlight: "Glicose, Frutose e Galactose",
          explanation: "Glicose (combustível celular), Frutose (frutas) e Galactose (leite)."
        },
        {
          front: "Qual ligação une dois monossacarídeos e o que é liberado nessa reação?",
          highlight: "Ligação glicosídica (libera H₂O)",
          explanation: "É uma reação de síntese por desidratação entre dois monossacarídeos."
        },
        {
          front: "Quais monossacarídeos formam Sacarose, Lactose e Maltose?",
          highlight: "Sacarose, Lactose e Maltose",
          explanation: "Sacarose = Glicose + Frutose | Lactose = Glicose + Galactose | Maltose = Glicose + Glicose."
        },
        {
          front: "Quais são os dois polissacarídeos de RESERVA ENERGÉTICA e onde ocorrem?",
          highlight: "Amido e Glicogênio",
          explanation: "Amido (vegetais/algas) e Glicogênio (fígado e músculos dos animais, além de fungos)."
        },
        {
          front: "Qual é o único polissacarídeo nitrogenado e sua dupla função estrutural?",
          highlight: "Quitina",
          explanation: "Forma a parede celular dos fungos e o exoesqueleto dos artrópodes."
        }
      ],
      fillblanks: [
        {
          type: "Reação biológica",
          template: "___ + H₂O —(Luz / Clorofila)→ ___ + O₂",
          answers: ["CO₂", "C₆H₁₂O₆"],
          distractors: ["O₂", "H₂SO₄", "N₂"],
          explanation: "Na fotossíntese, gás carbônico (CO₂) e água reagem sob ação da luz e clorofila formando glicose (C₆H₁₂O₆) e oxigênio."
        },
        {
          type: "Conceito-chave",
          template: "A sacarose é formada por Glicose + ___, enquanto a lactose é formada por Glicose + ___.",
          answers: ["Frutose", "Galactose"],
          distractors: ["Maltose", "Amido", "Quitina"],
          explanation: "Sacarose = Glicose + Frutose (cana-de-açúcar); Lactose = Glicose + Galactose (leite)."
        },
        {
          type: "Conceito-chave",
          template: "O polissacarídeo de reserva vegetal é o ___, e o único polissacarídeo estrutural nitrogenado é a ___.",
          answers: ["amido", "quitina"],
          distractors: ["celulose", "glicogênio", "ribose"],
          explanation: "Plantas reservam energia na forma de amido; a quitina (nitrogenada) forma a parede de fungos e o exoesqueleto de artrópodes."
        }
      ]
    },
    {
      id: "bio-lipidios",
      title: "Lipídios",
      mindmap: {
        rootTitle: "LIPÍDIOS (Apolares e Hidrofóbicos)",
        rootSub: "Insolúveis em H₂O • Solúveis em solventes orgânicos • Ligações éster",
        nodes: [
          {
            title: "Funções Biológicas",
            tone: "tone-lilac",
            items: [
              "<strong>Reserva Secundária:</strong> ~9 kcal/g (mais que o dobro dos glicídios).",
              "<strong>Estrutural:</strong> Bicamada lipídica das membranas celulares.",
              "<strong>Isolante Térmico/Mecânico:</strong> Tecido adiposo subcutâneo.",
              "<strong>Impermeabilizante:</strong> Evita perda de <span class=\"chem-pill\">H₂O</span> (folhas, frutos, penas).",
              "<strong>Hormonal/Vitamínica:</strong> Esteroides e vitaminas <span class=\"chem-pill\">A, D, E, K</span>."
            ]
          },
          {
            title: "Glicerídeos (Óleos e Gorduras)",
            tone: "tone-amber",
            items: [
              "Ésteres de <strong>Glicerol + 1 a 3 ácidos graxos</strong> (triglicerídeos).",
              "<strong>Óleos (vegetal):</strong> Ácidos graxos <em>insaturados</em> (líquidos).",
              "<strong>Gorduras (animal):</strong> Ácidos graxos <em>saturados</em> (sólidos)."
            ]
          },
          {
            title: "Fosfolipídios (Membranas)",
            tone: "tone-indigo",
            items: [
              "Glicerol + 2 ácidos graxos + 1 grupo fosfato (<span class=\"chem-pill\">PO₄³⁻</span>).",
              "Moléculas <strong>anfipáticas</strong>: cabeça polar (hidrofílica) + caudas apolares (hidrofóbicas).",
              "Base da <strong>bicamada lipídica</strong> da membrana plasmática."
            ],
            diagramKey: "lipidios-bicamada"
          },
          {
            title: "Esteroides (Colesterol)",
            tone: "tone-pink",
            items: [
              "4 anéis carbônicos interligados (sem ácidos graxos).",
              "<strong>Colesterol (exclusivo animal):</strong> Fluidez da membrana, hormônios sexuais, vitamina D e sais biliares.",
              "<strong>LDL:</strong> Fígado → tecidos | <strong>HDL:</strong> Tecidos → fígado."
            ]
          },
          {
            title: "Cerídeos & Carotenoides",
            tone: "tone-emerald",
            items: [
              "<strong>Cerídeos (Ceras):</strong> Cera de abelha, cutina (folhas), cerúmen e glândula uropigiana das aves.",
              "<strong>Carotenoides:</strong> Pigmentos vegetais; <strong>Betacaroteno</strong> origina a <strong>Vitamina A</strong> (visão)."
            ]
          }
        ]
      },
      practice: [
        {
          question: "Por que um óleo de soja apresenta rótulo '0% colesterol' mesmo sendo 100% composto por lipídios?",
          answer: "Porque o colesterol é um esteroide exclusivo de células animais.",
          steps: "Vegetais produzem óleos (glicerídeos com ácidos graxos insaturados) e fitoesteróis, mas nunca sintetizam colesterol. Logo, todo óleo vegetal é naturalmente isento de colesterol."
        },
        {
          question: "Em um exame de sangue, por que níveis elevados de LDL preocupam mais que níveis elevados de HDL?",
          answer: "O LDL leva colesterol do fígado para os tecidos e pode se depositar nas artérias; o HDL faz o transporte reverso.",
          steps: "O excesso de LDL favorece a formação de placas de ateroma (aterosclerose). Já o HDL recolhe o excesso de colesterol da circulação e o devolve ao fígado para eliminação via bile."
        }
      ],
      flashcards: [
        {
          front: "Qual é a característica de solubilidade dos lipídios e por que ela ocorre?",
          highlight: "Insolúveis em água (hidrofóbicos)",
          explanation: "São predominantemente apolares, dissolvendo-se apenas em solventes orgânicos (álcool, éter, clorofórmio)."
        },
        {
          front: "Quem fornece mais energia por grama: lipídios ou carboidratos? Qual é gasto primeiro?",
          highlight: "Lipídios (~9 kcal/g vs. ~4 kcal/g)",
          explanation: "Lipídios têm maior densidade calórica, mas são reserva secundária (usados após os carboidratos)."
        },
        {
          front: "Qual a diferença entre ÓLEOS e GORDURAS quanto aos ácidos graxos e estado físico?",
          highlight: "Óleos (insaturados/líquidos) vs. Gorduras (saturados/sólidos)",
          explanation: "Óleos são de origem vegetal; gorduras são de origem animal."
        },
        {
          front: "Por que os fosfolipídios são chamados de moléculas ANFIPÁTICAS?",
          highlight: "Possuem região polar e região apolar",
          explanation: "Cabeça de fosfato hidrofílica e caudas de ácidos graxos hidrofóbicas, formando a bicamada celular."
        },
        {
          front: "Além de compor membranas animais, quais substâncias derivam do COLESTEROL?",
          highlight: "Hormônios sexuais, vitamina D e sais biliares",
          explanation: "Origina testosterona, estrogênio, progesterona e a bile (emulsificação de gorduras)."
        },
        {
          front: "Qual a diferença entre as lipoproteínas LDL e HDL?",
          highlight: "LDL (fígado → tecidos) vs. HDL (tecidos → fígado)",
          explanation: "O excesso de LDL pode formar placas nas artérias; o HDL remove o excesso de colesterol."
        },
        {
          front: "Qual pigmento lipídico vegetal origina a vitamina A e qual função ela desempenha?",
          highlight: "Betacaroteno → Visão (rodopsina)",
          explanation: "Sua deficiência causa cegueira noturna (xeroftalmia)."
        },
        {
          front: "Quais são as quatro vitaminas lipossolúveis?",
          highlight: "Vitaminas A, D, E e K",
          explanation: "Dependem dos sais biliares para absorção e ficam armazenadas no fígado/tecido adiposo."
        }
      ],
      fillblanks: [
        {
          type: "Conceito-chave",
          template: "Óleos vegetais têm ácidos graxos ___ (líquidos), enquanto gorduras animais têm ácidos graxos ___ (sólidos).",
          answers: ["insaturados", "saturados"],
          distractors: ["anfipáticos", "polares", "glicosídicos"],
          explanation: "Duplas ligações (insaturados) deixam os óleos líquidos à temperatura ambiente; ligações simples (saturados) tornam as gorduras sólidas."
        },
        {
          type: "Membrana celular",
          template: "Os fosfolipídios são moléculas ___: possuem cabeça ___ (polar) e caudas hidrofóbicas (apolares).",
          answers: ["anfipáticas", "hidrofílica"],
          distractors: ["hidrofóbicas", "apolares", "proteicas"],
          explanation: "Por serem anfipáticos (parte hidrofílica + parte hidrofóbica), os fosfolipídios organizam-se espontaneamente em bicamada."
        },
        {
          type: "Colesterol e Lipoproteínas",
          template: "A lipoproteína ___ leva colesterol do fígado aos tecidos, enquanto o ___ faz o caminho inverso.",
          answers: ["LDL", "HDL"],
          distractors: ["ATP", "DNA", "Betacaroteno"],
          explanation: "O LDL transporta colesterol para os tecidos (em excesso, pode entupir artérias); o HDL recolhe o excesso de volta ao fígado."
        }
      ]
    }
  ]
});
