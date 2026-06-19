"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils/cn";
import { Maximize2, Minimize2, ZoomIn, ZoomOut, RotateCw } from "lucide-react";

export function RadioViewer({
  src,
  alt = "Radiographie",
  className,
}: {
  src: string;
  alt?: string;
  className?: string;
}) {
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  function handleZoomIn() {
    setZoom((z) => Math.min(z + 0.25, 3));
  }
  function handleZoomOut() {
    setZoom((z) => Math.max(z - 0.25, 1));
  }
  function handleRotate() {
    setRotation((r) => (r + 90) % 360);
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/10 bg-[#05080f]",
        fullscreen && "fixed inset-4 z-50 shadow-2xl",
        className,
      )}
    >
      {/* Negatoscope frame ambience */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.55)_100%)]" />

      <div className="relative h-full w-full overflow-auto">
        <div
          className="relative mx-auto flex min-h-[320px] items-center justify-center p-6 transition-transform duration-300 ease-out"
          style={{
            transform: `scale(${zoom}) rotate(${rotation}deg)`,
          }}
        >
          <Image
            src={src}
            alt={alt}
            width={800}
            height={800}
            className="max-h-[60vh] w-auto select-none object-contain brightness-110 contrast-125 grayscale"
            draggable={false}
          />
        </div>
      </div>

      {/* Toolbar */}
      <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/10 bg-ink-2/90 px-2 py-1.5 backdrop-blur">
        <ViewerButton onClick={handleZoomOut} label="Réduire">
          <ZoomOut className="size-4" />
        </ViewerButton>
        <span className="w-10 text-center font-mono text-xs text-steel">
          {Math.round(zoom * 100)}%
        </span>
        <ViewerButton onClick={handleZoomIn} label="Agrandir">
          <ZoomIn className="size-4" />
        </ViewerButton>
        <div className="mx-1 h-5 w-px bg-white/10" />
        <ViewerButton onClick={handleRotate} label="Pivoter">
          <RotateCw className="size-4" />
        </ViewerButton>
        <ViewerButton
          onClick={() => setFullscreen((f) => !f)}
          label={fullscreen ? "Réduire" : "Plein écran"}
        >
          {fullscreen ? (
            <Minimize2 className="size-4" />
          ) : (
            <Maximize2 className="size-4" />
          )}
        </ViewerButton>
      </div>

      <div className="absolute top-3 left-3 z-20 font-mono text-[10px] uppercase tracking-widest text-cyan-trace/70">
        Imagerie · Fenêtrage standard
      </div>
    </div>
  );
}

function ViewerButton({
  children,
  onClick,
  label,
}: {
  children: React.ReactNode;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="inline-flex size-8 items-center justify-center rounded-full text-steel transition-colors hover:bg-white/[0.06] hover:text-paper"
    >
      {children}
    </button>
  );
}
