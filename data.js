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
  role: 'AI Scientist & Postdoctoral Researcher',
  photo: 'assets/img/photo.jpg',
  updated: 'November 2026',

  links: [
    { label: 'email', url: 'mailto:andreslaverdemarin@gmail.com' },
    { label: 'linkedin', url: 'https://www.linkedin.com/in/andreslaverdemarin/' },
    { label: 'scholar', url: 'https://scholar.google.com/citations?user=LQNc3foAAAAJ&hl=es' },
    { label: 'github', url: 'https://github.com/AndresLaverdeMarin' },
    { label: 'orcid', url: 'https://orcid.org/0000-0002-9578-4412' },
    { label: 'cv', url: 'assets/docs/cv.pdf' },
  ],

  about: [
    "Doctor in AI from the Universitat Politècnica de València (VRAIN Institute) and Scientific Project Officer at the European Commission's [Joint Research Centre](https://joint-research-centre.ec.europa.eu/what-we-do/scientific-activities-area/climate-energy-and-mobility_en), with an associated position at the [Social and Behavioral Data Science Lab](https://www.polver.uni-konstanz.de/social-data-science-lab/) (University of Konstanz). I work on AI and social data science applied to sustainable transport, from public discourse analysis to behavioral modeling. Background in Theoretical Physics and AI, with experience in machine learning, deep learning, and NLP.",
    "Going forward, I'm increasingly focused on social data science: understanding how public discourse, opinion dynamics, and collective behavior shape and policy decisions. I'm particularly interested in applying computational methods like topic modeling, sentiment analysis, and opinion dynamics models rooted in statistical physics to study how societies engage with sustainability transitions. My goal is to produce research that informs evidence-based policy, especially within the European context.",
  ],

  // Newest first.
  news: [
    { date: 'May 2026', text: 'Gave the talk [LLMs as a Reader: Extracting Topics from Text](#talks) at the MeToD workshop, University of Calabria.' },
    { date: 'Oct 2025', text: 'Started a research visit at the Social Data Science Lab, University of Konstanz.' },
    { date: 'Nov 2022', text: 'My PhD project was selected in the top 10 of the TRA VISIONS Young Researcher Competition.' },
  ],

  // Newest first. "venue" accepts *italic* and **bold**.
  publications: [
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
        { label: 'paper', url: 'http://diposit.ub.edu/dspace/handle/2445/125075' },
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
    { when: 'Dec 2021 —', title: 'Universitat Politècnica de València (UPV)', sub: 'PhD in Computer Science', detail: 'The gap between laboratory and real-world vehicle performance, studied with AI: energy consumption modeling, driver behavior analysis and NLP-based public perception studies.' },
    { when: '2019 — 2020', title: 'Universitat Oberta de Catalunya', sub: 'MSc in Data Science', detail: 'Neural networks to search for Galactic Binaries in LISA synthetic data.' },
    { when: '2019 — 2020', title: "Institut d'Estudis Espacials de Catalunya (IEEC)", sub: 'MSc in Space Studies (AI specialization)', detail: 'AI application in search of galactic binaries in LISA data.' },
    { when: '2012 — 2019', title: 'Universitat de Barcelona', sub: 'BSc in Physics', detail: 'Thesis on quantum percolation in complex networks.' },
  ],

  research: [
    { when: 'May 2020 — Present', title: 'Joint Research Centre (European Commission)', sub: 'Scientific Project Officer, Sustainable Transport Unit', detail: 'Data analysis and modelling from real-world test campaigns. Cloud-based transport analytics on AWS and Google Cloud. ML for energy-saving applications in transport. Regulatory software tools for WLTP.' },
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

  awards: [
    { when: 'Nov 2022', title: 'Young Researcher Competition — Top 10 PhD projects in road transportation', sub: 'TRA VISIONS' },
    { when: 'Feb 2020', title: 'Amadeus for Developers Award for Best Technology Solution', sub: 'Amadeus', detail: 'Best technological solution with Amadeus APIs, with the Ecofriendfly project.' },
    { when: 'Feb 2020', title: '1st Prize — Barcelona Miro in CUBE Hackathon', sub: 'Miro in CUBE', detail: 'First prize with the Ecofriendfly project.' },
  ],
};
