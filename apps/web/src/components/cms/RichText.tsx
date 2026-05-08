/**
 * Render a Strapi v5 `blocks` field as React. Walks the block tree and emits
 * semantic HTML — no dangerouslySetInnerHTML, so XSS is structurally impossible.
 */

import type { RichBlock } from "@/lib/cms-types";

export function RichText({ blocks }: { blocks: RichBlock[] | null | undefined }) {
  if (!blocks?.length) return null;
  return (
    <>
      {blocks.map((block, i) => {
        if (block.type === "paragraph") {
          return (
            <p key={i}>
              {block.children.map((c, j) => {
                if (c.bold) return <strong key={j}>{c.text}</strong>;
                if (c.italic) return <em key={j}>{c.text}</em>;
                return <span key={j}>{c.text}</span>;
              })}
            </p>
          );
        }
        if (block.type === "heading") {
          const Tag = `h${block.level}` as keyof React.JSX.IntrinsicElements;
          return <Tag key={i}>{block.children.map((c) => c.text).join("")}</Tag>;
        }
        if (block.type === "list") {
          const Tag = block.format === "ordered" ? "ol" : "ul";
          return (
            <Tag key={i}>
              {block.children.map((li, j) => (
                <li key={j}>{li.children.map((c) => c.text).join("")}</li>
              ))}
            </Tag>
          );
        }
        return null;
      })}
    </>
  );
}
