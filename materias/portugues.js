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
      id: "port-acentuacao-grafica",
      title: "Acentuação Gráfica",
      mindmap: {
        rootTitle: "Acentuação Gráfica",
        rootSub: "Lógica da tonicidade, regras gerais, hiatos, acentos diferenciais e as mudanças do Novo Acordo Ortográfico",
        nodes: [
          {
            title: "Conceitos Introdutórios & Lógica da Língua",
            tone: "tone-lilac",
            items: [
              "<strong>Acento Prosódico × Acento Gráfico:</strong> Toda palavra polissílaba tem acento <em>prosódico</em> (a sílaba pronunciada com mais força), mas apenas a <strong>minoria</strong> recebe <em>acento gráfico</em> — agudo (´), circunflexo (^) ou grave (`). No português, uma palavra tem no máximo <strong>um</strong> acento gráfico (o <strong>til ~</strong> indica nasalização, não é acento).",
              "<strong>A Lógica da Economia:</strong> Cerca de 80% das palavras da língua são paroxítonas terminadas em <em>a(s), e(s), o(s), em, ens</em> — justamente por serem maioria, <strong>não</strong> são acentuadas. O acento serve para marcar as exceções e evitar ambiguidades (ex.: <em>público</em> × <em>publico</em>).",
              "<strong>Encontros Vocálicos Essenciais:</strong><br>• <em>Ditongo:</em> vogal + semivogal na mesma sílaba — pode ser <strong>crescente</strong> (<em>qua-se</em>), <strong>decrescente</strong> (<em>pai, céu</em>), <strong>aberto</strong> (<em>réu</em>) ou <strong>fechado</strong> (<em>meu</em>).<br>• <em>Hiato:</em> vogais vizinhas separadas em sílabas distintas (<em>sa-ú-de, a-ça-í</em>)."
            ]
          },
          {
            title: "Regras Gerais de Acentuação (Quadro Comparativo)",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Dica de Ouro:</strong> As regras das <strong>oxítonas</strong> e das <strong>paroxítonas</strong> são praticamente opostas — o que acentua uma, em geral, não acentua a outra (ex.: <em>a-mém</em> × <em>i-tem</em>; <em>pa-ra-béns</em> × <em>hí-fens</em>; <em>a-mar</em> × <em>dó-lar</em>)."
            ],
            table: [
              ["Classificação", "Quando Acentuar", "Exemplos e Observações"],
              ["<strong>Monossílabos Tônicos</strong>", "Terminados em <strong>a(s), e(s), o(s)</strong> e ditongos abertos <strong>éu(s), éi(s), ói(s)</strong>.", "<em>pá, pés, só, céu, réis, rói</em>. (Monossílabos átonos como <em>o, te, na</em> nunca levam acento)."],
              ["<strong>Oxítonas</strong> (última tônica)", "Terminadas em <strong>a(s), e(s), o(s), em, ens</strong> e ditongos abertos <strong>éu(s), éi(s), ói(s)</strong>.", "<em>so-fá, i-pês, a-pós, al-guém, pa-ra-béns, he-rói</em>. Vale para verbos com pronome: <em>cha-má-lo, compô-la</em>."],
              ["<strong>Paroxítonas</strong> (penúltima tônica)", "Terminadas em <strong>r, l, n, x, ps, um/uns, on(s), us, i(s), ã(s)</strong> e <strong>ditongo</strong>.", "<em>dó-lar, rép-til, hí-fen, tó-rax, bí-ceps, ál-buns, pró-tons, ví-rus, lá-pis, í-mã, ó-leo</em>."],
              ["<strong>Proparoxítonas</strong> (antepenúltima)", "<strong>TODAS</strong> são acentuadas, sem exceção.", "<em>pás-sa-ro, e-co-nô-mi-co, ín-gre-me</em>. Atenção às <em>proparoxítonas aparentes</em> (ditongo crescente final): <em>his-tó-ria</em>."]
            ]
          },
          {
            title: "Regra Especial dos Hiatos (I e U)",
            tone: "tone-emerald",
            items: [
              "<strong>Regra Geral:</strong> Acentuam-se o <strong>I</strong> e o <strong>U</strong> tônicos que formam hiato com a vogal anterior, desde que fiquem <strong>sozinhos na sílaba</strong> ou acompanhados apenas de <strong>S</strong> (ex.: <em>sa-ú-de, sa-í-da, pa-ís, a-ça-í, ba-ús, u-ís-que</em>).",
              "<strong>Quando NÃO acentuar (Pegadinhas!):</strong><br>• Seguido de outra consoante na mesma sílaba: <em>ju-iz, ra-iz, ru-im, Ra-ul</em>.<br>• Seguido de <strong>NH</strong> na sílaba seguinte: <em>ra-i-nha, ba-i-nha</em>.<br>• Vogais idênticas repetidas: <em>xi-i-ta</em>.<br>• Em paroxítonas, se vierem <strong>após ditongo decrescente</strong>: <em>fei-u-ra, bai-u-ca</em>."
            ],
            formula: "Cuidado com os pares: pais (ditongo) × pa-ís (hiato) | sai × sa-í | segui-lo × construí-lo"
          },
          {
            title: "Acentos Diferenciais & Verbos Ter/Vir",
            tone: "tone-amber",
            items: [
              "<strong>Obrigatórios Mantidos:</strong><br>• <strong>pôr</strong> (verbo) × <strong>por</strong> (preposição).<br>• <strong>pôde</strong> (passado) × <strong>pode</strong> (presente).<br>• <strong>quê</strong> (tônico/substantivo/fim de frase) × <strong>que</strong> (átono) e <strong>porquê</strong> (substantivo) × <strong>porque</strong> (conjunção).",
              "<strong>Verbos TER e VIR (Singular × Plural):</strong><br>• <em>Ele tem / Ele vem</em> (3ª p. singular — sem acento) × <em>Eles <strong>têm</strong> / Eles <strong>vêm</strong></em> (3ª p. plural — circunflexo).",
              "<strong>Derivados de TER e VIR (detém, contém, convém, intervém):</strong><br>• 3ª p. singular leva <strong>agudo</strong> (<em>ele detém, ele convém</em>).<br>• 3ª p. plural leva <strong>circunflexo</strong> (<em>eles detêm, eles convêm</em>)."
            ]
          },
          {
            title: "O que o Novo Acordo Ortográfico Tirou",
            tone: "tone-pink",
            fullWidth: true,
            table: [
              ["Regra Alterada (Paroxítonas)", "Como era antes", "Como fica hoje (Correto)"],
              ["Ditongos abertos <strong>EI</strong> e <strong>OI</strong> na penúltima sílaba", "idéia, jóia, heróico", "<strong>ideia, joia, heroico</strong> (mas oxítonas mantêm: <em>he-rói, a-néis</em>)"],
              ["<strong>I</strong> e <strong>U</strong> de hiato após ditongo decrescente", "feiúra, baiúca", "<strong>feiura, baiuca</strong>"],
              ["Vogais dobradas <strong>OO</strong> e <strong>EE</strong>", "vôo, enjôo, vêem, lêem", "<strong>voo, enjoo, veem, leem</strong>"],
              ["Acentos diferenciais abolidos", "pêra, pára, pólo, pêlo", "<strong>pera, para, polo, pelo</strong>"]
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Assinale a alternativa em que TODAS as palavras são acentuadas exatamente pela mesma regra de acentuação gráfica:<br>a) país, saúde, café<br>b) hífen, tórax, biquíni<br>c) herói, ideia, chapéu<br>d) lâmpada, público, também<br>e) parabéns, itens, alguém",
          answer: "b) hífen, tórax, biquíni",
          steps: "<strong>1. Analisar a alternativa correta (B):</strong><br><em>hí-fen</em> (paroxítona terminada em N), <em>tó-rax</em> (paroxítona terminada em X) e <em>bi-quí-ni</em> (paroxítona terminada em I) seguem todas a regra geral das <strong>paroxítonas</strong>.<br><br><strong>2. Descartar as demais:</strong><br>• (a) <em>país</em> e <em>saúde</em> (hiato) × <em>café</em> (oxítona).<br>• (c) <em>ideia</em> não tem mais acento após o Acordo Ortográfico.<br>• (d) <em>lâmpada/público</em> (proparoxítonas) × <em>também</em> (oxítona).<br>• (e) <em>itens</em> é paroxítona terminada em ENS e não leva acento.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo ENEM) Em relação à regra dos hiatos e às normas do Acordo Ortográfico vigente, assinale a alternativa em que a grafia de TODAS as palavras está correta:<br>a) juíz, raiz, rainha, saúde<br>b) açaí, baús, feiura, ruim<br>c) feiúra, uísque, saída, xiíta<br>d) raízes, juízes, raínha, país<br>e) vôo, enjoo, leem, construí-lo",
          answer: "b) açaí, baús, feiura, ruim",
          steps: "<strong>1. Verificar cada palavra da alternativa B:</strong><br>• <em>a-ça-í</em> e <em>ba-ús</em>: I e U tônicos em hiato, sozinhos ou com S na sílaba (acentuados).<br>• <em>fei-u-ra</em>: perdeu o acento no Acordo Ortográfico por vir após ditongo decrescente em paroxítona.<br>• <em>ru-im</em>: não leva acento porque o I forma sílaba com M (não está sozinho nem apenas com S).<br><br><strong>2. Identificar os erros nas outras opções:</strong><br><em>juiz</em>, <em>feiura</em>, <em>xiita</em>, <em>rainha</em> e <em>voo</em> não possuem acento.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo ENEM) Complete corretamente as lacunas da frase a seguir:<br>'Os documentos que ___ as novas normas ainda não chegaram, mas o diretor ___ que ___ tudo em ordem antes da reunião.'<br>a) contêm – pôde – pôr<br>b) contém – pode – por<br>c) contêm – pode – pôr<br>d) contém – pôde – pôr<br>e) contem – pode – por",
          answer: "c) contêm – pode – pôr",
          steps: "<strong>1. Primeira lacuna ('Os documentos...'):</strong><br>Sujeito no plural (3ª pessoa do plural do verbo derivado de <em>ter</em>) ⇒ <strong>contêm</strong> (acento circunflexo).<br><br><strong>2. Segunda lacuna ('o diretor...'):</strong><br>Indica possibilidade no presente (3ª pessoa do singular) ⇒ <strong>pode</strong> (sem acento; <em>pôde</em> seria passado).<br><br><strong>3. Terceira lacuna ('...tudo em ordem'):</strong><br>Verbo no infinitivo (colocar) ⇒ <strong>pôr</strong> (acento diferencial para distinguir da preposição <em>por</em>).<br><br><strong>Gabarito: C</strong>"
        }
      ],
      flashcards: [
        {
          front: "Por que a palavra 'órfão' tem apenas um acento gráfico, mesmo possuindo acento agudo e til?",
          highlight: "Porque o til (~) não é acento gráfico, mas um sinal de nasalização",
          explanation: "Na língua portuguesa, nenhuma palavra pode ter mais de um acento gráfico (agudo, circunflexo ou grave)."
        },
        {
          front: "Por que 'parabéns' leva acento e 'hifens' (plural de hífen) não leva?",
          highlight: "As regras de oxítonas e paroxítonas são opostas",
          explanation: "Oxítonas terminadas em ENS são acentuadas (pa-ra-béns); paroxítonas terminadas em ENS não são acentuadas (hi-fens)."
        },
        {
          front: "Quando o I e o U tônicos de um hiato recebem acento gráfico?",
          highlight: "Quando ficam sozinhos na sílaba ou acompanhados apenas de S",
          explanation: "Exemplos: sa-ú-de, pa-ís, a-ça-í. Não se acentuam se houver outra consoante (ju-iz, ru-im), NH depois (ra-i-nha) ou ditongo decrescente antes em paroxítona (fei-u-ra)."
        },
        {
          front: "Qual é a diferença de acentuação entre 'herói' e 'heroico' após o Novo Acordo Ortográfico?",
          highlight: "'Herói' mantém o acento (oxítona); 'heroico' perdeu (paroxítona)",
          explanation: "O Acordo tirou o acento dos ditongos abertos EI e OI apenas nas paroxítonas (ideia, joia, heroico), mantendo-o nas oxítonas e monossílabos (herói, anéis, céu)."
        },
        {
          front: "Como diferenciar a grafia de 'detém' e 'detêm' (derivados de ter/vir)?",
          highlight: "Singular = acento agudo (detém); Plural = acento circunflexo (detêm)",
          explanation: "O mesmo vale para contém/contêm, convém/convêm e intervém/intervêm."
        },
        {
          front: "Quais são os dois principais acentos diferenciais obrigatórios mantidos na ortografia atual?",
          highlight: "pôr (verbo) × por (preposição) e pôde (passado) × pode (presente)",
          explanation: "Além dos plurais têm/vêm (e derivados) e das formas tônicas quê/porquê. Já pera, para, pelo e polo perderam o acento."
        },
        {
          front: "O que é uma 'proparoxítona aparente' (ou eventual)?",
          highlight: "Paroxítona terminada em ditongo crescente que também pode ser separada como proparoxítona",
          explanation: "Exemplos: his-tó-ria (ou his-tó-ri-a) e re-sis-tên-cia (ou re-sis-tên-ci-a)."
        },
        {
          front: "Por que 'vôo' e 'lêem' não têm mais acento circunflexo?",
          highlight: "O Novo Acordo aboliu o acento nas terminações dobradas OO e EE",
          explanation: "As grafias corretas hoje são voo, enjoo, perdoo, leem, veem, creem e deem."
        }
      ],
      fillblanks: [
        {
          type: "Conceitos Básicos (Lógica da Acentuação)",
          template: "No português, a grande maioria das palavras é formada por ___ terminadas em a(s), e(s), o(s), em e ens — por isso elas ___ acento gráfico.",
          answers: ["paroxítonas", "não levam"],
          distractors: ["proparoxítonas", "sempre levam", "oxítonas"],
          explanation: "Cerca de 80% da língua corresponde a essas paroxítonas; o acento gráfico serve justamente para diferenciar a minoria."
        },
        {
          type: "Regra dos Hiatos (Exceções)",
          template: "A palavra 'país' é acentuada porque o 'i' tônico forma hiato acompanhado de 's'; já 'juiz' e 'rainha' não levam acento porque o 'i' é seguido, respectivamente, de ___ na mesma sílaba e de ___ na sílaba seguinte.",
          answers: ["z", "nh"],
          distractors: ["s", "ditongo aberto", "vogal repetida"],
          explanation: "O I/U do hiato só leva acento se ficar sozinho ou com S na sílaba (por isso 'ju-iz' e 'ra-i-nha' não são acentuados)."
        },
        {
          type: "Novo Acordo Ortográfico (Ditongos Abertos)",
          template: "Com o Novo Acordo Ortográfico, palavras paroxítonas com ditongo aberto como '___' perderam o acento, mas oxítonas como '___' mantiveram a acentuação.",
          answers: ["ideia", "herói"],
          distractors: ["hífen", "voo", "ru-im"],
          explanation: "Os ditongos abertos EI e OI perderam o acento apenas nas paroxítonas (ideia, joia, heroico), permanecendo em oxítonas (herói, anéis)."
        },
        {
          type: "Verbos Derivados de Ter e Vir",
          template: "Na concordância verbal, escrevemos 'Este remédio ___ vitaminas' (singular), mas 'Estes alimentos ___ ferro' (plural).",
          answers: ["contém", "contêm"],
          distractors: ["contem", "tem", "vêm"],
          explanation: "Derivados de ter/vir recebem acento agudo na 3ª pessoa do singular (contém) e circunflexo na 3ª pessoa do plural (contêm)."
        },
        {
          type: "Acentos Diferenciais",
          template: "Ontem ela não ___ comparecer à aula, pois precisou ___ os documentos em ordem antes da viagem.",
          answers: ["pôde", "pôr"],
          distractors: ["pode", "por", "pára"],
          explanation: "Pôde (com circunflexo) indica passado; pôr (com circunflexo) é o verbo colocar, diferenciando-se da preposição 'por'."
        },
        {
          type: "Proparoxítonas e Oposição de Regras",
          template: "Enquanto ___ as proparoxítonas são acentuadas, a palavra 'hífen' leva acento por ser paroxítona terminada em 'n', mas seu plural '___' perde o acento.",
          answers: ["todas", "hifens"],
          distractors: ["apenas algumas", "hífens", "parabéns"],
          explanation: "Todas as proparoxítonas recebem acento; já 'hifens' é paroxítona terminada em ENS e, portanto, não leva acento."
        }
      ]
    },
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
