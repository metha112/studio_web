import { useEffect, useState } from "react";
import Nav from "./Nav";
import WhatsApp from "./WhatsApp";
import RequestDate from "./RequestDate";
import Footer from "./Footer";
import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";
import { SAMPLE_PHOTOS } from "./data";
import { useCursor, useReveal, useRise, useSmoothScroll } from "./effects";
import { merge } from "./defaults";

export default function App() {
  const [hash, setHash] = useState(location.hash);
  const [photos, setPhotos] = useState(SAMPLE_PHOTOS);
  const [s, setS] = useState(null);
  const [pick, setPick] = useState(null);
  const name = hash.slice(1);
  const page = ["gallery", "about", "contact", "admin"].includes(name) ? name : "home";

  useEffect(() => {
    const change = () => setHash(location.hash);
    addEventListener("hashchange", change);
    fetch("/api/settings").then(r => r.json()).then(d => setS(merge(d))).catch(() => setS(merge({})));
    return () => removeEventListener("hashchange", change);
  }, []);
  useEffect(() => {
    fetch("/api/photos").then(r => r.json()).then(list => setPhotos(list.length ? list : SAMPLE_PHOTOS)).catch(() => {});
  }, [page]);
  useEffect(() => {
    if (name === "packages") document.querySelector(".packs")?.scrollIntoView({ behavior: "smooth" });
  }, [name, !!s]);
  useCursor();
  useReveal(page + !!s);
  useRise(page + !!s);
  useSmoothScroll(page + !!s);

  const Page = { home: Home, gallery: Gallery, about: About, contact: Contact, admin: Admin }[page];
  if (!s) return null;
  return (
    <>
      <Nav />
      <main>
        <section className="view on" id={page} key={page}>
          <Page photos={photos} s={s} onSaved={setS} pick={pick} onPick={setPick} />
          {page !== "admin" && <Footer s={s} />}
        </section>
      </main>
      {page !== "admin" && <WhatsApp contact={s.contact} />}
      {page !== "admin" && page !== "contact" && <RequestDate key={page} />}
    </>
  );
}
