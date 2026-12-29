export default function ExperienceSection() {
  return (
    <section className="py-24 md:py-32 lg:py-40">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] mb-6">
            <span className="w-2 h-2 rounded-full bg-[var(--green)] animate-pulse" />
            Experience
          </div>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight">
            Where I've <span className="bg-[var(--gradient)] text-transparent -webkit-clip-path">worked</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* CodeSprint Internship */}
          <div className="card tilt p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[var(--accent)] to-[var(--accent-2)] flex items-center justify-center flex-shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="4 7 4 4 20 4 20 7"/>
                  <line x1="9" y1="20" x2="15" y2="20"/>
                  <line x1="12" y1="4" x2="12" y2="20"/>
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-medium mb-1">Frontend Developer Intern</h3>
                <p className="text-sm text-[var(--muted)] mb-1">CodeSprint Tech</p>
                <p className="text-sm text-[var(--muted-2)]">Mumbai · Sept – Oct 2025</p>
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--muted-2)]">
                  <li>Built and shipped responsive web interfaces for real clients using HTML, CSS, and JavaScript</li>
                  <li>Implemented interactive UI components improving usability across 4+ delivered projects</li>
                  <li>Managed codebase with Git and GitHub, following version control best practices</li>
                  <li>Collaborated on frontend architecture and shipped under real project deadlines</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Deepfake Detection System */}
          <div className="card tilt p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[var(--gradient)] to-[var(--gradient-r)] flex items-center justify-center flex-shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M13.884 6.846a2.12 2.12 0 0 1 2.987 0L21.796 9h2.222a2.86 2.86 0 0 1 2.348 2.8L27 16l-3.5 3.5L25.1 21.1a2.86 2.86 0 0 1-2.842 0L16 21l-6.9-6.9a2.86 2.86 0 0 1 0-4.043l6.346-6.346z"/>
                  <path d="M14.15 9.15l3.148 3.147M9.85 15.85l3.148 3.148M5.71 20.71l3.147 3.148"/>
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-medium mb-1">Independent Software & Security Builder</h3>
                <p className="text-sm text-[var(--muted)] mb-1">Deepfake Detection System</p>
                <p className="text-sm text-[var(--muted-2)]">Mumbai · 2025 – Present</p>
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--muted-2)]">
                  <li>Developing an ML-based media verification system to detect manipulated visual content</li>
                  <li>Built repeatable data preprocessing pipelines handling feature extraction and model evaluation flows</li>
                  <li>Applied secure coding and authentication controls to safeguard evaluation endpoints and dataset access</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}