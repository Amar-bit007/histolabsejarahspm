import { motion } from "framer-motion";

/**
 * Looping SVG "video" scenes per topic. Pure CSS/SVG + framer-motion — no real video files.
 * Each scene is designed to be educational and visually delightful (BBC Bitesize energy).
 */

type Props = { topicId: string; className?: string };

export function AnimatedScene({ topicId, className = "" }: Props) {
  const Scene = SCENES[topicId] ?? SCENES["__fallback"];
  return (
    <div className={`relative aspect-video w-full overflow-hidden rounded-2xl border-2 border-foreground/10 bg-gradient-to-br from-background to-muted/60 ${className}`}>
      <Scene />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center gap-1.5 bg-gradient-to-t from-foreground/30 to-transparent px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-background">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
        </span>
        Animasi · {LABELS[topicId] ?? "Sejarah"}
      </div>
    </div>
  );
}

const LABELS: Record<string, string> = {
  "ciri-negara-bangsa": "Negara Bangsa",
  "kesultanan-melayu-melaka": "Kesultanan Melaka",
  "kerajaan-alam-melayu": "Alam Melayu",
  asean: "ASEAN",
  oic: "OIC",
  nam: "NAM",
  komanwel: "Komanwel",
  pbb: "Pertubuhan Bangsa-Bangsa Bersatu",
  "membina-kemakmuran-negara": "DEB & DPN",
  "dasar-luar-malaysia": "Dasar Luar Malaysia",
  "kecemerlangan-malaysia": "Kecemerlangan Malaysia",
};

// ───────────────────────────── Scenes ─────────────────────────────

const SCENES: Record<string, React.FC> = {
  "ciri-negara-bangsa": NegaraBangsaScene,
  "kesultanan-melayu-melaka": MelakaScene,
  "kerajaan-alam-melayu": AlamMelayuScene,
  asean: AseanScene,
  oic: OicScene,
  nam: NamScene,
  komanwel: KomanwelScene,
  pbb: PbbScene,
  "membina-kemakmuran-negara": KemakmuranScene,
  "dasar-luar-malaysia": DasarLuarScene,
  "kecemerlangan-malaysia": KecemerlanganScene,
  __fallback: NegaraBangsaScene,
};

/* ============== 1. CIRI NEGARA BANGSA — bendera naik tiang ============== */
function NegaraBangsaScene() {
  return (
    <svg viewBox="0 0 400 225" className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id="sky1" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fde68a" />
          <stop offset="1" stopColor="#fca5a5" />
        </linearGradient>
      </defs>
      <rect width="400" height="225" fill="url(#sky1)" />
      {/* sun */}
      <motion.circle
        cx="320" cy="70" r="28" fill="#fbbf24"
        animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 3, repeat: Infinity }}
      />
      {/* hills */}
      <path d="M0 180 Q100 130 200 165 T400 150 L400 225 L0 225 Z" fill="#16a34a" opacity="0.85" />
      <path d="M0 200 Q120 170 240 195 T400 185 L400 225 L0 225 Z" fill="#15803d" />
      {/* flagpole */}
      <rect x="195" y="60" width="4" height="155" fill="#1f2937" />
      <circle cx="197" cy="58" r="5" fill="#fbbf24" />
      {/* flag rising + waving */}
      <motion.g
        initial={{ y: 110 }}
        animate={{ y: [110, 0, 0, 110] }}
        transition={{ duration: 6, times: [0, 0.4, 0.85, 1], repeat: Infinity, ease: "easeInOut" }}
      >
        <g shapeRendering="geometricPrecision">
          {/* 14 jalur merah-putih */}
          {Array.from({ length: 14 }).map((_, i) => (
            <rect key={i} x="199" y={65 + i * 4} width="140" height="4"
              fill={i % 2 === 0 ? "#cc0001" : "#ffffff"} />
          ))}
          {/* canton biru — separuh atas (7 jalur), setengah lebar */}
          <rect x="199" y="65" width="70" height="28" fill="#010066" />
          {/* bulan sabit */}
          <g transform="translate(220 79)">
            <circle r="8" fill="#ffcc00" />
            <circle cx="3.2" cy="0" r="7" fill="#010066" />
          </g>
          {/* bintang pecah 14 — diletak dalam bukaan bulan sabit */}
          <polygon
            fill="#ffcc00"
            transform="translate(240 79)"
            points={Array.from({ length: 28 }).map((_, i) => {
              const a = (i / 28) * Math.PI * 2 - Math.PI / 2;
              const r = i % 2 === 0 ? 7 : 3;
              return `${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`;
            }).join(" ")}
          />
          {/* outline tepi */}
          <rect x="199" y="65" width="140" height="56" fill="none" stroke="#7f1d1d" strokeWidth="0.5" opacity="0.5" />
        </g>
      </motion.g>
      {/* people gathering */}
      {[60, 95, 130, 280, 320, 355].map((x, i) => (
        <motion.g key={i}
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 + i * 0.15, duration: 0.6, repeat: Infinity, repeatType: "reverse", repeatDelay: 4 }}
        >
          <circle cx={x} cy="180" r="6" fill="#451a03" />
          <rect x={x - 5} y="186" width="10" height="18" fill={i % 2 ? "#1e40af" : "#b91c1c"} rx="2" />
        </motion.g>
      ))}
    </svg>
  );
}

