import { motion } from "framer-motion";
import { Dna } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Sperm meets ovum — looping fertilisation animation (SVG + motion)  */
/* ------------------------------------------------------------------ */

const CX = 275; // ovum centre
const CY = 200;
const R = 88; // ovum edge radius (zona pellucida)
const HEAD_TIP = 9; // distance from sperm origin to the tip of its head
const DURATION = 9; // seconds for one full loop

// Tail shapes share the same structure so framer-motion can morph between them
const TAIL_A = "M-3 0 C -13 -8, -24 8, -34 0 S -54 -7, -66 0";
const TAIL_B = "M-3 0 C -13 8, -24 -8, -34 0 S -54 7, -66 0";

// Corona radiata cells around the ovum
const CORONA = Array.from({ length: 22 }, (_, i) => {
  const a = (i / 22) * Math.PI * 2;
  return { x: CX + Math.cos(a) * (R + 9), y: CY + Math.sin(a) * (R + 9) };
});

// Sperm cells: start point, and the angle on the ovum edge they head for
// (angle measured from the left-most point of the ovum, clockwise)
const SPERM = [
  { id: "lead", sx: 8, sy: CY, edge: 0, winner: true, arrive: 0.4 },
  { id: "s2", sx: 30, sy: 95, edge: -38, arrive: 0.47 },
  { id: "s3", sx: 24, sy: 312, edge: 34, arrive: 0.5 },
  { id: "s4", sx: 95, sy: 30, edge: -68, arrive: 0.52 },
  { id: "s5", sx: 100, sy: 372, edge: 62, arrive: 0.55 },
].map((s) => {
  const rad = (s.edge * Math.PI) / 180;
  const tx = CX - Math.cos(rad) * R;
  const ty = CY + Math.sin(rad) * R;
  const dx = tx - s.sx;
  const dy = ty - s.sy;
  return {
    ...s,
    angle: (Math.atan2(dy, dx) * 180) / Math.PI,
    dist: Math.hypot(dx, dy) - HEAD_TIP,
    tx,
    ty,
  };
});

