import { lazy, Suspense, useState } from "react";
import "./Archive.css";

const editions = [
  { year: 2026, date: "25–27 września", Page: lazy(() => import("../archive/2026/Archive2026.jsx")) },
];

function Edition({ year, date, Page }) {
  const [open, setOpen] = useState(false);
  return (
    <details className="ka-edition" onToggle={e => setOpen(e.currentTarget.open)}>
      <summary><strong>KRASNAL {year}</strong><span>{date} {year}</span></summary>
      {open && (
        <Suspense fallback={<p role="status">Wczytywanie edycji {year}…</p>}>
          <Page />
        </Suspense>
      )}
    </details>
  );
}

export default function Archive() {
  return (
    <section className="ka" id="archiwum" aria-labelledby="ka-heading">
      <h2 id="ka-heading">Poprzednie edycje</h2>
      {editions.map(edition => <Edition key={edition.year} {...edition} />)}
    </section>
  );
}
