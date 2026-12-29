const achievements = [
  { title: "Ziro Agentic AI Hackathon 2026", issuer: "Team NULL VOID · Jury validation", label: "Hackathon", href: "/certs/Ziro-Hackathon-2026-ZIRO-AAH26-002498.pdf" },
  { title: "Digital Forensics Analyst", issuer: "Marcraft · NSQF Level 6 · 2026", label: "Certification" },
  { title: "Ethical Hacker", issuer: "Cisco Networking Academy · 2026", label: "Cisco", href: "/certs/Ethical_Hacker_certificate_neev-savla24-sakec-ac-in_db1b625c-9dd5-4fcd-ac95-44d6c68e4683.pdf" },
  { title: "CCNA: Introduction to Networks", issuer: "Cisco Networking Academy · 2025", label: "Cisco", href: "/certs/CCNA-_Introduction_to_Networks_certificate_neev-savla24-sakec-ac-in_a8059e3d-10ce-44c6-b391-734cbbfbc238.pdf" },
  { title: "Cybersecurity Essentials", issuer: "Cisco Networking Academy · 2026", label: "Cisco", href: "/certs/Junior_Cybersecurity_Analyst_Career_Path_certificate_neev-savla24-sakec-ac-in_f20b97f2-199f-4302-80d9-a657120682e5%20(1).pdf" },
  { title: "C Programming · 92.5%", issuer: "IIT Bombay Spoken Tutorial · 2025", label: "IIT Bombay", href: "/certs/NEEV-SAVLA-Participant-Certificate%20C.pdf" },
  { title: "HTML · 90%", issuer: "IIT Bombay · 2026", label: "IIT Bombay", href: "/certs/NEEV-SAVLA-Participant-Certificate%20%20HTML.pdf" },
  { title: "Data Structures & Algorithms using Java", issuer: "Infosys Springboard · 2026", label: "Course", href: "/certs/5a3bc289-0943-4abf-a0db-25d0d99f767b.pdf" },
  { title: "Operating Systems Basics", issuer: "Cisco Networking Academy · 2025", label: "Cisco", href: "/certs/Operating_Systems_Basics_certificate_neev-savla24-sakec-ac-in_024a49d7-1ab1-47fb-8a50-b35c244fb108.pdf" },
  { title: "Data Analytics Essentials", issuer: "Cisco Networking Academy · 2026", label: "Cisco", href: "/certs/Data_Analytics_Essentials_certificate_neev-savla.pdf" },
  { title: "Apply AI: Analyze Customer Reviews", issuer: "Cisco Networking Academy · 2026", label: "AI", href: "/certs/Apply_AI-_Analyze_Customer_Reviews_certificate_neev-savla24-sakec-ac-in_a37a91d9-024d-4696-838a-4deee68c4363.pdf" },
  { title: "Python Full Stack Development", issuer: "EduSkills · AICTE virtual internship · 2026", label: "Internship", href: "/certs/Python%20Full%20Stack%20Development%20With%20Project%20Virtual%20Internship.pdf" },
  { title: "JavaScript Developer Internship", issuer: "CodeSprint Technologies · 2025", label: "Internship", href: "/certs/101%20Neev%20Mukul%20Savla.pdf" },
  { title: "MySQL: SQL, PL/SQL & DBA Programming", issuer: "Kamal Classes · 2026", label: "Database", href: "/certs/111%20Neev%20Mukul%20Savla.pdf" },
  { title: "Sentinel Bootcamp 2025", issuer: "SAKEC Cyber Security Department", label: "Bootcamp", href: "/certs/Neev_Savla%20(1).pdf" },
  { title: "Sentinel CTF 2025", issuer: "SAKEC Cyber Security Department", label: "CTF", href: "/certs/Neev_Savla.pdf" },
  { title: "Building Agents with AutoGen", issuer: "Agentic AI course · 2026", label: "AI", href: "/certs/Neev%20savla%20-%202026-02-01%20(1).pdf" },
  { title: "Agentic AI Design Patterns", issuer: "Agentic AI course · 2026", label: "AI", href: "/certs/Neev%20savla%20-%202026-02-01%20(2).pdf" },
  { title: "Knowledge Bases & Memory for Agentic AI", issuer: "Agentic AI course · 2026", label: "AI", href: "/certs/Neev%20savla%20-%202026-02-01%20(3).pdf" },
  { title: "Building Agentic AI Systems with Bedrock", issuer: "Agentic AI course · 2026", label: "AI", href: "/certs/Neev%20savla%20-%202026-02-01%20(4).pdf" },
  { title: "A B C of Coding to Build AI Agents", issuer: "Agentic AI course · 2026", label: "AI", href: "/certs/Neev%20savla%20-%202026-02-01.pdf" },
];

export default function Certifications() {
  return (
    <section id="certifications" className="content-section certifications-section section-shell">
      <div className="section-topline"><div className="section-heading"><p className="section-index">06 / Credentials</p><h2>Proof of the<br /><span>practice.</span></h2></div><p className="section-aside">Selected certifications and milestones from a growing collection of technical work.</p></div>
      <div className="achievement-grid">{achievements.map((item, index) => { const content = <><div className="achievement-top"><span>{item.label}</span><b>{String(index + 1).padStart(2, "0")}</b></div><h3>{item.title}</h3><p>{item.issuer}</p>{item.href && <span className="achievement-open">View credential <b>↗</b></span>}</>; return item.href ? <a className="achievement-card" key={item.title} href={item.href} target="_blank" rel="noreferrer">{content}</a> : <article className="achievement-card" key={item.title}>{content}</article>; })}</div>
    </section>
  );
}
