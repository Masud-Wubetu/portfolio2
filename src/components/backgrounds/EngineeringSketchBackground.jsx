import React from 'react'
import { motion } from 'framer-motion'

// Generate a smooth sine or cosine SVG path across [x0, x1]
const buildWavePath = ({
  x0 = -40,
  x1 = 1480,
  yBase = 450,
  amplitude = 42,
  cycles = 3,
  phase = 0,
  fn = 'sin',
  steps = 100,
}) => {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = x0 + (x1 - x0) * t;
    const angle = t * cycles * Math.PI * 2 + phase;
    const val = fn === 'cos' ? Math.cos(angle) : Math.sin(angle);
    const y = yBase + val * amplitude;
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
};

const RIBBON_COLORS = [
  '#2563EB', // Blueprint blue
  '#0D9488', // Teal
  '#D97706', // Amber
  '#E11D48', // Coral
  '#6366F1', // Indigo
  '#0284C7', // Sky
  '#10B981', // Emerald
];

const EngineeringSketchBackground = () => {
  const strands = RIBBON_COLORS.map((color, idx) => ({
    color,
    d: buildWavePath({
      x0: -40,
      x1: 1480,
      yBase: 450 + (idx - 3) * 8,
      amplitude: 42,
      cycles: 3,
      phase: idx * 0.22,
      fn: idx % 2 === 0 ? 'sin' : 'cos',
    }),
    duration: 5.5 + (idx % 4) * 0.7,
    delay: idx * 0.3,
  }));

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
      aria-hidden="true"
    >
      <svg
        className="w-full h-full opacity-[0.22] dark:opacity-[0.26]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {/* Single Clean Multi-Strand Sine/Cosine Ribbon */}
        {strands.map((strand, i) => (
          <g key={i}>
            <path
              d={strand.d}
              stroke={strand.color}
              strokeWidth="1.2"
              strokeOpacity="0.35"
              strokeLinecap="round"
            />
            <motion.path
              d={strand.d}
              stroke={strand.color}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeDasharray="44 260"
              initial={{ strokeDashoffset: 0 }}
              animate={{ strokeDashoffset: -304 }}
              transition={{
                duration: strand.duration,
                repeat: Infinity,
                ease: 'linear',
                delay: strand.delay,
              }}
            />
          </g>
        ))}

        {/* Single Subtle Complexity Annotation */}
        <text
          x="72"
          y="392"
          className="fill-slate-600 dark:fill-slate-400 font-mono text-[11px] tracking-widest uppercase"
        >
          O(1) · O(log n) · O(n log n) · θ ← θ - α∇L(θ)
        </text>
      </svg>
    </div>
  )
}

export default EngineeringSketchBackground
