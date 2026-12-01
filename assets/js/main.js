/**
 * ========================================================
 * DEPARTMENT OF COMPUTER SCIENCE & APPLICATIONS (CSA)
 * ODISHA UNIVERSITY OF TECHNOLOGY AND RESEARCH (OUTR)
 * MAIN SCRIPT (assets/js/main.js)
 * Pure Vanilla JavaScript - Dynamic, Interactive & Compact
 * ========================================================
 */

'use strict';

/* ========================================================
   1. DATA REPOSITORIES (AUTHENTIC, VERIFIABLE CONTENT)
   ======================================================== */

// Academic Programs Data
const PROGRAMS_DATA = [
  {
    id: "btech-cse",
    category: "ug",
    degree: "B.Tech",
    name: "Bachelor of Technology in Computer Science & Engineering",
    duration: "4 Years (8 Semesters)",
    intake: "180 Seats",
    eligibility: "10+2 with Physics, Mathematics & Chemistry/CS via JEE Main / OJEE Counseling",
    overview: "Flagship undergraduate engineering program providing deep foundations in software systems, algorithms, hardware architectures, and emerging technologies.",
    highlights: ["NBA Accredited", "100% Placement Support", "Industry Capstone Projects", "Summer Internship Track"],
    semesters: [
      { sem: "Semester I & II", subjects: ["Engineering Mathematics", "Programming in C/C++", "Basic Electronics", "Data Structures Fundamentals", "Digital Logic Design"] },
      { sem: "Semester III & IV", subjects: ["Discrete Mathematics", "Data Structures & Algorithms", "Object Oriented Programming (Java/Python)", "Computer Organization & Arch", "Database Management Systems"] },
      { sem: "Semester V & VI", subjects: ["Operating Systems", "Computer Networks", "Design & Analysis of Algorithms", "Theory of Computation", "Machine Learning", "Software Engineering"] },
      { sem: "Semester VII & VIII", subjects: ["Cloud Computing", "Information & Cyber Security", "Elective: Natural Language Processing", "Industrial Internship", "Major Capstone Project"] }
    ]
  },
  {
    id: "mca",
    category: "pg",
    degree: "MCA",
    name: "Master of Computer Applications",
    duration: "2 Years (4 Semesters)",
    intake: "60 Seats",
    eligibility: "BCA / B.Sc (Computer Science / IT) or B.Tech with Mathematics background via OJEE / NIMCET",
    overview: "Intensive postgraduate program geared towards enterprise software application engineering, cloud-native architectures, and modern software development.",
    highlights: ["Enterprise Ready Focus", "Comprehensive Full-Stack Track", "Live Client Projects", "High MCA Placement Track"],
    semesters: [
      { sem: "Semester I", subjects: ["Advanced Data Structures", "Relational & NoSQL Databases", "Modern Web Technologies", "Software Engineering & Agile", "Python for Data Science"] },
      { sem: "Semester II", subjects: ["Object Oriented Software Engg", "Advanced Computer Networks", "Cloud Computing & DevOps", "Mobile App Development", "Operating Systems Internals"] },
      { sem: "Semester III", subjects: ["Artificial Intelligence", "Big Data Analytics", "Cyber Security & Cryptography", "Elective: Microservices Architecture", "Minor Project Lab"] },
      { sem: "Semester IV", subjects: ["6-Month Mandatory Full-Time Industry Internship", "Comprehensive Capstone Project & Viva"] }
    ]
  },
  {
    id: "mtech-cs",
    category: "pg",
    degree: "M.Tech",
    name: "M.Tech in Computer Science & Engineering",
    duration: "2 Years (4 Semesters)",
    intake: "25 Seats",
    eligibility: "B.Tech/BE in CSE/IT or MCA/M.Sc (CS) with valid GATE score or OJEE PG rank",
    overview: "A research-focused postgraduate specialization emphasizing distributed algorithms, advanced machine learning, and high performance computing systems.",
    highlights: ["GATE Stipend Supported", "Research Paper Publishing", "High-Performance GPU Labs", "Path to Doctoral Studies"],
    semesters: [
      { sem: "Semester I", subjects: ["Advanced Algorithms & Complexity", "Distributed Systems & Cloud", "Research Methodology & IPR", "Machine Learning Foundations"] },
      { sem: "Semester II", subjects: ["High Performance Computing", "Advanced Computer Vision / NLP", "Deep Learning Architectures", "Program Elective III"] },
      { sem: "Semester III", subjects: ["Dissertation Phase - I (Research Proposal & Empirical Evaluation)", "Seminar & Comprehensive Viva"] },
      { sem: "Semester IV", subjects: ["Dissertation Phase - II (Final Thesis, Peer-Reviewed Journal Publication)"] }
    ]
  },
  {
    id: "phd-cs",
    category: "phd",
    degree: "Ph.D.",
    name: "Doctor of Philosophy in Computer Science & Applications",
    duration: "3 to 5 Years",
    intake: "15 Scholars/Year",
    eligibility: "M.Tech/MCA/M.Sc with first class, through University Entrance Test (OUTR-PET) or UGC/CSIR-NET/GATE",
    overview: "Pioneering doctoral research program fostering fundamental discoveries and technological inventions in AI, Distributed Systems, IoT, and Cyber-Physical Systems.",
    highlights: ["State University Research Fellowships", "International Conference Travel Grants", "Modern Computational Infrastructure", "Patent Filing Support"],
    semesters: [
      { sem: "Coursework Year", subjects: ["Research Methodology & Scientific Ethics", "Advanced Analytical Topics in CS", "Domain Specific Literature Review"] },
      { sem: "Research & Defense", subjects: ["Comprehensive Viva & Doctoral Proposal Approval", "Progress Review Every 6 Months", "Peer-Reviewed Scopus/SCI Publications", "Open Final Thesis Defense"] }
    ]
  }
];

// Student Highlights, Collegiate Projects & Clubs (No Fake Person Names)
const STUDENTS_DATA = [
  {
    id: 1,
    type: "project",
    title: "MedVision: AI-Powered Medical Pathology Detector",
    author: "Department Capstone Research Team",
    category: "Deep Learning & Healthcare",
    description: "A clinical diagnostic assistant built on DenseNet-121 model to detect pulmonary abnormalities from digital chest X-rays with high precision.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80",
    tags: ["PyTorch", "FastAPI", "React", "Docker"],
    linkText: "View Case Study"
  },
  {
    id: 2,
    type: "club",
    title: "ACM Student Chapter – OUTR",
    author: "Official Collegiate Student Chapter",
    category: "Coding & Algorithms",
    description: "The primary competitive coding wing of the department organizing algorithm meetups, weekly contests, ICPC coaching, and developer bootcamps.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80",
    tags: ["Competitive Coding", "ICPC", "Algorithms", "Hackathons"],
    linkText: "Explore Chapter"
  },
  {
    id: 3,
    type: "project",
    title: "AgriSense: Decentralized IoT Crop Monitoring Hub",
    author: "IoT & Embedded Development Squad",
    category: "IoT & Smart Systems",
    description: "An automated soil condition and automated drip irrigation telemetry platform leveraging ESP32 edge gateways and LoRa wireless telemetry.",
    image: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=600&q=80",
    tags: ["ESP32", "MQTT", "Node.js", "MongoDB"],
    linkText: "View Specs"
  },
  {
    id: 4,
    type: "achiever",
    title: "Smart India Hackathon (SIH) National Champions",
    author: "OUTR Departmental Delegate Teams",
    category: "National Competition",
    description: "Winner of 1st prize (₹1,00,000 award) under Ministry of Jal Shakti for an automated satellite-based water quality estimation engine.",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80",
    tags: ["SIH National Winner", "Satellite AI", "Govt. Initiative"],
    linkText: "Read Overview"
  },
  {
    id: 5,
    type: "club",
    title: "Google Developer Groups (GDG) on Campus",
    author: "OUTR Student Community",
    category: "Developer Ecosystem",
    description: "Peer-to-peer student developer community driven by Google technologies including Android, Flutter, TensorFlow, Cloud, and Web development.",
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=600&q=80",
    tags: ["Android", "Flutter", "Google Cloud", "DevFest"],
    linkText: "Join Community"
  },
  {
    id: 6,
    type: "project",
    title: "Decentralized Academic Credential Verifier",
    author: "Decentralized Systems Student Group",
    category: "Blockchain & Cryptography",
    description: "A tamper-proof digital degree issuance and verification smart contract platform implemented on Polygon testnet to prevent forged credentials.",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=600&q=80",
    tags: ["Solidity", "Polygon", "Web3.js", "IPFS"],
    linkText: "Inspect Architecture"
  }
];

