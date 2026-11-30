"use client";
/**
 * Achintha Imesh — Garage Portfolio
 * Drop in as app/page.tsx (Next.js App Router + Tailwind).
 * npm i framer-motion
 */
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  MotionValue,
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { Chakra_Petch, JetBrains_Mono, Inter } from "next/font/google";

const head = Chakra_Petch({ subsets: ["latin"], weight: ["500", "700"] });
const mono = JetBrains_Mono({ subsets: ["latin"] });
const body = Inter({ subsets: ["latin"] });

const ORANGE = "#FF5500";
const CYAN = "#00E5FF";

/* ───────────────────────── DATA (edit me) ───────────────────────── */
const JOBS = [
  { yr: "2023 – Now", role: "Senior Mechanic", at: "[Garage Name]", note: "Lead diagnostics, engine rebuilds, hybrid battery service." },
  { yr: "2021 – 2023", role: "Hybrid / EV Specialist", at: "[Garage Name]", note: "Inverter, HV battery and cooling-loop repairs on Toyota and Honda hybrids." },
  { yr: "2019 – 2021", role: "Engine Rebuilder", at: "[Garage Name]", note: "Full teardown, measuring, honing and reassembly to factory torque specs." },
  { yr: "2017 – 2019", role: "Apprentice Technician", at: "[Garage Name]", note: "Servicing, brakes, suspension and alignment under senior mechanics." },
];

const DRAWERS = [
  { name: "Engine & Transmission", tools: ["Torque wrench", "Piston ring compressor", "Micrometer", "Compression tester"], skills: [["Engine rebuild", 95], ["Gearbox overhaul", 85], ["Timing systems", 90]] },
  { name: "ECU Diagnostics & Wiring", tools: ["OBD-II scanner", "Multimeter", "Oscilloscope", "Wiring probe kit"], skills: [["Fault code analysis", 92], ["Live data & tuning", 80], ["Harness repair", 88]] },
  { name: "Hybrid & EV Systems", tools: ["HV insulation gloves", "Isolation tester", "Battery balancer", "Scan tool"], skills: [["HV battery service", 90], ["Inverter diagnosis", 82], ["Regen braking", 78]] },
  { name: "Suspension, Brakes & Alignment", tools: ["Caliper tool", "Strut spring compressor", "Alignment gauge", "Brake bleeder"], skills: [["Brake systems", 96], ["Suspension setup", 88], ["4-wheel alignment", 85]] },
];

const CERTS = [
  { t: "NVQ Level 4/5", s: "Automobile Engineering", y: "2019" },
  { t: "Hybrid Vehicle Certification", s: "High-voltage safety & service", y: "2021" },
  { t: "Technical College Diploma", s: "Automotive Technology", y: "2017" },
];

const PROJECTS = [
  { n: "2JZ Engine Rebuild", tag: "Engine", problem: "Low compression on cylinders 3 and 5, oil burning.", parts: "Rings, bearings, head gasket, valve seals", result: "Compression 170 psi on all cylinders; dyno verified.", img: "" },
  { n: "Prius Hybrid Battery & Inverter", tag: "Hybrid", problem: "Red triangle warning, P0A80 stored.", parts: "Reconditioned battery modules, inverter coolant pump", result: "Codes cleared, 600 km road test passed." },
  { n: "Custom Suspension Setup", tag: "Chassis", problem: "Body roll and uneven tyre wear.", parts: "Coilovers, bushings, adjustable arms", result: "Aligned to spec; even tyre contact patch." },
  { n: "Intermittent Stall Diagnosis", tag: "Electrical", problem: "Random stalling with no fault codes.", parts: "Crank sensor, corroded ground strap", result: "Traced with scope; no stall in 2,000 km." },
];

