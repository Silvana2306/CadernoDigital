/* ============================================================================
   MATÉRIA: História Geral
   Para adicionar novos tópicos, basta inserir blocos { ... } em topics: [ ]
   ============================================================================ */
STUDY_DATA.push({
  id: "historia-geral",
  name: "História Geral",
  icon: "🏛️",
  accent: "#6F52A3",
  accentBg: "#E8DFF5",
  topics: [{
      id: "hist-antiguidade-oriental",
      title: "Pré-História e Antiguidade Oriental",
      mindmap: {
        rootTitle: "Pré-História & Antiguidade Oriental",
        rootSub: "Da transição para a agricultura às primeiras civilizações hidráulicas, mercantis e imperiais do Crescente Fértil",
        nodes: [
          {
            title: "Pré-História & Revolução Neolítica",
            tone: "tone-lilac",
            fullWidth: true,
            items: [
              "<strong>Crítica ao termo 'Pré-História':</strong> A divisão tradicional (século XIX) usa a invenção da escrita (~4000 a.C.) como marco. Hoje, historiadores rejeitam a ideia de que povos sem escrita (ágrafos) não possuem história — eles produzem cultura, memória e vestígios arqueológicos.",
              "<strong>Evolução Humana:</strong> Humanos e grandes símios compartilham um <em>ancestral comum</em>. Linhagem marcante: <em>Australopithecus</em> (bipedismo; fóssil Lucy) → <em>Homo habilis</em> (primeiros utensílios de pedra) → <em>Homo erectus</em> (controle do fogo e migração) → <em>Neandertal</em> (adaptação ao frio) → <em>Homo sapiens</em> (origem africana e expansão global)."
            ],
            table: [
              ["Período", "Modo de Vida e Economia", "Tecnologia e Organização Social"],
              ["<strong>Paleolítico</strong> (Pedra Lascada)", "Nômade; economia predatória (caça, pesca e coleta); sem propriedade privada.", "Instrumentos rudimentares, controle do fogo, arte rupestre e rituais funerários."],
              ["<strong>Neolítico</strong> (Pedra Polida)", "Sedentarização; <strong>Revolução Agrícola</strong> (cultivo e pecuária); geração de excedentes e trocas (escambo).", "Cerâmica, tecelagem, roda e formação das primeiras aldeias fixas."],
              ["<strong>Idade dos Metais</strong>", "<strong>Revolução Urbana</strong>; comércio estruturado, propriedade privada e divisão especializada do trabalho.", "Metalurgia (cobre, bronze e ferro), surgimento do Estado e invenção da escrita."]
            ]
          },
          {
            title: "Crescente Fértil & Modo de Produção Asiático",
            tone: "tone-amber",
            items: [
              "<strong>Civilizações Hidráulicas:</strong> Povos que floresceram em regiões áridas do Oriente Próximo e Norte da África graças ao aproveitamento coletivo de grandes rios (Tigre, Eufrates e Nilo) por meio de canais, diques e barragens.",
              "<strong>Modo de Produção Asiático (Servidão Coletiva):</strong> O Estado detinha a posse quase total das terras. Em troca do uso do solo, camponeses prestavam trabalho compulsório em obras públicas (corveia), serviam no exército e pagavam tributos em colheita.",
              "<strong>Teocracia (Despotismo Oriental):</strong> Poder centralizado e absoluto legitimado pela religião — o governante era visto como representante dos deuses (Mesopotâmia) ou como uma própria divindade viva (Egito)."
            ]
          },
          {
            title: "Mesopotâmia: Terra Entre Rios",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Características Gerais:</strong> Localizada entre os rios <strong>Tigre e Eufrates</strong> (atual Iraque). Religião politeísta e antropomórfica (deuses com forma e emoções humanas). Os <strong>Zigurates</strong> funcionavam como templos, observatórios e centros administrativos das Cidades-Estado.",
              "<strong>Legado Científico e Cultural:</strong> Escrita <strong>cuneiforme</strong> (em placas de argila), sistema matemático de base 60 (minutos, segundos e circunferência de 360°), calendário de 12 meses, astronomia/astrologia e a <em>Epopeia de Gilgamesh</em>."
            ],
            table: [
              ["Povo", "Organização / Governante", "Destaque Histórico no ENEM"],
              ["<strong>Sumérios</strong>", "Cidades-Estado autônomas (Ur, Uruk, Lagash)", "Criaram a escrita cuneiforme, a roda e os primeiros centros urbanos."],
              ["<strong>Acádios</strong>", "Sargão I", "Promoveram a primeira unificação imperial da Mesopotâmia."],
              ["<strong>Amoritas</strong> (1º Imp. Babilônico)", "Hamurábi", "<strong>Código de Hamurábi</strong>: leis escritas baseadas na Lei de Talião (penas proporcionais ao crime, mas diferenciadas por classe social)."],
              ["<strong>Assírios</strong>", "Assurbanipal (capital Nínive)", "Império fortemente militarizado (domínio pelo terror) e criação da Biblioteca de Nínive."],
              ["<strong>Caldeus</strong> (2º Imp. Babilônico)", "Nabucodonosor II", "Jardins Suspensos da Babilônia e <strong>Cativeiro da Babilônia</strong> (escravização dos judeus até a conquista persa por Ciro II)."]
            ]
          },
          {
            title: "Egito Antigo: A Dádiva do Nilo",
            tone: "tone-emerald",
            items: [
              "<strong>Formação Política:</strong> Comunidades agrícolas independentes (<em>nomos</em>, lideradas por nomarcas) uniram-se em Alto Egito (Sul) e Baixo Egito (Norte), unificados por <strong>Menés</strong> (~3100 a.C.), o primeiro faraó.",
              "<strong>Fases Dinásticas:</strong><br>• <em>Antigo Império:</em> Centralização forte e construção das pirâmides de Gizé.<br>• <em>Médio Império:</em> Capital em Tebas, expansão comercial e invasão dos <strong>hicsos</strong> (chegada dos hebreus).<br>• <em>Novo Império:</em> Expulsão dos hicsos, auge militar, reforma monoteísta de <strong>Akhenaton</strong> (deus Aton) revertida por Tutankhamon, Êxodo hebreu e conquista posterior pelos persas (525 a.C.).",
              "<strong>Sociedade Estamental:</strong> Faraó → Sacerdotes, nobres, vizir e escribas → Artesãos, comerciantes e soldados → <strong>Felás</strong> (camponeses submetidos à corveia) → Escravos.",
              "<strong>Cultura e Religião:</strong> Politeísmo antropozoomórfico (corpo humano e cabeça animal), crença na vida após a morte (<strong>mumificação</strong>, <em>Livro dos Mortos</em> e Tribunal de Osíris), pintura pela <strong>Lei da Frontalidade</strong> e três escritas: <em>hieroglífica</em> (sagrada), <em>hierática</em> (sacerdotal) e <em>demótica</em> (popular) — decifradas por Champollion via <strong>Pedra de Roseta</strong>."
            ]
          },
          {
            title: "Fenícios & Hebreus",
            tone: "tone-pink",
            items: [
              "<strong>Fenícios (Atual Líbano):</strong> Solo montanhoso e rico em cedro impossibilitou grande agricultura, impulsionando o <strong>comércio marítimo</strong> pelo Mediterrâneo e a fundação de colônias como <strong>Cartago</strong>.",
              "<strong>Política e Legado Fenício:</strong> Cidades-Estado independentes (Tiro, Sidon, Biblos) regidas por uma elite mercantil (<strong>Talassocracia</strong> — 'governo dos mares'). Para agilizar negócios, criaram o <strong>alfabeto fonético</strong> de 22 consoantes (base do alfabeto grego e latino).",
              "<strong>Hebreus (Palestina / Rio Jordão):</strong> Povo pastoril e comercial que legou o <strong>monoteísmo ético</strong> (crença em um Deus único ligada a princípios morais, registrados na <em>Torá</em>), raiz do Judaísmo e do Cristianismo.",
              "<strong>Trajetória Hebraica:</strong> <em>Patriarcas</em> (Abraão rumo a Canaã e ida ao Egito) → <em>Êxodo</em> (fuga liderada por Moisés; Dez Mandamentos) → <em>Juízes</em> → <em>Reis</em> (Davi e Salomão) → <em>Cisma</em> (divisão em Israel e Judá) → <em>Cativeiro da Babilônia</em> → <em>Diáspora</em> (136 d.C., expulsão definitiva pelos romanos)."
            ]
          },
          {
            title: "Império Persa (Aquemênida)",
            tone: "tone-amber",
            items: [
              "<strong>Expansão e Governantes:</strong> Origem no Planalto do Irã (medos e persas). <strong>Ciro II</strong> unificou os reinos, adotou tolerância cultural/religiosa e libertou os judeus da Babilônia (539 a.C.). <strong>Cambises</strong> anexou o Egito.",
              "<strong>Administração de Dario I (Apogeu):</strong> Dividiu o vasto território em províncias (<strong>satrapias</strong>) chefiadas por sátrapas e vigiadas por inspetores reais (<em>'olhos e ouvidos do rei'</em>). Padronizou a moeda (<strong>dárico</strong>), criou correios e construiu grandes estradas.",
              "<strong>Declínio:</strong> Derrotas contra os gregos nas <strong>Guerras Médicas</strong> (Maratona, Salamina e Plateias) enfraqueceram o império, que acabou conquistado por <strong>Alexandre, o Grande</strong> (331 a.C.).",
              "<strong>Religião (Zoroastrismo):</strong> Doutrina dualista fundada por Zaratustra (livro <em>Zend-Avesta</em>), baseada na luta cósmica entre o bem (<em>Ahura-Mazda</em>) e o mal (<em>Arimã</em>)."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) A passagem do Paleolítico para o Neolítico, conhecida como Revolução Agrícola, provocou uma das mais profundas transformações na trajetória humana. A principal mudança socioeconômica associada diretamente a esse processo foi:<br>a) a adoção do nomadismo constante para acompanhar as manadas de animais selvagens.<br>b) a substituição das ferramentas de metal por instrumentos rudimentares de pedra lascada.<br>c) a sedentarização dos grupos humanos, viabilizada pelo cultivo de alimentos e pela criação de animais, gerando excedentes.<br>d) o desaparecimento imediato das desigualdades sociais com a consolidação da propriedade coletiva nas cidades.<br>e) a invenção da imprensa para registrar os acordos comerciais entre as primeiras aldeias.",
          answer: "c) a sedentarização dos grupos humanos, viabilizada pelo cultivo de alimentos e pela criação de animais, gerando excedentes.",
          steps: "<strong>1. Identificar o marco central do Neolítico:</strong><br>A Revolução Neolítica (ou Agrícola) representa a passagem de uma economia coletora/nômade para uma economia produtora.<br><br><strong>2. Analisar as consequências diretas:</strong><br>Com o domínio da agricultura e da domesticação de animais, os grupos não precisavam mais se deslocar constantemente em busca de comida, fixando-se em territórios (<strong>sedentarização</strong>) e produzindo sobras (<strong>excedentes</strong>).<br><br><strong>3. Eliminar os erros:</strong><br>Nomadismo e pedra lascada são do Paleolítico (a, b); a urbanização aumentou a desigualdade e trouxe a propriedade privada (d); a imprensa surgiu apenas no século XV (e).<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "(Estilo ENEM) Tanto na Mesopotâmia quanto no Egito Antigo, o controle das águas dos grandes rios exigiu obras coletivas monumentais, como canais de irrigação e diques. Essa necessidade contribuiu diretamente para a formação de Estados caracterizados pelo:<br>a) regime democrático direto, no qual camponeses votavam as leis em assembleias públicas.<br>b) poder político descentralizado em feudos autônomos sem interferência de um monarca.<br>c) sistema teocrático e centralizado, sustentado pela servidão coletiva e pelo controle estatal das terras.<br>d) livre mercado marítimo baseado exclusivamente em colônias comerciais no Mediterrâneo.<br>e) abandono da religião na esfera pública, separando totalmente o governante dos cultos oficiais.",
          answer: "c) sistema teocrático e centralizado, sustentado pela servidão coletiva e pelo controle estatal das terras.",
          steps: "<strong>1. Relacionar geografia e política (Civilizações Hidráulicas):</strong><br>Coordenar milhares de trabalhadores para conter cheias e irrigar plantações demandava forte organização central.<br><br><strong>2. Conectar ao Modo de Produção Asiático:</strong><br>O Estado (chefiado por um governante com legitimidade divina — <strong>teocracia</strong>) concentrava a propriedade da terra e mobilizava a população em trabalhos obrigatórios (<strong>servidão coletiva / corveia</strong>).<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "(Estilo ENEM) Diferentemente dos assírios, que mantinham seu domínio por meio da violência exemplar e da destruição de cidades, o Império Persa — especialmente sob Ciro II e Dario I — conseguiu governar um território gigantesco por mais de dois séculos graças a uma estratégia administrativa baseada em:<br>a) imposição rigorosa de uma única religião oficial e destruição de templos locais.<br>b) divisão em províncias (satrapias), rede de estradas, moeda unificada e tolerância aos costumes dos povos dominados.<br>c) isolamento comercial total para evitar contato com gregos, egípcios e fenícios.<br>d) fragmentação do império em cidades-estado independentes sem cobrança de impostos.<br>e) abolição do exército permanente e entrega da defesa às populações conquistadas.",
          answer: "b) divisão em províncias (satrapias), rede de estradas, moeda unificada e tolerância aos costumes dos povos dominados.",
          steps: "<strong>1. Recordar o modelo imperial persa:</strong><br>Para controlar povos muito diversos sem gerar rebeliões constantes, os persas respeitavam línguas, deuses e costumes locais, desde que houvesse pagamento de tributos e fidelidade ao imperador.<br><br><strong>2. Lembrar as reformas de Dario I:</strong><br>A criação das <strong>satrapias</strong> (vigiadas pelos 'olhos e ouvidos do rei'), do <strong>dárico</strong> (moeda única) e das estradas/correios garantiu integração econômica e controle administrativo.<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Por que a historiografia atual critica o uso do termo 'Pré-História'?",
          highlight: "Porque sugere que povos sem escrita (ágrafos) não têm história",
          explanation: "Toda sociedade humana produz cultura, memória e vestígios materiais (arqueológicos), independentemente de possuir escrita."
        },
        {
          front: "Qual é a diferença essencial entre a economia do Paleolítico e a do Neolítico?",
          highlight: "Paleolítico = coletora/nômade; Neolítico = produtora/sedentária",
          explanation: "No Neolítico ocorreu a Revolução Agrícola (cultivo e pecuária), permitindo a fixação em aldeias e a produção de excedentes."
        },
        {
          front: "O que caracteriza o Modo de Produção Asiático no Egito e na Mesopotâmia?",
          highlight: "Terras estatais + servidão coletiva (corveia)",
          explanation: "O Estado controlava as terras e exigia dos camponeses tributos e trabalho obrigatório em obras hidráulicas e monumentos."
        },
        {
          front: "Qual é o princípio básico do Código de Hamurábi e qual pegadinha costuma cair em provas?",
          highlight: "Lei de Talião ('olho por olho, dente por dente')",
          explanation: "Atenção: a lei NÃO era igual para todos — as punições variavam conforme a posição social da vítima e do acusado."
        },
        {
          front: "O que significa dizer que a religião egípcia era antropozoomórfica?",
          highlight: "Deuses com mistura de forma humana e animal",
          explanation: "Exemplo: Anúbis (corpo humano e cabeça de chacal) e Hórus (cabeça de falcão). Já na Mesopotâmia predominava o antropomorfismo."
        },
        {
          front: "Qual foi o principal legado cultural dos fenícios e por que ele surgiu?",
          highlight: "O alfabeto fonético (22 consoantes)",
          explanation: "Surgiu para facilitar e agilizar o registro das intensas transações comerciais marítimas no Mediterrâneo."
        },
        {
          front: "Qual foi a grande contribuição religiosa dos hebreus para o mundo ocidental?",
          highlight: "O monoteísmo ético",
          explanation: "A crença em um único Deus associada a normas morais de conduta (Torá / Dez Mandamentos), base do Judaísmo e do Cristianismo."
        },
        {
          front: "Como Dario I conseguia fiscalizar os governadores das províncias (satrapias) no Império Persa?",
          highlight: "Por meio dos 'olhos e ouvidos do rei'",
          explanation: "Eram inspetores de confiança do imperador que circulavam pelas estradas reais vigiando a lealdade e a administração dos sátrapas."
        }
      ],
      fillblanks: [
        {
          type: "Pré-História (Transição Neolítica)",
          template: "A passagem do nomadismo para a sedentarização no período Neolítico foi impulsionada pelo domínio da ___ e da domesticação de animais, fenômeno chamado de ___.",
          answers: ["agricultura", "Revolução Neolítica"],
          distractors: ["metalurgia", "escrita cuneiforme", "Revolução Industrial"],
          explanation: "O cultivo de plantas e a pecuária caracterizam a Revolução Neolítica (ou Agrícola), permitindo a fixação humana."
        },
        {
          type: "Mesopotâmia (Legado Cultural)",
          template: "Os sumérios desenvolveram a escrita ___, gravada em placas de argila, enquanto o imperador amorita Hamurábi reuniu leis escritas baseadas no princípio de ___.",
          answers: ["cuneiforme", "Talião"],
          distractors: ["hieroglífica", "alfabética", "Frontalidade"],
          explanation: "A escrita cuneiforme (em forma de cunha) é suméria; o Código de Hamurábi adotou a Lei de Talião ('olho por olho, dente por dente')."
        },
        {
          type: "Egito Antigo (Política e Trabalho)",
          template: "No Egito Antigo, o poder era concentrado no faraó sob uma monarquia ___, e os camponeses (felás) prestavam trabalho gratuito em obras públicas por meio da ___.",
          answers: ["teocrática", "corveia"],
          distractors: ["democrática", "talassocracia", "satrapia"],
          explanation: "O faraó era considerado um deus vivo (teocracia) e mobilizava a mão de obra camponesa via corveia (servidão coletiva)."
        },
        {
          type: "Fenícios (Economia e Política)",
          template: "Com um território montanhoso que limitava a agricultura, os fenícios organizaram-se em cidades-estado voltadas ao comércio marítimo, formando uma ___, e criaram o ___ para agilizar seus negócios.",
          answers: ["talassocracia", "alfabeto fonético"],
          distractors: ["teocracia", "código de leis", "sistema de satrapias"],
          explanation: "Talassocracia significa 'governo dos mares', e o alfabeto fonético facilitou a contabilidade das rotas comerciais."
        },
        {
          type: "Hebreus (História e Religião)",
          template: "Liderados por Moisés, os hebreus deixaram o Egito no episódio conhecido como ___; séculos depois, em 136 d.C., a expulsão definitiva promovida pelos romanos iniciou a ___.",
          answers: ["Êxodo", "Diáspora"],
          distractors: ["Cisma", "Cativeiro da Babilônia", "Revolução Urbana"],
          explanation: "O Êxodo marca a saída do Egito rumo a Canaã; a Diáspora refere-se à dispersão dos judeus pelo mundo após a repressão romana."
        },
        {
          type: "Império Persa (Administração e Religião)",
          template: "Para administrar seu vasto império, Dario I criou províncias chamadas ___ e uma moeda única denominada dárico; na religião, destacou-se o ___, marcado pelo dualismo entre o bem e o mal.",
          answers: ["satrapias", "zoroastrismo"],
          distractors: ["nomos", "politeísmo egípcio", "monoteísmo ético"],
          explanation: "As satrapias eram governadas por sátrapas, e o zoroastrismo (de Zaratustra) opunha Ahura-Mazda (bem) a Arimã (mal)."
        }
      ]
    }]
});
