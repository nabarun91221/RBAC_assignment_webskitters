// src/components/blog/editorRenderer.tsx
import React from "react";
import type { JSX } from "react";

interface EditorBlock {
  type: string;
  data: any;
}

interface EditorData {
  blocks: EditorBlock[];
}

/**
 * EditorRenderer - Server Component (async)
 *
 * Important:
 *  - This component attempts to dynamically load isomorphic-dompurify.
 *  - For production, install `isomorphic-dompurify` and `jsdom`:
 *      npm i isomorphic-dompurify jsdom
 *
 *  - If sanitize is not available, it will fall back to a noop (unsafe) sanitizer.
 *    Don't rely on the fallback in production.
 */
export default async function EditorRenderer({ content }: { content: EditorData }) {
  if (!content || !Array.isArray(content.blocks)) return null;

  // --- dynamic sanitize loader (safe for Turbopack / ESM differences) ---
  let sanitize = (html: string) => String(html); // fallback (unsafe)
  try {
    // dynamic import to avoid top-level module resolution issues
    const mod = await import("isomorphic-dompurify");
    // module may export default or named function
    const createDOMPurify = (mod && (mod.default ?? mod)) as any;
    if (typeof createDOMPurify === "function") {
      const DOMPurify = createDOMPurify(globalThis as any);
      if (DOMPurify && typeof DOMPurify.sanitize === "function") {
        sanitize = (html: string) => DOMPurify.sanitize(String(html));
      }
    }
  } catch (err) {
    // eslint-disable-next-line no-console
    console.warn("isomorphic-dompurify not available — using fallback sanitizer. Install isomorphic-dompurify + jsdom for production.", err);
  }

  // --- helper: recursive list renderer (supports object items with .content + nested .items) ---
  const renderListItems = (items: any[], ordered: boolean, keyPrefix = "") => {
    if (!Array.isArray(items)) return null;
    const Tag = ordered ? "ol" : "ul";

      return (
        <Tag
  key={keyPrefix || Math.random().toString(36).slice(2)}
  style={{
    listStyleType: ordered ? "decimal" : "disc",
    paddingLeft: "1.5rem",
    margin: "0.75rem 0"
  }}
>
        {items.map((item: any, i: number) => {
          const itemKey = `${keyPrefix}-${i}`;

          // object item: { content: "...", items: [...] }
          if (item && typeof item === "object") {
            const contentHtml = item.content ?? item.text ?? "";
            const nested = Array.isArray(item.items) ? item.items : [];
            return (
              <li key={itemKey}>
                <span dangerouslySetInnerHTML={{ __html: sanitize(String(contentHtml)) }} />
                {nested.length > 0 ? renderListItems(nested, ordered, `${itemKey}-nested`) : null}
              </li>
            );
          }

          // string item (older editor.js formats)
          return (
            <li key={itemKey} dangerouslySetInnerHTML={{ __html: sanitize(String(item)) }} />
          );
        })}
      </Tag>
    );
  };

  return (
    <div className="editor-renderer">
      {content.blocks.map((block, index) => {
        const type = block.type;

        switch (type) {
          case "header": {
            const level = Math.min(Math.max(Number(block.data?.level) || 2, 1), 6);
            const Tag = (`h${level}` as unknown) as keyof JSX.IntrinsicElements;
            const html = typeof block.data?.text === "string" ? block.data.text : "";
            return (
              <Tag
                key={index}
                dangerouslySetInnerHTML={{ __html: sanitize(html) }}
                className="editor-header"
              />
            );
          }

          case "paragraph": {
            const html = typeof block.data?.text === "string" ? block.data.text : "";
            return (
              <p
                key={index}
                dangerouslySetInnerHTML={{ __html: sanitize(html) }}
                className="editor-paragraph"
              />
            );
          }

          case "list": {
            const style = block.data?.style === "ordered" ? "ordered" : "unordered";
            const items = Array.isArray(block.data?.items) ? block.data.items : [];
            return <div key={index}>{renderListItems(items, style === "ordered", `list-${index}`)}</div>;
          }

          case "checklist": {
            const items: { text: string; checked?: boolean }[] = Array.isArray(block.data?.items)
              ? block.data.items
              : [];
            return (
              <ul key={index} className="editor-checklist">
                {items.map((it, i) => (
                  <li key={i} className="editor-checklist-item">
                    <input type="checkbox" readOnly checked={!!it.checked} />
                    <span dangerouslySetInnerHTML={{ __html: sanitize(String(it.text || "")) }} />
                  </li>
                ))}
              </ul>
            );
          }

          case "quote": {
            const html = typeof block.data?.text === "string" ? block.data.text : "";
            return (
              <blockquote key={index} className="editor-quote">
                <div dangerouslySetInnerHTML={{ __html: sanitize(html) }} />
                {block.data?.caption ? <cite>{block.data.caption}</cite> : null}
              </blockquote>
            );
          }

          case "code": {
            const code = String(block.data?.code ?? "");
            const lang = block.data?.language ?? block.data?.lang ?? "";
            return (
              <pre key={index} className="editor-code">
                <code className={lang ? `language-${lang}` : undefined}>{code}</code>
              </pre>
            );
          }

          case "image": {
            const file = block.data?.file ?? block.data;
            const src = (file && (file.url || file?.data?.url)) || block.data?.url || "";
            const caption = block.data?.caption || block.data?.title || "";
            const stretched = !!block.data?.stretched;
            const withBorder = !!block.data?.withBorder;
            const withBackground = !!block.data?.withBackground;

            return (
              <figure
                key={index}
                className={[
                  "editor-image",
                  stretched ? "stretched" : "",
                  withBorder ? "with-border" : "",
                  withBackground ? "with-background" : "",
                ].join(" ")}
                style={{ margin: "16px 0" }}
              >
                <img
                  src={src}
                  alt={caption || `image-${index}`}
                  style={{
                    width: "100%",
                    maxHeight: 480,
                    objectFit: "cover",
                    borderRadius: 8,
                    display: "block",
                  }}
                />
                {caption ? <figcaption dangerouslySetInnerHTML={{ __html: sanitize(String(caption)) }} /> : null}
              </figure>
            );
          }

          case "embed": {
            const embed = block.data?.embed ?? block.data;
            const html = embed?.html ?? "";
            const source = embed?.url ?? embed?.source ?? block.data?.source ?? "";
            if (html) {
              return <div key={index} className="editor-embed" dangerouslySetInnerHTML={{ __html: sanitize(html) }} />;
            }
            if (source) {
              return (
                <div key={index} className="editor-embed" style={{ position: "relative", paddingBottom: "56.25%", height: 0, overflow: "hidden", margin: "16px 0" }}>
                  <iframe
                    src={source}
                    title={`embed-${index}`}
                    frameBorder={0}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
                  />
                </div>
              );
            }
            return null;
          }

          case "table": {
            const table: any[][] = Array.isArray(block.data?.content) ? block.data.content : [];
            return (
              <div key={index} className="editor-table" style={{ overflowX: "auto", margin: "12px 0" }}>
                <table>
                  <tbody>
                    {table.map((row, r) => (
                      <tr key={r}>
                        {Array.isArray(row)
                          ? row.map((cell, c) => <td key={c} dangerouslySetInnerHTML={{ __html: sanitize(String(cell || "")) }} />)
                          : null}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          }

          case "delimiter":
            return <hr key={index} className="editor-delimiter" />;

          case "raw": {
            const html = block.data?.html ?? block.data?.content ?? "";
            return <div key={index} className="editor-raw" dangerouslySetInnerHTML={{ __html: sanitize(String(html)) }} />;
          }

          case "warning": {
            return (
              <div key={index} className="editor-warning" style={{ borderLeft: "4px solid #f1c40f", padding: "8px 12px", background: "#fff9e6" }}>
                {block.data?.title ? <strong>{block.data.title}</strong> : null}
                {block.data?.message ? <div dangerouslySetInnerHTML={{ __html: sanitize(String(block.data.message)) }} /> : null}
              </div>
            );
          }

          default: {
            const maybeText = block.data?.text || block.data?.html || block.data?.caption;
            if (maybeText) {
              return <div key={index} className={`editor-unknown editor-unknown-${type}`} dangerouslySetInnerHTML={{ __html: sanitize(String(maybeText)) }} />;
            }
            return null;
          }
        }
      })}
    </div>
  );
}