/* ───────────────────────── LOADER ───────────────────────── */
function Loader({ done }: { done: () => void }) {
  const [p, setP] = useState(0);
  const [lift, setLift] = useState(false);
  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const v = Math.min(1, (t - start) / 2500);
      setP(v);
      if (v < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setLift(true), 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0D0F12]"
      style={{
        backgroundImage:
          "repeating-linear-gradient(180deg,#161A20 0 46px,#0D0F12 46px 50px)",
      }}
      animate={lift ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => lift && done()}
    >
      <svg viewBox="0 0 240 150" className="w-72 sm:w-96">
        <path d="M30 130 A90 90 0 1 1 210 130" fill="none" stroke="#2a313b" strokeWidth="10" strokeLinecap="round" />
        <path d="M150 52 A90 90 0 0 1 210 130" fill="none" stroke={ORANGE} strokeWidth="10" strokeLinecap="round" />
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={i} x1="120" y1="28" x2="120" y2="38" stroke="#7b8794" strokeWidth="2" transform={`rotate(${-120 + i * 30} 120 120)`} />
        ))}
        <motion.g
          style={{ originX: 0.5, originY: 1 }}
          initial={{ rotate: -120 }}
          animate={{ rotate: [-120, 112, -92] }}
          transition={{ duration: 2.4, times: [0, 0.55, 1], ease: "easeInOut" }}
        >
          <polygon points="117,120 123,120 120,34" fill={ORANGE} />
        </motion.g>
        <circle cx="120" cy="120" r="9" fill="#0D0F12" stroke={ORANGE} strokeWidth="3" />
        <text x="120" y="96" textAnchor="middle" fill={CYAN} fontSize="11" className={mono.className}>
          {Math.round(p < 0.55 ? (p / 0.55) * 8000 : 8000 - ((p - 0.55) / 0.45) * 7100)} rpm
        </text>
      </svg>
      <div className="mt-6 h-2 w-72 overflow-hidden rounded-full bg-[#1f252d] sm:w-96">
        <div className="h-full" style={{ width: `${p * 100}%`, background: `linear-gradient(90deg,${CYAN},${ORANGE})` }} />
      </div>
      <p className={`${mono.className} mt-4 text-xs tracking-widest text-[#9aa7b4]`}>
        {p < 1 ? "Systems check…" : "Ignition ready — Achintha Imesh Garage"}
      </p>
    </motion.div>
  );
}

/* ───────────────────────── ENGINE ───────────────────────── */
const CYL = [70, 150, 230, 310];
const PHASE = [0, Math.PI, Math.PI, 0]; // 1-3-4-2 style firing layout
const R = 24; // crank throw
const L = 78; // rod length

function Cylinder({ cx, phase, angle }: { cx: number; phase: number; angle: MotionValue<number> }) {
  const pinX = useTransform(angle, (a) => cx + R * Math.sin(a + phase));
  const pinY = useTransform(angle, (a) => 318 - R * Math.cos(a + phase));
  const pistonY = useTransform(angle, (a) => {
    const s = R * Math.sin(a + phase);
    return 318 - R * Math.cos(a + phase) - Math.sqrt(L * L - s * s);
  });
  const crownY = useTransform(pistonY, (y) => y - 22);
  const spark = useTransform(angle, (a) => {
    const c = Math.cos(a + phase);
    return c > 0.96 ? 1 : 0;
  });
  return (
    <g>
      <rect x={cx - 25} y={96} width={50} height={118} rx={4} fill="#161A20" stroke="#2f3946" strokeWidth={2} />
      <motion.line x1={cx} y1={pistonY} x2={pinX} y2={pinY} stroke="#9aa7b4" strokeWidth={6} strokeLinecap="round" />
      <motion.rect x={cx - 21} y={crownY} width={42} height={30} rx={4} fill="#c7d0d9" />
      <motion.rect x={cx - 21} y={crownY} width={42} height={6} rx={2} fill="#7b8794" />
      <motion.circle cx={pinX} cy={pinY} r={7} fill="#2a313b" stroke="#c7d0d9" strokeWidth={2} />
      <rect x={cx - 4} y={80} width={8} height={18} fill="#4b5563" />
      <motion.circle cx={cx} cy={102} r={9} fill={ORANGE} style={{ opacity: spark }} />
    </g>
  );
}

