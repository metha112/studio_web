import { useEffect, useState } from "react";
import { CHAPTERS, SAMPLE_PHOTOS } from "../data";

export default function Home({ photos, s, onPick }) {
  const choose = p => { onPick(p); location.hash = "contact"; };
  const NOTES = s.notes;
  const [note, setNote] = useState(0);
  useEffect(() => {
    const id = setTimeout(() => setNote((note + 1) % (NOTES.length || 1)), 4500);
    return () => clearTimeout(id);
  }, [note]);
  const pic = i => photos[i % photos.length]?.url;
  // each chapter shows the newest photo of its own category
  const cover = title => {
    const cat = title.includes("Wedding") ? "Weddings" : title.includes("Engagement") ? "Engagement" : "Pre-shoots";
    return (photos.find(p => p.category === cat) || SAMPLE_PHOTOS.find(p => p.category === cat)).url;
  };
  const reel = start => [...Array(8)].map((_, i) => <img key={i} src={pic(start + (i % 4))} alt="" />);

  return (
    <>
      <div className="hero">
    <div><span className="kicker">Wedding photography</span><h1>{s.home.title}</h1><p>{s.home.text}</p><a className="btn" href="#gallery">EXPLORE ARCHIVE</a> <a className="btn alt" href="#contact">REQUEST DATES</a></div>
    
        <div className="reel" aria-hidden="true"><div className="col">{reel(0)}</div><div className="col">{reel(4)}</div></div>
      </div>
      <div className="phil"><span>Our philosophy</span><blockquote>“Nothing here is staged. We stay close, stay quiet and wait for the real moment, then make sure you can always come back to it.”</blockquote><span>Curious about the people behind the lens?</span><a href="#about">Read our full story →</a></div>
      <div className="focus">
        <span className="kicker">Core focus fields</span>
        <h2>Keeping your own<br />chapters, your way.</h2>
        {CHAPTERS.map(([title, tag, text], i) => (
          <article className="seen" key={title}>
            <img src={cover(title)} alt={title} />
            <div><i>0{i + 1}</i><h3>{title}</h3><span>{tag}</span><p>{text}</p><a href="#gallery">View collection</a></div>
          </article>
        ))}
      </div>
      <div className="works">
        <header><h2>The Selected Works</h2><span className="kicker">Curated chronicles 2025 - 2026</span></header>
        <div>{[0,1,2,3,4,5].map(i => <figure key={i}><img src={pic(i + 6)} alt={`Selected work ${i + 1}`} /><figcaption>0{i + 1}</figcaption></figure>)}</div>
      </div>
      <div className="packs"><span className="kicker">Investment</span><h2>Our packages</h2><div>
        {s.packages.map((p, i) => (
          <article key={i} className={p.highlight === "yes" ? "top" : ""} onClick={() => choose(p)}><h3>{p.name}</h3><b>{p.price}</b>
            <ul>{p.items.split("\n").filter(Boolean).map((x, n) => <li key={n}>{x}</li>)}</ul>
            <a className={p.highlight === "yes" ? "btn" : "btn alt"} href="#contact" onClick={() => onPick(p)}>REQUEST DATES</a></article>
        ))}
      </div></div>
      {NOTES.length > 0 && <div className="notes">
        <span className="kicker">Love notes</span>
        <blockquote>“{NOTES[note % NOTES.length].text}”</blockquote><cite>{NOTES[note % NOTES.length].name}</cite>
        <div className="dots">{NOTES.map((_, i) => <button key={i} aria-label={`Note ${i + 1}`} aria-current={i === note} onClick={() => setNote(i)} />)}</div>
      </div>}
      <div className="cta"><h2>Your day deserves to be remembered.</h2><p>We accept only a few weddings each season. If your date is coming closer, let’s talk.</p><a className="btn" href="#contact">BEGIN YOUR STORY</a></div>
    </>
  );
}
