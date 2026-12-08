// Profile tabs — edit this file to update the "Profile" panel, then commit and push.
// Source of truth: the current resume (cv.pdf); LinkedIn fills in what the resume doesn't list.
//
// Any text field can be a plain string (same in both languages) or { en: '...', pt: '...' }.
//
// Tab:   { id, label, categories?: [ { id, label } ], groups: [ { heading?, layout: 'list' | 'grid', items } ] }
//        `categories` turns on filter chips; each item then needs a matching `category` (one id or a list).
// Item fields (all optional except title):
//   title        main line
//   org          organization / issuer
//   category     filter id (see the tab's `categories`), or a list of ids when it fits several: ['service', 'extracurricular']
//   start, end   'YYYY-MM' (or 'YYYY-MM-DD' / 'YYYY'); end: 'present' for ongoing.
//                Anything starting in the future automatically gets an "Upcoming" pill.
//   date         single date, same formats as start
//   location     free text
//   badge        highlighted pill, e.g. a placement ("1st place")
//   score        shown as "Score: ..." (test scores)
//   credential   credential ID, shown in monospace
//   highlights   short key results, shown as stat chips (e.g. '94 automated tests')
//   text         description paragraph
//   bullets      list of points
//   tags         list of short labels (skills / tech)
//   links        [ { label, url } ]
//   media        [ { src, thumb, caption, kind: 'document' | 'image' } ] — thumbnails that open in a viewer.
//                Put files in media/ (docs in media/docs/, photos in media/photos/).
//                Redact personal data (ID numbers, birth date, passport) before adding documents.
//   roles        several positions at the same org: [ { title, start, end, text, bullets, highlights, tags, links, media } ]
//                (when present, the item's title is the org name)
//
// Experiences page (experiences.html) — one square card per role, extra optional fields:
//   cover        image path for the card/hero (item or role); defaults to the first photo, then document
//   mark         short monogram shown when there's no image (item); defaults to an acronym/initials
//   id           stable URL slug for the role's page (experiences.html#<id>); defaults to '<org>-<start>'

