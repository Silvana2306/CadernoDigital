/* ============================================================================
   MATÉRIA: Português
   Para adicionar novos tópicos, basta inserir blocos { ... } em topics: [ ]
   ============================================================================ */
STUDY_DATA.push({
  id: "portugues",
  name: "Português",
  icon: "✍️",
  accent: "#B88218",
  accentBg: "#FEF2CC",
  topics: [
    {
      id: "port-adverbios",
      title: "Advérbios e Locuções Adverbiais",
      mindmap: {
        rootTitle: "ADVÉRBIOS (Classe Invariável)",
        rootSub: "Modifica o sentido de um VERBO, de um ADJETIVO ou de outro ADVÉRBIO",
        nodes: [
          {
            title: "Quem o Advérbio Modifica?",
            tone: "tone-lilac",
            items: [
              "<strong>Verbo:</strong> Ela falou <span class=\"term-hl\">baixinho</span>.",
              "<strong>Adjetivo:</strong> O café está <span class=\"term-hl\">muito</span> quente.",
              "<strong>Outro Advérbio:</strong> Ele chegou <span class=\"term-hl\">bem</span> cedo.",
              "<strong>Oração inteira:</strong> <span class=\"term-hl\">Felizmente</span>, todos passaram."
            ]
          },
          {
            title: "Principais Circunstâncias",
            tone: "tone-indigo",
            table: [
              ["Circunstância", "Exemplos"],
              ["Tempo", "hoje, ontem, cedo, tarde, já, outrora"],
              ["Lugar", "aqui, ali, lá, perto, longe, dentro, além"],
              ["Modo", "bem, mal, assim, depressa, calmamente"],
              ["Intensidade", "muito, pouco, bastante, demais, meio"],
              ["Negação/Afirm.", "não, tampouco / sim, certamente"],
              ["Dúvida", "talvez, quiçá, acaso, possivelmente"]
            ]
          },
          {
            title: "Locução & Interrogativos",
            tone: "tone-amber",
            items: [
              "<strong>Locução Adverbial:</strong> 2+ palavras com valor de advérbio (<span class=\"term-hl\">às pressas</span>, <span class=\"term-hl\">à noite</span>, <span class=\"term-hl\">com certeza</span>, <span class=\"term-hl\">de longe</span>).",
              "<strong>Interrogativos:</strong> <span class=\"term-hl\">Onde</span> (lugar), <span class=\"term-hl\">Quando</span> (tempo), <span class=\"term-hl\">Como</span> (modo), <span class=\"term-hl\">Por que</span> (causa)."
            ]
          },
          {
            title: "Pegadinhas de Prova",
            tone: "tone-pink",
            items: [
              "<strong>Invariabilidade:</strong> \"Ela está <span class=\"term-hl\">meio</span> cansada\" (advérbio = um pouco; nunca <span class=\"term-hl\">meia</span>).",
              "<strong>Sufixo <span class=\"term-hl\">-mente</span> em série:</strong> Fica apenas no último (\"agiu <span class=\"term-hl\">calma</span> e <span class=\"term-hl\">tranquilamente</span>\").",
              "<strong>Palavras Denotativas:</strong> <span class=\"term-hl\">apenas</span>, <span class=\"term-hl\">só</span>, <span class=\"term-hl\">inclusive</span>, <span class=\"term-hl\">eis</span>, <span class=\"term-hl\">aliás</span> (não são advérbios)."
            ]
          }
        ]
      },
      practice: [
        {
          question: "Identifique o erro e corrija: 'As candidatas estavam meias nervosas antes da prova.'",
          answer: "Correto: 'As candidatas estavam meio nervosas antes da prova.'",
          steps: "Aqui a palavra modifica o adjetivo 'nervosas' com sentido de 'um pouco'. Logo, é advérbio de intensidade e permanece invariável (meio). 'Meia' só existe como numeral fracionário ('meia hora') ou substantivo."
        },
        {
          question: "Reescreva aplicando a norma culta para advérbios em série: 'Ela leu atentamente e rapidamente o texto.'",
          answer: "'Ela leu atenta e rapidamente o texto.'",
          steps: "Quando dois ou mais advérbios terminados em -mente aparecem coordenados em sequência, recomenda-se manter o sufixo -mente apenas no último termo."
        }
      ],
      flashcards: [
        {
          front: "Quais são as três classes gramaticais que um advérbio pode modificar?",
          highlight: "Verbo, Adjetivo e outro Advérbio",
          explanation: "Também pode modificar uma oração inteira (ex: 'Felizmente, deu certo')."
        },
        {
          front: "Complete corretamente: \"Após a maratona, a atleta ficou ________ (meio / meia) exausta.\"",
          highlight: "meio",
          explanation: "Equivale a 'um pouco' e modifica o adjetivo 'exausta'; logo, é advérbio e permanece invariável."
        },
        {
          front: "Qual circunstância expressa o advérbio \"tampouco\" na frase \"Não estudou, tampouco revisou\"?",
          highlight: "Negação (= também não)",
          explanation: "Não confundir com 'tão pouco' (advérbio de intensidade + pronome/advérbio)."
        },
        {
          front: "Como se pontua e flexiona a sequência de dois advérbios terminados em -mente?",
          highlight: "Mantém-se o sufixo apenas no último",
          explanation: "Ex: 'Ele resolveu a questão rápida e corretamente.'"
        },
        {
          front: "Como a gramática classifica palavras como \"eis\", \"aliás\", \"inclusive\" e \"apenas\"?",
          highlight: "Palavras Denotativas",
          explanation: "Não modificam verbo, adjetivo ou advérbio, recebendo classificação à parte."
        }
      ],
      fillblanks: [
        {
          type: "Conceito-chave",
          template: "O advérbio é uma classe invariável que modifica um ___, um ___ ou outro advérbio.",
          answers: ["verbo", "adjetivo"],
          distractors: ["substantivo", "artigo", "numeral"],
          explanation: "Advérbios modificam verbos, adjetivos, outros advérbios (ou uma oração inteira), mas nunca substantivos."
        },
        {
          type: "Pegadinha de prova",
          template: "Em 'A atleta ficou ___ exausta', a palavra equivale a 'um pouco' e permanece ___.",
          answers: ["meio", "invariável"],
          distractors: ["meia", "no feminino", "no plural"],
          explanation: "Quando 'meio' modifica um adjetivo com sentido de 'um pouco', é advérbio e nunca varia em gênero ou número."
        },
        {
          type: "Sufixo -mente",
          template: "Na frase 'Ele agiu ___ e ___', o sufixo -mente aparece apenas no último advérbio.",
          answers: ["calma", "tranquilamente"],
          distractors: ["calmamente", "tranquila"],
          explanation: "Em série de advérbios em -mente, a norma culta recomenda manter o sufixo apenas no último termo."
        }
      ]
    },
    {
      id: "port-preposicoes",
      title: "Preposições e Valores Semânticos",
      mindmap: {
        rootTitle: "PREPOSIÇÕES (Classe Invariável)",
        rootSub: "Liga dois termos da oração, estabelecendo relação de sentido e dependência",
        nodes: [
          {
            title: "Classificação",
            tone: "tone-lilac",
            items: [
              "<strong>Essenciais:</strong> <span class=\"term-hl\">a, ante, após, até, com, contra, de, desde, em, entre, para, per, perante, por, sem, sob, sobre, trás</span>.",
              "<strong>Acidentais:</strong> <span class=\"term-hl\">como, conforme, durante, exceto, mediante, salvo, segundo, visto</span>.",
              "<strong>Locuções Prepositivas:</strong> Terminam em preposição (<span class=\"term-hl\">a fim de</span>, <span class=\"term-hl\">através de</span>, <span class=\"term-hl\">graças a</span>, <span class=\"term-hl\">perto de</span>)."
            ]
          },
          {
            title: "Combinação vs. Contração",
            tone: "tone-indigo",
            items: [
              "<strong>Combinação (sem perda de som/letra):</strong> a + o = <span class=\"term-hl\">ao</span> | a + onde = <span class=\"term-hl\">aonde</span>.",
              "<strong>Contração (com perda/alteração):</strong> de + o = <span class=\"term-hl\">do</span> | em + uma = <span class=\"term-hl\">numa</span> | por + a = <span class=\"term-hl\">pela</span> | a + a = <span class=\"term-hl\">à</span> (crase)."
            ]
          },
          {
            title: "Relações de Sentido",
            tone: "tone-emerald",
            table: [
              ["Sentido", "Exemplo"],
              ["Causa", "Chorou de dor."],
              ["Finalidade", "Estuda para passar."],
              ["Matéria", "Anel de ouro."],
              ["Instrumento", "Cortou com a faca."],
              ["Posse", "Livro de Mariana."]
            ]
          },
          {
            title: "Pegadinhas Clássicas",
            tone: "tone-pink",
            items: [
              "<strong>Proibição antes de sujeito:</strong> \"Está na hora <span class=\"term-hl\">de o</span> aluno estudar\" (nunca <span class=\"term-hl\">do aluno estudar</span>).",
              "<strong>Sob vs. Sobre:</strong> <span class=\"term-hl\">Sob</span> = embaixo de | <span class=\"term-hl\">Sobre</span> = em cima de / a respeito de.",
              "<strong>A fim de vs. Afim:</strong> <span class=\"term-hl\">A fim de</span> = finalidade | <span class=\"term-hl\">Afim</span> = afinidade."
            ]
          }
        ]
      },
      practice: [
        {
          question: "Por que a frase 'Apesar da equipe ter treinado muito, perdeu o jogo' precisa de ajuste na redação do ENEM?",
          answer: "O correto é 'Apesar de a equipe ter treinado muito...'",
          steps: "'A equipe' é o sujeito do verbo 'ter treinado'. Na norma culta, não se contrai a preposição 'de' com o artigo 'a' que acompanha o sujeito de um verbo no infinitivo."
        },
        {
          question: "Complete corretamente: 'Estudou ___ (a fim de / afim de) garantir a vaga, pois tem objetivos ___ (a fins / afins) aos da turma.'",
          answer: "'a fim de' (finalidade) e 'afins' (semelhantes).",
          steps: "'A fim de' (separado) é locução prepositiva de finalidade (= para). Já 'afim' / 'afins' (junto) é adjetivo com sentido de afinidade ou semelhança."
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença entre COMBINAÇÃO e CONTRAÇÃO envolvendo preposições?",
          highlight: "Combinação (sem perda) vs. Contração (com perda/alteração)",
          explanation: "Exemplos: a + o = ao (combinação); de + o = do e em + a = na (contrações)."
        },
        {
          front: "Corrija conforme a norma culta: \"Já passou da hora do candidato entregar a redação.\"",
          highlight: "...da hora de o candidato entregar...",
          explanation: "Não se contrai a preposição 'de' com o artigo 'o' quando 'o candidato' é sujeito do infinitivo 'entregar'."
        },
        {
          front: "Qual é a diferença semântica entre \"sob\" e \"sobre\"?",
          highlight: "Sob (embaixo de) vs. Sobre (em cima de / a respeito de)",
          explanation: "Ex: 'O gato está sob a mesa' (embaixo) e 'O livro está sobre a mesa' (em cima)."
        },
        {
          front: "Quando usar \"a fim de\" (separado) e \"afim\" (junto)?",
          highlight: "A fim de (finalidade) vs. Afim (semelhança/afinidade)",
          explanation: "Ex: 'Estudo a fim de passar' (finalidade) e 'Temos ideias afins' (semelhantes)."
        },
        {
          front: "Qual valor semântico a preposição \"de\" expressa em \"Morreu de frio\" e \"Casa de madeira\"?",
          highlight: "Causa e Matéria, respectivamente",
          explanation: "O sentido das preposições depende integralmente do contexto da frase."
        }
      ],
      fillblanks: [
        {
          type: "Conceito-chave",
          template: "a + o = ao é uma ___ (sem perda sonora); já de + o = do é uma ___ (com perda/alteração).",
          answers: ["combinação", "contração"],
          distractors: ["crase", "conjunção", "locução"],
          explanation: "Na combinação não há perda fonética (a + o = ao); na contração há redução ou alteração (de + o = do)."
        },
        {
          type: "Norma culta",
          template: "O correto é 'Está na hora ___ aluno estudar', pois não se contrai preposição com o ___ do infinitivo.",
          answers: ["de o", "sujeito"],
          distractors: ["do", "objeto direto", "advérbio"],
          explanation: "Como 'o aluno' é o sujeito do verbo 'estudar', a preposição 'de' não deve ser contraída com o artigo 'o'."
        },
        {
          type: "Valores semânticos",
          template: "Em 'O gato está ___ a mesa' indica posição inferior; já 'Estudo ___ passar' indica finalidade.",
          answers: ["sob", "a fim de"],
          distractors: ["sobre", "afim", "sob de"],
          explanation: "'Sob' significa embaixo de; 'a fim de' (separado) expressa finalidade."
        }
      ]
    }
  ]
});