/* ============== 2. KESULTANAN MELAKA — kapal masuk pelabuhan ============== */
function MelakaScene() {
  return (
    <svg viewBox="0 0 400 225" className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id="sea1" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#7dd3fc" />
          <stop offset="1" stopColor="#0369a1" />
        </linearGradient>
      </defs>
      <rect width="400" height="225" fill="#fef3c7" />
      <rect y="120" width="400" height="105" fill="url(#sea1)" />
      {/* waves */}
      {[140, 160, 180, 200].map((y, i) => (
        <motion.path key={y}
          d={`M0 ${y} Q50 ${y - 4} 100 ${y} T200 ${y} T300 ${y} T400 ${y}`}
          stroke="#ffffff" strokeWidth="1.5" fill="none" opacity="0.5"
          animate={{ x: [0, -50, 0] }}
          transition={{ duration: 4 + i, repeat: Infinity, ease: "linear" }}
        />
      ))}
      {/* palace on hill */}
      <path d="M260 120 L340 120 L380 100 L300 50 L220 100 Z" fill="#a16207" opacity="0.4" />
      <g transform="translate(280 60)">
        <rect x="0" y="20" width="60" height="40" fill="#fbbf24" stroke="#78350f" strokeWidth="2" />
        <path d="M-5 20 L30 0 L65 20 Z" fill="#b91c1c" stroke="#78350f" strokeWidth="2" />
        <rect x="25" y="35" width="10" height="25" fill="#78350f" />
        <path d="M30 -5 L30 -15 M27 -10 L33 -10" stroke="#fbbf24" strokeWidth="2" />
      </g>
      {/* ship sailing in */}
      <motion.g
        initial={{ x: -120 }}
        animate={{ x: 0 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      >
        <motion.g animate={{ y: [0, -2, 0, 2, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <path d="M40 170 L130 170 L120 190 L50 190 Z" fill="#7c2d12" stroke="#1c1917" strokeWidth="2" />
          <rect x="82" y="120" width="3" height="50" fill="#1c1917" />
          <path d="M85 122 L120 158 L85 158 Z" fill="#fef9c3" stroke="#78350f" strokeWidth="1.5" />
          <path d="M85 122 L50 158 L85 158 Z" fill="#fef9c3" stroke="#78350f" strokeWidth="1.5" />
          <circle cx="83" cy="120" r="3" fill="#fbbf24" />
        </motion.g>
      </motion.g>
      {/* second ship farther */}
      <motion.g
        initial={{ x: 320 }}
        animate={{ x: 200 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        opacity="0.7"
      >
        <path d="M0 155 L60 155 L54 168 L6 168 Z" fill="#78350f" />
        <rect x="28" y="125" width="2" height="30" fill="#1c1917" />
        <path d="M30 127 L52 150 L30 150 Z" fill="#fef9c3" />
      </motion.g>
      {/* sun */}
      <motion.circle cx="60" cy="55" r="22" fill="#f97316"
        animate={{ scale: [1, 1.06, 1] }} transition={{ duration: 3, repeat: Infinity }} />
    </svg>
  );
}

/* ============== 3. ALAM MELAYU — laluan perdagangan ============== */
function AlamMelayuScene() {
  const ports = [
    { x: 80, y: 130, label: "Melaka" },
    { x: 180, y: 100, label: "Aceh" },
    { x: 250, y: 160, label: "Johor" },
    { x: 320, y: 110, label: "Brunei" },
  ];
  return (
    <svg viewBox="0 0 400 225" className="absolute inset-0 h-full w-full">
      <rect width="400" height="225" fill="#0c4a6e" />
      {/* islands */}
      <path d="M40 160 Q90 120 140 145 Q170 165 130 180 Q70 195 40 175 Z" fill="#15803d" />
      <path d="M150 90 Q200 70 230 95 Q210 120 170 115 Z" fill="#16a34a" />
      <path d="M220 150 Q280 135 300 175 Q260 195 220 180 Z" fill="#15803d" />
      <path d="M290 95 Q360 85 370 125 Q330 140 290 125 Z" fill="#16a34a" />
      {/* trade route arcs animating */}
      {ports.slice(0, -1).map((p, i) => {
        const next = ports[i + 1];
        const path = `M${p.x} ${p.y} Q${(p.x + next.x) / 2} ${Math.min(p.y, next.y) - 30} ${next.x} ${next.y}`;
        return (
          <g key={i}>
            <path d={path} stroke="#fbbf24" strokeWidth="2" fill="none" strokeDasharray="4 4" opacity="0.6" />
            <motion.circle r="4" fill="#fde047"
              animate={{ offsetDistance: ["0%", "100%"] }}
              transition={{ duration: 4, delay: i * 0.7, repeat: Infinity, ease: "linear" }}
              style={{ offsetPath: `path("${path}")` } as React.CSSProperties}
            />
          </g>
        );
      })}
      {/* ports */}
      {ports.map((p, i) => (
        <g key={p.label}>
          <motion.circle cx={p.x} cy={p.y} r="6" fill="#dc2626" stroke="#fff" strokeWidth="2"
            animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 1.5, delay: i * 0.3, repeat: Infinity }} />
          <text x={p.x} y={p.y - 12} fontSize="10" fill="#fef3c7" fontWeight="bold" textAnchor="middle">{p.label}</text>
        </g>
      ))}
      {/* compass */}
      <g transform="translate(360 200)">
        <motion.g animate={{ rotate: 360 }} transition={{ duration: 12, repeat: Infinity, ease: "linear" }} style={{ transformOrigin: "center" }}>
          <path d="M0 -14 L4 0 L0 14 L-4 0 Z" fill="#fbbf24" />
          <path d="M-14 0 L0 4 L14 0 L0 -4 Z" fill="#f59e0b" opacity="0.6" />
        </motion.g>
        <circle r="16" fill="none" stroke="#fbbf24" strokeWidth="1" />
      </g>
    </svg>
  );
}

/* ============== 4. ASEAN — 10 bendera bulatan ============== */
function AseanScene() {
  const colors = ["#dc2626", "#16a34a", "#2563eb", "#f59e0b", "#9333ea", "#0891b2", "#db2777", "#65a30d", "#7c3aed", "#ea580c"];
  return (
    <svg viewBox="0 0 400 225" className="absolute inset-0 h-full w-full">
      <defs>
        <radialGradient id="aseanBg" cx="0.5" cy="0.5">
          <stop offset="0" stopColor="#1e3a8a" />
          <stop offset="1" stopColor="#0c1844" />
        </radialGradient>
      </defs>
      <rect width="400" height="225" fill="url(#aseanBg)" />
      {/* center logo: padi */}
      <g transform="translate(200 112)">
        <motion.circle r="36" fill="#dc2626" stroke="#fbbf24" strokeWidth="3"
          animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity }} />
        {/* padi stalks */}
        {Array.from({ length: 10 }).map((_, i) => {
          const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
          return <line key={i} x1="0" y1="0" x2={Math.cos(a) * 30} y2={Math.sin(a) * 30} stroke="#fbbf24" strokeWidth="2.5" />;
        })}
        <text textAnchor="middle" y="5" fontSize="14" fill="#fff" fontWeight="bold">ASEAN</text>
      </g>
      {/* 10 flags rotating around */}
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "200px 112px" }}
      >
        {colors.map((c, i) => {
          const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
          const x = 200 + Math.cos(a) * 85;
          const y = 112 + Math.sin(a) * 85;
          return (
            <motion.g key={i}
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: `${x}px ${y}px` }}
            >
              <rect x={x - 12} y={y - 8} width="24" height="16" fill={c} stroke="#fff" strokeWidth="1.5" rx="2" />
            </motion.g>
          );
        })}
      </motion.g>
      {/* connecting pulse rings */}
      {[0, 1, 2].map((i) => (
        <motion.circle key={i} cx="200" cy="112" r="36" stroke="#fbbf24" strokeWidth="1.5" fill="none"
          animate={{ r: [36, 95], opacity: [0.6, 0] }}
          transition={{ duration: 3, delay: i, repeat: Infinity }} />
      ))}
    </svg>
  );
}

