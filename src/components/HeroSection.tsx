export default function HeroSection() {
  return (
    <section className="relative py-24 md:py-32 lg:py-40">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] mb-6">
              <span className="w-2 h-2 rounded-full bg-[var(--green)] animate-pulse" />
              Available for Internships · Mumbai, India
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6 tracking-tight">
              Neev<span className="block">Savla</span>
            </h1>

            <p className="text-lg md:text-xl text-[var(--muted-2)] leading-relaxed mb-8 max-w-xl">
              <strong className="text-[var(--text-2)]">Full-Stack & Java Developer</strong>
              building secure, scalable web applications with clean architecture and defensive coding habits.
              Cyber Security Engineering student at SAKEC, Mumbai.
            </p>

            <div className="flex flex-wrap gap-3 mb-12">
              <button className="btn-primary px-6 py-3 rounded-md text-sm font-medium transition-all hover:translate-y-1 hover:shadow-lg">
                View My Work →
              </button>
              <a
                href="https://github.com/neev21-alt"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost px-6 py-3 rounded-md text-sm font-medium border border-[var(--border)] hover:border-[var(--border-h)] hover:bg-[var(--surface-h)] transition-colors"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/neev-savla-bb09b632b"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost px-6 py-3 rounded-md text-sm font-medium border border-[var(--border)] hover:border-[var(--border-h)] hover:bg-[var(--surface-h)] transition-colors"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="relative">
            {/* Floating orbiting card */}
            <div className="absolute -inset-4 rounded-2xl bg-[var(--surface)] opacity-70 blur-xl opacity-0 hover:opacity-100 transition-opacity hover:z-10" aria-hidden="true" />

            {/* Pulse animation under name */}
            <div className="mt-8 pt-8 border-t border-[var(--border)]">
              <div className="flex items-baseline gap-4">
                <div className="stat-item">
                  <div className="text-3xl font-bold bg-[var(--gradient)] -webkit-background-clip-text text-transparent">
                    9.2
                  </div>
                  <div className="text-sm text-[var(--muted)] uppercase tracking-wider">CGPA</div>
                </div>
                <div className="stat-item">
                  <div className="text-3xl font-bold bg-[var(--gradient)] -webkit-background-clip-text text-transparent">
                    4+
                  </div>
                  <div className="text-sm text-[var(--muted)] uppercase tracking-wider">Projects</div>
                </div>
                <div className="stat-item">
                  <div className="text-3xl font-bold bg-[var(--gradient)] -webkit-background-clip-text text-transparent">
                    92.5%
                  </div>
                  <div className="text-sm text-[var(--muted)] uppercase tracking-wider">IIT Bombay</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}