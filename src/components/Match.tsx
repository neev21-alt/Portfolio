"use client";

import { FormEvent, useState } from "react";
import { matchJob } from "@/lib/match";
import { downloadReport } from "@/lib/report";

export default function Match({ onLight, onClose }: { onLight: (ids: string[]) => void; onClose: () => void }) {
  const [text, setText] = useState("");
  const [result, setResult] = useState<ReturnType<typeof matchJob> | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const r = matchJob(text);
    setResult(r);
    onLight(r.proven.flatMap((p) => p.ids));
  };

  return (
    <aside className="panel" aria-label="Match a job">
      <button type="button" className="close" onClick={onClose}>Close</button>
      <h2>Match a job</h2>
      <p>Paste a job description. It is checked in your browser and sent nowhere.</p>
      <form onSubmit={submit}>
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={5} aria-label="Job description" placeholder="Looking for an intern who knows Java, React, MySQL and Git" required />
        <button type="submit" className="pill solid">Show my proof</button>
      </form>
      {result && (
        <div role="status" ref={(el) => el?.scrollIntoView({ block: "nearest" })}>
          {!result.total && <p>I didn&apos;t recognise any technologies in that text. Try pasting the requirements section.</p>}
          {result.total > 0 && <p><button type="button" className="pill" onClick={() => downloadReport(result)}>Download report (PDF)</button></p>}
          {result.proven.length > 0 && <><h3>Used in my work</h3><ul className="list">{result.proven.map((p) => <li key={p.name}>{p.name}<span>{p.work}</span></li>)}</ul></>}
          {result.listed.length > 0 && <><h3>On my résumé, not yet shown here</h3><p>{result.listed.join(", ")}</p></>}
          {result.missing.length > 0 && <><h3>Not on my résumé</h3><p>{result.missing.join(", ")}</p></>}
        </div>
      )}
    </aside>
  );
}