(function () {
const DOC = {
  robochallenge: {
    src: 'media/docs/robochallenge-2026-certificate.jpg', thumb: 'media/docs/robochallenge-2026-certificate-thumb.jpg', kind: 'document',
    caption: { en: 'RoboChallenge 17th edition — participation certificate (Bucharest, 2026)', pt: 'RoboChallenge 17ª edição — certificado de participação (Bucareste, 2026)' },
  },
  cic: {
    src: 'media/docs/cic-unicamp-2026-certificate.jpg', thumb: 'media/docs/cic-unicamp-2026-certificate-thumb.jpg', kind: 'document',
    caption: { en: 'XXXIV Unicamp Undergraduate Research Congress — author/presenter certificate (student ID redacted)', pt: 'XXXIV Congresso de Iniciação Científica da Unicamp — certificado de autor/expositor (RA ocultado)' },
  },
  dsabns: {
    src: 'media/docs/dsabns-2027-acceptance.jpg', thumb: 'media/docs/dsabns-2027-acceptance-thumb.jpg', kind: 'document',
    caption: { en: 'DSABNS 2027 — abstract acceptance letter (talk + poster)', pt: 'DSABNS 2027 — carta de aceite dos resumos (apresentação oral + pôster)' },
  },
  incbac: {
    src: 'media/docs/incbac-unigou-2027-acceptance.jpg', thumb: 'media/docs/incbac-unigou-2027-acceptance-thumb.jpg', kind: 'document',
    caption: { en: 'INCBAC — letter of acceptance, UNIGOU Exchange 2027 (birth date redacted)', pt: 'INCBAC — carta de aceite, UNIGOU Exchange 2027 (data de nascimento ocultada)' },
  },
  wvc: {
    src: 'media/docs/wvc-2026-certificate.jpg', thumb: 'media/docs/wvc-2026-certificate-thumb.jpg', kind: 'document',
    caption: { en: 'WVC 2026 — certificate of appreciation, Student Support Team (Unicamp, Nov 2026)', pt: 'WVC 2026 — certificado de agradecimento, Equipe de Apoio Estudantil (Unicamp, nov. 2026)' },
  },
  proteomics: {
    src: 'media/docs/proteomics-workshop-2026-certificate.jpg', thumb: 'media/docs/proteomics-workshop-2026-certificate-thumb.jpg', kind: 'document',
    caption: { en: 'XV Proteomics Workshop — participation certificate (CNPEM, Nov 2026)', pt: 'XV Workshop de Proteômica — certificado de participação (CNPEM, nov. 2026)' },
  },
  intronanotox: {
    src: 'media/docs/intronanotox-2026-certificate.jpg', thumb: 'media/docs/intronanotox-2026-certificate-thumb.jpg', kind: 'document',
    caption: { en: 'IX Introductory Course on Nanotechnology & Nanotoxicology — participation certificate (LNNano/CNPEM, Oct 2026)', pt: 'IX Curso de Introdução — Nanotecnologia e Nanotoxicologia — certificado de participação (LNNano/CNPEM, out. 2026)' },
  },
  uwb: {
    src: 'media/docs/uwb-pilsen-2027-confirmation.jpg', thumb: 'media/docs/uwb-pilsen-2027-confirmation-thumb.jpg', kind: 'document',
    caption: { en: 'University of West Bohemia — confirmation of placement, Department of Mathematics (birth date redacted)', pt: 'University of West Bohemia — confirmação de vaga, Departamento de Matemática (data de nascimento ocultada)' },
  },
};

const L = {
  ml: 'Machine Learning',
  cv: { en: 'Computer Vision', pt: 'Visão Computacional' },
  leadership: { en: 'Leadership', pt: 'Liderança' },
  databases: { en: 'Databases', pt: 'Banco de Dados' },
};

window.PROFILE_TABS = [
  // ================================================================ Experience
  {
    id: 'experience',
    label: { en: 'Experience', pt: 'Experiência' },
    categories: [
      { id: 'research', label: { en: 'Research', pt: 'Pesquisa' } },
      { id: 'industry', label: { en: 'Industry', pt: 'Mercado' } },
      { id: 'opensource', label: { en: 'Open source', pt: 'Open source' } },
      { id: 'extracurricular', label: { en: 'Extracurricular', pt: 'Extracurricular' } },
      { id: 'service', label: { en: 'Service', pt: 'Serviço' } },
      { id: 'leadership', label: { en: 'Leadership', pt: 'Liderança' } },
    ],
    groups: [{
      layout: 'list',
      items: [
        {
          title: 'Recod.ai — UNICAMP',
          org: { en: 'Artificial Intelligence and Digital Forensics Lab', pt: 'Laboratório de Inteligência Artificial e Forense Digital' },
          category: 'research',
          location: 'Campinas, SP',
          roles: [
            {
              title: { en: 'Undergraduate Researcher (Samsung Scholarship) — Viva Bem Project', pt: 'Pesquisador de Iniciação Científica (Bolsa Samsung) — Projeto Viva Bem' },
              start: '2026-12', end: 'present',
              text: {
                en: 'Scholarship researcher in Viva Bem, a partnership between Recod.ai/UNICAMP and Samsung, working on health research and application development.',
                pt: 'Bolsista no Viva Bem, parceria entre o Recod.ai/UNICAMP e a Samsung, atuando em pesquisa em saúde e desenvolvimento de aplicativos.',
              },
            },
            {
              title: { en: 'Undergraduate Researcher', pt: 'Pesquisador de Iniciação Científica' },
              start: '2025-12', end: '2026-12',
              bullets: [
                { en: 'Research and development at the intersection of software engineering and computer vision.', pt: 'Pesquisa e desenvolvimento na interseção entre engenharia de software e visão computacional.' },
                { en: 'Technological solutions for scientific-integrity challenges — including a multimodal pipeline that detects image duplication in scientific publications via geometric matching of local features, presented at SEMAP and SECOMP 2026.', pt: 'Soluções tecnológicas para desafios de integridade científica — incluindo um pipeline multimodal que detecta duplicação de imagens em publicações científicas por correspondência geométrica de features locais, apresentado na SEMAP e na SECOMP 2026.' },
              ],
              tags: [L.cv, { en: 'Local feature matching', pt: 'Correspondência de features locais' }, { en: 'Scientific integrity', pt: 'Integridade científica' }],
            },
          ],
        },
        {
          title: 'CNPEM — LNLS',
          org: { en: 'Brazilian Synchrotron Light Laboratory · SIBIPIRUNA beamline, Sirius', pt: 'Laboratório Nacional de Luz Síncrotron · linha de luz SIBIPIRUNA, Sirius' },
          category: 'research',
          location: 'Campinas, SP',
          roles: [{
            title: { en: 'Undergraduate Researcher (PIBIC/CNPq)', pt: 'Pesquisador de Iniciação Científica (PIBIC/CNPq)' },
            start: '2026-02', end: '2026-12',
            text: {
              en: 'Project "Interferometry Microscope for Quality Control of Samples in X-ray Cryotomography": a non-contact white-light interferometry module that measures vitreous-ice thickness (5–7 µm, the range for good whole-cell reconstruction) at −196 °C inside a cryogenic stage (Linkam THMS600), so grids are screened before cryo-SXT and synchrotron time is not spent on poor samples.',
              pt: 'Projeto "Microscópio de Interferometria para Controle de Qualidade de Amostras em Criotomografia de Raios X": um módulo de interferometria de luz branca, sem contato, que mede a espessura do gelo vítreo (5–7 µm, a faixa ideal para reconstrução de células inteiras) a −196 °C dentro de um estágio criogênico (Linkam THMS600), para triar as grades antes da cryo-SXT e não gastar tempo de síncrotron com amostras ruins.',
            },
            highlights: [
              { en: '~8k lines · 94 automated tests', pt: '~8 mil linhas · 94 testes automatizados' },
              { en: 'Spectrum analysis 15 s → 3 s', pt: 'Análise de espectro 15 s → 3 s' },
              { en: '~20 nm rms error over 36 cases', pt: 'Erro rms de ~20 nm em 36 casos' },
              { en: 'Oral talk — CEC 2026', pt: 'Apresentação oral — CEC 2026' },
            ],
            bullets: [
              { en: 'Started from a study of cases and methods (ellipsometry, lasers, RGB camera, white light + FFT; CRISP simulator), then designed the setup: 3D-printed gripper, removable sample holder and parametric mounting plate.', pt: 'Começou com um estudo de casos e métodos (elipsometria, lasers, câmera RGB, luz branca + FFT; simulador CRISP) e seguiu para o projeto do setup: garra impressa em 3D, porta-amostras removível e placa de montagem paramétrica.' },
              { en: 'Built CryoThick in Python (NumPy, SciPy, PySide6/Qt): FFT thickness estimate followed by a full optical-model fit (transfer-matrix method, carbon-film holes, air under the film, objective NA), thickness ± σ with an uncertainty budget, and batch analysis.', pt: 'Desenvolvi o CryoThick em Python (NumPy, SciPy, PySide6/Qt): estimativa de espessura por FFT seguida de ajuste completo do modelo óptico (método da matriz de transferência, furos no filme de carbono, ar sob o filme, NA da objetiva), espessura ± σ com orçamento de incerteza e análise em lote.' },
              { en: 'Simulation-based validation for ice from 4.5 to 7.5 µm: every result within 2σ, typical declared uncertainty ~30 nm.', pt: 'Validação por simulação para gelo de 4,5 a 7,5 µm: todos os resultados dentro de 2σ, incerteza declarada típica de ~30 nm.' },
              { en: 'Selected as one of the few students to present orally at the CEC (CNPEM Student Congress, 2026).', pt: 'Selecionado como um dos poucos alunos a apresentar oralmente no CEC (Congresso de Estudantes do CNPEM, 2026).' },
            ],
            tags: ['Python', 'NumPy', 'SciPy', 'PySide6/Qt', { en: 'White-light interferometry', pt: 'Interferometria de luz branca' }, { en: 'Transfer-matrix method', pt: 'Método da matriz de transferência' }],
          }],
        },
        {
          title: 'Universidad de los Andes — Colombia',
          org: 'Hemispheric University Consortium (HUC)',
          category: 'research',
          location: { en: 'Remote / international', pt: 'Remoto / internacional' },
          roles: [{
            title: { en: 'Research Intern — VRI Program', pt: 'Estagiário de Pesquisa — Programa VRI' },
            start: '2026-09', end: 'present',
            text: {
              en: 'Research project supervised by Prof. Dr. Minoru Higa comparing task-specific machine learning models against commercial LLMs for labor-force classification in developing countries.',
              pt: 'Projeto de pesquisa sob supervisão do Prof. Dr. Minoru Higa comparando modelos de machine learning específicos para a tarefa com LLMs comerciais na classificação da força de trabalho em países em desenvolvimento.',
            },
            tags: [L.ml, 'LLMs'],
          }],
        },
        {
          title: { en: 'INCBAC — Institute of Czech-Brazilian Academic Cooperation', pt: 'INCBAC — Instituto de Cooperação Acadêmica Tcheco-Brasileira' },
          org: { en: 'UNIGOU program', pt: 'Programa UNIGOU' },
          category: 'research',
          location: { en: 'Czech Republic / Brazil', pt: 'República Tcheca / Brasil' },
          roles: [
            {
              title: { en: 'Visiting Research Student — UNIGOU Exchange 2027, University of West Bohemia (Pilsen)', pt: 'Pesquisador Visitante — UNIGOU Exchange 2027, University of West Bohemia (Pilsen)' },
              start: '2027-01', end: '2027-03',
              text: {
                en: 'Two-month research stay (Jan 19 – Mar 12, 2027) at the Department of Mathematics, Faculty of Applied Sciences, on Advanced Symbolic-Numerical Computations in Geometry and Geometric Modelling, supervised by doc. RNDr. Michal Bizzarri, Ph.D.',
                pt: 'Estágio de pesquisa de dois meses (19/01 a 12/03/2027) no Departamento de Matemática da Faculdade de Ciências Aplicadas, em Computação Simbólico-Numérica Avançada em Geometria e Modelagem Geométrica, sob supervisão do doc. RNDr. Michal Bizzarri, Ph.D.',
              },
              tags: [{ en: 'Geometric modelling', pt: 'Modelagem geométrica' }, { en: 'Symbolic-numerical computation', pt: 'Computação simbólico-numérica' }],
              media: [DOC.uwb, DOC.incbac],
            },
            {
              title: { en: 'Undergraduate Researcher — UNIGOU Training Program 2026', pt: 'Pesquisador de Graduação — UNIGOU Training Program 2026' },
              start: '2026-06', end: '2026-10',
              text: {
                en: 'Independent project on the geometry of DNA embeddings from pretrained genomic language models (DNABERT, DNABERT-2, HyenaDNA, Caduceus), at the intersection of applied mathematics, deep learning and computational biology.',
                pt: 'Projeto independente sobre a geometria dos embeddings de DNA produzidos por modelos de linguagem genômicos pré-treinados (DNABERT, DNABERT-2, HyenaDNA, Caduceus), na interseção entre matemática aplicada, deep learning e biologia computacional.',
              },
              highlights: [
                { en: '4 genomic LMs compared', pt: '4 LMs genômicos comparados' },
                { en: '~500× degradation located in HyenaDNA', pt: 'Degradação de ~500× localizada no HyenaDNA' },
              ],
              bullets: [
                { en: 'Formalized reverse-complement symmetry as a ℤ/2ℤ group action on sequence space and characterized the embedding spaces with four independent tools: Procrustes disparity, Spearman correlation between distance matrices, cosine similarity and linear CKA.', pt: 'Formalizei a simetria de complemento reverso como uma ação do grupo ℤ/2ℤ no espaço de sequências e caracterizei os espaços de embeddings com quatro ferramentas independentes: disparidade de Procrustes, correlação de Spearman entre matrizes de distância, similaridade de cosseno e CKA linear.' },
                { en: 'Identified and named "local consistency without structural consistency": architectural RC-equivariance shows up only in structural geometry metrics, not in pointwise similarity.', pt: 'Identifiquei e nomeei a "consistência local sem consistência estrutural": a equivariância ao complemento reverso da arquitetura só aparece em métricas de geometria estrutural, não em similaridade ponto a ponto.' },
                { en: 'Layer-wise analysis localized where in the network the inconsistency is introduced.', pt: 'A análise camada a camada localizou em que ponto da rede a inconsistência é introduzida.' },
              ],
              tags: ['DNABERT', 'HyenaDNA', 'Caduceus', 'Procrustes', 'CKA'],
              links: [{ label: { en: 'Article', pt: 'Artigo' }, url: 'https://www.incbac.org/unigou-proceedings/?article_id=904#extract-904' }],
            },
          ],
        },
        {
          title: { en: 'Polo Wear & Ingersoll Rand', pt: 'Polo Wear e Ingersoll Rand' },
          org: { en: 'via GME Software', pt: 'via GME Software' },
          category: 'industry',
          location: 'Campinas, SP',
          roles: [{
            title: { en: 'Software Developer — ML / AI', pt: 'Desenvolvedor de Software — ML / IA' },
            start: '2026-01', end: 'present',
            bullets: [
              { en: 'Corporate organization platforms and tax systems that optimize operations for large-scale clients — including, for Polo Wear, a Retail Intelligence Platform across 17 stores with data pipelines, a feature store and predictive models (Smart Supply, Dynamic Pricing, Fiscal Shield).', pt: 'Plataformas de organização corporativa e sistemas fiscais que otimizam operações de clientes de grande porte — incluindo, para a Polo Wear, uma Plataforma de Inteligência de Varejo para 17 lojas com pipelines de dados, feature store e modelos preditivos (Smart Supply, Precificação Dinâmica, Blindagem Fiscal).' },
              { en: 'AI, machine learning and data science for business-process automation and decision support.', pt: 'IA, machine learning e ciência de dados para automação de processos de negócio e apoio à decisão.' },
              { en: 'Analytical dashboards and structuring of complex data for continuous monitoring and strategic insight.', pt: 'Dashboards analíticos e estruturação de dados complexos para monitoramento contínuo e insights estratégicos.' },
            ],
            highlights: [{ en: '17-store retail platform', pt: 'Plataforma de varejo com 17 lojas' }],
            tags: [L.ml, { en: 'Data Science', pt: 'Ciência de Dados' }, { en: 'Automation', pt: 'Automação' }, 'Dashboards'],
          }],
        },
        {
          title: 'Automahelp (ATM)',
          category: 'industry',
          location: 'Campinas, SP',
          roles: [{
            title: { en: 'Full-stack Software Developer — C# .NET', pt: 'Desenvolvedor de Software Full-stack — C# .NET' },
            start: '2023-08', end: '2026-10',
            highlights: [
              { en: 'ERP used by 80+ companies', pt: 'ERP usado por 80+ empresas' },
              { en: '−95.75% process execution time', pt: '−95,75% no tempo de execução' },
              { en: 'VB.NET → C# .NET migration', pt: 'Migração VB.NET → C# .NET' },
            ],
            bullets: [
              { en: 'Built from scratch an ERP for 80+ companies (NFC, financial and administrative modules) and a fully integrated Android/iOS app, backed by an API ecosystem and a data-processing layer.', pt: 'Construí do zero um ERP para mais de 80 empresas (módulos de NFC, financeiro e administrativo) e um app Android/iOS totalmente integrado, sustentados por um ecossistema de APIs e uma camada de processamento de dados.' },
              { en: 'Architectural improvements cut execution time of several processes by 95.75%, lowering operational and memory costs in 24/7 systems.', pt: 'Melhorias de arquitetura reduziram em 95,75% o tempo de execução de vários processos, baixando custos operacionais e de memória em sistemas 24/7.' },
              { en: 'Led the full migration of a VB.NET ERP to C# .NET, improving scalability and architecture.', pt: 'Liderei a migração completa de um ERP em VB.NET para C# .NET, melhorando escalabilidade e arquitetura.' },
              { en: 'Wrote the knowledge base: technical documentation, integration examples and end-user manuals.', pt: 'Escrevi a base de conhecimento: documentação técnica, exemplos de integração e manuais do usuário.' },
            ],
            tags: ['C#', '.NET', 'Blazor', 'ASP.NET', 'MSTest', 'MySQL', 'PostgreSQL', 'Syncfusion'],
          }],
        },
        {
          title: 'Me2®',
          org: 'Startup',
          category: 'industry',
          location: 'Campinas, SP',
          roles: [{
            title: { en: 'Full-stack Software Developer', pt: 'Desenvolvedor de Software Full-stack' },
            start: '2023-02', end: '2025-07',
            text: {
              en: 'Architecture and development of a corporate platform serving six+ large national and international companies: large-scale data collection and analysis, an ERP for data administration and processing, integrations with Google, YouTube and Instagram, and predictive models that estimate performance indicators to optimize decisions and reduce costs.',
              pt: 'Arquitetura e desenvolvimento de uma plataforma corporativa que atende mais de seis grandes empresas nacionais e internacionais: coleta e análise de dados em larga escala, um ERP para administração e processamento de dados, integrações com Google, YouTube e Instagram, e modelos preditivos que estimam indicadores de desempenho para otimizar decisões e reduzir custos.',
            },
            highlights: [{ en: '6+ large client companies', pt: '6+ grandes empresas clientes' }],
            tags: ['C#', '.NET', 'Blazor', 'JavaScript', 'Node.js', 'Python', 'NumPy', 'MySQL'],
          }],
        },
        {
          title: 'Quanta Jr — UNICAMP',
          org: { en: 'Exact Sciences Junior Enterprise', pt: 'Empresa Júnior de Ciências Exatas' },
          category: 'industry',
          location: 'Campinas, SP',
          roles: [{
            title: { en: 'Machine Learning & AI Agents Analyst', pt: 'Analista de Machine Learning e Agentes de IA' },
            start: '2025-02', end: '2025-12',
            bullets: [
              { en: 'Data-science consulting projects applying predictive models and AI agents to real client problems.', pt: 'Projetos de consultoria em ciência de dados aplicando modelos preditivos e agentes de IA a problemas reais de clientes.' },
              { en: 'Project management and technical interface with stakeholders.', pt: 'Gestão de projetos e interface técnica com os stakeholders.' },
            ],
            tags: [L.ml, { en: 'AI Agents', pt: 'Agentes de IA' }, 'Python', { en: 'Project management', pt: 'Gestão de projetos' }],
          }],
        },
        {
          title: 'NASA GeneLab — Analysis Working Group',
          org: 'Multi-Omics AWG · Open Science Data Repository (OSDR)',
          category: 'opensource',
          location: { en: 'Remote / international', pt: 'Remoto / internacional' },
          roles: [{
            title: { en: 'Researcher / Data Scientist', pt: 'Pesquisador / Cientista de Dados' },
            start: '2025-09', end: '2026-05',
            highlights: [{ en: '~77,000 microscopy images', pt: '~77.000 imagens de microscopia' }],
            bullets: [
              { en: 'CNNs in TensorFlow/Keras that classify DNA damage in fluorescence-microscopy images (dataset OSD-366) by radiation source.', pt: 'CNNs em TensorFlow/Keras que classificam danos ao DNA em imagens de microscopia de fluorescência (dataset OSD-366) pela fonte de radiação.' },
              { en: 'Large-volume processing from AWS S3 and metadata analysis with Pandas.', pt: 'Processamento de grandes volumes a partir do AWS S3 e análise de metadados com Pandas.' },
              { en: 'Focus on bioinformatics and space radiation for long-duration missions (ISS).', pt: 'Foco em bioinformática e radiação espacial em missões de longa duração (ISS).' },
            ],
            tags: ['CNN', 'TensorFlow', 'Keras', 'Pandas', 'AWS S3'],
          }],
        },
        {
          title: 'CERN ROOT Framework',
          category: 'opensource',
          location: { en: 'Remote / international', pt: 'Remoto / internacional' },
          roles: [{
            title: { en: 'Open-Source Contributor (C++)', pt: 'Contribuidor Open Source (C++)' },
            start: '2025', end: 'present',
            bullets: [
              { en: 'Implemented the std::UniformRandomBitGenerator interface in TRandom, so it works directly with STL algorithms such as std::shuffle and std::uniform_int_distribution (issue #7979).', pt: 'Implementei a interface std::UniformRandomBitGenerator na classe TRandom, permitindo usá-la diretamente com algoritmos da STL como std::shuffle e std::uniform_int_distribution (issue #7979).' },
              { en: 'Extended the TF1 API to accept lambdas with std::size_t and std::span (C++20) signatures, via compile-time detection with if constexpr (issue #22071).', pt: 'Estendi a API do TF1 para aceitar lambdas com assinaturas std::size_t e std::span (C++20), com detecção em tempo de compilação via if constexpr (issue #22071).' },
              { en: 'Changes reviewed by CERN collaborators, with modern C++17/C++20, Doxygen documentation and test coverage.', pt: 'Mudanças revisadas por colaboradores do CERN, com C++17/C++20 moderno, documentação Doxygen e cobertura de testes.' },
            ],
            tags: ['C++17', 'C++20', 'Doxygen'],
            links: [
              { label: 'Issue #7979', url: 'https://github.com/root-project/root/issues/7979' },
              { label: 'Issue #22071', url: 'https://github.com/root-project/root/issues/22071' },
            ],
          }],
        },
        {
          title: { en: 'UNICAMP — Gleb Wataghin Institute of Physics (IFGW)', pt: 'UNICAMP — Instituto de Física Gleb Wataghin (IFGW)' },
          mark: 'IFGW',
          category: 'research',
          location: 'Campinas, SP',
          roles: [{
            title: { en: 'Undergraduate Researcher — Elastocaloric Effect in Carbon Nanotubes', pt: 'Iniciação Científica — Efeito Elastocalórico em Nanotubos de Carbono' },
            start: '2025-08', end: '2026-05',
            text: {
              en: 'Advised by Prof. Dr. Alexandre Fontes da Fonseca. Presented at the XXXIV Unicamp Undergraduate Research Congress (Oct 2026).',
              pt: 'Orientação do Prof. Dr. Alexandre Fontes da Fonseca. Apresentado no XXXIV Congresso de Iniciação Científica da Unicamp (out. 2026).',
            },
            highlights: [
              { en: 'COP studied over 300–2000 K', pt: 'COP estudado entre 300 e 2000 K' },
              { en: 'Otto-type refrigeration cycles', pt: 'Ciclos de refrigeração tipo Otto' },
            ],
            bullets: [
              { en: 'Analysis of the elastocaloric effect in carbon nanotubes for nanoscale solid-state refrigerators — an ecological alternative to gas-compression technology.', pt: 'Análise do efeito elastocalórico em nanotubos de carbono para refrigeradores de estado sólido em nanoescala — uma alternativa ecológica à compressão de gases.' },
              { en: 'Fully atomistic molecular-dynamics simulations (LAMMPS) of the thermal response (ΔT) of CNTs under strain.', pt: 'Simulações de dinâmica molecular totalmente atomísticas (LAMMPS) da resposta térmica (ΔT) de nanotubos sob deformação.' },
              { en: 'Efficiency (coefficient of performance) across a wide temperature range, simulating Otto-type cycles to validate CNTs as versatile refrigerators.', pt: 'Eficiência (coeficiente de performance) numa ampla faixa de temperatura, simulando ciclos tipo Otto para validar os nanotubos como refrigeradores versáteis.' },
            ],
            tags: [{ en: 'Molecular Dynamics', pt: 'Dinâmica Molecular' }, 'LAMMPS', { en: 'Carbon Nanotubes', pt: 'Nanotubos de Carbono' }],
            media: [DOC.cic],
          }],
        },
        {
          title: { en: 'IEEE International Conference on Image Processing (ICIP 2026)', pt: 'IEEE International Conference on Image Processing (ICIP 2026)' },
          org: 'IEEE Signal Processing Society',
          category: 'service',
          roles: [{
            title: { en: 'Reviewer — workshop track', pt: 'Revisor — trilha de workshops' },
            start: '2026-09',
            text: {
              en: 'Reviewed workshop-track papers for one of the world\'s leading image-processing and computer-vision conferences, evaluating contributions in image processing, computer vision and applied machine learning.',
              pt: 'Revisei artigos da trilha de workshops de uma das principais conferências do mundo em processamento de imagens e visão computacional, avaliando contribuições em processamento de imagens, visão computacional e machine learning aplicado.',
            },
            tags: [{ en: 'Peer review', pt: 'Revisão por pares' }],
          }],
        },
        {
          title: { en: 'WVC 2026 — XXI Workshop on Computer Vision', pt: 'WVC 2026 — XXI Workshop de Visão Computacional' },
          org: 'UNICAMP · IMECC',
          mark: 'WVC',
          category: 'service',
          location: 'Campinas, SP',
          roles: [{
            title: { en: 'Student Support Team', pt: 'Equipe de Apoio Estudantil' },
            id: 'wvc-2026',
            start: '2026-11-16', end: '2026-11-18',
            text: {
              en: 'Member of the Student Support Team at the XXI Workshop on Computer Vision (WVC 2026), held November 16–18, 2026 at Unicamp, chaired by Prof. Dr. João Batista Florindo. Received a certificate of appreciation for the support provided.',
              pt: 'Membro da Equipe de Apoio Estudantil do XXI Workshop de Visão Computacional (WVC 2026), realizado de 16 a 18 de novembro de 2026 na Unicamp, sob coordenação do Prof. Dr. João Batista Florindo. Recebeu certificado de agradecimento pelo apoio prestado.',
            },
            tags: [L.cv, { en: 'Event support', pt: 'Apoio a eventos' }],
            media: [DOC.wvc],
          }],
        },
        {
          title: { en: 'Phoenix Robotics Team — UNICAMP', pt: 'Equipe Phoenix de Robótica — UNICAMP' },
          org: { en: 'Department of Computing', pt: 'Departamento de Computação' },
          category: 'extracurricular',
          location: 'Campinas, SP',
          text: {
            en: 'Interdisciplinary extracurricular group building robots for a range of competitions. Founded in 2000, with 27 titles and 14 active projects.',
            pt: 'Grupo extracurricular interdisciplinar que desenvolve robôs para diversas competições. Fundada em 2000, com 27 títulos e 14 projetos ativos.',
          },
          highlights: [
            { en: '1st nationally — RoboChallenge 2025', pt: '1º nacional — RoboChallenge 2025' },
            { en: '1st nationally — Copa Pinhão 2025', pt: '1º nacional — Copa Pinhão 2025' },
            { en: 'Romania final: 15th/100 · 16th/83', pt: 'Final na Romênia: 15º/100 · 16º/83' },
          ],
          roles: [
            {
              title: { en: 'Team Coordinator', pt: 'Coordenador da Equipe' },
              start: '2025-09', end: '2026-12',
              text: {
                en: 'Machine learning algorithms for virtual line following. The team won the Line Follower category nationally at RoboChallenge 2025 and Copa Pinhão 2025, qualifying for the international final in Bucharest (2026): 15th of 100 in Line Follower Pro and 16th of 83 in Line Follower Turbo.',
                pt: 'Algoritmos de machine learning para seguimento de linha virtual. A equipe venceu a categoria Seguidor de Linha nacionalmente no RoboChallenge 2025 e na Copa Pinhão 2025, classificando-se para a final internacional em Bucareste (2026): 15º de 100 no Line Follower Pro e 16º de 83 no Line Follower Turbo.',
              },
              tags: [L.ml, { en: 'Robotics', pt: 'Robótica' }, { en: 'Control', pt: 'Controle' }],
              media: [DOC.robochallenge],
            },
            { title: { en: 'Member — Computing Department', pt: 'Membro — Departamento de Computação' }, start: '2025-05', end: '2026-12' },
          ],
        },
        {
          title: { en: 'SEMAP — Applied Mathematics Week, UNICAMP', pt: 'SEMAP — Semana da Matemática Aplicada, UNICAMP' },
          category: 'extracurricular',
          location: 'Campinas, SP',
          roles: [{
            title: { en: 'Organizing Committee', pt: 'Comissão Organizadora' },
            start: '2026-11', end: 'present',
            text: {
              en: 'Organizing the 2026 edition: a week of minicourses, round tables, technical visits, lectures and a scientific showcase in applied and computational mathematics.',
              pt: 'Organização da edição de 2026: uma semana de minicursos, mesas-redondas, visitas técnicas, palestras e mostra científica em matemática aplicada e computacional.',
            },
            tags: [L.leadership],
          }],
        },
        {
          title: 'Google',
          category: ['extracurricular', 'service'],
          roles: [{ title: 'Google Student Ambassador', start: '2026-08', end: 'present' }],
        },
        {
          title: 'Study Community BR',
          category: 'leadership',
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

  // ================================================================ Research output
  {
    id: 'publications',
    label: { en: 'Papers & Talks', pt: 'Artigos e Palestras' },
    groups: [
      {
        heading: { en: 'Upcoming', pt: 'Próximos' },
        layout: 'list',
        items: [
          {
            title: 'A Shared Forecast Bias After Brazil\'s 2024 Dengue Mega-Epidemic: Persistence, Depletion and the Limits of Case-Based Models',
            org: 'DSABNS 2027 — Dynamical Systems Applied to Biology and Natural Sciences',
            date: '2027-02',
            location: { en: 'Budapest, Hungary', pt: 'Budapeste, Hungria' },
            badge: { en: 'Contributed talk — accepted', pt: 'Apresentação oral — aceita' },
            links: [{ label: 'dsabns.eu/2027', url: 'https://dsabns.eu/2027/' }],
            media: [DOC.dsabns],
          },
          {
            title: 'Tipping Points Hidden in Snapshots: Backward Bifurcation and Non-Identifiability in a Spatial Epithelial–Immune Model of Breast Histology',
            org: 'DSABNS 2027 — Dynamical Systems Applied to Biology and Natural Sciences',
            date: '2027-02',
            location: { en: 'Budapest, Hungary', pt: 'Budapeste, Hungria' },
            badge: { en: 'Poster — accepted', pt: 'Pôster — aceito' },
            links: [{ label: 'dsabns.eu/2027', url: 'https://dsabns.eu/2027/' }],
            media: [DOC.dsabns],
          },
          {
            title: 'MIA 2027 — Mathematics and Image Analysis',
            org: { en: 'Weierstrass Institute (WIAS) · Humboldt-Universität zu Berlin', pt: 'Instituto Weierstrass (WIAS) · Humboldt-Universität zu Berlin' },
            date: '2027-02',
            location: { en: 'Berlin, Germany', pt: 'Berlim, Alemanha' },
            badge: { en: 'Invited guest of WIAS', pt: 'Convidado do WIAS' },
            text: {
              en: 'Invited by the Weierstrass Institute for Applied Analysis and Stochastics to attend the conference, February 10–12, 2027.',
              pt: 'Convidado pelo Instituto Weierstrass de Análise Aplicada e Estocástica para participar da conferência, de 10 a 12 de fevereiro de 2027.',
            },
          },
        ],
      },
      {
        heading: { en: 'Papers & presentations', pt: 'Artigos e apresentações' },
        layout: 'list',
        items: [
          {
            title: { en: 'Quantization in Local LLMs: Characterization of Energy and Carbon Cost of Inference', pt: 'Quantização em LLMs Locais: Caracterização do Custo Energético e de Carbono da Inferência' },
            org: { en: '3rd BIOS Workshop — Brazilian Institute of Data Science', pt: '3º Workshop BIOS — Instituto Brasileiro de Ciência de Dados' },
            date: '2026',
            badge: { en: 'Accepted paper + presentation', pt: 'Artigo aceito + apresentação' },
            text: 'Ellena, G. M.',
            tags: ['LLMs', { en: 'Green AI', pt: 'IA Verde' }],
          },
          {
            title: { en: 'Interferometry Microscope for Quality Control of Samples in X-ray Cryotomography', pt: 'Microscópio de Interferometria para Controle de Qualidade de Amostras em Criotomografia de Raios X' },
            org: { en: 'CEC — CNPEM Student Congress', pt: 'CEC — Congresso de Estudantes do CNPEM' },
            date: '2026',
            badge: { en: 'Oral — selected', pt: 'Oral — selecionado' },
            text: {
              en: 'PIBIC/CNPq research at LNLS/CNPEM; one of the few students selected to present orally.',
              pt: 'Pesquisa PIBIC/CNPq no LNLS/CNPEM; um dos poucos alunos selecionados para apresentação oral.',
            },
          },
          {
            title: { en: 'Elastocaloric Effect in Carbon Nanotubes: Molecular Dynamics Simulation of a Refrigerating Otto Cycle', pt: 'Efeito Elastocalórico em Nanotubos de Carbono: Simulação por Dinâmica Molecular de um Ciclo Otto Refrigerador' },
            org: { en: 'XXXIV Unicamp Undergraduate Research Congress', pt: 'XXXIV Congresso de Iniciação Científica da Unicamp' },
            date: '2026-10',
            badge: { en: 'Author / presenter', pt: 'Autor / expositor' },
            text: {
              en: 'Presented October 21–23, 2026. Advised by Prof. Dr. Alexandre Fontes da Fonseca (IFGW, UNICAMP).',
              pt: 'Apresentado de 21 a 23 de outubro de 2026. Orientação do Prof. Dr. Alexandre Fontes da Fonseca (IFGW, UNICAMP).',
            },
            media: [DOC.cic],
          },
          {
            title: { en: 'Image Duplication Detection in Scientific Publications via Geometric Matching of Local Features — Multimodal Pipeline', pt: 'Detecção de Duplicação de Imagens em Publicações Científicas por Correspondência Geométrica de Features Locais — Pipeline Multimodal' },
            org: { en: 'SEMAP & SECOMP Scientific Exhibitions', pt: 'Mostras Científicas da SEMAP e da SECOMP' },
            date: '2026',
            text: {
              en: 'Recod.ai research presented at both UNICAMP scientific exhibitions.',
              pt: 'Pesquisa do Recod.ai apresentada nas duas mostras científicas da UNICAMP.',
            },
          },
          {
            title: 'Do DNA Language Models Actually Understand Reverse-Complement Symmetry?',
            org: 'UNIGOU Proceedings — INCBAC',
            date: '2026',
            text: {
              en: 'Cosine similarity says four genomic language models handle reverse complements well; structural metrics (Procrustes, CKA) show only the architecturally equivariant Caduceus preserves the embedding geometry.',
              pt: 'A similaridade de cosseno indica que quatro modelos de linguagem genômicos lidam bem com complementos reversos; métricas estruturais (Procrustes, CKA) mostram que só o Caduceus, equivariante por arquitetura, preserva a geometria dos embeddings.',
            },
            links: [{ label: { en: 'Article', pt: 'Artigo' }, url: 'https://www.incbac.org/unigou-proceedings/?article_id=904#extract-904' }],
          },
        ],
      },
      {
        heading: 'Software',
        layout: 'list',
        items: [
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
      },
    ],
  },

  // ================================================================ Projects
  {
    id: 'projects',
    label: { en: 'Projects', pt: 'Projetos' },
    groups: [{
      layout: 'list',
      items: [
        {
          title: { en: 'AR Fluid Simulation — computer vision and CFD', pt: 'Simulação de Fluidos em RA — visão computacional e CFD' },
          start: '2025-12', end: 'present',
          text: {
            en: 'An interactive particle-physics experience controlled by hand gestures: the webcam tracks the user\'s hands in 3D to manipulate a virtual container whose liquid simulates real physical properties — viscosity, pressure and gravity.',
            pt: 'Uma experiência interativa de física de partículas controlada por gestos: a webcam rastreia as mãos do usuário em 3D para manipular um recipiente virtual cujo líquido simula propriedades físicas reais — viscosidade, pressão e gravidade.',
          },
          tags: [L.cv, 'CFD'],
          links: [
            { label: 'GitHub', url: 'https://github.com/medeirosdev/ARFluidinamics' },
            { label: 'Docs', url: 'https://medeirosdev.github.io/ARFluidinamics/' },
          ],
        },
        {
          title: { en: 'ImageVisLab — real-time image processing', pt: 'ImageVisLab — processamento de imagens em tempo real' },
          start: '2025-12', end: 'present',
          highlights: [{ en: '23 algorithms · 6 categories', pt: '23 algoritmos · 6 categorias' }],
          text: {
            en: 'Point operations, convolution, morphology, edge detection, color and FFT, with real-time histogram comparison, a pixel inspector with distance metrics (Manhattan, Chebyshev, Euclidean), a step-by-step animation mode and live statistics (mean, standard deviation, entropy).',
            pt: 'Operações pontuais, convolução, morfologia, detecção de bordas, cor e FFT, com comparação de histogramas em tempo real, inspetor de pixels com métricas de distância (Manhattan, Chebyshev, euclidiana), modo de animação passo a passo e estatísticas ao vivo (média, desvio padrão, entropia).',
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

  // ================================================================ Awards
  {
    id: 'awards',
    label: { en: 'Awards', pt: 'Prêmios' },
    groups: [
      {
        heading: { en: 'Robotics', pt: 'Robótica' },
        layout: 'list',
        items: [
          {
            title: { en: 'RoboChallenge 17th edition — international final', pt: 'RoboChallenge 17ª edição — final internacional' },
            org: { en: 'Phoenix Robotics Team — representing Brazil', pt: 'Equipe Phoenix de Robótica — representando o Brasil' },
            date: '2026-10',
            location: { en: 'Bucharest, Romania', pt: 'Bucareste, Romênia' },
            badge: { en: '15th/100 Line Follower Pro · 16th/83 Turbo', pt: '15º/100 Line Follower Pro · 16º/83 Turbo' },
            text: {
              en: 'International robotics competition, October 30 – November 1, 2026.',
              pt: 'Competição internacional de robótica, de 30 de outubro a 1º de novembro de 2026.',
            },
            media: [DOC.robochallenge],
          },
          {
            title: { en: 'RoboChallenge 2025 — Line Follower', pt: 'RoboChallenge 2025 — Seguidor de Linha' },
            org: { en: 'Phoenix Robotics Team', pt: 'Equipe Phoenix de Robótica' },
            date: '2025',
            badge: { en: '1st place nationally', pt: '1º lugar nacional' },
            text: { en: 'Qualified the team for the world championship in Romania.', pt: 'Classificou a equipe para o mundial na Romênia.' },
          },
          {
            title: { en: 'Copa Pinhão 2025 — Line Follower', pt: 'Copa Pinhão 2025 — Seguidor de Linha' },
            org: { en: 'Phoenix Robotics Team', pt: 'Equipe Phoenix de Robótica' },
            date: '2025',
            badge: { en: '1st place nationally', pt: '1º lugar nacional' },
          },
        ],
      },
      {
        heading: 'Hackathons',
        layout: 'list',
        items: [
          {
            title: { en: 'SECLIMA Hackathon 2026 — climate and water resources', pt: 'Hackathon SECLIMA 2026 — clima e recursos hídricos' },
            org: { en: 'São Paulo State Government', pt: 'Governo do Estado de São Paulo' },
            date: '2026',
            badge: { en: 'Finalist', pt: 'Finalista' },
          },
          {
            title: { en: 'Don\'t Skip Challenge — SKIP + Adapta', pt: 'Don\'t Skip Challenge — SKIP + Adapta' },
            org: 'Skip · Adapta · NewHack',
            date: '2026-07',
            badge: { en: '10th place nationally', pt: '10º lugar nacional' },
            text: {
              en: 'Team PedidoZero, 30-hour online AI hackathon on "digitizing the real economy": finding operational friction in traditional non-tech sectors and building working AI prototypes to remove it.',
              pt: 'Equipe PedidoZero, hackathon online de IA de 30 horas sobre "digitalizar a economia real": identificar atritos operacionais em setores tradicionais e construir protótipos funcionais de IA para resolvê-los.',
            },
          },
          {
            title: { en: 'WeHandle Hackathon 2026 — LLM / AI', pt: 'Hackathon WeHandle 2026 — LLM / IA' },
            org: 'WeHandle',
            date: '2026-06',
            badge: { en: '3rd place', pt: '3º lugar' },
            text: { en: 'LLM/AI technology to solve trust-score problems for companies.', pt: 'Tecnologia com LLM/IA para resolver problemas de trust score para empresas.' },
          },
          {
            title: { en: 'Gemini Hackathon for Education — Medicine', pt: 'Hackathon Gemini para Educação — Medicina' },
            org: 'Google · Inteli · USP',
            date: '2025-12',
            badge: { en: '5th place nationally', pt: '5º lugar nacional' },
            text: { en: 'A well-being and mental-health solution built with Google ecosystem tools.', pt: 'Uma solução de bem-estar e saúde mental construída com ferramentas do ecossistema Google.' },
          },
          {
            title: 'Wunder Fund — Market State Forecasting Challenge',
            org: 'Wunder Fund',
            date: '2025-12',
            badge: { en: '133rd globally', pt: '133º no mundo' },
            text: {
              en: 'As a quantitative researcher: an ML model predicting market states in high-frequency trading, with inference optimized for low-latency CPU execution.',
              pt: 'Como pesquisador quantitativo: um modelo de ML que prevê estados de mercado em trading de alta frequência, com inferência otimizada para rodar em CPU com baixa latência.',
            },
          },
          {
            title: { en: 'UNISOMA Hackathon 2025 — LLMs / AI for NGOs', pt: 'Hackathon UNISOMA 2025 — LLMs / IA para ONGs' },
            org: 'Unisoma',
            date: '2025-10',
            badge: { en: '1st place', pt: '1º lugar' },
            text: { en: 'An LLM/AI solution that optimizes processes for NGOs.', pt: 'Uma solução com LLMs/IA que otimiza processos de ONGs.' },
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

  // ================================================================ Skills
  {
    id: 'skills',
    label: { en: 'Skills', pt: 'Competências' },
    groups: [
      {
        heading: { en: 'Research & development', pt: 'Pesquisa e desenvolvimento' },
        layout: 'grid',
        items: [
          { title: 'Machine Learning & Deep Learning', tags: [{ en: 'Supervised / unsupervised', pt: 'Supervisionado / não supervisionado' }, 'CNNs', { en: 'Predictive modeling', pt: 'Modelagem preditiva' }, 'TensorFlow', 'Keras', 'scikit-learn', 'PyTorch'] },
          { title: L.cv, tags: [{ en: 'Image processing', pt: 'Processamento de imagens' }, { en: 'Feature extraction', pt: 'Extração de features' }, { en: 'Geometric correspondence', pt: 'Correspondência geométrica' }, { en: 'Fluorescence microscopy', pt: 'Microscopia de fluorescência' }, { en: 'Real-time pipelines', pt: 'Pipelines em tempo real' }] },
          { title: { en: 'Scientific computing', pt: 'Computação científica' }, tags: [{ en: 'Molecular dynamics (LAMMPS)', pt: 'Dinâmica molecular (LAMMPS)' }, { en: 'Numerical analysis', pt: 'Análise numérica' }, { en: 'Physical model fitting', pt: 'Ajuste de modelos físicos' }, { en: 'White-light interferometry', pt: 'Interferometria de luz branca' }, { en: 'Transfer-matrix optics', pt: 'Óptica por matriz de transferência' }] },
          { title: { en: 'Data science', pt: 'Ciência de dados' }, tags: ['AWS S3', 'Pandas', 'NumPy', { en: 'Time series', pt: 'Séries temporais' }, { en: 'Statistics', pt: 'Estatística' }, { en: 'Experimental design', pt: 'Planejamento experimental' }] },
          { title: { en: 'NLP & genomic models', pt: 'NLP e modelos genômicos' }, tags: [{ en: 'Embedding geometry', pt: 'Geometria de embeddings' }, 'DNABERT', 'HyenaDNA', 'Caduceus', 'Procrustes', 'CKA'] },
          { title: { en: 'Research practice', pt: 'Prática de pesquisa' }, tags: [{ en: 'Scientific writing', pt: 'Escrita científica' }, { en: 'Technical documentation', pt: 'Documentação técnica' }, 'CERN ROOT', 'NASA GeneLab', { en: 'Peer review (IEEE ICIP)', pt: 'Revisão por pares (IEEE ICIP)' }] },
        ],
      },
      {
        heading: { en: 'Software engineering', pt: 'Engenharia de software' },
        layout: 'grid',
        items: [
          { title: { en: 'Languages & frameworks', pt: 'Linguagens e frameworks' }, tags: ['C#', '.NET', 'Blazor Server', 'MSTest', 'Python', 'C++', 'Java', 'Spring Boot', 'JavaScript', 'TypeScript', 'Node.js', 'NestJS', 'Express', 'HTML/CSS', 'Bootstrap'] },
          { title: { en: 'Data & infrastructure', pt: 'Dados e infraestrutura' }, tags: ['SQL Server', 'MySQL', 'PostgreSQL', 'MongoDB', 'Prisma', 'Sequelize', 'Mongoose', 'Dapper', 'Docker', { en: 'REST microservices', pt: 'Microsserviços REST' }, 'Git'] },
          { title: { en: 'Operating systems', pt: 'Sistemas operacionais' }, tags: ['Linux', 'Ubuntu', 'Manjaro', 'Kali', 'Pop!_OS'] },
        ],
      },
      {
        heading: { en: 'Languages', pt: 'Idiomas' },
        layout: 'grid',
        items: [
          { title: { en: 'Portuguese', pt: 'Português' }, badge: { en: 'Native', pt: 'Nativo' } },
          { title: { en: 'English', pt: 'Inglês' }, badge: { en: 'Advanced', pt: 'Avançado' } },
          { title: { en: 'French', pt: 'Francês' }, badge: { en: 'Beginner', pt: 'Iniciante' } },
        ],
      },
    ],
  },

  // ================================================================ Education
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
            text: { en: 'Selected coursework:', pt: 'Disciplinas selecionadas:' },
            tags: [
              { en: 'Applied Analysis', pt: 'Análise Aplicada' }, { en: 'Numerical Analysis', pt: 'Análise Numérica' }, { en: 'Biomathematics', pt: 'Biomatemática' },
              { en: 'Combinatorics & Number Theory', pt: 'Combinatória e Teoria dos Números' }, { en: 'Mathematical Physics', pt: 'Física Matemática' },
              { en: 'Computational Geophysics', pt: 'Geofísica Computacional' }, { en: 'Computational Optimization Methods', pt: 'Métodos Computacionais de Otimização' },
              { en: 'Operations Research', pt: 'Pesquisa Operacional' }, { en: 'Mathematical Image Processing & Computational Intelligence', pt: 'Tratamento Matemático de Imagens e Inteligência Computacional' },
              { en: 'Algorithms & Programming', pt: 'Algoritmos e Programação' },
              { en: 'Databases', pt: 'Banco de Dados' }, { en: 'Object-Oriented Programming', pt: 'Programação Orientada a Objetos' },
            ],
          },
          {
            title: { en: 'Specialization in Software Engineering', pt: 'Especialização em Engenharia de Software' },
            org: 'The Hong Kong University of Science and Technology',
            start: '2024-03', end: '2024-10',
            credential: 'J524VAJN41S0',
          },
          {
            title: { en: 'High School', pt: 'Ensino Médio' },
            org: 'Escola Salesiana São José',
            start: '2018-01', end: '2020-12',
          },
        ],
      },
      {
        heading: { en: 'Specialized training', pt: 'Treinamentos especializados' },
        layout: 'grid',
        items: [
          { title: { en: 'XV Proteomics Workshop', pt: 'XV Workshop de Proteômica' }, org: 'CNPEM', date: '2026-11', text: { en: 'In-person, Nov 10–12: proteomics and mass spectrometry with hands-on activities alongside national and international groups.', pt: 'Presencial, 10 a 12/11: proteômica e espectrometria de massas com atividades práticas junto a grupos nacionais e internacionais.' }, media: [DOC.proteomics] },
          { title: { en: 'NB4 — Biosafety Level 4 (high containment)', pt: 'NB4 — Nível de Biossegurança 4 (alta contenção)' }, org: 'CNPEM', date: '2026' },
          { title: { en: 'LN2 — Liquid nitrogen handling', pt: 'LN2 — Manuseio de nitrogênio líquido' }, org: 'CNPEM', date: '2026' },
          { title: { en: 'IX Intronanotox — Nanotechnology & Nanotoxicology', pt: 'IX Intronanotox — Nanotecnologia e Nanotoxicologia' }, org: 'LNNano — CNPEM', date: '2026-10', text: { en: 'In-person, Oct 14–15: introductory course on nanotechnology and nanotoxicology at the Brazilian Nanotechnology National Laboratory.', pt: 'Presencial, 14 e 15/10: curso de introdução à nanotecnologia e à nanotoxicologia no Laboratório Nacional de Nanotecnologia.' }, media: [DOC.intronanotox] },
        ],
      },
      {
        heading: { en: 'Courses', pt: 'Cursos' },
        layout: 'grid',
        items: [
          { title: { en: 'AIMMS software to develop and apply optimization solutions', pt: 'Software AIMMS para desenvolver e aplicar soluções de otimização' }, org: 'UNICAMP · SEMAP · AIMMS', tags: [{ en: 'Optimization', pt: 'Otimização' }] },
          { title: { en: 'Approaching current complex problems with data science', pt: 'Abordando problemas complexos atuais com ciência de dados' }, org: 'UNICAMP · Quanta Jr', tags: [{ en: 'Data Science', pt: 'Ciência de Dados' }] },
          { title: { en: 'Building logical reasoning to solve an optimization problem', pt: 'A construção do raciocínio lógico para a solução de um problema de otimização' }, org: 'UNISOMA · UNICAMP', tags: [{ en: 'Optimization', pt: 'Otimização' }] },
        ],
      },
    ],
  },

  // ================================================================ Certifications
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
        { title: { en: 'Cloud Computing — Docker Training', pt: 'Computação em Nuvem — Treinamento Docker' }, credential: '9F70E70C', tags: ['Docker'] },
        { title: { en: 'Decola Tech Bootcamp — 3rd Edition', pt: 'Bootcamp Decola Tech — 3ª Edição' }, org: 'Avanade', date: '2022-06', credential: '772F6D4B', tags: [L.databases, 'APIs'] },
        { title: 'Spread Fullstack Developer Bootcamp', org: 'Spread Tecnologia', date: '2022-05', credential: '95ABB1D1', tags: [L.databases, 'APIs'] },
        { title: 'Cyber Pre Security', org: 'TryHackMe', date: '2022-05', credential: 'THM-3ILHIRWXFW', tags: ['Git'] },
        { title: 'Strategic Leadership and Management Capstone', org: 'University of Illinois Urbana-Champaign', date: '2022-05', tags: [L.leadership] },
        { title: 'Inclusive Leadership: The Power of Workplace Diversity', org: 'University of Colorado', date: '2022-05', tags: [L.leadership] },
        { title: { en: 'UX / UI: Interface Design', pt: 'UX / UI: Design de Interface' }, org: 'Universidade de São Paulo', date: '2022-05', tags: ['HTML5', 'CSS'] },
        { title: 'Data Processing Using Python', org: 'Nanjing University', date: '2022-05', credential: 'U2TDDTGJS5HB', tags: ['Python', 'SQL'] },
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
        { title: 'Managing Emotions in Times of Uncertainty & Stress', org: 'Yale University', date: '2022-03', tags: [L.leadership] },
        { title: 'HTML', org: 'Curso em Vídeo', date: '2021-11', tags: ['HTML5'] },
        { title: 'Python', org: 'Curso em Vídeo', date: '2021-11', tags: ['Python'] },
        { title: 'Know Thyself — The Value and Limits of Self-Knowledge: The Unconscious', org: 'The University of Edinburgh', date: '2021-11' },
        { title: 'AP® Microeconomics', org: 'MITx', date: '2021-04' },
      ],
    }],
  },

  // ================================================================ Volunteering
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

  // ================================================================ Test scores
  {
    id: 'exams',
    label: { en: 'Admissions', pt: 'Aprovações' },
    groups: [{
      layout: 'grid',
      items: [
        { title: { en: 'UNICAMP 2024 — Statistics and Applied & Computational Mathematics', pt: 'UNICAMP 2024 — Estatística e Matemática Aplicada e Computacional' }, date: '2023-12', badge: { en: 'Admitted', pt: 'Aprovado e convocado' } },
        { title: { en: 'IFSP 2024 — Systems Analysis and Development', pt: 'IFSP 2024 — Análise e Desenvolvimento de Sistemas' }, badge: { en: 'Admitted', pt: 'Aprovado' } },
        { title: { en: 'EsPCEx 2024 — Brazilian Army Cadet Preparatory School', pt: 'EsPCEx 2024 — Escola Preparatória de Cadetes do Exército' }, date: '2023-09', score: { en: '78.69', pt: '78,69' }, badge: { en: 'Called up', pt: 'Convocado' } },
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
})();
