export default function ContactSection() {
  return (
    <section className="py-24 md:py-32 lg:py-40">
      <div className="container mx-auto max-w-2xl px-4">
        <div className="card tilt p-8 max-w-md mx-auto">
          <h2 className="text-3xl font-bold mb-6 text-center">
            Let's build something <span className="bg-[var(--gradient)] text-transparent -webkit-clip-path">great.</span>
          </h2>
          <p className="text-[var(--muted-2)] text-center mb-8 line-clamp-2">
            Open to internships, freelance projects, and collaborations. Based in Mumbai — remote-ready.
          </p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div>
              <h3 className="text-sm font-medium uppercase tracking-wider text-[var(--muted)] mb-3">Contact</h3>
              <ul className="space-y-3 text-sm text-[var(--muted-2)]">
                <li>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <path d="M9 18H5v-1h4v1zm3-8H5v1h4v-1z"/>
                  </svg>
                  neevsavla05@gmail.com
                </li>
                <li>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="1"/>
                    <path d="M17 11v4a2 2 0 0 1-4 0V6a2 2 0 0 1 4 0z"/>
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                  </svg>
                  9011713499
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-medium uppercase tracking-wider text-[var(--muted)] mb-3">Social</h3>
              <ul className="space-y-3 text-sm text-[var(--muted-2)]">
                <li>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <path d="M22 4L12 14.01l-3-3"/>
                  </svg>
                  github.com/neev21-alt
                </li>
                <li>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 8v-2a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v2"/>
                    <path d="M22 4L12 14.01l-3-3"/>
                    <path d="M16 8h2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h2"/>
                  </svg>
                  github.com/neev21-alt
                </li>
                <li>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 8v-2a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v2"/>
                    <circle cx="3" cy="12" r="5"/>
                    <path d="M3 12l14-8 4 12"/>
                    <path d="M3 12l1 12h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2v-4"/>
                  </svg>
                  linkedin.com/in/neev-savla-bb09b632b
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-[var(--border)]">
            <a
              href="mailto:neevsavla05@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full btn-primary py-3 rounded-md text-sm font-medium flex items-center justify-center gap-2 mx-auto"
            >
              Send Email →
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <path d="M9 18H5v-1h4v1zm3-8H5v1h4v-1z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
