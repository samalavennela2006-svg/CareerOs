import {
  AssessmentAnswers,
  CareerRecommendation,
  CareerRoadmap,
  DailyLearningTask,
  LearningResource,
  OpportunityItem,
  ProjectItem,
  SkillGapReport,
  StudentProfile,
} from "../types/career";

export const CAREER_DOMAINS = [
  "Software Development",
  "Artificial Intelligence",
  "Data Science",
  "Cybersecurity",
  "Cloud Computing",
  "UI/UX Design",
  "Business Analytics",
  "Digital Marketing",
  "Electronics and Communication",
  "Entrepreneurship",
  "Healthcare Technology",
] as const;

export const COMMON_SUBJECTS = [
  "Mathematics",
  "Computer Science",
  "Physics",
  "Design & Visual Arts",
  "Economics & Business",
  "Biology",
  "Statistics",
  "Communication & Writing",
];

export const COMMON_INTERESTS = [
  "Building Web & Mobile Apps",
  "AI & Machine Learning",
  "Problem Solving & Algorithms",
  "UI/UX & Product Design",
  "Data Storytelling",
  "Hackathons & Competitions",
  "Hardware & Embedded Systems",
  "Startups & Product Strategy",
];

export const COMMON_SKILLS = [
  "HTML",
  "CSS",
  "JavaScript",
  "Python",
  "C / C++",
  "Java",
  "React",
  "SQL",
  "Git & GitHub",
  "Figma",
  "Excel / Spreadsheets",
  "Communication",
];

export const DEFAULT_PROFILE: StudentProfile = {
  name: "",
  educationLevel: "Undergraduate",
  streamOrDegree: "B.Tech Computer Science",
  academicYear: "2nd Year",
  favouriteSubjects: ["Computer Science", "Mathematics"],
  interests: ["Building Web & Mobile Apps", "Problem Solving & Algorithms"],
  existingSkills: ["HTML", "CSS", "Git & GitHub"],
  preferredDomains: ["Software Development", "Artificial Intelligence"],
  shortTermGoal: "Master full-stack web development and land a summer internship",
  longTermAmbition: "Build impactful developer and AI products",
};

export const DEMO_PROFILE: StudentProfile = {
  name: "Aarav Sharma",
  educationLevel: "Undergraduate",
  streamOrDegree: "B.Tech Computer Science",
  academicYear: "2nd Year",
  favouriteSubjects: ["Computer Science", "Mathematics"],
  interests: ["Building Web & Mobile Apps", "AI & Machine Learning", "Hackathons & Competitions"],
  existingSkills: ["HTML", "CSS", "Git & GitHub", "Python"],
  preferredDomains: ["Software Development", "Artificial Intelligence"],
  shortTermGoal: "Become internship-ready in full-stack development within 4 months",
  longTermAmbition: "Lead engineering for AI-first student and productivity software",
};

export const DEFAULT_ASSESSMENT: AssessmentAnswers = {
  enjoysLogicalProblems: "Strongly Agree",
  techInterest: "High",
  designAndCreate: "Both equally",
  collaborationStyle: "Balanced mix",
  mathAndAnalytics: "Enjoy quantitative analysis",
  learningPreference: "Hands-on practical projects",
};

