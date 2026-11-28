/* ============================================================
   DATA — all the content of the site.
   Edit this file to change the text. You do not need to edit
   index.html or main.js.

   Text format in prose fields:
     **bold**   *italic*   [link text](https://url)
   An empty "url" hides that link.
   ============================================================ */

window.CV = {
  name: 'Andres L. Marin',
  // The site shows this name in bold in every author list.
  me: 'Andres L. Marin',
  role: 'Postdoctoral Researcher',
  photo: 'assets/img/photo.jpg',
  updated: 'November 2026',

  links: [
    { label: 'email', url: 'mailto:andreslaverdemarin@gmail.com' },
    { label: 'linkedin', url: 'https://www.linkedin.com/in/andreslaverdemarin/' },
    { label: 'scholar', url: 'https://scholar.google.com/citations?user=LQNc3foAAAAJ&hl=es' },
    { label: 'github', url: 'https://github.com/AndresLaverdeMarin' },
    { label: 'orcid', url: 'https://orcid.org/0000-0002-9578-4412' },
  ],

  about: [
    "I am a Scientific Project Officer at the [Joint Research Centre](https://joint-research-centre.ec.europa.eu/what-we-do/scientific-activities-area/climate-energy-and-mobility_en) of the European Commission. I am also an associated researcher at the [Social and Behavioral Data Science Lab](https://www.polver.uni-konstanz.de/social-data-science-lab/), University of Konstanz. I hold a Ph.D. in Computer Science from the Universitat Politècnica de València (VRAIN), with a background in Theoretical Physics and Data Science. My research is in **computational social science**: public discourse, opinion dynamics and collective behavior. My methods are natural language processing, large language models as measurement instruments, and opinion dynamics models from statistical physics. Applications of my work include sustainable transport and evidence for European policy.",
  ],

  // Newest first.
  news: [
    { date: 'May 2026', text: 'Gave the talk [LLMs as a Reader: Extracting Topics from Text](#talks) at the MeToD workshop, University of Calabria.' },
    { date: 'Oct 2025', text: 'Started a research visit at the Social Data Science Lab, University of Konstanz.' },  ],

  // Newest first. "venue" accepts *italic* and **bold**.
  publications: [
    {
      title: 'Collective Behavior of AI Agents: the Case of Moltbook',
      authors: ['Giordano De Marzo', 'Andres L. Marin', 'David Garcia'],
      venue: '*arXiv preprint* 2602.09270',
      year: 2026,
      links: [
        { label: 'arxiv', url: 'https://arxiv.org/abs/2602.09270' },
        { label: 'pdf', url: 'https://arxiv.org/pdf/2602.09270' },
      ],
    },
    {
      title: 'Comparative Analysis of Public and Expert Perceptions of Electrified Vehicles in the European Union',
      authors: ['Andromachi Mourtzouchou', 'Andres L. Marin', 'Lorenzo Laveneziana', 'Alessandro Tansini', 'Jaime Suarez', 'Ada Garus', 'Monica Grosso', 'Fernando Martinez-Plumed', 'Ruben Cordera', 'Georgios Fontaras', 'Biagio Ciuffo'],
      venue: '*Nature Scientific Reports*',
      year: 2025,
      links: [
        { label: 'doi', url: 'https://doi.org/10.1038/s41598-025-06071-0' },
      ],
    },
    {
      title: 'Human or Machine: A Novel Deep Learning Framework for Autonomous Driver Identification Based on Vehicle Trajectories',
      authors: ['Andres L. Marin', 'Fernando Martinez-Plumed', 'Maria Jose Ramirez-Quintana', 'Konstantinos Mattas', 'Georgios Fontaras', 'Georgios Kouvelas', 'Anastasios Makridis', 'Michail A. Makridis'],
      venue: '*IEEE Transactions on Intelligent Transportation Systems*',
      year: 2025,
      links: [
        { label: 'doi', url: 'https://doi.org/10.1109/TITS.2025.3628491' },
        { label: 'code', url: 'https://github.com/AndresLaverdeMarin/Decoding-Driver-Type' },
      ],
    },
    {
      title: 'Follow the leader: a deep reinforcement learning framework for safe and efficient autonomous car-following',
      authors: ['Andres L. Marin', 'Fernando Martinez-Plumed', 'Michail A. Makridis', 'Alessandro Tansini', 'Luca Pulvirenti', 'Jaime Suarez Corujo', 'Dimitrios Komnos', 'Maria Jose Ramirez-Quintana', 'Carlos Monserrat', 'Georgios Fontaras'],
      venue: '*Journal of Intelligent Transportation Systems*',
      year: 2025,
      links: [
        { label: 'doi', url: 'https://doi.org/10.1080/15472450.2025.2576907' },
        { label: 'pdf', url: 'https://www.tandfonline.com/doi/full/10.1080/15472450.2025.2576907' },
        { label: 'data', url: 'https://code.europa.eu/jrc-legent/legent-data/-/tree/main/JRC_Real_World_Driving_Data?ref_type=heads' },
      ],
    },
    {
      title: 'Learning from the Real-World: Insights on Light-Vehicle Efficiency and CO2 Emissions from Long-Term On-Board Fuel Consumption Data Collection',
      authors: ['Alessandro Tansini', 'Andres L. Marin', 'Jaime Suarez', 'Nestor F. Aguirre', 'Georgios Fontaras'],
      venue: '*Energy Conversion and Management*, Volume 335',
      year: 2025,
      links: [
        { label: 'doi', url: 'https://doi.org/10.1016/j.enconman.2025.119816' },
        { label: 'data', url: 'https://code.europa.eu/jrc-legent/legent-data/-/tree/main/OBFCM/light_duty_vehicles?ref_type=heads' },
      ],
    },
    {
      title: 'A science-based approach to classifying light vehicles in Europe: methodology and case studies',
      authors: ['Lorenzo Laveneziana', 'Andres L. Marin', "Dermot O'Brien", 'Matteo Prussi', 'Georgios Fontaras'],
      venue: '*Nature Scientific Reports*',
      year: 2025,
      links: [
        { label: 'doi', url: 'https://doi.org/10.1038/s41598-025-90625-9' },
        { label: 'code', url: 'https://code.europa.eu/jrc-ldv/vehi-cl-e' },
      ],
    },
    {
      title: 'Towards zero CO2 emissions: Insights from EU vehicle on-board data',
      authors: ['Jaime Suarez', 'Alessandro Tansini', 'Markos A. Ktistakis', 'Andres L. Marin', 'Dimitrios Komnos', 'Jelica Pavlovic', 'Georgios Fontaras'],
      venue: '*Science of The Total Environment*, Volume 1001',
      year: 2025,
      links: [
        { label: 'doi', url: 'https://doi.org/10.1016/j.scitotenv.2025.180454' },
      ],
    },
    {
      title: 'Introducing Hybrid Vehicle Dynamics in Microscopic Traffic Simulation',
      authors: ['Yinglong He', 'Konstantinos Mattas', 'Michail A. Makridis', 'Dimitrios Komnos', 'Andres L. Marin', 'Georgios Fontaras'],
      venue: '*IEEE Transactions on Intelligent Transportation Systems*',
      year: 2024,
      links: [
        { label: 'paper', url: 'https://ieeexplore.ieee.org/document/10480911' },
        { label: 'code', url: 'https://code.europa.eu/jrc-ldv/co2mpas-driver' },
      ],
    },
    {
      title: 'Risk assessment for the 2024 In-Service Verification (ISV) of CO2 emissions of Light-Duty Vehicles',
      authors: ['Andres L. Marin'],
      venue: '*JRC Technical Report*',
      year: 2024,
      links: [
        { label: 'paper', url: 'https://publications.jrc.ec.europa.eu/repository/handle/JRC136298' },
      ],
    },
    {
      title: 'Observations on the Driving of Plug-In Hybrid Cars in Real-World Conditions',
      authors: ['Jaime Suarez', 'Andres L. Marin', 'Alessandro Tansini', 'Markos A. Ktistakis', 'Dimitrios Komnos', 'Georgios Fontaras'],
      venue: 'Smart Energy for Smart Transport, *CSUM 2022*, Lecture Notes in Intelligent Transportation and Infrastructure',
      year: 2023,
      links: [
        { label: 'doi', url: 'https://doi.org/10.1007/978-3-031-23721-8_12' },
      ],
    },
    {
      title: 'Understanding the fuel consumption of plug-in hybrid electric vehicles: a real-world case study',
      authors: ['Andres L. Marin'],
      venue: '*UPV Technical Report*',
      year: 2022,
      links: [
        { label: 'paper', url: 'https://aplicat.upv.es/portalEd/UpvGEStore/products/p_6328-1-1' },
      ],
    },
    {
      title: 'An Analysis of Modern Vehicle Road Loads for Fleetwide Energy Consumption Modelling',
      authors: ['Andres L. Marin'],
      venue: '*SAE Technical Paper 2021-24-0080*',
      year: 2021,
      links: [
        { label: 'paper', url: 'https://www.sae.org/publications/technical-papers/content/2021-24-0080/' },
      ],
    },
    {
      title: 'Quantum percolation in complex networks',
      authors: ['Andres L. Marin'],
      venue: 'BSc thesis, *Universitat de Barcelona*',
      year: 2018,
      links: [
        { label: 'paper', url: 'https://diposit.ub.edu/items/a34dc0f9-509b-4b0e-b4b6-e96808d40d22' },
      ],
    },
  ],

  talks: [
    {
      title: 'LLMs as a Reader: Extracting Topics from Text',
      event: '2nd Workshop on Frontiers in Measurement and Survey Methods (MeToD)',
      date: 'May 2026',
      place: 'University of Calabria',
      links: [
        { label: 'slides', url: 'https://andreslaverdemarin.github.io/llm-topic-extraction/' },
        { label: 'pdf', url: 'https://github.com/AndresLaverdeMarin/llm-topic-extraction/raw/main/slides-export.pdf' },
        { label: 'code', url: 'https://github.com/AndresLaverdeMarin/llm-topic-extraction' },
      ],
    },
  ],

  // Entry fields: when, title, sub, detail. "detail" keeps line breaks.
  education: [
    // TODO: add the end date of the PhD (for example 'Dec 2021 — 2025').
    { when: 'Dec 2021 —', title: 'Universitat Politècnica de València (UPV)', sub: 'PhD in Computer Science', detail: 'My PhD research combined **AI** and **computational social science**. I used natural language processing to measure public perception of electric vehicles. I used deep learning and reinforcement learning to model driver behavior. Applications include real-world vehicle energy consumption.' },
    { when: '2019 — 2020', title: 'Universitat Oberta de Catalunya', sub: 'MSc in Data Science', detail: 'Neural networks to search for Galactic Binaries in [LISA Pathfinder](https://www.esa.int/missions/about-us/directorates/science/lisa-pathfinder-overview) synthetic data.' },
    { when: '2019 — 2020', title: "Institut d'Estudis Espacials de Catalunya (IEEC)", sub: 'MSc in Space Studies (AI specialization)', detail: 'AI application in search of galactic binaries in [LISA Pathfinder](https://www.esa.int/missions/about-us/directorates/science/lisa-pathfinder-overview) data.' },
    { when: '2012 — 2019', title: 'Universitat de Barcelona', sub: 'BSc in Theoretical Physics', detail: '[Thesis](https://diposit.ub.edu/items/a34dc0f9-509b-4b0e-b4b6-e96808d40d22) on quantum percolation in complex networks.' },
  ],

  research: [
    { when: 'May 2020 — Present', title: 'Joint Research Centre (European Commission)', sub: 'Scientific Project Officer', detail: 'I apply computational social science to the transition to electric vehicles (EVs). I use natural language processing and large language models to measure public discourse on EVs in social media across EU regions. I identify adoption barriers and topic frames, and I compare them with regional income and EV adoption. I also compared public and expert perceptions of electrified vehicles in the EU.' },
    { when: 'Oct 2025 — Nov 2025', title: 'University of Konstanz, Social Data Science Lab', sub: 'Research Visitor', detail: 'Information and opinion propagation through LLM systems. Social media data analysis across platforms. Misinformation propagation patterns.' },
    { when: 'Mar 2024', title: 'University of Bristol', sub: 'PhD Student Visitor', detail: 'Trustworthy AI for transport.' },
    { when: 'Jul 2020 — Sep 2021', title: "Institut d'Estudis Espacials de Catalunya (IEEC)", sub: 'External Collaborator', detail: 'Automated data preprocessing pipelines for gravitational wave data. ANN architectures for overlapping gravitational wave source estimation.' },
  ],

  work: [
    { when: 'Apr 2019 — May 2020', title: 'Mind Analytics', sub: 'Data Scientist', detail: 'RPA systems, end-to-end data pipelines and Qlik dashboards for business KPIs.' },
    { when: 'Aug 2015 — Apr 2019', title: 'Giesecke+Devrient Mobile Security', sub: 'Software Engineer', detail: 'Design and validation of EMV credit card profiles for secure payment transactions.' },
  ],

  teaching: [
    { when: 'Sep 2021 — Jul 2023', title: 'Universitat Oberta de Catalunya', sub: 'Data Science Programming Lecturer', detail: 'Course materials and coding exercises with Python, Pandas, Scikit-learn and TensorFlow/PyTorch.' },
  ],
};
