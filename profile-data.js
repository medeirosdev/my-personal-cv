// Profile tabs (LinkedIn content) — edit this file to update the "Profile" panel, then commit and push.
//
// Any text field can be a plain string (same in both languages) or { en: '...', pt: '...' }.
//
// Tab:   { id, label, groups: [ { heading?, layout: 'list' | 'grid', items: [ ... ] } ] }
// Item fields (all optional except title):
//   title        main line
//   org          organization / issuer
//   start, end   'YYYY-MM' (or 'YYYY-MM-DD' / 'YYYY'); end: 'present' for ongoing
//   date         single date, same formats as start
//   location     free text
//   badge        highlighted pill, e.g. a placement ("1st place")
//   score        shown as "Score: ..." (test scores)
//   credential   credential ID, shown in monospace
//   text         description paragraph
//   tags         list of short labels (skills / tech)
//   links        [ { label, url } ]
//   roles        several positions at the same org: [ { title, start, end, text, tags } ]
//                (when present, the item's title is the org name)
window.PROFILE_TABS = [
  // ---------------------------------------------------------------- Experience
  {
    id: 'experience',
    label: { en: 'Experience', pt: 'Experiência' },
    groups: [{
      layout: 'list',
      items: [
        {
          title: { en: 'CNPEM — Brazilian Center for Research in Energy and Materials', pt: 'CNPEM — Centro Nacional de Pesquisa em Energia e Materiais' },
          location: 'Campinas, SP',
          roles: [{
            title: { en: 'Research Fellow — Synchrotron Light Laboratory (LNLS) | C.S & Optical Interferometry', pt: 'Pesquisador Bolsista — Laboratório Nacional de Luz Síncrotron (LNLS) | C.S & Interferometria Óptica' },
            start: '2026-05', end: 'present',
          }],
        },
        {
          title: 'Universidad de los Andes — Colombia',
          location: { en: 'Colombia', pt: 'Colômbia' },
          roles: [{
            title: { en: 'Research Internships (VRI) Program — Hemispheric University Consortium (HUC)', pt: 'Programa de Estágios de Pesquisa (VRI) — Hemispheric University Consortium (HUC)' },
            start: '2026-09', end: 'present',
            text: {
              en: 'Project: task-specific machine learning vs. commercial LLMs for labor-force classification in developing countries, with Prof. Dr. Minoru Higa.',
              pt: 'Projeto: machine learning específico para a tarefa vs. LLMs comerciais na classificação da força de trabalho em países em desenvolvimento, com o Prof. Dr. Minoru Higa.',
            },
            tags: ['Machine Learning', 'LLMs'],
          }],
        },
        {
          title: 'Google',
          roles: [{ title: 'Google Student Ambassador', start: '2026-08', end: 'present' }],
        },
        {
          title: 'Recod.ai — UNICAMP',
          location: 'Campinas, SP',
          roles: [{
            title: { en: 'Undergraduate Research Intern', pt: 'Estagiário de Iniciação Científica' },
            start: '2025-12', end: 'present',
            text: {
              en: 'Research and development at the Recod.ai lab (Artificial Intelligence and Digital Forensics). My work sits at the intersection of software engineering and computer vision, tackling challenges in scientific integrity.',
              pt: 'Pesquisa e desenvolvimento no laboratório Recod.ai (Inteligência Artificial e Forense Digital). Meu trabalho fica na interseção entre engenharia de software e visão computacional, enfrentando desafios de integridade científica.',
            },
            tags: [{ en: 'Computer Vision', pt: 'Visão Computacional' }, { en: 'Digital Forensics', pt: 'Forense Digital' }],
          }],
        },
        {
          title: 'GME Software',
          location: 'Campinas, SP',
          roles: [{
            title: { en: 'ML/AI Software Engineer — serving Polo Wear and Ingersoll Rand', pt: 'Engenheiro de Software ML/IA — atendendo Polo Wear e Ingersoll Rand' },
            start: '2025-12', end: 'present',
            text: {
              en: 'Full-stack data science and AI/ML solutions for corporate automation and decision-making in retail and industry. For Polo Wear, architected a Retail Intelligence Platform across 17 stores, with data-engineering pipelines, a centralized feature store and predictive models for Smart Supply, Dynamic Pricing and a Fiscal Shield module. For Ingersoll Rand, built corporate organization platforms and analytical dashboards that automate complex business processes.',
              pt: 'Ciência de dados full-stack e soluções de IA/ML para automação corporativa e tomada de decisão no varejo e na indústria. Para a Polo Wear, arquitetei uma Plataforma de Inteligência de Varejo para 17 lojas, com pipelines de engenharia de dados, feature store centralizada e modelos preditivos de Smart Supply, Precificação Dinâmica e um módulo de Blindagem Fiscal. Para a Ingersoll Rand, desenvolvo plataformas de organização corporativa e dashboards analíticos que automatizam processos de negócio complexos.',
            },
            tags: ['Machine Learning', { en: 'Data Engineering', pt: 'Engenharia de Dados' }, 'Feature Store', 'Dashboards'],
          }],
        },
        {
          title: { en: 'Phoenix Robotics Team — UNICAMP', pt: 'Equipe Phoenix de Robótica — UNICAMP' },
          location: 'Campinas, SP',
          text: {
            en: 'Interdisciplinary extracurricular group building robots for a range of competitions. Founded in 2000, with 27 titles and 14 active projects.',
            pt: 'Grupo extracurricular interdisciplinar que desenvolve robôs para diversas competições. Fundada em 2000, com 27 títulos e 14 projetos ativos.',
          },
          roles: [
            { title: { en: 'Team Coordinator', pt: 'Coordenador da Equipe' }, start: '2025-08', end: 'present' },
            { title: { en: 'Department of Computing', pt: 'Departamento de Computação' }, start: '2025-05', end: '2025-08' },
          ],
        },
        {
          title: { en: 'UNICAMP — Gleb Wataghin Institute of Physics (IFGW)', pt: 'UNICAMP — Instituto de Física Gleb Wataghin (IFGW)' },
          location: 'Campinas, SP',
          roles: [{
            title: { en: 'Undergraduate Researcher — Elastocaloric Effect in Carbon Nanotubes', pt: 'Iniciação Científica — Efeito Elastocalórico em Nanotubos de Carbono' },
            start: '2025-08', end: 'present',
            text: {
              en: 'Molecular dynamics simulation of a refrigerating Otto cycle driven by the elastocaloric effect in carbon nanotubes, advised by Prof. Dr. Alexandre Fontes da Fonseca. Presented at the XXXIV Unicamp Undergraduate Research Congress (Oct 2026).',
              pt: 'Simulação por dinâmica molecular de um ciclo Otto refrigerador baseado no efeito elastocalórico em nanotubos de carbono, com orientação do Prof. Dr. Alexandre Fontes da Fonseca. Apresentado no XXXIV Congresso de Iniciação Científica da Unicamp (out. 2026).',
            },
            tags: [{ en: 'Molecular Dynamics', pt: 'Dinâmica Molecular' }, { en: 'Carbon Nanotubes', pt: 'Nanotubos de Carbono' }],
          }],
        },
        {
          title: 'Automahelp',
          location: 'Campinas, SP',
          roles: [{
            title: { en: 'Software Developer — C# .NET', pt: 'Desenvolvedor de Software — C# .NET' },
            start: '2023-08', end: 'present',
            text: {
              en: 'Full-stack developer building and maintaining robust, scalable applications with C# and .NET, and interactive interfaces with Blazor and ASP.NET. Also machine learning with ML.NET, unit testing with MSTest and performance, load and stress testing with Netling.',
              pt: 'Desenvolvedor full-stack criando e mantendo aplicações robustas e escaláveis com C# e .NET, e interfaces interativas com Blazor e ASP.NET. Também machine learning com ML.NET, testes unitários com MSTest e testes de desempenho, carga e estresse com Netling.',
            },
            tags: ['C#', '.NET', 'Blazor', 'ASP.NET', 'ML.NET', 'MSTest', 'Syncfusion', 'MudBlazor', 'Netling'],
          }],
        },
        {
          title: { en: 'INCBAC — Institute of Czech-Brazilian Academic Cooperation', pt: 'INCBAC — Instituto de Cooperação Acadêmica Tcheco-Brasileira' },
          location: 'São Paulo, SP',
          roles: [{
            title: { en: 'Research Trainee — UNIGOU Scientific Program', pt: 'Pesquisador Trainee — Programa Científico UNIGOU' },
            start: '2026-06', end: '2026-10',
            text: {
              en: 'Tested whether four pretrained genomic language models represent a DNA sequence and its reverse complement consistently. Cosine similarity suggests they all do (0.79–0.99), but Procrustes analysis of the embedding geometry shows that only Caduceus — the one with reverse-complement equivariance built into its architecture — preserves the structure: "local consistency without structural consistency".',
              pt: 'Testei se quatro modelos de linguagem genômicos pré-treinados representam uma sequência de DNA e seu complemento reverso de forma consistente. A similaridade de cosseno sugere que todos acertam (0,79–0,99), mas a análise de Procrustes da geometria dos embeddings mostra que só o Caduceus — o único com equivariância ao complemento reverso na arquitetura — preserva a estrutura: "consistência local sem consistência estrutural".',
            },
            tags: ['DNABERT', 'DNABERT-2', 'HyenaDNA', 'Caduceus'],
            links: [{ label: { en: 'Article', pt: 'Artigo' }, url: 'https://www.incbac.org/unigou-proceedings/?article_id=904#extract-904' }],
          }],
        },
        {
          title: 'NASA GeneLab — Multi-Omics AWG',
          roles: [{
            title: { en: 'Open Science Data Repository (OSDR) Analysis Working Group', pt: 'Grupo de Trabalho de Análise do Open Science Data Repository (OSDR)' },
            start: '2025-10', end: '2026-02',
            text: {
              en: 'DNA-damage classification with deep learning (NASA OSD-366): a CNN that classifies fluorescence-microscopy images of fibroblasts by radiation source (Fe particles vs. X-rays). Ingested ~77,000 images from a public AWS S3 bucket, processed metadata with Pandas, trained with TensorFlow/Keras and evaluated with classification reports and confusion matrices.',
              pt: 'Classificação de danos ao DNA com deep learning (NASA OSD-366): uma CNN que classifica imagens de microscopia de fluorescência de fibroblastos pela fonte de radiação (partículas de Fe vs. raios X). Ingestão de ~77.000 imagens de um bucket S3 público da AWS, processamento de metadados com Pandas, treino com TensorFlow/Keras e avaliação com relatório de classificação e matriz de confusão.',
            },
            tags: ['CNN', 'TensorFlow', 'Keras', 'Pandas', 'AWS S3'],
          }],
        },
        {
          title: 'Quanta Jr — UNICAMP',
          location: 'Campinas, SP',
          text: {
            en: 'Founded in 1997 by UNICAMP physics students, the first junior enterprise in Brazil working in physics. Today it brings together physics, statistics and mathematics students delivering projects to companies, and was named Outstanding Junior Enterprise in 2019 among 150+ in São Paulo state.',
            pt: 'Fundada em 1997 por alunos de Física da UNICAMP, a primeira empresa júnior do Brasil na área de física. Hoje reúne alunos de Física, Estatística e Matemática que entregam projetos para empresas, e foi eleita Empresa Júnior Destaque em 2019 entre mais de 150 do estado de São Paulo.',
          },
          roles: [
            { title: { en: 'Analyst III — Machine Learning, AI Agents & Data Science', pt: 'Analista III — Machine Learning, Agentes de IA e Ciência de Dados' }, start: '2025-07', end: '2025-12' },
            { title: { en: 'Analyst II — Machine Learning, Data & AI Agents', pt: 'Analista II — Machine Learning, Dados e Agentes de IA' }, start: '2025-03', end: '2025-07' },
            { title: { en: 'Machine Learning Engineering & Data Science Projects', pt: 'Projetos de Engenharia de Machine Learning e Ciência de Dados' }, start: '2025-01', end: '2025-03' },
          ],
        },
        {
          title: 'Me2®',
          location: 'Campinas, SP',
          roles: [
            {
              title: { en: 'Software Development Engineer I', pt: 'Engenheiro de Desenvolvimento de Software I' },
              start: '2024-05', end: '2025-10',
              text: {
                en: 'Front-end and back-end development centered on C#, .NET and APIs — designing and integrating high-performance .NET APIs that connect software components and services.',
                pt: 'Desenvolvimento front-end e back-end com foco em C#, .NET e APIs — projetando e integrando APIs .NET de alto desempenho que conectam componentes e serviços.',
              },
              tags: ['C#', '.NET', 'APIs'],
            },
            {
              title: { en: 'Full-stack Developer', pt: 'Desenvolvedor Full-stack' },
              start: '2023-06', end: '2024-07',
              text: {
                en: 'Full-stack development and machine learning solutions across a variety of technologies.',
                pt: 'Desenvolvimento full-stack e soluções de machine learning com uma variedade de tecnologias.',
              },
              tags: ['Python', 'Java', 'Flask', 'Spring', 'Pandas', 'NumPy'],
            },
          ],
        },
        {
          title: 'Study Community BR',
          location: { en: 'Brazil', pt: 'Brasil' },
          roles: [{
            title: { en: 'Community Manager', pt: 'Gerente de Comunidade' },
            start: '2020-02', end: '2022-11',
            text: {
              en: 'Moderator of the largest study server on Discord in Brazil: organized events, answered academic questions, advised members on how to study and plan, and enforced the server rules.',
              pt: 'Moderador do maior servidor de estudos do Discord no Brasil: organizava eventos, tirava dúvidas acadêmicas, orientava membros sobre como estudar e se planejar, e aplicava as regras do servidor.',
            },
          }],
        },
      ],
    }],
  },

  // ---------------------------------------------------------------- Education
  {
    id: 'education',
    label: { en: 'Education', pt: 'Formação' },
    groups: [
      {
        layout: 'list',
        items: [
          {
            title: { en: 'B.Sc. in Applied and Computational Mathematics', pt: 'Bacharelado em Matemática Aplicada e Computacional' },
            org: 'UNICAMP — Universidade Estadual de Campinas',
            start: '2024-02', end: '2029-02',
          },
          {
            title: { en: 'Specialization in Software Engineering', pt: 'Especialização em Engenharia de Software' },
            org: 'The Hong Kong University of Science and Technology',
            start: '2024-03', end: '2024-10',
          },
          {
            title: { en: 'High School', pt: 'Ensino Médio' },
            org: 'Escola Salesiana São José',
            start: '2018-01', end: '2020-12',
          },
        ],
      },
      {
        heading: { en: 'Courses', pt: 'Cursos' },
        layout: 'grid',
        items: [
          {
            title: { en: 'AIMMS software to develop and apply optimization solutions', pt: 'Software AIMMS para desenvolver e aplicar soluções de otimização' },
            org: 'UNICAMP · SEMAP · AIMMS',
            tags: [{ en: 'Optimization', pt: 'Otimização' }],
          },
          {
            title: { en: 'Approaching current complex problems with data science', pt: 'Abordando problemas complexos atuais com ciência de dados' },
            org: 'UNICAMP · Quanta Jr',
            tags: [{ en: 'Data Science', pt: 'Ciência de Dados' }],
          },
          {
            title: { en: 'Building logical reasoning to solve an optimization problem', pt: 'A construção do raciocínio lógico para a solução de um problema de otimização' },
            org: 'UNISOMA · UNICAMP',
            tags: [{ en: 'Optimization', pt: 'Otimização' }],
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- Projects
  {
    id: 'projects',
    label: { en: 'Projects', pt: 'Projetos' },
    groups: [{
      layout: 'list',
      items: [
        {
          title: { en: 'AR Fluid Simulation — hand-controlled particle physics', pt: 'Simulação de Fluidos em RA — física de partículas controlada pelas mãos' },
          start: '2025-12', end: 'present',
          text: {
            en: 'Combines computer vision and computational fluid dynamics (CFD): the webcam tracks the user\'s hands in 3D to manipulate a virtual container whose liquid simulates real physical properties — viscosity, pressure and gravity.',
            pt: 'Une visão computacional e dinâmica dos fluidos computacional (CFD): a webcam rastreia as mãos do usuário em 3D para manipular um recipiente virtual cujo líquido simula propriedades físicas reais — viscosidade, pressão e gravidade.',
          },
          tags: [{ en: 'Computer Vision', pt: 'Visão Computacional' }, 'CFD'],
          links: [
            { label: 'GitHub', url: 'https://github.com/medeirosdev/ARFluidinamics' },
            { label: 'Docs', url: 'https://medeirosdev.github.io/ARFluidinamics/' },
          ],
        },
        {
          title: { en: 'ImageVisLab — image processing algorithms with real-time visualization', pt: 'ImageVisLab — algoritmos de processamento de imagens com visualização em tempo real' },
          start: '2025-12', end: 'present',
          text: {
            en: '23 filters across 6 categories (point operations, convolution, morphology, edge detection, color and FFT), with real-time histogram comparison, a pixel inspector with magnifier and distance metrics (D4, D8, Euclidean), a step-by-step animation mode and live image statistics (mean, standard deviation, entropy).',
            pt: '23 filtros em 6 categorias (operações pontuais, convolução, morfologia, detecção de bordas, cor e FFT), com comparação de histogramas em tempo real, inspetor de pixels com lupa e métricas de distância (D4, D8, euclidiana), modo de animação passo a passo e estatísticas da imagem ao vivo (média, desvio padrão, entropia).',
          },
          tags: [{ en: 'Image Processing', pt: 'Processamento de Imagens' }, 'FFT'],
          links: [{ label: 'GitHub', url: 'https://github.com/medeirosdev/ImageVisLab' }],
        },
        {
          title: { en: 'Study channel — @devmedeiros', pt: 'Canal de Estudos — @devmedeiros' },
          start: '2024-10', end: 'present',
          text: {
            en: 'A YouTube channel about studying, code walkthroughs, programming, applied and computational mathematics, vlogs and my journey toward becoming a developer and graduating from UNICAMP.',
            pt: 'Um canal no YouTube sobre estudos, análises de código, programação, matemática aplicada e computacional, vlogs e minha jornada para me tornar desenvolvedor e me graduar na UNICAMP.',
          },
          links: [{ label: 'YouTube', url: 'https://www.youtube.com/@devmedeiros' }],
        },
        {
          title: 'ANBIMA',
          org: { en: 'Brazilian Financial and Capital Markets Association', pt: 'Associação Brasileira das Entidades dos Mercados Financeiro e de Capitais' },
          start: '2024-12', end: '2025-08',
          tags: [{ en: 'Financial Markets', pt: 'Mercados Financeiros' }, { en: 'International Economics', pt: 'Economia Internacional' }],
        },
      ],
    }],
  },

  // ---------------------------------------------------------------- Publications
  {
    id: 'publications',
    label: { en: 'Publications', pt: 'Publicações' },
    groups: [{
      layout: 'list',
      items: [
        {
          title: { en: 'Elastocaloric Effect in Carbon Nanotubes: Molecular Dynamics Simulation of a Refrigerating Otto Cycle', pt: 'Efeito Elastocalórico em Nanotubos de Carbono: Simulação por Dinâmica Molecular de um Ciclo Otto Refrigerador' },
          org: { en: 'XXXIV Unicamp Undergraduate Research Congress', pt: 'XXXIV Congresso de Iniciação Científica da Unicamp' },
          date: '2026-10',
          badge: { en: 'Author / presenter', pt: 'Autor / expositor' },
          text: {
            en: 'Presented October 21–23, 2026. Advised by Prof. Dr. Alexandre Fontes da Fonseca (IFGW, UNICAMP).',
            pt: 'Apresentado de 21 a 23 de outubro de 2026. Orientação do Prof. Dr. Alexandre Fontes da Fonseca (IFGW, UNICAMP).',
          },
          tags: [{ en: 'Molecular Dynamics', pt: 'Dinâmica Molecular' }, { en: 'Carbon Nanotubes', pt: 'Nanotubos de Carbono' }],
        },
        {
          title: 'Do DNA Language Models Actually Understand Reverse-Complement Symmetry?',
          org: 'UNIGOU Proceedings — INCBAC',
          date: '2026',
          text: {
            en: 'Cosine similarity says four genomic language models handle reverse complements well; Procrustes analysis shows only the architecturally equivariant Caduceus preserves the embedding geometry.',
            pt: 'A similaridade de cosseno indica que quatro modelos de linguagem genômicos lidam bem com complementos reversos; a análise de Procrustes mostra que só o Caduceus, equivariante por arquitetura, preserva a geometria dos embeddings.',
          },
          links: [{ label: { en: 'Article', pt: 'Artigo' }, url: 'https://www.incbac.org/unigou-proceedings/?article_id=904#extract-904' }],
        },
        {
          title: { en: 'TrueEntropy — true randomness from real-world entropy sources', pt: 'TrueEntropy — aleatoriedade verdadeira a partir de fontes de entropia do mundo real' },
          org: 'Python Package Index (PyPI)',
          date: '2025-12-28',
          text: {
            en: 'A Python library that harvests entropy from the physical world instead of relying on a deterministic PRNG: CPU timing jitter, network latency, system state, external APIs (USGS seismic data, crypto prices), weather data and quantum randomness (random.org, ANU QRNG) — all mixed with SHA-256.',
            pt: 'Uma biblioteca Python que coleta entropia do mundo físico em vez de depender de um PRNG determinístico: jitter de tempo da CPU, latência de rede, estado do sistema, APIs externas (dados sísmicos do USGS, preços de criptomoedas), dados meteorológicos e aleatoriedade quântica (random.org, ANU QRNG) — tudo misturado com SHA-256.',
          },
          tags: ['Python', { en: 'Cryptography', pt: 'Criptografia' }],
          links: [
            { label: 'PyPI', url: 'https://pypi.org/project/trueentropy/' },
            { label: 'GitHub', url: 'https://github.com/medeirosdev/TrueEntropy-PyLib' },
          ],
        },
      ],
    }],
  },

  // ---------------------------------------------------------------- Awards
  {
    id: 'awards',
    label: { en: 'Awards', pt: 'Prêmios' },
    groups: [
      {
        heading: { en: 'Competitions', pt: 'Competições' },
        layout: 'list',
        items: [
          {
            title: { en: 'Robochallenge 17th edition — International Robotics Competition', pt: 'Robochallenge 17ª edição — Competição Internacional de Robótica' },
            org: { en: 'Phoenix Robotics Team — representing Brazil', pt: 'Equipe Phoenix de Robótica — representando o Brasil' },
            date: '2026-10',
            location: { en: 'Bucharest, Romania', pt: 'Bucareste, Romênia' },
            text: {
              en: 'Competed with UNICAMP\'s Phoenix Robotics Team, October 30 – November 1, 2026.',
              pt: 'Participação com a Equipe Phoenix de Robótica da UNICAMP, de 30 de outubro a 1º de novembro de 2026.',
            },
            tags: [{ en: 'Robotics', pt: 'Robótica' }],
          },
        ],
      },
      {
        heading: 'Hackathons',
        layout: 'list',
        items: [
          {
            title: { en: 'Don\'t Skip Challenge — Adapta National Hackathon', pt: 'Don\'t Skip Challenge — Hackathon Nacional Adapta' },
            org: 'Skip · Adapta · NewHack',
            date: '2026-07',
            badge: { en: '10th place nationally', pt: '10º lugar nacional' },
            text: {
              en: 'Member of team PedidoZero in a 30-hour online AI hackathon (July 10–12, 2026) on "digitizing the real economy": finding operational friction in traditional, non-tech industries and building working AI prototypes to remove it.',
              pt: 'Membro da equipe PedidoZero em um hackathon online de IA de 30 horas (10 a 12 de julho de 2026) sobre "digitalizar a economia real": identificar atritos operacionais em indústrias tradicionais e construir protótipos funcionais de IA para resolvê-los.',
            },
          },
          {
            title: { en: 'WeHandle Hackathon — LLM solution', pt: 'Hackathon WeHandle — solução com LLM' },
            org: 'WeHandle',
            date: '2026-06',
            badge: { en: '3rd place overall', pt: '3º lugar geral' },
          },
          {
            title: { en: 'Gemini Hackathon for Education — Medicine', pt: 'Hackathon Gemini para Educação — Medicina' },
            org: 'Google · Inteli · USP',
            date: '2025-12',
            badge: { en: '5th place nationally', pt: '5º lugar nacional' },
            text: {
              en: 'The first Gemini Hackathon for Education: build technology that promotes well-being and mental health using tools from the Google ecosystem.',
              pt: 'O 1º Hackathon Gemini para Educação: criar soluções tecnológicas que promovam bem-estar e saúde mental usando ferramentas do ecossistema Google.',
            },
          },
          {
            title: 'Wunder Fund — Market State Forecasting Challenge',
            org: 'Wunder Fund',
            date: '2025-12',
            badge: { en: '133rd globally', pt: '133º no mundo' },
            text: {
              en: 'Global machine learning competition built around problems quants face daily: a model predicting future market states from prior state sequences in a high-frequency trading setting, with inference optimized to run on CPU under strict latency limits.',
              pt: 'Competição global de machine learning sobre problemas do dia a dia de quants: um modelo que prevê estados futuros do mercado a partir de sequências de estados anteriores, em contexto de trading de alta frequência, com inferência otimizada para rodar em CPU sob limites rígidos de latência.',
            },
          },
          {
            title: { en: 'UNISOMA 2025 Challenge — LLM / AI project for an NGO', pt: 'Desafio UNISOMA 2025 — projeto com LLMs / IA para ONG' },
            org: 'Unisoma',
            date: '2025-10',
            badge: { en: '1st place', pt: '1º lugar' },
            links: [{ label: 'unisoma.com.br', url: 'https://unisoma.com.br' }],
          },
        ],
      },
      {
        heading: 'Badges',
        layout: 'grid',
        items: [
          {
            title: { en: 'SQL Mastery · Python · Ruby Mastery badges', pt: 'Badges SQL Mastery · Python · Ruby Mastery' },
            org: 'HackerRank',
            date: '2023-06',
            tags: ['SQL', 'Python', 'Ruby'],
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- Certifications
  {
    id: 'certifications',
    label: { en: 'Certifications', pt: 'Certificações' },
    groups: [{
      layout: 'grid',
      items: [
        { title: { en: 'Financial Markets', pt: 'Mercados Financeiros' }, org: 'Yale University', date: '2024-11', badge: { en: 'With honors', pt: 'Com honraria' }, credential: 'FKHZHGIOYCIR', tags: [{ en: 'Financial Markets', pt: 'Mercados Financeiros' }] },
        { title: 'Software Engineering: Modeling Software Systems using UML', org: 'The Hong Kong University of Science and Technology', date: '2024-10', credential: 'PDN2MDCDF24N', tags: ['UML'] },
        { title: 'Software Engineering: Implementation and Testing', org: 'The Hong Kong University of Science and Technology', date: '2024-09', credential: '201K3G1NH15K7Z' },
        { title: 'Software Engineering: Software Design and Project Management', org: 'The Hong Kong University of Science and Technology', date: '2024-09', credential: '1K3G1NH15K7Z' },
        { title: 'Software Architecture', org: 'University of Alberta', date: '2024-09', credential: 'f80fac1c0508343f58caf93a670adb09', tags: [{ en: 'Software Architecture', pt: 'Arquitetura de Software' }, { en: 'Solutions Architecture', pt: 'Arquitetura de Soluções' }] },
        { title: 'Software Engineering', org: 'IBM', date: '2024-09', credential: 'G9DYL5RLNCKC', tags: [{ en: 'Software Development', pt: 'Desenvolvimento de Software' }] },
        { title: 'Microsoft Certified: Azure Fundamentals', org: 'Microsoft', date: '2024-08', tags: ['Azure', 'Azure DevOps'] },
        { title: { en: 'Decola Tech Bootcamp — 3rd Edition', pt: 'Bootcamp Decola Tech — 3ª Edição' }, org: 'Avanade', date: '2022-06', credential: '772F6D4B', tags: [{ en: 'Databases', pt: 'Banco de Dados' }, 'APIs'] },
        { title: 'Spread Fullstack Developer Bootcamp', org: 'Spread Tecnologia', date: '2022-05', credential: '95ABB1D1', tags: [{ en: 'Databases', pt: 'Banco de Dados' }, 'APIs'] },
        { title: 'Cyber Pre Security', org: 'TryHackMe', date: '2022-05', credential: 'THM-3ILHIRWXFW', tags: ['Git'] },
        { title: 'Strategic Leadership and Management Capstone', org: 'University of Illinois Urbana-Champaign', date: '2022-05', tags: [{ en: 'Leadership', pt: 'Liderança' }] },
        { title: 'Inclusive Leadership: The Power of Workplace Diversity', org: 'University of Colorado', date: '2022-05', tags: [{ en: 'Leadership', pt: 'Liderança' }] },
        { title: { en: 'UX / UI: Interface Design', pt: 'UX / UI: Design de Interface' }, org: 'Universidade de São Paulo', date: '2022-05', tags: ['HTML5', 'CSS'] },
        { title: 'Data Processing Using Python', org: 'Nanjing University', date: '2022-05', tags: ['Python', 'SQL'] },
        { title: 'Ethical Hacking', org: 'Google Developers Group', date: '2022-04', credential: '1651115658245' },
        { title: { en: 'Advanced JavaScript', pt: 'JavaScript Avançado' }, org: 'Google Developers Group', date: '2022-04', credential: '1651269362611', tags: ['JavaScript'] },
        { title: 'JavaScript', org: 'Google Developers Group', date: '2022-04', credential: '1651004288809', tags: ['JavaScript', 'Git'] },
        { title: 'Programming Hub: SQL Knowledge', org: 'Google Developers Group', date: '2022-04', credential: '1649344998689', tags: ['SQL'] },
        { title: { en: 'SQL for MySQL', pt: 'SQL para MySQL' }, org: 'DIO', date: '2022-04', tags: ['MySQL'] },
        { title: { en: 'Essential Programming Logic', pt: 'Lógica de Programação Essencial' }, org: 'DIO', date: '2022-04', tags: ['JavaScript', 'HTML5'] },
        { title: { en: 'Responsive Web Design (300 hours)', pt: 'Responsive Web Design (300 horas)' }, org: 'freeCodeCamp', date: '2022-04', tags: ['HTML5', 'CSS'] },
        { title: 'SQL for Data Science', org: 'University of California, Davis', date: '2022-04', tags: ['SQL', 'MySQL'] },
        { title: { en: 'Introduction to Git and GitHub', pt: 'Introdução ao Git e GitHub' }, org: 'DIO', date: '2022-03', tags: ['Git', 'GitHub'] },
        { title: { en: 'Branches on GitHub', pt: 'Branches no GitHub' }, org: 'DIO', date: '2022-03', tags: ['Git', 'GitHub'] },
        { title: 'Managing Emotions in Times of Uncertainty & Stress', org: 'Yale University', date: '2022-03', tags: [{ en: 'Leadership', pt: 'Liderança' }] },
        { title: 'HTML', org: 'Curso em Vídeo', date: '2021-11', tags: ['HTML5'] },
        { title: 'Python', org: 'Curso em Vídeo', date: '2021-11', tags: ['Python'] },
        { title: 'Know Thyself — The Value and Limits of Self-Knowledge: The Unconscious', org: 'The University of Edinburgh', date: '2021-11' },
        { title: 'AP® Microeconomics', org: 'MITx', date: '2021-04' },
      ],
    }],
  },

  // ---------------------------------------------------------------- Volunteering
  {
    id: 'volunteering',
    label: { en: 'Volunteering', pt: 'Voluntariado' },
    groups: [{
      layout: 'list',
      items: [
        {
          title: { en: 'General Board Member — UPA (Unicamp Open Doors)', pt: 'Membro da Direção Geral — UPA (Unicamp de Portas Abertas)' },
          org: 'UNICAMP',
          start: '2026-08', end: '2026-08',
          tags: [{ en: 'Education', pt: 'Educação' }],
        },
        {
          title: { en: 'Volunteer Math Teacher', pt: 'Professor Voluntário de Matemática' },
          org: { en: 'Cursinho TRIU (community college-prep course)', pt: 'Cursinho TRIU (cursinho popular)' },
          start: '2025-01', end: '2025-12',
          tags: [{ en: 'Science & Technology', pt: 'Ciência e Tecnologia' }],
        },
        {
          title: { en: 'Mentor for incoming students', pt: 'Mentor de ingressantes' },
          org: 'UNICAMP',
          start: '2025-01', end: '2025-08',
          text: {
            en: 'Mentor in the Unicamp Mentoring Program 2025, run by the Educational Guidance team (DEAPE).',
            pt: 'Mentor no Programa de Mentoria da Unicamp 2025, promovido pela Orientação Educacional (DEAPE).',
          },
          tags: [{ en: 'Education', pt: 'Educação' }],
        },
        {
          title: { en: 'Community Service Volunteer', pt: 'Voluntário de Serviços Comunitários' },
          org: 'Escola Salesiana São José',
          start: '2017-05', end: '2017-06',
          text: {
            en: 'Volunteered at an event hosting children from several support and shelter institutions, running and joining activities to entertain them.',
            pt: 'Voluntário em um evento que recebeu crianças de diversas instituições de apoio e acolhimento, cuidando delas e participando de atividades para entretê-las.',
          },
          tags: [{ en: 'Social Services', pt: 'Serviço Social' }],
        },
      ],
    }],
  },

  // ---------------------------------------------------------------- Test scores
  {
    id: 'exams',
    label: { en: 'Test Scores', pt: 'Provas' },
    groups: [{
      layout: 'grid',
      items: [
        { title: { en: 'UNICAMP 2024 — Statistics and Applied & Computational Mathematics', pt: 'UNICAMP 2024 — Estatística e Matemática Aplicada e Computacional' }, date: '2023-12', badge: { en: 'Admitted', pt: 'Aprovado e convocado' } },
        { title: { en: 'EsPCEx 2024 — Brazilian Army Cadet Preparatory School', pt: 'EsPCEx 2024 — Escola Preparatória de Cadetes do Exército' }, date: '2023-09', score: { en: '78.69', pt: '78,69' }, badge: { en: 'Approved', pt: 'Aprovado' } },
        { title: { en: 'UNIVESP — Computer Engineering', pt: 'UNIVESP — Engenharia da Computação' }, date: '2023-03', score: '91/100', badge: { en: '8th place, open competition', pt: '8º lugar, ampla concorrência' } },
        { title: { en: 'FMPFM — Computer Science', pt: 'FMPFM — Ciência da Computação' }, date: '2022-11', score: { en: '750.42', pt: '750,42' }, badge: { en: '1st place, open competition', pt: '1º lugar, ampla concorrência' } },
        { title: { en: 'IFSP — Computer Science', pt: 'IFSP — Ciência da Computação' }, date: '2022-11', score: { en: '750.01', pt: '750,01' }, badge: { en: '1st place, open competition', pt: '1º lugar, ampla concorrência' } },
        { title: { en: 'UNESP — Biosystems Engineering', pt: 'UNESP — Engenharia de Biossistemas' }, date: '2022-11', score: { en: '761.75', pt: '761,75' }, badge: { en: '9th place', pt: '9º lugar' } },
        { title: { en: 'USP — Exact Sciences', pt: 'USP — Ciências Exatas' }, date: '2022-11', score: { en: '760.01', pt: '760,01' }, badge: { en: '12th place, open competition', pt: '12º lugar, ampla concorrência' } },
        { title: { en: 'EsPCEx — Brazilian Army Cadet Preparatory School', pt: 'EsPCEx — Escola Preparatória de Cadetes do Exército' }, date: '2022-09', score: '67', badge: { en: 'Approved', pt: 'Aprovado' } },
        { title: { en: 'UFSCar — Physics', pt: 'UFSCar — Física' }, date: '2021-10', score: '677', badge: { en: '4th place, open competition', pt: '4º lugar, ampla concorrência' } },
        { title: { en: 'EsPCEx — Brazilian Army Cadet Preparatory School', pt: 'EsPCEx — Escola Preparatória de Cadetes do Exército' }, date: '2021-09', score: { en: '72.583', pt: '72,583' }, badge: { en: 'Approved', pt: 'Aprovado' } },
      ],
    }],
  },
];
