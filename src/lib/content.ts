// All text and links on the site live here. Edit this file to update the portfolio.
export const profile = {
  name: "Neev Savla",
  email: "neevsavla05@gmail.com",
  github: "https://github.com/neev21-alt",
  linkedin: "https://www.linkedin.com/in/neev-savla",
  resume: "/Neev-Savla-Resume.pdf",
  studio: "https://kavenwebstudio.cv/",
};

export type Link = { label: string; href: string };
export type Project = {
  id: string; name: string; short: string; summary: string;
  points: string[]; stack: string[]; links: Link[];
};

export const projects: Project[] = [
  {
    id: "election", name: "Election Guide India", short: "Bilingual voting assistant",
    summary: "A Gemini-powered assistant that explains Indian elections in English and Hindi, by text or voice.",
    points: [
      "Voice input and spoken answers in both languages",
      "EVM and VVPAT simulator with audio feedback and a 7-second paper-slip display",
      "Submitted to Google's Build with AI hackathon, April 2026",
    ],
    stack: ["React", "Gemini API", "Web Speech API", "Web Audio API"],
    links: [
      { label: "Open the live app", href: "https://election-guide-india.vercel.app" },
      { label: "Read the code", href: "https://github.com/neev21-alt/Election-Guide-India" },
    ],
  },
  {
    id: "students", name: "Student Management System", short: "Java desktop application",
    summary: "A Java Swing application for managing student records behind an admin login, backed by MySQL.",
    points: [
      "JDBC prepared statements to guard against SQL injection",
      "Database credentials read from environment variables, not the source code",
    ],
    stack: ["Java", "Swing", "JDBC", "MySQL"],
    links: [{ label: "Read the code", href: "https://github.com/neev21-alt/Student-Management-System" }],
  },
  {
    id: "studio", name: "Kaven Web Studio", short: "My web design studio",
    summary: "I design and build mobile-first websites for cafés, gyms and local shops in Mumbai.",
    points: ["Two live concept demos, one for a café and one for a gym"],
    stack: ["Web design", "Responsive UI"],
    links: [
      { label: "Visit the studio", href: "https://kavenwebstudio.cv/" },
      { label: "Café concept demo", href: "https://brew-and-bliss-cafe-tau.vercel.app/" },
      { label: "Gym concept demo", href: "https://ironpeak-gym-demo.vercel.app/" },
    ],
  },
];

const cert = (file: string) => `/certs/${encodeURIComponent(file)}`;

export const competitions = [
  { name: "Ziro Agentic AI Hackathon 2026", detail: "Team NULL VOID built a working AI agent that cleared jury validation.", href: cert("Ziro-Hackathon-2026-ZIRO-AAH26-002498.pdf") },
  { name: "PromptWars Virtual 2026", detail: "Submitted a verified generative AI solution.", href: cert("2026H2S05PWVCHL2-A01073.pdf") },
  { name: "Solution Challenge 2026: Build with AI", detail: "Submitted a working prototype.", href: cert("2026H2S07SCBWAI-PS10202.pdf") },
  { name: "BYPASS CTF 2025", detail: "Round 1 of a 36-hour national capture the flag.", href: cert("3894ee7a-5601-489f-a0b3-8225580c2c43.jpg") },
  { name: "DUCKERZ CTF 2026", detail: "Competed with team HexHunters.", href: cert("certificate.png") },
  { name: "Sentinel CTF 2025", detail: "Run by SAKEC's Cyber Security department.", href: cert("Neev_Savla.pdf") },
];

export const experience = [
  { when: "Jun to Aug 2026", role: "Python Full Stack virtual intern", org: "EduSkills and AICTE", detail: "Completed an 8-week Python full stack programme with a project.", href: cert("Python Full Stack Development With Project Virtual Internship.pdf") },
  { when: "Sep to Oct 2025", role: "JavaScript developer intern", org: "CodeSprint Technologies", detail: "Built responsive interfaces for 4+ client projects and fixed cross-device issues. Developed a shared UI component library that reduced redundant CSS. Worked in Agile sprints with Git branches and pull requests.", href: cert("101 Neev Mukul Savla.pdf") },
];

export const skills: [string, string[]][] = [
  ["Languages", ["Java", "JavaScript", "TypeScript", "Python", "SQL"]],
  ["Web and mobile", ["React", "Vite", "HTML", "CSS", "Tailwind CSS", "Node.js", "Express", "FastAPI", "JWT", "Android"]],
  ["Data and tools", ["MySQL", "JDBC", "Git", "GitHub", "Vercel"]],
  ["APIs", ["Gemini API", "Web Speech API", "Web Audio API"]],
];

export const credentials: { group: string; items: [string, string][] }[] = [
  { group: "Security and networking", items: [
    ["Digital Forensics Analyst, NSQF Level 6 (Marcraft)", cert("Neev Savla (1).pdf")],
    ["Ethical Hacker (Cisco)", cert("Ethical_Hacker_certificate_neev-savla24-sakec-ac-in_db1b625c-9dd5-4fcd-ac95-44d6c68e4683.pdf")],
    ["CCNA: Introduction to Networks (Cisco)", cert("CCNA-_Introduction_to_Networks_certificate_neev-savla24-sakec-ac-in_a8059e3d-10ce-44c6-b391-734cbbfbc238.pdf")],
    ["Cybersecurity Essentials (Cisco)", cert("Junior_Cybersecurity_Analyst_Career_Path_certificate_neev-savla24-sakec-ac-in_f20b97f2-199f-4302-80d9-a657120682e5 (1).pdf")],
    ["CyberPeace First Responders training", cert("Neev_certificate.pdf")],
  ]},
  { group: "Programming and data", items: [
    ["C, 92.5% (IIT Bombay Spoken Tutorial)", cert("NEEV-SAVLA-Participant-Certificate C.pdf")],
    ["HTML, 90% (IIT Bombay)", cert("NEEV-SAVLA-Participant-Certificate  HTML.pdf")],
    ["Data Structures and Algorithms using Java (Infosys)", cert("5a3bc289-0943-4abf-a0db-25d0d99f767b.pdf")],
    ["MySQL: SQL, PL/SQL and DBA (Kamal Classes)", cert("111 Neev Mukul Savla.pdf")],
    ["Data Analytics Essentials (Cisco)", cert("Data_Analytics_Essentials_certificate_neev-savla.pdf")],
    ["Operating Systems Basics (Cisco)", cert("Operating_Systems_Basics_certificate_neev-savla24-sakec-ac-in_024a49d7-1ab1-47fb-8a50-b35c244fb108.pdf")],
  ]},
  { group: "AI", items: [
    ["Apply AI: Analyze Customer Reviews (Cisco)", cert("Apply_AI-_Analyze_Customer_Reviews_certificate_neev-savla24-sakec-ac-in_a37a91d9-024d-4696-838a-4deee68c4363.pdf")],
    ["Building Agents with AutoGen", cert("Neev savla - 2026-02-01 (1).pdf")],
    ["Agentic AI Design Patterns", cert("Neev savla - 2026-02-01 (2).pdf")],
    ["Knowledge Bases and Memory for Agentic AI", cert("Neev savla - 2026-02-01 (3).pdf")],
    ["Agentic AI Systems with Bedrock", cert("Neev savla - 2026-02-01 (4).pdf")],
    ["Coding to Build AI Agents", cert("Neev savla - 2026-02-01.pdf")],
  ]},
];
