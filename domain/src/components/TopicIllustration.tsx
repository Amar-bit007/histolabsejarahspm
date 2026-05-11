import { motion } from "framer-motion";

type Props = { topicId: string; className?: string };

// Stylized flat SVG illustrations for each SPM topic.
// Designed for visual learning — each scene encodes the topic's symbol.
// Colors stay within a small palette so they sit nicely on coloured headers.

const C = {
  ink: "#1a1330",
  paper: "#fff8e7",
  gold: "#f6c453",
  red: "#e85d4a",
  green: "#2fbf71",
  blue: "#3aa8f5",
  cream: "#fde8b3",
  shadow: "rgba(0,0,0,0.18)",
};

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
      {children}
    </svg>
  );
}

const Illustrations: Record<string, React.ReactNode> = {
  // --- TINGKATAN 4 ---
  "ciri-negara-bangsa": (
    <Frame>
      {/* Pillars + dome (institusi negara) */}
      <ellipse cx="100" cy="148" rx="78" ry="6" fill={C.shadow} />
      <rect x="22" y="120" width="156" height="14" fill={C.cream} stroke={C.ink} strokeWidth="3" />
      {[34, 64, 94, 124, 154].map((x) => (
        <rect key={x} x={x} y="60" width="14" height="60" fill={C.paper} stroke={C.ink} strokeWidth="3" />
      ))}
      <rect x="22" y="50" width="156" height="14" fill={C.paper} stroke={C.ink} strokeWidth="3" />
      <path d="M30 50 Q100 0 170 50 Z" fill={C.red} stroke={C.ink} strokeWidth="3" />
      <circle cx="100" cy="32" r="8" fill={C.gold} stroke={C.ink} strokeWidth="2.5" />
      {/* small flag */}
      <line x1="100" y1="6" x2="100" y2="24" stroke={C.ink} strokeWidth="2.5" />
      <path d="M100 6 L120 12 L100 18 Z" fill={C.gold} stroke={C.ink} strokeWidth="2" />
    </Frame>
  ),

  "kesultanan-melayu-melaka": (
    <Frame>
      {/* Istana + crown */}
      <ellipse cx="100" cy="150" rx="80" ry="6" fill={C.shadow} />
      <rect x="30" y="80" width="140" height="58" fill={C.cream} stroke={C.ink} strokeWidth="3" />
      {/* tiered roof */}
      <path d="M22 80 L100 50 L178 80 Z" fill={C.red} stroke={C.ink} strokeWidth="3" />
      <path d="M40 60 L100 30 L160 60 Z" fill={C.red} stroke={C.ink} strokeWidth="3" />
      {/* spire / crown */}
      <line x1="100" y1="30" x2="100" y2="14" stroke={C.ink} strokeWidth="3" />
      <path d="M92 18 L100 6 L108 18 L104 22 L96 22 Z" fill={C.gold} stroke={C.ink} strokeWidth="2" />
      {/* doors and windows */}
      <rect x="88" y="100" width="24" height="38" fill={C.ink} />
      <rect x="46" y="96" width="22" height="22" fill={C.gold} stroke={C.ink} strokeWidth="2.5" />
      <rect x="132" y="96" width="22" height="22" fill={C.gold} stroke={C.ink} strokeWidth="2.5" />
      {/* keris diagonals */}
      <path d="M16 138 q10 -10 20 0 q-10 -2 -20 0z" fill={C.gold} stroke={C.ink} strokeWidth="2" />
    </Frame>
  ),

  "kerajaan-alam-melayu": (
    <Frame>
      {/* Maritime — sailboat & waves */}
      <rect x="0" y="0" width="200" height="160" fill="none" />
      {/* sun */}
      <circle cx="160" cy="36" r="14" fill={C.gold} stroke={C.ink} strokeWidth="2.5" />
      {/* boat hull */}
      <path d="M30 110 L170 110 L150 132 L50 132 Z" fill={C.red} stroke={C.ink} strokeWidth="3" />
      <line x1="100" y1="36" x2="100" y2="110" stroke={C.ink} strokeWidth="3" />
      {/* sails */}
      <path d="M100 40 L100 108 L60 108 Z" fill={C.paper} stroke={C.ink} strokeWidth="3" />
      <path d="M100 50 L100 108 L138 108 Z" fill={C.cream} stroke={C.ink} strokeWidth="3" />
      {/* flag */}
      <path d="M100 36 L118 42 L100 48 Z" fill={C.green} stroke={C.ink} strokeWidth="2" />
      {/* waves */}
      <path d="M-4 138 q14 -10 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 V160 H-4Z" fill={C.blue} stroke={C.ink} strokeWidth="3" />
      <path d="M-4 148 q14 -8 28 0 t28 0 t28 0 t28 0 t28 0 t28 0" stroke={C.ink} strokeWidth="2" fill="none" opacity="0.6" />
    </Frame>
  ),

  // --- TINGKATAN 5 ---
  asean: (
    <Frame>
      {/* 10 stalks of padi in a circle */}
      <circle cx="100" cy="80" r="60" fill={C.red} stroke={C.ink} strokeWidth="3" />
      <circle cx="100" cy="80" r="44" fill={C.paper} stroke={C.ink} strokeWidth="2.5" />
      {Array.from({ length: 10 }).map((_, i) => {
        const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
        const x1 = 100 + Math.cos(a) * 24;
        const y1 = 80 + Math.sin(a) * 24;
        const x2 = 100 + Math.cos(a) * 42;
        const y2 = 80 + Math.sin(a) * 42;
        return (
          <g key={i}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.gold} strokeWidth="3" strokeLinecap="round" />
            <circle cx={x2} cy={y2} r="3.5" fill={C.gold} stroke={C.ink} strokeWidth="1.5" />
          </g>
        );
      })}
      <text x="100" y="86" textAnchor="middle" fontFamily="serif" fontWeight="700" fontSize="18" fill={C.ink}>
        ASEAN
      </text>
      <ellipse cx="100" cy="150" rx="60" ry="5" fill={C.shadow} />
    </Frame>
  ),

  oic: (
    <Frame>
      {/* Mosque dome + minarets + crescent */}
      <ellipse cx="100" cy="150" rx="80" ry="6" fill={C.shadow} />
      <rect x="30" y="100" width="140" height="38" fill={C.cream} stroke={C.ink} strokeWidth="3" />
      <rect x="30" y="92" width="140" height="10" fill={C.gold} stroke={C.ink} strokeWidth="3" />
      {/* central dome */}
      <path d="M70 92 Q100 30 130 92 Z" fill={C.green} stroke={C.ink} strokeWidth="3" />
      {/* small domes */}
      <path d="M30 92 Q45 70 60 92 Z" fill={C.green} stroke={C.ink} strokeWidth="3" />
      <path d="M140 92 Q155 70 170 92 Z" fill={C.green} stroke={C.ink} strokeWidth="3" />
      {/* minarets */}
      <rect x="20" y="60" width="8" height="40" fill={C.paper} stroke={C.ink} strokeWidth="2.5" />
      <rect x="172" y="60" width="8" height="40" fill={C.paper} stroke={C.ink} strokeWidth="2.5" />
      {/* crescent + star */}
      <path d="M100 28 a10 10 0 1 0 6 18 a8 8 0 1 1 -6 -18 z" fill={C.gold} stroke={C.ink} strokeWidth="2" />
      <path d="M114 30 l2 5 l5 0 l-4 3 l1.5 5 l-4.5 -3 l-4.5 3 l1.5 -5 l-4 -3 l5 0 z" fill={C.gold} stroke={C.ink} strokeWidth="1.2" />
      {/* arched doors */}
      <path d="M88 138 v-22 a12 12 0 0 1 24 0 v22 z" fill={C.ink} />
    </Frame>
  ),

  nam: (
    <Frame>
      {/* Globe with dove (non-aligned, peace) */}
      <ellipse cx="100" cy="150" rx="60" ry="5" fill={C.shadow} />
      <circle cx="100" cy="78" r="56" fill={C.blue} stroke={C.ink} strokeWidth="3" />
      {/* continents */}
      <path d="M60 70 q12 -14 26 -6 q8 -2 14 6 q-6 10 -18 10 q-10 6 -22 -10z" fill={C.green} stroke={C.ink} strokeWidth="2" />
      <path d="M110 90 q14 -4 26 6 q-2 12 -16 12 q-14 -4 -10 -18z" fill={C.green} stroke={C.ink} strokeWidth="2" />
      {/* meridians */}
      <ellipse cx="100" cy="78" rx="56" ry="22" fill="none" stroke={C.ink} strokeWidth="1.5" opacity="0.4" />
      <line x1="44" y1="78" x2="156" y2="78" stroke={C.ink} strokeWidth="1.5" opacity="0.4" />
      {/* dove */}
      <path d="M70 30 q14 -16 32 -6 q6 -10 16 -2 q-4 8 -14 10 q-10 4 -22 4 q-8 0 -12 -6z" fill={C.paper} stroke={C.ink} strokeWidth="2.5" />
      <circle cx="118" cy="22" r="2.5" fill={C.ink} />
      <path d="M122 24 l8 -2" stroke={C.gold} strokeWidth="2.5" strokeLinecap="round" />
    </Frame>
  ),

  komanwel: (
    <Frame>
      {/* Globe with surrounding rays (Commonwealth-like) */}
      <ellipse cx="100" cy="150" rx="60" ry="5" fill={C.shadow} />
      <circle cx="100" cy="78" r="34" fill={C.blue} stroke={C.ink} strokeWidth="3" />
      <path d="M72 70 q10 -8 20 -2 q8 -4 16 4 q-4 8 -14 6 q-10 6 -22 -8z" fill={C.green} stroke={C.ink} strokeWidth="2" />
      {Array.from({ length: 16 }).map((_, i) => {
        const a = (i / 16) * Math.PI * 2;
        const x1 = 100 + Math.cos(a) * 42;
        const y1 = 78 + Math.sin(a) * 42;
        const x2 = 100 + Math.cos(a) * 58;
        const y2 = 78 + Math.sin(a) * 58;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.gold} strokeWidth="3" strokeLinecap="round" />;
      })}
      <circle cx="100" cy="78" r="34" fill="none" stroke={C.ink} strokeWidth="3" />
    </Frame>
  ),

  pbb: (
    <Frame>
      {/* UN-style: globe in olive wreath */}
      <ellipse cx="100" cy="150" rx="60" ry="5" fill={C.shadow} />
      <circle cx="100" cy="80" r="40" fill={C.paper} stroke={C.ink} strokeWidth="3" />
      {/* polar projection lines */}
      <circle cx="100" cy="80" r="28" fill="none" stroke={C.blue} strokeWidth="2" />
      <circle cx="100" cy="80" r="16" fill="none" stroke={C.blue} strokeWidth="2" />
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        const x = 100 + Math.cos(a) * 40;
        const y = 80 + Math.sin(a) * 40;
        return <line key={i} x1="100" y1="80" x2={x} y2={y} stroke={C.blue} strokeWidth="1.5" />;
      })}
      <circle cx="100" cy="80" r="40" fill="none" stroke={C.ink} strokeWidth="3" />
      {/* olive branches */}
      <path d="M52 110 q-10 -22 6 -42" stroke={C.green} strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M148 110 q10 -22 -6 -42" stroke={C.green} strokeWidth="3" fill="none" strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <ellipse cx={50 + i * 2} cy={104 - i * 10} rx="5" ry="2.5" fill={C.green} stroke={C.ink} strokeWidth="1" transform={`rotate(${-30 - i * 8} ${50 + i * 2} ${104 - i * 10})`} />
          <ellipse cx={150 - i * 2} cy={104 - i * 10} rx="5" ry="2.5" fill={C.green} stroke={C.ink} strokeWidth="1" transform={`rotate(${30 + i * 8} ${150 - i * 2} ${104 - i * 10})`} />
        </g>
      ))}
    </Frame>
  ),
};

export function TopicIllustration({ topicId, className = "" }: Props) {
  const art = Illustrations[topicId];
  if (!art) return null;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 180, damping: 18 }}
      className={className}
    >
      {art}
    </motion.div>
  );
}
