import { edges, nodes } from "./graph";

type Term = { name: string; re: RegExp; node?: string; listed?: boolean };
const t = (name: string, re: RegExp, extra: Partial<Term> = {}): Term => ({ name, re, ...extra });
const wired = (name: string, re: RegExp, node: string) => t(name, re, { node });
const listed = (name: string, re: RegExp) => t(name, re, { listed: true });

const terms: Term[] = [
  wired("Java", /\bjava\b/i, "java"), wired("JavaScript", /\b(javascript|js)\b(?!\.)/i, "javascript"),
  wired("React", /\breact(\.?js)?\b(?! native)/i, "react"), wired("Python", /\bpython\b/i, "python"),
  wired("MySQL", /\bmysql\b/i, "mysql"), wired("JDBC", /\bjdbc\b/i, "jdbc"), wired("Git", /\bgit\b/i, "git"),
  wired("Gemini API", /\bgemini\b/i, "gemini"), wired("Responsive design", /\bresponsive\b/i, "responsive"),
  listed("TypeScript", /\btypescript\b/i), listed("SQL", /\bsql\b/i), listed("HTML", /\bhtml5?\b/i), listed("CSS", /\bcss3?\b/i),
  listed("Tailwind CSS", /\btailwind\b/i), listed("Node.js", /\bnode(\.?js)?\b/i), listed("Express", /\bexpress(\.?js)?\b/i),
  listed("FastAPI", /\bfastapi\b/i), listed("JWT", /\bjwt\b/i), listed("Android", /\bandroid\b/i), listed("Vite", /\bvite\b/i),
  listed("GitHub", /\bgithub\b/i), listed("Vercel", /\bvercel\b/i),
  ...([
    ["Spring Boot", /\bspring( ?boot)?\b/i], ["Angular", /\bangular\b/i], ["Vue", /\bvue(\.?js)?\b/i], ["Next.js", /\bnext\.?js\b/i],
    ["React Native", /\breact native\b/i], ["MongoDB", /\bmongo(db)?\b/i], ["PostgreSQL", /\bpostgres(ql)?\b/i],
    ["Docker", /\bdocker\b/i], ["Kubernetes", /\bkubernetes\b/i], ["AWS", /\baws\b/i], ["Azure", /\bazure\b/i],
    ["C++", /c\+\+/i], ["C#", /c#/i], ["Django", /\bdjango\b/i], ["Flutter", /\bflutter\b/i], ["Kotlin", /\bkotlin\b/i],
    ["PHP", /\bphp\b/i], ["Linux", /\blinux\b/i],
  ] as [string, RegExp][]).map(([n, re]) => t(n, re)),
];

const label = (id: string) => nodes.find((n) => n.id === id)!.label;

export function matchJob(text: string) {
  const asked = terms.filter((x) => x.re.test(text));
  const proven = asked.filter((x) => x.node).map((x) => {
    const work = edges.filter((e) => e.includes(x.node!)).flat().filter((id) => id !== x.node);
    return { name: x.name, ids: [x.node!, ...work], work: work.map(label).join(", ") };
  });
  return {
    total: asked.length,
    proven,
    listed: asked.filter((x) => x.listed).map((x) => x.name),
    missing: asked.filter((x) => !x.node && !x.listed).map((x) => x.name),
  };
}
