/* ============================================================================
   MATÉRIA: História do Brasil
   Para adicionar novos tópicos, basta inserir blocos { ... } em topics: [ ]
   ============================================================================ */
STUDY_DATA.push({
  id: "historia-brasil",
  name: "História do Brasil",
  icon: "🇧🇷",
  accent: "#6F52A3",
  accentBg: "#E8DFF5",
  topics: [{
      id: "hbr-pre-colonial",
      title: "Brasil Pré-Colonial & Expansão Marítima",
      mindmap: {
        rootTitle: "Brasil Pré-Colonial",
        rootSub: "Do povoamento da América e diversidade indígena à expansão marítima portuguesa e exploração do pau-brasil (1500–1530)",
        nodes: [
          {
            title: "Povoamento da América & Pré-História Brasileira",
            tone: "tone-lilac",
            fullWidth: true,
            items: [
              "<strong>Origem Humana na América:</strong> A hipótese <em>autóctone</em> (surgimento independente no continente) não tem respaldo científico. Prevalece a tese <strong>alóctone</strong> (migrações a partir da África), com duas rotas principais: o <strong>Estreito de Bering</strong> (ponte terrestre da Beríngia ligada à Ásia; <em>Cultura Clóvis</em>, ~13.000 a.C.) e as <strong>rotas transoceânicas do Pacífico</strong> (teoria malaio-polinésia de Paul Rivet, explicando a grande diversidade linguística).",
              "<strong>Debate Arqueológico no Brasil:</strong> Em <strong>Lagoa Santa (MG)</strong>, encontrou-se o fóssil de <strong>Luzia</strong> (~11.500 anos), o mais antigo da América; estudos genômicos recentes (USP) revisaram a hipótese australo-melanésia e confirmaram parentesco com povos ameríndios de origem asiática. Já na <strong>Serra da Capivara (PI)</strong>, Niède Guidon aponta vestígios de fogueiras entre 50 mil e 100 mil anos, alimentando debates sobre ocupação mais antiga."
            ],
            table: [
              ["Tradição / Cultura", "Região e Período", "Modo de Vida e Destaque Arqueológico"],
              ["<strong>Umbu e Humaitá</strong>", "Sul (~11 mil a 13 mil anos)", "Caçadores-coletores nômades; pedra lascada, pontas de flecha e boleadeiras."],
              ["<strong>Sambaquis</strong>", "Litoral (~8 mil a 2 mil anos)", "Montes de conchas (até 40 m); pescadores seminômades, pedra polida, <em>zoólitos</em> e rituais funerários."],
              ["<strong>Marajoara e Tapajônica</strong>", "Amazônia (~3 mil anos)", "Grupos sedentários com agricultura, aterros fluviais e sofisticada <strong>cerâmica ritualística e funerária</strong>."]
            ]
          },
          {
            title: "Povos Indígenas Brasileiros (Antes de 1500)",
            tone: "tone-emerald",
            items: [
              "<strong>Macro-Jê (Cerrado / Interior):</strong> Chamados de <em>Tapuias</em> pelos povos do litoral; combinavam caça, coleta e agricultura, com frequentes disputas territoriais contra os Tupi-Guarani (ex.: Kaingang e Xokleng).",
              "<strong>Tupi-Guarani (Litoral):</strong> De origem amazônica (Tupinambás, Tupiniquins, Tamoios, Caetés, Potiguares). Viviam em aldeias de <strong>malocas</strong>, praticavam a <strong>coivara</strong> (queimada controlada e plantio intercalado) e adotavam divisão sexual do trabalho (caça/pesca masculina; agricultura feminina).",
              "<strong>Cultura e Espiritualidade Tupi:</strong> A guerra tinha função social e simbólica — culminando na <strong>antropofagia ritual</strong> (absorção da coragem do inimigo e vingança ancestral, nunca por fome). Destaque para os <em>pajés-açu</em>, o uso do tabaco e a busca pela <em>Terra sem Males</em>."
            ]
          },
          {
            title: "Expansão Marítima & Pioneirismo Português",
            tone: "tone-indigo",
            items: [
              "<strong>Contexto Europeu:</strong> Crise do século XIV, Renascimento, queda de Constantinopla (1453 — bloqueio das rotas terrestres às especiarias), formação dos Estados Modernos (aliança Rei + Burguesia) e interesse da Igreja Católica em expandir a fé.",
              "<strong>Por que Portugal saiu na frente?</strong> Centralização política precoce (Independência em 1139 e <strong>Revolução de Avis</strong> em 1385 com D. João I), posição geográfica atlântica, experiência mercantil e domínio técnico náutico (<em>caravelas</em> com vela latina, bússola, astrolábio e quadrante).",
              "<strong>Périplo Africano & Tratados:</strong> Avanço pela costa da África (Ceuta 1415 → Cabo das Tormentas 1488 → Calicute 1498). Para dividir as terras descobertas com a Espanha, assinaram o <strong>Tratado de Tordesilhas (1494)</strong>, traçando um meridiano a 370 léguas a oeste de Cabo Verde."
            ]
          },
          {
            title: "Chegada de Cabral & Olhar Eurocêntrico (1500)",
            tone: "tone-amber",
            items: [
              "<strong>Intencionalidade da Expedição:</strong> A armada de Pedro Álvares Cabral tinha dupla missão: oficializar a posse portuguesa nas terras a oeste previstas em Tordesilhas e seguir rumo às Índias para consolidar o comércio de especiarias.",
              "<strong>Carta de Pero Vaz de Caminha:</strong> Primeiro documento escrito sobre o território (inicialmente chamado de <em>Ilha/Terra de Vera Cruz</em>). Retrata a natureza como um <em>paraíso</em> e os indígenas com olhar <strong>eurocêntrico</strong> — vistos como inocentes, 'sem fé, sem lei e sem rei', prontos para a catequese.",
              "<strong>Atenção no ENEM:</strong> Evita-se o termo 'descobrimento' (pois o território já era habitado por milhões de indígenas), preferindo-se <em>achamento</em>, <em>chegada</em> ou <em>encontro de culturas</em>."
            ]
          },
          {
            title: "Período Pré-Colonial (1500–1530)",
            tone: "tone-pink",
            items: [
              "<strong>Por que não houve colonização imediata?</strong> Portugal concentrava capital e esforços no lucrativo comércio das Índias e não encontrou metais preciosos de imediato no litoral brasileiro.",
              "<strong>Economia do Pau-Brasil (<em>Ibirapitanga</em>):</strong> Extrativismo vegetal sob monopólio da Coroa (<strong>estanco</strong>), inicialmente arrendado a Fernão de Noronha e depois flexibilizado (1513) mediante pagamento de 20% dos lucros.",
              "<strong>Trabalho e Infraestrutura:</strong> Mão de obra indígena obtida por meio do <strong>escambo</strong> (corte e transporte de toras em troca de objetos europeus) e armazenamento em <strong>feitorias</strong> provisórias no litoral.",
              "<strong>Ameaça Estrangeira:</strong> Nações excluídas de Tordesilhas (sobretudo a França, de Francisco I) praticavam intenso contrabando. Portugal enviou <strong>expedições guarda-costas</strong> para patrulhar o litoral, mas a extensão da costa tornou inevitável a colonização efetiva a partir de 1530."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Na Carta enviada ao rei D. Manuel em 1500, Pero Vaz de Caminha descreveu os povos nativos como pessoas inocentes, que não possuíam crença definida e poderiam ser facilmente convertidas ao cristianismo. Essa representação revela, sobretudo:<br>a) uma postura relativista que reconhecia a igualdade cultural entre europeus e indígenas.<br>b) uma visão eurocêntrica, que avaliava os povos originários a partir dos valores religiosos e sociais da Europa cristã.<br>c) a constatação científica de que os povos do litoral brasileiro não possuíam língua nem organização social.<br>d) o desinteresse da Coroa portuguesa pela catequização dos habitantes da nova terra.<br>e) a rejeição imediata de qualquer contato comercial ou aliança com as populações locais.",
          answer: "b) uma visão eurocêntrica, que avaliava os povos originários a partir dos valores religiosos e sociais da Europa cristã.",
          steps: "<strong>1. Analisar o olhar do cronista:</strong><br>Caminha interpreta os indígenas pela ausência de instituições europeias ('sem fé, sem lei, sem rei'), julgando-os como 'folhas em branco' prontas para a catequese.<br><br><strong>2. Identificar o conceito-chave:</strong><br>Esse padrão de julgamento — tomar a própria cultura como régua universal de civilização — caracteriza o <strong>eurocentrismo</strong>.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo ENEM) Entre 1500 e 1530, período conhecido como Pré-Colonial, a presença portuguesa no território brasileiro limitou-se à instalação de feitorias litorâneas e à extração de pau-brasil com mão de obra indígena obtida via escambo. O principal motivo para a ausência de um projeto sistemático de povoamento nessas três décadas foi:<br>a) a proibição imposta pelo Tratado de Tordesilhas de construir vilas no Atlântico Sul.<br>b) a total inexistência de riquezas naturais ou produtos comerciais na costa brasileira.<br>c) a prioridade dada por Portugal ao altamente lucrativo comércio de especiarias nas Índias e a ausência inicial de metais preciosos no Brasil.<br>d) a derrota militar definitiva dos portugueses diante dos franceses na Bahia em 1526.<br>e) a falta de tecnologia naval portuguesa para atravessar o oceano com regularidade.",
          answer: "c) a prioridade dada por Portugal ao altamente lucrativo comércio de especiarias nas Índias e a ausência inicial de metais preciosos no Brasil.",
          steps: "<strong>1. Contextualizar a economia mercantilista portuguesa:</strong><br>No início do século XVI, a rota das Índias garantia lucros imediatos muito superiores aos do Brasil, onde não se haviam encontrado ouro ou prata.<br><br><strong>2. Conectar à mudança após 1530:</strong><br>Apenas com a queda nos lucros orientais e o avanço do contrabando francês no litoral é que Portugal decidiu investir na ocupação efetiva.<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "(Estilo ENEM) 'Desconheço a cláusula do testamento de Adão que me excluiu da partilha do mundo.' A célebre frase atribuída ao rei Francisco I, da França, no século XVI, expressa diretamente:<br>a) o apoio francês à divisão marítima estabelecida entre Portugal e Espanha pelo Tratado de Tordesilhas.<br>b) a contestação das potências europeias excluídas do Tratado de Tordesilhas, justificando a prática de contrabando e invasões no litoral americano.<br>c) a recusa francesa em participar das rotas comerciais do Oceano Atlântico.<br>d) o reconhecimento da autoridade papal sobre todas as terras recém-alcançadas na América.<br>e) a aliança militar entre França e Portugal para expulsar os espanhóis do Caribe.",
          answer: "b) a contestação das potências europeias excluídas do Tratado de Tordesilhas, justificando a prática de contrabando e invasões no litoral americano.",
          steps: "<strong>1. Interpretar a ironia da frase:</strong><br>Francisco I questiona a legitimidade de Portugal e Espanha dividirem o planeta entre si com base apenas em acordos bilaterais e bulas papais.<br><br><strong>2. Relacionar ao Brasil Pré-Colonial:</strong><br>Essa postura fundamentou o intenso contrabando francês de pau-brasil na costa brasileira, que obrigou Portugal a enviar expedições guarda-costas.<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença entre a teoria autóctone e a teoria alóctone sobre o povoamento da América?",
          highlight: "Autóctone = origem no próprio continente (refutada); Alóctone = migrações externas (aceita)",
          explanation: "A teoria alóctone defende que o ser humano surgiu na África e chegou à América por rotas como o Estreito de Bering e o Pacífico."
        },
        {
          front: "O que são os sambaquis encontrados no litoral brasileiro?",
          highlight: "Grandes montes de conchas, ossos e artefatos erguidos por povos pré-históricos",
          explanation: "Podiam chegar a 40 metros de altura e serviam como moradia, marco territorial e local de rituais funerários complexos."
        },
        {
          front: "Qual era o sentido cultural da antropofagia praticada por grupos Tupi no litoral brasileiro?",
          highlight: "Ritual simbólico de vingança e absorção das virtudes do guerreiro inimigo",
          explanation: "Não era motivada por fome ou falta de alimentos, mas por valores espirituais e de honra ligados à guerra."
        },
        {
          front: "O que era a técnica agrícola da coivara utilizada pelos povos indígenas?",
          highlight: "Derrubada e queima controlada da mata para fertilizar o solo com cinzas",
          explanation: "Permitía o cultivo intercalado de alimentos (como mandioca e milho); quando o solo se esgotava, o grupo migrava para outra área."
        },
        {
          front: "Quais fatores explicam o pioneirismo de Portugal nas Grandes Navegações?",
          highlight: "Centralização política precoce (Revolução de Avis), posição geográfica e técnica náutica",
          explanation: "A aliança entre o rei e a burguesia mercantil, somada às caravelas e instrumentos de orientação, colocou Portugal à frente da Europa."
        },
        {
          front: "O que estabeleceu o Tratado de Tordesilhas (1494)?",
          highlight: "Divisão das terras descobertas entre Portugal (leste) e Espanha (oeste)",
          explanation: "A linha imaginária passava a 370 léguas a oeste das ilhas de Cabo Verde, garantindo a Portugal parte do atual território brasileiro."
        },
        {
          front: "O que foi o estanco durante o Período Pré-Colonial brasileiro?",
          highlight: "Monopólio real português sobre a exploração do pau-brasil",
          explanation: "A Coroa controlava a extração, podendo arrendá-la a particulares (como Fernão de Noronha) em troca de tributos e da construção de feitorias."
        },
        {
          front: "Como funcionava o escambo na exploração do pau-brasil?",
          highlight: "Troca direta de trabalho indígena por objetos europeus sem uso de moeda",
          explanation: "Os indígenas derrubavam e carregavam as toras até as feitorias em troca de machados, facas, espelhos e tecidos."
        }
      ],
      fillblanks: [
        {
          type: "Povoamento da América (Rotas Migratórias)",
          template: "A teoria científica aceita para o povoamento americano é a ___, destacando-se a travessia pelo ___ durante a glaciação e as rotas marítimas pelo Pacífico.",
          answers: ["alóctone", "Estreito de Bering"],
          distractors: ["autóctone", "Canal de Suez", "Tratado de Tordesilhas"],
          explanation: "A tese alóctone explica a chegada humana por migrações externas, principalmente pela ponte terrestre da Beríngia (Estreito de Bering)."
        },
        {
          type: "Pré-História do Brasil (Sítios Arqueológicos)",
          template: "Em Lagoa Santa (MG) foi descoberto o crânio de ___, enquanto no Piauí os estudos de Niède Guidon na ___ sugerem uma presença humana muito mais antiga na América.",
          answers: ["Luzia", "Serra da Capivara"],
          distractors: ["Lucy", "Ilha de Marajó", "Cultura Clóvis"],
          explanation: "Luzia (~11.500 anos) é o fóssil humano mais antigo das Américas; a Serra da Capivara reúne centenas de sítios com arte rupestre."
        },
        {
          type: "Povos Indígenas (Cultura Tupi)",
          template: "Os povos Tupi habitavam o litoral, cultivavam alimentos usando a técnica da ___ e praticavam a ___ como ritual simbólico com prisioneiros de guerra.",
          answers: ["coivara", "antropofagia"],
          distractors: ["corveia", "metalurgia", "catequese"],
          explanation: "A coivara era o manejo agrícola com queimada controlada, e a antropofagia era um ritual de honra e vingança."
        },
        {
          type: "Expansão Marítima (Pioneirismo Português)",
          template: "A centralização precoce do Estado português consolidou-se com a ___, em 1385, e a divisão das terras atlânticas com a Espanha foi formalizada em 1494 pelo ___.",
          answers: ["Revolução de Avis", "Tratado de Tordesilhas"],
          distractors: ["Queda de Constantinopla", "Regimento da Nau Bretoa", "Bula Inter Caetera"],
          explanation: "A Revolução de Avis coroou D. João I com apoio burguês, e Tordesilhas delimitou as áreas de domínio português e espanhol."
        },
        {
          type: "Período Pré-Colonial (Economia)",
          template: "Entre 1500 e 1530, a exploração do pau-brasil funcionou sob monopólio da Coroa chamado ___, utilizando o trabalho indígena remunerado por meio do ___.",
          answers: ["estanco", "escambo"],
          distractors: ["corveia", "feudalismo", "escravismo africano"],
          explanation: "Estanco era o monopólio régio sobre a madeira, e escambo era a troca direta de serviços por objetos manufaturados."
        },
        {
          type: "Defesa do Território (Contrabando)",
          template: "Para armazenar o pau-brasil no litoral, Portugal ergueu ___; já para combater o contrabando praticado principalmente pelos ___, organizou expedições guarda-costas.",
          answers: ["feitorias", "franceses"],
          distractors: ["capitanias", "holandeses", "ingleses"],
          explanation: "As feitorias eram entrepostos provisórios na costa, e os franceses eram os principais contrabandistas de pau-brasil no século XVI."
        }
      ]
    }]
});