export const CURATED_CAREERS: CareerRecommendation[] = [
  {
    id: "full-stack-developer",
    title: "Full Stack Developer",
    domain: "Software Development",
    matchScore: 91,
    shortDescription:
      "Design and engineer end-to-end web applications covering user interfaces, APIs, databases, and cloud deployment.",
    whyItMatches:
      "Your foundation in HTML, CSS, and Git combined with strong logical problem solving makes end-to-end product engineering a natural next step.",
    requiredQualifications: [
      "Portfolio of 3+ deployed web applications",
      "Strong grasp of JavaScript/TypeScript, REST APIs, and SQL/NoSQL",
      "CS degree or verified project-based engineering experience",
    ],
    importantSkills: ["JavaScript", "TypeScript", "React", "Node.js", "SQL", "REST APIs", "Git"],
    possibleJobRoles: [
      "Full Stack Engineer",
      "Frontend Developer",
      "Backend Software Engineer",
      "Product Engineer",
    ],
    futureOpportunities:
      "High demand across SaaS startups, enterprise product teams, and AI-enabled software companies with strong internship pipelines.",
    alternativePaths: ["Frontend Specialist", "Cloud Backend Engineer", "AI Product Engineer"],
    estimatedReadinessTime: "4–6 months",
  },
  {
    id: "ai-ml-engineer",
    title: "Applied AI & ML Engineer",
    domain: "Artificial Intelligence",
    matchScore: 86,
    shortDescription:
      "Build intelligent applications combining machine learning models, LLM orchestration, data pipelines, and real-time evaluation.",
    whyItMatches:
      "Your quantitative comfort and enthusiasm for Python and hackathons align directly with applied AI prototyping and intelligent product engineering.",
    requiredQualifications: [
      "Proficiency in Python, linear algebra, and probability",
      "Hands-on experience with ML workflows or LLM APIs",
      "Evaluated AI prototypes hosted on GitHub",
    ],
    importantSkills: ["Python", "Data Structures", "Prompt & Agent Engineering", "APIs", "Pandas", "Evaluation"],
    possibleJobRoles: [
      "AI Application Engineer",
      "Junior ML Engineer",
      "Data & AI Analyst",
      "Research Engineering Intern",
    ],
    futureOpportunities:
      "Rapidly expanding role across healthcare tech, developer tools, fintech, and enterprise automation.",
    alternativePaths: ["Data Scientist", "MLOps Engineer", "NLP / GenAI Specialist"],
    estimatedReadinessTime: "6–8 months",
  },
  {
    id: "product-ui-ux-engineer",
    title: "Product & UI/UX Engineer",
    domain: "UI/UX Design",
    matchScore: 82,
    shortDescription:
      "Bridge human-centered interface design and frontend engineering to ship intuitive, accessible digital products.",
    whyItMatches:
      "Your interest in creating tangible experiences alongside technical skills suits hybrid product design and frontend engineering roles.",
    requiredQualifications: [
      "Case studies showing user research, wireframes, and interactive prototypes",
      "Component implementation in HTML, CSS, and React",
      "Accessibility and responsive layout fluency",
    ],
    importantSkills: ["Figma", "Design Systems", "HTML & CSS", "React", "User Research", "Accessibility"],
    possibleJobRoles: [
      "Design Engineer",
      "Product Designer",
      "UI/UX Developer",
      "Frontend Interaction Specialist",
    ],
    futureOpportunities:
      "Growing demand in consumer apps, SaaS platforms, and AI workspace tools seeking engineers with strong design craft.",
    alternativePaths: ["Frontend Engineer", "Product Manager", "Brand & Interaction Designer"],
    estimatedReadinessTime: "3–5 months",
  },
  {
    id: "data-scientist",
    title: "Data Scientist",
    domain: "Data Science",
    matchScore: 80,
    shortDescription:
      "Transform raw datasets into predictive models, statistical insights, and clear executive decisions.",
    whyItMatches:
      "Ideal for students who enjoy mathematics, structured analysis, and uncovering patterns in complex information.",
    requiredQualifications: [
      "Strong statistics, SQL, and Python/R fluency",
      "Data visualization and storytelling portfolio",
    ],
    importantSkills: ["Python", "SQL", "Statistics", "Pandas", "Scikit-Learn", "Visualization"],
    possibleJobRoles: ["Data Scientist", "Data Analyst", "Decision Scientist"],
    futureOpportunities: "Core role in finance, e-commerce, mobility, and healthcare analytics.",
    alternativePaths: ["Business Analyst", "Machine Learning Engineer"],
    estimatedReadinessTime: "5–7 months",
  },
  {
    id: "cybersecurity-analyst",
    title: "Cybersecurity Analyst",
    domain: "Cybersecurity",
    matchScore: 78,
    shortDescription:
      "Protect networks, applications, and cloud infrastructure through threat modeling, vulnerability analysis, and defensive engineering.",
    whyItMatches:
      "Well suited for methodical problem solvers curious about how systems break and how to harden them.",
    requiredQualifications: [
      "Networking, Linux, and web security fundamentals",
      "Hands-on CTF or lab writeups",
    ],
    importantSkills: ["Networking", "Linux", "OWASP Top 10", "Python", "IAM", "Incident Response"],
    possibleJobRoles: ["Security Analyst", "AppSec Engineer", "SOC Specialist"],
    futureOpportunities: "Persistent talent shortage across cloud providers, banks, and enterprise software.",
    alternativePaths: ["Cloud Security Engineer", "DevSecOps Engineer"],
    estimatedReadinessTime: "5–7 months",
  },
  {
    id: "cloud-solutions-engineer",
    title: "Cloud & DevOps Engineer",
    domain: "Cloud Computing",
    matchScore: 77,
    shortDescription:
      "Architect scalable cloud infrastructure, CI/CD automation, containers, and resilient distributed deployments.",
    whyItMatches:
      "Great match if you enjoy systems architecture, automation, and understanding how software runs at scale.",
    requiredQualifications: [
      "Linux, Docker, CI/CD, and cloud provider fundamentals",
      "Infrastructure-as-code demo deployments",
    ],
    importantSkills: ["Linux", "Docker", "CI/CD", "Cloud IAM", "Networking", "Monitoring"],
    possibleJobRoles: ["Cloud Engineer", "Site Reliability Intern", "DevOps Engineer"],
    futureOpportunities: "Backbone role across nearly every software organization globally.",
    alternativePaths: ["Platform Engineer", "Backend Systems Engineer"],
    estimatedReadinessTime: "5–6 months",
  },
  {
    id: "business-analytics-specialist",
    title: "Business Analytics Strategist",
    domain: "Business Analytics",
    matchScore: 75,
    shortDescription:
      "Connect business KPIs, SQL reporting, and product metrics to guide growth, pricing, and operational strategy.",
    whyItMatches:
      "Strong choice for students who enjoy bridging quantitative insights with leadership and stakeholder communication.",
    requiredQualifications: [
      "SQL, spreadsheet modeling, and BI dashboard fluency",
      "Case studies analyzing real product or market data",
    ],
    importantSkills: ["SQL", "Excel", "A/B Testing", "Product Metrics", "Storytelling", "Python"],
    possibleJobRoles: ["Business Analyst", "Product Analyst", "Growth Analyst"],
    futureOpportunities: "High internship availability in consulting, SaaS, and consumer marketplaces.",
    alternativePaths: ["Product Management", "Operations Strategy"],
    estimatedReadinessTime: "3–5 months",
  },
  {
    id: "digital-growth-marketer",
    title: "Digital Growth & Performance Marketer",
    domain: "Digital Marketing",
    matchScore: 73,
    shortDescription:
      "Combine content strategy, SEO, analytics, and experimentation to grow audiences and product adoption.",
    whyItMatches:
      "Fits creative communicators who also enjoy measurable experimentation and audience psychology.",
    requiredQualifications: [
      "Portfolio of growth experiments, SEO audits, or content campaigns",
      "Fluency with web analytics and conversion metrics",
    ],
    importantSkills: ["SEO", "Content Strategy", "Analytics", "Copywriting", "Experimentation"],
    possibleJobRoles: ["Growth Marketer", "SEO Strategist", "Product Marketing Associate"],
    futureOpportunities: "Strong entry path into startups, creator economies, and B2B SaaS.",
    alternativePaths: ["Product Marketing Manager", "Brand Strategist"],
    estimatedReadinessTime: "2–4 months",
  },
  {
    id: "embedded-ece-engineer",
    title: "Embedded & IoT Systems Engineer",
    domain: "Electronics and Communication",
    matchScore: 76,
    shortDescription:
      "Develop firmware, sensor integrations, and real-time edge hardware systems for robotics and connected devices.",
    whyItMatches:
      "Tailored for ECE and hardware-curious students eager to connect physical circuits with software control.",
    requiredQualifications: [
      "C/C++, microcontrollers, and digital electronics foundation",
      "Working hardware prototype documentation",
    ],
    importantSkills: ["C / C++", "Microcontrollers", "RTOS", "PCB Basics", "Protocols (UART/I2C)"],
    possibleJobRoles: ["Embedded Software Engineer", "Firmware Engineer", "IoT Developer"],
    futureOpportunities: "Expanding across EVs, robotics, consumer hardware, and edge AI.",
    alternativePaths: ["Robotics Engineer", "VLSI Verification"],
    estimatedReadinessTime: "5–7 months",
  },
  {
    id: "tech-founder-entrepreneur",
    title: "Technical Product Founder",
    domain: "Entrepreneurship",
    matchScore: 79,
    shortDescription:
      "Identify high-pain user problems, ship rapid MVPs, validate with early adopters, and build sustainable ventures.",
    whyItMatches:
      "Suits builders who thrive across product discovery, engineering speed, and customer storytelling.",
    requiredQualifications: [
      "Shipped MVP products with real user feedback",
      "Customer discovery and pitch clarity",
    ],
    importantSkills: ["MVP Prototyping", "User Discovery", "Product Strategy", "Distribution", "Pitching"],
    possibleJobRoles: ["Founder", "Founding Engineer", "Associate Product Manager"],
    futureOpportunities: "Equips you for venture-backed startups, university incubators, or founding-team roles.",
    alternativePaths: ["Product Manager", "Solutions Architect"],
    estimatedReadinessTime: "4–6 months",
  },
  {
    id: "healthtech-engineer",
    title: "Healthcare Technology Specialist",
    domain: "Healthcare Technology",
    matchScore: 74,
    shortDescription:
      "Build compliant digital health tools, clinical workflow software, and biomedical data systems improving patient care.",
    whyItMatches:
      "Ideal where biology or healthcare curiosity meets software, data, or device engineering.",
    requiredQualifications: [
      "Software or data engineering skills paired with healthcare domain literacy",
      "Awareness of data privacy and clinical usability",
    ],
    importantSkills: ["Python", "Health Data Standards", "UI Usability", "Data Privacy", "ML Basics"],
    possibleJobRoles: ["HealthTech Software Engineer", "Bioinformatics Analyst", "Clinical Data Developer"],
    futureOpportunities: "Fast-growing global sector spanning telemedicine, diagnostics, and wearable telemetry.",
    alternativePaths: ["Bioinformatics Engineer", "Digital Health PM"],
    estimatedReadinessTime: "5–7 months",
  },
];

