import fs from "node:fs";
import { load as yamlLoad } from "js-yaml";
import { HtmlBasePlugin } from "@11ty/eleventy";

const TZ = "Europe/Amsterdam";

// YAML maakt van 2027-03-29 een Date (UTC middernacht); tekst kan ook.
function iso(value) {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value).slice(0, 10);
}

function toDate(value) {
  return new Date(`${iso(value)}T12:00:00Z`);
}

function formatNl(value, options) {
  return new Intl.DateTimeFormat("nl-NL", { timeZone: TZ, ...options }).format(toDate(value));
}

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin);
  eleventyConfig.addDataExtension("yml,yaml", (contents) => yamlLoad(contents));

  eleventyConfig.addPassthroughCopy("src/assets/fonts");
  eleventyConfig.addPassthroughCopy("src/assets/img");
  eleventyConfig.addPassthroughCopy("src/assets/css");
  eleventyConfig.addPassthroughCopy("src/assets/js");

  // Datums in het Nederlands
  eleventyConfig.addFilter("dagMaand", (d) => formatNl(d, { day: "numeric", month: "long" }));
  eleventyConfig.addFilter("weekdag", (d) => formatNl(d, { weekday: "long" }));
  eleventyConfig.addFilter("volledigeDatum", (d) => formatNl(d, { day: "numeric", month: "long", year: "numeric" }));
  eleventyConfig.addFilter("isoDatum", iso);

  // Agenda: alleen activiteiten vanaf vandaag, gesorteerd
  eleventyConfig.addFilter("komend", (items = []) => {
    const vandaag = new Intl.DateTimeFormat("sv-SE", { timeZone: TZ }).format(new Date());
    return [...items]
      .filter((i) => iso(i.datum) >= vandaag)
      .sort((a, b) => iso(a.datum).localeCompare(iso(b.datum)));
  });
  eleventyConfig.addFilter("eerste", (items = [], n = 1) => items.slice(0, n));

  // Iconen inline (Lucide, ISC-licentie)
  eleventyConfig.addShortcode("icoon", (naam, klasse = "icoon") => {
    const svg = fs.readFileSync(`src/assets/icons/${naam}.svg`, "utf8");
    return svg
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/class="[^"]*"/, `class="${klasse}" aria-hidden="true" focusable="false"`)
      .replace(/\s*\n\s*/g, " ")
      .trim();
  });

  // Nieuwsberichten, nieuwste eerst
  eleventyConfig.addCollection("nieuws", (api) =>
    api.getFilteredByGlob("src/nieuws/*.md").sort((a, b) => b.date - a.date)
  );

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    pathPrefix: process.env.PATH_PREFIX || "/",
  };
}
