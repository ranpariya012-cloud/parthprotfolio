import { motion } from 'framer-motion';

const LINE_POINTS = '12,118 58,96 104,104 150,70 196,78 242,46 288,54 334,24';
const BAR_HEIGHTS = [34, 52, 42, 68, 56, 82, 74, 94];

export default function DataVisual() {
  return (
    <div className="data-visual-panel" aria-label="Decorative analytical visualization">
      <div className="data-visual-header">
        <span>SIGNAL // CLARITY_MODEL</span>
        <span className="data-visual-badge">DECORATIVE UI</span>
      </div>

      {/* Line Graph */}
      <svg
        viewBox="0 0 346 135"
        style={{ width: '100%', height: 'auto', display: 'block', marginBottom: '20px' }}
        role="img"
        aria-label="Decorative trend line visualization"
      >
        <defs>
          <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Horizontal grid lines */}
        {[25, 55, 85, 115].map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="346"
            y2={y}
            stroke="rgba(255,255,255,0.06)"
            strokeDasharray="3 4"
          />
        ))}

        {/* Area */}
        <polygon
          points={`12,130 ${LINE_POINTS} 334,130`}
          fill="url(#areaFill)"
        />

        {/* Animated Path */}
        <motion.polyline
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={LINE_POINTS}
          initial={{ pathLength: 0, opacity: 0.4 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Data nodes */}
        {[
          [12, 118],
          [104, 104],
          [196, 78],
          [242, 46],
          [334, 24],
        ].map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r="3.5"
            fill="#09090b"
            stroke="var(--accent)"
            strokeWidth="1.8"
          />
        ))}
      </svg>

      {/* Bar Graph */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(8, 1fr)',
          gap: '8px',
          alignItems: 'end',
          height: '64px',
          paddingTop: '12px',
          borderTop: '1px solid var(--border-subtle)',
        }}
      >
        {BAR_HEIGHTS.map((height, i) => (
          <motion.div
            key={i}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            style={{
              height: `${height}%`,
              transformOrigin: 'bottom',
              background: i === BAR_HEIGHTS.length - 1 ? 'var(--accent)' : 'rgba(34, 211, 238, 0.25)',
              borderRadius: '2px 2px 0 0',
            }}
          />
        ))}
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginTop: '14px',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.66rem',
          color: 'var(--text-muted)',
          letterSpacing: '0.08em',
        }}
      >
        <span>SQL · EXCEL · REPORTING</span>
        <span>PATTERN RECOGNITION</span>
      </div>
    </div>
  );
}