function CarBay({ rpm, open }: { rpm: MotionValue<number>; open: boolean }) {
  const angle = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 40, stiffness: 120 });
  useAnimationFrame((_, dt) => {
    const boost = Math.min(Math.abs(vel.get()) / 55, 1);
    angle.set(angle.get() + dt * (0.0055 + boost * 0.03));
    rpm.set(900 + boost * 6800);
  });
  const rot = useTransform(angle, (a) => (a * 180) / Math.PI);
  const wheel = (cx: number) => (
    <g>
      <circle cx={cx} cy={300} r={44} fill="#0b0e11" stroke="#2a313b" strokeWidth={4} />
      <motion.g style={{ originX: 0.5, originY: 0.5, rotate: rot }}>
        <circle cx={cx} cy={300} r={28} fill="none" stroke="#9aa7b4" strokeWidth={3} />
        {[0, 72, 144, 216, 288].map((d) => (
          <line key={d} x1={cx} y1={300} x2={cx} y2={274} stroke="#c7d0d9" strokeWidth={4} transform={`rotate(${d} ${cx} 300)`} />
        ))}
        <circle cx={cx} cy={300} r={44} fill="none" />
      </motion.g>
    </g>
  );
  return (
    <svg viewBox="0 0 700 380" className="w-full overflow-visible" role="img" aria-label="Car with the bonnet open showing a running engine">
      <defs>
        <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b333d" /><stop offset="1" stopColor="#12161b" />
        </linearGradient>
        <linearGradient id="beam" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#FFE9B0" stopOpacity=".55" /><stop offset="1" stopColor="#FFE9B0" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="350" cy="352" rx="330" ry="9" fill="#000" opacity=".5" />
      <polygon points="50,190 -110,150 -110,250 50,212" fill="url(#beam)" />
      {/* body shell */}
      <path d="M50 336 V188 Q50 174 66 172 L330 172 L330 160 L398 84 Q404 76 414 76 L522 76 Q538 76 548 90 L598 162 L640 178 Q654 184 654 206 V336 Z" fill="url(#body)" stroke="#3a4552" strokeWidth="2" opacity=".96" />
      <path d="M344 160 L400 92 L470 92 L470 160 Z M482 160 V92 H520 L542 120 L568 160 Z" fill={CYAN} opacity=".18" />
      {/* engine bay: engine sits under a see-through fender panel */}
      <rect x="54" y="176" width="276" height="130" fill="#0a0d10" />
      <g transform="translate(130 150) scale(.46)">
        {CYL.map((cx, i) => <Cylinder key={cx} cx={cx} phase={PHASE[i]} angle={angle} />)}
        <line x1="40" y1="318" x2="360" y2="318" stroke="#4b5563" strokeWidth="5" />
        <motion.g style={{ originX: 0.5, originY: 0.5, rotate: rot }}>
          <circle cx="362" cy="318" r="22" fill="#1d232b" stroke={CYAN} strokeWidth="2" />
          {[0, 60, 120].map((d) => <line key={d} x1="362" y1="296" x2="362" y2="340" stroke={CYAN} strokeWidth="2" transform={`rotate(${d} 362 318)`} />)}
        </motion.g>
      </g>
      <motion.rect x="54" y="176" width="276" height="130" fill="#222a33" animate={{ opacity: open ? 0 : 1 }} transition={{ duration: 0.8, delay: open ? 0.5 : 0 }} />
      <rect x="50" y="306" width="604" height="30" fill="#161a20" />
      <ellipse cx="57" cy="198" rx="7" ry="13" fill="#FFE9B0" />
      <rect x="50" y="222" width="40" height="40" rx="4" fill="#0b0e11" stroke={ORANGE} strokeOpacity=".5" />
      {wheel(125)}{wheel(560)}
      {/* bonnet on hinge, lifts on hydraulic stay */}
      <motion.g style={{ originX: 1, originY: 0.5 }} animate={{ rotate: open ? 28 : 0 }} transition={{ type: "spring", stiffness: 40, damping: 12 }}>
        <path d="M54 180 L330 180 L330 160 L72 164 Q56 166 54 180 Z" fill="#3a4552" stroke={ORANGE} strokeOpacity=".8" />
      </motion.g>
    </svg>
  );
}

