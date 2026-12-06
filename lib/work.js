// Case studies. Every number and claim here comes from the resume or the
// public project sources listed in docs/hackathon-sources.md.
// "flow" is the system as a sequence of stages, shown as a diagram.

export const caseStudies = [
  {
    slug: "froker-recommendation-engine",
    kind: "professional",
    title: "A recommendation engine that lifted engagement 37%",
    shortTitle: "Froker recommendation engine",
    organization: "Froker (Arroz Technologies)",
    role: "Machine Learning Engineer",
    period: "May 2022 to Oct 2024",
    location: "Bangalore, India",
    area: "Recommender systems",
    summary:
      "I built and deployed the engine that ranks food, short videos, and prompts for every Froker user. Engagement rose 37% and orders rose 11%.",
    insight:
      "One engine ranks three very different kinds of content, and the same MongoDB pipelines power both the recommendations and the company's analytics.",
    metrics: [
      { value: "+37%", label: "user engagement" },
      { value: "+11%", label: "orders" },
    ],
    context: [
      "Froker serves food, short videos, and prompts in one app. I built and deployed the recommendation engine that decides what each person sees across all three.",
    ],
    built: [
      "An end-to-end recommendation engine covering food, short videos, and prompts.",
      "MongoDB data pipelines that feed the engine and support large-scale analysis. Internal analytics tooling grew into production infrastructure.",
      "A multimodal content scoring pipeline on Azure AI Foundry APIs. I evaluated multiple foundation models and tuned hyperparameters to meet the platform's evaluation requirements.",
      "Retool, Mixpanel, and Google Analytics 4 dashboards used for product decisions and company-wide reporting.",
    ],
    outcome: [
      "User engagement rose by 37% and orders by 11% after the engine went live.",
    ],
    flow: ["App data", "MongoDB pipelines", "Recommendation engine", "Food, video, and prompt feeds", "Dashboards"],
    stack: ["Recommender systems", "MongoDB", "Azure AI Foundry", "Retool", "Mixpanel", "Google Analytics 4"],
    links: [],
  },
  {
    slug: "montra-autonomous-spraying",
    kind: "professional",
    title: "Vision models that cut system cost on an autonomous tractor",
    shortTitle: "Montra autonomous spraying",
    organization: "Montra Electric Tractor (TI Clean Mobility, Murugappa Group)",
    role: "Senior Executive, R&D",
    period: "Nov 2024 to Jul 2025",
    location: "Chennai, India",
    area: "Computer vision",
    summary:
      "I fine-tuned YOLOv11 and MiDaS so an electric tractor could spray fertilizer on its own with less sensor hardware. System cost dropped 15 to 21%.",
    insight:
      "Depth comes from a single camera through MiDaS, so the perception stack needs less dedicated sensor hardware.",
    metrics: [
      { value: "15 to 21%", label: "lower system cost" },
      { value: "23 min", label: "faster 0 to 80% charge" },
    ],
    context: [
      "The autonomous fertilizer spraying system leaned on heavy sensor hardware, and that hardware added cost. The goal was to move more of the perception work onto cameras and models.",
    ],
    built: [
      "Fine-tuned and optimized YOLOv11 for object detection in the spraying system.",
      "Fine-tuned and optimized MiDaS for monocular depth estimation, so depth comes from a single camera.",
      "Designed and tested the Battery Management System for the tractor.",
      "Integrated a 3 kW onboard charger that allows EV charging in low-grid regions without a transformer.",
    ],
    outcome: [
      "The vision models reduced reliance on heavy sensor hardware and lowered system cost by 15 to 21%.",
      "The battery work cut 0 to 80% charging time by 23 minutes.",
    ],
    flow: ["Camera frames", "YOLOv11 detection", "MiDaS depth", "Autonomous spraying system"],
    stack: ["YOLOv11", "MiDaS", "Computer vision", "Battery management systems"],
    links: [],
  },
  {
    slug: "trinetra",
    kind: "project",
    title: "Trinetra: multi-agent incident response with a safety gate",
    shortTitle: "Trinetra",
    organization: "Personal project",
    role: "Design and engineering",
    period: "2026",
    area: "Agent systems",
    summary:
      "A multi-agent LLM system that watches a live web app across alerts, logs, metrics, and traces, diagnoses the incident, and applies an approved fix through a gated executor.",
    insight:
      "The agents never improvise a fix. They choose from approved runbooks, the executor runs dry first, and every step lands in an audit trail.",
    highlight: "Four agent tiers, a dry-run-first executor, and a full audit trail",
    context: [
      "During an incident, the evidence is spread across alerts, logs, metrics, and traces. Trinetra brings that context into one decision-making workflow, and keeps every action reviewable.",
    ],
    built: [
      "Tiered agents with separate jobs: commander, telemetry, triage and adjudication, and documentation.",
      "A gated remediation executor that runs every fix dry before it runs for real.",
      "A structured audit trail that records what was seen, what was decided, and what was run.",
      "Tool access through the Model Context Protocol (MCP).",
    ],
    outcome: [
      "A working demo that investigates an incident on a live web application, picks a runbook, gates the fix, and verifies recovery.",
      "Related incident-response work went to two events: the Global AI Hackathon Series with Qwen Cloud (Trinetra) and OpenAI Build Week (CrisisOps).",
    ],
    flow: ["Alerts, logs, metrics, traces", "Telemetry agent", "Triage and adjudication", "Commander picks a runbook", "Gated executor, dry run first", "Audit trail"],
    stack: ["LLM agents", "MCP", "Node.js", "Docker", "Slack API"],
    links: [
      { label: "Source on GitHub", href: "https://github.com/sairam782/Trinetra" },
      { label: "Live demo", href: "https://trinetra-mauve.vercel.app/" },
    ],
  },
  {
    slug: "gymcom",
    kind: "project",
    title: "GymCom: a real-time AI workout form coach",
    shortTitle: "GymCom",
    organization: "Personal project",
    role: "Full-stack and ML engineering",
    area: "Computer vision",
    summary:
      "A full-stack app that tracks your pose in the browser, counts reps, scores your form, and writes a coaching report with Claude.",
    insight:
      "Pose tracking runs in the browser and only sampled frames reach the FastAPI backend, which keeps payloads light enough for Vercel and Render.",
    highlight: "Real-time and uploaded-video modes on one backend",
    context: [
      "Form feedback normally needs a coach watching. GymCom gives rep counts, form scores, and posture feedback from an ordinary camera.",
    ],
    built: [
      "Pose tracking that runs in the browser, in both real-time and uploaded-video modes.",
      "Exercise-specific joint angle thresholds for rep counting, form scoring, and posture and symmetry feedback.",
      "A FastAPI backend shared by both modes, with Claude producing the written coaching report.",
      "Browser-side frame sampling to keep payloads light on Vercel and Render.",
    ],
    outcome: [
      "A deployed app that turns a workout into rep counts, a form score, and a readable coaching report.",
    ],
    flow: ["Camera or video", "Browser pose tracking", "Frame sampling", "FastAPI: reps, form, symmetry", "Claude coaching report"],
    stack: ["Pose tracking", "FastAPI", "Claude API", "Vercel", "Render"],
    links: [{ label: "Source on GitHub", href: "https://github.com/sairam782/GymCom" }],
  },
  {
    slug: "camhydrogen",
    kind: "project",
    title: "camhydrogen: an AI director inside the camera",
    shortTitle: "camhydrogen",
    organization: "Personal project",
    role: "Design and engineering",
    period: "Nov 2026",
    area: "Computer vision",
    summary:
      "A camera and darkroom app for the phone. Gemini watches the live viewfinder, tells you where to move, turns the exposure dials for you, and grades the photo when you ask out loud.",
    insight:
      "The model never touches pixels directly. It returns structured moves (a direction, a target box, dial values, fader values) within fixed ranges, and the app applies them, so every suggestion is visible and reversible.",
    highlight: "Live framing guidance and voice grading on one model",
    context: [
      "Phone cameras hide good settings behind auto mode, and editing apps expect you to know which slider to move. camhydrogen puts a calm photographer beside you: it reads the frame, says one short line, and does the dial work.",
    ],
    built: [
      "A live director: every few seconds a viewfinder frame and the current dials go to Gemini 3.5 Flash-Lite, which returns a move (left, closer, hold), a box for where the subject is and where it should land, a spoken line, and optional dial changes for ISO, shutter, EV, white balance, focus and zoom.",
      "Voice commands such as \"warmer\" or \"portrait mode\" that take priority over the automatic advice.",
      "A darkroom with eleven faders (exposure, highlights, shadows, warmth, clarity, depth blur and more). Ask for a look and the model moves one to four faders, all checked against fixed ranges.",
      "Depth refocus: an estimated depth map drives tap-to-refocus background blur, a depth heatmap view and 3D layers.",
      "A shader lab: describe a film look and the model writes a WebGL shader. If it fails to compile, the error goes back to the model for a repair.",
      "Sobel edge focus peaking that follows the focal plane as you rack focus by hand.",
    ],
    outcome: [
      "A working app, installable on iPhone from the browser, live on Vercel.",
    ],
    flow: ["Live viewfinder", "Frame and dials", "Gemini 3.5 Flash-Lite", "Move, box, dials, faders", "Camera and darkroom"],
    stack: ["Gemini API", "React", "TypeScript", "WebGL / GLSL", "Express", "Vercel"],
    links: [{ label: "Try the live app", href: "https://camhydrogen.vercel.app/" }],
  },
  {
    slug: "littlelines",
    kind: "project",
    title: "Little Lines: a drawing buddy that makes a child's own lines move",
    shortTitle: "Little Lines",
    organization: "Personal project",
    role: "Design, engineering and model training",
    period: "Sep to Nov 2026",
    area: "Computer vision",
    summary:
      "A drawing app for children that runs on one computer. It suggests what to draw next and makes the drawing move: the sun spins, trees sway, and a drawn person dances.",
    insight:
      "Pose models trained on photos barely see a child's stick figure. Fine-tuning ViTPose on 10,000 children's drawings raised pose accuracy on drawings from 0.11 to 0.77 AP.",
    metrics: [
      { value: "0.11 to 0.77", label: "pose AP on drawings after fine-tuning" },
      { value: "81.7%", label: "top-1, sketch recogniser trained from scratch" },
    ],
    context: [
      "Children draw people as stick figures and blobs, which photo-trained models do not recognise. To make a child's own drawing move without redrawing it, the app has to know what each part is and where a drawn person's joints are.",
    ],
    built: [
      "A 2.75M-parameter sketch recogniser trained from scratch on Quick, Draw! (30,000 drawings per class) on NJIT's Wulver GPU cluster. It names each part so a rule table can pick how it moves. Fine-tuned ConvNeXt and MobileNetV2 were tested and not used: ConvNeXt gained 1.3 points for 10 times the compute.",
      "ViTPose fine-tuned on 500, 2,000 and 10,000 drawings from the Amateur Drawings dataset to find a drawn person's 17 joints. The 10,000-drawing model is the app's default.",
      "Pip, a drawing buddy on a local vision model (Qwen3.5 9B through Ollama). It never draws: it picks from 32 hand-made guides that the child can place, turn or skip.",
      "Animation that only ever moves the child's own strokes, plus replay, voice stories and a notebook that stays on the device.",
    ],
    outcome: [
      "A working prototype that runs fully on one computer. Nothing is uploaded.",
    ],
    note: "Pose accuracy is measured on the Amateur Drawings test split; the app's own drawings are not labelled yet.",
    flow: ["Child's drawing", "Strokes grouped into parts", "Recogniser names parts", "ViTPose finds joints", "Parts move"],
    stack: ["PyTorch", "ViTPose", "Ollama (Qwen3.5 9B)", "Slurm on NJIT Wulver", "Python"],
    video: {
      src: "/assets/video/littlelines-demo.mp4",
      poster: "/assets/video/littlelines-poster.webp",
      caption: "Two-minute walkthrough: why it exists, drawing with Pip, and Make it move.",
    },
    privateNote: "The code and the live app are private for now. The video shows the working prototype.",
    links: [{ label: "Watch the demo", href: "#demo" }],
  },
  {
    slug: "rl-skin-cancer",
    kind: "project",
    title: "Reinforcement learning for skin cancer triage",
    shortTitle: "RL skin cancer triage",
    organization: "Course project, NJIT (team of three)",
    role: "Dueling DQN extension and codebase",
    period: "Jan to May 2026",
    area: "Reinforcement learning",
    summary:
      "We replicated a Nature Medicine reinforcement learning model for skin lesion triage, then extended it with a Dueling DQN and 25 reward matrices. Melanoma recall reached about 0.96 in the best epoch.",
    insight:
      "A missed melanoma costs far more than an unnecessary excision. The reward matrix encodes that asymmetry, so the agent learns the clinical cost of each mistake and not just accuracy.",
    metrics: [
      { value: "0.96", label: "melanoma recall, best epoch" },
      { value: "2.5x", label: "fewer unnecessary excisions" },
    ],
    context: [
      "Classifiers trained for accuracy treat every error the same. In skin cancer triage they are not the same: missing a melanoma is far worse than removing a harmless mole.",
      "The paper (Barata et al., Nature Medicine, 2023) frames triage as a decision problem and teaches the agent the difference through an expert-designed reward matrix. We set out to reproduce it and then push it further.",
    ],
    built: [
      "A DQN replication of the paper's diagnosis results on HAM10000, about 10,000 images across 7 classes.",
      "A lesion-level management pipeline with three actions (dismiss, treat locally, excise), compared against a naive baseline and a threshold baseline.",
      "A Dueling DQN extension in PyTorch: shared layers, then separate value and advantage streams combined into one Q-value per action.",
      "25 reward matrix variations, from moderate to maximum melanoma safety, selectable at run time.",
      "A refactor from a notebook into a small Python codebase with a command-line trainer.",
    ],
    outcome: [
      "The plain DQN reached 0.80 melanoma recall, against 0.795 in the paper.",
      "In our runs, the RL agent matched a hand-tuned threshold rule on melanoma safety with about 2.5 times fewer unnecessary excisions.",
      "The Dueling DQN reached about 0.96 melanoma recall in its best epoch.",
    ],
    flow: ["HAM10000 image features", "Decision environment", "Reward matrix", "DQN or Dueling DQN agent", "Dismiss, treat, or excise", "Recall and over-treatment check"],
    stack: ["PyTorch", "TensorFlow", "Gym", "DQN", "Dueling DQN", "scikit-learn", "HAM10000"],
    links: [
      { label: "Source on GitHub", href: "https://github.com/sairam782/skin-RL" },
      { label: "Teammate Ariana Daka's write-up", href: "https://arianadaka.com/projects/rl-skin-cancer/" },
    ],
    note: "Team project for NJIT's Reinforcement Learning course. We used an internal split of HAM10000, not the paper's external ISIC 2018 test set, so our management numbers follow the paper's trends but sit lower. The 0.96 figure is a best-epoch result.",
  },
  {
    slug: "synthetic-mri-generation",
    kind: "project",
    title: "Diffusion-generated MRI that improved tumor detection",
    shortTitle: "Synthetic MRI generation",
    organization: "Academic research project",
    role: "Research and modeling",
    area: "Generative models",
    summary:
      "A 2D denoising diffusion model that generates synthetic FLAIR MRI slices for rare tumors. Training on them lifted ResNet18 detection accuracy from 82% to 88%.",
    insight:
      "The test was not how real the images look. It was whether a classifier trained on them gets measurably better.",
    metrics: [{ value: "82% to 88%", label: "ResNet18 tumor detection accuracy" }],
    context: [
      "Rare tumors have little training data, and classifiers suffer for it. This project tests whether generated scans can fill the gap.",
    ],
    built: [
      "A 2D denoising diffusion model built with MONAI.",
      "Training on FLAIR MRI slices from the BraTS-PED dataset.",
      "A ResNet18 tumor detector trained with and without the synthetic slices, to measure the difference.",
    ],
    outcome: [
      "Adding synthetic slices to training improved ResNet18 tumor detection accuracy from 82% to 88% in the project evaluation.",
    ],
    flow: ["BraTS-PED FLAIR slices", "Diffusion model (MONAI)", "Synthetic slices", "ResNet18 training", "Accuracy check"],
    stack: ["Diffusion models", "MONAI", "PyTorch", "ResNet18"],
    links: [],
    note: "Academic research project. Results are from the project evaluation.",
  },
  {
    slug: "swarm-power-networks",
    kind: "research",
    title: "Swarm robots that learn to build power networks",
    shortTitle: "Swarm power networks",
    organization: "Research with Prof. SangWoo Park's group, NJIT",
    role: "Graduate researcher",
    period: "Oct 2026 to now",
    area: "Multi-agent reinforcement learning",
    summary:
      "Robots carry power cable and chain themselves into a tree from one source to scattered batteries. I am using multi-agent RL so each robot, with only local information, learns when to stay, branch or leave.",
    insight:
      "To train at all, the group's simulator had to be rebuilt as a fast one. Mine reproduces their behaviour within about one robot and runs 1,300 to 5,000 times faster.",
    metrics: [
      { value: "1,300 to 5,000x", label: "faster simulator than the group's" },
      { value: "1.05 to 1.12x", label: "optimal cable length, reproduced rules" },
    ],
    context: [
      "The group's networks grow from hand-written rules, and their robot-sharing auction assumes every battery can talk to every robot. In the baseline runs, that auction did worse than no reallocation in 8 of 9 layouts, and no fixed rule won everywhere.",
    ],
    built: [
      "Baseline numbers from the group's simulator across 5, 10 and 25 batteries, with the robot budget set by the optimal (Steiner tree) length.",
      "A fast training simulator: layout, real power paths, battery charge and drain, local radio, and optional robot failures.",
      "A design for one shared policy trained with MAPPO: robots act on local information, a central critic sees everything only during training, and roles can change.",
      "A first learning test on growth direction. It came back negative: per-robot corrections did not help, which pointed to the branch points instead.",
    ],
    outcome: [
      "Baseline and fast simulator done. Learned role decisions and a graph network with learned messages are next.",
    ],
    note: "Work in progress. Builds on the group's DeRP and BA-DTO papers.",
    flow: ["Power source", "Robots chain cable", "Local observations", "Shared MAPPO policy", "Batteries kept charged"],
    stack: ["PyTorch", "MAPPO", "Python", "NumPy", "GeoSteiner"],
    links: [],
  },
  {
    slug: "deepfake-detection",
    kind: "research",
    title: "A hybrid ResNet and ViT deepfake detector",
    shortTitle: "Deepfake detection",
    organization: "Academic research project",
    role: "Research and modeling",
    area: "Computer vision",
    summary:
      "A detector that pairs ResNet features for local forgery artifacts with Vision Transformer features for global facial semantics. Up to 86% accuracy on Celeb-DF v2.",
    insight:
      "Two views of the same face: the ResNet branch catches small local artifacts, and the ViT branch checks whether the whole face holds together.",
    metrics: [{ value: "86%", label: "accuracy on Celeb-DF v2 (up to)" }],
    context: [
      "Deepfakes leave two kinds of evidence: small local artifacts and a face that does not quite hold together as a whole. One architecture rarely catches both.",
    ],
    built: [
      "A ResNet branch that picks up local forgery artifacts.",
      "A Vision Transformer branch that reads global facial semantics.",
      "A combined classifier that uses both sets of features.",
    ],
    outcome: ["The hybrid model reached up to 86% accuracy on Celeb-DF v2."],
    flow: ["Face frames", "ResNet: local artifacts", "ViT: global semantics", "Combined features", "Real or fake"],
    stack: ["ResNet", "Vision Transformers", "Celeb-DF v2"],
    links: [],
    note: "Academic research project. Results are from the project evaluation.",
  },
];

