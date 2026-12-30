// Dates come from certificates and the résumé. Undated work is left out rather than guessed.
export type Event = { month: string; title: string; node: string };

export const events: Event[] = [
  { month: "2025-03", title: "C training, 92.5% (IIT Bombay)", node: "creds" },
  { month: "2025-09", title: "JavaScript internship at CodeSprint begins", node: "codesprint" },
  { month: "2025-10", title: "CCNA: Introduction to Networks", node: "creds" },
  { month: "2025-12", title: "BYPASS CTF", node: "compete" },
  { month: "2026-02", title: "DSA using Java (Infosys)", node: "creds" },
  { month: "2026-03", title: "Ethical Hacker (Cisco)", node: "creds" },
  { month: "2026-04", title: "Election Guide India, Build with AI hackathon", node: "election" },
  { month: "2026-04", title: "MySQL course completed", node: "creds" },
  { month: "2026-06", title: "Python Full Stack virtual internship begins", node: "eduskills" },
  { month: "2026-07", title: "Cybersecurity Essentials (Cisco)", node: "creds" },
  { month: "2026-08", title: "PromptWars Virtual", node: "compete" },
  { month: "2026-10", title: "HTML training, 90% (IIT Bombay)", node: "creds" },
  { month: "2026-10", title: "Ziro Agentic AI Hackathon", node: "compete" },
];

export const months = [...new Set(events.map((e) => e.month))];
