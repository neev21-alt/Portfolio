export default function SkillsSection() {
  return (
    <section className="py-24 md:py-32 lg:py-40 bg-[var(--bg-2)]">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] mb-6">
            <span className="w-2 h-2 rounded-full bg-[var(--green)] animate-pulse" />
            Skills
          </div>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight">
            What I <span className="bg-[var(--gradient)] text-transparent -webkit-clip-path">work with</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Frontend */}
          <div className="card tilt p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-[var(--surface)] flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="7" height="7"/>
                  <rect x="14" y="3" width="7" height="7"/>
                  <rect x="3" y="14" width="7" height="7"/>
                  <rect x="14" y="14" width="7" height="7"/>
                </svg>
              </div>
              <span className="text-base font-medium">Frontend</span>
            </div>
            <div className="sk-grid">
              <div className="sk-chip">HTML5</div>
              <div className="sk-chip">CSS3</div>
              <div className="sk-chip">JavaScript</div>
              <div className="sk-chip">TypeScript</div>
              <div className="sk-chip">Responsive Design</div>
              <div className="sk-chip">WordPress</div>
            </div>
          </div>


          {/* Java & Desktop */}
          <div className="card tilt p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-[var(--surface)] flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M2 3a3 3 0 0 1 3-3h18a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zm7.17 3.17a8.5 8.5 0 0 1 0 11.34L12 21l-4.83-4.83 1.42-1.42A8.53 8.53 0 0 1 3.17 7.17z"/>
                  <path d="M9 18v1h14v-1M9 15h6m3-3H6m5 9c3.31 0 6.02 1.35 8.3 3.57a.39.39 0 0 0 .29-.23c.08-.16.08-.33 0-.49a2.77 2.77 0 0 0-2.06-2.22l-.06-.05zm3.13 2.17a.76.76 0 0 1 .03.35c-.15.28-.33.5-.54.52a.42.42 0 0 1-.37-.17H15a.49.49 0 0 1-.26-.1c-.14 0-.28.03-.42.1l-.03.02zm3.58-5.88c.15-.32.3-.67.45-1.04a.41.41 0 0 1 .3-.18c.08-.07.08-.15 0-.22a7.01 7.01 0 0 0-2.06-2.06l-.05-.06zM12 6.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11z"/>
                </svg>
              </div>
              <span className="text-base font-medium">Java & Desktop</span>
            </div>
            <div className="sk-grid">
              <div className="sk-chip">Java</div>
              <div className="sk-chip">Java Swing</div>
              <div className="sk-chip">JDBC</div>
              <div className="sk-chip">OOP</div>
              <div className="sk-chip">Secure Auth</div>
              <div className="sk-chip">Desktop Apps</div>
            </div>
          </div>

          {/* Backend & APIs */}
          <div className="card tilt p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-[var(--surface)] flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="4"/>
                  <path d="M8 12l-1.9-5.3a1.28 1.28 0 0 1 0-2.1L12 5l6 3-1.9 5.3a1.28 1.28 0 0 1 0 2.1L19 12"/>
                </svg>
              </div>
              <span className="text-base font-medium">Backend & APIs</span>
            </div>
            <div className="sk-grid">
              <div className="sk-chip">TypeScript</div>
              <div className="sk-chip">Node.js</div>
              <div className="sk-chip">Express.js</div>
              <div className="sk-chip">REST APIs</div>
              <div className="sk-chip">Middleware</div>
              <div className="sk-chip">JSON</div>
            </div>
          </div>

          {/* Database */}
          <div className="card tilt p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-[var(--surface)] flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M8.59 13.59a2 2 0 0 1 0 2.83l6.36 6.36a2 2 0 0 1 0 2.83L21.72 4l-5.64 5.64a2.68 2.68 0 0 1-3.8 0L3.54 19.76a2 2 0 0 1-2.83-.46L1.82 21l5.65-5.64a2 2 0 0 1-.46-2.83L2 21.72l5.64-5.64a2 2 0 0 1 0-2.83l6.36-6.36a2 2 0 0 1 2.83 0L19.71 8.59a2 2 0 0 1-.46 2.83l-5.65 5.65a2 2 0 0 1-2.83 0L3.54 10.24a2 2 0 0 1-.99-2.83l5.65-5.64a2 2 0 0 1 0-2.83L8.59 1.59a2 2 0 0 1 2.83 0l5.65 5.65a2 2 0 0 1 .46 2.83l-.8 5.63a2.68 2.68 0 0 1-2.75 0l-.8-5.63z"/>
                  <line x1="12" y1="8" x2="12" y2="12"/>
                  <line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
              </div>
              <span className="text-base font-medium">Database</span>
            </div>
            <div className="sk-grid">
              <div className="sk-chip">MySQL</div>
              <div className="sk-chip">SQL</div>
              <div className="sk-chip">CRUD Operations</div>
              <div className="sk-chip">Schema Design</div>
              <div className="sk-chip">Queries</div>
            </div>
          </div>

          {/* Security */}
          <div className="card tilt p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-[var(--surface)] flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M16 12a4 4 0 0 1-8 0"/>
                </svg>
              </div>
              <span className="text-base font-medium">Security</span>
            </div>
            <div className="sk-grid">
              <div className="sk-chip">Cyber Security</div>
              <div className="sk-chip">Network Security</div>
              <div className="sk-chip">Ethical Hacking</div>
              <div className="sk-chip">Secure Login</div>
              <div className="sk-chip">CyberPeace Certified</div>
            </div>
          </div>

          {/* Languages & Tools */}
          <div className="card tilt p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-[var(--surface)] flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V8l-8-4-8 4v4c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <span className="text-base font-medium">Languages & Tools</span>
            </div>
            <div className="sk-grid">
              <div className="sk-chip">JavaScript</div>
              <div className="sk-chip">TypeScript</div>
              <div className="sk-chip">Java</div>
              <div className="sk-chip">Python</div>
              <div className="sk-chip">C</div>
              <div className="sk-chip">SQL</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}