import { expect, test, vi } from "vitest";
import { parseWorks } from "../src/content";
import { language, translate } from "../src/i18n";
import { route } from "../src/router";
import works from "../public/content/artworks.json";
test("A1 routes", () => {
  expect(route("#artist")).toBe("artist");
  expect(route("#unknown")).toBe("gallery");
});
test("A2 fallback", () => {
  expect(language("fr")).toBe("en");
  expect(language("de-AT")).toBe("de");
  expect(translate({ en: "Sky" }, "de")).toBe("Sky");
});
test("A3 validate catalog and skip bad entries", () => {
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  expect(works.length).toBeGreaterThanOrEqual(6);
  expect(
    parseWorks([
      ...works,
      null,
      { ...works[0], image: "../x" },
      { ...works[0], year: false },
    ]),
  ).toEqual(works);
  expect(warn).toHaveBeenCalled();
  warn.mockRestore();
});
