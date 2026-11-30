import React from 'react'
import { motion } from 'framer-motion'

const EngineeringSketchBackground = () => {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Full-Viewport Linked Colored-Pencil Zigzag & Complexity Canvas */}
      <svg
        className="w-full h-full opacity-[0.24] dark:opacity-[0.28]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {/* 1. Continuous Cross-Canvas Zigzag Connector (Top-Left Neural Net -> Top-Right Gradient Descent) */}
        <motion.path
          d="M 235 160 L 310 140 L 365 178 L 430 132 L 495 175 L 560 138 L 635 168 L 710 130 L 785 166 L 860 135 L 935 168 L 1010 132 L 1085 162 L 1160 142"
          stroke="#D97706"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="6 4"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 0.9 }}
          transition={{ duration: 2.8, ease: 'easeInOut' }}
        />

        {/* 2. Flowing Teal Zigzag Link (Left Margin -> Center-Right Complexity Curve) */}
        <motion.path
          d="M 80 430 L 130 402 L 180 448 L 235 404 L 290 446 L 345 408 L 400 444"
          stroke="#0D9488"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.4, delay: 0.3, ease: 'easeInOut' }}
        />

        {/* 3. Coral Zigzag Link (Bottom-Left Graph -> Bottom-Right Decision Boundary) */}
        <motion.path
          d="M 270 760 L 350 732 L 420 778 L 500 735 L 580 775 L 660 738 L 740 772 L 820 736 L 900 770 L 980 738 L 1060 766 L 1140 742"
          stroke="#E11D48"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="5 5"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 0.85 }}
          transition={{ duration: 3, delay: 0.4, ease: 'easeInOut' }}
        />

        {/* 4. Vertical Blueprint Zigzag Spine (Top-Right -> Bottom-Right) */}
        <motion.path
          d="M 1345 270 L 1368 320 L 1324 375 L 1368 430 L 1326 485 L 1366 540 L 1328 595 L 1352 645"
          stroke="#2563EB"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="4 4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.8, delay: 0.5, ease: 'easeInOut' }}
        />

        {/* TOP-LEFT: Neural Network (y = σ(Wx + b)) */}
        <g transform="translate(28, 74)">
          <text x="10" y="16" className="fill-slate-700 dark:fill-slate-300 font-mono text-[11px] tracking-wider">
            NEURAL NET · y = σ(Wx + b)
          </text>
          {[55, 100, 145].map((y1) =>
            [70, 130].map((y2, j) => (
              <motion.line
                key={`${y1}-${y2}`}
                x1="40"
                y1={y1}
                x2="120"
                y2={y2}
                stroke={j === 0 ? '#2563EB' : '#0D9488'}
                strokeWidth="1.2"
                strokeDasharray="3 3"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.6, delay: 0.2 }}
              />
            ))
          )}
          {[70, 130].map((y1) => (
            <motion.line
              key={`out-${y1}`}
              x1="120"
              y1={y1}
              x2="195"
              y2="100"
              stroke="#E11D48"
              strokeWidth="1.3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.6, delay: 0.4 }}
            />
          ))}
          {[55, 100, 145].map((cy, i) => (
            <motion.circle
              key={`in-${i}`}
              cx="40"
              cy={cy}
              r="7.5"
              stroke="#2563EB"
              strokeWidth="1.6"
              fill="var(--paper-bg)"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 3.5, repeat: Infinity, delay: i * 0.35 }}
            />
          ))}
          {[70, 130].map((cy, i) => (
            <motion.circle
              key={`hid-${i}`}
              cx="120"
              cy={cy}
              r="8.5"
              stroke="#0D9488"
              strokeWidth="1.6"
              fill="var(--paper-bg)"
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}
            />
          ))}
          <motion.circle
            cx="195"
            cy="100"
            r="9.5"
            stroke="#E11D48"
            strokeWidth="1.7"
            fill="var(--paper-bg)"
            animate={{ scale: [1, 1.14, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        </g>

        {/* TOP-RIGHT: Gradient Descent Zigzag Optimization */}
        <g transform="translate(1165, 70)">
          <text x="10" y="16" className="fill-slate-700 dark:fill-slate-300 font-mono text-[11px] tracking-wider">
            GRADIENT DESCENT · θ ← θ - α∇L(θ)
          </text>
          <path d="M 24 38 L 24 165 L 225 165" stroke="#475569" strokeWidth="1.4" strokeLinecap="round" />
          <motion.path
            d="M 40 46 Q 125 198 210 46"
            stroke="#2563EB"
            strokeWidth="1.6"
            strokeDasharray="4 3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2 }}
          />
          <motion.path
            d="M 48 60 L 178 98 L 72 118 L 154 134 L 106 144 L 125 148"
            stroke="#E11D48"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 2.2, ease: 'easeInOut' }}
          />
          <circle cx="125" cy="148" r="4.5" fill="#0D9488" />
          <text x="98" y="182" className="fill-slate-600 dark:fill-slate-400 font-mono text-[10px]">
            global min L(θ*)
          </text>
        </g>

        {/* MIDDLE-RIGHT: Big-O Time Complexity Curves */}
        <g transform="translate(1090, 360)">
          <text x="10" y="16" className="fill-slate-700 dark:fill-slate-300 font-mono text-[11px] tracking-wider">
            COMPLEXITY · O(1) &lt; O(log n) &lt; O(n²)
          </text>
          <path d="M 24 34 L 24 155 L 210 155" stroke="#475569" strokeWidth="1.3" strokeLinecap="round" />
          {/* O(n^2) */}
          <motion.path
            d="M 26 152 Q 80 142 115 40"
            stroke="#E11D48"
            strokeWidth="1.6"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2 }}
          />
          {/* O(n log n) */}
          <motion.path
            d="M 26 152 Q 110 120 185 52"
            stroke="#D97706"
            strokeWidth="1.6"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.2 }}
          />
          {/* O(log n) */}
          <motion.path
            d="M 26 152 Q 65 112 195 104"
            stroke="#0D9488"
            strokeWidth="1.6"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.4 }}
          />
          <text x="122" y="45" className="fill-slate-600 dark:fill-slate-400 font-mono text-[9px]">O(n²)</text>
          <text x="188" y="56" className="fill-slate-600 dark:fill-slate-400 font-mono text-[9px]">O(n log n)</text>
          <text x="172" y="96" className="fill-slate-600 dark:fill-slate-400 font-mono text-[9px]">O(log n)</text>
        </g>

        {/* BOTTOM-LEFT: Graph / Tree Problem Solving */}
        <g transform="translate(36, 650)">
          <text x="12" y="16" className="fill-slate-700 dark:fill-slate-300 font-mono text-[11px] tracking-wider">
            GRAPH / TREE · BFS · DFS · O(V + E)
          </text>
          <motion.path
            d="M 115 40 L 65 90 L 40 140 M 65 90 L 90 140 M 115 40 L 165 90 L 140 140 M 165 90 L 190 140"
            stroke="#475569"
            strokeWidth="1.4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.2 }}
          />
          {[
            { cx: 115, cy: 40, c: '#2563EB' },
            { cx: 65, cy: 90, c: '#0D9488' },
            { cx: 165, cy: 90, c: '#D97706' },
            { cx: 40, cy: 140, c: '#475569' },
            { cx: 90, cy: 140, c: '#E11D48' },
            { cx: 140, cy: 140, c: '#2563EB' },
            { cx: 190, cy: 140, c: '#0D9488' },
          ].map((node, idx) => (
            <circle
              key={idx}
              cx={node.cx}
              cy={node.cy}
              r="7.5"
              stroke={node.c}
              strokeWidth="1.6"
              fill="var(--paper-bg)"
            />
          ))}
        </g>

        {/* BOTTOM-RIGHT: Decision Boundary & Clusters */}
        <g transform="translate(1150, 645)">
          <text x="12" y="16" className="fill-slate-700 dark:fill-slate-300 font-mono text-[11px] tracking-wider">
            CLASSIFIER · wᵀx + b = 0
          </text>
          <motion.path
            d="M 32 160 Q 95 115 130 100 T 225 40"
            stroke="#2563EB"
            strokeWidth="1.8"
            strokeDasharray="5 4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2 }}
          />
          {[
            [52, 65],
            [72, 50],
            [88, 78],
            [58, 95],
          ].map(([cx, cy], i) => (
            <circle key={`a-${i}`} cx={cx} cy={cy} r="4.5" stroke="#E11D48" strokeWidth="1.6" fill="var(--paper-bg)" />
          ))}
          {[
            [162, 140],
            [188, 120],
            [202, 150],
            [148, 160],
          ].map(([cx, cy], i) => (
            <rect
              key={`b-${i}`}
              x={cx - 4}
              y={cy - 4}
              width="8"
              height="8"
              rx="1.5"
              stroke="#0D9488"
              strokeWidth="1.6"
              fill="var(--paper-bg)"
            />
          ))}
        </g>
      </svg>
    </div>
  )
}

export default EngineeringSketchBackground
