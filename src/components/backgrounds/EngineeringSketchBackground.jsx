import React from 'react'
import { motion } from 'framer-motion'

// Generate a smooth sine or cosine SVG path across [x0, x1]
const buildWavePath = ({
  x0 = 0,
  x1 = 1440,
  yBase = 160,
  amplitude = 26,
  cycles = 5,
  phase = 0,
  fn = 'sin',
  steps = 90,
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

// Generate a vertical smooth sine/cosine wave along [y0, y1]
const buildVerticalWavePath = ({
  y0 = 0,
  y1 = 900,
  xBase = 1320,
  amplitude = 22,
  cycles = 4,
  phase = 0,
  fn = 'sin',
  steps = 70,
}) => {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const y = y0 + (y1 - y0) * t;
    const angle = t * cycles * Math.PI * 2 + phase;
    const val = fn === 'cos' ? Math.cos(angle) : Math.sin(angle);
    const x = xBase + val * amplitude;
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
};

const TOP_PIPE_COLORS = ['#2563EB', '#0D9488', '#D97706', '#E11D48', '#6366F1', '#0284C7', '#10B981', '#F59E0B', '#EC4899'];
const MID_PIPE_COLORS = ['#0D9488', '#2563EB', '#8B5CF6', '#D97706', '#E11D48', '#06B6D4', '#6366F1', '#14B8A6', '#F97316', '#3B82F6'];
const BOT_PIPE_COLORS = ['#E11D48', '#D97706', '#2563EB', '#0D9488', '#EC4899', '#8B5CF6', '#0284C7', '#10B981', '#F59E0B'];
const VERT_PIPE_COLORS = ['#2563EB', '#0D9488', '#D97706', '#E11D48', '#6366F1', '#06B6D4'];

const EngineeringSketchBackground = () => {
  // Top wide sine+cosine pipe (links Neural Net -> Gradient Descent)
  const topPipePaths = TOP_PIPE_COLORS.map((color, idx) => ({
    color,
    d: buildWavePath({
      x0: 205,
      x1: 1205,
      yBase: 142 + (idx - 4) * 5.5,
      amplitude: 25,
      cycles: 4.5,
      phase: idx * 0.18,
      fn: idx % 2 === 0 ? 'sin' : 'cos',
    }),
    duration: 3.8 + (idx % 4) * 0.55,
    delay: idx * 0.22,
  }));

  // Mid wide sine/cosine wave pipe
  const midPipePaths = MID_PIPE_COLORS.map((color, idx) => ({
    color,
    d: buildWavePath({
      x0: -20,
      x1: 1460,
      yBase: 455 + (idx - 4.5) * 6,
      amplitude: 34,
      cycles: 3.5,
      phase: idx * 0.2,
      fn: idx % 2 === 0 ? 'cos' : 'sin',
    }),
    duration: 4.4 + (idx % 5) * 0.55,
    delay: idx * 0.25,
  }));

  // Bottom wide sine+cosine pipe (links Graph -> Decision Boundary)
  const bottomPipePaths = BOT_PIPE_COLORS.map((color, idx) => ({
    color,
    d: buildWavePath({
      x0: 215,
      x1: 1185,
      yBase: 760 + (idx - 4) * 5.5,
      amplitude: 22,
      cycles: 5,
      phase: idx * 0.16,
      fn: idx % 2 === 0 ? 'sin' : 'cos',
    }),
    duration: 4.0 + (idx % 4) * 0.5,
    delay: idx * 0.2,
  }));

  // Right vertical wave pipe
  const verticalPipePaths = VERT_PIPE_COLORS.map((color, idx) => ({
    color,
    d: buildVerticalWavePath({
      y0: 235,
      y1: 655,
      xBase: 1345 + (idx - 2.5) * 6,
      amplitude: 18,
      cycles: 3,
      phase: idx * 0.22,
      fn: idx % 2 === 0 ? 'sin' : 'cos',
    }),
    duration: 3.6 + (idx % 3) * 0.65,
    delay: idx * 0.25,
  }));

  // Left vertical wave pipe (links Neural Net -> Graph)
  const leftVerticalPipePaths = VERT_PIPE_COLORS.map((color, idx) => ({
    color,
    d: buildVerticalWavePath({
      y0: 245,
      y1: 645,
      xBase: 95 + (idx - 2.5) * 6,
      amplitude: 16,
      cycles: 3,
      phase: idx * 0.22 + 0.5,
      fn: idx % 2 === 0 ? 'cos' : 'sin',
    }),
    duration: 3.8 + (idx % 3) * 0.6,
    delay: idx * 0.2,
  }));

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
      aria-hidden="true"
    >
      <svg
        className="w-full h-full opacity-[0.25] dark:opacity-[0.3]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {/* 1. Top Wide Sine/Cosine Pipe + Animated Flashing Pulses */}
        {topPipePaths.map((strand, i) => (
          <g key={`top-pipe-${i}`}>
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
              strokeDasharray="36 220"
              initial={{ strokeDashoffset: 0 }}
              animate={{ strokeDashoffset: -256 }}
              transition={{
                duration: strand.duration,
                repeat: Infinity,
                ease: 'linear',
                delay: strand.delay,
              }}
            />
          </g>
        ))}

        {/* 2. Mid Wide Sine/Cosine Pipe + Flashing Pulses */}
        {midPipePaths.map((strand, i) => (
          <g key={`mid-pipe-${i}`}>
            <path
              d={strand.d}
              stroke={strand.color}
              strokeWidth="1.1"
              strokeOpacity="0.28"
              strokeLinecap="round"
            />
            <motion.path
              d={strand.d}
              stroke={strand.color}
              strokeWidth="2.2"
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

        {/* 3. Bottom Wide Sine/Cosine Pipe + Flashing Pulses */}
        {bottomPipePaths.map((strand, i) => (
          <g key={`bot-pipe-${i}`}>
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
              strokeDasharray="32 210"
              initial={{ strokeDashoffset: 0 }}
              animate={{ strokeDashoffset: 242 }}
              transition={{
                duration: strand.duration,
                repeat: Infinity,
                ease: 'linear',
                delay: strand.delay,
              }}
            />
          </g>
        ))}

        {/* 4. Right Vertical Sine/Cosine Pipe + Flashing Pulses */}
        {verticalPipePaths.map((strand, i) => (
          <g key={`vert-pipe-${i}`}>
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
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeDasharray="28 160"
              initial={{ strokeDashoffset: 0 }}
              animate={{ strokeDashoffset: -188 }}
              transition={{
                duration: strand.duration,
                repeat: Infinity,
                ease: 'linear',
                delay: strand.delay,
              }}
            />
          </g>
        ))}

        {/* 5. Left Vertical Sine/Cosine Pipe + Flashing Pulses */}
        {leftVerticalPipePaths.map((strand, i) => (
          <g key={`left-vert-pipe-${i}`}>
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
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeDasharray="28 160"
              initial={{ strokeDashoffset: 0 }}
              animate={{ strokeDashoffset: 188 }}
              transition={{
                duration: strand.duration,
                repeat: Infinity,
                ease: 'linear',
                delay: strand.delay,
              }}
            />
          </g>
        ))}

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

        {/* TOP-RIGHT: Gradient Descent Optimization */}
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
            d="M 48 60 Q 115 80 178 98 T 72 118 T 154 134 T 125 148"
            stroke="#E11D48"
            strokeWidth="1.9"
            strokeLinecap="round"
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
          <motion.path
            d="M 26 152 Q 80 142 115 40"
            stroke="#E11D48"
            strokeWidth="1.6"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2 }}
          />
          <motion.path
            d="M 26 152 Q 110 120 185 52"
            stroke="#D97706"
            strokeWidth="1.6"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.2 }}
          />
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