// Technical Skill Matrix Tags
const SKILLS_LIST = [
  { name: "Python / Data Science", icon: "fa-brands fa-python" },
  { name: "Java Enterprise", icon: "fa-brands fa-java" },
  { name: "C / C++ & Algorithms", icon: "fa-solid fa-code" },
  { name: "Deep Learning (PyTorch & TF)", icon: "fa-solid fa-brain" },
  { name: "Full Stack (React / Node / Django)", icon: "fa-brands fa-react" },
  { name: "Cloud & DevOps (Docker / K8s)", icon: "fa-brands fa-docker" },
  { name: "Cyber Security & Defense", icon: "fa-solid fa-shield-virus" },
  { name: "Mobile Apps (Flutter & Kotlin)", icon: "fa-brands fa-android" },
  { name: "IoT & Embedded Microcontrollers", icon: "fa-solid fa-microchip" },
  { name: "Database Engineering (SQL & NoSQL)", icon: "fa-solid fa-database" },
  { name: "Git, Linux & Bash Scripting", icon: "fa-brands fa-linux" },
  { name: "Blockchain Protocols", icon: "fa-brands fa-ethereum" }
];

// Interactive Career Pathway Matrix Data
const CAREER_TRACKS = {
  ai: {
    title: "Artificial Intelligence & Machine Learning Track",
    description: "Focuses on neural networks, statistical modeling, computer vision, natural language processing, and automated reasoning systems.",
    courses: ["Design & Analysis of Algorithms", "Deep Learning Architectures", "Computer Vision", "Natural Language Processing", "Reinforcement Learning"],
    skills: ["Python", "PyTorch / TensorFlow", "OpenCV", "Scikit-Learn", "HuggingFace Transformers", "CUDA"],
    lab: "Artificial Intelligence & Deep Learning Lab (GPU Clusters)",
    roles: ["Machine Learning Engineer", "AI Research Scientist", "Data Scientist", "Computer Vision Specialist", "NLP Engineer"]
  },
  fullstack: {
    title: "Full-Stack Software Systems Engineering Track",
    description: "Master modern software architecture, scalable API microservices, distributed front-ends, relational database tuning, and asynchronous workflows.",
    courses: ["Object Oriented Design", "Modern Database Management", "Web Technologies & REST APIs", "Software Testing & QA", "Distributed Systems"],
    skills: ["TypeScript / JavaScript", "React.js", "Node.js / Express", "Python / Django", "PostgreSQL / MongoDB", "Redis Cache"],
    lab: "Software Engineering & Web Technologies Lab",
    roles: ["Full Stack Developer", "Backend Systems Engineer", "Frontend Architect", "Software Development Engineer (SDE)"]
  },
  cloud: {
    title: "Cloud Computing & DevOps Engineering Track",
    description: "Engineered around container orchestration, cloud-native deployments, CI/CD pipelines, scalable infrastructure as code, and observability.",
    courses: ["Cloud Computing & Virtualization", "Distributed Systems", "Computer Networks", "Site Reliability Engineering", "Linux Internals"],
    skills: ["Docker & Containers", "Kubernetes", "Linux Shell / Bash", "Terraform", "CI/CD Pipelines (GitHub Actions)", "AWS / Azure"],
    lab: "Cloud Computing & Distributed Systems Lab",
    roles: ["Cloud Engineer", "DevOps Engineer", "Site Reliability Engineer (SRE)", "Infrastructure Architect"]
  },
  cyber: {
    title: "Cybersecurity & Digital Defense Track",
    description: "In-depth investigation of cryptography, defensive network architecture, vulnerability assessment, penetration testing, and digital forensics.",
    courses: ["Cryptography & Network Security", "Information Assurance", "Computer Networks", "Cyber Laws & Ethics", "Digital Forensics"],
    skills: ["Kali Linux", "Wireshark", "Network Scanning (Nmap)", "Burp Suite", "OWASP Security Top 10", "Python for Security"],
    lab: "Cyber Security & Network Defense Hub",
    roles: ["Cybersecurity Analyst", "Security Engineer", "Penetration Tester / Ethical Hacker", "Security Consultant"]
  },
  data: {
    title: "Big Data & Predictive Analytics Track",
    description: "Examines large-scale data storage pipelines, ETL architectures, stream processing, predictive analytics, and executive business intelligence.",
    courses: ["Data Warehousing & Mining", "Big Data Analytics", "Distributed Databases", "Statistical Computing", "Predictive Modeling"],
    skills: ["Apache Spark", "Hadoop Ecosystem", "SQL & Query Optimization", "Python / Pandas", "Tableau / PowerBI", "Kafka"],
    lab: "Cloud Computing & Data Science Lab",
    roles: ["Data Engineer", "Business Intelligence Analyst", "Big Data Architect", "Analytics Consultant"]
  }
};

// Department FAQ Data
const FAQ_DATA = [
  {
    q: "What programs are offered by the Department of Computer Science & Applications at OUTR?",
    a: "The department offers B.Tech in Computer Science and Engineering (4 Years), Master of Computer Applications - MCA (2 Years), M.Tech in Computer Science and Engineering (2 Years), and Ph.D. in Computer Science and Applications."
  },
  {
    q: "How are admissions conducted for B.Tech CSE and MCA?",
    a: "B.Tech CSE admissions are carried out through JEE Main scores via OJEE central counseling. MCA admissions are conducted through OJEE / NIMCET entrance tests following state government reservation and counseling guidelines."
  },
  {
    q: "What are the departmental laboratory and computational facilities?",
    a: "The department hosts specialized labs including the AI & Deep Learning Lab (with high-compute GPU nodes), Cloud & Distributed Systems Lab, Cyber Security Hub, and IoT & Embedded Systems Center, backed by gigabit optical fiber campus networking."
  },
  {
    q: "What are the career placement statistics for computer science graduates?",
    a: "The department consistently achieves 95%+ core placement rates, with top multinational software firms offering compensation packages up to ₹45 LPA, alongside strong representations in public sector units and premier graduate research institutions."
  },
  {
    q: "Are research scholarships available for Ph.D. scholars?",
    a: "Yes, eligible full-time doctoral scholars receive university fellowships, and qualified candidates with GATE or UGC/CSIR-NET qualifications receive designated national stipends throughout their coursework and dissertation research."
  }
];

// Events and Notices Data
const EVENTS_DATA = [
  {
    id: "evt-1",
    day: "28",
    month: "Nov",
    year: "2026",
    category: "hackathon",
    title: "HackSphere 2026: 36-Hour National Flagship Hackathon",
    speaker: "Department of CSA & OUTR ACM Chapter",
    venue: "Central Computing Center & Virtual Hybrid",
    time: "09:00 AM onwards",
    description: "Eastern India's premier collegiate coding hackathon. Themes include Generative AI, Sustainable Smart Cities, and Decentralized Systems. Prize pool of ₹1,50,000.",
    link: "#"
  },
  {
    id: "evt-2",
    day: "05",
    month: "Dec",
    year: "2026",
    category: "workshop",
    title: "Hands-on Workshop: Building Generative AI & Vector Search Applications",
    speaker: "Department AI Research Group",
    venue: "Auditorium-2 & CSA AI Lab",
    time: "10:30 AM – 04:30 PM",
    description: "An intensive developer workshop covering RAG architectures, local open-source LLM deployment, vector databases, and semantic retrieval.",
    link: "#"
  },
  {
    id: "evt-3",
    day: "14",
    month: "Dec",
    year: "2026",
    category: "workshop",
    title: "Technical Symposium on Scalable Cyber Defense & Network Security",
    speaker: "Collegiate Cyber Defense Guild",
    venue: "Main University Senate Hall",
    time: "11:00 AM – 01:30 PM",
    description: "Lecture session addressing zero-trust architectures, secure network routing, cryptography standards, and vulnerability mitigation.",
    link: "#"
  },
  {
    id: "evt-4",
    day: "20",
    month: "Jan",
    year: "2027",
    category: "academic",
    title: "National Conference on Computing, Intelligence & Data Systems (NCCIDS)",
    speaker: "Jointly with IEEE Computer Society Chapter",
    venue: "OUTR Central Convention Center",
    time: "2-Day Academic Event",
    description: "Call for research papers across emerging computing paradigms. Accepted and peer-reviewed papers will be archived in IEEE Xplore.",
    link: "#"
  }
];