/* ============== 5. OIC — bulan sabit + bintang ============== */
function OicScene() {
  return (
    <svg viewBox="0 0 400 225" className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id="oicBg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#064e3b" />
          <stop offset="1" stopColor="#022c22" />
        </linearGradient>
      </defs>
      <rect width="400" height="225" fill="url(#oicBg)" />
      {/* twinkling stars background */}
      {Array.from({ length: 30 }).map((_, i) => {
        const x = (i * 53) % 400;
        const y = (i * 71) % 225;
        return (
          <motion.circle key={i} cx={x} cy={y} r="1.2" fill="#fef3c7"
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 2 + (i % 3), delay: i * 0.1, repeat: Infinity }} />
        );
      })}
      {/* crescent */}
      <g transform="translate(200 112)">
        <motion.g animate={{ rotate: [0, 6, 0, -6, 0] }} transition={{ duration: 6, repeat: Infinity }}>
          <path d="M-30 -50 A 55 55 0 1 0 -30 50 A 42 42 0 1 1 -30 -50 Z" fill="#fbbf24" />
          <motion.g
            animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 2, repeat: Infinity }}
            style={{ transformOrigin: "center" }}
          >
            <path d="M30 -10 L36 8 L55 8 L40 19 L46 38 L30 27 L14 38 L20 19 L5 8 L24 8 Z"
              fill="#fbbf24" transform="translate(-15 -15) scale(0.8)" />
          </motion.g>
        </motion.g>
      </g>
      {/* dome silhouettes bottom */}
      <g fill="#fbbf24" opacity="0.25">
        <path d="M0 225 L0 200 Q20 175 40 200 L40 225 Z" />
        <path d="M50 225 L50 195 Q75 160 100 195 L100 225 Z" />
        <path d="M300 225 L300 195 Q325 160 350 195 L350 225 Z" />
        <path d="M360 225 L360 200 Q380 175 400 200 L400 225 Z" />
        <line x1="75" y1="160" x2="75" y2="145" stroke="#fbbf24" strokeWidth="2" />
        <circle cx="75" cy="142" r="3" />
        <line x1="325" y1="160" x2="325" y2="145" stroke="#fbbf24" strokeWidth="2" />
        <circle cx="325" cy="142" r="3" />
      </g>
    </svg>
  );
}

