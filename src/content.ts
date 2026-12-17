import type { Copy } from "./i18n";
export type Work = {
  id: string;
  image: string;
  year: number;
  size: string;
  title: Copy;
  description: Copy;
  technique: Copy;
};
function record(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === "object" && !Array.isArray(v);
}
function text(v: unknown): v is string {
  return typeof v === "string" && !!v.trim();
}
function copy(v: unknown): v is Copy {
  return record(v) && text(v.en) && (v.de == null || typeof v.de === "string");
}
function artworkCopy(v: unknown): v is Copy {
  return (
    record(v) &&
    (text(v.en) || text(v.de)) &&
    (v.en == null || typeof v.en === "string") &&
    (v.de == null || typeof v.de === "string")
  );
}
function valid(v: unknown): v is Work {
  return (
    record(v) &&
    text(v.id) &&
    text(v.image) &&
    /^[^/\\]+\.(webp|png|jpe?g|avif)$/i.test(v.image) &&
    Number.isInteger(v.year) &&
    text(v.size) &&
    artworkCopy(v.title) &&
    artworkCopy(v.description) &&
    artworkCopy(v.technique)
  );
}
export function parseWorks(data: unknown): Work[] {
  if (!Array.isArray(data)) throw Error("Expected artwork list");
  return data.filter((item): item is Work => {
    if (valid(item)) return true;
    console.warn("Skipping invalid artwork");
    return false;
  });
}
async function load<T>(name: string, parse: (v: unknown) => T) {
  try {
    const response = await fetch("./content/" + name + ".json", {
      cache: "no-store",
    });
    if (!response.ok) throw Error(String(response.status));
    return parse(await response.json());
  } catch (error) {
    console.warn(name, error);
    return null;
  }
}
export function catalog() {
  return Promise.all([
    load("artworks", parseWorks),
    load("artist", (v) => {
      if (record(v) && copy(v.bio)) return v.bio;
      throw Error("Invalid biography");
    }),
    load("contact", (v) => {
      if (
        record(v) &&
        copy(v.intro) &&
        text(v.email) &&
        /^[\w.+-]+@[\w.-]+\.[a-z]+$/i.test(v.email)
      )
        return { intro: v.intro, email: v.email };
      throw Error("Invalid contact");
    }),
  ]);
}
export function picture(
  work: Work,
  title: string,
  ready?: (element: HTMLElement) => void,
) {
  const image = new Image();
  image.alt = title;
  if (ready) image.onload = () => ready(image);
  image.onerror = () => {
    console.warn("Missing image", work.image);
    const fallback = document.createElement("span");
    fallback.className = "missing";
    fallback.textContent = title;
    image.replaceWith(fallback);
    ready?.(fallback);
  };
  image.src = "./content/images/" + encodeURIComponent(work.image);
  return image;
}
