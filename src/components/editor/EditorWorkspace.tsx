import { useState } from "react";
import GarmentOptions, { GARMENT_COLORS } from "./GarmentOptions";
import ToolRail, { type Tool } from "./ToolRail";

// Tu componente existente con Konva. Ajusta la ruta y las props que recibe.
// Recibe la herramienta activa y el color de la prenda para dibujar el fondo.
import KonvaEditor from "./EditorKonva";

export default function EditorWorkspace() {
  const [tool, setTool] = useState<Tool>("select");
  const [colorId, setColorId] = useState<string>(GARMENT_COLORS[0].id);
  const [size, setSize] = useState("M");

  const garment =
    GARMENT_COLORS.find((c) => c.id === colorId) ?? GARMENT_COLORS[0];

  return (
    <div className="flex flex-1 flex-wrap items-stretch">
      <div className="flex min-w-0 flex-[999_1_560px] flex-col items-center gap-4 p-4 sm:p-6">
        <div className="w-full max-w-[720px] lg:aspect-square overflow-hidden rounded-3xl border border-line bg-surface-2 bg-[radial-gradient(var(--color-line)_1px,transparent_1px)] bg-[length:20px_20px]">
          <KonvaEditor />
        </div>
      </div>
    </div>
  );
}
