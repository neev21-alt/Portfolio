import { jsPDF } from "jspdf";
import { profile, projects } from "./content";
import type { matchJob } from "./match";

/** One page: what the job asked for, and what backs each item. */
export function downloadReport(r: ReturnType<typeof matchJob>) {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  let y = 22;
  const line = (text: string, size = 10.5, bold = false, gap = 5.2) => {
    doc.setFont("helvetica", bold ? "bold" : "normal").setFontSize(size);
    for (const part of doc.splitTextToSize(text, 174) as string[]) { doc.text(part, 18, y); y += gap; }
  };
  line(profile.name, 22, true, 9);
  line(`Cyber Security Engineering, SAKEC Mumbai. CGPA 8.56. ${profile.email}`);
  line(`${profile.github}   ${profile.linkedin}`);
  y += 6;
  line("Skill match for your job description", 14, true, 7);
  if (r.proven.length) { y += 3; line("Used in my work", 11.5, true, 6); r.proven.forEach((p) => line(`${p.name}: ${p.work}`)); }
  if (r.listed.length) { y += 3; line("On my résumé, not yet shown in a project here", 11.5, true, 6); line(r.listed.join(", ")); }
  if (r.missing.length) { y += 3; line("Not on my résumé", 11.5, true, 6); line(r.missing.join(", ")); }
  const used = projects.filter((p) => r.proven.some((x) => x.work.includes(p.name.replace(" System", ""))));
  if (used.length) {
    y += 5; line("Project links", 11.5, true, 6);
    used.forEach((p) => p.links.slice(0, 2).forEach((l) => line(`${p.name}, ${l.label.toLowerCase()}: ${l.href}`, 9.5)));
  }
  y += 6;
  line("Matched by keyword from a fixed list, so please confirm the details with me.", 8.5);
  doc.save("Neev-Savla-skill-match.pdf");
}
