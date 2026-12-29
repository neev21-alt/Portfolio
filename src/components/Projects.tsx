const projects = [
  {
    number: "01", title: "Election Guide India", type: "AI · Accessibility · Civic tech",
    description: "A bilingual election assistant built to make election information easier to explore, with voice input and speech output in English and Hindi.",
    details: "Includes an EVM and VVPAT simulator with audio feedback and a timed paper-slip display.",
    tags: ["React", "Gemini API", "Web Speech API"],
    href: "https://github.com/neev21-alt/Election-Guide-India", action: "View source"
  },
  {
    number: "02", title: "Student Management System", type: "Desktop app · Data management",
    description: "A Java desktop application for managing student records, with an admin login and a MySQL database connection through JDBC.",
    details: "Prepared statements help protect database operations from SQL injection; credentials are kept outside the source code.",
    tags: ["Java", "Swing", "JDBC", "MySQL"],
    href: "https://github.com/neev21-alt/Student-Management-System", action: "View source"
  },
  {
    number: "03", title: "Kaven Web Studio", type: "Independent work · Web design",
    description: "A small web studio creating mobile-first sites for cafés, gyms, and local shops, with a focus on clear paths from first visit to enquiry.",
    details: "Built concept demos for a café and a gym while developing a practical, repeatable delivery process.",
    tags: ["Mobile-first", "Responsive UI", "Web design"],
    href: "https://kavenwebstudio.cv/", action: "Visit studio"
  },
];

export default function Projects() {
  return (
    <section id="projects" className="content-section projects-section section-shell">
      <div className="section-topline"><div className="section-heading"><p className="section-index">02 / Selected work</p><h2>Projects with a<br /><span>point of view.</span></h2></div><p className="section-aside">A selection of things I&apos;ve built, explored, and shipped. Each one taught me something useful about the craft.</p></div>
      <div className="project-list">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-index-block"><div className={`project-visual visual-${project.number}`} aria-hidden="true"><span>{project.number}</span><i /><b /></div><div className="project-number">CASE / {project.number}</div></div>
            <div className="project-body"><p className="project-type">{project.type}</p><h3>{project.title}</h3><p className="project-description">{project.description}</p><p className="project-detail">{project.details}</p><div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
            <a className="project-link" href={project.href} target="_blank" rel="noreferrer" aria-label={`${project.action}: ${project.title}`}><span>{project.action}</span><b>↗</b></a>
          </article>
        ))}
      </div>
    </section>
  );
}