/* ============== 6. NAM — globe dengan negara berhubung ============== */
function NamScene() {
  return (
    <svg viewBox="0 0 400 225" className="absolute inset-0 h-full w-full">
      <rect width="400" height="225" fill="#0f172a" />
      {/* stars */}
      {Array.from({ length: 25 }).map((_, i) => (
        <motion.circle key={i} cx={(i * 47) % 400} cy={(i * 31) % 225} r="0.8" fill="#fff"
          animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2 + (i % 3), delay: i * 0.1, repeat: Infinity }} />
      ))}
      {/* globe */}
      <g transform="translate(200 115)">
        <motion.g animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }}>
          <circle r="70" fill="#1e40af" stroke="#60a5fa" strokeWidth="2" />
          {/* meridians */}
          {[-60, -30, 0, 30, 60].map((a) => (
            <ellipse key={a} cx="0" cy="0" rx={70 * Math.abs(Math.cos((a * Math.PI) / 180))} ry="70" fill="none" stroke="#60a5fa" strokeWidth="0.8" opacity="0.5" />
          ))}
          {/* parallels */}
          {[-40, -20, 0, 20, 40].map((y) => (
            <ellipse key={y} cx="0" cy={y} rx={Math.sqrt(Math.max(0, 70 * 70 - y * y))} ry={Math.sqrt(Math.max(0, 70 * 70 - y * y)) * 0.15} fill="none" stroke="#60a5fa" strokeWidth="0.8" opacity="0.4" />
          ))}
          {/* continents */}
          <path d="M-40 -20 Q-20 -30 0 -15 Q10 0 -10 10 Q-30 5 -40 -20 Z" fill="#16a34a" />
          <path d="M15 -25 Q40 -20 35 5 Q20 15 10 0 Q5 -15 15 -25 Z" fill="#16a34a" />
          <path d="M-25 25 Q0 20 20 35 Q5 50 -25 40 Z" fill="#16a34a" />
        </motion.g>
        {/* orbiting dots = non-aligned countries */}
        {[0, 0.2, 0.4, 0.6, 0.8].map((d, i) => (
          <motion.g key={i}
            animate={{ rotate: 360 }}
            transition={{ duration: 8, delay: d * 8, repeat: Infinity, ease: "linear" }}
          >
            <circle cx="0" cy={-90 - i * 5} r="4" fill="#fbbf24" />
          </motion.g>
        ))}
      </g>
      {/* peace dove */}
      <motion.g
        animate={{ x: [-30, 430], y: [40, 30, 40] }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      >
        <text fontSize="22">🕊️</text>
      </motion.g>
    </svg>
  );
}

