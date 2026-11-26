export const GARMENT_COLORS = [
  { id: "negro", label: "Negro", hex: "#1B1B26" },
  { id: "blanco", label: "Blanco", hex: "#EDEDF2" },
  { id: "lima", label: "Lima", hex: "#D4FF3A" },
  { id: "rosa", label: "Rosa", hex: "#FF4FD8" },
  { id: "azul", label: "Azul", hex: "#3A5BFF" },
] as const;

export const SIZES = ["S", "M", "L", "XL"] as const;

type Props = {
  colorId: string;
  size: string;
  onColorChange: (id: string) => void;
  onSizeChange: (size: string) => void;
};

export default function GarmentOptions({
  colorId,
  size,
  onColorChange,
  onSizeChange,
}: Props) {
  const current =
    GARMENT_COLORS.find((c) => c.id === colorId) ?? GARMENT_COLORS[0];

  return (
    <div className="flex flex-col gap-7">
      <section className="flex flex-col gap-3.5" aria-labelledby="color-title">
        <div className="flex items-baseline justify-between gap-3">
          <h2 id="color-title" className="font-display text-lg font-bold">
            Color
          </h2>
          <span className="text-sm text-muted">{current.label}</span>
        </div>
        <div className="flex flex-wrap gap-3.5">
          {GARMENT_COLORS.map((c) => {
            const selected = c.id === colorId;
            return (
              <button
                key={c.id}
                type="button"
                aria-label={c.label}
                aria-pressed={selected}
                onClick={() => onColorChange(c.id)}
                style={{ backgroundColor: c.hex }}
                className={[
                  "size-10 cursor-pointer rounded-full border border-line-strong outline-2 outline-offset-[3px]",
                  selected ? "outline-accent" : "outline-transparent",
                ].join(" ")}
              />
            );
          })}
        </div>
      </section>

      <section className="flex flex-col gap-3.5" aria-labelledby="size-title">
        <div className="flex items-baseline justify-between gap-3">
          <h2 id="size-title" className="font-display text-lg font-bold">
            Talla
          </h2>
          <span className="text-sm text-muted">{size}</span>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {SIZES.map((s) => {
            const selected = s === size;
            return (
              <button
                key={s}
                type="button"
                aria-pressed={selected}
                onClick={() => onSizeChange(s)}
                className={[
                  "min-h-11 min-w-14 cursor-pointer rounded-xl border px-3.5 text-[15px] font-semibold transition-colors",
                  selected
                    ? "border-accent bg-accent text-ink"
                    : "border-line-strong bg-surface text-fg hover:border-fg",
                ].join(" ")}
              >
                {s}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
