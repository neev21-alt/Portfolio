export default function EducationSection() {
  return (
    <section className="py-24 md:py-32 lg:py-40 bg-[var(--bg-2)]">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] mb-6">
            <span className="w-2 h-2 rounded-full bg-[var(--green)] animate-pulse" />
            Education & Certifications
          </div>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight">
            How I've <span className="bg-[var(--gradient)] text-transparent -webkit-clip-path">grown</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Education */}
          <div className="card tilt p-6">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[var(--surface)] flex items-center justify-center flex-shrink-0">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M13 2L3 14h9l-1 8 10-6 6 4L16 21l6-4 3 8h9l-1-8z"/>
                  <circle cx="3" cy="3" r="1"/>
                  <circle cx="21" cy="3" r="1"/>
                  <circle cx="3" cy="21" r="1"/>
                  <circle cx="21" cy="21" r="1"/>
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">B.Tech — Cyber Security Engineering</h3>
                <p className="text-sm text-[var(--muted)] mb-2">Shah & Anchor Kutchhi Engineering College</p>
                <p className="text-sm text-[var(--muted)]">Mumbai, India · 2024 – 2028</p>
                <p className="text-sm font-medium"><span className="pill pill-accent">CGPA 9.2</span></p>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="card tilt p-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="pill pill-accent text-xs font-medium uppercase tracking-wider mb-3">CyberPeace 2025</div>
                <h4 className="text-sm font-medium">CyberPeace First Responders Training</h4>
                <p className="text-xs text-[var(--muted-2)]">CyberPeace Foundation · 2025</p>
              </div>
              <div>
                <div className="pill pill-accent text-xs font-medium uppercase tracking-wider mb-3">CERTIFIED</div>
                <h4 className="text-sm font-medium">CCNA: Introduction to Networks</h4>
                <p className="text-xs text-[var(--muted-2)]">Cisco Networking Academy · Oct 2025</p>
              </div>
              <div>
                <div className="pill pill-accent text-xs font-medium uppercase tracking-wider mb-3">CERTIFIED</div>
                <h4 className="text-sm font-medium">Operating Systems Basics</h4>
                <p className="text-xs text-[var(--muted-2)]">Cisco Networking Academy · Oct 2025</p>
              </div>
              <div>
                <div className="pill pill-accent text-xs font-medium uppercase tracking-wider mb-3">92.5% SCORE</div>
                <h4 className="text-sm font-medium">C Programming</h4>
                <p className="text-xs text-[var(--muted-2)]">IIT Bombay — National Online Certification</p>
              </div>
              <div>
                <div className="pill pill-accent text-xs font-medium uppercase tracking-wider mb-3">90% SCORE</div>
                <h4 className="text-sm font-medium">Python 3.4.3 Training</h4>
                <p className="text-xs text-[var(--muted-2)]">IIT Bombay — Spoken Tutorial · March 2026</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}