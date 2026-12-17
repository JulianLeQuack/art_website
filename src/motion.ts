import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export const effects =
  "(hover: hover) and (prefers-reduced-motion: no-preference)";
export function motion() {
  const media = gsap.matchMedia();
  media.add({ full: effects, all: "all" }, (ctx) => {
    const items = document.querySelectorAll("article,.info");
    if (!ctx.conditions?.full) {
      gsap.from(items, { opacity: 0, duration: 0.16 });
      return;
    }
    items.forEach((element, i) =>
      gsap.from(element, {
        opacity: 0,
        y: 30,
        duration: 0.65,
        delay: (i % 3) * 0.07,
        ease: "power2.out",
        scrollTrigger: { trigger: element, start: "top 98%", once: true },
      }),
    );
    const controller = new AbortController();
    const options = { signal: controller.signal };
    const glow = document.querySelector<HTMLElement>("#glow")!;
    document.addEventListener(
      "pointermove",
      (e) => {
        glow.style.opacity = "1";
        glow.style.transform =
          "translate(" + e.clientX + "px," + e.clientY + "px)";
      },
      options,
    );
    document.documentElement.addEventListener(
      "pointerleave",
      () => (glow.style.opacity = "0"),
      options,
    );
    document.querySelectorAll<HTMLButtonElement>(".work").forEach((button) => {
      const img = button.querySelector("img");
      if (!img) return;
      button.addEventListener(
        "pointermove",
        (event) => {
          const box = button.getBoundingClientRect();
          const x = (event.clientX - box.left) / box.width - 0.5;
          const y = (event.clientY - box.top) / box.height - 0.5;
          img.style.transform =
            "perspective(900px) scale(1.055) rotateY(" +
            x * 7 +
            "deg) rotateX(" +
            -y * 7 +
            "deg)";
        },
        options,
      );
      button.addEventListener(
        "pointerleave",
        () => (img.style.transform = ""),
        options,
      );
    });
    return () => {
      controller.abort();
      glow.style.opacity = "0";
      document
        .querySelectorAll(".work img")
        .forEach((img) => img.removeAttribute("style"));
    };
  });
  return () => media.revert();
}