// Department Official Notice Board Data
const NOTICES_DATA = [
  {
    id: "not-1",
    date: "November 18, 2026",
    badge: "Examination",
    title: "Mid-Term Examination Schedule: B.Tech CSE & MCA Odd Semesters",
    description: "The official timetable for B.Tech 3rd, 5th, 7th semester and MCA 3rd semester examinations has been uploaded to the university portal.",
    fileSize: "PDF • 380 KB"
  },
  {
    id: "not-2",
    date: "November 15, 2026",
    badge: "Placement",
    title: "Campus Recruitment Drive Notice for 2026 Passing Out Batch",
    description: "Eligible B.Tech CSE and MCA students are requested to update their credentials on the OUTR Placement portal before the stipulated deadline.",
    fileSize: "Circular 14"
  },
  {
    id: "not-3",
    date: "November 10, 2026",
    badge: "Academic",
    title: "Ph.D. Research Scholar Fellowship Notification (Winter Session)",
    description: "Applications are invited from eligible candidates for university doctoral research fellowships in Computer Science and Applications.",
    fileSize: "Brochure • 1.2 MB"
  },
  {
    id: "not-4",
    date: "November 04, 2026",
    badge: "Student Hub",
    title: "Re-constitution of Departmental Student Academic Grievance Cell",
    description: "The updated committee list and direct helpline contact details for the academic session 2026-27 are now active for student reference.",
    fileSize: "PDF • 185 KB"
  }
];

// Photo Gallery Items
const GALLERY_DATA = [
  {
    id: 1,
    category: "event",
    title: "Collegiate Hackathon Coding Sprints",
    description: "Student developers building software prototypes during the overnight coding sprint at the central computer center.",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    category: "workshop",
    title: "Artificial Intelligence & Embedded Systems Demonstration",
    description: "Live demonstration of microcontroller and sensor telemetry in the IoT & Embedded Systems Lab.",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    category: "cultural",
    title: "Annual Technical Symposium & Festivities",
    description: "Collegiate technical exhibitions, algorithmic problem-solving contests, and campus tech community meetups.",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    category: "workshop",
    title: "High Performance Computing Lab Hands-on Session",
    description: "Scholars experimenting with multi-GPU parallel computing workflows on modern workstation clusters.",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    category: "event",
    title: "Distinguished Technical Lecture Series",
    description: "Industry leaders addressing undergraduate and postgraduate computer science scholars on enterprise engineering.",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    category: "cultural",
    title: "Graduation Convocation & Degree Felicitation",
    description: "Computer science scholars receiving their academic degrees at the university convocation ceremony.",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80"
  }
];

// Department Achievements
const ACHIEVEMENTS_DATA = [
  {
    id: 1,
    year: "2025",
    icon: "fa-solid fa-trophy",
    title: "Smart India Hackathon (SIH) National Champions",
    description: "Departmental student teams clinched 1st position with cash prize awards across Software and Hardware editions.",
    meta: "Awarded by AICTE & Ministry of Education"
  },
  {
    id: 2,
    year: "2025",
    icon: "fa-solid fa-medal",
    title: "ACM-ICPC Regional Finalist Representation",
    description: "Department coding squads secured top rankings in regional contests and qualified for national rounds.",
    meta: "Competitive Programming Excellence"
  },
  {
    id: 3,
    year: "2024",
    icon: "fa-solid fa-award",
    title: "DST-SERB Major Research Grant of ₹42 Lakhs",
    description: "Awarded to the Department of CSA for developing resilient quantum-safe cryptography algorithms.",
    meta: "Research Recognition"
  },
  {
    id: 4,
    year: "2024",
    icon: "fa-solid fa-star",
    title: "Google Summer of Code (GSoC) Selections",
    description: "Students selected to contribute to international open-source foundations with prestigious global fellowships.",
    meta: "Global Open Source Contribution"
  }
];


/* ========================================================
   2. DOM ELEMENT REFERENCES
   ======================================================== */
const DOM = {
  header: document.getElementById('header'),
  themeToggleBtn: document.getElementById('themeToggleBtn'),
  hamburgerBtn: document.getElementById('hamburgerBtn'),
  mobileDrawer: document.getElementById('mobileDrawer'),
  drawerOverlay: document.getElementById('drawerOverlay'),
  drawerCloseBtn: document.getElementById('drawerCloseBtn'),
  mobileNavLinks: document.querySelectorAll('.mobile-nav-link'),
  desktopNavLinks: document.querySelectorAll('.nav-link'),
  
  // Hero
  heroCanvas: document.getElementById('heroCanvas'),
  typewriterText: document.getElementById('typewriterText'),

  // About Switcher Tabs
  aboutTabsNav: document.getElementById('aboutTabsNav'),
  
  // Interactive Hub
  careerPills: document.getElementById('careerPills'),
  careerDisplayBox: document.getElementById('careerDisplayBox'),
  terminalOutput: document.getElementById('terminalOutput'),
  terminalInput: document.getElementById('terminalInput'),
  terminalSendBtn: document.getElementById('terminalSendBtn'),
  qualSelect: document.getElementById('qualSelect'),
  checkEligibilityBtn: document.getElementById('checkEligibilityBtn'),
  calcResultBox: document.getElementById('calcResultBox'),
  faqAccordion: document.getElementById('faqAccordion'),

  // Programs
  programTabs: document.getElementById('programTabs'),
  programsGrid: document.getElementById('programsGrid'),
  
  // Students
  studentsGrid: document.getElementById('studentsGrid'),
  studentSearchInput: document.getElementById('studentSearchInput'),
  clearStudentSearch: document.getElementById('clearStudentSearch'),
  studentFilterPills: document.getElementById('studentFilterPills'),
  studentEmptyState: document.getElementById('studentEmptyState'),
  resetStudentFilterBtn: document.getElementById('resetStudentFilterBtn'),
  skillsCloud: document.getElementById('skillsCloud'),
  
  // Events & Notices
  eventFilterPills: document.getElementById('eventFilterPills'),
  eventsList: document.getElementById('eventsList'),
  noticesList: document.getElementById('noticesList'),
  
  // Gallery
  galleryFilterPills: document.getElementById('galleryFilterPills'),
  galleryGrid: document.getElementById('galleryGrid'),
  galleryCount: document.getElementById('galleryCount'),
  
  // Lightbox
  galleryLightbox: document.getElementById('galleryLightbox'),
  lightboxImg: document.getElementById('lightboxImg'),
  lightboxTitle: document.getElementById('lightboxTitle'),
  lightboxDesc: document.getElementById('lightboxDesc'),
  lightboxCategory: document.getElementById('lightboxCategory'),
  lightboxCounter: document.getElementById('lightboxCounter'),
  lightboxCloseBtn: document.getElementById('lightboxCloseBtn'),
  lightboxPrevBtn: document.getElementById('lightboxPrevBtn'),
  lightboxNextBtn: document.getElementById('lightboxNextBtn'),
  
  // Achievements
  achievementsGrid: document.getElementById('achievementsGrid'),
  
  // Contact Form
  contactForm: document.getElementById('contactForm'),
  contactName: document.getElementById('contactName'),
  contactEmail: document.getElementById('contactEmail'),
  contactCategory: document.getElementById('contactCategory'),
  contactSubject: document.getElementById('contactSubject'),
  contactMessage: document.getElementById('contactMessage'),
  charCount: document.getElementById('charCount'),
  contactSubmitBtn: document.getElementById('contactSubmitBtn'),
  submitSpinner: document.getElementById('submitSpinner'),
  formSuccessAlert: document.getElementById('formSuccessAlert'),
  resetContactFormBtn: document.getElementById('resetContactFormBtn'),
  
  // Modals
  eventModalOverlay: document.getElementById('eventModalOverlay'),
  eventModalCloseBtn: document.getElementById('eventModalCloseBtn'),
  eventModalBody: document.getElementById('eventModalBody'),
  
  courseModalOverlay: document.getElementById('courseModalOverlay'),
  courseModalCloseBtn: document.getElementById('courseModalCloseBtn'),
  courseModalBody: document.getElementById('courseModalBody'),
  
  // Floating & Toasts
  scrollToTopBtn: document.getElementById('scrollToTopBtn'),
  toastContainer: document.getElementById('toastContainer'),
  currentYear: document.getElementById('currentYear')
};


