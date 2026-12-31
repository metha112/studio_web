import { useEffect, useState } from "react";

// pops up above the WhatsApp button once the visitor scrolls
export default function RequestDate() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = e => setShow((e.target.scrollTop ?? scrollY) > 200);
    document.addEventListener("scroll", onScroll, true); // the pages scroll inside their own box
    return () => document.removeEventListener("scroll", onScroll, true);
  }, []);
  return <a className={show ? "rq on" : "rq"} href="#contact">Request date</a>;
}