export function buildFallbackRoadmap(careerTitle: string, profile: StudentProfile): CareerRoadmap {
  const hasHtmlCss = profile.existingSkills.some((s) => /html|css/i.test(s));
  const hasPython = profile.existingSkills.some((s) => /python/i.test(s));

  if (/ai|ml|data/i.test(careerTitle)) {
    return {
      careerTitle,
      overview: `Personalized 6-stage path to become job-ready in ${careerTitle} from your ${profile.educationLevel} foundation.`,
      generatedAt: new Date().toISOString(),
      isOfflineFallback: true,
      stages: [
        {
          id: "stage-1",
          stageNumber: 1,
          title: "Python & Mathematical Foundations",
          description: "Master Python data structures, NumPy arrays, probability, and linear algebra intuition.",
          estimatedDuration: "3–4 weeks",
          requiredSkills: ["Python", "NumPy", "Linear Algebra"],
          tasks: [
            { id: "t1", title: "Review Python functions, classes, and list comprehensions", completed: hasPython },
            { id: "t2", title: "Complete NumPy & matrix operations drills", completed: false },
            { id: "t3", title: "Solve 10 foundational algorithmic problems", completed: false },
          ],
          resources: [
            { title: "Official Python Tutorial", platform: "Python.org", url: "https://docs.python.org/3/tutorial/" },
            { title: "Kaggle Intro to Programming & Python", platform: "Kaggle Learn", url: "https://www.kaggle.com/learn" },
          ],
        },
        {
          id: "stage-2",
          stageNumber: 2,
          title: "Data Wrangling & Exploratory Analysis",
          description: "Clean, visualize, and extract hypotheses from structured real-world datasets.",
          estimatedDuration: "3 weeks",
          requiredSkills: ["Pandas", "SQL", "Data Visualization"],
          tasks: [
            { id: "t4", title: "Practice Pandas grouping, joins, and missing-data pipelines", completed: false },
            { id: "t5", title: "Write 15 analytical SQL queries with aggregations", completed: false },
            { id: "t6", title: "Publish one exploratory notebook on GitHub", completed: false },
          ],
          resources: [
            { title: "Pandas & Data Visualization Courses", platform: "Kaggle Learn", url: "https://www.kaggle.com/learn" },
          ],
        },
        {
          id: "stage-3",
          stageNumber: 3,
          title: "Classical Machine Learning",
          description: "Train, validate, and tune regression, classification, and tree-based models.",
          estimatedDuration: "4 weeks",
          requiredSkills: ["Scikit-Learn", "Cross-Validation", "Feature Engineering"],
          tasks: [
            { id: "t7", title: "Build a baseline regression & classification pipeline", completed: false },
            { id: "t8", title: "Compare model metrics (F1, ROC-AUC, RMSE)", completed: false },
            { id: "t9", title: "Enter a beginner Kaggle playground competition", completed: false },
          ],
          resources: [
            { title: "Intro to Machine Learning", platform: "Kaggle Learn", url: "https://www.kaggle.com/learn/intro-to-machine-learning" },
          ],
        },
        {
          id: "stage-4",
          stageNumber: 4,
          title: "Applied LLMs & Neural Workflows",
          description: "Integrate foundation models, structured outputs, embeddings, and evaluation harnesses.",
          estimatedDuration: "4 weeks",
          requiredSkills: ["LLM APIs", "Embeddings", "Evaluation"],
          tasks: [
            { id: "t10", title: "Build a structured JSON extraction pipeline via API", completed: false },
            { id: "t11", title: "Implement semantic search using vector embeddings", completed: false },
            { id: "t12", title: "Write an automated evaluation script for edge cases", completed: false },
          ],
          resources: [
            { title: "AI & ML Engineering Roadmap", platform: "roadmap.sh", url: "https://roadmap.sh/ai-data-scientist" },
          ],
        },
        {
          id: "stage-5",
          stageNumber: 5,
          title: "End-to-End Portfolio Projects",
          description: "Deploy full-stack AI applications with interactive frontends and documented architecture.",
          estimatedDuration: "4 weeks",
          requiredSkills: ["FastAPI / Express", "React", "Model Deployment"],
          tasks: [
            { id: "t13", title: "Deploy an AI Study Assistant with live demo", completed: false },
            { id: "t14", title: "Write clear READMEs with architecture diagrams and metrics", completed: false },
          ],
          resources: [
            { title: "CS50 AI & Web Resources", platform: "Harvard CS50", url: "https://cs50.harvard.edu/" },
          ],
        },
        {
          id: "stage-6",
          stageNumber: 6,
          title: "Internship & Technical Interview Readiness",
          description: "Polish GitHub, craft impact-driven resumes, and practice applied ML system design.",
          estimatedDuration: "3 weeks",
          requiredSkills: ["GitHub Portfolio", "Resume", "Mock Interviews"],
          tasks: [
            { id: "t15", title: "Pin top 3 documented repositories on GitHub", completed: false },
            { id: "t16", title: "Complete 5 mock technical & project walkthrough interviews", completed: false },
            { id: "t17", title: "Apply to 10 targeted internships and hackathons", completed: false },
          ],
          resources: [
            { title: "Developer Roadmaps", platform: "roadmap.sh", url: "https://roadmap.sh" },
          ],
        },
      ],
    };
  }

  return {
    careerTitle,
    overview: `Structured 6-stage engineering roadmap guiding ${profile.name || "you"} from fundamentals to ${careerTitle} internship readiness.`,
    generatedAt: new Date().toISOString(),
    isOfflineFallback: true,
    stages: [
      {
        id: "stage-1",
        stageNumber: 1,
        title: "Programming Fundamentals",
        description: "Build fluency in variables, control flow, functions, data structures, and clean problem solving.",
        estimatedDuration: "3–4 weeks",
        requiredSkills: ["Logic", "Loops & Functions", "Arrays & Maps"],
        tasks: [
          { id: "t1", title: "Master variables, loops, conditionals, and functions", completed: hasHtmlCss },
          { id: "t2", title: "Solve 20 beginner coding exercises on arrays and strings", completed: false },
          { id: "t3", title: "Practice clean Git commits and branching", completed: false },
        ],
        resources: [
          { title: "CS50's Introduction to Computer Science", platform: "Harvard CS50", url: "https://cs50.harvard.edu/x/" },
          { title: "freeCodeCamp JavaScript Curriculum", platform: "freeCodeCamp", url: "https://www.freecodecamp.org/learn/" },
        ],
      },
      {
        id: "stage-2",
        stageNumber: 2,
        title: "Frontend Development",
        description: "Craft responsive interfaces with semantic HTML, modern CSS, JavaScript, and React.",
        estimatedDuration: "5 weeks",
        requiredSkills: ["HTML", "CSS", "JavaScript", "React"],
        tasks: [
          { id: "t4", title: "Build responsive layouts using Flexbox and CSS Grid", completed: hasHtmlCss },
          { id: "t5", title: "Learn JavaScript DOM events, async/await, and fetch API", completed: false },
          { id: "t6", title: "Build 2 interactive components in React with TypeScript", completed: false },
        ],
        resources: [
          { title: "MDN Web Docs — Learn Web Development", platform: "MDN", url: "https://developer.mozilla.org/en-US/docs/Learn" },
          { title: "React Official Documentation", platform: "react.dev", url: "https://react.dev/learn" },
        ],
      },
      {
        id: "stage-3",
        stageNumber: 3,
        title: "Backend Development",
        description: "Create reliable REST APIs, request validation, authentication flows, and server logic with Node.js.",
        estimatedDuration: "4 weeks",
        requiredSkills: ["Node.js", "Express", "REST APIs"],
        tasks: [
          { id: "t7", title: "Build a modular Express server with typed endpoints", completed: false },
          { id: "t8", title: "Implement input validation and structured error responses", completed: false },
          { id: "t9", title: "Test API routes with realistic payloads", completed: false },
        ],
        resources: [
          { title: "Backend Developer Roadmap", platform: "roadmap.sh", url: "https://roadmap.sh/backend" },
        ],
      },
      {
        id: "stage-4",
        stageNumber: 4,
        title: "Databases & Persistence",
        description: "Model relational and document schemas, write efficient queries, and secure user data.",
        estimatedDuration: "3 weeks",
        requiredSkills: ["SQL", "NoSQL / Firestore", "Schema Design"],
        tasks: [
          { id: "t10", title: "Design normalized tables and practice SQL joins", completed: false },
          { id: "t11", title: "Persist application state safely with schema validation", completed: false },
        ],
        resources: [
          { title: "PostgreSQL & SQL Fundamentals", platform: "roadmap.sh", url: "https://roadmap.sh/sql" },
        ],
      },
      {
        id: "stage-5",
        stageNumber: 5,
        title: "Capstone Projects",
        description: "Ship real end-to-end applications demonstrating frontend craft, backend APIs, and persistence.",
        estimatedDuration: "5 weeks",
        requiredSkills: ["Architecture", "Deployment", "Testing"],
        tasks: [
          { id: "t12", title: "Launch a personal portfolio website", completed: false },
          { id: "t13", title: "Build and deploy a full-stack task or expense tracker", completed: false },
          { id: "t14", title: "Ship an AI-powered student productivity tool", completed: false },
        ],
        resources: [
          { title: "web.dev Performance & Best Practices", platform: "web.dev", url: "https://web.dev/learn" },
        ],
      },
      {
        id: "stage-6",
        stageNumber: 6,
        title: "Professional Preparation",
        description: "Convert your skills and projects into internship offers through strong engineering storytelling.",
        estimatedDuration: "3 weeks",
        requiredSkills: ["GitHub Profile", "Resume", "Interview Prep"],
        tasks: [
          { id: "t15", title: "Audit GitHub repositories with live links and screenshots", completed: false },
          { id: "t16", title: "Refine a 1-page engineering resume focused on impact", completed: false },
          { id: "t17", title: "Practice 10 technical interviews and submit internship applications", completed: false },
        ],
        resources: [
          { title: "Full Stack Developer Roadmap", platform: "roadmap.sh", url: "https://roadmap.sh/full-stack" },
        ],
      },
    ],
  };
}

