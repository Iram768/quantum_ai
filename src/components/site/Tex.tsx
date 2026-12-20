import katex from "katex";

/** Renders a LaTeX expression with KaTeX. Pass `block` for a centred display equation. */
export function Tex({ children, block = false }: { children: string; block?: boolean }) {
  const html = katex.renderToString(children, { displayMode: block, throwOnError: false });
  const Tag = block ? "div" : "span";
  return <Tag dangerouslySetInnerHTML={{ __html: html }} />;
}
