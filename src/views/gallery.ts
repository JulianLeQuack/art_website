import { picture, type Work } from "../content";
import { translate, type Lang } from "../i18n";
import { open } from "../lightbox";
export function gallery(works: Work[], lang: Lang) {
  const grid = document.createElement("div");
  grid.className = "grid";
  works.forEach((work, index) => {
    const title = translate(work.title, lang);
    const article = document.createElement("article");
    const button = document.createElement("button");
    button.className = "work";
    button.innerHTML =
      '<span class="frame"></span><span class="caption"><span></span><small></small></span>';
    button.querySelector(".frame")!.append(picture(work, title));
    button.querySelector(".caption span")!.textContent = title;
    button.querySelector("small")!.textContent = String(work.year);
    button.setAttribute("aria-label", title);
    button.onclick = () =>
      open(works, index, lang, button.querySelector(".frame")!);
    article.append(button);
    grid.append(article);
  });
  return grid;
}