export const CURATED_DAILY_TASKS: DailyLearningTask[] = [
  {
    id: "dt-1",
    title: "Learn JavaScript functions & closures",
    durationMinutes: 30,
    skill: "JavaScript",
    completed: false,
  },
  {
    id: "dt-2",
    title: "Solve 3 array & string coding problems",
    durationMinutes: 45,
    skill: "Problem Solving",
    completed: false,
  },
  {
    id: "dt-3",
    title: "Complete React state & props walkthrough",
    durationMinutes: 25,
    skill: "React",
    completed: false,
  },
];

export const CURATED_RESOURCES: LearningResource[] = [
  {
    id: "lr-1",
    title: "MDN Web Docs: JavaScript First Steps & Functions",
    platform: "MDN Web Docs",
    skillCovered: "JavaScript",
    difficulty: "Beginner",
    estimatedDuration: "2 hours",
    resourceType: "Documentation",
    url: "https://developer.mozilla.org/en-US/docs/Learn/JavaScript",
  },
  {
    id: "lr-2",
    title: "freeCodeCamp Responsive Web Design & JS Algorithms",
    platform: "freeCodeCamp",
    skillCovered: "HTML / CSS / JS",
    difficulty: "Beginner",
    estimatedDuration: "Self-paced",
    resourceType: "Interactive Course",
    url: "https://www.freecodecamp.org/learn/",
  },
  {
    id: "lr-3",
    title: "Harvard CS50x: Introduction to Computer Science",
    platform: "Harvard CS50",
    skillCovered: "Algorithms & Systems",
    difficulty: "Beginner",
    estimatedDuration: "11 weeks",
    resourceType: "University Course",
    url: "https://cs50.harvard.edu/x/",
  },
  {
    id: "lr-4",
    title: "React Official Quick Start & Thinking in React",
    platform: "react.dev",
    skillCovered: "React",
    difficulty: "Intermediate",
    estimatedDuration: "3 hours",
    resourceType: "Documentation",
    url: "https://react.dev/learn",
  },
  {
    id: "lr-5",
    title: "TypeScript Handbook for JavaScript Programmers",
    platform: "TypeScript Docs",
    skillCovered: "TypeScript",
    difficulty: "Intermediate",
    estimatedDuration: "4 hours",
    resourceType: "Documentation",
    url: "https://www.typescriptlang.org/docs/",
  },
  {
    id: "lr-6",
    title: "Kaggle Learn: Python & Applied Machine Learning",
    platform: "Kaggle",
    skillCovered: "Python & ML",
    difficulty: "Intermediate",
    estimatedDuration: "6 hours",
    resourceType: "Practice Lab",
    url: "https://www.kaggle.com/learn",
  },
  {
    id: "lr-7",
    title: "web.dev Core Web Vitals & Modern Web Architecture",
    platform: "web.dev",
    skillCovered: "Performance & Architecture",
    difficulty: "Advanced",
    estimatedDuration: "5 hours",
    resourceType: "Engineering Guide",
    url: "https://web.dev/learn",
  },
  {
    id: "lr-8",
    title: "roadmap.sh Full Stack & System Design Tracks",
    platform: "roadmap.sh",
    skillCovered: "System Architecture",
    difficulty: "Advanced",
    estimatedDuration: "Reference",
    resourceType: "Curriculum Map",
    url: "https://roadmap.sh/full-stack",
  },
];

