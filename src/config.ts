export interface Figure {
  id?: string;
  src: string;
  srcSmall?: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  note?: string;
  source?: string;
  link?: string;
  maxDisplayWidth?: number;
}

export interface Project {
  slug: string;
  visual: "forecast" | "densenet";
  name: string;
  category: string;
  summary: string;
  method: string;
  result: string;
  skills: string[];
  code?: string;
}

export interface Publication {
  project: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  note: string;
  link: string;
  doi?: string;
  figures: Figure[];
}

const projects: Project[] = [
  {
    slug: "air-quality",
    visual: "forecast",
    name: "Forecasting air pollution",
    category: "Graph neural networks",
    summary: "Predicting urban NO₂ levels in the Netherlands with a physics-informed graph neural network.",
    method:
      "A pollution sensor tells you what’s happening at one point in a city. To forecast what comes next, we modelled the connections between sites and the changes in pollution over time. Our model combines graph convolutions with a gated recurrent unit. During training, a physics term in the loss function penalises predictions that break physical constraints.",
    result:
      "The physics-informed model outperformed the graph and recurrent baselines. Its advantage grew as we reduced the amount of training data. I presented this work at the ECAI 2025 workshop on Machine Learning Meets Differential Equations in Bologna.",
    code: "https://github.com/nickash2/forecasting_smog_DL_GNN/tree/physics",
    skills: ["Python", "PyTorch", "Graph neural networks", "Physics-informed learning"],
  },
  {
    slug: "oct-imaging",
    visual: "densenet",
    name: "Cancer detection with OCT",
    category: "Medical imaging",
    summary:
      "Classifying multi-spectral images of colorectal tissue with researchers at Harvard Medical School.",
    method:
      "At the KIOS Research and Innovation Center, I worked on colorectal cancer detection with researchers at Harvard Medical School. We used en face images from multi-spectral optical coherence tomography (OCT). I built and optimised a classifier based on DenseNet121, a network that reuses features across layers.",
    result:
      "The classifier achieved 91% accuracy on the image classification task. We published our findings at SPIE in 2025.",
    skills: ["Python", "PyTorch", "TensorFlow", "Computer vision", "Biomedical imaging"],
  },
];

const publications: Publication[] = [
  {
    project: "air-quality",
    title: "Physics-Informed Graph Neural Networks for Air Pollution Forecasting in the Netherlands",
    authors: "N. Assiotis et al.",
    venue: "ECAI · PMLR",
    year: 2025,
    note: "Machine Learning Meets Differential Equations workshop, Bologna, Italy",
    link: "https://proceedings.mlr.press/v277/assiotis25a",
    figures: [
      {
        src: "/figures/pi-gnn-architecture-1200.webp",
        srcSmall: "/figures/pi-gnn-architecture-680.webp",
        width: 1200,
        height: 309,
        alt: "The GNN prediction feeds a data loss and a physics loss, which are combined in the training objective.",
        caption: "The model combines the data loss with a weighted physics loss.",
      },
      {
        id: "forecast",
        src: "/figures/no2-forecast-1181.webp",
        srcSmall: "/figures/no2-forecast-640.webp",
        width: 1181,
        height: 702,
        alt: "Three hourly NO₂ charts. The forecasts in red follow the measured concentrations in black through peaks and troughs in Amsterdam, Rotterdam and Utrecht.",
        caption:
          "PI-GCN-GRU forecasts (red) and measured NO₂ concentrations (black) on the test set, 9–13 December.",
        note: "The project chart and homepage animation use approximate hourly values from the three red curves. The surface between the cities is illustrative.",
        source: "Fig. 3 in the paper",
        link: "https://proceedings.mlr.press/v277/assiotis25a",
      },
    ],
  },
  {
    project: "oct-imaging",
    title: "Deep learning classification of en face multi-spectral optical coherence tomography images",
    authors: "N. Assiotis et al.",
    venue: "SPIE",
    year: 2025,
    note: "In collaboration with Harvard Medical School",
    link: "https://www.spiedigitallibrary.org/conference-proceedings-of-spie/13305/3042820/Deep-learning-classification-of-en-face-multi-spectral-optical-coherence/10.1117/12.3042820.short",
    doi: "https://doi.org/10.1117/12.3042820",
    figures: [
      {
        src: "/figures/densenet121-architecture-470.webp",
        width: 470,
        height: 168,
        maxDisplayWidth: 564,
        alt: "DenseNet121 uses four dense blocks separated by transition layers, followed by average pooling, a dense layer and softmax.",
        caption: "DenseNet121, the network used in this work.",
        source: "Image by Jee et al. (2022).",
      },
    ],
  },
];