/* ============== 7. KOMANWEL — nodes connected ============== */
function KomanwelScene() {
  const nodes = [
    { x: 80, y: 70 }, { x: 200, y: 50 }, { x: 320, y: 80 },
    { x: 60, y: 160 }, { x: 200, y: 180 }, { x: 340, y: 165 },
    { x: 140, y: 115 }, { x: 270, y: 125 },
  ];
  return (
    <svg viewBox="0 0 400 225" className="absolute inset-0 h-full w-full">
      <defs>
        <radialGradient id="komBg"><stop offset="0" stopColor="#1e3a8a" /><stop offset="1" stopColor="#172554" /></radialGradient>
      </defs>
      <rect width="400" height="225" fill="url(#komBg)" />
      {/* connecting lines */}
      {nodes.map((n, i) =>
        nodes.slice(i + 1).map((m, j) => {
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist > 180) return null;
          return (
            <motion.line key={`${i}-${j}`} x1={n.x} y1={n.y} x2={m.x} y2={m.y}
              stroke="#fbbf24" strokeWidth="1" opacity="0.4"
              animate={{ opacity: [0.2, 0.7, 0.2] }}
              transition={{ duration: 3, delay: (i + j) * 0.2, repeat: Infinity }} />
          );
        })
      )}
      {/* central crown */}
      <g transform="translate(200 112)">
        <motion.g animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 2, repeat: Infinity }}>
          <circle r="28" fill="#fbbf24" stroke="#fff" strokeWidth="2" />
          <path d="M-16 -3 L-10 -14 L-3 -3 L0 -16 L3 -3 L10 -14 L16 -3 L16 8 L-16 8 Z" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1.5" />
          <circle cx="-10" cy="-14" r="2" fill="#fff" />
          <circle cx="0" cy="-16" r="2.5" fill="#fff" />
          <circle cx="10" cy="-14" r="2" fill="#fff" />
        </motion.g>
      </g>
      {/* nation nodes */}
      {nodes.map((n, i) => (
        <motion.g key={i}
          initial={{ scale: 0 }}
          animate={{ scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
        >
          <circle cx={n.x} cy={n.y} r="8" fill={["#dc2626", "#16a34a", "#2563eb", "#f59e0b"][i % 4]} stroke="#fff" strokeWidth="2" />
        </motion.g>
      ))}
      {/* pulse ring */}
      {[0, 1].map((i) => (
        <motion.circle key={i} cx="200" cy="112" r="28" stroke="#fbbf24" strokeWidth="1.5" fill="none"
          animate={{ r: [28, 110], opacity: [0.6, 0] }}
          transition={{ duration: 3, delay: i * 1.5, repeat: Infinity }} />
      ))}
    </svg>
  );
}

