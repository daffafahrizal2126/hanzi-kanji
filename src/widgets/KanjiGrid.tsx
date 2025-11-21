import { useEffect, useRef, useState } from "react";
import { extractUniqueChars, getCssVar } from "../shared/utils";

const BASE = "/assets/animcjk/svgsJa";

function charToDecimalFilename(ch: string): string {
  const cp = ch.codePointAt(0)!;
  return `${cp}.svg`;
}

/** Pastikan root <svg> punya class "anim" (aman untuk beberapa bundel AnimCJK) */
function ensureAnimClass(svgText: string): string {
  if (/class="/i.test(svgText)) {
    return svgText.replace(/<svg\b([^>]*class=")([^"]*)"/i, '<svg $1$2 anim"');
  }
  return svgText.replace(/<svg/i, '<svg class="anim"');
}

/** Sisipkan style warna saja (tanpa mengubah durasi/kecepatan animasi) */
function injectColorStyle(
  svgText: string,
  stroke: string,
  outline: string
): string {
  const style = `<style>
  /* Warna stroke utama */
  path, line, polyline, polygon { stroke: ${stroke} !important; }
  /* Outline / frame */
  rect, .frame, .f1, .f2 { stroke: ${outline} !important; }
  </style>`;
  const withClass = ensureAnimClass(svgText);
  return withClass.replace(/(<svg[^>]*>)/i, `$1${style}`);
}

/** Clone <svg> agar timeline SMIL/CSS reset ke t=0, tanpa mengubah atribut durasi */
function restartByCloning(container: HTMLDivElement | null) {
  const oldSvg = container?.querySelector("svg") as SVGSVGElement | null;
  if (!oldSvg) return;
  const newSvg = oldSvg.cloneNode(true) as SVGSVGElement;
  oldSvg.replaceWith(newSvg);
}

function KanjiCell({ ch, theme }: { ch: string; theme: "light" | "dark" }) {
  const [svg, setSvg] = useState<string>("");
  const [rawSvg, setRawSvg] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const tileRef = useRef<HTMLDivElement | null>(null);

  const applyStyled = (raw: string) => {
    const stroke = getCssVar(
      "--kanji-stroke",
      theme === "dark" ? "#888888" : "#000000"
    );
    const outline = getCssVar("--kanji-outline", "#ffffff");
    return injectColorStyle(raw, stroke, outline);
  };

  // Ambil SVG per karakter
  useEffect(() => {
    const file = `${BASE}/${charToDecimalFilename(ch)}`;
    fetch(file)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.text();
      })
      .then((txt) => {
        setRawSvg(txt);
        setSvg(applyStyled(txt));
        setError(null);
      })
      .catch(() => {
        setSvg("");
        setError("SVG tidak ditemukan");
      });
  }, [ch]);

  // Re-apply style saat theme berubah
  useEffect(() => {
    if (rawSvg) setSvg(applyStyled(rawSvg));
  }, [theme, rawSvg]);

  // Replay saat hover/touch: clone <svg> agar timeline reset, durasi tetap bawaan file
  const handleReplay = () => {
    restartByCloning(tileRef.current);
  };

  return (
    <div className="card">
      <div
        className="tile"
        ref={tileRef}
        onMouseEnter={handleReplay}
        onTouchStart={handleReplay}
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      <div className="meta">
        <div>
          <strong>{ch}</strong>
        </div>
        {error && <div className="error">{error}</div>}
        <div className="hint">AnimCJK · SVG</div>
      </div>
    </div>
  );
}

export default function KanjiGrid({
  text,
  theme,
}: {
  text: string;
  theme: "light" | "dark";
}) {
  const chars = extractUniqueChars(text);
  return (
    <div className="grid">
      {chars.map((c) => (
        <KanjiCell key={`jp-${c}`} ch={c} theme={theme} />
      ))}
    </div>
  );
}
