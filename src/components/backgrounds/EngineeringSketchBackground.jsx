import React from 'react'
import { motion } from 'framer-motion'

const EngineeringSketchBackground = () => {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Top-Left: Neural Network & Zigzag Signal */}
      <motion.svg
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="absolute top-20 left-4 md:left-10 w-64 h-64 opacity-[0.22]"
        viewBox="0 0 260 260"
        fill="none"
      >
        <text x="14" y="22" className="fill-slate-700 dark:fill-slate-300 font-mono text-[10px] tracking-wider">
          NEURAL NET · y = σ(Wx + b)
        </text>

        {/* Zigzag pencil accent */}
        <motion.path
          d="M 14 38 L 28 32 L 42 40 L 56 32 L 70 40 L 84 32 L 98 38"
          stroke="#D97706"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: 'easeInOut' }}
        />

        {/* Connections */}
        {[70, 120, 170].map((y1) =>
          [85, 145].map((y2, j) => (
            <motion.line
              key={`${y1}-${y2}`}
              x1="45"
              y1={y1}
              x2="130"
              y2={y2}
              stroke={j === 0 ? '#2563EB' : '#0D9488'}
              strokeWidth="1.1"
              strokeDasharray="3 3"
              initial={{ pathLength: 0, opacity: 0.3 }}
              animate={{ pathLength: 1, opacity: 0.8 }}
              transition={{ duration: 1.8, delay: 0.2 }}
            />
          ))
        )}
        {[85, 145].map((y1) => (
          <motion.line
            key={`out-${y1}`}
            x1="130"
            y1={y1}
            x2="210"
            y2="115"
            stroke="#E11D48"
            strokeWidth="1.2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.8, delay: 0.5 }}
          />
        ))}

        {/* Input Nodes */}
        {[70, 120, 170].map((cy, i) => (
          <motion.circle
            key={`in-${i}`}
            cx="45"
            cy={cy}
            r="8"
            stroke="#2563EB"
            strokeWidth="1.5"
            fill="var(--paper-bg)"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 3.5, repeat: Infinity, delay: i * 0.4 }}
          />
        ))}

        {/* Hidden Nodes */}
        {[85, 145].map((cy, i) => (
          <motion.circle
            key={`hid-${i}`}
            cx="130"
            cy={cy}
            r="9"
            stroke="#0D9488"
            strokeWidth="1.5"
            fill="var(--paper-bg)"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 4, repeat: Infinity, delay: i * 0.6 }}
          />
        ))}

        {/* Output Node */}
        <motion.circle
          cx="210"
          cy="115"
          r="10"
          stroke="#E11D48"
          strokeWidth="1.6"
          fill="var(--paper-bg)"
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </motion.svg>

      {/* Top-Right: Gradient Descent Zigzag Optimization */}
      <motion.svg
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.2 }}
        className="absolute top-24 right-4 md:right-12 w-64 h-56 opacity-[0.22]"
        viewBox="0 0 260 220"
        fill="none"
      >
        <text x="16" y="22" className="fill-slate-700 dark:fill-slate-300 font-mono text-[10px] tracking-wider">
          GRADIENT DESCENT · θ ← θ - α∇L(θ)
        </text>

        {/* Axes */}
        <path d="M 30 45 L 30 180 L 235 180" stroke="#475569" strokeWidth="1.3" strokeLinecap="round" />

        {/* Loss Parabola */}
        <motion.path
          d="M 45 55 Q 130 215 220 55"
          stroke="#2563EB"
          strokeWidth="1.6"
          strokeDasharray="4 3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: 'easeOut' }}
        />

        {/* Zigzag Optimization Path */}
        <motion.path
          d="M 55 70 L 185 110 L 80 130 L 160 148 L 112 158 L 132 162"
          stroke="#E11D48"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
        />

        <circle cx="132" cy="162" r="4" fill="#0D9488" />
        <text x="115" y="198" className="fill-slate-600 dark:fill-slate-400 font-mono text-[9px]">
          global min L(θ*)
        </text>
      </motion.svg>

      {/* Middle-Left: Colored Pencil Zigzag Wave */}
      <motion.svg
        className="hidden lg:block absolute top-[46%] left-6 w-48 h-28 opacity-[0.18]"
        viewBox="0 0 200 100"
        fill="none"
      >
        <motion.path
          d="M 10 30 L 28 12 L 46 30 L 64 12 L 82 30 L 100 12 L 118 30 L 136 12 L 154 30"
          stroke="#0D9488"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ x: [0, 6, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M 18 58 L 36 42 L 54 58 L 72 42 L 90 58 L 108 42 L 126 58 L 144 42"
          stroke="#D97706"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ x: [0, -6, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
        <text x="12" y="84" className="fill-slate-600 dark:fill-slate-400 font-mono text-[9px]">
          COMPLEXITY · O(n log n)
        </text>
      </motion.svg>

      {/* Bottom-Left: Tree / Graph Problem Solving */}
      <motion.svg
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.3 }}
        className="hidden md:block absolute bottom-16 left-8 w-60 h-52 opacity-[0.2]"
        viewBox="0 0 240 200"
        fill="none"
      >
        <text x="14" y="20" className="fill-slate-700 dark:fill-slate-300 font-mono text-[10px] tracking-wider">
          GRAPH / TREE · BFS · DFS
        </text>

        <motion.path
          d="M 120 45 L 70 95 L 45 145 M 70 95 L 95 145 M 120 45 L 170 95 L 145 145 M 170 95 L 195 145"
          stroke="#475569"
          strokeWidth="1.3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2 }}
        />

        {[
          { cx: 120, cy: 45, c: '#2563EB' },
          { cx: 70, cy: 95, c: '#0D9488' },
          { cx: 170, cy: 95, c: '#D97706' },
          { cx: 45, cy: 145, c: '#475569' },
          { cx: 95, cy: 145, c: '#E11D48' },
          { cx: 145, cy: 145, c: '#2563EB' },
          { cx: 195, cy: 145, c: '#0D9488' },
        ].map((node, idx) => (
          <circle
            key={idx}
            cx={node.cx}
            cy={node.cy}
            r="7"
            stroke={node.c}
            strokeWidth="1.6"
            fill="var(--paper-bg)"
          />
        ))}
      </motion.svg>

      {/* Bottom-Right: Decision Boundary & Zigzag */}
      <motion.svg
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.4 }}
        className="hidden md:block absolute bottom-16 right-8 w-64 h-52 opacity-[0.2]"
        viewBox="0 0 260 210"
        fill="none"
      >
        <text x="14" y="20" className="fill-slate-700 dark:fill-slate-300 font-mono text-[10px] tracking-wider">
          CLASSIFIER · wᵀx + b = 0
        </text>

        {/* Zigzag separating boundary */}
        <motion.path
          d="M 35 165 Q 95 120 130 105 T 225 45"
          stroke="#2563EB"
          strokeWidth="1.8"
          strokeDasharray="5 4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2 }}
        />

        {/* Cluster A (coral) */}
        {[
          [55, 70],
          [75, 55],
          [90, 82],
          [60, 100],
        ].map(([cx, cy], i) => (
          <circle key={`a-${i}`} cx={cx} cy={cy} r="4.5" stroke="#E11D48" strokeWidth="1.5" fill="var(--paper-bg)" />
        ))}

        {/* Cluster B (teal) */}
        {[
          [165, 145],
          [190, 125],
          [205, 155],
          [150, 165],
        ].map(([cx, cy], i) => (
          <rect
            key={`b-${i}`}
            x={cx - 4}
            y={cy - 4}
            width="8"
            height="8"
            rx="1.5"
            stroke="#0D9488"
            strokeWidth="1.5"
            fill="var(--paper-bg)"
          />
        ))}

        {/* Colored pencil zigzag footer */}
        <motion.path
          d="M 30 190 L 45 182 L 60 190 L 75 182 L 90 190 L 105 182 L 120 190"
          stroke="#D97706"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.svg>
    </div>
  )
}

export default EngineeringSketchBackground