export const getCaseStudy = (slug) => caseStudies.find((item) => item.slug === slug);

// Technical capabilities, each backed by linked evidence.
export const capabilities = [
  {
    title: "Agentic AI systems",
    body: "Multi-agent LLM systems with tiered roles, tool use through the Model Context Protocol, gated dry-run execution, and audit trails. Changes are scored on held-out cases before they ship.",
    evidence: [
      { label: "Trinetra", href: "/work/trinetra" },
      { label: "Pregame", href: "/hackathons#pregame" },
      { label: "CrisisOps", href: "/hackathons#crisisops" },
    ],
  },
  {
    title: "Computer vision",
    body: "Object detection with YOLOv11, monocular depth with MiDaS, browser-side pose tracking, diffusion models, and hybrid CNN and Transformer classifiers. Running on vehicles, in browsers, and in research.",
    evidence: [
      { label: "Montra autonomous spraying", href: "/work/montra-autonomous-spraying" },
      { label: "GymCom", href: "/work/gymcom" },
      { label: "Synthetic MRI", href: "/work/synthetic-mri-generation" },
      { label: "Deepfake detection", href: "/work/deepfake-detection" },
    ],
  },
  {
    title: "Recommenders and data",
    body: "End-to-end recommendation engines, the MongoDB pipelines that feed them, multimodal content scoring on Azure AI Foundry, and the dashboards that prove they work.",
    evidence: [{ label: "Froker recommendation engine", href: "/work/froker-recommendation-engine" }],
  },
  {
    title: "Production engineering",
    body: "FastAPI services, deployment on Vercel, Render, AWS, and Azure, CI/CD, and product analytics with Retool, Mixpanel, and Google Analytics 4. I own the path from notebook to live system.",
    evidence: [
      { label: "GymCom", href: "/work/gymcom" },
      { label: "Froker recommendation engine", href: "/work/froker-recommendation-engine" },
      { label: "Kalinga", href: "/hackathons#kalinga" },
    ],
  },
];

// How I build. Each principle points at the work that shows it.
export const principles = [
  {
    title: "Measure against a baseline",
    body: "A model is only better if a held-out number says so. The synthetic MRI work was judged by training the same classifier with and without the generated data.",
    link: { label: "Synthetic MRI", href: "/work/synthetic-mri-generation" },
  },
  {
    title: "Gate before acting",
    body: "Agents pick from approved runbooks, run dry first, and leave an audit trail. Riskier changes wait for a human.",
    link: { label: "Trinetra", href: "/work/trinetra" },
  },
  {
    title: "Own the whole path",
    body: "The data pipeline, the model, the service around it, and the dashboard that shows whether it worked.",
    link: { label: "Froker recommendation engine", href: "/work/froker-recommendation-engine" },
  },
];
