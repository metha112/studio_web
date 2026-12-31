import { NOTES } from "./data";

export const tel = p => "tel:" + p.replace(/\s/g, "").replace(/^0/, "+94");

const pack = (name, highlight, ...items) => ({ name, price: "Price on request", items: items.join("\n"), highlight });

export const DEFAULTS = {
  home: { title: "Secret Stories Weddings", text: "We photograph the quiet looks, the happy tears and the last dance, so your day stays with you for a lifetime." },
  packages: [
    pack("Essential", "", "4 hours of coverage", "1 photographer", "150 edited photos", "Online gallery"),
    pack("Signature", "yes", "8 hours of coverage", "2 photographers", "400 edited photos", "Pre-shoot session", "Printed album"),
    pack("Heirloom", "", "Full day coverage", "Photo and video team", "Pre-shoot and engagement", "Two printed albums"),
  ],
  notes: NOTES.map(([text, name]) => ({ text, name })),
  contact: { phone: "076 184 5339", email: "senurasanoj5@gmail.com", address: "Sri Lanka", map: "7.3605917,79.9287833", mapLink: "https://maps.app.goo.gl/PsqSf4ndYkQyc8qX8", instagram: "", facebook: "", whatsapp: "" },
  about: {
    photo: "/me.jpg",
    first: "Started with a simple belief: a wedding photograph should feel natural, never forced. Secret Stories Weddings treats every couple’s day as its own story.",
    second: "We bring together careful composition and documentary honesty. We move gently through your celebration and keep what is real, without stopping its flow.",
  },
  stats: ["Years documenting", "Ceremonies", "Couples", "Published stories"].map(label => ({ value: "00+", label })),
};

export const merge = saved => {
  if (saved.contact?.map === "Colombo, Sri Lanka") delete saved.contact.map; // old sample location
  return Object.fromEntries(Object.entries(DEFAULTS).map(([k, v]) =>
  [k, Array.isArray(v) ? saved[k] || v : { ...v, ...saved[k] }]));
};
