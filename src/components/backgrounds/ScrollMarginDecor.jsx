import React from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const leftMarkers = [
  { top: '18%', label: '01 · ABOUT', color: '#2563EB', shape: 'circle' },
  { top: '34%', label: '02 · EXP', color: '#0D9488', shape: 'square' },
  { top: '50%', label: '03 · STACK', color: '#D97706', shape: 'diamond' },
  { top: '66%', label: '04 · WORK', color: '#E11D48', shape: 'circle' },
  { top: '82%', label: '05 · BLOG', color: '#6366F1', shape: 'square' },
];

const rightMarkers = [
  { top: '22%', label: 'SYS // ARCH', color: '#0D9488', symbol: '+' },
  { top: '38%', label: 'ML // NET', color: '#2563EB', symbol: '◇' },
  { top: '54%', label: 'API // GO', color: '#E11D48', symbol: '○' },
  { top: '70%', label: 'UI // TS', color: '#D97706', symbol: '□' },
  { top: '86%', label: 'LOG // DEV', color: '#6366F1', symbol: '+' },
];

const ScrollMarginDecor = () => {
  const { scrollYProgress } = useScroll();

  // Left and right rails move smoothly together with scroll
  const leftY = useTransform(scrollYProgress, [0, 1], [60, -140]);
  const rightY = useTransform(scrollYProgress, [0, 1], [-60, 140]);
  const leftX = useTransform(scrollYProgress, [0, 0.5, 1], [-12, 10, -8]);
  const rightX = useTransform(scrollYProgress, [0, 0.5, 1], [12, -10, 8]);
  const rotateSlow = useTransform(scrollYProgress, [0, 1], [0, 180]);

  return (
    <div
      className="hidden lg:block fixed inset-0 z-20 pointer-events-none overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Left Margin Rail */}
      <motion.div
        style={{ y: leftY, x: leftX }}
        className="absolute left-3 xl:left-5 top-0 bottom-0 w-28"
      >
        <div className="absolute left-3 top-20 bottom-20 w-[1px] border-l border-dashed border-slate-900/20 dark:border-white/20" />

        {leftMarkers.map((item) => (
          <div
            key={item.label}
            style={{ top: item.top }}
            className="absolute left-0 flex items-center gap-2"
          >
            <motion.span
              style={{
                rotate: item.shape === 'diamond' ? rotateSlow : 0,
                borderColor: item.color,
              }}
              className={`w-3.5 h-3.5 border-2 bg-[#EFECE6] dark:bg-[#0B0F17] shrink-0 shadow-2xs ${
                item.shape === 'circle'
                  ? 'rounded-full'
                  : item.shape === 'diamond'
                  ? 'rounded-[2px] rotate-45'
                  : 'rounded-[2px]'
              }`}
            />
            <span className="text-[10px] font-mono font-medium tracking-widest text-slate-600/85 dark:text-slate-300/85 whitespace-nowrap">
              {item.label}
            </span>
          </div>
        ))}
      </motion.div>

      {/* Right Margin Rail */}
      <motion.div
        style={{ y: rightY, x: rightX }}
        className="absolute right-3 xl:right-5 top-0 bottom-0 w-28"
      >
        <div className="absolute right-3 top-20 bottom-20 w-[1px] border-r border-dashed border-slate-900/20 dark:border-white/20" />

        {rightMarkers.map((item) => (
          <div
            key={item.label}
            style={{ top: item.top }}
            className="absolute right-0 flex items-center justify-end gap-2"
          >
            <span className="text-[10px] font-mono font-medium tracking-widest text-slate-600/85 dark:text-slate-300/85 whitespace-nowrap">
              {item.label}
            </span>
            <motion.span
              style={{ color: item.color, rotate: rotateSlow }}
              className="w-5 h-5 rounded-md border border-slate-900/20 dark:border-white/20 bg-white/90 dark:bg-slate-900/90 flex items-center justify-center text-[11px] font-mono font-semibold shrink-0 shadow-2xs"
            >
              {item.symbol}
            </motion.span>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export default ScrollMarginDecor

