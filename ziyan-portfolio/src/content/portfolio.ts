export const identity = {
  name: "Ziyan Khan",
  title: "Full-Stack Developer & Independent Freelancer",
  location: "Bhopal, India",
  intro: "I build business websites, Django and React applications, and AI-powered features. From redesigning a live travel website to building authentication and issue workflows for an engineering team, I turn requirements into working software.",
  availability: "Open to full-time roles, internships, and freelance projects · Remote and across India",
  description: "Ziyan Khan is a full-stack developer in Bhopal building Django and React applications, WordPress websites, REST APIs, and AI integrations. Open to jobs and freelance projects.",
  socialDescription: "Explore my backend engineering, full-stack AI projects, and live client work. Available for software development roles and freelance projects.",
  github: "https://github.com/ziyankhan-coder",
  linkedin: "https://www.linkedin.com/in/ziyankhan/",
  email: "ziyankhan809@gmail.com",
  url: "https://ziyankhan.vercel.app",
  resume: null as string | null,
};
export const navigation = [["Home", "home"], ["About", "about"], ["Projects", "projects"], ["Experience", "experience"], ["Services", "services"], ["Skills", "skills"], ["Contact", "contact"]];
export const about = [
  "I’m Ziyan Khan, a full-stack developer based in Bhopal, India, and a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at LNCT&S. I’m expected to graduate in 2027.",
  "My work spans backend APIs, React applications, and WordPress sites. On BugFlow, an Infosys Springboard team project, I built Django REST APIs, designed PostgreSQL models, and implemented role-based permissions and defect workflow validation. With CineSense, I combined a content-based recommendation engine with a Gemini-powered movie discovery experience.",
  "I also work directly with clients. I redesigned a live travel agency website and contributed to the WordPress setup and user interface for a private US-based elder-care website. I’m available for new builds, improvements to existing sites, and ongoing maintenance.",
  "I’m looking for backend, full-stack, and software engineering opportunities, and I’m open to freelance work with businesses that need a website or custom software.",
];
export const highlights = [
  { value: 2, suffix: "", display: "2", label: "Indian & international clients", href: "/#projects" },
  { value: 3, suffix: "", display: "3", label: "Listed professional credentials", href: "/#education" },
  { value: 5000, suffix: "+", display: "5,000+", label: "Movies in AI recommendation dataset", href: "/projects/cinesense" },
  { value: 5, suffix: "", display: "5", label: "Members in internship engineering team", href: "/projects/bugflow" },
  { value: 100, suffix: "/100", display: "100/100", label: "Client website SEO & accessibility audit score", href: "/projects/fair-tours" },
];
export type Media = { src: string; alt: string; width: number; height: number; caption: string };
export type Project = {
  slug: string; title: string; category: string; description: string; role: string; status: string; stack: string[];
  theme: string; overview: string; sections: { title: string; items: string[] }[];
  media: Media[]; links: { label: string; href: string }[]; period?: string;
  galleryEvidence: { heading: string; metrics: { value: string; label: string }[]; note?: string };
};
export const projects: Project[] = [
  {
    slug: "fair-tours", title: "Fair Tours & Travels", category: "Live Client Website · WordPress Redesign",
    description: "Redesigned a live travel agency website with clearer service navigation, prominent booking and enquiry options, and Google Analytics tracking.",
    role: "Freelance WordPress Developer", status: "Live client website", period: "Started August 2026",
    stack: ["WordPress", "Elementor", "GA4", "cPanel", "DNS", "SSL", "On-page SEO"], theme: "fair",
    overview: "Fair Tours & Travels is a travel agency based in Bhopal. Its website presents domestic and international packages, Umrah and Hajj services, visa assistance, and hotel and flight booking options. I redesigned the site so visitors could understand what the agency offers and find a way to enquire from the homepage.",
    sections: [{title:"What I worked on", items: [
      "Redesigned the homepage and service layouts in WordPress and Elementor.",
      "Built a full-width destination carousel with clearer introductory copy.",
      "Made the Our Services and Book Now actions prominent in the hero.",
      "Added clearer contact paths through navigation, enquiry forms, and WhatsApp.",
      "Configured the production domain, DNS, SSL, and cPanel hosting.",
      "Integrated Google Analytics 4 to track website activity.",
      "Worked on on-page and technical SEO. SEO work is ongoing.",
    ]}],
    media: [
      {src:"/images/fair-after.webp",alt:"Fair Tours redesigned homepage with city skyline, service summary and booking actions",width:1700,height:743,caption:"Redesigned homepage with a service overview, Our Services, Book Now, and WhatsApp contact."},
      {src:"/images/fair-before.webp",alt:"Original Fair Tours homepage with a video-led hero and services heading",width:1700,height:822,caption:"Original homepage with a video-led hero and services section below."},
      {src:"/images/fair-audit.webp",alt:"Historical desktop PageSpeed Insights scores and paint timings",width:1203,height:837,caption:"Desktop PageSpeed Insights results captured on 7 November 2026."},
    ], links:[{label:"Visit Live Website",href:"https://fairtoursandtravels.com/"}],
    galleryEvidence: {
      heading: "Documented audit results",
      metrics: [
        { value: "91/100", label: "Performance" },
        { value: "100/100", label: "Accessibility" },
        { value: "100/100", label: "SEO" },
      ],
      note: "Historical desktop lab audit · Google PageSpeed Insights, 7 November 2026.",
    },
  },
  {
    slug:"bugflow",title:"BugFlow", category:"Infosys Springboard Internship · Backend Engineering",
    description:"Built the Django REST backend for an issue-tracking team project, including JWT authentication, role-based permissions, issue APIs, and a six-stage defect workflow.",
    role:"Backend Lead Intern on a five-member team", status:"All three assigned individual milestones completed. The team project is ongoing.",
    stack:["Python","Django","Django REST Framework","PostgreSQL","SimpleJWT","React","Postman"],theme:"bugflow",
    overview:"BugFlow is a software defect tracking and resolution platform. The team project brings issue reporting, backlog and sprint planning, a Kanban board, and defect analytics into one workspace. My role focused on the backend that handles issue records, permissions, and workflow rules.",
    sections:[
      {title:"Week 1 — Backend foundation and authentication", items:["Initialized a modular Django and Django REST Framework project with apps for users, issues, sprints, AI triage, collaboration, and analytics.","Configured PostgreSQL through environment variables.","Designed and migrated the CustomUser, Project, and Issue models.","Implemented JWT registration, login, and token refresh using SimpleJWT.","Included the user’s role in authentication responses. The supported roles are Admin, Manager, Developer, and QA."]},
      {title:"Week 2 — Issue APIs and access control",items:["Built APIs for creating, listing, filtering, retrieving, and updating issues.","Implemented DRF role-based permissions for project creation and issue modification.","Built the dashboard summary endpoint for Open, In Progress, Critical, and Resolved issue counts."]},
      {title:"Week 3 — Workflow validation and AI integration",items:["Implemented backend state validation to prevent invalid stage skips.","Built issue assignment, reassignment, and escalation endpoints with project membership checks.","Integrated a teammate’s AI auto-classification service into the issue creation pipeline."]},
      {title:"What the team UI demonstrates",items:["Dashboard cards, severity distribution, and recent issues","Agile backlog and sprint planning","Navigation to the Kanban board and bug reporting"]},
    ],
    media:[
      {src:"/images/bugflow-dashboard.webp",alt:"BugFlow dashboard showing defect counts, severity breakdown and recent issues",width:1700,height:756,caption:"Team development preview in offline mock mode."},
      {src:"/images/bugflow-sprint.webp",alt:"BugFlow sprint planning interface showing the active sprint and backlog",width:1185,height:831,caption:"Sprint planning interface. The sprint store is a local mock in this preview."},
    ],
    links:[{label:"View GitHub Repository",href:"https://github.com/ziyankhan-coder/_Intelligent-Software-Defect-Tracking-System-Group-2."}],
    galleryEvidence: {
      heading: "Engineering contribution",
      metrics: [
        { value: "5", label: "Team members" },
        { value: "3", label: "Assigned milestones completed" },
        { value: "6", label: "Defect workflow stages" },
      ],
      note: "Individual milestones completed; the team project is ongoing.",
    },
  },
  {
    slug:"cinesense", title:"CineSense AI",category:"Personal Project · Full-Stack & AI",
    description:"A movie discovery app with content-based recommendations across 5,000+ titles, Gemini-powered search, watchlists, and embedded trailers.",
    role:"Full-Stack & ML Developer",status:"Deployed personal project",period:"March–August 2026",
    stack:["React","JavaScript","Python","Django REST Framework","Pandas","scikit-learn","Gemini API","OMDb API","YouTube Data API"],theme:"cinesense",
    overview:"CineSense helps viewers find something to watch in two ways. They can select a movie to discover similar titles, or describe what they’re in the mood for through the AI discovery experience. The app also brings browsing, trailers, reviews, and a watchlist into one interface.",
    sections:[{title:"What I built",items:["A content-based recommendation engine that uses cosine similarity on a dataset of 5,000+ movie records.","A React frontend and a Django REST backend.","Gemini-powered conversational discovery and an AI Mood Search entry point.","A browsable catalog with trending titles and Bollywood collections.","A movie detail view with metadata, embedded YouTube trailers, and an audience reviews section.","An account experience with Google OAuth, JWT authentication, and a personal watchlist.","OMDb and YouTube Data API integrations for movie information and trailer discovery."]}],
    media:[
      {src:"/images/cinesense-home.webp",alt:"CineSense movie discovery hero and Trending Now collection",width:1700,height:817,caption:"CineSense homepage with the movie discovery hero and Trending Now collection."},
      {src:"/images/cinesense-catalog.webp",alt:"CineSense movie cards and watchlist actions",width:1700,height:814,caption:"Movie catalog with watchlist actions."},
      {src:"/images/cinesense-details.webp",alt:"CineSense trailer and audience reviews interface",width:1700,height:815,caption:"Movie trailer and audience reviews interface."},
    ],
    links:[{label:"Open Live Demo",href:"https://cine-sence-movie-recommendation.vercel.app/"},{label:"View GitHub Repository",href:"https://github.com/ziyankhan-coder/CineSense-Movie-Recommendation"}],
    galleryEvidence: {
      heading: "Technical highlights",
      metrics: [
        { value: "5,000+", label: "Movie records" },
        { value: "Content-based", label: "Recommendation engine" },
        { value: "Gemini", label: "AI-powered discovery" },
      ],
    },
  },
];
export const experiences = [
  {title:"Backend Lead Intern — BugFlow",org:"Infosys Springboard Virtual Internship · Remote",description:"Built the project’s core Django REST backend in a five-member team. My completed work includes PostgreSQL models, JWT authentication, role-based permissions, issue APIs, workflow validation, assignment and escalation endpoints, and integration of the team’s AI classification service."},
  {title:"Freelance WordPress Developer — Fair Tours & Travels",org:"Bhopal, India · Started August 2026",description:"Redesigned and developed a live travel agency website. My scope covered WordPress and Elementor layouts, enquiry paths, deployment configuration, analytics setup, and ongoing on-page and technical SEO."},
  {title:"Freelance WordPress Developer — Private US Client",org:"Remote · Started November 2026",description:"Set up WordPress and developed the initial website UI for a US-based in-home elder-care business. The interface includes a homepage hero, service layouts, navigation, and a callback enquiry call to action."},
  {title:"AI Virtual Intern",org:"Cisco Networking Academy & AICTE · June–August 2026",description:"Completed a virtual internship focused on artificial intelligence."},
  {title:"AI & Digital Literacy Intern",org:"Edunet Foundation & IBM SkillsBuild · November–December 2025",description:"Completed a virtual programme focused on AI and digital literacy."},
];
export const services = [
  ["Full-stack web development","Custom websites, dashboards, internal tools, MVPs, and web applications using Django and React."],
  ["WordPress development and redesign","Business websites, landing pages, Elementor customization, enquiry forms, and redesigns of existing WordPress sites."],
  ["Backend development and integrations","REST APIs, database design, authentication, role-based access, and third-party API integrations."],
  ["AI features for web apps","Chatbots, recommendation tools, and AI-assisted features integrated into new or existing applications."],
  ["Website maintenance and technical support","Content and website updates, layout fixes, bug fixes, plugin troubleshooting, and technical support for existing websites."],
  ["SEO, performance, and deployment","On-page SEO setup, basic technical SEO, performance checks, analytics configuration, hosting, domain setup, and SSL."],
];
export const skills = [
  ["Backend",["Python","Django","Django REST Framework","REST APIs","JWT","Role-Based Access Control","OAuth 2.0"]],
  ["Frontend",["React","JavaScript","HTML","CSS"]],
  ["Databases",["PostgreSQL","MySQL","SQLite","SQL"]],
  ["AI and data",["Pandas","NumPy","scikit-learn","Matplotlib","content-based filtering","cosine similarity","Gemini API"]],
  ["WordPress and analytics",["WordPress","Elementor","Rank Math","Yoast SEO","GA4","Google Search Console","Google Business Profile"]],
  ["Tools and deployment",["Git","GitHub","Postman","Vercel","Render","cPanel","CI/CD","DNS","SSL"]],
  ["CS fundamentals",["DSA","OOP","DBMS","Operating Systems","Computer Networks","basic Java"]],
] as const;
export const targetRoles = ["Backend Developer","Python/Django Developer","Full-Stack Developer","Junior Software Engineer"];
export const education = [
  {school:"Lakshmi Narain College of Technology & Science, Bhopal",course:"Computer Science and Engineering, specialization in Artificial Intelligence & Machine Learning",detail:"2023–2027, expected · CGPA 7.9/10"},
  {school:"Little Angel Convent School · MPBSE",course:"Class XII, PCM — 76%",detail:"Class X — 82%"},
];
export const credentials = [
  ["AI & ML Certification Program, Gold Category (80%)","NASSCOM FutureSkills Prime"],
  ["Database Solutions Expert","Wipro TalentNext"],
  ["Python Foundation Certification","Infosys Springboard"],
  ["Oracle Cloud Infrastructure 2025 AI Foundations Associate","Oracle"],
  ["AI Skills Passport","EY & Microsoft"],
  ["Cisco AICTE Virtual Internship in AI","Cisco Networking Academy & AICTE"],
  ["Programming Fundamentals in Python","Infosys Springboard"],
  ["Virtual Internship Program","ServiceNow, AICTE & SmartBridge"],
  ["Employability & Digital Literacy with AI","Edunet Foundation & IBM SkillsBuild"],
  ["Data Science for Beginners","Board Infinity"],
  ["Django Web Development","Simplilearn"],
  ["Cybersecurity Analyst Job Simulation","Tata Group & Forage"],
  ["Web Development Internship","TechnoHacks EduTech"],
  ["Infosys Springboard Internship","Infosys Springboard"],
  ["Full Stack Web Development","Udemy"],
];
export const activities = [
  ["SunHacks Hackathon 2025","Collaborated with a team to build a prototype during the in-person hackathon."],
  ["Unstop Hackathon","Advanced to the technical presentation round and presented a solution."],
  ["Client app launch support","Assisted a client with publishing an e-commerce app on Google Play and with payment gateway onboarding."],
];
export const contact = {
  recruiter:"Hiring for a backend, full-stack, or software engineering role? Share the role, location or remote setup, and a short note about the team.",
  freelance:"Need a new website, improvements to an existing one, or help building a custom application? Tell me what you need, what you already have, and when you’d like to get started.",
};
