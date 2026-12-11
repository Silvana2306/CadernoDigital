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
  topics: [
    {
      id: "hbr-brasil-pre-historia-/-pre-cabralino",
      title: "Brasil Pré história / Pré-Cabralino: Povoamento e Povos Indígenas",
      mindmap: {
        rootTitle: "Brasil Pré-Cabralino",
        rootSub: "Do povoamento da América e sítios arqueológicos à diversidade cultural dos povos originários antes de 1500",
        nodes: [
          {
            title: "Povoamento da América & Arqueologia Brasileira",
            tone: "tone-lilac",
            fullWidth: true,
            items: [
              "<strong>Teorias do Povoamento:</strong> A hipótese <em>autóctone</em> (origem independente na América) não possui base científica. Prevalece a tese <strong>alóctone</strong> (migrações a partir da África), com duas rotas principais: o <strong>Estreito de Bering</strong> (ponte terrestre da Beríngia ligada à Ásia; <em>Cultura Clóvis</em>, ~13.000 a.C.) e as <strong>rotas do Pacífico</strong> (teoria malaio-polinésia de Paul Rivet, explicando a grande diversidade linguística).",
              "<strong>Lagoa Santa (MG) — Fóssil de Luzia:</strong> Com cerca de 11.500 anos, é o crânio humano mais antigo encontrado na América. Estudos genômicos recentes (USP) confirmaram o parentesco do povo de Luzia com populações ameríndias de origem asiática.",
              "<strong>Serra da Capivara (PI):</strong> Abriga cerca de 800 sítios arqueológicos e riquíssima arte rupestre. A arqueóloga <strong>Niède Guidon</strong> defende uma ocupação humana muito mais antiga (entre 50 mil e 100 mil anos), com base em vestígios de fogueiras e artefatos."
            ],
            table: [
              ["Tradição / Cultura", "Região e Período", "Modo de Vida e Destaque no ENEM"],
              ["<strong>Umbu e Humaitá</strong>", "Sul (~11 mil a 13 mil anos)", "Caçadores-coletores nômades; uso de pedra lascada, pontas de flecha e boleadeiras."],
              ["<strong>Sambaquis</strong>", "Litoral (~8 mil a 2 mil anos)", "Montes de conchas (até 40 m de altura); pescadores seminômades, pedra polida, <em>zoólitos</em> e rituais funerários complexos."],
              ["<strong>Marajoara e Tapajônica</strong>", "Amazônia (~3 mil anos)", "Sociedades sedentárias com agricultura, aterros fluviais e sofisticada <strong>cerâmica ritualística e funerária</strong>."]
            ]
          },
          {
            title: "Tronco Tupi-Guarani (Litoral Brasileiro)",
            tone: "tone-emerald",
            items: [
              "<strong>Localização e Povos:</strong> De origem amazônica, dominavam quase toda a faixa litorânea em 1500 (Tupinambás, Tupiniquins, Tamoios, Caetés, Potiguares, Tabajaras) — por isso foram os primeiros a ter contato com os europeus.",
              "<strong>Aldeias e Trabalho:</strong> Viviam em aldeias organizadas em <strong>malocas</strong> coletivas. Adotavam divisão sexual do trabalho (caça, pesca e guerra eram masculinas; agricultura e cerâmica, femininas) e praticavam a <strong>coivara</strong> (derrubada e queima controlada da mata para fertilizar o solo e plantar culturas intercaladas, como a mandioca).",
              "<strong>Guerra, Antropofagia e Espiritualidade:</strong> A guerra tinha sentido social e simbólico: capturar inimigos para o ritual da <strong>antropofagia</strong> (absorver a coragem do guerreiro e vingar antepassados — nunca por fome). Destaque para os <em>pajés-açu</em>, o uso ritual do tabaco e a crença na <em>Terra sem Males</em>."
            ]
          },
          {
            title: "Tronco Macro-Jê & Povos Amazônicos",
            tone: "tone-amber",
            items: [
              "<strong>Macro-Jê (Cerrado / Interior):</strong> Chamados genericamente de <em>Tapuias</em> ('os que falam língua diferente') pelos Tupi. Combinavam caça, coleta e agricultura, mantendo frequentes conflitos territoriais com os grupos litorâneos (descendentes atuais: Kaingang e Xokleng).",
              "<strong>Povos Amazônicos (Aruak, Karib, Tukano, Pano):</strong> Habitantes mais antigos do Norte, dominavam pesca, agricultura adaptada à floresta, construção de aterros próximos aos rios e produção cerâmica altamente elaborada (como a <strong>Cerâmica Marajoara</strong>).",
              "<strong>Atenção no ENEM (Diversidade):</strong> Antes de 1500 não existia um 'índio genérico' — havia milhões de pessoas divididas em centenas de etnias, línguas, alianças e rivalidades próprias."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Durante o período pré-cabralino, a prática da antropofagia entre grupos do tronco Tupi-Guarani, como os Tupinambás, chocou profundamente os cronistas europeus, que a interpretaram como sinal de selvageria. Do ponto de vista antropológico e histórico, esse ritual tinha como principal significado:<br>a) suprir a escassez severa de proteínas animais na faixa litorânea.<br>b) consolidar laços simbólicos de vingança ancestral e absorver a coragem e as virtudes do guerreiro inimigo capturado.<br>c) punir membros da própria aldeia que desrespeitassem a propriedade privada da terra.<br>d) imitar práticas religiosas aprendidas com navegadores fenícios e africanos.<br>e) substituir a agricultura da coivara durante os períodos de seca no litoral.",
          answer: "b) consolidar laços simbólicos de vingança ancestral e absorver a coragem e as virtudes do guerreiro inimigo capturado.",
          steps: "<strong>1. Desconstruir o olhar eurocêntrico:</strong><br>A antropofagia Tupi não era canibalismo por fome ou falta de recursos naturais.<br><br><strong>2. Identificar o sentido ritual:</strong><br>O prisioneiro de guerra era tratado com honra antes do sacrifício, pois o ritual cumpria o papel de vingar parentes mortos e incorporar a bravura do adversário.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo ENEM) Ao longo do litoral brasileiro, especialmente em Santa Catarina e no Rio de Janeiro, existem grandes elevações artificiais compostas por conchas, ossos de animais, instrumentos de pedra polida e sepultamentos humanos, conhecidas como sambaquis. Esses sítios arqueológicos evidenciam que os grupos pré-históricos que os construíram:<br>a) desconheciam qualquer forma de ritual funerário ou expressão artística.<br>b) eram sociedades exclusivamente agrícolas que viviam no interior do Cerrado.<br>c) possuíam organização seminômade voltada à pesca e coleta marinha, com rituais funerários complexos e produção de esculturas em pedra (zoólitos).<br>d) formaram impérios centralizados semelhantes ao Egito Antigo, baseados na escrita hieroglífica.<br>e) surgiram apenas após a chegada dos portugueses no século XVI.",
          answer: "c) possuíam organização seminômade voltada à pesca e coleta marinha, com rituais funerários complexos e produção de esculturas em pedra (zoólitos).",
          steps: "<strong>1. Recordar as características dos Sambaquis:</strong><br>Erguidos entre 8 mil e 2 mil anos atrás no litoral, podiam atingir 40 metros de altura.<br><br><strong>2. Relacionar ao modo de vida:</strong><br>Eram povos pescadores, coletores e caçadores seminômades que já dominavam a pedra polida, esculpiam <em>zoólitos</em> (figuras de animais) e realizavam enterramentos ritualísticos.<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "(Estilo ENEM) A imagem de um 'índio genérico' e homogêneo no Brasil anterior a 1500 é amplamente rejeitada pela historiografia contemporânea. Um elemento que comprova a grande diversidade dos povos originários pré-cabralinos é:<br>a) a existência de uma única língua oficial falada da Amazônia ao Rio Grande do Sul.<br>b) a coexistência de diferentes troncos linguísticos e modos de vida — como os Tupi-Guarani no litoral, os Macro-Jê no Cerrado e as culturas ceramistas sedentárias da Amazônia.<br>c) a ausência de conflitos ou disputas territoriais entre os diferentes grupos indígenas.<br>d) o domínio uniforme da metalurgia do ferro em todas as aldeias do território.<br>e) a submissão de todas as etnias a um único cacique central localizado na Bahia.",
          answer: "b) a coexistência de diferentes troncos linguísticos e modos de vida — como os Tupi-Guarani no litoral, os Macro-Jê no Cerrado e as culturas ceramistas sedentárias da Amazônia.",
          steps: "<strong>1. Identificar a pluralidade cultural:</strong><br>O território brasileiro abrigava centenas de povos distintos, com línguas, técnicas agrícolas, cerâmicas e rituais variados.<br><br><strong>2. Eliminar os estereótipos:</strong><br>Não havia unidade política, língua única nem ausência de guerras — ao contrário, havia rivalidades históricas, como entre Tupi-Guarani e Macro-Jê.<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença entre a teoria autóctone e a teoria alóctone sobre o povoamento da América?",
          highlight: "Autóctone = origem na própria América (sem base científica); Alóctone = migrações externas (aceita)",
          explanation: "A tese alóctone afirma que o ser humano surgiu na África e chegou à América por rotas como o Estreito de Bering e o Oceano Pacífico."
        },
        {
          front: "Qual é a importância do fóssil de Luzia, encontrado em Lagoa Santa (MG)?",
          highlight: "É o crânio humano mais antigo já encontrado na América (~11.500 anos)",
          explanation: "Estudos recentes de DNA antigo (USP) confirmaram o parentesco do povo de Luzia com populações ameríndias de origem asiática."
        },
        {
          front: "Por que as pesquisas de Niède Guidon na Serra da Capivara (PI) geram debate na arqueologia?",
          highlight: "Porque apontam presença humana entre 50 mil e 100 mil anos atrás",
          explanation: "Essa datação (baseada em vestígios de fogueiras e artefatos) desafia a tese tradicional de que o povoamento só ocorreu há cerca de 13 mil anos."
        },
        {
          front: "O que são os sambaquis encontrados no litoral brasileiro?",
          highlight: "Montes de conchas, ossos e artefatos erguidos por povos pescadores pré-históricos",
          explanation: "Chegavam a 40 m de altura e abrigavam rituais funerários complexos e esculturas em pedra polida chamadas zoólitos."
        },
        {
          front: "Qual é o principal destaque arqueológico das culturas Marajoara e Tapajônica (Amazônia)?",
          highlight: "Sofisticada produção de cerâmica ritualística e funerária",
          explanation: "Eram sociedades sedentárias que dominavam a agricultura e construíam aterros próximos aos rios há cerca de 3 mil anos."
        },
        {
          front: "Como funcionava a técnica agrícola da coivara praticada pelos povos Tupi?",
          highlight: "Derrubada e queima controlada da mata para fertilizar o solo com cinzas",
          explanation: "Permitía o plantio intercalado de alimentos (como mandioca e milho); quando o solo perdia fertilidade, o grupo deslocava a roça."
        },
        {
          front: "Qual era o significado da antropofagia ritual entre os povos Tupi-Guarani?",
          highlight: "Ritual simbólico de vingança ancestral e absorção da bravura do guerreiro inimigo",
          explanation: "Não tinha relação com falta de comida, mas com a honra guerreira e a espiritualidade da aldeia."
        },
        {
          front: "Quem eram os 'Tapuias' e em qual região predominava o tronco Macro-Jê?",
          highlight: "Nome dado pelos Tupi aos povos de língua diferente; o tronco Macro-Jê predominava no Cerrado/interior",
          explanation: "Mantiveram frequentes disputas territoriais com os Tupi-Guarani do litoral; exemplos atuais incluem os Kaingang e Xokleng."
        }
      ],
      fillblanks: [
        {
          type: "Povoamento da América (Rotas Migratórias)",
          template: "A teoria científica aceita para o povoamento americano é a ___, destacando-se a travessia terrestre pelo ___ durante a glaciação e as rotas marítimas pelo Pacífico.",
          answers: ["alóctone", "Estreito de Bering"],
          distractors: ["autóctone", "Canal de Suez", "Oceano Índico"],
          explanation: "A tese alóctone explica a chegada humana por migrações externas, principalmente pela ponte terrestre da Beríngia."
        },
        {
          type: "Arqueologia Brasileira (Sítios Famosos)",
          template: "Em Lagoa Santa (MG) foi descoberto o crânio de ___, enquanto no Piauí os estudos de Niède Guidon na ___ sugerem uma ocupação humana muito mais antiga na América.",
          answers: ["Luzia", "Serra da Capivara"],
          distractors: ["Lucy", "Ilha de Marajó", "Cultura Clóvis"],
          explanation: "Luzia (~11.500 anos) é o fóssil humano mais antigo das Américas; a Serra da Capivara reúne cerca de 800 sítios arqueológicos."
        },
        {
          type: "Pré-História do Brasil (Litoral e Amazônia)",
          template: "No litoral, povos pescadores ergueram grandes montes de conchas chamados ___; já na Amazônia, a cultura ___ destacou-se pela sofisticada cerâmica funerária.",
          answers: ["sambaquis", "Marajoara"],
          distractors: ["malocas", "Umbu", "Clóvis"],
          explanation: "Sambaquis eram montes litorâneos com rituais funerários; a cultura Marajoara floresceu na foz do Amazonas com cerâmica elaborada."
        },
        {
          type: "Povos Tupi-Guarani (Agricultura e Ritual)",
          template: "Os povos Tupi do litoral cultivavam alimentos usando a técnica da ___ e praticavam a ___ como ritual simbólico com prisioneiros de guerra.",
          answers: ["coivara", "antropofagia"],
          distractors: ["corveia", "metalurgia", "catequese"],
          explanation: "A coivara usava cinzas da queimada controlada para fertilizar o solo, e a antropofagia era um ritual de honra e vingança."
        },
        {
          type: "Organização Social Tupi",
          template: "Nas aldeias Tupi compostas por ___, havia divisão sexual do trabalho: a caça e a pesca cabiam aos homens, enquanto a ___ ficava sob responsabilidade das mulheres.",
          answers: ["malocas", "agricultura"],
          distractors: ["feitorias", "guerra", "navegação oceânica"],
          explanation: "As malocas eram habitações coletivas, e as mulheres lideravam o cultivo e o preparo de alimentos como a mandioca."
        },
        {
          type: "Diversidade Indígena (Interior vs. Litoral)",
          template: "Enquanto o tronco Tupi-Guarani predominava no litoral, o tronco ___ ocupava sobretudo a região do ___, sendo seus integrantes chamados de Tapuias pelos povos costeiros.",
          answers: ["Macro-Jê", "Cerrado"],
          distractors: ["Aruak", "Pampa", "Litoral Norte"],
          explanation: "Os povos Macro-Jê habitavam principalmente o Cerrado e o interior, mantendo frequentes conflitos territoriais com os Tupi."
        }
      ]
    },
    {
      id: "hbr-expansao-chegada-portuguesa",
      title: "Expansão Marítima & Chegada Portuguesa",
      mindmap: {
        rootTitle: "Expansão Marítima & Brasil Pré-Colonial",
        rootSub: "Do pioneirismo português e tratados ibéricos à chegada de Cabral, olhar eurocêntrico e exploração do pau-brasil (1500–1530)",
        nodes: [
          {
            title: "Contexto Europeu & Pioneirismo Português",
            tone: "tone-indigo",
            items: [
              "<strong>Cenário Europeu (Transição Idade Média → Moderna):</strong> Crise do século XIV (guerras e epidemias), Renascimento (sécs. XV–XVI), formação das monarquias nacionais e <strong>Queda de Constantinopla (1453)</strong>, que encareceu o comércio de especiarias e impulsionou novas rotas marítimas.",
              "<strong>Aliança Estratégica:</strong> União de interesses entre <strong>Reis</strong> (poder e tributos), <strong>Burguesia</strong> (lucro mercantil) e <strong>Igreja Católica</strong> (expansão da fé cristã).",
              "<strong>Por que Portugal saiu na frente?</strong> Independência precoce (1139, após a Guerra de Reconquista), centralização política consolidada na <strong>Revolução de Avis (1385, D. João I)</strong> com apoio burguês, posição geográfica atlântica, escassez de terras férteis e avanços náuticos ligados à chamada <strong>Escola de Sagres</strong> (destaque para as <em>caravelas</em>, capazes de navegar contra o vento)."
            ]
          },
          {
            title: "Navegação na Costa Africana (Linha do Tempo)",
            tone: "tone-lilac",
            fullWidth: true,
            table: [
              ["Ano", "Marco Histórico", "Importância Estratégica"],
              ["<strong>1415</strong>", "Tomada de Ceuta", "Início da expansão ultramarina; controle da entrada do Mar Mediterrâneo."],
              ["<strong>1434</strong>", "Cabo Bojador", "Superação do limite geográfico e dos mitos medievais ('mar tenebroso')."],
              ["<strong>1488</strong>", "Cabo das Tormentas (Bartolomeu Dias)", "Passagem do Atlântico para o Índico — rebatizado de <strong>Cabo da Boa Esperança</strong>."],
              ["<strong>1492</strong>", "Viagem de Cristóvão Colombo", "Navegador genovês a serviço da Espanha busca as Índias pelo Ocidente e chega à América Central."],
              ["<strong>1498</strong>", "Chegada a Calicute (Vasco da Gama)", "Estabelecimento da rota marítima direta para as Índias (especiarias)."],
              ["<strong>1500</strong>", "Expedição de Pedro Álvares Cabral", "Chegada oficial dos portugueses ao território brasileiro (com instalação de feitorias na costa africana ao longo da rota)."]
            ]
          },
          {
            title: "Tratados Ibéricos (Divisão do Mundo)",
            tone: "tone-amber",
            items: [
              "<strong>Tratado de Alcaçovas-Toledo (1479):</strong> Disputa pelas ilhas atlânticas — <em>Portugal</em> ficou com Madeira, Açores e Cabo Verde; <em>Espanha</em> ficou com as Ilhas Canárias.",
              "<strong>Bula Inter Coetera (1493):</strong> Decreto papal que dividiu o mundo a 100 léguas a oeste de Cabo Verde (leste para Portugal, oeste para Espanha). <strong>Portugal recusou</strong> o acordo.",
              "<strong>Tratado de Tordesilhas (1494):</strong> Ampliou a linha para <strong>370 léguas a oeste de Cabo Verde</strong>, garantindo a Portugal o direito sobre as terras que viriam a formar o litoral brasileiro."
            ]
          },
          {
            title: "Viagem de Cabral & Carta de Caminha (1500)",
            tone: "tone-emerald",
            items: [
              "<strong>Duplo Objetivo:</strong> Oficializar a posse das terras portuguesas previstas em Tordesilhas (há fortes indícios de <strong>intencionalidade</strong>) e seguir para as Índias.",
              "<strong>Do 'Achamento' ao Nome Brasil:</strong> O termo <em>achamento</em> usado por Caminha sugere que já se conhecia a existência de terras a oeste. Inicialmente chamada de <em>Terra de Vera Cruz</em>, a região passou a se chamar <strong>Brasil</strong> ('brasa') devido à intensa exploração do pau-brasil.",
              "<strong>Olhar Eurocêntrico na Carta de Caminha:</strong> Descreve a terra como um paraíso e os indígenas como 'infantis', inocentes e sem fé, lei ou rei — justificando a <strong>catequização</strong> e a dominação cultural europeia."
            ]
          },
          {
            title: "Período Pré-Colonial (1500–1530)",
            tone: "tone-pink",
            items: [
              "<strong>Posição Secundária:</strong> Portugal não colonizou de imediato porque concentrava recursos nas especiarias das Índias e não encontrou ouro ou prata facilmente no Brasil.",
              "<strong>Pau-Brasil (Ibirapitanga):</strong> Extrativismo sob monopólio da Coroa (<strong>estanco</strong>; 1ª concessão a Fernão de Noronha; flexibilizado em 1513 com taxa de 20%). Uso de <strong>feitorias</strong> no litoral e trabalho indígena via <strong>escambo</strong>.",
              "<strong>Contrabando & Guarda-Costas:</strong> Potências excluídas de Tordesilhas (sobretudo a França, de Francisco I: <em>'Desconheço o testamento de Adão...'</em>) contrabandeavam madeira. Portugal enviou <strong>expedições guarda-costas</strong> (apreensões em 1526 e 1532), mas o tamanho do litoral tornou inevitável a colonização efetiva."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(ENEM) 'Todo homem de bom juízo, depois que tiver realizado sua viagem, reconhecerá que é um milagre manifesto ter podido escapar de todos os perigos que se apresentam em sua peregrinação; tanto mais que há tantos outros acidentes que diariamente podem aí ocorrer que seria coisa pavorosa àqueles que aí navegam querer pô-los todos diante dos olhos quando querem empreender suas viagens.' (Relato de 1600)<br>Esse relato, associado ao imaginário das viagens marítimas da época moderna, expressa um sentimento de:<br>a) gosto pela aventura. | b) fascínio pelo fantástico. | c) temor do desconhecido. | d) interesse pela natureza. | e) purgação dos pecados.",
          answer: "c) temor do desconhecido.",
          steps: "<strong>1. Observar o vocabulário do texto:</strong><br>Expressões como <em>'milagre manifesto ter podido escapar de todos os perigos'</em> e <em>'coisa pavorosa'</em> evidenciam o medo diante dos riscos reais e imaginários do oceano.<br><br><strong>2. Conectar ao contexto histórico:</strong><br>No início da Era Moderna, cruzar o Atlântico ('Mar Tenebroso') envolvia doenças (como o escorbuto), tempestades e mitos sobre monstros marinhos, gerando forte <strong>temor do desconhecido</strong>.<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "(Unicamp) Na carta ao rei D. Manuel, Pero Vaz de Caminha narrou que um indígena fitou o colar de ouro do Capitão e acenou para a terra, e os portugueses interpretaram que havia ouro ali: 'Isto nós tomávamos nesse sentido, por assim o desejarmos! Mas se ele queria dizer que levaria as contas e o colar, isto nós não queríamos entender, porque não havíamos de dar-lhe!'<br>Esse trecho permite concluir que o contato entre as culturas indígena e europeia foi:<br>a) favorecido pelo interesse mútuo em integrar os indígenas às feitorias.<br>b) guiado pelo interesse dos descobridores em explorar a nova terra, principalmente por meio da extração de riquezas, interesse que se colocava acima da compreensão da cultura indígena.<br>c) facilitado pela docilidade dos indígenas, que se associaram voluntariamente à escravização.<br>d) marcado pela necessidade de obter matéria-prima para indústrias europeias do século XVI.",
          answer: "b) guiado pelo interesse dos descobridores em explorar a nova terra, principalmente por meio da extração de riquezas, interesse que se colocava acima da compreensão da cultura indígena.",
          steps: "<strong>1. Analisar a fala de Caminha:</strong><br>O escrivão admite explicitamente que os portugueses só interpretavam os gestos indígenas da forma que lhes convinha (<em>'por assim o desejarmos!'</em>), focados na busca por ouro.<br><br><strong>2. Relacionar ao mercantilismo:</strong><br>A motivação econômica (metalismo e extração de riquezas) sobrepunha-se à compreensão genuína da cultura nativa.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(ENEM) Cronistas do século XVI e XVII (como João de Barros e Frei Vicente do Salvador) criticavam os colonizadores dizendo que eram 'mais devotos do pau-brasil que da cruz' e que 'tudo pretendem levar a Portugal', ensinando até os papagaios a dizer 'papagaio real para Portugal'. As críticas desses cronistas estavam relacionadas à:<br>a) utilização do trabalho escravo. | b) implantação de polos urbanos. | c) devastação de áreas naturais. | d) ocupação de terras indígenas. | e) expropriação de riquezas locais.",
          answer: "e) expropriação de riquezas locais.",
          steps: "<strong>1. Identificar o alvo comum dos dois textos:</strong><br>Tanto o apego excessivo ao lucro do pau-brasil quanto o desejo de levar tudo para a metrópole (<em>'tudo querem para lá'</em>) apontam para a drenagem de recursos da colônia.<br><br><strong>2. Conectar ao conceito colonial:</strong><br>Trata-se da <strong>expropriação de riquezas locais</strong> típica do sistema colonial mercantilista.<br><br><strong>Gabarito: E</strong>"
        }
      ],
      flashcards: [
        {
          front: "(Unesp) Quais dois grandes fatores explicam o pioneirismo português nas navegações oceânicas dos séculos XV e XVI?",
          highlight: "Centralização monárquica precoce e avanços cartográficos/náuticos",
          explanation: "A Revolução de Avis (1385) estabilizou o Estado português em aliança com a burguesia, financiando caravelas, bússola, astrolábio e mapas."
        },
        {
          front: "Por que Portugal recusou a Bula Inter Coetera (1493) e exigiu o Tratado de Tordesilhas (1494)?",
          highlight: "Porque a Bula dava pouca margem a oeste de Cabo Verde (100 léguas)",
          explanation: "Com Tordesilhas, a linha foi empurrada para 370 léguas a oeste de Cabo Verde, garantindo a Portugal parte do território americano (Brasil)."
        },
        {
          front: "(Unesp) O que significa a observação de Gabriel Soares de Souza (1587) de que faltavam aos tupinambás as letras F, L e R?",
          highlight: "Visão eurocêntrica de que os indígenas não tinham 'Fé, Lei nem Rei'",
          explanation: "Expõe a dificuldade dos colonizadores europeus em reconhecer a organização política, espiritual e cultural própria das sociedades nativas."
        },
        {
          front: "(ENEM) Por que se afirma que a cartografia moderna participou do processo de 'invenção da América'?",
          highlight: "Porque serviu como afirmação das formas de dominação europeia",
          explanation: "Os mapas europeus ignoravam os saberes territoriais dos povos ameríndios, impondo nomes, fronteiras e autoridade colonial."
        },
        {
          front: "(Fuvest) Qual doença causada por falta de vitamina C foi descrita por Camões em 'Os Lusíadas' (gengivas inchadas e apodrecidas)?",
          highlight: "Escorbuto",
          explanation: "Era muito comum nas longas viagens ultramarinas dos séculos XV e XVI devido à ausência de frutas e vegetais frescos a bordo."
        },
        {
          front: "(Unesp / Uece) Por que Portugal não colonizou o Brasil regularmente nas primeiras três décadas (1500–1530)?",
          highlight: "Prioridade às rotas das Índias e ausência imediata de ouro/prata",
          explanation: "O comércio de especiarias orientais era muito mais lucrativo; no Brasil, manteve-se apenas o extrativismo do pau-brasil com feitorias."
        },
        {
          front: "O que era o 'estanco' e qual foi a mudança feita por D. Manuel em 1513?",
          highlight: "Monopólio da Coroa sobre o pau-brasil; em 1513 foi flexibilizado mediante taxa de 20%",
          explanation: "A primeira concessão foi dada a Fernão de Noronha; depois outros comerciantes puderam explorar a madeira pagando 20% dos lucros ao rei."
        },
        {
          front: "Qual era o objetivo das Expedições Guarda-Costas enviadas por Portugal no Período Pré-Colonial?",
          highlight: "Patrulhar o litoral, manter feitorias e combater o contrabando francês",
          explanation: "A França não reconhecia o Tratado de Tordesilhas e realizava intenso contrabando de pau-brasil na costa brasileira."
        }
      ],
      fillblanks: [
        {
          type: "Pioneirismo Português (Política e Técnica)",
          template: "O pioneirismo português nas navegações foi impulsionado pela centralização política consolidada na ___ (1385) e pelo desenvolvimento técnico das ___, embarcações capazes de navegar contra o vento.",
          answers: ["Revolução de Avis", "caravelas"],
          distractors: ["Guerra dos Cem Anos", "galés romanas", "Bula Inter Coetera"],
          explanation: "A Revolução de Avis coroou D. João I com apoio burguês, e as caravelas revolucionaram a navegação em alto-mar."
        },
        {
          type: "Périplo Africano (Marcos Geográficos)",
          template: "Em 1488, Bartolomeu Dias dobrou o extremo sul da África (Cabo das Tormentas / Boa Esperança), abrindo caminho para que, em 1498, ___ alcançasse ___ nas Índias.",
          answers: ["Vasco da Gama", "Calicute"],
          distractors: ["Cristóvão Colombo", "Ceuta", "Ilhas Canárias"],
          explanation: "Vasco da Gama completou a rota marítima até Calicute (Índias) em 1498, inaugurando o lucrativo comércio direto de especiarias."
        },
        {
          type: "Tratados Ibéricos (Partilha do Atlântico)",
          template: "Após recusar a Bula Inter Coetera (1493), Portugal negociou com a Espanha o ___ (1494), que deslocou a linha divisória para 370 léguas a oeste de ___.",
          answers: ["Tratado de Tordesilhas", "Cabo Verde"],
          distractors: ["Tratado de Alcaçovas", "Ilhas Canárias", "Calicute"],
          explanation: "O deslocamento do meridiano em Tordesilhas garantiu a Portugal o domínio sobre a porção leste da América do Sul."
        },
        {
          type: "Visão Europeia (Carta de Caminha)",
          template: "Na Carta ao rei D. Manuel, Pero Vaz de Caminha utiliza o termo ___ (sugerindo conhecimento prévio da terra) e descreve os indígenas como 'infantis', reforçando o projeto europeu de ___.",
          answers: ["achamento", "catequização"],
          distractors: ["descobrimento", "industrialização", "independência"],
          explanation: "A visão eurocêntrica retratava os indígenas como inocentes sem religião, justificando a conversão ao cristianismo."
        },
        {
          type: "Período Pré-Colonial (Economia)",
          template: "Entre 1500 e 1530, a extração do pau-brasil era monopólio da Coroa (___) e utilizava mão de obra indígena obtida por meio do ___.",
          answers: ["estanco", "escambo"],
          distractors: ["corveia", "escravismo africano", "feudalismo"],
          explanation: "O estanco garantia o controle régio sobre a madeira, e o escambo trocava o trabalho indígena por objetos europeus."
        },
        {
          type: "Grandes Navegações (Cotidiano e Desafios)",
          template: "Nas longas viagens oceânicas dos séculos XV e XVI, além do temor do desconhecido, os marinheiros sofriam com o ___, doença causada pela carência de ___.",
          answers: ["escorbuto", "vitamina C"],
          distractors: ["malária", "ferro", "peste bubônica"],
          explanation: "Descrito por Camões em 'Os Lusíadas', o escorbuto provocava inchaço e sangramento nas gengivas pela falta de alimentos frescos."
        }
      ]
    }
  ]
});