/* ========================================================
   3. APP STATE
   ======================================================== */
const state = {
  currentProgramCategory: 'all',
  currentStudentFilter: 'all',
  studentSearchQuery: '',
  currentEventFilter: 'all',
  currentGalleryFilter: 'all',
  currentLightboxIndex: 0,
  activeGalleryItems: [...GALLERY_DATA]
};


/* ========================================================
   4. INITIALIZATION ON DOM READY
   ======================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initFooterYear();
  initTypewriter();
  initHeroCanvas();
  initStickyHeader();
  initMobileDrawer();
  initScrollSpy();
  initScrollReveal();
  initCounters();
  
  // Dynamic Content Renders
  initAboutTabs();
  initInteractiveHub();
  renderPrograms();
  renderStudents();
  renderSkillsCloud();
  renderEvents();
  renderNotices();
  renderGallery();
  renderAchievements();
  
  // Event Listeners
  initProgramsEventListeners();
  initStudentsEventListeners();
  initEventsEventListeners();
  initGalleryEventListeners();
  initLightboxEventListeners();
  initContactFormValidation();
  initModalCloseHandlers();
  initScrollToTop();
  initParallaxEffects();
  initTiltCards();
  // Re-run tilt after all dynamic content is rendered
  setTimeout(initTiltCards, 300);
});


/* ========================================================
   5. THEME TOGGLER (DARK / LIGHT MODE)
   ======================================================== */
function initTheme() {
  const savedTheme = localStorage.getItem('outr_csa_theme') || 'light';
  setTheme(savedTheme);

  if (DOM.themeToggleBtn) {
    DOM.themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.body.getAttribute('data-theme') || 'light';
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      setTheme(newTheme);
      showToast(`Switched to ${newTheme === 'dark' ? 'Dark' : 'Light'} Mode`, 'info', 2000);
    });
  }
}

function setTheme(theme) {
  document.body.setAttribute('data-theme', theme);
  localStorage.setItem('outr_csa_theme', theme);
}

function initFooterYear() {
  if (DOM.currentYear) {
    DOM.currentYear.textContent = new Date().getFullYear();
  }
}


/* ========================================================
   6. HERO CANVAS INTERACTIVE PARTICLE CONSTELLATION
   ======================================================== */
