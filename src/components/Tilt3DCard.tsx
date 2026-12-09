import { useRef, type PointerEvent, type ReactNode } from "react";

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  maxTiltDeg?: number;
  lightMode?: boolean;
  disabled?: boolean;
}

/**
 * Interactive 3D perspective card with cursor-tracked specular glass sheen
 * on fine pointers, flattening automatically when active media playback or reduced motion requires a planar GPU layer.
 */
export function Tilt3DCard({
  children,
  className = "",
  maxTiltDeg = 4.5,
  lightMode = false,
  disabled = false,
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (disabled || e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotY = (px - 0.5) * (maxTiltDeg * 2);
    const rotX = (0.5 - py) * (maxTiltDeg * 2);

    el.style.setProperty("--tilt-rx", `${rotX.toFixed(2)}deg`);
    el.style.setProperty("--tilt-ry", `${rotY.toFixed(2)}deg`);
    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--tilt-rx", "0deg");
    el.style.setProperty("--tilt-ry", "0deg");
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`${
        disabled ? "relative" : "card-3d-shell group relative"
      } ${lightMode ? "card-3d-light" : "card-3d-dark"} ${className}`}
    >
      {!disabled && (
        <div
          aria-hidden="true"
          className="card-3d-sheen pointer-events-none absolute inset-0 z-10 rounded-[inherit]"
        />
      )}
      {children}
    </div>
  );
}
