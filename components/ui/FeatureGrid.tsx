type Item = { title: string; text: string };

type Props = {
  items: Item[];
  tone?: "dark" | "light";
  columns?: 3 | 4;
};

/**
 * Numbered item grid with a top rule — used for services, process, and highlights
 * so these blocks share identical spacing and typography.
 */
export default function FeatureGrid({ items, tone = "light", columns = 4 }: Props) {
  const dark = tone === "dark";
  const cols = columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";

  return (
    <ol className={`grid gap-x-8 gap-y-12 sm:grid-cols-2 ${cols}`}>
      {items.map((item, i) => (
        <li key={item.title} className={`border-t pt-6 ${dark ? "border-white/20" : "border-ink"}`}>
          <span className={`text-sm ${dark ? "text-white/50" : "text-muted"}`}>{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-6 text-lg font-medium">{item.title}</h3>
          <p className={`mt-3 text-sm leading-relaxed ${dark ? "text-white/65" : "text-muted"}`}>{item.text}</p>
        </li>
      ))}
    </ol>
  );
}