/* ============== 8. PBB — globe + laurel ============== */
function PbbScene() {
  return (
    <svg viewBox="0 0 400 225" className="absolute inset-0 h-full w-full">
      <rect width="400" height="225" fill="#5b9bd5" />
      {/* clouds */}
      {[
        { x: 60, y: 50, s: 1, d: 25 },
        { x: 280, y: 35, s: 1.3, d: 35 },
        { x: 180, y: 190, s: 0.9, d: 20 },
      ].map((c, i) => (
        <motion.g key={i}
          animate={{ x: [c.x, c.x + 60, c.x] }}
          transition={{ duration: c.d, repeat: Infinity, ease: "linear" }}
        >
          <ellipse cx="0" cy={c.y} rx={20 * c.s} ry={8 * c.s} fill="#fff" opacity="0.7" />
          <ellipse cx={15 * c.s} cy={c.y - 4} rx={14 * c.s} ry={7 * c.s} fill="#fff" opacity="0.7" />
        </motion.g>
      ))}
      {/* globe (UN map view) */}
      <g transform="translate(200 112)">
        <circle r="72" fill="#fff" stroke="#1e40af" strokeWidth="3" />
        {/* azimuthal grid */}
        {[15, 30, 45, 60].map((r) => (
          <circle key={r} r={r} fill="none" stroke="#1e40af" strokeWidth="0.7" opacity="0.6" />
        ))}
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return <line key={i} x1="0" y1="0" x2={Math.cos(a) * 70} y2={Math.sin(a) * 70} stroke="#1e40af" strokeWidth="0.7" opacity="0.6" />;
        })}
        {/* continents stylized */}
        <motion.g animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }}>
          <circle r="6" cx="-10" cy="-30" fill="#16a34a" opacity="0.7" />
          <circle r="8" cx="20" cy="-15" fill="#16a34a" opacity="0.7" />
          <circle r="10" cx="-20" cy="15" fill="#16a34a" opacity="0.7" />
          <circle r="7" cx="30" cy="20" fill="#16a34a" opacity="0.7" />
        </motion.g>
        {/* laurel leaves */}
        <motion.g animate={{ scale: [1, 1.04, 1] }} transition={{ duration: 3, repeat: Infinity }}>
          {[-1, 1].map((side) =>
            Array.from({ length: 5 }).map((_, i) => {
              const ang = side * (35 + i * 18);
              const rad = (ang * Math.PI) / 180;
              const x = Math.cos(rad - Math.PI / 2) * 80;
              const y = Math.sin(rad - Math.PI / 2) * 80;
              return (
                <ellipse key={`${side}-${i}`} cx={x} cy={y} rx="9" ry="4"
                  fill="#fbbf24" stroke="#92400e" strokeWidth="0.8"
                  transform={`rotate(${ang + side * 30} ${x} ${y})`} />
              );
            })
          )}
        </motion.g>
      </g>
      {/* paper plane circling */}
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "200px 112px" }}
      >
        <text x="200" y="20" fontSize="20" textAnchor="middle">✈️</text>
      </motion.g>
    </svg>
  );
}

/* ============== 9. KEMAKMURAN — DEB/DPN: ladang FELDA + kilang naik ============== */
function KemakmuranScene() {
  return (
    <svg viewBox="0 0 400 225" className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id="kemSky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fef3c7" />
          <stop offset="1" stopColor="#fcd34d" />
        </linearGradient>
      </defs>
      <rect width="400" height="225" fill="url(#kemSky)" />
      {/* sun */}
      <motion.circle cx="340" cy="55" r="26" fill="#f59e0b"
        animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 3, repeat: Infinity }} />
      {/* hills */}
      <path d="M0 170 Q100 130 200 160 T400 145 L400 225 L0 225 Z" fill="#16a34a" />
      <path d="M0 195 Q120 175 240 195 T400 185 L400 225 L0 225 Z" fill="#15803d" />
      {/* oil palm trees (FELDA) growing */}
      {[40, 90, 140, 190].map((x, i) => (
        <motion.g key={x}
          initial={{ scaleY: 0.4 }}
          animate={{ scaleY: [0.4, 1, 1, 0.4] }}
          transition={{ duration: 6, delay: i * 0.4, repeat: Infinity }}
          style={{ transformOrigin: `${x}px 195px` }}
        >
          <rect x={x - 2} y="155" width="4" height="40" fill="#78350f" />
          {[-1, 1].map((s) =>
            [0, 1, 2].map((j) => (
              <ellipse key={`${s}-${j}`} cx={x + s * (8 + j * 4)} cy={150 - j * 6}
                rx="14" ry="5" fill="#15803d" stroke="#14532d" strokeWidth="0.8"
                transform={`rotate(${s * (15 + j * 12)} ${x + s * (8 + j * 4)} ${150 - j * 6})`} />
            ))
          )}
          <circle cx={x} cy="148" r="5" fill="#dc2626" />
        </motion.g>
      ))}
      {/* factory rising (industrialisation) */}
      <motion.g
        initial={{ y: 60 }}
        animate={{ y: [60, 0, 0, 60] }}
        transition={{ duration: 8, repeat: Infinity, times: [0, 0.3, 0.85, 1] }}
      >
        <rect x="240" y="140" width="120" height="55" fill="#475569" stroke="#1e293b" strokeWidth="2" />
        <rect x="260" y="120" width="22" height="25" fill="#64748b" stroke="#1e293b" strokeWidth="2" />
        <rect x="295" y="105" width="22" height="40" fill="#64748b" stroke="#1e293b" strokeWidth="2" />
        <rect x="330" y="115" width="22" height="30" fill="#64748b" stroke="#1e293b" strokeWidth="2" />
        {/* windows */}
        {[250, 275, 300, 325].map((wx) => (
          <rect key={wx} x={wx} y="160" width="14" height="14" fill="#fde047" stroke="#1e293b" />
        ))}
      </motion.g>
      {/* smoke puffs */}
      {[306, 271, 341].map((x, i) => (
        <motion.circle key={x} cx={x} cy="100" r="6" fill="#cbd5e1" opacity="0.7"
          animate={{ y: [-0, -40], opacity: [0.7, 0] }}
          transition={{ duration: 3, delay: i * 0.5, repeat: Infinity }} />
      ))}
    </svg>
  );
}