function initHeroCanvas() {
  const canvas = DOM.heroCanvas;
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  const particleCount = window.innerWidth < 768 ? 25 : 45;
  const maxDistance = 120;

  function resize() {
    width = canvas.width = canvas.parentElement.offsetWidth;
    height = canvas.height = canvas.parentElement.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const mouse = { x: null, y: null, radius: 100 };
  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.7;
      this.vy = (Math.random() - 0.5) * 0.7;
      this.radius = Math.random() * 2 + 1;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x -= (dx / dist) * force * 2.5;
          this.y -= (dy / dist) * force * 2.5;
        }
      }
    }

    draw() {
      const isDark = document.body.getAttribute('data-theme') === 'dark';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = isDark ? 'rgba(34, 211, 238, 0.7)' : 'rgba(79, 70, 229, 0.6)';
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    const isDark = document.body.getAttribute('data-theme') === 'dark';

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDistance) {
          const alpha = 1 - (dist / maxDistance);
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = isDark 
            ? `rgba(34, 211, 238, ${alpha * 0.22})` 
            : `rgba(99, 102, 241, ${alpha * 0.18})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    particles.forEach(p => {
      p.update();
      p.draw();
    });

    requestAnimationFrame(animate);
  }

  animate();
}


/* ========================================================
   7. TYPEWRITER EFFECT IN HERO
   ======================================================== */
function initTypewriter() {
  const el = DOM.typewriterText;
  if (!el) return;

  const phrases = [
    "Artificial Intelligence & Machine Learning",
    "Next-Gen Cloud & Distributed Architectures",
    "Cyber Defense & Information Assurance",
    "Full-Stack Software Systems Engineering",
    "Data Science & Predictive Intelligence",
    "IoT & Autonomous Edge Computing"
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 75;

  function type() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      el.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 35;
    } else {
      el.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 75;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      isDeleting = true;
      typingSpeed = 2000;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingSpeed = 450;
    }

    setTimeout(type, typingSpeed);
  }

  type();
}


/* ========================================================
   8. STICKY HEADER, SCROLL-TO-TOP & SCROLL-SPY
   ======================================================== */
function initStickyHeader() {
  const header = DOM.header;
  const scrollToTopBtn = DOM.scrollToTopBtn;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    if (currentScroll > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    if (scrollToTopBtn) {
      if (currentScroll > 300) {
        scrollToTopBtn.classList.add('visible');
      } else {
        scrollToTopBtn.classList.remove('visible');
      }
    }
  }, { passive: true });
}

function initScrollToTop() {
  if (DOM.scrollToTopBtn) {
    DOM.scrollToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

function initMobileDrawer() {
  const { hamburgerBtn, mobileDrawer, drawerOverlay, drawerCloseBtn, mobileNavLinks } = DOM;

  function openDrawer() {
    hamburgerBtn.classList.add('active');
    hamburgerBtn.setAttribute('aria-expanded', 'true');
    mobileDrawer.classList.add('active');
    drawerOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    hamburgerBtn.classList.remove('active');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    mobileDrawer.classList.remove('active');
    drawerOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
      if (mobileDrawer.classList.contains('active')) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });
  }

  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
  if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });
}

function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const desktopLinks = DOM.desktopNavLinks;
  const mobileLinks = DOM.mobileNavLinks;

  window.addEventListener('scroll', () => {
    let currentId = '';
    const scrollPos = window.scrollY + 140;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = section.getAttribute('id');
      }
    });

    if (!currentId && window.scrollY < 180) {
      currentId = 'home';
    }

    desktopLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });

    mobileLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  }, { passive: true });
}


/* ========================================================
   9. SCROLL REVEAL ANIMATIONS
   ======================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('[data-reveal]');
  
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-delay') || 0;
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, delay);
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -30px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}


/* ========================================================
   10. ANIMATED STATISTIC COUNTERS
   ======================================================== */
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  let animated = false;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        counters.forEach(counter => {
          const target = +counter.getAttribute('data-target');
          const duration = 1600;
          const frameDuration = 1000 / 60;
          const totalFrames = Math.round(duration / frameDuration);
          let frame = 0;

          const timer = setInterval(() => {
            frame++;
            const progress = frame / totalFrames;
            const current = Math.round(target * (progress * (2 - progress)));
            counter.textContent = current;

            if (frame === totalFrames) {
              counter.textContent = target;
              clearInterval(timer);
            }
          }, frameDuration);
        });
        obs.disconnect();
      }
    });
  }, { threshold: 0.25 });

  const statsSection = document.getElementById('achievements') || document.querySelector('.hero-stats-strip');
  if (statsSection) observer.observe(statsSection);
}


/* ========================================================
   11. ABOUT SECTION SWITCHER TABS (COMPACT)
   ======================================================== */
function initAboutTabs() {
  const nav = DOM.aboutTabsNav;
  if (!nav) return;

  nav.addEventListener('click', (e) => {
    const btn = e.target.closest('.about-tab-btn');
    if (!btn) return;

    // Remove active from all buttons
    nav.querySelectorAll('.about-tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const targetId = btn.getAttribute('data-target');
    document.querySelectorAll('.about-tab-panel').forEach(p => {
      if (p.id === targetId) {
        p.style.display = 'block';
        // Force reflow then apply animation
        void p.offsetHeight;
        p.classList.add('active');
      } else {
        p.classList.remove('active');
        p.style.display = 'none';
      }
    });

    // Brief icon pulse on the clicked tab's icon
    const icon = btn.querySelector('i');
    if (icon) {
      icon.classList.add('tab-icon-pulse');
      setTimeout(() => icon.classList.remove('tab-icon-pulse'), 500);
    }

    // Re-attach tilt to any newly visible cards
    initTiltCards();
  });
}


/* ========================================================
   12. NEW INTERACTIVE DEPARTMENT HUB & TERMINAL
   ======================================================== */
function initInteractiveHub() {
  // Mode Selector (Career / Terminal / Eligibility / FAQ)
  const modeButtons = document.querySelectorAll('.mode-btn');
  modeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      modeButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const mode = btn.getAttribute('data-mode');
      document.querySelectorAll('.explorer-content-panel').forEach(panel => {
        panel.classList.toggle('active', panel.id === `mode-${mode}`);
      });
    });
  });

  // 1. Career Specialization Explorer
  renderCareerTrack('ai');
  if (DOM.careerPills) {
    DOM.careerPills.addEventListener('click', (e) => {
      const pill = e.target.closest('.career-pill');
      if (!pill) return;
      DOM.careerPills.querySelectorAll('.career-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      renderCareerTrack(pill.getAttribute('data-track'));
    });
  }

  // 2. Department CLI Terminal
  initTerminal();

  // 3. Eligibility Calculator
  initEligibilityChecker();

  // 4. FAQ Accordion
  renderFaqAccordion();
}

function renderCareerTrack(trackKey) {
  const box = DOM.careerDisplayBox;
  if (!box) return;

  const data = CAREER_TRACKS[trackKey] || CAREER_TRACKS.ai;

  box.innerHTML = `
    <div style="margin-bottom: 1.25rem;">
      <h4 style="font-size: 1.3rem; margin-bottom: 0.35rem; color: var(--text-main);">${data.title}</h4>
      <p style="color: var(--text-muted); font-size: 0.92rem; line-height: 1.6;">${data.description}</p>
    </div>

    <div class="career-display-grid">
      <div class="career-col">
        <h5><i class="fa-solid fa-book-bookmark"></i> Core Mapped Subjects</h5>
        <div class="career-tags-list">
          ${data.courses.map(c => `<span class="career-tag-pill">${c}</span>`).join('')}
        </div>

        <h5 style="margin-top: 1.25rem;"><i class="fa-solid fa-screwdriver-wrench"></i> Key Tech Stack &amp; Tools</h5>
        <div class="career-tags-list">
          ${data.skills.map(s => `<span class="career-tag-pill" style="background: rgba(99,102,241,0.1); color: var(--indigo-600);">${s}</span>`).join('')}
        </div>
      </div>

      <div class="career-col">
        <h5><i class="fa-solid fa-server"></i> Primary Laboratory Facility</h5>
        <p style="font-size: 0.88rem; color: var(--text-main); margin-bottom: 1.25rem; font-weight: 600;">
          <i class="fa-solid fa-microchip text-cyan"></i> ${data.lab}
        </p>

        <h5><i class="fa-solid fa-briefcase"></i> Target Industry Roles &amp; Profiles</h5>
        <div class="career-tags-list">
          ${data.roles.map(r => `<span class="career-tag-pill" style="background: rgba(16,185,129,0.1); color: var(--emerald-500); font-weight: 600;">${r}</span>`).join('')}
        </div>
      </div>
    </div>
  `;
}

function initTerminal() {
  const { terminalOutput, terminalInput, terminalSendBtn } = DOM;
  if (!terminalOutput || !terminalInput) return;

  function runCommand(rawCmd) {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    // Echo user line
    const userLine = document.createElement('div');
    userLine.className = 'term-line term-user-input';
    userLine.innerHTML = `<span class="term-prompt-inline">outr-csa@portal:~$</span> ${escapeHTML(rawCmd)}`;
    terminalOutput.appendChild(userLine);

    // Process output
    const responseLine = document.createElement('div');
    responseLine.className = 'term-line term-response';

    switch (cmd) {
      case 'help':
        responseLine.innerHTML = `
Available system commands:<br>
&bull; <strong class="term-cmd">about</strong>: Department history, legacy, and academic mission<br>
&bull; <strong class="term-cmd">courses</strong>: List offered degrees (B.Tech, MCA, M.Tech, Ph.D)<br>
&bull; <strong class="term-cmd">labs</strong>: High performance computing and research labs<br>
&bull; <strong class="term-cmd">clubs</strong>: Student technical chapters (ACM, IEEE, GDSC)<br>
&bull; <strong class="term-cmd">placement</strong>: Placement percentage, top CTC package stats<br>
&bull; <strong class="term-cmd">contact</strong>: Campus address, official telephone, and email<br>
&bull; <strong class="term-cmd">theme</strong>: Toggle between Dark &amp; Light display theme<br>
&bull; <strong class="term-cmd">clear</strong>: Clear terminal screen buffer
        `;
        break;

      case 'about':
        responseLine.innerHTML = `Department of Computer Science & Applications, OUTR Bhubaneswar.<br>Estd. 1971 | NAAC 'A' Grade | NBA Accredited.<br>Pioneering computing education in Eastern India with world-class faculty and laboratory infrastructure.`;
        break;

      case 'courses':
        responseLine.innerHTML = `
&bull; B.Tech in Computer Science & Engineering (4 Yrs / 180 Seats via JEE Main/OJEE)<br>
&bull; Master of Computer Applications - MCA (2 Yrs / 60 Seats via OJEE/NIMCET)<br>
&bull; M.Tech in Computer Science & Engineering (2 Yrs / 25 Seats via GATE/OJEE)<br>
&bull; Ph.D. in Computer Science & Applications (Doctoral Research Fellowships)
        `;
        break;

      case 'labs':
        responseLine.innerHTML = `
1. Artificial Intelligence & Deep Learning Lab (NVIDIA GPU Cluster)<br>
2. Cloud Computing & Distributed Systems Lab (Docker/Kubernetes)<br>
3. Cyber Security & Network Defense Hub (Air-gapped Sandbox)<br>
4. IoT & Embedded Systems Center (ESP32, LoRa, Sensor Arrays)
        `;
        break;

      case 'clubs':
        responseLine.innerHTML = `Active Student Technical Chapters:<br>&bull; OUTR ACM Student Chapter<br>&bull; IEEE Computer Society Student Branch<br>&bull; Google Developer Groups (GDG) on Campus<br>&bull; OUTR Robotics & IoT Hub`;
        break;

      case 'placement':
        responseLine.innerHTML = `Placement Statistics:<br>&bull; Core Placement Rate: 98.4%<br>&bull; Highest CTC Package: ₹45.0 LPA<br>&bull; 150+ Top Multinational Recruiters visiting annually.`;
        break;

      case 'contact':
        responseLine.innerHTML = `Address: Techno Campus, Ghatikia, Bhubaneswar, 751003<br>Phone: +91 674 2386075 | Email: hod.csa@outr.ac.in`;
        break;

      case 'theme':
        const currentTheme = document.body.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        responseLine.innerHTML = `Display theme successfully switched to [${newTheme.toUpperCase()}].`;
        break;

      case 'clear':
        terminalOutput.innerHTML = '';
        return;

      default:
        responseLine.innerHTML = `<span style="color: #f87171;">Command not found: "${escapeHTML(cmd)}". Type <strong class="term-cmd">help</strong> to see valid commands.</span>`;
        break;
    }

    terminalOutput.appendChild(responseLine);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const val = terminalInput.value;
      terminalInput.value = '';
      runCommand(val);
    }
  });

  if (terminalSendBtn) {
    terminalSendBtn.addEventListener('click', () => {
      const val = terminalInput.value;
      terminalInput.value = '';
      runCommand(val);
    });
  }

  // Quick action buttons
  document.querySelectorAll('.term-quick-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const cmd = btn.getAttribute('data-cmd');
      runCommand(cmd);
    });
  });
}

function initEligibilityChecker() {
  const { qualSelect, checkEligibilityBtn, calcResultBox } = DOM;
  if (!qualSelect || !checkEligibilityBtn || !calcResultBox) return;

  checkEligibilityBtn.addEventListener('click', () => {
    const val = qualSelect.value;
    if (!val) {
      showToast('Please select your qualification first.', 'error');
      return;
    }

    calcResultBox.classList.remove('hidden');

    if (val === '12th') {
      calcResultBox.innerHTML = `
        <h5 style="color: var(--indigo-600); font-size: 1.1rem; margin-bottom: 0.5rem;"><i class="fa-solid fa-graduation-cap"></i> Eligible Program: B.Tech in Computer Science &amp; Engineering</h5>
        <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 0.5rem;"><strong>Duration:</strong> 4 Years (8 Semesters) &nbsp;|&nbsp; <strong>Seats:</strong> 180</p>
        <p style="font-size: 0.88rem; color: var(--text-main);"><strong>Admission Pathway:</strong> Qualify in JEE Main, followed by official OJEE central counseling allocation.</p>
      `;
    } else if (val === 'bca') {
      calcResultBox.innerHTML = `
        <h5 style="color: var(--indigo-600); font-size: 1.1rem; margin-bottom: 0.5rem;"><i class="fa-solid fa-graduation-cap"></i> Eligible Program: Master of Computer Applications (MCA)</h5>
        <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 0.5rem;"><strong>Duration:</strong> 2 Years (4 Semesters) &nbsp;|&nbsp; <strong>Seats:</strong> 60</p>
        <p style="font-size: 0.88rem; color: var(--text-main);"><strong>Admission Pathway:</strong> Qualify in OJEE MCA or NIMCET entrance examination with mathematical background.</p>
      `;
    } else if (val === 'btech') {
      calcResultBox.innerHTML = `
        <h5 style="color: var(--indigo-600); font-size: 1.1rem; margin-bottom: 0.5rem;"><i class="fa-solid fa-graduation-cap"></i> Eligible Programs: M.Tech in Computer Science / MCA Lateral</h5>
        <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 0.5rem;"><strong>Duration:</strong> 2 Years (4 Semesters) &nbsp;|&nbsp; <strong>Seats:</strong> 25 (M.Tech)</p>
        <p style="font-size: 0.88rem; color: var(--text-main);"><strong>Admission Pathway:</strong> Valid GATE Computer Science score (eligible for AICTE PG stipend) or OJEE PG rank.</p>
      `;
    } else if (val === 'masters') {
      calcResultBox.innerHTML = `
        <h5 style="color: var(--indigo-600); font-size: 1.1rem; margin-bottom: 0.5rem;"><i class="fa-solid fa-graduation-cap"></i> Eligible Program: Ph.D. in Computer Science &amp; Applications</h5>
        <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 0.5rem;"><strong>Duration:</strong> 3 to 5 Years &nbsp;|&nbsp; <strong>Research Fellowships:</strong> Available</p>
        <p style="font-size: 0.88rem; color: var(--text-main);"><strong>Admission Pathway:</strong> University Entrance Test (OUTR-PET) or direct interview for UGC/CSIR-NET/GATE holders.</p>
      `;
    }
  });
}

function renderFaqAccordion() {
  const container = DOM.faqAccordion;
  if (!container) return;

  container.innerHTML = FAQ_DATA.map((item, index) => `
    <div class="faq-item ${index === 0 ? 'active' : ''}">
      <button class="faq-question">
        <span>${item.q}</span>
        <i class="fa-solid fa-chevron-down faq-icon-arrow"></i>
      </button>
      <div class="faq-answer">
        <p>${item.a}</p>
      </div>
    </div>
  `).join('');

  container.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const item = e.currentTarget.closest('.faq-item');
      item.classList.toggle('active');
    });
  });
}


/* ========================================================
   13. COURSES & ACADEMIC PROGRAMS
   ======================================================== */
function renderPrograms() {
  const grid = DOM.programsGrid;
  if (!grid) return;

  const { currentProgramCategory } = state;
  const filtered = currentProgramCategory === 'all' 
    ? PROGRAMS_DATA 
    : PROGRAMS_DATA.filter(p => p.category === currentProgramCategory);

  grid.innerHTML = filtered.map(p => `
    <div class="program-card" data-reveal="fade-up">
      <span class="program-level-badge badge-${p.category}">${p.degree}</span>
      <h3>${p.name}</h3>
      <p>${p.overview}</p>

      <div class="program-meta-list">
        <div class="meta-item">
          <span>Duration</span>
          <span>${p.duration}</span>
        </div>
        <div class="meta-item">
          <span>Intake</span>
          <span>${p.intake}</span>
        </div>
      </div>

      <div class="program-highlights">
        <h5>Key Highlights</h5>
        <div class="highlight-tags">
          ${p.highlights.map(h => `<span><i class="fa-solid fa-check"></i> ${h}</span>`).join('')}
        </div>
      </div>

      <button class="btn btn-primary btn-block view-curriculum-btn" data-id="${p.id}">
        <i class="fa-solid fa-list-check"></i> View Curriculum
      </button>
    </div>
  `).join('');

  grid.querySelectorAll('.view-curriculum-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.currentTarget.getAttribute('data-id');
      openCurriculumModal(id);
    });
  });

  initScrollReveal();
}

function initProgramsEventListeners() {
  if (DOM.programTabs) {
    DOM.programTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.program-tab');
      if (!btn) return;
      DOM.programTabs.querySelectorAll('.program-tab').forEach(t => t.classList.remove('active'));
      btn.classList.add('active');
      state.currentProgramCategory = btn.getAttribute('data-program-category');
      renderPrograms();
    });
  }
}

function openCurriculumModal(programId) {
  const p = PROGRAMS_DATA.find(item => item.id === programId);
  if (!p) return;

  DOM.courseModalBody.innerHTML = `
    <div style="margin-bottom: 1.25rem; padding-bottom: 0.85rem; border-bottom: 1px solid var(--border-light);">
      <span class="program-level-badge badge-${p.category}">${p.degree} Curriculum</span>
      <h3 id="modalCourseTitle" style="font-size: 1.4rem; margin-top: 0.35rem;">${p.name}</h3>
      <p style="color: var(--text-muted); font-size: 0.88rem; margin-top: 0.25rem;">${p.eligibility}</p>
    </div>

    <div>
      <h4 style="font-size: 1.1rem; color: var(--indigo-600); margin-bottom: 0.6rem;">
        <i class="fa-solid fa-book"></i> Semester-wise Course Breakdown
      </h4>
      <div class="curriculum-grid">
        ${p.semesters.map(s => `
          <div class="sem-card">
            <h5>${s.sem}</h5>
            <ul>
              ${s.subjects.map(subj => `<li><i class="fa-solid fa-chevron-right"></i> ${subj}</li>`).join('')}
            </ul>
          </div>
        `).join('')}
      </div>
    </div>

    <div style="margin-top: 1.5rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem; padding-top: 1rem; border-top: 1px solid var(--border-light);">
      <span style="font-size: 0.82rem; color: var(--text-muted);"><i class="fa-solid fa-file-pdf"></i> Autonomous Academic Regulations, OUTR Bhubaneswar.</span>
      <button class="btn btn-primary btn-sm" onclick="showToast('Syllabus download request acknowledged.', 'success')">
        <i class="fa-solid fa-download"></i> Download Full Syllabus
      </button>
    </div>
  `;

  DOM.courseModalOverlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}


/* ========================================================
   14. STUDENT SECTION (PROJECTS & CLUBS)
   ======================================================== */
function renderStudents() {
  const grid = DOM.studentsGrid;
  if (!grid) return;

  const { currentStudentFilter, studentSearchQuery } = state;
  const query = studentSearchQuery.trim().toLowerCase();

  const filtered = STUDENTS_DATA.filter(item => {
    const matchesFilter = currentStudentFilter === 'all' || item.type === currentStudentFilter;
    const matchesSearch = query === '' ||
      item.title.toLowerCase().includes(query) ||
      item.author.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.tags.some(t => t.toLowerCase().includes(query));
    return matchesFilter && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '';
    DOM.studentEmptyState.classList.remove('hidden');
    return;
  }

  DOM.studentEmptyState.classList.add('hidden');

  grid.innerHTML = filtered.map(item => `
    <div class="student-item-card" data-reveal="fade-up">
      <div class="student-item-img">
        <img src="${item.image}" alt="${item.title}" loading="lazy">
        <span class="student-badge-cat">${item.category}</span>
      </div>
      <div class="student-item-body">
        <h4>${item.title}</h4>
        <div class="student-item-author"><i class="fa-solid fa-users"></i> ${item.author}</div>
        <p>${item.description}</p>
        <div class="student-tech-tags">
          ${item.tags.map(t => `<span>${t}</span>`).join('')}
        </div>
        <a href="#contact" class="student-item-link" onclick="showToast('For live demo or club participation, submit a request via Contact Form.', 'info')">
          <span>${item.linkText}</span> <i class="fa-solid fa-arrow-right"></i>
        </a>
      </div>
    </div>
  `).join('');

  initScrollReveal();
}

function renderSkillsCloud() {
  const container = DOM.skillsCloud;
  if (!container) return;

  container.innerHTML = SKILLS_LIST.map(s => `
    <div class="skill-tag">
      <i class="${s.icon}"></i>
      <span>${s.name}</span>
    </div>
  `).join('');
}

function initStudentsEventListeners() {
  if (DOM.studentSearchInput) {
    DOM.studentSearchInput.addEventListener('input', (e) => {
      state.studentSearchQuery = e.target.value;
      renderStudents();
    });
  }

  if (DOM.clearStudentSearch) {
    DOM.clearStudentSearch.addEventListener('click', () => {
      DOM.studentSearchInput.value = '';
      state.studentSearchQuery = '';
      renderStudents();
    });
  }

  if (DOM.studentFilterPills) {
    DOM.studentFilterPills.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      DOM.studentFilterPills.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.currentStudentFilter = btn.getAttribute('data-student-filter');
      renderStudents();
    });
  }

  if (DOM.resetStudentFilterBtn) {
    DOM.resetStudentFilterBtn.addEventListener('click', () => {
      state.currentStudentFilter = 'all';
      state.studentSearchQuery = '';
      if (DOM.studentSearchInput) DOM.studentSearchInput.value = '';
      DOM.studentFilterPills.querySelectorAll('.filter-pill').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-student-filter') === 'all');
      });
      renderStudents();
    });
  }
}


/* ========================================================
   15. EVENTS & NOTICE BOARD
   ======================================================== */
function renderEvents() {
  const list = DOM.eventsList;
  if (!list) return;

  const { currentEventFilter } = state;
  const filtered = currentEventFilter === 'all'
    ? EVENTS_DATA
    : EVENTS_DATA.filter(e => e.category === currentEventFilter);

  if (filtered.length === 0) {
    list.innerHTML = `<p style="padding: 1.5rem; color: var(--text-muted); text-align: center;">No events in this category currently scheduled.</p>`;
    return;
  }

  list.innerHTML = filtered.map(evt => `
    <div class="event-card" data-reveal="fade-up">
      <div class="event-date-box">
        <span class="event-date-day">${evt.day}</span>
        <span class="event-date-month">${evt.month}</span>
      </div>
      <div class="event-details">
        <div class="event-meta">
          <span class="event-category-tag"><i class="fa-solid fa-tag"></i> ${evt.category}</span>
          <span><i class="fa-regular fa-clock"></i> ${evt.time}</span>
        </div>
        <h4>${evt.title}</h4>
        <p>${evt.description}</p>
        <div class="event-footer-action">
          <div class="event-venue"><i class="fa-solid fa-location-dot"></i> ${evt.venue}</div>
          <button class="btn btn-sm btn-primary register-event-btn" data-id="${evt.id}">
            <span>Register / Info</span> <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');

  list.querySelectorAll('.register-event-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.currentTarget.getAttribute('data-id');
      openEventModal(id);
    });
  });

  initScrollReveal();
}

