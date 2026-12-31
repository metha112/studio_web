import { useEffect, useState } from "react";
import Editor from "../Editor";
const CATS = ["Weddings", "Engagement", "Pre-shoots"];
const TABS = [["inquiries", "Inquiries"], ["images", "Image update"], ["about", "About update"], ["details", "Website details"]];

// WhatsApp-style day label
const dayLabel = d => {
  const date = new Date(d), yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  if (date.toDateString() === new Date().toDateString()) return "Today";
  if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
};

// shrink large camera photos in the browser before uploading
async function toJpeg(file) {
  const img = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / Math.max(img.width, img.height));
  const canvas = Object.assign(document.createElement("canvas"), { width: img.width * scale, height: img.height * scale });
  canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.82);
}

export default function Admin({ s, onSaved }) {
  const [key, setKey] = useState("");
  const [logged, setLogged] = useState(false);
  const [photos, setPhotos] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [cat, setCat] = useState(CATS[0]);
  const [msg, setMsg] = useState("");
  const [tab, setTab] = useState("inquiries");

  async function api(url, options = {}) {
    const res = await fetch(url, { ...options, headers: { "Content-Type": "application/json", "x-admin-key": key } });
    if (!res.ok) throw new Error(res.status === 401 ? "Wrong admin key" : res.status === 429 ? "Too many wrong attempts. Try again in 15 minutes." : "Request failed");
    return res.status === 204 ? null : res.json();
  }
  async function load() {
    setInquiries(await api("/api/inquiries"));
    setPhotos(await api("/api/photos"));
  }
  // check for new inquiries every 20 seconds
  useEffect(() => {
    if (!logged) return;
    const t = setInterval(() => api("/api/inquiries").then(setInquiries).catch(() => {}), 20000);
    return () => clearInterval(t);
  }, [logged]);
  const run = fn => fn().catch(err => setMsg(err.message));
  const save = data => run(async () => { await api("/api/settings", { method: "PUT", body: JSON.stringify(data) }); onSaved(data); alert("Saved"); });
  const login = e => { e.preventDefault(); run(async () => { await load(); setLogged(true); setMsg(""); }); };

  const upload = e => {
    const input = e.target, files = [...input.files];
    run(async () => {
      for (const [i, file] of files.entries()) {
        setMsg(`Uploading ${i + 1} of ${files.length}...`);
        await api("/api/photos", { method: "POST", body: JSON.stringify({ category: cat, image: await toJpeg(file) }) });
      }
      input.value = "";
      await load();
      setMsg(`Added ${files.length} photo(s) to ${cat}`);
    });
  };
  const remove = (kind, id) => confirm("Delete this for good?") && run(async () => { await api(`/api/${kind}/${id}`, { method: "DELETE" }); await load(); });

  if (!logged) return (
    <form className="admin login" onSubmit={login}>
      <h2>Admin</h2>
      <input type="password" value={key} onChange={e => setKey(e.target.value)} placeholder="Admin key" aria-label="Admin key" required />
      <button className="btn">Log in</button>
      <p aria-live="polite">{msg}</p>
    </form>
  );
  const days = {}; // server sends newest first
  for (const q of inquiries) (days[dayLabel(q.createdAt)] ||= []).push(q);
  const editor = only => <Editor key={tab} only={only} s={s} save={save} toJpeg={toJpeg} />;

  return (
    <div className="admin dash">
      <aside className="side">
        <h2>Admin</h2>
        {TABS.map(([id, title]) => (
          <button key={id} type="button" aria-current={tab === id ? "page" : undefined} onClick={() => { setTab(id); setMsg(""); document.querySelector(".view")?.scrollTo(0, 0); }}>
            {title}{id === "inquiries" && <span>{inquiries.length}</span>}
          </button>
        ))}
      </aside>
      <div className="panel">
        <h3>{TABS.find(t => t[0] === tab)[1]}</h3>
        <p aria-live="polite">{msg}</p>
        {tab === "images" && <>
          <div className="row">
            <select value={cat} onChange={e => setCat(e.target.value)} aria-label="Category">{CATS.map(c => <option key={c}>{c}</option>)}</select>
            <input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={upload} />
          </div>
          <div className="grid">{photos.map(p => (
            <figure key={p._id}><img src={p.url} alt={p.category} /><figcaption>{p.category} <button onClick={() => remove("photos", p._id)}>Delete</button></figcaption></figure>
          ))}</div>
        </>}
        {tab === "about" && editor(["about", "stats"])}
        {tab === "details" && editor(["home", "packages", "notes", "contact"])}
        {tab === "inquiries" && (inquiries.length === 0 ? <p>No inquiries yet.</p> : Object.entries(days).map(([day, list]) => (
          <section key={day}>
            <div className="day">{day}</div>
            {list.map(q => (
              <article key={q._id}>
                <header><b>{q.Name}</b><time>{new Date(q.createdAt).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}</time></header>
                <p>{q.Phone && <a href={`tel:${q.Phone}`}>{q.Phone}</a>}{q.Phone && q.Email && " · "}{q.Email && <a href={`mailto:${q.Email}`}>{q.Email}</a>}</p>
                <p>{q.type} · {q.Date} · {q.Venue} · Guests: {q.Guests || "-"}</p>
                {q.Package && <p>Package: {q.Package}</p>}
                {q.Vision && <p>{q.Vision}</p>}
                <button onClick={() => remove("inquiries", q._id)}>Delete</button>
              </article>
            ))}
          </section>
        )))}
      </div>
    </div>
  );
}
