/* ============================================================================
   MATÉRIA: Geografia
   Para adicionar novos tópicos, basta inserir blocos { ... } em topics: [ ]
   ============================================================================ */
STUDY_DATA.push({
  id: "geografia",
  name: "Geografia",
  icon: "🌍",
  accent: "#7E5AA6",
  accentBg: "#ECE3F5",
  topics: [
    {
      id: "geo-fusos",
      title: "Fusos Horários e Linha de Data",
      mindmap: {
        rootTitle: "FUSOS HORÁRIOS & LINHA INTERNACIONAL DE DATA",
        rootSub: "Baseado no movimento de Rotação da Terra (360° ÷ 24h = 15° por hora)",
        nodes: [
          {
            title: "Referência: GMT / UTC (0°)",
            tone: "tone-lilac",
            items: [
              "<strong>Meridiano de Greenwich (0°):</strong> Marco inicial em Londres.",
              "<strong>Para Leste (+):</strong> Horas <strong>aumentam</strong> (Sol nasce primeiro).",
              "<strong>Para Oeste (-):</strong> Horas <strong>diminuem</strong> (horas atrasadas)."
            ]
          },
          {
            title: "Linha Internacional de Data (180°)",
            tone: "tone-pink",
            items: [
              "Antimeridiano de Greenwich (no Oceano Pacífico).",
              "Cruzar de <strong>Oeste → Leste</strong> (Japão → EUA): <strong>Ganha 1 dia</strong> (volta no calendário).",
              "Cruzar de <strong>Leste → Oeste</strong> (EUA → Japão): <strong>Perde 1 dia</strong> (avança no calendário)."
            ]
          },
          {
            title: "Os 4 Fusos do Brasil (Todos a Oeste)",
            tone: "tone-amber",
            table: [
              ["Fuso", "Meridiano", "Abrangência"],
              ["UTC -2", "30° O", "Ilhas oceânicas (Noronha)"],
              ["UTC -3", "45° O", "Brasília (Sul, SE, NE, GO, DF, TO, PA, AP)"],
              ["UTC -4", "60° O", "MT, MS, RO, RR e maior parte do AM"],
              ["UTC -5", "75° O", "Acre e extremo oeste do AM"]
            ]
          },
          {
            title: "Passo a Passo de Resolução",
            tone: "tone-emerald",
            items: [
              "<strong>1. Graus:</strong> Hemisférios iguais = subtrai | Diferentes = soma.",
              "<strong>2. Horas:</strong> Divide o resultado por <strong>15°</strong>.",
              "<strong>3. Sentido:</strong> Destino a Leste = soma horas | Oeste = subtrai.",
              "<strong>4. Viagem:</strong> Sempre <strong>some o tempo de voo</strong> ao final!"
            ]
          },
          {
            title: "Esquema Visual: Meridianos, Greenwich e Fusos do Brasil",
            tone: "tone-indigo",
            fullWidth: true,
            diagramKey: "geo-fusos-visual"
          }
        ]
      },
      practice: [
        {
          question: "Um avião decola de Brasília (45° O) às 10h rumo a Roma (15° L) em um voo de 11 horas. A que horas locais ele pousará em Roma?",
          answer: "Às 1h da manhã do dia seguinte.",
          steps: "1) Hemisférios opostos → soma: 45° + 15° = 60°. 2) Diferença de fuso: 60° ÷ 15° = 4 h. 3) Roma fica a Leste → soma: 10h + 4h = 14h (hora em Roma na decolagem). 4) Soma o voo: 14h + 11h = 25h → 1h do dia seguinte."
        },
        {
          question: "Quando são 15h em Brasília (UTC -3), que horas são em Rio Branco, no Acre (UTC -5)?",
          answer: "13h",
          steps: "Ambos estão a Oeste de Greenwich. A diferença entre UTC -3 e UTC -5 é de 2 horas. Como o Acre está mais a Oeste, subtraímos: 15h - 2h = 13h."
        }
      ],
      flashcards: [
        {
          front: "Quantos graus de longitude correspondem a 1 hora no sistema de fusos horários?",
          highlight: "15° de longitude",
          explanation: "Resulta da divisão da circunferência terrestre (360°) pelas 24 horas do dia."
        },
        {
          front: "Ao viajar para LESTE, as horas aumentam ou diminuem em relação ao ponto de partida?",
          highlight: "Aumentam (+)",
          explanation: "A Terra gira de Oeste para Leste, fazendo o Sol iluminar primeiro as regiões orientais."
        },
        {
          front: "O que acontece no calendário ao cruzar a Linha Internacional de Data (180°) de Leste para Oeste?",
          highlight: "Avança 1 dia (perde-se um dia)",
          explanation: "Ex: sair dos EUA (Leste) rumo ao Japão (Oeste) avança o calendário em 1 dia."
        },
        {
          front: "Quantos fusos horários oficiais o Brasil possui e em qual hemisfério estão?",
          highlight: "4 fusos horários (todos a Oeste de Greenwich)",
          explanation: "Vão de UTC -2 (ilhas oceânicas) até UTC -5 (Acre e extremo oeste do Amazonas)."
        },
        {
          front: "Qual é o fuso do Horário Oficial de Brasília e seu meridiano central?",
          highlight: "UTC -3 (45° Oeste)",
          explanation: "Abrange Sul, Sudeste, Nordeste, Goiás, DF, Tocantins, Pará e Amapá."
        },
        {
          front: "Como calcular a diferença em graus entre duas cidades em hemisférios opostos (um Leste e outro Oeste)?",
          highlight: "Soma-se os valores em graus",
          explanation: "Em hemisférios iguais subtrai-se; em hemisférios opostos soma-se e depois divide-se por 15°."
        }
      ],
      fillblanks: [
        {
          type: "Cálculo da rotação",
          template: "A Terra completa ___ em 24 horas; portanto, 360° ÷ 24 h = ___ por fuso horário.",
          answers: ["360°", "15°"],
          distractors: ["180°", "30°", "12°"],
          explanation: "A rotação completa de 360° em 24 horas define faixas teóricas de 15° de longitude para cada hora."
        },
        {
          type: "Conceito-chave",
          template: "Ao viajar para ___, as horas aumentam (+); ao viajar para ___, as horas diminuem (-).",
          answers: ["Leste", "Oeste"],
          distractors: ["Norte", "Sul"],
          explanation: "Como a Terra gira de Oeste para Leste, regiões a Leste têm horas adiantadas e a Oeste têm horas atrasadas."
        },
        {
          type: "Fusos do Brasil",
          template: "O Horário Oficial de Brasília corresponde ao fuso ___, centrado no meridiano de ___.",
          answers: ["UTC -3", "45° Oeste"],
          distractors: ["UTC -2", "60° Oeste", "45° Leste"],
          explanation: "O horário oficial de Brasília é UTC -3, cujo meridiano central é 45° Oeste."
        }
      ]
    },
    {
      id: "geo-sol",
      title: "Orientação Geográfica e Posição do Sol",
      mindmap: {
        rootTitle: "ORIENTAÇÃO GEOGRÁFICA & POSIÇÃO APARENTE DO SOL",
        rootSub: "Relação entre Rosa dos Ventos, Horário do Dia, Latitude e Trópicos",
        nodes: [
          {
            title: "1. Rosa dos Ventos & Direção",
            tone: "tone-lilac",
            items: [
              "<strong>Oriental</strong> = Leste (Nascente) | <strong>Ocidental</strong> = Oeste (Poente).",
              "<strong>Setentrional / Boreal</strong> = Norte | <strong>Meridional / Austral</strong> = Sul.",
              "Desenhe a cruz no rascunho e alinhe a seta do veículo antes de definir esquerda/direita."
            ]
          },
          {
            title: "2. Eixo Leste–Oeste (Horário)",
            tone: "tone-amber",
            items: [
              "<strong>Manhã (antes das 12h):</strong> Sol está no lado <strong>Leste</strong>.",
              "<strong>Meio-dia (12h):</strong> Sol no ponto mais alto (zênite).",
              "<strong>Tarde (após as 12h):</strong> Sol caminha para o lado <strong>Oeste</strong>."
            ]
          },
          {
            title: "3. Eixo Norte–Sul (Latitude vs. Trópicos)",
            tone: "tone-pink",
            items: [
              "O Sol incide perpendicularmente apenas entre os <strong>Trópicos (23°27' N e 23°27' S)</strong>.",
              "<strong>Abaixo de 23°27' S (ex: Paraná 25° S, RS, SC):</strong> O Sol está <strong>sempre ao Norte</strong> o ano inteiro!",
              "<strong>Acima de 23°27' N (ex: EUA, Europa):</strong> O Sol está <strong>sempre ao Sul</strong> o ano inteiro!"
            ]
          },
          {
            title: "Exemplo Clássico (Foz → Curitiba às 14h)",
            tone: "tone-indigo",
            items: [
              "Voo de Oeste → Leste (frente = Leste, costas = Oeste, esquerda = Norte).",
              "14h (tarde) → Sol no Oeste (<strong>atrás</strong> do avião).",
              "Latitude 25° S (sul de Capricórnio) → Sol no Norte (<strong>lado esquerdo</strong>)."
            ]
          },
          {
            title: "Esquema Visual: Trópicos, Incidência Solar e Rosa dos Ventos",
            tone: "tone-emerald",
            fullWidth: true,
            diagramKey: "geo-sol-visual"
          }
        ]
      },
      practice: [
        {
          question: "Um arquiteto em Porto Alegre (30° S) quer projetar uma janela que receba a maior incidência de sol no inverno. Para qual face ela deve ficar voltada?",
          answer: "Para a face Norte.",
          steps: "Porto Alegre fica abaixo do Trópico de Capricórnio (23°27' S). Por isso, o Sol aparece sempre deslocado para o Norte ao longo de todo o ano — a chamada 'face norte' é a mais ensolarada no Sul do Brasil."
        },
        {
          question: "Em um voo de Oeste para Leste às 14h no Paraná (25° S), em qual janela o passageiro evita o sol direto?",
          answer: "Na janela da direita (voltada para o Sul).",
          steps: "Indo de Oeste para Leste, o Norte fica à esquerda e o Sul à direita. Como 25° S está abaixo de Capricórnio, o Sol incide pelo Norte (lado esquerdo), deixando a janela direita (Sul) na sombra."
        }
      ],
      flashcards: [
        {
          front: "Quais são os sinônimos geográficos para Norte, Sul, Leste e Oeste?",
          highlight: "Norte (Setentrional/Boreal) • Sul (Meridional/Austral)",
          explanation: "Leste é Oriental (Nascente) e Oeste é Ocidental (Poente)."
        },
        {
          front: "Em qual direção cardeal o Sol se encontra no período da tarde (após as 12h)?",
          highlight: "Oeste",
          explanation: "Pela manhã o Sol está a Leste; à tarde desloca-se rumo ao poente (Oeste)."
        },
        {
          front: "Para quem está em Curitiba (25° Sul), em qual direção (Norte ou Sul) o Sol aparece ao longo do ano?",
          highlight: "Sempre deslocado para o Norte",
          explanation: "Como 25° S fica além do Trópico de Capricórnio (23°27' S), o Sol nunca passa ao sul dessa latitude."
        },
        {
          front: "Para quem mora na Europa ou nos EUA (acima de 23°27' N), onde o Sol aparece ao meio-dia?",
          highlight: "Sempre deslocado para o Sul",
          explanation: "Os raios solares perpendiculares ficam limitados à zona intertropical (até o Trópico de Câncer)."
        },
        {
          front: "Se você viaja de Oeste para Leste, qual ponto cardeal fica à sua esquerda e qual fica à sua direita?",
          highlight: "Esquerda = Norte  |  Direita = Sul",
          explanation: "Olhando para o Leste (frente), suas costas apontam para o Oeste, esquerda para o Norte e direita para o Sul."
        }
      ],
      fillblanks: [
        {
          type: "Rosa dos Ventos",
          template: "O ponto cardeal Norte equivale a ___, enquanto o Sul equivale a ___.",
          answers: ["Setentrional / Boreal", "Meridional / Austral"],
          distractors: ["Oriental", "Ocidental"],
          explanation: "Norte = Setentrional/Boreal; Sul = Meridional/Austral; Leste = Oriental; Oeste = Ocidental."
        },
        {
          type: "Horário do dia",
          template: "Pela manhã (antes das 12h), o Sol está a ___; à tarde (após as 12h), desloca-se para ___.",
          answers: ["Leste", "Oeste"],
          distractors: ["Norte", "Sul"],
          explanation: "O movimento aparente do Sol ocorre de Leste (nascente, manhã) para Oeste (poente, tarde)."
        },
        {
          type: "Latitude e Trópicos",
          template: "Em cidades ao sul de 23°27' S (como Curitiba, 25° S), o Sol aparece sempre deslocado para o ___; acima de 23°27' N, sempre para o ___.",
          answers: ["Norte", "Sul"],
          distractors: ["Leste", "Oeste"],
          explanation: "O Sol incide perpendicularmente apenas entre os Trópicos; fora dessa faixa, fica sempre deslocado em direção à Linha do Equador."
        }
      ]
    },
  {
      id: "geo-cartografia",
      title: "Cartografia",
      mindmap: {
        rootTitle: "Cartografia",
        rootSub: "Coordenadas geográficas, projeções, escalas, mapas temáticos, curvas de nível, sensoriamento remoto e fusos horários",
        nodes: [
          {
            title: "Coordenadas Geográficas (Latitude & Longitude)",
            tone: "tone-lilac",
            items: [
              "<strong>Latitude (Paralelos):</strong> Distância em graus a partir da <strong>Linha do Equador (0°)</strong>, variando de <strong>0° a 90°</strong> para Norte (Setentrional/Boreal) ou Sul (Meridional/Austral). Paralelos notáveis: <em>Trópicos (23°27')</em> e <em>Círculos Polares (66°33')</em>.",
              "<strong>Longitude (Meridianos):</strong> Distância em graus a partir do <strong>Meridiano de Greenwich (0°)</strong>, variando de <strong>0° a 180°</strong> para Leste (Oriental) ou Oeste (Ocidental). É a base para o cálculo dos <strong>fusos horários</strong>.",
              "<strong>Leitura de Quadrantes:</strong> Se os valores de latitude crescem para baixo, estamos no <strong>Hemisfério Sul</strong>; se os valores de longitude crescem para a esquerda, estamos no <strong>Hemisfério Oeste</strong>."
            ]
          },
          {
            title: "Projeções Cartográficas (Campeão no ENEM!)",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Regra de Ouro:</strong> Toda projeção cartográfica apresenta alguma <strong>distorção</strong> (pois planifica uma esfera). O cartógrafo escolhe o que preservar: <em>forma</em> (conforme), <em>área</em> (equivalente) ou <em>distância</em> (equidistante)."
            ],
            table: [
              ["Tipo / Projeção", "Melhor Representação", "Características e Visão de Mundo"],
              ["<strong>Cilíndrica — Mercator</strong> (Conforme)", "Baixas latitudes (Equador)", "Preserva <strong>formas</strong> e ângulos (ótima para navegação), mas <strong>distorce áreas</strong> nas altas latitudes (Groenlândia parece gigante). Visão <strong>eurocêntrica</strong>."],
              ["<strong>Cilíndrica — Peters</strong> (Equivalente)", "Proporção real das áreas", "Preserva o <strong>tamanho real das áreas</strong>, mas alonga/distorce as formas. Visão <strong>terceiro-mundista</strong> (valoriza o Sul Global)."],
              ["<strong>Cônica</strong>", "Médias latitudes (zona temperada)", "Meridianos convergem para um polo e paralelos são arcos concêntricos."],
              ["<strong>Plana ou Azimutal</strong>", "Altas latitudes (polos) / centro", "Distorções crescem do centro para as bordas. Muito usada em <strong>geopolítica</strong> (ex.: bandeira da ONU e alcance de mísseis)."],
              ["<strong>Afiláticas (Robinson / Mollweide)</strong>", "Planisférios gerais", "Não preservam exatamente forma nem área, mas <strong>equilibram e reduzem</strong> as distorções extremas."]
            ]
          },
          {
            title: "Esquema Visual: Superfícies de Projeção",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<div style='text-align:center; padding:8px 0;'><svg viewBox='0 0 660 190' style='width:100%; max-width:640px; height:auto; font-family:sans-serif;'><rect x='5' y='5' width='205' height='180' rx='12' fill='#F7F4FC' stroke='#D8CCF0'/><rect x='228' y='5' width='205' height='180' rx='12' fill='#F7F4FC' stroke='#D8CCF0'/><rect x='450' y='5' width='205' height='180' rx='12' fill='#F7F4FC' stroke='#D8CCF0'/><ellipse cx='107' cy='38' rx='42' ry='10' fill='none' stroke='#7E5AA6' stroke-width='2'/><line x1='65' y1='38' x2='65' y2='122' stroke='#7E5AA6' stroke-width='2'/><line x1='149' y1='38' x2='149' y2='122' stroke='#7E5AA6' stroke-width='2'/><ellipse cx='107' cy='122' rx='42' ry='10' fill='none' stroke='#7E5AA6' stroke-width='2'/><circle cx='107' cy='80' r='36' fill='#B7D8F2' stroke='#4A779D' stroke-width='1.8'/><line x1='71' y1='80' x2='143' y2='80' stroke='#D9534F' stroke-width='2' stroke-dasharray='4,2'/><text x='107' y='152' text-anchor='middle' font-size='13' font-weight='bold' fill='#3B2E5A'>CILÍNDRICA</text><text x='107' y='170' text-anchor='middle' font-size='11' fill='#555'>Baixas latitudes (Equador)</text><polygon points='330,22 275,126 385,126' fill='none' stroke='#7E5AA6' stroke-width='2'/><circle cx='330' cy='88' r='34' fill='#B7D8F2' stroke='#4A779D' stroke-width='1.8'/><ellipse cx='330' cy='72' rx='30' ry='6' fill='none' stroke='#D9534F' stroke-width='2' stroke-dasharray='4,2'/><text x='330' y='152' text-anchor='middle' font-size='13' font-weight='bold' fill='#3B2E5A'>CÔNICA</text><text x='330' y='170' text-anchor='middle' font-size='11' fill='#555'>Médias latitudes (Temperada)</text><polygon points='495,52 552,28 610,52 552,76' fill='#ECE3F5' fill-opacity='0.75' stroke='#7E5AA6' stroke-width='2'/><circle cx='552' cy='90' r='34' fill='#B7D8F2' stroke='#4A779D' stroke-width='1.8'/><circle cx='552' cy='56' r='3.5' fill='#D9534F'/><text x='552' y='152' text-anchor='middle' font-size='13' font-weight='bold' fill='#3B2E5A'>PLANA / AZIMUTAL</text><text x='552' y='170' text-anchor='middle' font-size='11' fill='#555'>Altas latitudes (Polos / Centro)</text></svg></div>"
            ]
          },
          {
            title: "Escala Cartográfica (Numérica & Gráfica)",
            tone: "tone-emerald",
            items: [
              "<strong>Escala Numérica (ex.: 1:1.000.000):</strong> Indica que 1 cm no mapa equivale a 1.000.000 cm (ou <strong>10 km</strong>) na realidade. <em>Atalho:</em> corte 5 zeros para converter cm em km!",
              "<strong>Escala Gráfica:</strong> Segmento de reta graduado que indica diretamente a distância real — vantagem: continua válida mesmo se o mapa for ampliado ou reduzido.",
              "<strong>Relação Inversa (Atenção!):</strong><br>• <strong>Escala Grande</strong> (denominador pequeno, ex.: 1:10.000 — <em>Planta</em>): área menor, <strong>mais detalhes</strong>, menos generalização.<br>• <strong>Escala Pequena</strong> (denominador grande, ex.: 1:50.000.000 — <em>Mapa-múndi</em>): área maior, <strong>menos detalhes</strong>, mais generalização."
            ],
            formula: "D = d × E  |  d = D / E  |  E = D / d  (D = Distância real; d = Distância no mapa)"
          },
          {
            title: "Mapas Temáticos, Anamorfose & Curvas de Nível",
            tone: "tone-amber",
            items: [
              "<strong>Elementos Obrigatórios do Mapa:</strong> Título, legenda, símbolos, orientação (rosa dos ventos), escala, projeção e fonte.",
              "<strong>Anamorfose Geográfica:</strong> Mapa em que o tamanho dos países ou estados é <strong>deformado proporcionalmente</strong> a um dado estatístico (como população, PIB ou produção de petróleo), abandonando a escala territorial tradicional.",
              "<strong>Curvas de Nível (Isoípsas):</strong> Linhas que unem pontos de mesma <strong>altitude</strong>.<br>• Linhas <strong>muito próximas</strong> ⇒ relevo íngreme (alta declividade).<br>• Linhas <strong>afastadas</strong> ⇒ relevo suave/plano (baixa declividade)."
            ]
          },
          {
            title: "Esquema Visual: Principais Tipos de Mapas",
            tone: "tone-amber",
            fullWidth: true,
            items: [
              "<div style='text-align:center; padding:8px 0;'><svg viewBox='0 0 680 195' style='width:100%; max-width:660px; height:auto; font-family:sans-serif;'><rect x='5' y='5' width='158' height='185' rx='12' fill='#FFFDF7' stroke='#EFE0B9'/><rect x='176' y='5' width='158' height='185' rx='12' fill='#FFFDF7' stroke='#EFE0B9'/><rect x='347' y='5' width='158' height='185' rx='12' fill='#FFFDF7' stroke='#EFE0B9'/><rect x='518' y='5' width='158' height='185' rx='12' fill='#FFFDF7' stroke='#EFE0B9'/><polygon points='30,28 84,22 92,72 36,78' fill='#F6C6C6' stroke='#8C4A4A' stroke-width='1.5'/><polygon points='84,22 138,34 132,84 92,72' fill='#C8E2F8' stroke='#4A6D8C' stroke-width='1.5'/><polygon points='36,78 92,72 118,120 46,118' fill='#F9E3A6' stroke='#8C7230' stroke-width='1.5'/><circle cx='66' cy='50' r='3.5' fill='#B84A4A'/><circle cx='112' cy='54' r='3.5' fill='#3B6998'/><text x='84' y='152' text-anchor='middle' font-size='12.5' font-weight='bold' fill='#3E2A0D'>POLÍTICO</text><text x='84' y='169' text-anchor='middle' font-size='10.5' fill='#555'>Fronteiras e capitais</text><rect x='200' y='24' width='110' height='96' rx='8' fill='#D5ECD4' stroke='#8EB88C'/><path d='M205,112 L235,55 L260,82 L285,38 L308,112 Z' fill='#C69C6D' stroke='#8C6239' stroke-width='1.5'/><path d='M202,94 Q240,86 258,100 T308,92' fill='none' stroke='#3A86C8' stroke-width='3'/><text x='255' y='152' text-anchor='middle' font-size='12.5' font-weight='bold' fill='#3E2A0D'>FÍSICO</text><text x='255' y='169' text-anchor='middle' font-size='10.5' fill='#555'>Relevo, rios e clima</text><rect x='372' y='24' width='52' height='46' fill='#FCE7B2' stroke='#B38B4D'/><rect x='424' y='24' width='56' height='46' fill='#F2A65A' stroke='#B38B4D'/><rect x='372' y='70' width='52' height='48' fill='#E87A3E' stroke='#B38B4D'/><rect x='424' y='70' width='56' height='48' fill='#B83B2A' stroke='#B38B4D'/><text x='426' y='152' text-anchor='middle' font-size='12.5' font-weight='bold' fill='#3E2A0D'>DEMOGRÁFICO</text><text x='426' y='169' text-anchor='middle' font-size='10.5' fill='#555'>Cores por intensidade</text><path d='M542,40 C556,16 616,18 632,46 C648,74 632,116 594,118 C556,120 532,96 542,40 Z' fill='#D96B43' stroke='#8A3416' stroke-width='1.6'/><ellipse cx='644' cy='96' rx='12' ry='8' fill='#F4C7A1' stroke='#8A3416' stroke-width='1.4'/><text x='588' y='74' text-anchor='middle' font-size='10.5' font-weight='bold' fill='#FFF'>PIB / Pop.</text><text x='597' y='152' text-anchor='middle' font-size='12.5' font-weight='bold' fill='#3E2A0D'>ANAMORFOSE</text><text x='597' y='169' text-anchor='middle' font-size='10.5' fill='#555'>Área proporcional ao dado</text></svg></div>"
            ]
          },
          {
            title: "Esquema Visual: Leitura de Curvas de Nível (Isoípsas)",
            tone: "tone-amber",
            fullWidth: true,
            items: [
              "<div style='text-align:center; padding:8px 0;'><svg viewBox='0 0 640 190' style='width:100%; max-width:620px; height:auto; font-family:sans-serif;'><rect x='5' y='5' width='630' height='180' rx='12' fill='#FFFDF7' stroke='#F0DFB8'/><ellipse cx='310' cy='98' rx='220' ry='68' fill='#F4EAD2' stroke='#B38B4D' stroke-width='1.8'/><ellipse cx='275' cy='98' rx='165' ry='52' fill='#EBD9B4' stroke='#B38B4D' stroke-width='1.8'/><ellipse cx='242' cy='98' rx='112' ry='36' fill='#DFC48F' stroke='#9C7438' stroke-width='1.8'/><ellipse cx='212' cy='98' rx='62' ry='22' fill='#D1AE6E' stroke='#855F26' stroke-width='2'/><text x='212' y='102' text-anchor='middle' font-size='12' font-weight='bold' fill='#3E2A0D'>400 m (Topo)</text><text x='325' y='102' font-size='11' fill='#5C431C'>300 m</text><text x='410' y='102' font-size='11' fill='#5C431C'>200 m</text><text x='492' y='102' font-size='11' fill='#5C431C'>100 m</text><line x1='85' y1='42' x2='148' y2='75' stroke='#C94A4A' stroke-width='2'/><text x='18' y='28' font-size='12' font-weight='bold' fill='#C94A4A'>Linhas muito próximas</text><text x='18' y='44' font-size='11' fill='#555'>Alta declividade (íngreme)</text><line x1='470' y1='42' x2='430' y2='70' stroke='#2E7D5B' stroke-width='2'/><text x='460' y='28' font-size='12' font-weight='bold' fill='#2E7D5B'>Linhas afastadas</text><text x='460' y='44' font-size='11' fill='#555'>Baixa declividade (suave)</text></svg></div>"
            ]
          },
          {
            title: "Geotecnologias (Sensoriamento Remoto & SIG)",
            tone: "tone-pink",
            items: [
              "<strong>Sensoriamento Remoto:</strong> Obtenção de dados da superfície terrestre à distância, sem contato físico, pela captação de radiação eletromagnética.<br>• <em>Sensor Passivo:</em> depende da luz solar refletida (<strong>albedo</strong> dos corpos).<br>• <em>Sensor Ativo (Radares):</em> emite sua própria energia (funciona à noite e através de nuvens).",
              "<strong>SIG (Sistema de Informação Geográfica):</strong> Software que coleta, armazena, cruza e analisa camadas de dados espaciais, gerando mapas temáticos e gráficos para planejamento urbano e ambiental.",
              "<strong>Aerofotogrametria:</strong> Mapeamento detalhado feito por fotografias aéreas sobrepostas (aviões ou drones)."
            ]
          },
          {
            title: "Fusos Horários (Mundo & Brasil)",
            tone: "tone-indigo",
            items: [
              "<strong>Princípio Básico:</strong> A Terra gira de <strong>Oeste para Leste</strong> (360° em 24 h ⇒ <strong>15° = 1 hora</strong> ou 1 fuso). Referência mundial: <strong>Meridiano de Greenwich (0° — GMT)</strong>.",
              "<strong>Regra de Ouro:</strong> Caminhou para <strong>Leste (+ horas)</strong>; caminhou para <strong>Oeste (- horas)</strong>. No antimeridiano (<strong>180°</strong>) fica a <strong>Linha Internacional da Data (LID)</strong>.",
              "<strong>Fusos Horários do Brasil:</strong> O país possui <strong>4 fusos</strong>, todos a oeste de Greenwich (horas atrasadas): <em>GMT -2</em> (ilhas oceânicas), <em>GMT -3</em> (horário oficial de Brasília), <em>GMT -4</em> (AM, MT, MS, RO, RR) e <em>GMT -5</em> (Acre e oeste do AM)."
            ],
            formula: "360° = 24 h  |  15° = 1 h  |  Leste = + horas  |  Oeste = - horas"
          }
        ]
         },
      practice: [
        {
          question: "(Fuvest) Considerando a distância de 6 cm entre dois municípios em um mapa com escala numérica de 1:1.000.000, qual é a distância real, em linha reta, entre eles?<br>a) 0,6 km | b) 6 km | c) 6,6 km | d) 60 km | e) 600 km",
          answer: "d) 60 km",
          steps: "<strong>1. Aplicar a fórmula da escala (D = d × E):</strong><br>D = 6 cm × 1.000.000 = 6.000.000 cm.<br><br><strong>2. Converter centímetros para quilômetros (dividir por 100.000 ou cortar 5 zeros):</strong><br>6.000.000 cm ÷ 100.000 = <strong>60 km</strong>.<br><br><strong>Gabarito: D</strong>"
        },
        {
          question: "(ENEM) Em sistemas de sensoriamento remoto por satélite com sensor passivo, a energia solar incide sobre florestas, pastagens, corpos d'água e rodovias, sendo refletida de volta para o satélite. A geração de imagens por meio dessa tecnologia depende diretamente da variação do(a):<br>a) albedo dos corpos físicos.<br>b) profundidade do lençol freático.<br>c) campo de magnetismo terrestre.<br>d) qualidade dos recursos minerais.<br>e) movimento de translação planetária.",
          answer: "a) albedo dos corpos físicos.",
          steps: "<strong>1. Identificar o tipo de sensor:</strong><br>O satélite retratado usa um <strong>sensor passivo</strong>, que capta a radiação solar refletida por cada superfície.<br><br><strong>2. Conectar ao conceito físico-geográfico:</strong><br>Cada superfície (floresta, água, asfalto) reflete uma porcentagem diferente de luz solar — essa capacidade de reflexão é chamada de <strong>albedo</strong>.<br><br><strong>Gabarito: A</strong>"
        },
        {
          question: "(Estilo ENEM / Fusos Horários) Os atletas da Bulgária (45° E) estão organizando sua viagem para as Olimpíadas de Tóquio (135° E). Eles partirão no dia 02/07/2021 às 8 horas, em um voo de 11 horas de duração. Que horas os atletas chegarão ao Japão?<br>a) 1 hora do dia 03/07/2021.<br>b) 14 horas do dia 02/07/2021.<br>c) 23 horas do dia 02/07/2021.<br>d) 19 horas do dia 02/07/2021.<br>e) 11 horas do dia 03/07/2021.",
          answer: "a) 1 hora do dia 03/07/2021.",
          steps: "<strong>1. Calcular a diferença de longitude (mesmo hemisfério ⇒ subtrai):</strong><br>135° E - 45° E = 90°.<br><br><strong>2. Converter graus em horas (dividir por 15°):</strong><br>90° ÷ 15° = <strong>6 horas</strong>. Como Tóquio está a Leste da Bulgária, somamos (+6 h).<br><br><strong>3. Somar o fuso e o tempo de voo ao horário de saída:</strong><br>8 h (saída) + 6 h (fuso) + 11 h (voo) = 25 h ⇒ 25 - 24 = <strong>1 hora do dia seguinte (03/07/2021)</strong>.<br><br><strong>Gabarito: A</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença principal entre a Projeção de Mercator e a Projeção de Peters?",
          highlight: "Mercator = conforme (preserva formas, eurocêntrica); Peters = equivalente (preserva áreas, terceiro-mundista)",
          explanation: "Mercator distorce o tamanho das áreas nas altas latitudes (exagerando Europa/Groenlândia); Peters preserva a proporção real das áreas, mas alonga os continentes."
        },
        {
          front: "Qual projeção cartográfica é a mais indicada para representar as altas latitudes (polos) ou mapas geopolíticos com foco em um ponto central?",
          highlight: "Projeção Plana (ou Azimutal)",
          explanation: "As distorções aumentam do centro para as bordas; é usada na bandeira da ONU e em mapas de alcance de mísseis."
        },
        {
          front: "Um mapa de escala 1:10.000 tem escala MAIOR ou MENOR do que um mapa de escala 1:1.000.000?",
          highlight: "Escala MAIOR (1:10.000)",
          explanation: "Quanto menor o denominador, maior a escala — ou seja, o terreno foi menos reduzido, mostrando uma área menor com muito mais detalhes."
        },
        {
          front: "O que é uma Anamorfose Geográfica?",
          highlight: "Mapa que deforma o tamanho dos territórios proporcionalmente a uma variável estatística",
          explanation: "Em vez de respeitar a área real em km², o país ou estado 'incha' ou 'encolhe' conforme dados como PIB, população ou produção de petróleo."
        },
        {
          front: "Em um mapa de curvas de nível, o que indicam linhas muito próximas umas das outras?",
          highlight: "Relevo íngreme (alta declividade)",
          explanation: "Significa que a altitude varia rapidamente em uma curta distância horizontal; já linhas afastadas indicam terreno suave ou plano."
        },
        {
          front: "Qual é a diferença entre sensor passivo e sensor ativo no Sensoriamento Remoto?",
          highlight: "Passivo usa luz solar refletida (albedo); Ativo emite sua própria energia (radar)",
          explanation: "Sensores ativos (como radares) conseguem mapear a superfície mesmo à noite ou sob densa cobertura de nuvens."
        },
        {
          front: "Quantos graus de longitude correspondem a 1 fuso horário e por quê?",
          highlight: "15° de longitude",
          explanation: "Como a Terra tem 360° e leva 24 horas para completar uma rotação, dividimos 360° ÷ 24 h = 15° por hora."
        },
        {
          front: "Ao viajar para Leste, devemos adiantar ou atrasar o relógio?",
          highlight: "Adiantar (+ horas)",
          explanation: "Devido à rotação de Oeste para Leste, o Sol nasce primeiro a Leste — portanto, regiões orientais têm horários adiantados."
        }
      ],
      fillblanks: [
        {
          type: "Projeções Cartográficas (Mercator × Peters)",
          template: "A projeção de Mercator é classificada como ___ porque preserva as formas dos continentes, enquanto a projeção de Peters é ___ porque preserva a proporção real das áreas.",
          answers: ["conforme", "equivalente"],
          distractors: ["equidistante", "afilática", "azimutal"],
          explanation: "Conforme = formas preservadas (Mercator); Equivalente = áreas preservadas (Peters)."
        },
        {
          type: "Escala Cartográfica (Relação Inversa)",
          template: "Quanto menor o denominador de uma escala numérica, ___ é a escala do mapa, o que resulta em uma área mapeada menor e ___ riqueza de detalhes.",
          answers: ["maior", "maior"],
          distractors: ["menor", "menor", "igual"],
          explanation: "Escala grande (ex.: 1:5.000) reduz menos a realidade, permitindo visualizar ruas e construções com alto detalhamento."
        },
        {
          type: "Curvas de Nível (Relevo)",
          template: "As curvas de nível ligam pontos de igual ___; quando aparecem muito próximas no mapa topográfico, indicam um terreno com ___ declividade.",
          answers: ["altitude", "alta"],
          distractors: ["latitude", "baixa", "temperatura"],
          explanation: "Curvas muito juntas mostram que a altitude muda bruscamente em pouco espaço, caracterizando encostas íngremes."
        },
        {
          type: "Mapas Temáticos (Anamorfose)",
          template: "Na ___ geográfica, os contornos dos países são deformados proporcionalmente a um indicador (como PIB ou população), abandonando a ___ territorial convencional.",
          answers: ["anamorfose", "escala"],
          distractors: ["curva de nível", "longitude", "orientação"],
          explanation: "A anamorfose prioriza o impacto visual de um dado estatístico em vez do tamanho físico real em km²."
        },
        {
          type: "Geotecnologias (Sensoriamento e SIG)",
          template: "No sensoriamento remoto, sensores passivos dependem do ___ (reflexão solar) dos objetos na superfície, enquanto o ___ permite cruzar e analisar diversas camadas de dados espaciais em computador.",
          answers: ["albedo", "SIG"],
          distractors: ["magnetismo", "GPS", "meridiano"],
          explanation: "O albedo define como cada alvo reflete a luz solar; o SIG (Sistema de Informação Geográfica) integra e analisa dados georreferenciados."
        },
        {
          type: "Fusos Horários (Cálculo)",
          template: "Como a Terra gira de Oeste para Leste, cada fuso horário abrange ___ de longitude; ao nos deslocarmos para Leste, devemos ___ horas no relógio.",
          answers: ["15°", "somar"],
          distractors: ["30°", "subtrair", "90°"],
          explanation: "360° ÷ 24 h = 15° por hora; regiões a Leste têm horários adiantados (+ horas)."
        }
      ]
    }
  ]
});
