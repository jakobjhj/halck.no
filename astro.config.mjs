// @ts-check
import { defineConfig } from "astro/config";
import figurer from "./src/plugins/figurer.mjs";

const gamleProsjekter = [
  "rabagast-studio", "rede", "tabletopy", "pilgrims-cabin", "varde", "vedbu",
  "watercave", "pergola-trellis", "ephemeral-symbiosis", "trestykker", "tempe",
  "bydel-med-byliv", "fosen-fusion", "steinerbarnehagen",
  "nidarvoll-studentboliger", "isbergveien",
];

export default defineConfig({
  site: "https://halck.no",
  trailingSlash: "ignore",
  markdown: {
    remarkPlugins: [figurer],
  },
  image: {
    layout: "constrained",
    responsiveStyles: false,
  },
  // Gamle Webflow-adresser sendes videre til de nye, så lenker fra
  // ArchDaily, Divisare osv. fortsatt virker.
  redirects: {
    "/about": "/om-meg/",
    "/publikasjoner": "/utmerkelser/",
    "/all-posts": "/",
    ...Object.fromEntries(
      gamleProsjekter.map((s) => [`/posts/${s}`, `/prosjekter/${s}/`]),
    ),
  },
});