/* ───────────────────────── SECTIONS ───────────────────────── */
const Title = ({ k, children }: { k: string; children: React.ReactNode }) => (
  <div className="mb-12">
    <p className={`${mono.className} text-sm`} style={{ color: CYAN }}>{k}</p>
    <h2 className={`${head.className} mt-2 text-4xl font-bold text-white sm:text-5xl`}>{children}</h2>
  </div>
);

function Hero({ rpm, ready }: { rpm: MotionValue<number>; ready: boolean }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => setOpen(true), 600);
    return () => clearTimeout(t);
  }, [ready]);
  const readout = useTransform(rpm, (v) => Math.round(v).toLocaleString());
  const mx = useMotionValue(400), my = useMotionValue(300);
  const glow = useMotionTemplate`radial-gradient(520px circle at ${mx}px ${my}px, rgba(255,85,0,0.16), transparent 60%)`;
  return (
    <motion.section
      onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set(e.clientX - r.left); my.set(e.clientY - r.top); }}
      style={{ backgroundImage: glow }}
    >
      <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-6 pt-24 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className={`${mono.className} inline-flex items-center gap-2 rounded-full border border-[#2f3946] px-3 py-1 text-xs`} style={{ color: CYAN }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={ORANGE} strokeWidth="2.5"><path d="M12 22s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></svg>
            Hanwella, Colombo · Sri Lanka
          </p>
          <h1 className={`${head.className} mt-5 text-5xl font-bold leading-[1.02] text-white sm:text-7xl`}>
            Achintha<br />Imesh
          </h1>
          <p className="mt-3 text-xl font-medium" style={{ color: ORANGE }}>Automotive technician &amp; diagnostic specialist</p>
          <p className="mt-5 max-w-md text-lg text-[#9aa7b4]">
            I diagnose, rebuild and tune engines, hybrid systems and chassis for drivers across Hanwella and the Colombo district. Scroll and the engine revs with you.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="rounded-sm px-6 py-3 font-semibold text-black transition hover:brightness-110" style={{ background: ORANGE }}>See my work</a>
            <button onClick={() => setOpen(!open)} aria-pressed={open} className="rounded-sm border border-[#2f3946] px-6 py-3 font-semibold text-white transition hover:border-[#00E5FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00E5FF]">
              {open ? "Close the bonnet" : "Open the bonnet"}
            </button>
          </div>
          <div className={`${mono.className} mt-10 inline-flex items-baseline gap-3 rounded border border-[#2f3946] bg-[#12161b] px-4 py-3`}>
            <motion.span className="text-3xl font-bold tabular-nums" style={{ color: ORANGE }}>{readout}</motion.span>
            <span className="text-xs text-[#7b8794]">rpm (scroll to rev)</span>
          </div>
        </div>
        <CarBay rpm={rpm} open={open} />
      </div>
    </motion.section>
  );
}

