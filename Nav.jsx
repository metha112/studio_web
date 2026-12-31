import { useState } from "react";

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <nav aria-label="Main" className={open ? "open" : ""} onClick={e => e.target.closest("a") && setOpen(false)}><a className="logo" href="#home"><img src="/logo.png" alt="Secret Stories Weddings" /></a>
  <button id="burger" type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><i></i><i></i><i></i></button>
  <ul><li><a href="#home">Home</a></li><li><a href="#gallery">Gallery</a></li><li><a href="#packages">Packages</a></li><li><a href="#about">About</a></li><li><a href="#contact">Contact</a></li></ul></nav>
  );
}
