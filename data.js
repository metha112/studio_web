export const CHAPTERS = [['The Wedding Story', 'Your whole day, kept for a lifetime', 'Full day coverage of real emotion, family, rituals, portraits and the small moments in between.'], ['The Pre-shoot', 'Just the two of you, before it all', 'A relaxed session at a place that means something, with gentle direction and natural light.'], ['The Engagement', 'The promise, beautifully told', 'The rings, the families and the happy faces, kept just as they were.']];

export const NOTES = [
  ["Sample note: a couple's words about how calm and natural their wedding day felt with you.","Sample couple one"],
  ["Sample note: a couple's words about the moment they first opened their gallery.","Sample couple two"],
  ["Sample note: a couple's words about a photo their family will keep for years.","Sample couple three"]];

// every image inside src/photos/<folder> is picked up automatically
const files = import.meta.glob("./photos/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}", { eager: true, query: "?url", import: "default" });
const FOLDERS = { weddings: "Weddings", engagement: "Engagement", "pre-shoots": "Pre-shoots" };
const groups = Object.entries(FOLDERS).map(([folder, category]) =>
  Object.keys(files).filter(path => path.startsWith(`./photos/${folder}/`)).map(path => ({ category, url: files[path] })));
// mix the categories so the home page shows a bit of each
export const SAMPLE_PHOTOS = Array.from({ length: Math.max(...groups.map(g => g.length)) }, (_, i) => groups.map(g => g[i])).flat().filter(Boolean);
