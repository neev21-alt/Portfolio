export default function SkillsMarquee() {
  const skills = [
    "Java", "Spring Boot", "React", "TypeScript", "Python", "FastAPI",
    "MySQL", "PostgreSQL", "Docker", "Jenkins", "Cyber Security", "REST APIs"
  ];

  return (
    <div className="py-10 border-y border-white/5 bg-white/[0.01] overflow-hidden">
      <div className="marquee-container">
        <div className="marquee-content flex gap-12 items-center">
          {[...skills, ...skills, ...skills].map((skill, idx) => (
            <div key={idx} className="flex items-center gap-12 text-slate-400 font-semibold text-sm uppercase tracking-widest">
              <span>{skill}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500/50" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
