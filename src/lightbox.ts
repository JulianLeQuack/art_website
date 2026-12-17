import { Flip } from "gsap/Flip";
import { gsap } from "gsap";
import { picture, type Work } from "./content";
import { translate, ui, type Lang } from "./i18n";
import { effects } from "./motion";
gsap.registerPlugin(Flip);
export const dialog = document.querySelector("dialog")!;
export function open(
  works: Work[],
  index: number,
  lang: Lang,
  thumb: HTMLElement,
) {
  const labels = ui[lang];
  const large = dialog.querySelector(".large")!;
  function animate(image: HTMLElement) {
    if (!dialog.open || large.firstElementChild !== image) return;
    if (matchMedia(effects).matches) {
      const state = Flip.getState(image);
      Flip.fit(image, thumb, { scale: true });
      Flip.to(state, { duration: 0.55, ease: "power3.out", scale: true });
    } else gsap.from(large, { opacity: 0, duration: 0.15 });
  }
  function show(offset: number) {
    index = (index + offset + works.length) % works.length;
    const work = works[index];
    const title = translate(work.title, lang);
    large.replaceChildren(
      picture(work, title, offset === 0 ? animate : undefined),
    );
    dialog.querySelector("h2")!.textContent = title;
    dialog.querySelector(".meta")!.textContent = [
      work.year,
      translate(work.technique, lang),
      work.size,
    ].join(" · ");
    dialog.querySelector(".description")!.textContent = translate(
      work.description,
      lang,
    );
  }
  for (const key of ["close", "prev", "next"] as const) {
    const button = dialog.querySelector<HTMLButtonElement>("." + key)!;
    button.ariaLabel = labels[key];
    button.onclick = () =>
      key === "close" ? dialog.close() : show(key === "prev" ? -1 : 1);
  }
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close();
  };
  dialog.onkeydown = (e) => {
    if (e.key === "ArrowRight") show(1);
    if (e.key === "ArrowLeft") show(-1);
  };
  show(0);
  dialog.showModal();
}
