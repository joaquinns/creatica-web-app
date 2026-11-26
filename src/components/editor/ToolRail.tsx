import type { ReactNode } from "react";

export type Tool = "select" | "text" | "image" | "shapes" | "draw";

const icon = (children: ReactNode) => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const tools: { id: Tool; label: string; icon: ReactNode }[] = [
  { id: "select", label: "Seleccionar", icon: icon(<path d="M5 3l14 7-6 2-2 6z" />) },
  { id: "text", label: "Texto", icon: icon(<path d="M5 6V4h14v2M12 4v16M9 20h6" />) },
  {
    id: "image",
    label: "Imagen",
    icon: icon(
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <circle cx="9" cy="10" r="1.5" />
        <path d="M21 16l-5-5-8 9" />
      </>,
    ),
  },
  {
    id: "shapes",
    label: "Formas",
    icon: icon(
      <>
        <rect x="3" y="3" width="8" height="8" rx="1" />
        <circle cx="17" cy="7" r="4" />
        <path d="M12 21l5-9 5 9z" />
      </>,
    ),
  },
  { id: "draw", label: "Dibujar", icon: icon(<path d="M4 20l4-1 11-11-3-3L5 16z" />) },
];

type Props = {
  value: Tool;
  onChange: (tool: Tool) => void;
};

export default function ToolRail({ value, onChange }: Props) {
  return (
    <div
      role="toolbar"
      aria-label="Herramientas"
      className="flex flex-row flex-wrap content-start gap-2 border-b border-line p-4 lg:flex-col lg:border-r lg:border-b-0"
    >
      {tools.map((tool) => {
        const active = tool.id === value;
        return (
          <button
            key={tool.id}
            type="button"
            aria-label={tool.label}
            aria-pressed={active}
            onClick={() => onChange(tool.id)}
            className={[
              "inline-flex size-12 cursor-pointer items-center justify-center rounded-[14px] border transition-colors",
              active
                ? "border-accent bg-accent text-ink"
                : "border-line bg-surface text-fg hover:border-line-strong",
            ].join(" ")}
          >
            {tool.icon}
          </button>
        );
      })}
    </div>
  );
}
