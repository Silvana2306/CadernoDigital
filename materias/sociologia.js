/* ============================================================================
   MATÉRIA: Sociologia
   Para adicionar novos tópicos, basta inserir blocos { ... } em topics: [ ]
   ============================================================================ */
STUDY_DATA.push({
  id: "sociologia",
  name: "Sociologia",
  icon: "⚖️",
  accent: "#5A6EA6",
  accentBg: "#E6EBF7",
  topics: [
    {
      id: "soc-classicos",
      title: "Teoria da Sociologia: Comte, Durkheim, Marx e Weber",
      mindmap: {
        rootTitle: "Fundamentos da Sociologia",
        rootSub: "O nascimento das Ciências Sociais no século XIX e as três grandes matrizes clássicas (Durkheim, Marx e Weber)",
        nodes: [
          {
            title: "Contexto de Nascimento & Positivismo (Auguste Comte)",
            tone: "tone-lilac",
            items: [
              "<strong>Século XIX:</strong> A Sociologia nasce para explicar as transformações provocadas pelas <strong>Revoluções Francesa e Industrial</strong> (urbanização acelerada, capitalismo, conflitos de massa).",
              "<strong>Positivismo (Auguste Comte):</strong> Propõe estudar a sociedade com o rigor das ciências naturais (cientificismo). Lema: <em>'O amor por princípio, a ordem por base, o progresso por fim'</em>.",
              "<strong>Lei dos Três Estados:</strong> 1) <em>Teológico</em> (explicações religiosas/míticas) → 2) <em>Metafísico</em> (forças abstratas/filosóficas) → 3) <em>Positivo</em> (ciência e leis naturais)."
            ]
          },
          {
            title: "Émile Durkheim: Fato Social, Solidariedade e Anomia",
            tone: "tone-indigo",
            items: [
              "<strong>Fato Social (Objeto de Estudo):</strong> Maneiras de agir, pensar e sentir que existem acima do indivíduo e possuem 3 marcas obrigatórias: <strong>Generalidade</strong> (repetem-se no grupo), <strong>Exterioridade</strong> (independem da vontade individual) e <strong>Coercitividade</strong> (impõem-se com sanções legais ou morais).",
              "<strong>Solidariedade Social:</strong><br>• <em>Mecânica:</em> sociedades simples/tradicionais, pouca divisão do trabalho e forte consciência coletiva.<br>• <em>Orgânica:</em> sociedades modernas/complexas, alta divisão do trabalho e <strong>interdependência</strong>.",
              "<strong>Anomia & Suicídio:</strong> A <em>anomia</em> é a crise ou ausência de normas sociais. Para Durkheim, até o suicídio é fato social, dividido em 4 tipos: <em>egoísta</em> (isolamento), <em>altruísta</em> (sacrifício pelo grupo), <em>anômico</em> (ruptura de regras/crises) e <em>fatalista</em> (repressão excessiva)."
            ]
          },
          {
            title: "Karl Marx: Materialismo Histórico & Luta de Classes",
            tone: "tone-pink",
            items: [
              "<strong>Materialismo Histórico-Dialético:</strong> A base material da vida (trabalho e produção — <strong>Infraestrutura</strong>) molda a cultura, as leis, a política e a religião (<strong>Superestrutura</strong>).",
              "<strong>Luta de Classes:</strong> Motor da história (no capitalismo: <strong>Burguesia</strong> dona dos meios de produção × <strong>Proletariado</strong> que vende sua força de trabalho).",
              "<strong>Conceitos-Chave:</strong> <strong>Mais-Valia</strong> (riqueza produzida pelo trabalhador e apropriada pelo patrão), <strong>Alienação</strong> (perda de controle sobre o próprio trabalho), <strong>Ideologia</strong> (ideias dominantes apresentadas como universais) e <strong>Fetichismo da Mercadoria</strong> (culto ao produto ocultando o trabalho humano)."
            ]
          },
          {
            title: "Max Weber: Ação Social, Dominação & Ética Protestante",
            tone: "tone-emerald",
            items: [
              "<strong>Ação Social (Foco no Indivíduo):</strong> Critica Durkheim e Marx ao partir do <strong>sentido</strong> que os sujeitos dão às suas ações, analisadas por <em>Tipos Ideais</em>. Divide-se em 4 tipos: <em>racional com relação a fins</em>, <em>racional com relação a valores</em>, <em>afetiva</em> e <em>tradicional</em>.",
              "<strong>Tipos de Dominação Legítima:</strong> <em>Racional-Legal</em> (leis e burocracia do Estado), <em>Tradicional</em> (costumes/patriarcado) e <em>Carismática</em> (liderança pessoal excepcional).",
              "<strong>Ética Protestante & Desencantamento do Mundo:</strong> Em <em>A Ética Protestante e o Espírito do Capitalismo</em>, mostra como a disciplina, a poupança e a valorização do trabalho do protestantismo favoreceram o capitalismo e a racionalização moderna."
            ]
          },
          {
            title: "Esquema Visual: Os 3 Clássicos da Sociologia",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<div style='text-align:center; padding:8px 0;'><svg viewBox='0 0 660 175' style='width:100%; max-width:640px; height:auto; font-family:sans-serif;'><rect x='8' y='8' width='202' height='158' rx='12' fill='#EEF1FA' stroke='#5A6EA6' stroke-width='2'/><text x='109' y='34' text-anchor='middle' font-size='13' font-weight='bold' fill='#28365E'>ÉMILE DURKHEIM</text><text x='109' y='56' text-anchor='middle' font-size='11.5' font-weight='bold' fill='#5A6EA6'>Fato Social</text><text x='109' y='78' text-anchor='middle' font-size='10.5' fill='#444'>Geral • Externo • Coercitivo</text><text x='109' y='104' text-anchor='middle' font-size='10.5' fill='#444'>Solidariedade Mecânica</text><text x='109' y='120' text-anchor='middle' font-size='10.5' fill='#444'>e Orgânica</text><text x='109' y='146' text-anchor='middle' font-size='10' font-weight='bold' fill='#28365E'>Foco: Coesão Social</text><rect x='229' y='8' width='202' height='158' rx='12' fill='#FDF0F3' stroke='#C25970' stroke-width='2'/><text x='330' y='34' text-anchor='middle' font-size='13' font-weight='bold' fill='#732235'>KARL MARX</text><text x='330' y='56' text-anchor='middle' font-size='11.5' font-weight='bold' fill='#C25970'>Luta de Classes</text><text x='330' y='78' text-anchor='middle' font-size='10.5' fill='#444'>Materialismo Histórico</text><text x='330' y='104' text-anchor='middle' font-size='10.5' fill='#444'>Mais-Valia • Alienação</text><text x='330' y='120' text-anchor='middle' font-size='10.5' fill='#444'>Ideologia • Fetichismo</text><text x='330' y='146' text-anchor='middle' font-size='10' font-weight='bold' fill='#732235'>Foco: Conflito e Economia</text><rect x='450' y='8' width='202' height='158' rx='12' fill='#ECF9F2' stroke='#2E7D5B' stroke-width='2'/><text x='551' y='34' text-anchor='middle' font-size='13' font-weight='bold' fill='#1B523B'>MAX WEBER</text><text x='551' y='56' text-anchor='middle' font-size='11.5' font-weight='bold' fill='#2E7D5B'>Ação Social</text><text x='551' y='78' text-anchor='middle' font-size='10.5' fill='#444'>Sentido das Ações (4 tipos)</text><text x='551' y='104' text-anchor='middle' font-size='10.5' fill='#444'>Dominação Legítima</text><text x='551' y='120' text-anchor='middle' font-size='10.5' fill='#444'>Ética Protestante</text><text x='551' y='146' text-anchor='middle' font-size='10' font-weight='bold' fill='#1B523B'>Foco: Sentido e Cultura</text></svg></div>"
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Quando uma pessoa decide vestir roupas formais em uma entrevista de emprego ou falar o idioma de seu país, ela segue padrões que já existiam antes do seu nascimento e que, se desrespeitados, podem gerar sanções sociais. Na sociologia de Émile Durkheim, esses padrões configuram:<br>a) ações afetivas individuais.<br>b) fatos sociais, marcados por generalidade, exterioridade e coercitividade.<br>c) exemplos de anomia e ruptura total das instituições.<br>d) expressões da mais-valia industrial.<br>e) tipos ideais de dominação carismática.",
          answer: "b) fatos sociais, marcados por generalidade, exterioridade e coercitividade.",
          steps: "<strong>1. Conferir os 3 critérios de Durkheim:</strong><br>O idioma e a etiqueta existem fora do indivíduo (<em>exterioridade</em>), repetem-se no grupo (<em>generalidade</em>) e impõem sanções a quem os viola (<em>coercitividade</em>).<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo ENEM) Ao analisar a origem do capitalismo moderno, Max Weber diferenciou-se de Karl Marx ao demonstrar que:<br>a) a economia determina isoladamente todos os aspectos culturais e religiosos.<br>b) valores culturais e religiosos — como a ética protestante do trabalho e da poupança — também exerceram influência decisiva sobre o comportamento econômico.<br>c) o capitalismo surgiu apenas na Antiguidade Oriental.<br>d) o indivíduo não atribui sentido às suas próprias ações sociais.<br>e) a burocracia estatal impede qualquer racionalização da sociedade.",
          answer: "b) valores culturais e religiosos — como a ética protestante do trabalho e da poupança — também exerceram influência decisiva sobre o comportamento econômico.",
          steps: "<strong>1. Recordar a tese weberiana:</strong><br>Weber rejeita o determinismo econômico estrito: em <em>A Ética Protestante e o Espírito do Capitalismo</em>, mostra como crenças religiosas estimularam a disciplina, o acúmulo e a racionalização.<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Quais são as três características obrigatórias de um Fato Social segundo Émile Durkheim?",
          highlight: "Generalidade, Exterioridade e Coercitividade",
          explanation: "O fato social repete-se na coletividade, existe fora da consciência individual e exerce pressão/sanção sobre o indivíduo."
        },
        {
          front: "Qual é a diferença entre Solidariedade Mecânica e Solidariedade Orgânica em Durkheim?",
          highlight: "Mecânica = tarefas semelhantes (sociedades simples); Orgânica = especialização e interdependência (sociedades modernas)",
          explanation: "Na solidariedade orgânica, cada profissional depende do trabalho dos outros, como os órgãos de um corpo."
        },
        {
          front: "Em Karl Marx, o que é a Mais-Valia?",
          highlight: "Parcela do valor produzido pelo trabalhador que não lhe é paga em salário, ficando como lucro do capitalista",
          explanation: "É o mecanismo central de exploração econômica analisado por Marx em 'O Capital'."
        },
        {
          front: "Quais são os três tipos de dominação legítima definidos por Max Weber?",
          highlight: "Racional-Legal (leis/burocracia), Tradicional (costumes) e Carismática (liderança pessoal)",
          explanation: "A dominação existe quando os dominados reconhecem como legítima a autoridade de quem manda."
        }
      ],
      fillblanks: [
        {
          type: "Durkheim vs. Weber",
          template: "Enquanto Émile Durkheim define o ___ como objeto central da Sociologia, Max Weber desloca o foco para a ___, analisando o sentido dado pelo indivíduo às suas condutas.",
          answers: ["fato social", "ação social"],
          distractors: ["luta de classes", "mais-valia", "anomia"],
          explanation: "Durkheim parte da sociedade sobre o indivíduo (fato social); Weber parte do sentido atribuído pelos agentes (ação social)."
        },
        {
          type: "Karl Marx",
          template: "No materialismo histórico de Marx, a base material e econômica forma a ___, sobre a qual se ergue a ___ (leis, política, religião e ideologia).",
          answers: ["infraestrutura", "superestrutura"],
          distractors: ["solidariedade orgânica", "dominação legal", "burocracia"],
          explanation: "Para Marx, as relações materiais de produção estruturam as ideias e instituições de cada época."
        }
      ]
    },
    {
      id: "soc-trabalho-producao",
      title: "Trabalho, Modelos de Produção e Globalização",
      mindmap: {
        rootTitle: "Trabalho, Produção & Globalização",
        rootSub: "Do Taylorismo e Fordismo à Acumulação Flexível, Indústria 4.0, precarização e desigualdades no mundo globalizado",
        nodes: [
          {
            title: "Capitalismo, Globalização & Divisão do Trabalho",
            tone: "tone-lilac",
            items: [
              "<strong>Fases do Capitalismo:</strong> Comercial (sécs. XV–XVIII) → Industrial (sécs. XVIII–XIX) → Financeiro (séc. XX) → Global/Informacional (séc. XXI).",
              "<strong>Globalização (Bauman & Harvey):</strong> Integração econômica, tecnológica e cultural com <strong>compressão do tempo-espaço</strong> (David Harvey) e relações instáveis na <strong>Modernidade Líquida</strong> (Zygmunt Bauman). Contraditória: amplia conectividade, mas aprofunda desigualdades.",
              "<strong>Divisão Internacional do Trabalho (DIT):</strong> Países centrais concentram tecnologia e serviços avançados; países periféricos/em desenvolvimento exportam sobretudo commodities e matérias-primas."
            ]
          },
          {
            title: "Modelos de Produção Industrial (Campeão no ENEM!)",
            tone: "tone-indigo",
            fullWidth: true,
            table: [
              ["Modelo", "Origem / Período", "Características Principais", "Crítica / Impacto Social"],
              ["<strong>Taylorismo</strong>", "EUA, início séc. XX (F. Taylor)", "Administração científica; controle rígido do tempo/movimentos; separa quem planeja de quem executa.", "Trabalho mecânico, repetitivo e alienante."],
              ["<strong>Fordismo</strong>", "EUA, 1910–1970 (H. Ford)", "<strong>Linha de montagem</strong>, produção em massa padronizada, grandes estoques e estímulo ao consumo.", "Rigidez produtiva e alienação operária."],
              ["<strong>Toyotismo</strong>", "Japão, pós-1970 (Toyota)", "<strong>Just in time</strong> (sob demanda, estoque mínimo), qualidade total, variedade e <strong>trabalhador polivalente</strong>.", "Pressão por metas, flexibilização e terceirização."],
              ["<strong>Volvismo</strong>", "Suécia, anos 1980 (Volvo)", "Grupos semiautônomos, alta qualificação, integração planejamento/execução e bem-estar.", "Reduz alienação, mas possui custo elevado."],
              ["<strong>Indústria 4.0 / Digital</strong>", "Século XXI (Atual)", "Automação, IA, robótica e <strong>plataformização</strong> (apps, trabalho remoto e autônomo).", "<strong>Desemprego estrutural</strong> e <strong>uberização</strong>."]
            ]
          },
          {
            title: "Esquema Visual: Do Fordismo à Era Digital (Acumulação Flexível)",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<div style='text-align:center; padding:8px 0;'><svg viewBox='0 0 660 115' style='width:100%; max-width:640px; height:auto; font-family:sans-serif;'><rect x='8' y='20' width='140' height='74' rx='10' fill='#F3EFFB' stroke='#7E5AA6' stroke-width='2'/><text x='78' y='46' text-anchor='middle' font-size='12' font-weight='bold' fill='#3B2E5A'>TAYLOR / FORD</text><text x='78' y='64' text-anchor='middle' font-size='10' fill='#444'>Massa &amp; Estoque</text><text x='78' y='80' text-anchor='middle' font-size='10' fill='#666'>Tarefa repetitiva</text><text x='163' y='61' text-anchor='middle' font-size='18' font-weight='bold' fill='#777'>→</text><rect x='178' y='20' width='140' height='74' rx='10' fill='#EBF5FB' stroke='#3A7CA5' stroke-width='2'/><text x='248' y='46' text-anchor='middle' font-size='12' font-weight='bold' fill='#1B4965'>TOYOTISMO</text><text x='248' y='64' text-anchor='middle' font-size='10' fill='#444'>Just in Time</text><text x='248' y='80' text-anchor='middle' font-size='10' fill='#666'>Polivalência</text><text x='333' y='61' text-anchor='middle' font-size='18' font-weight='bold' fill='#777'>→</text><rect x='348' y='20' width='140' height='74' rx='10' fill='#EBF9F1' stroke='#2E7D5B' stroke-width='2'/><text x='418' y='46' text-anchor='middle' font-size='12' font-weight='bold' fill='#1B523B'>VOLVISMO</text><text x='418' y='64' text-anchor='middle' font-size='10' fill='#444'>Autonomia</text><text x='418' y='80' text-anchor='middle' font-size='10' fill='#666'>Qualidade de vida</text><text x='503' y='61' text-anchor='middle' font-size='18' font-weight='bold' fill='#777'>→</text><rect x='518' y='20' width='134' height='74' rx='10' fill='#FFF3E0' stroke='#D9822B' stroke-width='2'/><text x='585' y='46' text-anchor='middle' font-size='12' font-weight='bold' fill='#8A4B08'>INDÚSTRIA 4.0</text><text x='585' y='64' text-anchor='middle' font-size='10' fill='#444'>IA &amp; Plataformas</text><text x='585' y='80' text-anchor='middle' font-size='10' fill='#666'>Uberização</text></svg></div>"
            ]
          },
          {
            title: "Emprego, Desemprego & Precarização no Brasil",
            tone: "tone-amber",
            items: [
              "<strong>Tipos de Desemprego:</strong> <em>Friccional</em> (transição entre empregos), <em>Cíclico/Conjuntural</em> (crises econômicas), <strong>Estrutural</strong> (substituição por máquinas/IA) e <em>Disfarçado</em> (subemprego/informalidade).",
              "<strong>Precarização Contemporânea:</strong> Perda de vínculos formais e proteção (CLT) via terceirização, <em>pejotização</em> e <strong>uberização</strong> (<em>gig economy</em> — entregadores e motoristas de apps sem direitos trabalhistas).",
              "<strong>Trabalho Análogo à Escravidão (Art. 149 do Código Penal):</strong> Condições degradantes, jornadas exaustivas, restrição de liberdade ou servidão por dívida — combatido por fiscalização e pela <em>Lista Suja</em>."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Enquanto o Fordismo baseava-se na produção em massa de mercadorias padronizadas e grandes estoques, o Toyotismo (acumulação flexível) consolidou-se a partir dos anos 1970 priorizando:<br>a) a eliminação de tecnologias digitais nas fábricas.<br>b) a produção sob demanda (just in time), estoques mínimos e trabalhadores polivalentes.<br>c) a ampliação de estoques gigantescos para baratear custos.<br>d) a substituição do trabalho assalariado pelo sistema feudal.<br>e) a fixação rígida de cada operário em uma única tarefa repetitiva.",
          answer: "b) a produção sob demanda (just in time), estoques mínimos e trabalhadores polivalentes.",
          steps: "<strong>1. Comparar Fordismo × Toyotismo:</strong><br>O Toyotismo rompe com a rigidez fordista: produz conforme a demanda (<em>just in time</em>), reduz desperdícios e exige operários multifuncionais (polivalentes).<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo ENEM) A substituição crescente de caixas de supermercado, operadores de telemarketing e operários fabris por sistemas automatizados e Inteligência Artificial exemplifica qual tipo de desemprego?<br>a) Friccional. | b) Sazonal. | c) Estrutural. | d) Cíclico temporário. | e) Voluntário.",
          answer: "c) Estrutural.",
          steps: "<strong>1. Diferenciar desemprego conjuntural e estrutural:</strong><br>Crises econômicas geram desemprego cíclico/conjuntural; já a eliminação definitiva de postos por avanços tecnológicos e automação define o <strong>desemprego estrutural</strong>.<br><br><strong>Gabarito: C</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença entre Trabalho e Emprego na Sociologia?",
          highlight: "Trabalho é toda atividade humana transformadora; Emprego é o trabalho remunerado e regulamentado (formal)",
          explanation: "A palavra 'trabalho' vem do latim tripalium (instrumento de tortura); o emprego formal garante direitos trabalhistas e previdenciários."
        },
        {
          front: "O que significa o fenômeno da 'uberização' (Gig Economy)?",
          highlight: "Trabalho mediado por plataformas digitais, com autonomia aparente, mas sem vínculos ou garantias trabalhistas",
          explanation: "Representa uma forma contemporânea de flexibilização e precarização das relações de trabalho."
        },
        {
          front: "O que caracteriza o modelo produtivo do Volvismo (Suécia)?",
          highlight: "Grupos semiautônomos, qualificação e foco na qualidade de vida para reduzir a alienação",
          explanation: "Diferencia-se do Taylorismo/Fordismo ao integrar planejamento e execução, dando mais participação ao operário."
        },
        {
          front: "O que caracteriza o crime de trabalho análogo à escravidão no Brasil (Art. 149 do Código Penal)?",
          highlight: "Condições degradantes, jornada exaustiva, trabalho forçado ou servidão por dívida",
          explanation: "Não exige correntes físicas — como aponta Bauman, a escravidão moderna frequentemente prende pela necessidade e vulnerabilidade."
        }
      ],
      fillblanks: [
        {
          type: "Modelos de Produção",
          template: "Enquanto o ___ priorizava a linha de montagem com produção padronizada e grandes estoques, o ___ introduziu a produção flexível sob demanda conhecida como ___.",
          answers: ["Fordismo", "Toyotismo", "just in time"],
          distractors: ["Mercantilismo", "Feudalismo", "five dollars day"],
          explanation: "O Toyotismo (pós-fordismo) buscou eliminar desperdícios produzindo apenas o necessário, na hora certa (just in time)."
        },
        {
          type: "Desemprego e Tecnologia",
          template: "A perda permanente de postos de trabalho causada pela automação e pela Inteligência Artificial caracteriza o desemprego ___, enquanto o trabalho sem vínculo formal por aplicativos é chamado de ___.",
          answers: ["estrutural", "uberização"],
          distractors: ["friccional", "fordismo", "solidariedade mecânica"],
          explanation: "O desemprego estrutural decorre de mudanças tecnológicas; a uberização reflete a precarização na economia digital."
        }
      ]
    },
    {
      id: "soc-poder-estado-cidadania",
      title: "Poder, Estado, Direitos Humanos e Constituição de 1988",
      mindmap: {
        rootTitle: "Estado, Cidadania & Direitos Humanos",
        rootSub: "Conceitos de Ciência Política, gerações de Direitos Humanos, Totalitarismo e a estrutura da Constituição Cidadã de 1988",
        nodes: [
          {
            title: "Direitos Humanos & Suas 4 Gerações",
            tone: "tone-emerald",
            fullWidth: true,
            items: [
              "<strong>Características Essenciais:</strong> Universais, inalienáveis, imprescritíveis, indivisíveis, interdependentes, irrenunciáveis e históricos. Marco global: <strong>Declaração Universal dos Direitos Humanos (ONU, 1948)</strong>."
            ],
            table: [
              ["Geração", "Enfoque / Direitos", "Papel do Estado & Contexto"],
              ["<strong>1ª Geração</strong>", "Direitos <strong>civis e políticos</strong> (liberdade, voto, propriedade).", "Não interferir (Estado Liberal — Iluminismo, sécs. XVII–XVIII)."],
              ["<strong>2ª Geração</strong>", "Direitos <strong>sociais, econômicos e culturais</strong> (saúde, educação, trabalho).", "Intervir e promover igualdade (Estado Social — sécs. XIX–XX)."],
              ["<strong>3ª Geração</strong>", "Direitos <strong>difusos e coletivos</strong> (meio ambiente, paz, desenvolvimento).", "Cooperação internacional e solidariedade (Globalização)."],
              ["<strong>4ª Geração</strong>", "<strong>Bioética, tecnologia e privacidade digital</strong> (dados, genética).", "Regulação ética e proteção na Era Digital (séc. XXI)."]
            ]
          },
          {
            title: "Estado, Governo, Sistemas e Regimes Políticos",
            tone: "tone-indigo",
            items: [
              "<strong>Estado × Governo:</strong> O <strong>Estado</strong> é permanente (instituições, território, povo e soberania — para Weber, detém o <em>monopólio legítimo da violência</em>); o <strong>Governo</strong> é transitório.",
              "<strong>Povo × Nação × População:</strong> <em>Povo</em> (critério jurídico-político: cidadãos); <em>Nação</em> (laços culturais/históricos); <em>População</em> (todos os habitantes de um território).",
              "<strong>Classificações:</strong><br>• <em>Forma de Estado:</em> Unitário (França) × <strong>Federativo</strong> (Brasil, EUA).<br>• <em>Forma de Governo:</em> Monarquia × <strong>República</strong>.<br>• <em>Sistema de Governo:</em> <strong>Presidencialismo</strong> × Parlamentarismo × Semipresidencialismo.<br>• <em>Regime Político:</em> <strong>Democracia</strong> × Autoritarismo × <strong>Totalitarismo</strong> (Hannah Arendt: ideologia única, terror sistemático e destruição da esfera pública)."
            ]
          },
          {
            title: "Constituição de 1988 & Sistema Político Brasileiro",
            tone: "tone-amber",
            items: [
              "<strong>Constituição Cidadã (05/10/1988):</strong> Promulgada, escrita, dogmática, rígida e analítica. Consolidou a redemocratização pós-ditadura, criou o <strong>SUS</strong> e garantiu direitos sociais, indígenas e quilombolas.",
              "<strong>Cláusulas Pétreas (Não podem ser abolidas):</strong> Forma federativa de Estado; voto direto, secreto, universal e periódico; separação dos 3 Poderes; direitos e garantias individuais.",
              "<strong>Participação Popular Direta:</strong> <strong>Plebiscito</strong> (consulta <em>prévia</em> à lei), <strong>Referendo</strong> (consulta <em>posterior</em> à lei) e <strong>Iniciativa Popular</strong> (cidadãos propõem projeto de lei, como a Lei da Ficha Limpa)."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) A Constituição Federal de 1988 prevê instrumentos de democracia semidireta no Brasil. A diferença fundamental entre o plebiscito e o referendo consiste no fato de que:<br>a) o plebiscito é convocado antes da elaboração da lei ou decisão, enquanto o referendo consulta a população após o ato legislativo já aprovado.<br>b) ambos só podem ser usados em regimes totalitários.<br>c) o referendo permite alterar cláusulas pétreas sem aprovação do Congresso.<br>d) o plebiscito é exclusivo para eleições municipais.<br>e) nenhum dos dois envolve o voto popular.",
          answer: "a) o plebiscito é convocado antes da elaboração da lei ou decisão, enquanto o referendo consulta a população após o ato legislativo já aprovado.",
          steps: "<strong>1. Macete de prova:</strong><br><strong>P</strong>lebiscito = <strong>P</strong>révio (ex.: 1993, forma e sistema de governo). <strong>R</strong>eferendo = <strong>R</strong>atificação posterior (ex.: 2005, Estatuto do Desarmamento).<br><br><strong>Gabarito: A</strong>"
        },
        {
          question: "(Estilo ENEM) Em 'Origens do Totalitarismo', Hannah Arendt diferencia os regimes totalitários do século XX (como o nazismo e o stalinismo) de ditaduras autoritárias tradicionais porque o totalitarismo:<br>a) preserva a pluralidade partidária e a liberdade de imprensa.<br>b) limita-se a cobrar impostos sem interferir na cultura ou na vida privada.<br>c) impõe uma ideologia única e usa propaganda e terror sistemático para controlar toda a vida pública e privada, destruindo a pluralidade política.<br>d) baseia-se na separação independente dos três poderes.<br>e) garante os direitos humanos de 1ª e 2ª geração.",
          answer: "c) impõe uma ideologia única e usa propaganda e terror sistemático para controlar toda a vida pública e privada, destruindo a pluralidade política.",
          steps: "<strong>1. Diferenciar Autoritarismo × Totalitarismo:</strong><br>No autoritarismo há restrição política, mas certa margem de vida privada; no <strong>totalitarismo</strong> (Arendt), o Estado busca controle total sobre o indivíduo e elimina a espontaneidade política.<br><br><strong>Gabarito: C</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença entre Direitos Humanos de 1ª Geração e de 2ª Geração?",
          highlight: "1ª = liberdade (civis e políticos); 2ª = igualdade (sociais, econômicos e culturais)",
          explanation: "A 1ª geração limita o Estado para garantir liberdades individuais; a 2ª exige atuação estatal em saúde, educação e trabalho."
        },
        {
          front: "Quais são as 4 Cláusulas Pétreas da Constituição Brasileira de 1988?",
          highlight: "Federação; Voto direto/secreto/universal/periódico; Separação dos Poderes; Direitos e garantias individuais",
          explanation: "Nem mesmo uma Emenda Constitucional pode abolir esses quatro pilares da democracia brasileira."
        },
        {
          front: "Como se define o modelo político brasileiro atual segundo a CF/88?",
          highlight: "República Federativa, Presidencialista e Democrática de Direito",
          explanation: "Forma de Estado = Federação; Forma de Governo = República; Sistema de Governo = Presidencialismo; Regime = Democracia."
        },
        {
          front: "Qual é a diferença entre Plebiscito e Referendo?",
          highlight: "Plebiscito = consulta prévia (antes da lei); Referendo = consulta posterior (depois da lei)",
          explanation: "Junto com a Iniciativa Popular de Leis, são os principais instrumentos de participação direta na CF/88."
        }
      ],
      fillblanks: [
        {
          type: "Constituição de 1988",
          template: "A Constituição de 1988 é classificada como ___ (votada por representantes do povo) e possui núcleos imutáveis chamados ___.",
          answers: ["promulgada", "cláusulas pétreas"],
          distractors: ["outorgada", "medidas provisórias", "regimes totalitários"],
          explanation: "Diferente das constituições outorgadas (impostas), a CF/88 foi promulgada pela Assembleia Constituinte."
        },
        {
          type: "Sistemas de Governo",
          template: "No ___, o presidente acumula as funções de Chefe de Estado e Chefe de Governo; já no ___, o Chefe de Governo é o primeiro-ministro escolhido pelo Parlamento.",
          answers: ["presidencialismo", "parlamentarismo"],
          distractors: ["unitarismo", "totalitarismo", "federalismo"],
          explanation: "O sistema de governo define a relação entre os Poderes Executivo e Legislativo."
        }
      ]
    },
    {
      id: "soc-brasil-interpretes",
      title: "Sociologia do Brasil: Intérpretes da Formação Nacional",
      mindmap: {
        rootTitle: "Pensamento Social Brasileiro",
        rootSub: "As grandes interpretações sobre identidade, herança colonial, racismo e Estado no Brasil — presença garantida no ENEM",
        nodes: [
          {
            title: "Os 5 Grandes Intérpretes do Brasil (Quadro Comparativo)",
            tone: "tone-indigo",
            fullWidth: true,
            table: [
              ["Autor e Obra Clássica", "Conceito / Tese Central", "Como Cai no ENEM"],
              ["<strong>Gilberto Freyre</strong><br><em>Casa-Grande &amp; Senzala</em> (1933)", "Valoriza a <strong>miscigenação</strong> (portugueses, indígenas e africanos) contra o racismo científico/eugenia.", "Crítica posterior: acusado de romantizar a escravidão e alimentar o <strong>mito da democracia racial</strong>."],
              ["<strong>Sérgio Buarque de Holanda</strong><br><em>Raízes do Brasil</em> (1936)", "<strong>Homem Cordial</strong>, personalismo e tipo ideal do <em>Aventureiro</em> (influência de Max Weber).", "<strong>Atenção:</strong> 'cordial' NÃO é apenas gentil — vem de <em>coração</em> (emoção acima da lei, misturando <strong>público e privado</strong> / patrimonialismo)."],
              ["<strong>Caio Prado Júnior</strong><br><em>Formação do Brasil Contemporâneo</em> (1942)", "<strong>Sentido da Colonização</strong> (análise marxista): colônia de exploração voltada ao mercado externo.", "Explica raízes da dependência econômica, latifúndio e desigualdade estrutural."],
              ["<strong>Florestan Fernandes</strong><br><em>A Integração do Negro na Sociedade de Classes</em>", "Pai da sociologia crítica brasileira; critica o <strong>mito da democracia racial</strong> e o capitalismo dependente.", "Mostra que a abolição formal não integrou o negro; defende educação pública e políticas contra o racismo estrutural."],
              ["<strong>Darcy Ribeiro</strong><br><em>O Povo Brasileiro</em> (1995)", "<strong>Transfiguração étnica</strong> e <strong>ninguendade</strong>: brasileiros surgem como um 'povo novo' e sincrético.", "Critica a democracia racial como apagamento cultural; defende a educação como chave de emancipação (criador da UnB e da LDB)."]
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Em 'Raízes do Brasil' (1936), Sérgio Buarque de Holanda cunhou o conceito de 'Homem Cordial' para analisar um traço marcante da sociabilidade brasileira herdado do período colonial. No texto do autor, essa expressão refere-se:<br>a) à bondade natural e à obediência rigorosa do brasileiro às leis impessoais.<br>b) ao predomínio das emoções e das relações pessoais sobre as normas impessoais do Estado, dificultando a separação entre o público e o privado.<br>c) à ausência de conflitos raciais durante a escravidão nos engenhos.<br>d) à ética protestante da poupança trazida pelos colonizadores ingleses.<br>e) à industrialização precoce das cidades brasileiras no século XVI.",
          answer: "b) ao predomínio das emoções e das relações pessoais sobre as normas impessoais do Estado, dificultando a separação entre o público e o privado.",
          steps: "<strong>1. Evitar a pegadinha clássica:</strong><br>'Cordial' deriva do latim <em>cordis</em> (coração). Indica agir pela afetividade (tanto carinho quanto raiva) e pelo personalismo, o que alimenta o patrimonialismo no Estado brasileiro.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo ENEM) Florestan Fernandes ficou conhecido por desmontar a tese da 'democracia racial' associada à leitura de Gilberto Freyre. Em sua análise sobre o pós-abolição no Brasil, Florestan demonstrou que:<br>a) a Lei Áurea garantiu imediatamente emprego formal e igualdade aos ex-escravizados.<br>b) a abolição foi apenas formal, deixando a população negra marginalizada na sociedade de classes e perpetuando o racismo estrutural.<br>c) a miscigenação eliminou totalmente o preconceito nas instituições brasileiras.<br>d) o Brasil desenvolveu um capitalismo totalmente autônomo e igualitário.<br>e) os movimentos sociais negros foram desnecessários para a conquista de direitos.",
          answer: "b) a abolição foi apenas formal, deixando a população negra marginalizada na sociedade de classes e perpetuando o racismo estrutural.",
          steps: "<strong>1. Conectar obra e tese:</strong><br>Em <em>A Integração do Negro na Sociedade de Classes</em>, Florestan mostra que sem políticas de inclusão (educação, terra, trabalho), a abolição manteve desigualdades raciais profundas.<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é o verdadeiro significado do conceito de 'Homem Cordial' em Sérgio Buarque de Holanda?",
          highlight: "Pessoa que age movida pelo coração (emoções/laços pessoais), confundindo o espaço público com o privado",
          explanation: "Não significa apenas 'educado' ou 'gentil', mas personalista — o que dificulta a impessoalidade das leis e instituições."
        },
        {
          front: "Qual foi o mérito e qual foi a principal crítica feita à obra 'Casa-Grande & Senzala' de Gilberto Freyre?",
          highlight: "Mérito: combateu o racismo científico valorizando a miscigenação; Crítica: suavizou a violência escravista (mito da democracia racial)",
          explanation: "Autores como Florestan Fernandes e Darcy Ribeiro criticaram a ideia de harmonia racial por mascarar o racismo estrutural."
        },
        {
          front: "O que Caio Prado Júnior chama de 'Sentido da Colonização'?",
          highlight: "A organização do Brasil como colônia de exploração voltada para atender interesses comerciais externos",
          explanation: "Para esse pensador marxista, a estrutura agroexportadora e escravista explica nossa dependência e concentração de terras."
        },
        {
          front: "O que significa 'ninguendade' na obra 'O Povo Brasileiro' de Darcy Ribeiro?",
          highlight: "O fato de mestiços (mamelucos/afro-brasileiros) não se verem mais como europeus, indígenas ou africanos, gerando um 'povo novo'",
          explanation: "A partir dessa transfiguração étnica, forma-se uma identidade brasileira singular e sincrética."
        }
      ],
      fillblanks: [
        {
          type: "Intérpretes do Brasil",
          template: "Enquanto Gilberto Freyre valorizou a miscigenação em 'Casa-Grande & Senzala', ___ criticou o mito da democracia racial em 'A Integração do Negro na Sociedade de Classes'.",
          answers: ["Florestan Fernandes"],
          distractors: ["Auguste Comte", "Max Weber", "Caio Prado Júnior"],
          explanation: "Florestan Fernandes é o principal crítico da ideia de democracia racial no pensamento sociológico brasileiro."
        },
        {
          type: "Raízes do Brasil",
          template: "Em 'Raízes do Brasil', Sérgio Buarque de Holanda apresentou o conceito de ___, ligado ao personalismo e à dificuldade histórica de separar a esfera ___ da privada.",
          answers: ["Homem Cordial", "pública"],
          distractors: ["Bom Selvagem", "religiosa", "econômica"],
          explanation: "O personalismo e o patrimonialismo fazem com que instituições públicas sejam tratadas como extensão da família."
        }
      ]
    },
    {
      id: "soc-cultura-bourdieu-educacao",
      title: "Cultura, Antropologia, Pierre Bourdieu e Educação",
      mindmap: {
        rootTitle: "Cultura, Poder Simbólico & Educação",
        rootSub: "Antropologia, Patrimônio Cultural, Etnocentrismo × Relativismo, teoria da reprodução de Bourdieu e pedagogia de Paulo Freire",
        nodes: [
          {
            title: "Cultura, Patrimônio & Antropologia",
            tone: "tone-lilac",
            items: [
              "<strong>Natureza × Cultura:</strong> A natureza é biológica e inata; a <strong>cultura</strong> é aprendida, variável e socialmente construída (para Edward Tylor, 'todo complexo de saberes, crenças e costumes'; para Clifford Geertz, 'teia de significados').",
              "<strong>Patrimônio Cultural:</strong> Protegido pelo <strong>IPHAN</strong> (Brasil) e reconhecido pela <strong>UNESCO</strong>.<br>• <em>Material:</em> prédios, igrejas, monumentos, centros históricos.<br>• <em>Imaterial:</em> festas populares, culinária, músicas, capoeira e saberes tradicionais.",
              "<strong>Etnocentrismo × Relativismo Cultural:</strong> O <em>etnocentrismo</em> (e o evolucionismo social do séc. XIX) julga outras culturas como 'inferiores' usando a própria como régua. Já o <strong>Relativismo Cultural</strong> (<strong>Franz Boas</strong>) compreende cada prática em seu próprio contexto, combatendo o racismo e valorizando a diversidade (Lévi-Strauss: todas as culturas têm lógica própria)."
            ]
          },
          {
            title: "Pierre Bourdieu: Habitus, Campo, Capitais & Violência Simbólica",
            tone: "tone-pink",
            items: [
              "<strong>Habitus:</strong> Disposições, gostos, fala e hábitos incorporados ao longo da vida social que nos fazem agir de certo modo e frequentemente <em>naturalizam desigualdades</em>.",
              "<strong>Campo & Capitais:</strong> A sociedade divide-se em <em>campos</em> (artístico, científico, escolar, político) onde agentes disputam posições usando 4 capitais: <strong>Econômico</strong> (renda/bens), <strong>Cultural</strong> (escolaridade/saberes), <strong>Social</strong> (rede de contatos) e <strong>Simbólico</strong> (prestígio).",
              "<strong>Violência Simbólica & Reprodução Social:</strong> Dominação sutil e não física em que os dominados aceitam hierarquias como 'naturais'. Na escola, a falsa meritocracia transforma <strong>capital cultural herdado</strong> em 'mérito individual', reproduzindo desigualdades."
            ]
          },
          {
            title: "Sociologia da Educação & Paulo Freire",
            tone: "tone-emerald",
            items: [
              "<strong>Olhares sobre a Escola:</strong> <em>Durkheim</em> (socialização moral e coesão), <em>Althusser</em> (Aparelho Ideológico do Estado), <em>Bourdieu</em> (reprodução de desigualdades via capital cultural).",
              "<strong>Paulo Freire (Pedagogia Crítica):</strong><br>• <em>Crítica à Educação Bancária:</em> trata o aluno como 'recipiente vazio' onde o professor apenas deposita informações, gerando passividade.<br>• <em>Educação Libertadora:</em> processo <strong>dialógico</strong> que parte da realidade do estudante para formar consciência crítica e cidadania ativa."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Quando um estudante de classe média alta obtém ótimo desempenho em vestibulares por ter crescido cercado de livros, museus e norma culta em casa, e o sistema escolar atribui esse sucesso exclusivamente ao 'esforço individual', ocorre, segundo Pierre Bourdieu:<br>a) solidariedade mecânica.<br>b) reprodução social e violência simbólica, convertendo capital cultural herdado em mérito individual.<br>c) relativismo cultural antropológico.<br>d) educação libertadora freireana.<br>e) desencantamento do mundo.",
          answer: "b) reprodução social e violência simbólica, convertendo capital cultural herdado em mérito individual.",
          steps: "<strong>1. Identificar os conceitos de Bourdieu:</strong><br>A escola exige uma cultura dominante que a elite já traz de casa (<strong>capital cultural</strong>), mascarando a desigualdade sob a aparência de mérito (<strong>violência simbólica</strong>).<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo ENEM) Ao criticar o modelo que denominou 'educação bancária', o educador brasileiro Paulo Freire propôs em seu lugar uma prática pedagógica fundamentada no(a):<br>a) memorização mecânica de conteúdos desconectados da vida cotidiana.<br>b) silenciamento dos estudantes diante da autoridade inquestionável do professor.<br>c) diálogo participativo que valoriza os saberes prévios do educando para desenvolver consciência crítica e transformação social.<br>d) exclusão de temas sociais e políticos da sala de aula.<br>e) substituição da escola pública pelo ensino estritamente privado.",
          answer: "c) diálogo participativo que valoriza os saberes prévios do educando para desenvolver consciência crítica e transformação social.",
          steps: "<strong>1. Contrastar os modelos em Paulo Freire:</strong><br>Educação bancária = depósito passivo de informações; Educação libertadora/problematizadora = diálogo, leitura de mundo e autonomia crítica.<br><br><strong>Gabarito: C</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença entre Patrimônio Cultural Material e Imaterial?",
          highlight: "Material = bens físicos (prédios, igrejas, centros históricos); Imaterial = saberes, festas, culinária e danças",
          explanation: "No Brasil, ambos são protegidos pelo IPHAN para preservar a memória coletiva e a diversidade."
        },
        {
          front: "Qual é a diferença entre Etnocentrismo e Relativismo Cultural (Franz Boas)?",
          highlight: "Etnocentrismo julga outras culturas pela própria (hierarquia); Relativismo compreende cada cultura em seu contexto",
          explanation: "O relativismo cultural combate o preconceito e o evolucionismo social do século XIX."
        },
        {
          front: "O que é Violência Simbólica na teoria de Pierre Bourdieu?",
          highlight: "Dominação sutil e não física em que os dominados interiorizam e naturalizam as hierarquias sociais",
          explanation: "Manifesta-se na linguagem, na mídia, em estigmas e na própria ideologia da meritocracia escolar."
        },
        {
          front: "O que Paulo Freire critica ao usar a expressão 'educação bancária'?",
          highlight: "O ensino vertical que trata o aluno como um depósito vazio e passivo de informações",
          explanation: "Como alternativa, defende a educação libertadora e dialógica voltada à consciência crítica."
        }
      ],
      fillblanks: [
        {
          type: "Antropologia (Cultura)",
          template: "Enquanto o ___ julga culturas diferentes como atrasadas usando a própria como padrão, o ___ proposto por Franz Boas defende compreendê-las a partir de seu próprio contexto.",
          answers: ["etnocentrismo", "relativismo cultural"],
          distractors: ["darwinismo social", "positivismo", "patrimonialismo"],
          explanation: "O relativismo cultural rompe com o eurocentrismo e reconhece que não há culturas superiores ou inferiores."
        },
        {
          type: "Pierre Bourdieu",
          template: "Na sociologia de Pierre Bourdieu, o conjunto de disposições e gostos incorporados socialmente chama-se ___, enquanto os saberes e títulos escolares compõem o ___.",
          answers: ["habitus", "capital cultural"],
          distractors: ["fato social", "capital financeiro", "educação bancária"],
          explanation: "Habitus e capital cultural explicam como as desigualdades sociais se reproduzem de forma aparentemente natural."
        }
      ]
    },
    {
      id: "soc-desigualdades-movimentos",
      title: "Desigualdades, Violência, Raça, Gênero e Movimentos Sociais",
      mindmap: {
        rootTitle: "Desigualdades & Lutas por Direitos",
        rootSub: "Estratificação, tipos de violência, racismo estrutural, feminismo interseccional, movimentos sociais, questão agrária e indígena",
        nodes: [
          {
            title: "Desigualdades Sociais & Violência",
            tone: "tone-amber",
            items: [
              "<strong>Desigualdade Social:</strong> Diferença só vira desigualdade quando gera <strong>hierarquia e exclusão</strong>. Medida pelo <strong>Coeficiente de Gini</strong> (0 = igualdade total; 1 = desigualdade máxima). Explicações: <em>Marx</em> (posição na produção), <em>Weber</em> (renda + status + poder) e <em>Rousseau</em> (propriedade privada).",
              "<strong>Tipos de Violência:</strong> <em>Física</em> (agressões), <em>Psicológica</em> (assédio/humilhação), <strong>Estrutural</strong> (pobreza e falta de direitos — Johan Galtung) e <strong>Simbólica</strong> (estigmas/preconceitos — Bourdieu).",
              "<strong>Segurança & Justiça Restaurativa:</strong> O Brasil sofre com seletividade penal e altos homicídios entre jovens negros. A <em>Justiça Restaurativa</em> propõe diálogo, responsabilização e reparação de danos junto à comunidade."
            ]
          },
          {
            title: "Racismo Estrutural & Questões de Gênero (Feminismo)",
            tone: "tone-pink",
            items: [
              "<strong>Preconceito × Discriminação × Racismo:</strong> <em>Preconceito</em> (julgamento prévio); <em>Discriminação</em> (ato de exclusão); <strong>Racismo Estrutural</strong> (sistema enraizado nas instituições que reproduz desigualdades históricas da escravidão). Manifestações atuais: racismo recreativo, religioso e algorítmico. Políticas: <strong>cotas raciais</strong> e <strong>Lei 10.639/2003</strong>.",
              "<strong>Patriarcalismo & Gênero:</strong> <em>Sexo</em> é biológico; <strong>Gênero</strong> é construção social (Simone de Beauvoir: <em>'Ninguém nasce mulher: torna-se mulher'</em>).",
              "<strong>Ondas do Feminismo:</strong> 1ª Onda (voto/igualdade jurídica — no Brasil, 1932) → 2ª Onda (direitos reprodutivos e trabalho) → 3ª Onda / <strong>Feminismo Interseccional</strong> (Kimberlé Crenshaw, Angela Davis, Lélia Gonzalez, Djamila Ribeiro: cruzamento de gênero, raça e classe). Marcos legais: <em>Lei Maria da Penha (2006)</em> e <em>Lei do Feminicídio (2015)</em>."
            ]
          },
          {
            title: "Movimentos Sociais, Questão Agrária & Questão Indígena",
            tone: "tone-emerald",
            items: [
              "<strong>Movimentos Sociais:</strong> Ações coletivas organizadas por direitos e cidadania. Podem ser <em>Clássicos</em> (sindicatos/operários) ou <em>Novos</em> (feminismo, ambientalismo, LGBTQIAPN+); <em>Estruturais</em> (longo prazo, ex.: MST, Movimento Negro) ou <em>Conjunturais</em> (pontuais, ex.: Diretas Já, Caras Pintadas).",
              "<strong>Questão Agrária no Brasil:</strong> Herança das Sesmarias (1530) e da <strong>Lei de Terras (1850)</strong> (terra só por compra, barrando ex-escravizados e pobres). Alta concentração fundiária motivou as Ligas Camponesas e o <strong>MST</strong> (luta pela reforma agrária, função social da terra — Art. 184 CF/88 — e agroecologia).",
              "<strong>Questão Indígena:</strong> Mais de 300 povos e 270 línguas. Os <strong>Arts. 231 e 232 da CF/88</strong> garantem o direito originário às terras tradicionais (contra a tese restritiva do <em>Marco Temporal</em>). Protagonismo ambiental e político (APIB, Davi Kopenawa, Ailton Krenak: <em>'Não há humanidade sem natureza'</em>)."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) O conceito de 'interseccionalidade', sistematizado por Kimberlé Crenshaw e amplamente debatido por pensadoras como Angela Davis e Lélia Gonzalez, contribui para a análise sociológica ao demonstrar que:<br>a) todas as mulheres sofrem exatamente o mesmo tipo de desigualdade, independentemente de raça ou classe.<br>b) diferentes sistemas de opressão — como gênero, raça e classe social — cruzam-se e potencializam vulnerabilidades específicas, como a vivida por mulheres negras.<br>c) a desigualdade de gênero é determinada exclusivamente por fatores biológicos.<br>d) o direito ao voto feminino em 1932 eliminou o patriarcalismo no Brasil.<br>e) questões raciais e econômicas devem ser analisadas de forma totalmente isolada.",
          answer: "b) diferentes sistemas de opressão — como gênero, raça e classe social — cruzam-se e potencializam vulnerabilidades específicas, como a vivida por mulheres negras.",
          steps: "<strong>1. Recordar o conceito de Interseccionalidade:</strong><br>Trata-se do cruzamento (interseção) de marcadores sociais (raça, gênero, classe, sexualidade) que produzem desigualdades sobrepostas.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo ENEM) Promulgada em 1850, no mesmo ano do fim do tráfico transatlântico de escravizados, a Lei de Terras teve como principal efeito histórico na estrutura agrária brasileira:<br>a) distribuir gratuitamente lotes agrícolas para ex-escravizados e imigrantes pobres.<br>b) estabelecer a compra como única forma legal de acesso à terra, dificultando o acesso de libertos e trabalhadores pobres e consolidando a concentração fundiária.<br>c) implantar a reforma agrária imediata em todo o Nordeste.<br>d) devolver integralmente as terras demarcadas aos povos indígenas.<br>e) extinguir o latifúndio monocultor de exportação.",
          answer: "b) estabelecer a compra como única forma legal de acesso à terra, dificultando o acesso de libertos e trabalhadores pobres e consolidando a concentração fundiária.",
          steps: "<strong>1. Conectar Lei de Terras (1850) e questão agrária:</strong><br>Ao impedir a posse gratuita e exigir pagamento elevado pela terra, a lei manteve o latifúndio nas mãos das elites e forçou pobres e imigrantes a venderem sua mão de obra.<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "O que mede o Coeficiente de Gini e como interpretar seus valores?",
          highlight: "Mede a desigualdade social/de renda: varia de 0 (igualdade perfeita) a 1 (desigualdade máxima)",
          explanation: "Quanto mais próximo de 1, maior a concentração de renda e a desigualdade de um país."
        },
        {
          front: "Qual é a diferença entre Movimentos Sociais Estruturais e Conjunturais?",
          highlight: "Estruturais = causas de longo prazo (MST, feminismo); Conjunturais = demandas pontuais/rápidas (Diretas Já, Caras Pintadas)",
          explanation: "Ambos ampliam a democracia e pressionam o Estado por direitos e participação."
        },
        {
          front: "O que significa a frase de Simone de Beauvoir: 'Ninguém nasce mulher: torna-se mulher'?",
          highlight: "Mostra que o gênero é uma construção social e cultural, e não um destino biológico",
          explanation: "Os papéis atribuídos a homens e mulheres são aprendidos e historicamente modificáveis."
        },
        {
          front: "O que garantem os artigos 231 e 232 da Constituição de 1988 aos povos indígenas?",
          highlight: "O reconhecimento de sua organização social, culturas e do direito originário às terras tradicionais",
          explanation: "A demarcação de Terras Indígenas também é fundamental para a preservação ambiental e o combate ao desmatamento."
        }
      ],
      fillblanks: [
        {
          type: "Feminismo e Raça",
          template: "O feminismo ___ analisa como opressões de gênero, raça e classe se sobrepõem; já o ___ refere-se à desigualdade racial enraizada nas instituições sociais.",
          answers: ["interseccional", "racismo estrutural"],
          distractors: ["positivista", "etnocentrismo", "relativismo"],
          explanation: "A interseccionalidade (Crenshaw) e o racismo estrutural são conceitos centrais nas provas de Ciências Humanas."
        },
        {
          type: "Questão Agrária",
          template: "No Brasil, a concentração de terras foi reforçada em 1850 pela ___, que tornou a compra o único meio de acesso à propriedade, estimulando séculos depois a luta do ___ pela reforma agrária.",
          answers: ["Lei de Terras", "MST"],
          distractors: ["Lei Áurea", "IPHAN", "SUS"],
          explanation: "A Lei de Terras restringiu o acesso dos mais pobres à terra; o MST luta pela efetivação da função social da propriedade."
        }
      ]
    },
    {
      id: "soc-temas-contemporaneos",
      title: "Temas Contemporâneos: LGBTQIAPN+, Ambiente, Religião e Cidades",
      mindmap: {
        rootTitle: "Sociologia Contemporânea",
        rootSub: "Diversidade sexual e de gênero, sociedade de risco e justiça ambiental, sociologia da religião e vida nas metrópoles",
        nodes: [
          {
            title: "Movimento LGBTQIAPN+ (História, Conquistas & Desafios)",
            tone: "tone-pink",
            items: [
              "<strong>Marcos Históricos:</strong> Revolta de <strong>Stonewall (EUA, 1969)</strong>; no Brasil, fundação do <em>Grupo Somos (1978)</em> e retirada da homossexualidade da lista de doenças pelo CFM (1985).",
              "<strong>Conquistas Legais no Brasil:</strong> Reconhecimento da união estável homoafetiva (STF, 2011), casamento civil igualitário (2013), direito ao nome social e retificação de registro (STF, 2018) e <strong>criminalização da homofobia e transfobia</strong> equiparadas ao racismo (STF, 2019).",
              "<strong>Desafios:</strong> Combate à violência letal (o Brasil lidera mortes de pessoas trans), exclusão no mercado formal e promoção de políticas inclusivas na saúde e na escola."
            ]
          },
          {
            title: "Questão Ambiental & Sociedade de Risco",
            tone: "tone-emerald",
            items: [
              "<strong>Preservacionismo × Conservacionismo:</strong> <em>Preservacionismo</em> defende áreas intocadas sem ação humana (parques/reservas); <em>Conservacionismo</em> defende o uso racional e sustentável dos recursos (ex.: Reservas Extrativistas defendidas por <strong>Chico Mendes</strong>).",
              "<strong>Conceitos-Chave do ENEM:</strong><br>• <strong>Desenvolvimento Sustentável</strong> (Relatório Brundtland, 1987): suprir o presente sem comprometer gerações futuras.<br>• <strong>Sociedade de Risco (Ulrich Beck):</strong> o próprio progresso industrial gera riscos globais imprevisíveis (mudanças climáticas, desastres nucleares/ambientais).<br>• <strong>Justiça Ambiental:</strong> denuncia que populações pobres, indígenas, quilombolas e periféricas sofrem desproporcionalmente os danos ambientais.",
              "<strong>Conferências:</strong> Estocolmo (1972) → Rio-92 (Agenda 21) → Rio+20 (2012) → Acordo de Paris (2015, redução de CO₂)."
            ]
          },
          {
            title: "Sociologia da Religião & Laicidade",
            tone: "tone-lilac",
            items: [
              "<strong>Os 3 Clássicos sobre a Religião:</strong> <em>Durkheim</em> (fato social que gera coesão e solidariedade); <em>Marx</em> ('ópio do povo' — ideologia que alivia a dor, mas conforma diante da exploração); <em>Weber</em> (fator de mudança econômica e racionalização — Ética Protestante).",
              "<strong>Brasil — Estado Laico e Diverso:</strong> A CF/88 garante separação entre Estado e Igreja e liberdade de crença (ou de não crer). Desafio atual: combater a <strong>intolerância religiosa</strong>, especialmente contra religiões de matriz africana (Candomblé e Umbanda)."
            ]
          },
          {
            title: "Sociologia Urbana: Segregação & Atitude Blasé",
            tone: "tone-amber",
            items: [
              "<strong>Urbanização Brasileira:</strong> Acelerada a partir de 1950 pelo êxodo rural (hoje >85% da população é urbana), gerando crescimento desordenado, favelização, déficit habitacional e <strong>segregação socioespacial</strong> (contraste centro × periferia).",
              "<strong>Atitude Blasé (Georg Simmel):</strong> Postura de indiferença e distanciamento emocional típica das metrópoles — funciona como defesa psicológica diante do excesso de estímulos e do ritmo acelerado.",
              "<strong>Cidades Inclusivas × Arquitetura Hostil:</strong> Oposição entre planejamento democrático (mobilidade verde, moradia, cultura urbana como grafite e hip-hop) e obstáculos físicos instalados para afastar pessoas em situação de rua (<em>arquitetura hostil</em>)."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Quando bairros periféricos, comunidades ribeirinhas e populações de baixa renda ficam desproporcionalmente expostos a enchentes, falta de saneamento básico e poluição industrial, a Sociologia identifica uma violação do princípio da:<br>a) solidariedade mecânica.<br>b) justiça ambiental (injustiça/racismo ambiental).<br>c) arquitetura hostil.<br>d) atitude blasé.<br>e) laicidade estatal.",
          answer: "b) justiça ambiental (injustiça/racismo ambiental).",
          steps: "<strong>1. Identificar o conceito socioambiental:</strong><br>A <strong>justiça ambiental</strong> denuncia que os custos ecológicos do modelo produtivo não atingem a todos igualmente, recaindo com mais força sobre grupos vulneráveis.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo ENEM) Em grandes metrópoles, moradores passam diariamente por centenas de pessoas sem estabelecer contato visual ou reação emocional diante de estímulos intensos. Na Sociologia Urbana, esse comportamento de aparente indiferença — entendido como mecanismo de defesa psicológica frente ao ritmo acelerado — é chamado de:<br>a) anomia jurídica. | b) atitude blasé. | c) consciência de classe. | d) etnocentrismo. | e) preservacionismo.",
          answer: "b) atitude blasé.",
          steps: "<strong>1. Recordar o conceito clássico da Sociologia Urbana:</strong><br>A <strong>atitude blasé</strong> descreve o distanciamento emocional desenvolvido pelo habitante das grandes cidades para suportar o excesso de estímulos urbanos.<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença entre Preservacionismo e Conservacionismo ambiental?",
          highlight: "Preservacionismo = natureza intocada; Conservacionismo = uso racional e sustentável dos recursos",
          explanation: "Parques de proteção integral seguem lógica preservacionista; Reservas Extrativistas (Chico Mendes) seguem lógica conservacionista."
        },
        {
          front: "O que significa 'Sociedade de Risco', conceito formulado por Ulrich Beck?",
          highlight: "Ideia de que o próprio desenvolvimento tecnológico e industrial cria riscos globais (climáticos, nucleares, ambientais)",
          explanation: "Diferente de desastres naturais antigos, esses riscos são produzidos pela própria modernidade."
        },
        {
          front: "Como Durkheim, Marx e Weber interpretam a religião na Sociologia?",
          highlight: "Durkheim = coesão social; Marx = ideologia ('ópio do povo'); Weber = motor cultural/econômico",
          explanation: "A Sociologia não julga a verdade das crenças, mas estuda sua função e impacto na vida coletiva."
        },
        {
          front: "O que é 'arquitetura hostil' nos estudos de Sociologia Urbana?",
          highlight: "Elementos urbanos (como pinos ou divisórias em bancos) instalados para impedir a permanência de pessoas em situação de rua",
          explanation: "Expressa a exclusão socioespacial e opõe-se ao ideal de cidades democráticas e inclusivas."
        }
      ],
      fillblanks: [
        {
          type: "Questão Ambiental",
          template: "Enquanto o ___ defende a proteção integral da natureza sem interferência humana, o ___ propõe o uso racional e sustentável dos recursos naturais.",
          answers: ["preservacionismo", "conservacionismo"],
          distractors: ["positivismo", "etnocentrismo", "patrimonialismo"],
          explanation: "Preservar = manter intocado; Conservar = manejar de forma sustentável."
        },
        {
          type: "Sociologia Urbana e Religião",
          template: "Nas grandes metrópoles, o distanciamento emocional frente ao ritmo acelerado caracteriza a ___; já no campo religioso, o Brasil é um Estado ___, garantindo liberdade de crença a todos.",
          answers: ["atitude blasé", "laico"],
          distractors: ["anomia", "teocrático", "unitário"],
          explanation: "Atitude blasé explica a frieza cotidiana nas metrópoles; Estado laico assegura neutralidade estatal e respeito a todas as religiões."
        }
      ]
    }
  ]
});
