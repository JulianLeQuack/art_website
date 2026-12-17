import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource/manrope/latin-500.css";
import "./styles.css";
import { catalog } from "./content";
import { initialLanguage, language, translate, ui } from "./i18n";
import { route } from "./router";
import { gallery } from "./views/gallery";
import { dialog } from "./lightbox";
import { motion } from "./motion";

async function start() {
  const [works, bio, contact] = await catalog();
  let lang = initialLanguage();
  let cleanup: (() => void) | undefined;
  const main = document.querySelector("main")!;
  const buttons =
    document.querySelectorAll<HTMLButtonElement>(".languages button");
  function render() {
    cleanup?.();
    dialog.close();
    const view = route(location.hash);
    const labels = ui[lang];
    document.documentElement.lang = lang;
    document.title = "Mira Voss — " + labels[view];
    buttons.forEach((b) => (b.ariaPressed = String(b.lang === lang)));
    document.querySelectorAll("nav a").forEach((a) => {
      const name = route(a.getAttribute("href")!);
      a.textContent = labels[name];
      a.ariaCurrent = name === view ? "page" : null;
    });
    main.innerHTML = "<h1></h1>";
    const heading = main.querySelector("h1")!;
    if (view === "gallery") {
      heading.innerHTML = labels.selected + " <em>" + labels.works + "</em>";
      main.append(gallery(works ?? [], lang));
    } else {
      heading.textContent = labels[view];
      const content = view === "artist" ? bio : contact?.intro;
      if (content) {
        const section = document.createElement("section");
        section.className = "info";
        const p = document.createElement("p");
        p.textContent = translate(content, lang);
        section.append(p);
        if (view === "contact" && contact) {
          const link = document.createElement("a");
          link.href = "mailto:" + contact.email;
          link.textContent = contact.email;
          section.append(link);
        }
        main.append(section);
      }
    }
    cleanup = motion();
  }
  buttons.forEach(
    (b) =>
      (b.onclick = () => {
        lang = language(b.lang);
        try {
          localStorage.setItem("language", lang);
        } catch (error) {
          console.warn("Language preference", error);
        }
        render();
      }),
  );
  window.addEventListener("hashchange", () => {
    window.scrollTo(0, 0);
    render();
  });
  render();
}
void start();
