export default function ProjectsSection() {
  return (
    <section className="py-24 md:py-32 lg:py-40">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] mb-6">
            <span className="w-2 h-2 rounded-full bg-[var(--green)] animate-pulse" />
            Projects
          </div>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight">
            Things I've <span className="bg-[var(--gradient)] text-transparent -webkit-clip-path">built</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Project 1: Student Management System */}
          <div className="card tilt p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-[var(--surface)] flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="6" width="20" height="14" rx="2" ry="2"/>
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                </svg>
              </div>
              <span className="text-base font-medium">Secure Student Management System</span>
            </div>
            <h3 className="text-lg font-medium mb-3">Java Desktop Application</h3>
            <p>
              Full-featured Java Swing desktop application with role-based secure login, complete CRUD operations on student records, and live MySQL backend via JDBC. Built with security-first principles.
            </p>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href="https://github.com/neev21-alt/Student-Management-System"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 btn-primary text-sm font-medium flex items-center justify-center gap-2"
              >
                GitHub →
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 9h14l1-1h-4l-7 13L5 21l-7-4 7-13H5z"/>
                </svg>
              </a>
              <a
                href="https://neev21-alt.github.io/Student-Management-System/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost text-sm font-medium"
              >
                Demo →
              </a>
            </div>
          </div>

          {/* Project 2: Bot Detection Evaluator */}
          <div className="card tilt p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-[var(--surface)] flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                  <line x1="8" y1="6" x2="12" y2="6"/>
                  <line x1="16" y1="6" x2="16" y2="6"/>
                </svg>
              </div>
              <span className="text-base font-medium">Bot Detection Evaluator</span>
            </div>
            <h3 className="text-lg font-medium mb-3">Python CLI Tool</h3>
            <p>
              Async Python CLI refactored around an async processing pipeline, external JSON configuration, structured logging, and automated test suite. Packaged as a reusable module.
            </p>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href="https://github.com/neev21-alt"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 btn-primary text-sm font-medium flex items-center justify-center gap-2"
              >
                GitHub →
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 9h14l1-1h-4l-7 13L5 21l-7-4 7-13H5z"/>
                </svg>
              </a>
              <a
                href="https://github.com/neev21-alt/Bot-Detection-Evaluator"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost text-sm font-medium"
              >
                Source →
              </a>
            </div>
          </div>

          {/* Project 3: Deepfake Detection System */}
          <div className="card tilt p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-[var(--surface)] flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M13.884 6.846a2.12 2.12 0 0 1 2.987 0L21.796 9h2.222a2.86 2.86 0 0 1 2.348 2.8L27 16l-3.5 3.5L25.1 21.1a2.86 2.86 0 0 1-2.842 0L16 21l-6.9-6.9a2.86 2.86 0 0 1 0-4.043l6.346-6.346z"/>
                  <path d="M14.15 9.15l3.148 3.147M9.85 15.85l3.148 3.148M5.71 20.71l3.147 3.148"/>
                </svg>
              </div>
              <span className="text-base font-medium">Deepfake Detection System</span>
            </div>
            <h3 className="text-lg font-medium mb-3">ML Classification System</h3>
            <p>
              ML-based classification system to flag manipulated media, backed by preprocessing pipelines and access-controlled evaluation endpoints designed with secure coding habits.
            </p>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href="https://github.com/neev21-alt"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 btn-primary text-sm font-medium flex items-center justify-center gap-2"
              >
                GitHub →
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 9h14l1-1h-4l-7 13L5 21l-7-4 7-13H5z"/>
                </svg>
              </a>
              <a
                href="https://github.com/neev21-alt/Deepfake-Detection-System"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost text-sm font-medium"
              >
                Source →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}