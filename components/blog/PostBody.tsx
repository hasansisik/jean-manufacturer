import type { Block } from "@/content/blog/en";

/** Renders structured article blocks with consistent typography. */
export default function PostBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="text-base leading-relaxed text-ink/80 md:text-lg">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "h2":
            return (
              <h2 key={i} className="mb-4 mt-12 text-2xl font-medium tracking-tight text-ink first:mt-0">
                {block.text}
              </h2>
            );
          case "ul":
            return (
              <ul key={i} className="mb-6 border-t border-line">
                {block.items.map((item) => (
                  <li key={item} className="border-b border-line py-3">
                    {item}
                  </li>
                ))}
              </ul>
            );
          default:
            return (
              <p key={i} className="mb-6">
                {block.text}
              </p>
            );
        }
      })}
    </div>
  );
}
