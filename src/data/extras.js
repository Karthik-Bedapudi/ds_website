// Hackathons, projects, skill tracks and career roles shown across the portal.
// Dates are indicative for the current academic year.

export const hackathons = [
  {
    name: "Smart India Hackathon",
    host: "Ministry of Education, Govt. of India",
    when: "Feb 2027 · 36 hours · hybrid",
    mode: "Team of 6",
    prize: "₹1,00,000 per winning team",
    tags: ["Python", "Open data", "Social impact"],
    fits: ["AI & ML Engineer", "Data Scientist", "ML Engineer", "Full-Stack AI Developer"],
    status: "Open",
    note: "Problem statements drop in December. Pick one with a public dataset so you can show a working model, not slides.",
  },
  {
    name: "Amazon ML Challenge",
    host: "Amazon India",
    when: "Mar 2027 · online, 2 weeks",
    mode: "Solo or pair",
    prize: "Internship interviews + ₹5,00,000",
    tags: ["NLP", "Tabular ML", "Feature engineering"],
    fits: ["AI & ML Engineer", "Data Scientist", "ML Engineer"],
    status: "Open",
    note: "The leaderboard rewards a clean validation split and disciplined feature work more than exotic models.",
  },
  {
    name: "Cloud Sprint by AWS Educate",
    host: "AWS Educate",
    when: "Jan 2027 · 8 hours · virtual",
    mode: "Team of 3",
    prize: "Credits + certification vouchers",
    tags: ["Serverless", "IAM", "Cost design"],
    fits: ["Cloud Solutions Architect", "Cloud Engineer"],
    status: "Open",
    note: "Judges score the architecture diagram first. Draw the queue, the role and the bucket before you write a line of code.",
  },
  {
    name: "Hack This Fall",
    host: "Community run, Hyderabad",
    when: "Apr 2027 · 24 hours · in person",
    mode: "Team of 4",
    prize: "₹75,000 pool",
    tags: ["Full stack", "APIs", "Design"],
    fits: ["AI & ML Engineer", "Full-Stack AI Developer", "Data Scientist"],
    status: "Coming soon",
    note: "Good place to pair a data model with a real interface. One person owns the demo script from hour one.",
  },
  {
    name: "Kaggle Playground Series",
    host: "Kaggle",
    when: "Rolling, monthly",
    mode: "Solo",
    prize: "Ranking and badges",
    tags: ["Tabular", "Validation", "XGBoost"],
    fits: ["AI & ML Engineer", "Data Scientist", "ML Engineer"],
    status: "Rolling",
    note: "Use it as a weekly gym. Two submissions a month keeps your feature habit alive.",
  },
  {
    name: "Smart India Hackathon · Cloud track",
    host: "MeitY",
    when: "Sep 2027 · 36 hours",
    mode: "Team of 6",
    prize: "₹1,00,000 per winning team",
    tags: ["Multi-cloud", "Terraform", "Observability"],
    fits: ["Cloud Solutions Architect"],
    status: "Not yet open",
    note: "Keep a Terraform skeleton from a past project ready. Reuse beats rebuilding under a clock.",
  },
];

export const projects = [
  {
    name: "Campus attendance predictor",
    kind: "Course project",
    stack: ["pandas", "scikit-learn", "matplotlib"],
    summary:
      "Predicts which students fall under 75% attendance before mid-semester, using two weeks of register data.",
    result: "Early warning reached 82% recall at the 75% threshold.",
    link: "",
  },
  {
    name: "Library shelf organiser",
    kind: "Hackathon build",
    stack: ["Pyodide", "React", "TF-IDF"],
    summary:
      "Takes a book title and suggests a shelf by grouping titles with a small TF-IDF model, all in the browser.",
    result: "Runs offline, no server, 0.4 s per suggestion.",
    link: "",
  },
  {
    name: "Cloud cost notebook",
    kind: "Self study",
    stack: ["boto3", "pandas", "S3"],
    summary:
      "Reads a month of billing exports and shows the five services that grew the most, with a week-by-week view.",
    result: "Caught an idle NAT gateway worth ₹4,200 a month.",
    link: "",
  },
  {
    name: "Telugu headline summariser",
    kind: "Mini research",
    stack: ["Transformers", "Hugging Face", "Streamlit"],
    summary:
      "Summarises a Telugu news article into three sentences with a fine-tuned mT5 model.",
    result: "ROUGE-L 0.31 on 200 held-out articles.",
    link: "",
  },
  {
    name: "Notes to flashcards",
    kind: "Tool",
    stack: ["Python", "regex", "JSON"],
    summary:
      "Turns a markdown module note into question and answer cards with one command.",
    result: "Used on all 10 modules in this library.",
    link: "",
  },
  {
    name: "Rooftop rain estimator",
    kind: "Data story",
    stack: ["GeoPandas", "Matplotlib"],
    summary:
      "Combines rainfall records with building outlines to estimate harvestable rainwater per block.",
    result: "Published as a four-chart notebook the department reused.",
    link: "",
  },
];