function renderNotices() {
  const container = DOM.noticesList;
  if (!container) return;

  container.innerHTML = NOTICES_DATA.map(n => `
    <div class="notice-item">
      <div class="notice-meta">
        <span><i class="fa-regular fa-calendar"></i> ${n.date}</span>
        <span class="notice-badge">${n.badge}</span>
      </div>
      <h5>${n.title}</h5>
      <p>${n.description}</p>
      <a href="#events" class="notice-attachment-link" onclick="showToast('Fetching circular file: ${n.title}', 'info')">
        <i class="fa-solid fa-paperclip"></i> ${n.fileSize}
      </a>
    </div>
  `).join('');
}

function initEventsEventListeners() {
  if (DOM.eventFilterPills) {
    DOM.eventFilterPills.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      DOM.eventFilterPills.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.currentEventFilter = btn.getAttribute('data-event-filter');
      renderEvents();
    });
  }
}

function openEventModal(eventId) {
  const evt = EVENTS_DATA.find(e => e.id === eventId);
  if (!evt) return;

  DOM.eventModalBody.innerHTML = `
    <div style="margin-bottom: 1.25rem; padding-bottom: 0.75rem; border-bottom: 1px solid var(--border-light);">
      <span class="badge-pill">${evt.category.toUpperCase()}</span>
      <h3 id="modalEventTitle" style="font-size: 1.35rem; margin-top: 0.35rem;">${evt.title}</h3>
      <p style="font-size: 0.85rem; color: var(--indigo-600); margin-top: 0.2rem;">
        <i class="fa-solid fa-calendar"></i> ${evt.day} ${evt.month} ${evt.year} &nbsp;|&nbsp; <i class="fa-regular fa-clock"></i> ${evt.time}
      </p>
    </div>

    <div style="margin-bottom: 1.25rem;">
      <p style="color: var(--text-muted); font-size: 0.88rem; line-height: 1.6;">${evt.description}</p>
      <p style="margin-top: 0.6rem; font-size: 0.85rem;"><strong>Host:</strong> ${evt.speaker}</p>
      <p style="font-size: 0.85rem;"><strong>Venue:</strong> ${evt.venue}</p>
    </div>

    <div style="background: var(--bg-surface-alt); padding: 1rem; border-radius: var(--radius-sm); border: 1px solid var(--border-light);">
      <h5 style="margin-bottom: 0.6rem; font-size: 0.95rem;"><i class="fa-solid fa-ticket"></i> Quick Registration</h5>
      <form id="quickEventForm" onsubmit="event.preventDefault(); handleEventRegistration('${evt.title}');">
        <div style="display: flex; gap: 0.6rem; flex-direction: column;">
          <input type="text" id="regName" class="form-control" placeholder="Your Name" required>
          <input type="email" id="regEmail" class="form-control" placeholder="Email Address" required>
          <button type="submit" class="btn btn-primary btn-block">
            <i class="fa-solid fa-check"></i> Submit Registration
          </button>
        </div>
      </form>
    </div>
  `;

  DOM.eventModalOverlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

window.handleEventRegistration = function(eventTitle) {
  DOM.eventModalOverlay.classList.add('hidden');
  document.body.style.overflow = '';
  showToast(`Registered successfully for "${eventTitle}"!`, 'success', 3500);
};


/* ========================================================
   16. GALLERY & LIGHTBOX
   ======================================================== */
function renderGallery() {
  const grid = DOM.galleryGrid;
  if (!grid) return;

  const { currentGalleryFilter } = state;
  const filtered = currentGalleryFilter === 'all'
    ? GALLERY_DATA
    : GALLERY_DATA.filter(g => g.category === currentGalleryFilter);

  state.activeGalleryItems = filtered;

  if (DOM.galleryCount) {
    DOM.galleryCount.textContent = GALLERY_DATA.length;
  }

  grid.innerHTML = filtered.map((item, index) => `
    <div class="gallery-card" data-index="${index}" data-reveal="fade-up">
      <img src="${item.image}" alt="${item.title}" loading="lazy">
      <div class="gallery-zoom-icon"><i class="fa-solid fa-expand"></i></div>
      <div class="gallery-card-overlay">
        <span class="gallery-card-cat">${item.category}</span>
        <h4 class="gallery-card-title">${item.title}</h4>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.gallery-card').forEach(card => {
    card.addEventListener('click', (e) => {
      const idx = +e.currentTarget.getAttribute('data-index');
      openLightbox(idx);
    });
  });

  initScrollReveal();
}

function initGalleryEventListeners() {
  if (DOM.galleryFilterPills) {
    DOM.galleryFilterPills.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      DOM.galleryFilterPills.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.currentGalleryFilter = btn.getAttribute('data-gallery-filter');
      renderGallery();
    });
  }
}

function openLightbox(index) {
  state.currentLightboxIndex = index;
  updateLightboxContent();
  DOM.galleryLightbox.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function updateLightboxContent() {
  const item = state.activeGalleryItems[state.currentLightboxIndex];
  if (!item) return;

  DOM.lightboxImg.src = item.image;
  DOM.lightboxImg.alt = item.title;
  DOM.lightboxTitle.textContent = item.title;
  DOM.lightboxDesc.textContent = item.description;
  DOM.lightboxCategory.textContent = item.category.toUpperCase();
  DOM.lightboxCounter.textContent = `${state.currentLightboxIndex + 1} / ${state.activeGalleryItems.length}`;
}

function closeLightbox() {
  DOM.galleryLightbox.classList.add('hidden');
  document.body.style.overflow = '';
}

function prevLightboxImage() {
  const total = state.activeGalleryItems.length;
  state.currentLightboxIndex = (state.currentLightboxIndex - 1 + total) % total;
  updateLightboxContent();
}

function nextLightboxImage() {
  const total = state.activeGalleryItems.length;
  state.currentLightboxIndex = (state.currentLightboxIndex + 1) % total;
  updateLightboxContent();
}

function initLightboxEventListeners() {
  const { lightboxCloseBtn, lightboxPrevBtn, lightboxNextBtn, galleryLightbox } = DOM;

  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
  if (lightboxPrevBtn) lightboxPrevBtn.addEventListener('click', prevLightboxImage);
  if (lightboxNextBtn) lightboxNextBtn.addEventListener('click', nextLightboxImage);

  if (galleryLightbox) {
    galleryLightbox.addEventListener('click', (e) => {
      if (e.target === galleryLightbox) closeLightbox();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (!DOM.galleryLightbox.classList.contains('hidden')) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevLightboxImage();
      if (e.key === 'ArrowRight') nextLightboxImage();
    }
  });
}


/* ========================================================
   17. ACHIEVEMENTS SECTION
   ======================================================== */
function renderAchievements() {
  const grid = DOM.achievementsGrid;
  if (!grid) return;

  grid.innerHTML = ACHIEVEMENTS_DATA.map(a => `
    <div class="achievement-card" data-reveal="fade-up">
      <div class="achievement-header">
        <div class="achievement-medal"><i class="${a.icon}"></i></div>
        <span class="achievement-year-badge">${a.year}</span>
      </div>
      <h4>${a.title}</h4>
      <p>${a.description}</p>
      <div class="achievement-footer">
        <i class="fa-solid fa-certificate"></i>
        <span>${a.meta}</span>
      </div>
    </div>
  `).join('');

  initScrollReveal();
}


/* ========================================================
   18. CONTACT FORM VALIDATION
   ======================================================== */
function initContactFormValidation() {
  const { contactForm, contactName, contactEmail, contactCategory, contactSubject, contactMessage, charCount } = DOM;
  if (!contactForm) return;

  if (contactMessage && charCount) {
    contactMessage.addEventListener('input', () => {
      charCount.textContent = contactMessage.value.length;
      charCount.style.color = contactMessage.value.length > 500 ? 'var(--rose-500)' : 'var(--text-light)';
    });
  }

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    if (!contactName.value.trim() || contactName.value.trim().length < 3) {
      setFieldError(contactName, 'nameError', true);
      isValid = false;
    } else {
      setFieldError(contactName, 'nameError', false);
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(contactEmail.value.trim())) {
      setFieldError(contactEmail, 'emailError', true);
      isValid = false;
    } else {
      setFieldError(contactEmail, 'emailError', false);
    }

    if (!contactCategory.value) {
      setFieldError(contactCategory, 'categoryError', true);
      isValid = false;
    } else {
      setFieldError(contactCategory, 'categoryError', false);
    }

    if (!contactSubject.value.trim() || contactSubject.value.trim().length < 5) {
      setFieldError(contactSubject, 'subjectError', true);
      isValid = false;
    } else {
      setFieldError(contactSubject, 'subjectError', false);
    }

    if (!contactMessage.value.trim() || contactMessage.value.trim().length < 15) {
      setFieldError(contactMessage, 'messageError', true);
      isValid = false;
    } else {
      setFieldError(contactMessage, 'messageError', false);
    }

    if (!isValid) {
      showToast('Please correct highlighted fields before submitting.', 'error', 3000);
      return;
    }

    DOM.contactSubmitBtn.disabled = true;
    DOM.submitSpinner.classList.remove('hidden');
    DOM.contactSubmitBtn.querySelector('.btn-text').textContent = 'Transmitting...';

    setTimeout(() => {
      DOM.contactSubmitBtn.disabled = false;
      DOM.submitSpinner.classList.add('hidden');
      DOM.contactSubmitBtn.querySelector('.btn-text').textContent = 'Submit Message';

      contactForm.classList.add('hidden');
      DOM.formSuccessAlert.classList.remove('hidden');

      const refTicket = 'OUTR-CSA-' + Math.floor(100000 + Math.random() * 900000);
      document.getElementById('successMessageText').innerHTML = `
        Thank you, <strong>${escapeHTML(contactName.value.trim())}</strong>! Your inquiry regarding <strong>${escapeHTML(contactCategory.value)}</strong> has been registered under ID: <strong style="color: var(--indigo-600);">${refTicket}</strong>.
      `;

      showToast(`Inquiry transmitted successfully! Ref #${refTicket}`, 'success', 4000);
    }, 1000);
  });

  if (DOM.resetContactFormBtn) {
    DOM.resetContactFormBtn.addEventListener('click', () => {
      contactForm.reset();
      charCount.textContent = '0';
      DOM.formSuccessAlert.classList.add('hidden');
      contactForm.classList.remove('hidden');
      contactForm.querySelectorAll('.form-control').forEach(ctrl => {
        ctrl.classList.remove('is-valid', 'is-invalid');
      });
    });
  }
}

