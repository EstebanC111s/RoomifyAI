"use client";

import Image from "next/image";
import { ChangeEvent, useMemo, useState } from "react";

type DesignResult = {
  resultId: string;
  renderedImage: string | null;
  isRoom: boolean;
  title: string;
  summary: string;
  palette: string[];
  recommendations: string[];
  warning: string;
};

type ApiResponse = {
  success: boolean;
  result?: DesignResult;
  error?: string;
};

const styleLabels: Record<string, string> = {
  modern: "Moderno",
  minimalist: "Minimalista",
  luxury: "Lujo",
  scandinavian: "Escandinavo",
};

const languageLabels: Record<string, string> = {
  es: "Español",
  en: "English",
};

export default function ImageUploader() {
  const [file, setFile] = useState<File | null>(null);
  const [style, setStyle] = useState("modern");
  const [language, setLanguage] = useState("en");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DesignResult | null>(null);
  const [error, setError] = useState("");

  const previewUrl = useMemo(() => {
    if (!file) return "";
    return URL.createObjectURL(file);
  }, [file]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFile(e.target.files?.[0] || null);
    setError("");
    setResult(null);
  };

  const handleSubmit = async () => {
    if (!file) {
      setError(
        language === "en"
          ? "Select an image first"
          : "Selecciona una imagen primero"
      );
      return;
    }

    try {
      setLoading(true);
      setError("");
      setResult(null);

      const formData = new FormData();
      formData.append("image", file);
      formData.append("style", style);
      formData.append("language", language);

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/generate`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data: ApiResponse = await res.json();

      if (!data.success || !data.result) {
        throw new Error(
          data.error ||
            (language === "en"
              ? "Error generating result"
              : "Error al generar resultado")
        );
      }

      setResult(data.result);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : language === "en"
          ? "Unexpected error"
          : "Error inesperado"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="space-y-6 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="space-y-2">
          <div className="inline-flex rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-zinc-500">
            {language === "en" ? "Configuration" : "Configuración"}
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
            {language === "en" ? "Upload a room" : "Sube una habitación"}
          </h2>
          <p className="text-sm leading-6 text-zinc-600">
            {language === "en"
              ? "Upload a real room photo, choose a style, and generate a visual proposal with clear recommendations."
              : "Carga una foto real del espacio, elige un estilo y genera una propuesta visual con recomendaciones claras."}
          </p>
        </div>

        <div className="space-y-2">
        <label
            htmlFor="room-image"
            className="block text-sm font-medium text-zinc-800"
        >
            {language === "en" ? "Image" : "Imagen"}
        </label>

        <input
            id="room-image"
            name="room-image"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
        />

        <label
            htmlFor="room-image"
            className="flex cursor-pointer items-center gap-3 rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-700 transition hover:border-zinc-400"
        >
            <span className="inline-flex rounded-xl bg-zinc-950 px-4 py-2 text-sm font-medium text-white">
            {language === "en" ? "Choose file" : "Elegir archivo"}
            </span>

            <span className="truncate text-sm text-zinc-500">
            {file
                ? file.name
                : language === "en"
                ? "No file selected"
                : "No se ha seleccionado ningún archivo"}
            </span>
        </label>
        </div>

        {previewUrl ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-zinc-800">
                {language === "en" ? "Preview" : "Vista previa"}
              </p>
              <span className="max-w-[220px] truncate rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600">
                {file?.name}
              </span>
            </div>

            <div className="relative h-[320px] w-full overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-100">
              <Image
                src={previewUrl}
                alt={
                  language === "en"
                    ? "Preview of the selected image"
                    : "Vista previa de la imagen seleccionada"
                }
                fill
                unoptimized
                className="object-cover"
              />
            </div>
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-zinc-300 bg-zinc-50 px-6 py-12 text-center">
            <div className="mx-auto max-w-md space-y-3">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-zinc-200">
                <span className="text-xl">🏠</span>
              </div>
              <h3 className="text-base font-semibold text-zinc-900">
                {language === "en"
                  ? "You have not uploaded an image yet"
                  : "Aún no has cargado una imagen"}
              </h3>
              <p className="text-sm leading-6 text-zinc-600">
                {language === "en"
                  ? "Upload a bedroom, living room, studio, or another indoor space to generate a decorative proposal."
                  : "Sube una foto de dormitorio, sala, estudio u otro espacio interior para generar una propuesta decorativa."}
              </p>
            </div>
          </div>
        )}

        <div className="space-y-2">
          <label
            htmlFor="room-style"
            className="block text-sm font-medium text-zinc-800"
          >
            {language === "en" ? "Style" : "Estilo"}
          </label>
          <select
            id="room-style"
            name="room-style"
            value={style}
            onChange={(e) => setStyle(e.target.value)}
            className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-800 outline-none transition focus:border-zinc-500"
          >
            <option value="modern">Modern</option>
            <option value="minimalist">Minimalist</option>
            <option value="luxury">Luxury</option>
            <option value="scandinavian">Scandinavian</option>
          </select>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="room-language"
            className="block text-sm font-medium text-zinc-800"
          >
            {language === "en" ? "Response language" : "Idioma de respuesta"}
          </label>
          <select
            id="room-language"
            name="room-language"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-800 outline-none transition focus:border-zinc-500"
          >
            <option value="es">Español</option>
            <option value="en">English</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className="inline-flex items-center justify-center rounded-2xl bg-zinc-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading
              ? language === "en"
                ? "Generating proposal..."
                : "Generando propuesta..."
              : language === "en"
              ? "Generate design"
              : "Generar diseño"}
          </button>

          <span className="text-sm text-zinc-500">
            {language === "en"
              ? `Style: ${styleLabels[style]} · Language: ${languageLabels[language]}`
              : `Estilo: ${styleLabels[style]} · Idioma: ${languageLabels[language]}`}
          </span>
        </div>

        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}
      </div>

      <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
        {!result ? (
          <div className="flex h-full min-h-[420px] flex-col justify-between rounded-3xl bg-gradient-to-b from-zinc-50 to-white p-6 ring-1 ring-zinc-100">
            <div className="space-y-3">
              <div className="inline-flex rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-zinc-500">
                {language === "en" ? "AI Result" : "Resultado IA"}
              </div>
              <h3 className="text-2xl font-semibold tracking-tight text-zinc-950">
                {language === "en"
                  ? "Your proposal will appear here"
                  : "Tu propuesta aparecerá aquí"}
              </h3>
              <p className="text-sm leading-7 text-zinc-600">
                {language === "en"
                  ? "Once you generate the analysis, you will see a room summary, a suggested palette, and practical recommendations to redesign the space."
                  : "Cuando generes el análisis, verás un resumen del ambiente, una paleta sugerida y recomendaciones prácticas para rediseñar el espacio."}
              </p>
            </div>

            <div className="grid gap-3 pt-8">
              <div className="rounded-2xl border border-zinc-200 bg-white p-4">
                <p className="text-sm font-medium text-zinc-800">
                  {language === "en"
                    ? "Room summary"
                    : "Resumen del ambiente"}
                </p>
                <p className="mt-2 text-sm text-zinc-500">
                  {language === "en"
                    ? "A clear description of the current space."
                    : "Descripción clara del estado actual del espacio."}
                </p>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-white p-4">
                <p className="text-sm font-medium text-zinc-800">
                  {language === "en"
                    ? "Suggested palette"
                    : "Paleta sugerida"}
                </p>
                <p className="mt-2 text-sm text-zinc-500">
                  {language === "en"
                    ? "Key colors to guide the chosen style."
                    : "Colores clave para orientar el estilo elegido."}
                </p>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-white p-4">
                <p className="text-sm font-medium text-zinc-800">
                  {language === "en"
                    ? "Recommendations"
                    : "Recomendaciones"}
                </p>
                <p className="mt-2 text-sm text-zinc-500">
                  {language === "en"
                    ? "Concrete actions to transform the room."
                    : "Acciones concretas para transformar la habitación."}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="space-y-3 border-b border-zinc-200 pb-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600">
                  {language === "en"
                    ? `Style: ${styleLabels[style]}`
                    : `Estilo: ${styleLabels[style]}`}
                </span>
                <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600">
                  {language === "en"
                    ? `Language: ${languageLabels[language]}`
                    : `Idioma: ${languageLabels[language]}`}
                </span>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                  {language === "en" ? "Analysis ready" : "Análisis listo"}
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-semibold tracking-tight text-zinc-950">
                  {result.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-zinc-600">
                  {result.summary}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-semibold uppercase tracking-[0.16em] text-zinc-500">
                {language === "en" ? "Suggested palette" : "Paleta sugerida"}
              </h4>
              <div className="flex flex-wrap gap-2">
                {result.palette.map((color) => (
                  <span
                    key={color}
                    className="rounded-full border border-zinc-300 bg-zinc-50 px-3 py-1.5 text-sm font-medium text-zinc-700"
                  >
                    {color}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-semibold uppercase tracking-[0.16em] text-zinc-500">
                {language === "en" ? "Recommendations" : "Recomendaciones"}
              </h4>
              <ul className="space-y-3">
                {result.recommendations.map((item, index) => (
                  <li
                    key={`${item}-${index}`}
                    className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-sm leading-7 text-zinc-700"
                  >
                    <span className="mb-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs font-semibold text-zinc-900 ring-1 ring-zinc-200">
                      {index + 1}
                    </span>
                    <p>{item}</p>
                  </li>
                ))}
              </ul>
            </div>

            {result.warning && (
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-800">
                {result.warning}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}