export const CURATED_PROJECTS: ProjectItem[] = [
  {
    id: "proj-1",
    name: "Personal Developer Portfolio",
    description:
      "Design and ship a responsive personal site showcasing your bio, technical skills, and interactive project case studies.",
    difficulty: "Beginner",
    technologies: ["HTML", "CSS", "TypeScript", "React"],
    skillsGained: ["Responsive Grid", "Accessibility", "Deployment"],
    estimatedTime: "1 week",
    steps: [
      "Sketch section hierarchy: Hero, Featured Work, Skills, and Contact",
      "Implement responsive mobile-first layout and dark/light contrast",
      "Add interactive project detail modal with architecture notes",
      "Deploy live and link repository from GitHub profile",
    ],
    completedStepIndices: [0],
    status: "in_progress",
  },
  {
    id: "proj-2",
    name: "Student Attendance & Grade Tracker",
    description:
      "Build a practical campus utility that calculates attendance thresholds and flags subjects requiring priority focus.",
    difficulty: "Beginner",
    technologies: ["JavaScript", "React", "LocalStorage"],
    skillsGained: ["State Management", "Form Validation", "Data Modeling"],
    estimatedTime: "1–2 weeks",
    steps: [
      "Define course schema with total classes, attended count, and target %",
      "Build attendance calculator showing safe-skip vs needed-classes",
      "Persist entries across sessions and add CSV export",
      "Write unit tests for edge-case percentage calculations",
    ],
    completedStepIndices: [],
    status: "recommended",
  },
  {
    id: "proj-3",
    name: "Smart Expense & Budget Ledger",
    description:
      "Track student monthly budgets across categories with trend charts, recurring alerts, and CSV statement summaries.",
    difficulty: "Intermediate",
    technologies: ["React", "TypeScript", "Node.js", "REST API"],
    skillsGained: ["API Design", "Tabular Formatting", "Filtering & Aggregation"],
    estimatedTime: "2 weeks",
    steps: [
      "Create expense categories and monthly budget cap settings",
      "Build Express REST API endpoints for transactions",
      "Implement interactive category breakdown and search filter",
      "Deploy backend and frontend together with environment configs",
    ],
    completedStepIndices: [],
    status: "recommended",
  },
  {
    id: "proj-4",
    name: "AI-Powered Study & Quiz Companion",
    description:
      "Upload lecture notes or paste syllabus topics to generate structured flashcards, key takeaways, and practice quizzes.",
    difficulty: "Advanced",
    technologies: ["TypeScript", "React", "Express", "Gemini API"],
    skillsGained: ["Prompt Engineering", "Structured JSON", "Full-Stack Security"],
    estimatedTime: "3 weeks",
    steps: [
      "Set up secure Express proxy endpoint calling Gemini structured output",
      "Build note input interface with topic validation",
      "Render interactive quiz engine with score tracking",
      "Add spaced-repetition review queue for missed concepts",
    ],
    completedStepIndices: [],
    status: "recommended",
  },
];

