// Gjør bilder i Markdown om til samme <figure>-oppsett som Webflow brukte.
//
//   ![](./bilde.jpg)            -> sentrert (som standard i Webflow)
//   ![](./bilde.jpg "normal")   -> full bredde av tekstspalten
//   ![](./bilde.jpg "full")     -> helt ut til kantene
//   ![](./bilde.jpg "venstre")  /  "hoyre"  -> flyter til siden
//
// En linje i *kursiv* rett under bildet blir bildetekst.

const JUSTERING = {
  midt: "center",
  normal: "normal",
  full: "fullwidth",
  venstre: "floatleft",
  hoyre: "floatright",
};

const tomt = (n) => (n.type === "text" && !n.value.trim()) || n.type === "break";

function gjorOm(node) {
  const barn = node.children.filter((n) => !tomt(n));
  const [bilde, tekst, ...rest] = barn;
  if (!bilde || bilde.type !== "image" || rest.length) return false;
  if (tekst && tekst.type !== "emphasis") return false;

  const just = JUSTERING[bilde.title] ?? "center";
  bilde.title = null;

  node.type = "figur";
  node.data = {
    hName: "figure",
    hProperties: { className: [`w-richtext-align-${just}`, "w-richtext-figure-type-image"] },
  };
  node.children = [{ type: "figurbilde", data: { hName: "div" }, children: [bilde] }];
  if (tekst) {
    node.children.push({ type: "figurtekst", data: { hName: "figcaption" }, children: tekst.children });
  }
  return true;
}

export default function figurer() {
  return (tre) => {
    const gaa = (node) => {
      if (node.type === "paragraph" && gjorOm(node)) return;
      node.children?.forEach(gaa);
    };
    gaa(tre);
  };
}
