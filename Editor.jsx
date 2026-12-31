import { useState } from "react";

const TITLES = { home: "Home", packages: "Packages", notes: "Love notes", contact: "Contact details", about: "About", stats: "About numbers" };

export default function Editor({ s, save, toJpeg, only }) {
  const [draft, setDraft] = useState(s);
  const change = (section, value) => setDraft(d => ({ ...d, [section]: value }));

  const fields = (obj, onChange) => Object.entries(obj).filter(([k]) => k !== "photo").map(([k, val]) => (
    <label key={k}>{k === "items" ? "items (one per line)" : k === "highlight" ? "highlight (type yes)" : k === "map" ? "map (address or place)" : k}
      {["items", "text", "first", "second"].includes(k)
        ? <textarea rows="4" value={val} onChange={e => onChange({ ...obj, [k]: e.target.value })} />
        : <input value={val} onChange={e => onChange({ ...obj, [k]: e.target.value })} />}
    </label>
  ));

  return (
    <div className="editor">
      {Object.entries(TITLES).filter(([k]) => only.includes(k)).map(([section, title]) => {
        const value = draft[section];
        return (
          <details key={section} open={section === "about"}>
            <summary>{title}</summary>
            {Array.isArray(value) ? (
              <>
                {value.map((item, i) => (
                  <article key={i}>
                    {fields(item, next => change(section, value.map((x, n) => (n === i ? next : x))))}
                    <button type="button" onClick={() => change(section, value.filter((_, n) => n !== i))}>Remove</button>
                  </article>
                ))}
                <button type="button" onClick={() => change(section, [...value, section === "packages" ? { name: "", price: "", items: "", highlight: "" } : section === "notes" ? { text: "", name: "" } : { value: "", label: "" }])}>+ Add</button>
              </>
            ) : (
              <article>
                {fields(value, next => change(section, next))}
                {section === "about" && (
                  <label>photo
                    <img src={value.photo} alt="About" width="120" />
                    <input type="file" accept="image/*" onChange={async e => e.target.files[0] && change("about", { ...value, photo: await toJpeg(e.target.files[0]) })} />
                  </label>
                )}
              </article>
            )}
          </details>
        );
      })}
      <button type="button" className="btn" onClick={() => save(draft)}>SAVE CHANGES</button>
    </div>
  );
}