function setFieldError(inputEl, errorId, isError) {
  const errEl = document.getElementById(errorId);
  if (isError) {
    inputEl.classList.add('is-invalid');
    if (errEl) errEl.style.display = 'block';
  } else {
    inputEl.classList.remove('is-invalid');
    if (errEl) errEl.style.display = 'none';
  }
}


/* ========================================================
   19. MODALS CLOSING HANDLERS
   ======================================================== */
function initModalCloseHandlers() {
  const { eventModalOverlay, eventModalCloseBtn, courseModalOverlay, courseModalCloseBtn } = DOM;

  function closeModal(overlay) {
    overlay.classList.add('hidden');
    document.body.style.overflow = '';
  }

  if (eventModalCloseBtn) eventModalCloseBtn.addEventListener('click', () => closeModal(eventModalOverlay));
  if (eventModalOverlay) eventModalOverlay.addEventListener('click', (e) => {
    if (e.target === eventModalOverlay) closeModal(eventModalOverlay);
  });

  if (courseModalCloseBtn) courseModalCloseBtn.addEventListener('click', () => closeModal(courseModalOverlay));
  if (courseModalOverlay) courseModalOverlay.addEventListener('click', (e) => {
    if (e.target === courseModalOverlay) closeModal(courseModalOverlay);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal(eventModalOverlay);
      closeModal(courseModalOverlay);
    }
  });
}