export const CURATED_OPPORTUNITIES: OpportunityItem[] = [
  {
    id: "opp-1",
    title: "Google Summer of Code (GSoC)",
    organisation: "Google Open Source",
    category: "Internships",
    eligibility: "Students & open-source newcomers (18+)",
    requiredSkills: ["Git", "Open Source Contribution", "Python / JS / C++"],
    deadlineNote: "Annual Spring Cycle · Verify live dates on portal",
    mode: "Online",
    officialUrl: "https://summerofcode.withgoogle.com/",
    summary:
      "Global remote program pairing contributors with mentored open-source organizations for 12+ week coding projects.",
    isSampleListing: true,
  },
  {
    id: "opp-2",
    title: "Major League Hacking (MLH) Global Hackathons",
    organisation: "Major League Hacking",
    category: "Hackathons",
    eligibility: "High school & university students worldwide",
    requiredSkills: ["Rapid Prototyping", "Teamwork", "Web / AI / Hardware"],
    deadlineNote: "Weekly Seasonal Events · Check current calendar",
    mode: "Hybrid",
    officialUrl: "https://mlh.io/seasons/2025/events",
    summary:
      "Official collegiate hackathon league hosting weekend build sprints, workshops, and sponsor challenges.",
    isSampleListing: true,
  },
  {
    id: "opp-3",
    title: "Devpost Global Student Hackathons",
    organisation: "Devpost",
    category: "Hackathons",
    eligibility: "Open to students and builders globally",
    requiredSkills: ["Product Pitching", "APIs", "UI Prototyping"],
    deadlineNote: "Rolling Weekly Challenges · Verify dates per challenge",
    mode: "Online",
    officialUrl: "https://devpost.com/hackathons",
    summary:
      "Discover active AI, cloud, climate, and student innovation hackathons with verified judging criteria.",
    isSampleListing: true,
  },
  {
    id: "opp-4",
    title: "Kaggle Featured & Playground Competitions",
    organisation: "Kaggle",
    category: "Competitions",
    eligibility: "Open to students and data science learners",
    requiredSkills: ["Python", "Pandas", "Machine Learning"],
    deadlineNote: "Ongoing Cycles · Check competition timeline",
    mode: "Online",
    officialUrl: "https://www.kaggle.com/competitions",
    summary:
      "Solve real-world predictive modeling benchmarks, share public notebooks, and learn from top solutions.",
    isSampleListing: true,
  },
  {
    id: "opp-5",
    title: "GitHub Education Global Campus",
    organisation: "GitHub Education",
    category: "Scholarships",
    eligibility: "Verified students with school ID or academic email",
    requiredSkills: ["Git", "Software Development"],
    deadlineNote: "Year-round Student Pack · Verify eligibility online",
    mode: "Online",
    officialUrl: "https://education.github.com/pack",
    summary:
      "Complimentary developer tools, cloud credits, domain allowances, and Campus Expert community pathways.",
    isSampleListing: true,
  },
  {
    id: "opp-6",
    title: "CS50 & Open Engineering Workshops",
    organisation: "Harvard CS50",
    category: "Workshops",
    eligibility: "All high school, intermediate, and college learners",
    requiredSkills: ["Curiosity", "Logic"],
    deadlineNote: "Self-paced Open Enrollment",
    mode: "Online",
    officialUrl: "https://cs50.harvard.edu/",
    summary:
      "Foundational computer science, web programming, and AI workshops with structured problem sets.",
    isSampleListing: true,
  },
];

export function buildFallbackSkillGap(careerTitle: string, profile: StudentProfile): SkillGapReport {
  const career = CURATED_CAREERS.find((c) => c.title.toLowerCase() === careerTitle.toLowerCase()) || CURATED_CAREERS[0];
  const normalizedExisting = profile.existingSkills.map((s) => s.toLowerCase());
  const matched = career.importantSkills.filter((skill) =>
    normalizedExisting.some((e) => e.includes(skill.toLowerCase()) || skill.toLowerCase().includes(e))
  );
  const missing = career.importantSkills
    .filter((skill) => !matched.includes(skill))
    .slice(0, 5)
    .map((skill, idx) => ({
      skill,
      priority: idx < 2 ? "High Priority" : "Medium Priority",
      estimatedTime: idx < 2 ? "2–3 weeks" : "1–2 weeks",
      reason: `Core requirement for ${career.title} interviews and production projects.`,
    }));

  return {
    readinessSummary: `You already cover ${matched.length} of ${career.importantSkills.length} key skills for ${career.title}. Focusing on ${missing[0]?.skill || "practical projects"} will unlock the fastest readiness jump.`,
    matchedSkills: matched.length > 0 ? matched : profile.existingSkills.slice(0, 3),
    missingSkills: missing,
  };
}
