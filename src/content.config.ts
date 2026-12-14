import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Ett prosjekt = én mappe i src/content/prosjekter/ med index.md og bildene.
// Mappenavnet blir adressen: prosjekter/varde/ -> halck.no/prosjekter/varde/
const mappenavn = ({ entry }: { entry: string }) => entry.split("/")[0];

const prosjekter = defineCollection({
  loader: glob({ pattern: "*/index.md", base: "./src/content/prosjekter", generateId: mappenavn }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      rekkefolge: z.number(),
      del_av: z.string().optional(),
      ingress: z.string().optional(),
      dato: z.coerce.date().optional(),
      detaljer: z.array(z.array(z.string())).default([]),
      forsidebilde: image(),
      galleri: z.array(image()).default([]),
      skjult: z.boolean().default(false),
    }),
});

const sider = defineCollection({
  loader: glob({ pattern: "*/index.md", base: "./src/content/sider", generateId: mappenavn }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      portrett: image().optional(),
      tidslinje: z
        .array(z.object({ aar: z.string(), periode: z.string(), linjer: z.array(z.string()) }))
        .optional(),
      programvare: z.array(z.object({ navn: z.string(), niva: z.number() })).optional(),
    }),
});

export const collections = { prosjekter, sider };
