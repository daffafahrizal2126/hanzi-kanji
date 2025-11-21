import { useEffect, useRef, useState } from "react";
import HanziWriter from "hanzi-writer";
import { extractUniqueChars, getCssVar } from "../shared/utils";

const DATA_BASE = "/assets/hanzi-data";

function HanziCell({ ch, theme }: { ch: string; theme: "light" | "dark" }) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const writerRef = useRef<HanziWriter | null>(null);
  const [strokes, setStrokes] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    if (writerRef.current) {
      try {
        writerRef.current.pauseAnimation();
      } catch {}
      container.innerHTML = "";
      writerRef.current = null;
    }

    setError(null);
    setStrokes(null);

    const strokeColor = getCssVar(
      "--hanzi-stroke",
      theme === "dark" ? "#888888" : "#000000"
    );
    const outlineColor = getCssVar("--hanzi-outline", "#ffffff");

    const charDataLoader = (
      char: string,
      onComplete: (d: any) => void,
      onError: (e: any) => void
    ) => {
      const url = `${DATA_BASE}/${encodeURIComponent(char)}.json`;
      fetch(url)
        .then((r) => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          return r.json();
        })
        .then((d) => {
          onComplete(d);
          if (Array.isArray(d.strokes)) setStrokes(d.strokes.length);
        })
        .catch((e) => onError(e));
    };

    const w = HanziWriter.create(container, ch, {
      width: 120,
      height: 120,
      padding: 4,
      showOutline: true,
      showCharacter: true,
      strokeColor,
      outlineColor,
      radicalColor: strokeColor,
      strokeAnimationSpeed: 1,
      delayBetweenStrokes: 150,
      charDataLoader,
      onLoadCharDataError: () => setError("Data tidak tersedia"),
    });

    writerRef.current = w;
    w.animateCharacter();

    return () => {
      try {
        writerRef.current?.pauseAnimation();
      } catch {}
      if (container) container.innerHTML = "";
      writerRef.current = null;
    };
  }, [ch, theme]);

  const handleHover = () => {
    const w = writerRef.current;
    if (!w) return;
    try {
      w.pauseAnimation();
      w.hideCharacter();
      w.showCharacter();
      w.animateCharacter();
    } catch {}
  };

  return (
    <div className="card">
      <div className="tile" ref={mountRef} onMouseEnter={handleHover} />
      <div className="meta">
        <div>
          <strong>{ch}</strong>
          {strokes != null ? ` · ${strokes} goresan` : ""}
        </div>
        {error && <div className="error">{error}</div>}
      </div>
    </div>
  );
}

export default function HanziGrid({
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
        <HanziCell key={`cn-${c}`} ch={c} theme={theme} />
      ))}
    </div>
  );
}
