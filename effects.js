import { useEffect } from "react";

export function useCursor() {
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    const [dot, ring] = ["dot", "ring"].map(n => Object.assign(document.createElement("i"), { className: "cur " + n }));
    document.body.append(dot, ring);
    document.documentElement.classList.add("nocursor");
    const move = e => {
      [dot, ring].forEach(c => Object.assign(c.style, { opacity: 1, left: e.clientX + "px", top: e.clientY + "px" }));
      ring.classList.toggle("big", !!e.target.closest("a,button"));
    };
    addEventListener("pointermove", move);
    return () => { removeEventListener("pointermove", move); dot.remove(); ring.remove(); };
  }, []);
}

// words appear one by one as each block scrolls into view
export function useReveal(page) {
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("seen", e.isIntersecting)), { threshold: 0.2 });
    document.querySelectorAll(".hero h1,.hero p,.focus h2,.works h2,.packs h2,.cta h2,.cta p,.view>h2,.about p,.contact h2,.pillars h2,.phil blockquote").forEach(el => {
      let n = 0;
      [...el.childNodes].filter(c => c.nodeType === 3).forEach(node => {
        const words = node.textContent.split(/(\s+)/).map(part => {
          if (!part.trim()) return part;
          const b = Object.assign(document.createElement("b"), { className: "w", textContent: part });
          b.style.transitionDelay = n++ * 0.035 + "s";
          return b;
        });
        node.replaceWith(...words);
      });
      el.classList.add("split");
      io.observe(el);
    });
    const phil = document.querySelector(".phil");
    if (phil) io.observe(phil);
    return () => io.disconnect();
  }, [page]);
}

// every block rises into place as it scrolls into view
export function useRise(page) {
  useEffect(() => {
    const view = document.querySelector(".view");
    if (!view || view.id === "admin") return;
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.setAttribute("data-in", "")), { threshold: 0.1 });
    const scan = () => view.querySelectorAll(".focus article,.works header,.works figure,.packs article,.notes>*,.cta .btn,.stats>div,.pillars article,.about figure,.contact aside,#ask>*,.map,.grid figure,.tabs,.phil>a,footer>div").forEach(el => {
      if (el.hasAttribute("data-rise")) return;
      el.setAttribute("data-rise", "");
      io.observe(el);
    });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(view, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [page]);
}

// eased mouse-wheel scrolling (touch screens already glide by themselves)
export function useSmoothScroll(page) {
  useEffect(() => {
    const view = document.querySelector(".view");
    if (!view || view.id === "admin" || !matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let target = 0, frame = 0;
    const step = () => {
      const gap = target - view.scrollTop;
      if (Math.abs(gap) < 2) { frame = 0; return; }
      view.scrollTop += Math.sign(gap) * Math.max(1, Math.abs(gap) * 0.1);
      frame = requestAnimationFrame(step);
    };
    const stop = () => { cancelAnimationFrame(frame); frame = 0; };
    const wheel = e => {
      if (e.ctrlKey || e.target.closest("textarea")) return;
      e.preventDefault();
      if (!frame) target = view.scrollTop;
      const delta = e.deltaY * (e.deltaMode === 1 ? 40 : 1);
      target = Math.max(0, Math.min(view.scrollHeight - view.clientHeight, target + delta));
      if (!frame) frame = requestAnimationFrame(step);
    };
    view.addEventListener("wheel", wheel, { passive: false });
    view.addEventListener("pointerdown", stop);
    addEventListener("keydown", stop);
    addEventListener("hashchange", stop);
    return () => { stop(); view.removeEventListener("wheel", wheel); view.removeEventListener("pointerdown", stop); removeEventListener("keydown", stop); removeEventListener("hashchange", stop); };
  }, [page]);
}
