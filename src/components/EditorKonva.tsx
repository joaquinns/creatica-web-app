import { useEffect, useRef, useState } from "react";
import { Image as KonvaImage, Layer, Stage, Transformer } from "react-konva";
import useImage from "use-image";

// Tamaño del área de estampado (el recuadro sobre el pecho de la franela)
const BOUNDS = { width: 220, height: 260 };

const ElementoImagen = ({
  shapeProps,
  isSelected,
  onSelect,
  onChange,
}: any) => {
  const [image] = useImage(shapeProps.src);
  const shapeRef = useRef<any>(null);
  const trRef = useRef<any>(null);

  useEffect(() => {
    if (isSelected && trRef.current && shapeRef.current) {
      trRef.current.nodes([shapeRef.current]);
      trRef.current.getLayer().batchDraw();
    }
  }, [isSelected]);

  return (
    <>
      <KonvaImage
        image={image}
        onClick={onSelect}
        onTap={onSelect}
        ref={shapeRef}
        {...shapeProps}
        draggable
        // Restricción estricta para que NO salga del recuadro del pecho
        dragBoundFunc={(pos) => {
          const node = shapeRef.current;
          const scaleX = node ? node.scaleX() : 1;
          const scaleY = node ? node.scaleY() : 1;
          const w = (shapeProps.width || 100) * scaleX;
          const h = (shapeProps.height || 100) * scaleY;

          return {
            x: Math.max(0, Math.min(pos.x, BOUNDS.width - w)),
            y: Math.max(0, Math.min(pos.y, BOUNDS.height - h)),
          };
        }}
        onDragEnd={(e) => {
          onChange({ ...shapeProps, x: e.target.x(), y: e.target.y() });
        }}
        onTransformEnd={() => {
          const node = shapeRef.current;
          const scaleX = node.scaleX();
          const scaleY = node.scaleY();
          node.scaleX(1);
          node.scaleY(1);
          onChange({
            ...shapeProps,
            x: node.x(),
            y: node.y(),
            width: Math.max(30, node.width() * scaleX),
            height: Math.max(30, node.height() * scaleY),
          });
        }}
      />
      {isSelected && (
        <Transformer
          ref={trRef}
          enabledAnchors={[
            "top-left",
            "top-right",
            "bottom-left",
            "bottom-right",
          ]}
          boundBoxFunc={(oldBox, newBox) => {
            if (newBox.width < 30 || newBox.height < 30) return oldBox;
            return newBox;
          }}
        />
      )}
    </>
  );
};

export default function EditorFranelaPro() {
  const [elementos, setElementos] = useState<any[]>([]);
  const [historial, setHistorial] = useState<any[][]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Puedes cambiar esta URL por la imagen real de tu mockup de franela (preferiblemente PNG transparente o una foto limpia)
  const MOCKUP_URL =
    "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1000&auto=format&fit=crop";

  const guardarHistorial = (nuevos: any[]) => {
    setHistorial((prev) => [...prev, elementos]);
    setElementos(nuevos);
  };

  const handleSubirImagen = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      const nueva = {
        id: `img-${Date.now()}`,
        src: url,
        x: 60,
        y: 70,
        width: 100,
        height: 100,
      };
      guardarHistorial([...elementos, nueva]);
    }
  };

  const deshacer = () => {
    if (historial.length === 0) return;
    setElementos(historial[historial.length - 1]);
    setHistorial((prev) => prev.slice(0, -1));
  };

  return (
    <div className="flex flex-col lg:flex-row items-center justify-center gap-8 p-4 max-w-4xl mx-auto">
      {/* MOCKUP DE LA FRANELA */}
      <div className="relative w-full max-w-sm aspect-square bg-transparent rounded-3xl shadow-2xl flex items-center justify-center p-6 overflow-hidden">
        {/* IMAGEN DE FONDO (MOCKUP DE LA FRANELA) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <img
            src="/mockup2d.png"
            alt="Mockup Franela"
            className="w-full h-full object-cover filter brightness-90"
          />
        </div>

        {/* CAPA SUPERIOR: El recuadro exacto donde se ubica el área de estampado sobre el pecho */}
        <div className="relative z-10 border-2 border-dashed border-blue-400/80 bg-white/10 backdrop-blur-[1px] rounded-lg overflow-hidden shadow-inner">
          <Stage
            width={BOUNDS.width}
            height={BOUNDS.height}
            onMouseDown={(e) => {
              if (e.target === e.target.getStage()) setSelectedId(null);
            }}
            onTouchStart={(e) => {
              if (e.target === e.target.getStage()) setSelectedId(null);
            }}
          >
            <Layer>
              {elementos.map((el) => (
                <ElementoImagen
                  key={el.id}
                  shapeProps={el}
                  isSelected={el.id === selectedId}
                  onSelect={() => setSelectedId(el.id)}
                  onChange={(newProps: any) => {
                    const actualizados = elementos.map((item) =>
                      item.id === el.id ? newProps : item,
                    );
                    guardarHistorial(actualizados);
                  }}
                />
              ))}
            </Layer>
          </Stage>
        </div>
      </div>

      {/* PANEL DE CONTROL */}
      <div className="w-full lg:w-80 flex flex-col gap-4 bg-white p-6 rounded-2xl shadow-md border border-slate-200">
        <h3 className="text-lg font-bold text-slate-800">Editor de Diseño</h3>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wider">
            Subir Logo o Imagen
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handleSubirImagen}
            className="w-full text-xs text-slate-500 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-blue-50 file:text-blue-700 file:font-semibold cursor-pointer"
          />
        </div>

        <button
          onClick={deshacer}
          disabled={historial.length === 0}
          className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-sm disabled:opacity-40 transition-colors"
        >
          ↩ Deshacer último cambio
        </button>
      </div>
    </div>
  );
}