function Sperm({ sperm }) {
  const { sx, sy, angle, dist, winner, arrive } = sperm;

  // keyframe times: [start, fade-in done, contact, push, fade, hold, hold, reset]
  const times = [0, 0.06, arrive, arrive + 0.06, arrive + 0.22, 0.85, 0.95, 1];

  const x = winner
    ? [0, 0, dist, dist + 8, dist + 36, dist + 36, dist + 36, 0]
    : [0, 0, dist, dist - 8, dist - 26, dist - 26, dist - 26, 0];

  const opacity = [0, 1, 1, 1, 0, 0, 0, 0];

  return (
    <g transform={`translate(${sx} ${sy}) rotate(${angle})`}>
      <motion.g
        animate={{ x, opacity }}
        transition={{ duration: DURATION, repeat: Infinity, times, ease: "easeOut" }}
      >
        {/* gentle side-to-side swimming motion */}
        <motion.g
          animate={{ y: [-3, 3, -3] }}
          transition={{ duration: 0.7, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.path
            d={TAIL_A}
            animate={{ d: [TAIL_A, TAIL_B, TAIL_A] }}
            transition={{ duration: 0.45, repeat: Infinity, ease: "easeInOut" }}
            className="stroke-deep"
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse cx="0" cy="0" rx="9" ry="6" className="fill-deep" />
          <ellipse cx="3" cy="0" rx="4.5" ry="3.6" className="fill-deep-tint" opacity="0.7" />
        </motion.g>
      </motion.g>
    </g>
  );
}

export default function HeroIllustration() {
  const lead = SPERM[0];

  // shared timeline for the ovum reaction (matches the lead sperm's contact)
  const T = [0, 0.06, lead.arrive, lead.arrive + 0.06, 0.62, 0.85, 0.95, 1];
  const loop = { duration: DURATION, repeat: Infinity, times: T, ease: "easeInOut" };

  return (
    <div className="relative w-full aspect-square max-w-md mx-auto">
      {/* Soft background glow */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-coral-tint via-deep-tint to-coral-tint blur-2xl opacity-80" />

      <svg
        viewBox="0 0 400 400"
        className="relative w-full h-full"
        role="img"
        aria-label="Animation of sperm cells swimming towards an ovum and fertilising it"
      >
        {/* Faint fallopian-tube walls */}
        <path
          d="M0 60 C 120 40, 200 20, 400 70"
          className="stroke-line"
          strokeWidth="1.5"
          fill="none"
          opacity="0.7"
        />
        <path
          d="M0 345 C 120 370, 220 385, 400 335"
          className="stroke-line"
          strokeWidth="1.5"
          fill="none"
          opacity="0.7"
        />

        {/* Ripple waves released on fertilisation */}
        {[0, 1].map((i) => (
          <motion.circle
            key={i}
            cx={CX}
            cy={CY}
            fill="none"
            className="stroke-coral"
            strokeWidth="2.5"
            animate={{
              r: [R, R, R, R + 2, R + 28, R + 58, R + 58, R],
              opacity: [0, 0, 0, 0.75, 0.35, 0, 0, 0],
            }}
            transition={{
              ...loop,
              times: T.map((t, k) => (k >= 2 && k <= 5 ? Math.min(t + i * 0.07, 0.99) : t)),
            }}
          />
        ))}

        {/* Corona radiata cells */}
        <g className="fill-coral" opacity="0.45">
          {CORONA.map((c, i) => (
            <motion.circle
              key={i}
              cx={c.x}
              cy={c.y}
              r="4.5"
              animate={{ r: [4.5, 5.5, 4.5] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.12, ease: "easeInOut" }}
            />
          ))}
        </g>

        {/* Zona pellucida + ovum body (squish on impact) */}
        <motion.circle
          cx={CX}
          cy={CY}
          className="fill-coral-tint stroke-coral"
          strokeWidth="3"
          strokeOpacity="0.55"
          animate={{ r: [R, R, R, R - 5, R + 4, R, R, R] }}
          transition={loop}
        />
        <motion.circle
          cx={CX}
          cy={CY}
          className="fill-surface"
          opacity="0.85"
          animate={{ r: [R - 12, R - 12, R - 12, R - 18, R - 9, R - 12, R - 12, R - 12] }}
          transition={loop}
        />

        {/* Ovum nucleus */}
        <circle cx={CX} cy={CY} r="22" className="fill-deep" opacity="0.9" />
        <circle cx={CX + 5} cy={CY - 5} r="7" className="fill-deep-tint" opacity="0.6" />

        {/* Zygote glow: nucleus turns coral once the two nuclei merge */}
        <motion.circle
          cx={CX}
          cy={CY}
          className="fill-coral"
          animate={{
            r: [22, 22, 22, 22, 22, 27, 24, 22],
            opacity: [0, 0, 0, 0, 0, 0.9, 0.9, 0],
          }}
          transition={loop}
        />

        {/* Male pronucleus travelling to the ovum nucleus */}
        <motion.circle
          cy={CY}
          r="6"
          className="fill-coral"
          animate={{
            cx: [lead.tx + 14, lead.tx + 14, lead.tx + 14, lead.tx + 14, lead.tx + 28, CX - 18, CX - 18, lead.tx + 14],
            opacity: [0, 0, 0, 0, 1, 1, 0, 0],
          }}
          transition={loop}
        />

        {/* Sperm cells */}
        {SPERM.map((s) => (
          <Sperm key={s.id} sperm={s} />
        ))}

        {/* Impact flash where the winning sperm touches the ovum */}
        <motion.circle
          cx={lead.tx}
          cy={lead.ty}
          className="fill-coral"
          animate={{
            r: [0, 0, 0, 8, 24, 30, 0, 0],
            opacity: [0, 0, 0, 0.9, 0.35, 0, 0, 0],
          }}
          transition={loop}
        />

        {/* Spark particles around the impact */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i / 6) * Math.PI * 2;
          return (
            <motion.circle
              key={i}
              r="2.5"
              className="fill-coral"
              animate={{
                cx: [lead.tx, lead.tx, lead.tx, lead.tx, lead.tx + Math.cos(a) * 34, lead.tx + Math.cos(a) * 46, lead.tx, lead.tx],
                cy: [lead.ty, lead.ty, lead.ty, lead.ty, lead.ty + Math.sin(a) * 34, lead.ty + Math.sin(a) * 46, lead.ty, lead.ty],
                opacity: [0, 0, 0, 1, 0.6, 0, 0, 0],
              }}
              transition={loop}
            />
          );
        })}
      </svg>

      {/* Floating DNA accent */}
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-2 right-6 text-deep/25"
      >
        <Dna size={48} />
      </motion.div>
    </div>
  );
}
