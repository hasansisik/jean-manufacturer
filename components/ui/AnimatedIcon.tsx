import type { CSSProperties, ReactNode } from "react";

export type AnimatedIconName =
  | "brief"
  | "pattern"
  | "production"
  | "ship"
  | "label"
  | "wash"
  | "quality"
  | "technology"
  | "export"
  | "stock"
  | "draft"
  | "embroidery"
  | "pack";

/**
 * Every part is drawn in the surrounding text colour: white on dark sections,
 * ink on light ones. Kept as named slots so a palette can be reintroduced later.
 */
const ink = "currentColor";
const C = {
  blue: ink,
  sky: ink,
  cyan: ink,
  teal: ink,
  green: ink,
  amber: ink,
  orange: ink,
  rose: ink,
  pink: ink,
  violet: ink,
  indigo: ink,
  slate: ink,
};

/** transform-origin in viewBox units (the CSS sets transform-box: view-box). */
const o = (x: number, y: number, delay?: string): CSSProperties => ({
  transformOrigin: `${x}px ${y}px`,
  ...(delay ? { animationDelay: delay } : {}),
});

/** Soft tinted fill of a colour. */
const tint = (color: string, opacity = 0.1) => ({ fill: color, fillOpacity: opacity });

const icons: Record<AnimatedIconName, ReactNode> = {
  // Tech pack being written: lines fill in one after another.
  brief: (
    <g stroke={C.blue}>
      <path d="M12 6h18l7 7v29H12z" {...tint(C.blue)} />
      <path d="M30 6v7h7" />
      <g stroke={C.amber} strokeWidth={2}>
        <path className="ai-write" style={o(17, 20)} d="M17 20h15" />
        <path className="ai-write" style={o(17, 26, "0.35s")} d="M17 26h15" />
        <path className="ai-write" style={o(17, 32, "0.7s")} d="M17 32h9" />
      </g>
    </g>
  ),
  // Scissors snipping along a moving dashed cut line.
  pattern: (
    <>
      <g stroke={C.orange}>
        <circle cx="10" cy="15" r="4" {...tint(C.orange, 0.12)} />
        <circle cx="10" cy="29" r="4" {...tint(C.orange, 0.12)} />
        <path className="ai-snip-a" style={o(22, 22)} d="M13.5 17.5 38 28" />
        <path className="ai-snip-b" style={o(22, 22)} d="M13.5 26.5 38 16" />
      </g>
      <path className="ai-dash" d="M4 40h40" stroke={C.blue} strokeDasharray="3 3" />
    </>
  ),
  // Sewing machine: needle going up and down, stitches running.
  production: (
    <>
      <g stroke={C.violet}>
        <path d="M38 34V13a3 3 0 0 0-3-3H14a3 3 0 0 0-3 3v7h20v14z" {...tint(C.violet)} />
        <path d="M6 34h36" />
        <path d="M34 10V6" />
      </g>
      <g stroke={C.pink}>
        <path className="ai-needle" d="M15 20v8" strokeWidth={2} />
        <path className="ai-dash" d="M4 40h40" strokeDasharray="2 4" />
      </g>
    </>
  ),
  // Delivery truck on a moving road.
  ship: (
    <>
      <g className="ai-drive" stroke={C.teal}>
        <path d="M4 13h24v18H4z" {...tint(C.teal)} />
        <path d="M28 19h8l6 6v6H28" {...tint(C.sky, 0.12)} />
        <circle cx="12" cy="35" r="3" stroke={C.amber} {...tint(C.amber, 0.17)} />
        <circle cx="35" cy="35" r="3" stroke={C.amber} {...tint(C.amber, 0.17)} />
      </g>
      <path className="ai-dash" d="M2 42h44" stroke={C.slate} strokeDasharray="4 4" />
    </>
  ),
  // Hang tag swinging on its string.
  label: (
    <g className="ai-swing" style={o(24, 4)}>
      <path d="M24 4v9" stroke={C.rose} />
      <g stroke={C.amber}>
        <path d="M18 18l6-6 6 6v22H18z" {...tint(C.amber, 0.11)} />
        <circle cx="24" cy="18" r="1.5" />
      </g>
      <path d="M21 27h6M21 32h6" stroke={C.rose} />
    </g>
  ),
  // Washing machine with the drum turning.
  wash: (
    <g stroke={C.sky}>
      <rect x="8" y="5" width="32" height="38" rx="3" {...tint(C.sky, 0.06)} />
      <path d="M8 13h32" />
      <circle cx="13" cy="9" r="1" stroke={C.rose} />
      <circle cx="18" cy="9" r="1" stroke={C.amber} />
      <circle cx="24" cy="28" r="9" {...tint(C.cyan, 0.11)} />
      <path
        className="ai-spin"
        style={o(24, 28)}
        stroke={C.blue}
        strokeWidth={2}
        d="M17.5 29c2.2-2.5 4.3-2.5 6.5 0s4.3 2.5 6.5 0"
      />
    </g>
  ),
  // Shield with a check mark that keeps drawing itself.
  quality: (
    <g stroke={C.green}>
      <path d="M24 5l15 5v12c0 10-7 17-15 21C16 39 9 32 9 22V10z" {...tint(C.green)} />
      <path className="ai-draw" pathLength={1} strokeWidth={2.5} d="M17 24l5 5 9-10" />
    </g>
  ),
  // Turning gear.
  technology: (
    <g className="ai-spin" style={o(24, 24)} stroke={C.indigo}>
      <circle cx="24" cy="24" r="13" strokeWidth="4" strokeDasharray="5.2 5" strokeLinecap="butt" />
      <circle cx="24" cy="24" r="10" {...tint(C.indigo)} />
      <circle cx="24" cy="24" r="4" stroke={C.amber} {...tint(C.amber, 0.2)} />
    </g>
  ),
  // Globe with a shipment orbiting it.
  export: (
    <>
      <g stroke={C.blue}>
        <circle cx="24" cy="24" r="12" {...tint(C.sky)} />
        <ellipse cx="24" cy="24" rx="5" ry="12" />
        <path d="M12 24h24" />
      </g>
      <circle cx="24" cy="24" r="19" stroke={C.slate} strokeDasharray="2 4" />
      <g className="ai-orbit" style={o(24, 24)}>
        <circle cx="24" cy="5" r="2.5" fill={C.rose} stroke={C.rose} />
      </g>
    </>
  ),
  // Stacked boxes, top one landing.
  stock: (
    <>
      <g stroke={C.amber}>
        <path d="M7 29h15v12H7zM26 29h15v12H26z" {...tint(C.amber, 0.11)} />
        <path d="M14.5 29v4M33.5 29v4" />
      </g>
      <g className="ai-drop" stroke={C.orange}>
        <path d="M16.5 13h15v12h-15z" {...tint(C.orange, 0.12)} />
        <path d="M24 13v4" />
      </g>
    </>
  ),
  // Paper pattern piece with its outline being traced.
  draft: (
    <>
      <path d="M15 7h18l3 34h-8l-4-21-4 21h-8z" stroke={C.violet} {...tint(C.violet)} />
      <path className="ai-draw" pathLength={1} d="M15 7h18l3 34h-8l-4-21-4 21h-8z" stroke={C.amber} strokeWidth={2} />
      <path d="M8 44h32" stroke={C.slate} strokeDasharray="2 3" />
    </>
  ),
  // Embroidery hoop: a star stitching itself while the needle moves.
  embroidery: (
    <>
      <g stroke={C.amber}>
        <circle cx="24" cy="26" r="16" />
        <circle cx="24" cy="26" r="13" {...tint(C.amber, 0.07)} />
        <path d="M21 6h6v4h-6z" />
      </g>
      <path
        className="ai-draw"
        pathLength={1}
        stroke={C.pink}
        strokeWidth={2}
        d="M24 17l2.4 5.2 5.6.6-4.2 3.8 1.2 5.6-5-2.9-5 2.9 1.2-5.6-4.2-3.8 5.6-.6z"
      />
      <path className="ai-needle" d="M36 8l-4 10" stroke={C.slate} strokeWidth={2} />
    </>
  ),
  // Shipping box whose flaps fold shut.
  pack: (
    <>
      <path d="M10 22h28v20H10z" stroke={C.amber} {...tint(C.amber, 0.11)} />
      <path d="M24 22v7" stroke={C.green} strokeWidth={2.5} />
      <path d="M15 35h7" stroke={C.amber} />
      <g stroke={C.orange} strokeWidth={2}>
        <path className="ai-flap-l" style={o(10, 22)} d="M10 22h14" />
        <path className="ai-flap-r" style={o(38, 22)} d="M38 22H24" />
      </g>
    </>
  ),
};

/** Small looping line illustrations (48×48 viewBox) for feature lists. */
export default function AnimatedIcon({ name, className = "h-28 w-28" }: { name: AnimatedIconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`ai-icon ${className}`}
      aria-hidden
    >
      {icons[name]}
    </svg>
  );
}