function Marquee() {
  const items = ["Engine rebuilds", "ECU diagnostics", "Hybrid & EV service", "Brakes & suspension", "Wheel alignment", "Hanwella, Sri Lanka"];
  return (
    <div className="overflow-hidden border-y border-[#2f3946] bg-[#FF5500] py-3" aria-hidden>
      <motion.div className={`${head.className} flex w-max gap-10 whitespace-nowrap text-lg font-bold text-black`} animate={{ x: ["0%", "-50%"] }} transition={{ duration: 28, ease: "linear", repeat: Infinity }}>
        {[...items, ...items, ...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-10">{t}<svg width="18" height="18" viewBox="0 0 24 24" fill="black"><path d="M13 2L4 14h7l-1 8 9-12h-7z" /></svg></span>
        ))}
      </motion.div>
    </div>
  );
}

function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <section id="experience" className="mx-auto max-w-4xl px-6 py-28">
      <Title k="Service history">Where I&apos;ve worked</Title>
      <div ref={ref} className="relative pl-10">
        <div className="absolute left-3 top-0 h-full w-1 bg-[#1f252d]" />
        <motion.div className="absolute left-3 top-0 w-1" style={{ height: h, background: `linear-gradient(${CYAN},${ORANGE})` }} />
        <motion.div className="absolute -left-0.5 z-10 grid h-8 w-8 place-items-center rounded-full bg-[#0D0F12] ring-2" style={{ top: h, ["--tw-ring-color" as string]: ORANGE }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={ORANGE} strokeWidth="2.5"><path d="M14 6l4 4-9 9H5v-4z" /></svg>
        </motion.div>
        <div className="space-y-8">
          {JOBS.map((j) => (
            <div key={j.role} className="group relative rounded border border-[#2f3946] bg-[#12161b] p-6 transition hover:border-[#FF5500]">
              {[["left-1.5 top-1.5"], ["right-1.5 top-1.5"], ["left-1.5 bottom-1.5"], ["right-1.5 bottom-1.5"]].map(([c]) => (
                <span key={c} className={`absolute ${c} h-2 w-2 rounded-full bg-[#2f3946] transition group-hover:bg-[#FF5500] group-hover:shadow-[0_0_8px_#FF5500]`} />
              ))}
              <p className={`${mono.className} text-xs`} style={{ color: CYAN }}>{j.yr}</p>
              <h3 className={`${head.className} mt-1 text-2xl font-bold text-white`}>{j.role}</h3>
              <p className="text-sm text-[#9aa7b4]">{j.at}</p>
              <p className="mt-3 text-[#c7d0d9]">{j.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const ICONS = [
  "M14.7 6.3a4 4 0 00-5 5L3 18l3 3 6.7-6.7a4 4 0 005-5l-3 3-2.5-.5-.5-2.5z",
  "M12 14l4-5M3 18a9 9 0 1118 0",
  "M13 2L4 14h7l-1 8 9-12h-7z",
  "M9 2v6M15 2v6M7 8h10v4a5 5 0 01-10 0zM12 17v5",
];
const Icon = ({ i, size = 18 }: { i: number; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={CYAN} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={ICONS[i % 4]} /></svg>
);

function Toolbox() {
  const [open, setOpen] = useState<number | null>(0);
  const [lid, setLid] = useState(false);
  return (
    <section id="skills" className="mx-auto max-w-4xl px-6 py-28">
      <Title k="Skills and tools">The rolling toolbox</Title>
      <motion.div onViewportEnter={() => setTimeout(() => setLid(true), 500)} viewport={{ once: true, amount: 0.4 }}
        className="rounded-lg border-4 border-[#7a1d0c] p-3 shadow-[0_30px_80px_-30px_#FF5500aa]" style={{ backgroundImage: "linear-gradient(#1b2128,#0f1317)" }}>
        {/* lid + top tray */}
        <div className="relative mb-3 h-28" style={{ perspective: 900 }}>
          <div className="absolute inset-0 flex items-center justify-around rounded bg-[#0b0e11] px-4">
            {["Torque wrench", "OBD-II scanner", "Spark plug", "Multimeter"].map((t, i) => (
              <motion.div key={t} className="grid justify-items-center gap-1 text-xs text-[#9aa7b4]" animate={lid ? { y: 0, opacity: 1 } : { y: 14, opacity: 0 }} transition={{ delay: 0.5 + i * 0.12 }}>
                <Icon i={[0, 1, 3, 1][i]} size={34} />{t}
              </motion.div>
            ))}
          </div>
          <motion.button onClick={() => setLid(!lid)} aria-label={lid ? "Close toolbox lid" : "Open toolbox lid"}
            className="absolute inset-0 rounded border-2 border-[#7a1d0c] bg-gradient-to-b from-[#c4301a] to-[#8c1f0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00E5FF]"
            style={{ originY: 0, backfaceVisibility: "hidden", transformStyle: "preserve-3d" }}
            animate={{ rotateX: lid ? -104 : 0 }} transition={{ type: "spring", stiffness: 60, damping: 11 }}>
            <span className="absolute left-1/2 top-1/2 h-3 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#e5e7eb] to-[#6b7280]" />
          </motion.button>
        </div>
        {DRAWERS.map((d, i) => (
          <div key={d.name} className="mb-2 last:mb-0 overflow-hidden rounded border border-[#2f3946] bg-[#1d232b]">
            <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}
              className="flex w-full items-center justify-between px-5 py-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00E5FF]">
              <span className={`${head.className} text-lg font-bold text-white`}>{d.name}</span>
              <motion.span className="h-2 w-16 rounded-full" style={{ background: "linear-gradient(#c7d0d9,#6b7683)" }} animate={{ x: open === i ? -18 : 0 }} />
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ type: "spring", stiffness: 160, damping: 22 }} className="overflow-hidden bg-[#0b0e11]">
                  <div className="grid gap-6 p-5 sm:grid-cols-2">
                    <ul className="grid grid-cols-2 gap-2">
                      {d.tools.map((t, ti) => (
                        <motion.li key={t} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: ti * 0.07 }}
                          className="flex items-center gap-2 rounded border border-[#2f3946] p-2 text-sm text-[#c7d0d9]"><Icon i={ti + i} />{t}</motion.li>
                      ))}
                    </ul>
                    <div className="space-y-4">
                      {d.skills.map(([sk, v]) => (
                        <div key={sk as string}>
                          <div className={`${mono.className} mb-1 flex justify-between text-xs text-[#9aa7b4]`}><span>{sk}</span><span style={{ color: ORANGE }}>{Math.round((v as number) * 1.5)} Nm</span></div>
                          <div className="h-2 rounded bg-[#1f252d]"><motion.div className="h-2 rounded" style={{ background: ORANGE }} initial={{ width: 0 }} animate={{ width: `${v}%` }} transition={{ duration: 0.8 }} /></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </motion.div>
    </section>
  );
}

function Blueprints() {
  return (
    <section
      id="education"
      className="py-28"
      style={{
        background: "#0F172A",
        backgroundImage: "linear-gradient(#ffffff12 1px,transparent 1px),linear-gradient(90deg,#ffffff12 1px,transparent 1px)",
        backgroundSize: "32px 32px",
      }}
    >
      <div className="mx-auto max-w-5xl px-6">
        <Title k="Education and certificates">Technical blueprints</Title>
        <div className="grid gap-6 md:grid-cols-3">
          {CERTS.map((c) => (
            <motion.div key={c.t} className="group relative p-7" initial="h" whileInView="v" viewport={{ once: true, margin: "-80px" }}>
              <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
                <motion.rect x="1" y="1" width="calc(100% - 2px)" height="calc(100% - 2px)" fill="none" stroke={CYAN} strokeWidth="1.5"
                  variants={{ h: { pathLength: 0 }, v: { pathLength: 1, transition: { duration: 1.6 } } }} />
              </svg>
              <p className={`${mono.className} text-xs`} style={{ color: CYAN }}>{c.y}</p>
              <h3 className={`${head.className} mt-2 text-xl font-bold text-white`}>{c.t}</h3>
              <p className="mt-1 text-sm text-[#9aa7b4]">{c.s}</p>
              <div className={`${head.className} absolute bottom-3 right-3 -rotate-12 rounded-full border-2 px-3 py-1 text-xs font-bold opacity-0 transition group-hover:scale-100 group-hover:opacity-100 scale-150`} style={{ borderColor: ORANGE, color: ORANGE }}>
                CERTIFIED
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const [sel, setSel] = useState<number | null>(null);
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-28">
      <Title k="Selected work">On the lift</Title>
      <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2">
        {PROJECTS.map((p, i) => (
          <motion.button key={p.n} onClick={() => setSel(i)} whileHover="up" initial="down" className="relative pb-6 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00E5FF]">
            <span className="absolute bottom-0 left-4 h-24 w-3 rounded-t bg-[#2a313b]" />
            <span className="absolute bottom-0 right-4 h-24 w-3 rounded-t bg-[#2a313b]" />
            <motion.div variants={{ down: { y: 0 }, up: { y: -26 } }} transition={{ type: "spring", stiffness: 120, damping: 14 }}
              className="relative mx-2 rounded border border-[#2f3946] bg-[#161A20] p-7">
              {/* set img: "/projects/your-photo.jpg" in PROJECTS to show a real photo */}
              <div className="mb-4 grid h-28 place-items-center overflow-hidden rounded" style={{ background: "linear-gradient(135deg,#1b2128,#0b0e11)" }}>
                {"img" in p && (p as { img?: string }).img ? <img src={(p as { img?: string }).img} alt={p.n} className="h-full w-full object-cover" /> : <Icon i={PROJECTS.indexOf(p)} size={44} />}
              </div>
              <p className={`${mono.className} text-xs`} style={{ color: CYAN }}>{p.tag}</p>
              <h3 className={`${head.className} mt-1 text-2xl font-bold text-white`}>{p.n}</h3>
              <p className="mt-2 text-[#9aa7b4]">{p.problem}</p>
              <p className={`${mono.className} mt-4 text-xs`} style={{ color: ORANGE }}>Open inspection report</p>
            </motion.div>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {sel !== null && (
          <motion.div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSel(null)}>
            <motion.div role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()} initial={{ y: 40, scale: 0.96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 40 }}
              className="w-full max-w-lg rounded border-2 bg-[#12161b] p-8" style={{ borderColor: ORANGE }}>
              <p className={`${mono.className} text-xs`} style={{ color: CYAN }}>Vehicle inspection report</p>
              <h3 className={`${head.className} mt-1 text-3xl font-bold text-white`}>{PROJECTS[sel].n}</h3>
              <dl className="mt-6 space-y-4 text-[#c7d0d9]">
                {[["Problem diagnosed", PROJECTS[sel].problem], ["Parts replaced", PROJECTS[sel].parts], ["Test result", PROJECTS[sel].result]].map(([k, v]) => (
                  <div key={k}><dt className={`${mono.className} text-xs text-[#7b8794]`}>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
              <button onClick={() => setSel(null)} className="mt-8 rounded-sm px-5 py-2 font-semibold text-black" style={{ background: ORANGE }}>Close report</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="relative overflow-hidden px-6 py-28">
      <div className="pointer-events-none absolute left-1/2 top-0 h-full w-[70%] -translate-x-1/2 opacity-30" style={{ background: "conic-gradient(from 180deg at 50% 0%,transparent 40%,#FFB36B 50%,transparent 60%)" }} />
      <div className="relative mx-auto max-w-2xl">
        <Title k="Book a bay">Open a job card</Title>
        <motion.p className={`${mono.className} mb-6 inline-block rounded border px-3 py-1 text-sm`} style={{ color: CYAN, borderColor: CYAN, textShadow: `0 0 8px ${CYAN}` }}
          animate={{ opacity: [1, 1, 0.55, 1, 0.7, 1] }} transition={{ duration: 3, repeat: Infinity }}>
          Bay available
        </motion.p>
        <a href="https://www.google.com/maps/search/?api=1&query=Hanwella,+Sri+Lanka" target="_blank" rel="noreferrer"
          className="mb-6 flex items-center gap-4 rounded border border-[#2f3946] bg-[#12161b] p-5 transition hover:border-[#00E5FF]">
          <motion.svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke={ORANGE} strokeWidth="2" animate={{ y: [0, -5, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
            <path d="M12 22s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" />
          </motion.svg>
          <div>
            <p className={`${head.className} text-lg font-bold text-white`}>Workshop in Hanwella</p>
            <p className="text-sm text-[#9aa7b4]">Hanwella, Colombo District, Sri Lanka. Tap for directions.</p>
          </div>
        </a>
        <div className="relative rounded border border-[#2f3946] bg-[#12161b] p-8">
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid gap-5">
            {[["Name", "text"], ["Email", "email"], ["Vehicle (make, model, year)", "text"]].map(([l, t]) => (
              <label key={l} className="grid gap-1 text-sm text-[#9aa7b4]">{l}
                <input required type={t} className="rounded-sm border border-[#2f3946] bg-[#0D0F12] px-3 py-2 text-white outline-none focus:border-[#00E5FF]" />
              </label>
            ))}
            <label className="grid gap-1 text-sm text-[#9aa7b4]">What&apos;s the problem?
              <textarea required rows={4} className="rounded-sm border border-[#2f3946] bg-[#0D0F12] px-3 py-2 text-white outline-none focus:border-[#00E5FF]" />
            </label>
            <button className="rounded-sm py-3 font-semibold text-black" style={{ background: ORANGE }}>Log the job ticket</button>
          </form>
          <AnimatePresence>
            {sent && (
              <motion.div className="absolute inset-0 grid place-items-center bg-[#0D0F12]/90" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <motion.div className={`${head.className} -rotate-6 border-4 px-6 py-3 text-3xl font-bold`} style={{ borderColor: ORANGE, color: ORANGE }}
                  initial={{ scale: 3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.2 }}>
                  Job ticket logged
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── PAGE ───────────────────────── */
export default function Page() {
  const [ready, setReady] = useState(false);
  const rpm = useMotionValue(900);
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <main className={`${body.className} min-h-screen bg-[#0D0F12] text-[#c7d0d9] antialiased`} style={{ backgroundImage: "radial-gradient(#ffffff08 1px,transparent 1px)", backgroundSize: "6px 6px" }}>
      <AnimatePresence>{!ready && <Loader done={() => setReady(true)} />}</AnimatePresence>
      <nav className="fixed inset-x-0 top-0 z-40 flex items-center justify-between border-b border-[#1f252d] bg-[#0D0F12]/80 px-6 py-4 backdrop-blur">
        <span className={`${head.className} font-bold text-white`}>Achintha Imesh</span>
        <div className={`${mono.className} hidden gap-6 text-xs sm:flex`}>
          {["experience", "skills", "education", "projects", "contact"].map((s) => (
            <a key={s} href={`#${s}`} className="capitalize text-[#9aa7b4] hover:text-white">{s}</a>
          ))}
        </div>
      </nav>
      <motion.div className="fixed inset-x-0 top-0 z-50 h-1 origin-left" style={{ scaleX: bar, background: `linear-gradient(90deg,${CYAN},${ORANGE})` }} />
      <Hero rpm={rpm} ready={ready} />
      <Marquee />
      <Experience />
      <Toolbox />
      <Blueprints />
      <Projects />
      <Contact />
      <footer className={`${mono.className} border-t border-[#1f252d] py-8 text-center text-xs text-[#7b8794]`}>
        © 2026 Achintha Imesh · Hanwella, Colombo, Sri Lanka
      </footer>
    </main>
  );
}