/* ============== 10. DASAR LUAR — Wisma Putra + jabat tangan diplomatik ============== */
function DasarLuarScene() {
  return (
    <svg viewBox="0 0 400 225" className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id="dlSky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#1e3a8a" />
          <stop offset="1" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      <rect width="400" height="225" fill="url(#dlSky)" />
      {/* stars */}
      {Array.from({ length: 18 }).map((_, i) => (
        <motion.circle key={i} cx={(i * 41) % 400} cy={(i * 23) % 90} r="1" fill="#fff"
          animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2 + (i % 3), delay: i * 0.1, repeat: Infinity }} />
      ))}
      {/* world map grid */}
      <g opacity="0.25" stroke="#fff" fill="none" strokeWidth="0.6">
        {[40, 80, 120, 160, 200].map((y) => <line key={y} x1="0" x2="400" y1={y} y2={y} />)}
        {[50, 100, 150, 200, 250, 300, 350].map((x) => <line key={x} x1={x} x2={x} y1="0" y2="225" />)}
      </g>
      {/* Malaysia anchor (left) */}
      <g transform="translate(90 130)">
        <motion.circle r="22" fill="#dc2626" stroke="#fbbf24" strokeWidth="3"
          animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }} />
        <text textAnchor="middle" y="4" fontSize="11" fontWeight="bold" fill="#fff">MY</text>
      </g>
      {/* World countries (right) */}
      {[
        { x: 280, y: 70, label: "UN" },
        { x: 330, y: 120, label: "OIC" },
        { x: 280, y: 175, label: "NAM" },
        { x: 220, y: 95, label: "ASEAN" },
        { x: 220, y: 160, label: "CW" },
      ].map((p, i) => (
        <g key={p.label}>
          <motion.line x1="90" y1="130" x2={p.x} y2={p.y}
            stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="4 3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: [0, 1, 1, 0] }}
            transition={{ duration: 5, delay: i * 0.4, repeat: Infinity }} />
          <motion.circle cx={p.x} cy={p.y} r="14" fill="#0ea5e9" stroke="#fff" strokeWidth="2"
            animate={{ scale: [0.9, 1.1, 0.9] }} transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }} />
          <text x={p.x} y={p.y + 3} fontSize="8" fontWeight="bold" fill="#fff" textAnchor="middle">{p.label}</text>
        </g>
      ))}
      {/* paper plane orbiting */}
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "200px 112px" }}
      >
        <text x="200" y="25" fontSize="20" textAnchor="middle">✈️</text>
      </motion.g>
    </svg>
  );
}

