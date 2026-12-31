import { useEffect, useState } from "react";
import { tel } from "../defaults";

export default function Contact({ s, pick, onPick }) {
  const c = s.contact, PLACE = c.map;
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (pick) setTimeout(() => document.querySelector(".chosen")?.scrollIntoView({ behavior: "smooth", block: "center" }), 300);
  }, []);
  async function send(e) {
    e.preventDefault();
    const form = e.target;
    setStatus("Sending...");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error();
      form.reset();
      onPick(null);
      setStatus("Thank you. We will reply within 48 hours.");
    } catch {
      setStatus("Sorry, that did not send. Please try again.");
    }
  }
  return (
    <div className="contact">
    <header><span className="kicker">Inquiries &amp; bookings</span><h2>Let’s keep<br /><em>your next chapter</em>.</h2></header>
    <aside><h3>Secret Stories Weddings</h3><p>We take a limited number of bookings each season, so every story gets our full attention.</p><hr /><a href={`mailto:${c.email}`}>{c.email}</a><a href={tel(c.phone)}>{c.phone}</a><p>Replies within 24–48 hours</p><hr /><p><small>2027 calendar: now taking date requests.</small></p></aside>
      <form id="ask" onSubmit={send}>
        {pick && (
          <div className="chosen wide">
            <small>Selected package</small><h3>{pick.name}</h3><b>{pick.price}</b>
            <ul>{pick.items.split("\n").filter(Boolean).map((x, i) => <li key={i}>{x}</li>)}</ul>
            <a href="#packages">Change package</a> <button type="button" onClick={() => onPick(null)}>Remove</button>
            <input type="hidden" name="Package" value={`${pick.name} (${pick.price}): ${pick.items.split("\n").filter(Boolean).join(", ")}`} />
          </div>
        )}
        <fieldset className="wide"><legend>1. Celebration type</legend><label><input type="radio" name="type" value="Wedding" defaultChecked /><span>Wedding</span></label><label><input type="radio" name="type" value="Engagement" /><span>Engagement</span></label><label><input type="radio" name="type" value="Both / multiple events" /><span>Both / multiple events</span></label></fieldset>
      <label>Your full name *<input name="Name" required autoComplete="name" placeholder="e.g. Nimali and Kasun" /></label>
      <label>Phone number *<input name="Phone" type="tel" required pattern="[0-9+ ()\-]{9,20}" autoComplete="tel" placeholder="e.g. 077 123 4567" /></label>
      <label>Email address (optional)<input name="Email" type="email" autoComplete="email" placeholder="e.g. you@email.com" /></label>
      <label>Wedding date *<input name="Date" required placeholder="e.g. 14 June 2027" /></label>
      <label>Venue location *<input name="Venue" required placeholder="e.g. Galle" /></label>
      <label className="wide">Estimated guest count (optional)<input name="Guests" placeholder="e.g. 150" /></label>
      <label className="wide">Your vision and priorities<textarea name="Vision" rows={4} placeholder="The feeling and the moments you want kept"></textarea></label>
        <button type="submit" className="btn wide">SEND INQUIRY</button>
        <p className="wide" aria-live="polite">{status}</p>
      </form>
      <div className="map"><h3>Find us</h3><div className="frame"><iframe title="Studio location map" loading="lazy" src={`https://www.google.com/maps?q=${encodeURIComponent(PLACE)}&output=embed`} /></div>{c.mapLink?.startsWith("https://") && <a href={c.mapLink} target="_blank" rel="noopener">Open in Google Maps →</a>}</div>
    </div>
  );
}