export const skillTracks = [
  {
    name: "Python for data",
    level: 100,
    topics: ["NumPy", "pandas", "clean code", "typing"],
    next: "Complete",
    colour: "violet",
  },
  {
    name: "Machine learning",
    level: 100,
    topics: ["split and score", "trees", "clustering"],
    next: "Complete",
    colour: "teal",
  },
  {
    name: "Deep learning",
    level: 67,
    topics: ["CNNs", "RNNs", "transformers", "regularisation"],
    next: "Finish transformers",
    colour: "amber",
  },
  {
    name: "PyTorch for DL",
    level: 10,
    topics: ["tensors", "autograd", "training loop"],
    next: "Small CNN on MNIST",
    colour: "violet",
  },
  {
    name: "LangChain & LangGraph",
    level: 50,
    topics: ["chains", "tools", "agents", "graphs"],
    next: "One agent with a tool",
    colour: "teal",
  },
];

export const challenges = [
  { id: "c1", title: "Remove duplicates without losing the first row", track: "Python", level: "Easy" },
  { id: "c2", title: "Find the IQR outliers in a score column", track: "Statistics", level: "Easy" },
  { id: "c3", title: "Write a groupby that returns two aggregates", track: "pandas", level: "Easy" },
  { id: "c4", title: "Plot a histogram with 20 bins and a mean line", track: "Matplotlib", level: "Medium" },
  { id: "c5", title: "Split, scale and score a kNN model", track: "ML", level: "Medium" },
  { id: "c6", title: "Explain variance kept by two PCA components", track: "ML", level: "Medium" },
  { id: "c7", title: "Write a policy that allows one bucket only", track: "Cloud", level: "Medium" },
  { id: "c8", title: "Join three tables and keep the null rows", track: "SQL", level: "Hard" },
  { id: "c9", title: "Handle an imbalanced class honestly", track: "ML", level: "Hard" },
  { id: "c10", title: "Cut a Docker image under 200 MB", track: "Cloud", level: "Hard" },
  { id: "c11", title: "Add a dead letter queue to a function", track: "Cloud", level: "Hard" },
  { id: "c12", title: "Turn a notebook into a tested script", track: "Python", level: "Medium" },
];

export const careers = [
  {
    role: "AI & ML Engineer",
    summary:
      "Trains the model and ships it: data pipelines, deep learning, honest evaluation, and a service that answers in milliseconds.",
    skills: ["Python", "PyTorch", "Deep learning", "LangChain", "MLOps"],
    start: "₹8–16 LPA",
    growth: "Fast growth where models reach real users",
    steps: [
      "Train one deep learning model end to end in PyTorch and report its errors, not only its accuracy.",
      "Put a model behind an API and log every request.",
      "Learn retrieval, then one agent framework such as LangChain or LangGraph.",
      "Write up one project with the metrics, the failure cases and the running cost.",
    ],
  },
  {
    role: "Data Scientist",
    summary:
      "Turns a business question into data work, then explains the answer to people who will act on it.",
    skills: ["Python", "Statistics", "SQL", "Visualisation", "Experiment design"],
    start: "₹6–10 LPA",
    growth: "Strong demand in product and consulting teams",
    steps: [
      "Own one end-to-end project with real, messy data.",
      "Get fluent in pandas, matplotlib and one SQL dialect.",
      "Practise explaining a model in five sentences, no jargon.",
      "Enter two online competitions and write up what you learned.",
    ],
  },
  {
    role: "ML Engineer",
    summary:
      "Puts a model into a service that survives traffic, retrains and failures.",
    skills: ["Python", "scikit-learn", "Docker", "APIs", "MLOps"],
    start: "₹8–14 LPA",
    growth: "Highest pay growth of the four roles here",
    steps: [
      "Serve one model behind an HTTP endpoint.",
      "Learn Docker, then ship an image to a registry.",
      "Add logging, a test and a retry path.",
      "Read one production ML paper a month and note the failure modes.",
    ],
  },
  {
    role: "Cloud Solutions Architect",
    summary:
      "Designs the network, storage and identity layout before anything is built, and keeps the bill sane.",
    skills: ["Networking", "IAM", "Terraform", "Cost design", "Linux"],
    start: "₹7–12 LPA",
    growth: "Steady, certification-driven demand",
    steps: [
      "Build a two-subnet VPC by hand, then in code.",
      "Clear one associate certification.",
      "Explain the shared responsibility model out loud.",
      "Redraw an architecture you know and cut one service from it.",
    ],
  },
  {
    role: "Full-Stack AI Developer",
    summary:
      "Builds the interface and the model together, so the answer reaches a person.",
    skills: ["React", "Python", "APIs", "Prompt design", "UX"],
    start: "₹6–12 LPA",
    growth: "Fast-moving, best for small teams",
    steps: [
      "Ship one app with a model behind it.",
      "Learn one backend framework and auth.",
      "Study how latency shows up in the interface.",
      "Keep a portfolio of three live links, not screenshots.",
    ],
  },
];
