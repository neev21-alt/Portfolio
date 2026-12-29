const roles = [
  { date: "SEP — OCT 2025", role: "JavaScript Developer Intern", company: "CodeSprint Technologies", copy: "Built responsive interfaces across four client projects, resolved cross-device layout issues, and contributed to a shared UI component library. Worked in Agile sprints with Git branches and pull requests.", tags: ["JavaScript", "HTML / CSS", "Git", "Agile"] },
  { date: "JUN — AUG 2026", role: "Python Full Stack Virtual Intern", company: "EduSkills · AICTE", copy: "Completed an eight-week Python full-stack development program with a project, building on backend and application development fundamentals.", tags: ["Python", "Full stack", "Project work"] },
  { date: "ONGOING", role: "Owner & Web Developer", company: "Kaven Web Studio", copy: "Developing mobile-first concept websites for cafés, gyms, and local shops. Building a clear, lightweight process from homepage concept through implementation and ongoing care.", tags: ["Web development", "Responsive design", "Independent"] },
];

export default function Experience() {
  return (
    <section id="experience" className="content-section experience-section section-shell">
      <div className="section-topline"><div className="section-heading"><p className="section-index">03 / Experience</p><h2>Learning by<br /><span>doing the work.</span></h2></div><p className="section-aside">A mix of team experience, structured learning, and building independently.</p></div>
      <div className="timeline">{roles.map((item, index) => <article className="timeline-item" key={item.role}><div className="timeline-date">{item.date}</div><div className="timeline-marker"><span>{String(index + 1).padStart(2, "0")}</span></div><div className="timeline-content"><h3>{item.role}</h3><p className="timeline-company">{item.company}</p><p className="timeline-copy">{item.copy}</p><div className="tag-row">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></article>)}</div>
    </section>
  );
}
