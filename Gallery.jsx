import { useState } from "react";
const CATS = ["All", "Weddings", "Engagement", "Pre-shoots"];

export default function Gallery({ photos }) {
  const [cat, setCat] = useState("All");
  return (
    <>
      <h2>Gallery</h2>
      <div className="tabs">{CATS.map(c => <button key={c} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}</div>
      <div className="grid">
        {photos.filter(p => cat === "All" || p.category === cat).map((p, i) => (
          <figure key={p._id || i}><img src={p.url} alt={p.category} /><figcaption>{p.category}</figcaption></figure>
        ))}
      </div>
    </>
  );
}