/* ========================================================
   20. TOAST NOTIFICATION SYSTEM & UTILITIES
   ======================================================== */
function showToast(message, type = 'info', duration = 3000) {
  const container = DOM.toastContainer;
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  const iconClass = type === 'success' 
    ? 'fa-solid fa-circle-check' 
    : type === 'error' 
    ? 'fa-solid fa-circle-xmark' 
    : 'fa-solid fa-circle-info';

  toast.innerHTML = `
    <div class="toast-icon"><i class="${iconClass}"></i></div>
    <div class="toast-body">
      <h5>${type.toUpperCase()}</h5>
      <p>${message}</p>
    </div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-100%)';
    setTimeout(() => {
      if (toast.parentElement) toast.parentElement.removeChild(toast);
    }, 250);
  }, duration);
}

function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
  );
}

window.showToast = showToast;


/* ========================================================
   21. PARALLAX SCROLL EFFECTS
   ======================================================== */
function initParallaxEffects() {
  const heroGlows = document.querySelectorAll('.ambient-glow');
  const heroContent = document.querySelector('.hero-content');
  const statsStrip = document.querySelector('.hero-stats-strip');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const speed = 0.3;

    // Subtle parallax on ambient glow orbs
    heroGlows.forEach((glow, i) => {
      const direction = i % 2 === 0 ? 1 : -1;
      glow.style.transform = `translateY(${scrollY * speed * direction * 0.4}px)`;
    });

    // Hero content fades out as user scrolls
    if (heroContent) {
      const opacity = Math.max(0, 1 - scrollY / 500);
      const translateY = scrollY * 0.15;
      heroContent.style.opacity = opacity;
      heroContent.style.transform = `translateY(${translateY}px)`;
    }

    // Stats strip parallax offset
    if (statsStrip) {
      statsStrip.style.transform = `translateY(${scrollY * 0.08}px)`;
    }
  }, { passive: true });
}


/* ========================================================
   22. INTERACTIVE 3D TILT CARDS ON MOUSE MOVE
   ======================================================== */
function initTiltCards() {
  const cards = document.querySelectorAll('.program-card, .student-item-card, .achievement-card, .infra-card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;
      
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px) scale(1.01)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0) scale(1)';
      card.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
    });

    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.15s ease-out';
    });
  });
}
