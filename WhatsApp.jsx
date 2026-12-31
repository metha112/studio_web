export default function WhatsApp({ contact }) {
  const number = contact.phone.replace(/\D/g, "").replace(/^0/, "94");
  const url = contact.whatsapp?.startsWith("https://") ? contact.whatsapp
    : `https://wa.me/${number}?text=${encodeURIComponent("Hi, I would like to ask about your wedding packages.")}`;
  return (
    <a className="wa" href={url} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><path d="M8 11h8M8 14h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      <span>WhatsApp</span>
    </a>
  );
}