/* ============== 11. KECEMERLANGAN — podium kemenangan + bendera Malaysia di pentas dunia ============== */
function KecemerlanganScene() {
  return (
    <svg viewBox="0 0 400 225" className="absolute inset-0 h-full w-full">
      <defs>
        <radialGradient id="kcBg" cx="0.5" cy="0.4">
          <stop offset="0" stopColor="#fda4af" />
          <stop offset="1" stopColor="#9f1239" />
        </radialGradient>
      </defs>
      <rect width="400" height="225" fill="url(#kcBg)" />
      {/* spotlights */}
      {[120, 200, 280].map((x, i) => (
        <motion.path key={x}
          d={`M${x} 0 L${x - 50} 225 L${x + 50} 225 Z`} fill="#fef3c7" opacity="0.15"
          animate={{ opacity: [0.1, 0.3, 0.1] }} transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }} />
      ))}
      {/* fireworks */}
      {[{ x: 80, y: 60, c: "#fbbf24" }, { x: 320, y: 50, c: "#fde047" }, { x: 200, y: 35, c: "#fff" }].map((f, i) => (
        <motion.g key={i}
          animate={{ scale: [0, 1.2, 0] }}
          transition={{ duration: 2, delay: i * 0.7, repeat: Infinity }}
          style={{ transformOrigin: `${f.x}px ${f.y}px` }}
        >
          {Array.from({ length: 10 }).map((_, j) => {
            const a = (j / 10) * Math.PI * 2;
            return <line key={j} x1={f.x} y1={f.y} x2={f.x + Math.cos(a) * 18} y2={f.y + Math.sin(a) * 18}
              stroke={f.c} strokeWidth="2" strokeLinecap="round" />;
          })}
          <circle cx={f.x} cy={f.y} r="3" fill={f.c} />
        </motion.g>
      ))}
      {/* podium */}
      <g>
        {/* 2nd */}
        <rect x="80" y="160" width="70" height="55" fill="#cbd5e1" stroke="#1e293b" strokeWidth="2" />
        <text x="115" y="195" fontSize="22" fontWeight="bold" fill="#1e293b" textAnchor="middle">2</text>
        {/* 1st (Malaysia) */}
        <rect x="160" y="135" width="80" height="80" fill="#fbbf24" stroke="#78350f" strokeWidth="2" />
        <text x="200" y="180" fontSize="28" fontWeight="bold" fill="#78350f" textAnchor="middle">1</text>
        {/* 3rd */}
        <rect x="250" y="175" width="70" height="40" fill="#d97706" stroke="#78350f" strokeWidth="2" />
        <text x="285" y="205" fontSize="20" fontWeight="bold" fill="#fff" textAnchor="middle">3</text>
      </g>
      {/* Malaysia flag rising on top of podium */}
      <motion.g
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: [40, 0, 0, 40], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 5, repeat: Infinity, times: [0, 0.3, 0.85, 1] }}
      >
        {/* flagpole */}
        <rect x="198" y="80" width="2" height="60" fill="#1f2937" />
        <circle cx="199" cy="80" r="2" fill="#fde047" />
        {/* Jalur Gemilang: 14 alternating red/white stripes */}
        <g>
          {Array.from({ length: 14 }).map((_, i) => (
            <rect key={i} x="200" y={82 + i * 2} width="42" height="2" fill={i % 2 === 0 ? "#cc0001" : "#fff"} />
          ))}
          {/* canton (blue) covering upper 7 stripes */}
          <rect x="200" y="82" width="20" height="14" fill="#010066" />
          {/* crescent: yellow disc with offset blue disc */}
          <circle cx="208" cy="89" r="3.2" fill="#ffcc00" />
          <circle cx="209.4" cy="88.4" r="2.6" fill="#010066" />
          {/* 14-point star */}
          <g transform="translate(213.5 89)">
            <polygon
              fill="#ffcc00"
              points={Array.from({ length: 28 }).map((_, k) => {
                const a = (k / 28) * Math.PI * 2 - Math.PI / 2;
                const r = k % 2 === 0 ? 2.8 : 1.1;
                return `${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`;
              }).join(" ")}
            />
          </g>
          {/* outline */}
          <rect x="200" y="82" width="42" height="28" fill="none" stroke="#7f1d1d" strokeWidth="0.5" />
        </g>
      </motion.g>
      {/* trophy on first */}
      <motion.g
        animate={{ y: [0, -4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}
      >
        <path d="M195 145 L205 145 L207 155 Q200 162 193 155 Z" fill="#fde047" stroke="#78350f" strokeWidth="1.5" />
        <rect x="197" y="155" width="6" height="6" fill="#78350f" />
        <rect x="193" y="161" width="14" height="3" fill="#78350f" />
      </motion.g>
    </svg>
  );
}
