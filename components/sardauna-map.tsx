"use client";

import { useState } from "react";
import { TARABA_LGAS, MAP_WIDTH, MAP_HEIGHT } from "@/lib/taraba-map";

const SARDAUNA_KEY = "sardauna";

/**
 * Full map of Taraba State with Sardauna LGA (Mambilla Plateau) highlighted;
 * the other 15 LGAs are dimmed as geographic context. Colors adapt to light
 * and dark themes via CSS variables set in globals.css.
 * Geometry: geoBoundaries gbOpen NGA ADM2 (CC BY 4.0) — see lib/taraba-map.ts.
 */
export function SardaunaMap() {
  const [hover, setHover] = useState(false);
  const sardauna = TARABA_LGAS.find((s) => s.key === SARDAUNA_KEY);

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
        className="mx-auto h-auto w-full max-h-[500px] drop-shadow-sm"
        role="img"
        aria-label="Map of Taraba State highlighting Sardauna Local Government Area on the Mambilla Plateau"
      >
        <defs>
          <linearGradient id="sardaunaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2dd4bf" />
            <stop offset="100%" stopColor="#0d9488" />
          </linearGradient>
        </defs>

        {/* context LGAs */}
        {TARABA_LGAS.filter((s) => s.key !== SARDAUNA_KEY).map((s) => (
          <path
            key={s.key}
            d={s.d}
            strokeWidth={1.25}
            style={{
              fill: "var(--map-context-fill)",
              stroke: "var(--map-context-stroke)",
            }}
          />
        ))}

        {/* highlighted Sardauna */}
        {sardauna && (
          <path
            d={sardauna.d}
            fill="url(#sardaunaFill)"
            stroke="#ffffff"
            strokeWidth={2.5}
            className="cursor-pointer transition-[filter] duration-200"
            style={{ filter: hover ? "brightness(1.08)" : "none" }}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          />
        )}

        {/* marker + label on Sardauna */}
        {sardauna && (
          <g pointerEvents="none">
            <circle cx={sardauna.cx} cy={sardauna.cy} r={7} fill="#ffffff" />
            <circle cx={sardauna.cx} cy={sardauna.cy} r={3.5} fill="#0f766e" />
            <text
              x={sardauna.cx}
              y={sardauna.cy - 16}
              textAnchor="middle"
              fontSize={26}
              fontWeight={800}
              style={{
                fill: "var(--map-label-fill)",
                paintOrder: "stroke",
                stroke: "var(--map-label-halo)",
                strokeWidth: 5,
              }}
            >
              Sardauna
            </text>
          </g>
        )}
      </svg>

      <p className="mt-3 text-center text-xs font-medium text-gray-400 dark:text-gray-500">
        Sardauna Local Government Area · Mambilla Plateau · Taraba State
      </p>
    </div>
  );
}