export const siteConfig = {
  name: "Nicholas Assiotis",
  title: "Machine Learning Engineer",
  description:
    "Machine learning projects, published research and blog posts by Nicholas Assiotis, an ML engineer and MSc student in AI at Leiden University.",
  accentColor: "#8bb5ff",
  social: {
    email: "contact@nickash.dev",
    linkedin: "https://www.linkedin.com/in/nicholas-assiotis/",
    github: "https://github.com/nickash2",
  },
  resume: "https://drive.google.com/file/d/1y4E7yr3eh-6XBZzMdOFuN1OhfSpNMGGH/view?usp=sharing",
  focus: "ML engineering · Research · Blog",
  introduction:
    "I’m an ML engineer and MSc student in AI at Leiden University. I take ideas from research through to production and write about the process.",
  aboutMe:
    "I’m Swiss-Cypriot and interested in how AI systems learn to make decisions. At LT\u00a0Game, I build predictive models and the infrastructure that runs them. At Leiden, I help teach deep learning and social network analysis.",
  skills: ["Python", "PyTorch", "TensorFlow/Keras", "NumPy", "Pandas", "Docker", "AWS"],
  projects,
  publications,
  experience: [
    {
      company: "Leiden University",
      title: "Teaching Assistant",
      dateRange: "Sep 2026 – Present",
      logo: "/logos/leiden_logo.jpeg",
      bullets: [
        "Supporting tutorials and workgroups for Introduction to Deep Learning and Social Network Analysis for Computer Scientists.",
        "Grading assignments, assessing students' abilities, and helping students prepare for exams.",
      ],
    },
    {
      company: "LT Game Limited",
      title: "Machine Learning Engineer",
      dateRange: "Oct 2024 – Present",
      logo: "/logos/ltgame_logo.jpeg",
      bullets: [
        "Developing and deploying machine learning models for predictive analytics and game optimization.",
        "Building data pipelines and model-serving infrastructure on AWS for scalable experimentation.",
        "Collaborating remotely across research and engineering teams to apply deep learning in real-world settings.",
      ],
    },
    {
      company: "KIOS Research and Innovation Center of Excellence",
      title: "Student Research Collaborator",
      dateRange: "Sep 2024 – Dec 2024",
      logo: "/logos/kios_logo.jpeg",
      bullets: [
        "Contributed to a joint research project with Harvard Medical School on deep learning for medical imaging.",
        "Developed and optimized DenseNet-based models for multi-spectral OCT image classification, published at SPIE 2025.",
        "Analyzed and visualized large-scale biomedical datasets using Python, TensorFlow, and PyTorch.",
      ],
    },
    {
      company: "KIOS Research and Innovation Center of Excellence",
      title: "Research Intern – Undergraduate Research Opportunities Program",
      dateRange: "Jul 2024 – Sep 2024",
      logo: "/logos/kios_logo.jpeg",
      bullets: [
        "Applied CNN architectures to analyze complex medical datasets for journal and conference publications.",
        "Enhanced model performance through hyperparameter tuning and data augmentation in TensorFlow and Keras.",
        "Collaborated with domain experts to ensure research accuracy and contributed to documentation for publication.",
      ],
    },
    {
      company: "Makercie RUG – University of Groningen",
      title: "Software Department Member",
      dateRange: "Sep 2023 – Aug 2024",
      logo: "/logos/makercie_logo.jpeg",
      bullets: [
        "Led design and software integration of an autonomous rover for the European Rover Challenge.",
        "Implemented navigation algorithms using neural networks and sensor fusion for real-time pathfinding.",
        "Worked in a hybrid team environment using Python, C, and ROS for embedded robotics systems.",
      ],
    },
    {
      company: "Makercie RUG – University of Groningen",
      title: "Training & Tech Support Member",
      dateRange: "Jun 2023 – Sep 2023",
      logo: "/logos/makercie_logo.jpeg",
      bullets: [
        "Conducted technical workshops on Python, ROS, and Gazebo simulation for new team members.",
        "Created internal documentation and troubleshooting guides to streamline development workflows.",
        "Supported team training and competition preparation through mentoring and hands-on demos.",
      ],
    },
  ],
  education: [
    {
      school: "Leiden University",
      degree: "Master of Science (MSc) in Computer Science – Artificial Intelligence Specialisation",
      dateRange: "Sep 2025 – Jul 2027",
      logo: "/logos/leiden_logo.jpeg",
      achievements: [
        "Focus on advanced machine learning, reinforcement learning, and data-driven decision intelligence.",
        "Developing research on physics-informed AI and large-scale neural systems.",
        "Relevant coursework: Deep Learning, Reinforcement Learning, Probabilistic AI, and Data-Intensive Computing.",
      ],
    },
    {
      school: "University of Groningen",
      degree: "Bachelor of Science (BSc) in Artificial Intelligence",
      dateRange: "Sep 2022 – Jul 2025",
      logo: "/logos/rug_logo.jpeg",
      achievements: [
        "Graduated with distinction (8.5/10) for Bachelor Thesis on Graph Neural Networks for Air Pollution Forecasting.",
        "Published research at ECAI 2025 @ PMLR and SPIE 2025 in collaboration with Harvard Medical School.",
        "Active member of Cover and Makercie RUG; contributed to European Rover Challenge robotics projects.",
      ],
    },
  ],
};
