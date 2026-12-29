import World from "@/components/World";
import { competitions, credentials, experience, profile, projects, skills } from "@/lib/content";

const ext = { target: "_blank", rel: "noreferrer" };

export default function Home() {
  return (
    <>
      <World />
      <header className="top">
        <a href="#intro">NS</a>
        <nav aria-label="Main">
          <a href="#election">Work</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
          <a className="pill" href={profile.resume} {...ext}>Résumé</a>
        </nav>
      </header>
      <main>
        <section id="intro" data-node="neev" className="stop current">
          <div className="copy">
            <h1>Neev<br />Savla</h1>
            <p className="big">Software, wired to proof.</p>
            <p>Cyber Security Engineering student in Mumbai, building Java, web and AI-powered applications. Scroll to fly through my work, or drag the network to look around.</p>
            <p className="meta">Looking for a software development internship. CGPA 8.56. Graduating 2028.</p>
            <p className="links">
              <a className="pill solid" href={profile.resume} download>Download résumé</a>
              <a className="pill" href={`mailto:${profile.email}`}>Email me</a>
            </p>
          </div>
        </section>

        {projects.map((p) => (
          <section key={p.id} id={p.id} data-node={p.id} className="stop">
            <div className="copy">
              <h2>{p.name}</h2>
              <p className="big">{p.summary}</p>
              <ul className="points">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="meta">{p.stack.join(", ")}</p>
              <p className="links">{p.links.map((l, i) => <a key={l.href} className={i ? "pill" : "pill solid"} href={l.href} {...ext}>{l.label}</a>)}</p>
            </div>
          </section>
        ))}

        <section id="experience" data-node="codesprint" className="stop">
          <div className="copy">
            <h2>Experience</h2>
            {experience.map((e) => (
              <article key={e.role}>
                <h3>{e.role}</h3>
                <p className="meta">{e.org}, {e.when}</p>
                <p>{e.detail} <a href={e.href} {...ext}>Certificate</a></p>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" data-node="neev" className="stop">
          <div className="copy">
            <h2>Skills</h2>
            {skills.map(([group, list]) => (
              <article key={group}><h3>{group}</h3><p>{list.join(", ")}</p></article>
            ))}
            <p className="meta">Type a command such as <code>skill java</code> to see where a skill was used.</p>
          </div>
        </section>

        <section id="compete" data-node="compete" className="stop">
          <div className="copy">
            <h2>Hackathons and CTFs</h2>
            <ul className="list">{competitions.map((c) => <li key={c.name}><a href={c.href} {...ext}>{c.name}</a><span>{c.detail}</span></li>)}</ul>
          </div>
        </section>

        <section id="creds" data-node="creds" className="stop">
          <div className="copy wide">
            <h2>Credentials</h2>
            <div className="cols">
              {credentials.map((c) => (
                <div key={c.group}>
                  <h3>{c.group}</h3>
                  <ul className="list">{c.items.map(([name, href]) => <li key={href}><a href={href} {...ext}>{name}</a></li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" data-node="neev" className="stop">
          <div className="copy">
            <h2 className="huge">Let&apos;s build something.</h2>
            <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
            <p className="links">
              <a className="pill" href={profile.github} {...ext}>GitHub</a>
              <a className="pill" href={profile.linkedin} {...ext}>LinkedIn</a>
              <a className="pill" href={profile.studio} {...ext}>Kaven Web Studio</a>
            </p>
            <p className="meta">I speak English, Hindi, Marathi and Gujarati.</p>
          </div>
        </section>
      </main>
    </>
  );
}
