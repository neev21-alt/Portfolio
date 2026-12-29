const groups = [
  { number: "01", title: "Languages", items: "Java · JavaScript · TypeScript · Python · SQL" },
  { number: "02", title: "Web & mobile", items: "React · Vite · HTML · CSS · Tailwind CSS · Node.js · Express · FastAPI · Android" },
  { number: "03", title: "Data & APIs", items: "MySQL · JDBC · Gemini API · Web Speech API · Web Audio API" },
  { number: "04", title: "Tools & practice", items: "Git · GitHub · Vercel · Responsive design · Secure coding" },
];

export default function Skills() {
  return (
    <section id="skills" className="content-section skills-section section-shell">
      <div className="section-heading"><p className="section-index">04 / Toolkit</p><h2>Tools I use to<br /><span>make things work.</span></h2></div>
      <div className="skills-grid">{groups.map(group => <article className="skill-row" key={group.number}><span className="skill-number">{group.number}</span><h3>{group.title}</h3><p>{group.items}</p><span className="skill-arrow">↗</span></article>)}</div>
    </section>
  );
}
