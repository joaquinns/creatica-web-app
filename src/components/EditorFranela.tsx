import React, { useState } from "react";

export default function EditorFranela() {
  const [colorFranela, setColorFranela] = useState<"white" | "black" | "navy">(
    "white",
  );
  const [texto, setTexto] = useState<string>("TU DISEÑO AQUÍ");
  const [colorTexto, setColorTexto] = useState<string>("#000000");
  const [imagenLogo, setImagenLogo] = useState<string | null>(null);

  const handleSubirImagen = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const urlTemp = URL.createObjectURL(file);
      setImagenLogo(urlTemp);
    }
  };

  // Clases dinámicas de Tailwind según el color de la franela
  const clasesFranela = {
    white: "bg-white text-slate-900 border-slate-300",
    black: "bg-slate-900 text-white border-slate-700",
    navy: "bg-blue-950 text-white border-blue-800",
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 p-6 max-w-4xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-100">
      {/* --- VISTA PREVIA VISUAL (LA FRANELA) --- */}
      <div className="flex-1 h-96 flex items-center justify-center bg-slate-50 rounded-xl border border-slate-200">
        <div
          className={`w-64 h-80 rounded-2xl flex flex-col items-center justify-center relative shadow-md border-2 transition-colors p-4 ${clasesFranela[colorFranela]}`}
        >
          {/* Logo subido */}
          {imagenLogo && (
            <img
              src={imagenLogo}
              alt="Logo personalizado"
              className="w-20 h-20 object-contain mb-3 pointer-events-none"
            />
          )}

          {/* Texto personalizado */}
          <span
            className="font-bold text-lg text-center wrap-break-words px-2"
            style={{ color: colorFranela === "white" ? colorTexto : "#ffffff" }}
          >
            {texto}
          </span>
        </div>
      </div>

      {/* --- PANEL DE CONTROLES --- */}
      <div className="flex-1 flex flex-col gap-5 justify-center">
        <h2 className="text-2xl font-bold text-slate-800">
          Personaliza tu Franela
        </h2>

        {/* 1. Selector de Color */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Color de la prenda:
          </label>
          <div className="flex gap-3">
            <button
              onClick={() => setColorFranela("white")}
              className="w-9 h-9 rounded-full bg-white border-2 border-slate-300 shadow-sm hover:scale-105 transition-transform"
            />
            <button
              onClick={() => setColorFranela("black")}
              className="w-9 h-9 rounded-full bg-slate-900 shadow-sm hover:scale-105 transition-transform"
            />
            <button
              onClick={() => setColorFranela("navy")}
              className="w-9 h-9 rounded-full bg-blue-950 shadow-sm hover:scale-105 transition-transform"
            />
          </div>
        </div>

        {/* 2. Campo de Texto */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Texto del estampado:
          </label>
          <input
            type="text"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            maxLength={35}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-slate-800"
          />
        </div>

        {/* 3. Color del Texto (Solo si es blanca) */}
        {colorFranela === "white" && (
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Color de las letras:
            </label>
            <input
              type="color"
              value={colorTexto}
              onChange={(e) => setColorTexto(e.target.value)}
              className="w-12 h-10 p-1 border border-slate-300 rounded-lg cursor-pointer bg-white"
            />
          </div>
        )}

        {/* 4. Subir Imagen */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Sube tu diseño (PNG/JPG):
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handleSubirImagen}
            className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
