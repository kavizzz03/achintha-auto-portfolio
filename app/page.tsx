"use client";
/**
 * Achintha Imesh — Garage Portfolio
 * Drop in as app/page.tsx (Next.js App Router + Tailwind).
 * npm i framer-motion
 */
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  useInView,
  useReducedMotion,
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
import dynamic from "next/dynamic";
import { Sora, JetBrains_Mono, Inter } from "next/font/google";

const head = Sora({ subsets: ["latin"], weight: ["600", "700"] });
const mono = JetBrains_Mono({ subsets: ["latin"] });
const body = Inter({ subsets: ["latin"] });

const CarScene = dynamic(() => import("../components/CarScene"), {
  ssr: false,
  loading: () => <div className="grid h-full place-items-center text-sm text-[#a8a59b]">Starting the 3D garage…</div>,
});

const GOLD = "#d4a84f";
const ICE = "#c9d3dd";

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
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#08090b]"
      style={{
        backgroundImage:
          "repeating-linear-gradient(180deg,#101318 0 46px,#08090b 46px 50px)",
      }}
      animate={lift ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => lift && done()}
    >
      <svg viewBox="0 0 240 150" className="w-72 sm:w-96">
        <path d="M30 130 A90 90 0 1 1 210 130" fill="none" stroke="#262b33" strokeWidth="10" strokeLinecap="round" />
        <path d="M150 52 A90 90 0 0 1 210 130" fill="none" stroke={GOLD} strokeWidth="10" strokeLinecap="round" />
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={i} x1="120" y1="28" x2="120" y2="38" stroke="#7c7a72" strokeWidth="2" transform={`rotate(${-120 + i * 30} 120 120)`} />
        ))}
        <motion.g
          style={{ originX: 0.5, originY: 1 }}
          initial={{ rotate: -120 }}
          animate={{ rotate: [-120, 112, -92] }}
          transition={{ duration: 2.4, times: [0, 0.55, 1], ease: "easeInOut" }}
        >
          <polygon points="117,120 123,120 120,34" fill={GOLD} />
        </motion.g>
        <circle cx="120" cy="120" r="9" fill="#08090b" stroke={GOLD} strokeWidth="3" />
        <text x="120" y="96" textAnchor="middle" fill={ICE} fontSize="11" className={mono.className}>
          {Math.round(p < 0.55 ? (p / 0.55) * 8000 : 8000 - ((p - 0.55) / 0.45) * 7100)} rpm
        </text>
      </svg>
      <div className="mt-6 h-2 w-72 overflow-hidden rounded-full bg-[#20252c] sm:w-96">
        <div className="h-full" style={{ width: `${p * 100}%`, background: `linear-gradient(90deg,${ICE},${GOLD})` }} />
      </div>
      <p className={`${mono.className} mt-4 text-xs tracking-widest text-[#a8a59b]`}>
        {p < 1 ? "Systems check…" : "Ignition ready — Achintha Imesh Garage"}
      </p>
    </motion.div>
  );
}

/* ───────────────────────── SECTIONS ───────────────────────── */
const Title = ({ k, children }: { k: string; children: React.ReactNode }) => (
  <div className="mb-12">
    <p className={`${mono.className} text-sm`} style={{ color: ICE }}>{k}</p>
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
  const glow = useMotionTemplate`radial-gradient(520px circle at ${mx}px ${my}px, rgba(212,168,79,0.14), transparent 60%)`;
  return (
    <motion.section id="top"
      onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set(e.clientX - r.left); my.set(e.clientY - r.top); }}
      style={{ backgroundImage: glow }}
    >
      <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-6 pt-24 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className={`${mono.className} inline-flex items-center gap-2 rounded-full border border-[#2a2f37] px-3 py-1 text-xs`} style={{ color: ICE }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="2.5"><path d="M12 22s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></svg>
            Hanwella, Colombo · Sri Lanka
          </p>
          <h1 className={`${head.className} mt-5 text-5xl font-bold leading-[1.02] text-white sm:text-7xl`}>
            Achintha<br /><span style={{ backgroundImage: "linear-gradient(100deg,#f1d9a0,#d4a84f 45%,#9a7a35)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>Imesh</span>
          </h1>
          <p className="mt-3 text-xl font-medium" style={{ color: GOLD }}>Automotive technician &amp; diagnostic specialist</p>
          <p className="mt-5 max-w-md text-lg text-[#a8a59b]">
            I diagnose, rebuild and tune engines, hybrid systems and chassis for drivers across Hanwella and the Colombo district. Scroll and the engine revs with you.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="rounded-sm px-6 py-3 font-semibold text-black transition hover:brightness-110" style={{ background: GOLD }}>See my work</a>
            <button onClick={() => setOpen(!open)} aria-pressed={open} className="rounded-sm border border-[#2a2f37] px-6 py-3 font-semibold text-white transition hover:border-[#c9d3dd] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c9d3dd]">
              {open ? "Close the bonnet" : "Open the bonnet"}
            </button>
          </div>
          <div className={`${mono.className} mt-10 inline-flex items-baseline gap-3 rounded border border-[#2a2f37] bg-[#0f1216] px-4 py-3`}>
            <motion.span className="text-3xl font-bold tabular-nums" style={{ color: GOLD }}>{readout}</motion.span>
            <span className="text-xs text-[#7c7a72]">rpm (scroll to rev)</span>
          </div>
        </div>
        <div className="relative">
          <div className="pointer-events-none absolute inset-0 grid place-items-center" aria-hidden>
            <motion.div className="aspect-square w-[85%] rounded-full border border-dashed border-[#c9d3dd]/25" animate={{ rotate: 360 }} transition={{ duration: 70, ease: "linear", repeat: Infinity }} />
            <motion.div className="absolute aspect-square w-[62%] rounded-full border border-[#d4a84f]/20" animate={{ rotate: -360 }} transition={{ duration: 45, ease: "linear", repeat: Infinity }} style={{ borderStyle: "dotted" }} />
          </div>
          <div className="relative h-[440px] sm:h-[560px]"><CarScene rpm={rpm} open={open} onOpen={() => setOpen(true)} /></div>
        </div>
      </div>
    </motion.section>
  );
}

function Marquee() {
  const items = ["Engine rebuilds", "ECU diagnostics", "Hybrid & EV service", "Brakes & suspension", "Wheel alignment", "Hanwella, Sri Lanka"];
  return (
    <div className="overflow-hidden border-y border-[#2a2f37] bg-[#d4a84f] py-3" aria-hidden>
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
        <div className="absolute left-3 top-0 h-full w-1 bg-[#20252c]" />
        <motion.div className="absolute left-3 top-0 w-1" style={{ height: h, background: `linear-gradient(${ICE},${GOLD})` }} />
        <motion.div className="absolute -left-0.5 z-10 grid h-8 w-8 place-items-center rounded-full bg-[#08090b] ring-2" style={{ top: h, ["--tw-ring-color" as string]: GOLD }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="2.5"><path d="M14 6l4 4-9 9H5v-4z" /></svg>
        </motion.div>
        <div className="space-y-8">
          {JOBS.map((j) => (
            <div key={j.role} className="group relative rounded border border-[#2a2f37] bg-[#0f1216] p-6 transition hover:border-[#d4a84f]">
              {[["left-1.5 top-1.5"], ["right-1.5 top-1.5"], ["left-1.5 bottom-1.5"], ["right-1.5 bottom-1.5"]].map(([c]) => (
                <span key={c} className={`absolute ${c} h-2 w-2 rounded-full bg-[#2a2f37] transition group-hover:bg-[#d4a84f] group-hover:shadow-[0_0_8px_#d4a84f]`} />
              ))}
              <p className={`${mono.className} text-xs`} style={{ color: ICE }}>{j.yr}</p>
              <h3 className={`${head.className} mt-1 text-2xl font-bold text-white`}>{j.role}</h3>
              <p className="text-sm text-[#a8a59b]">{j.at}</p>
              <p className="mt-3 text-[#e9e4d8]">{j.note}</p>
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
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={ICE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={ICONS[i % 4]} /></svg>
);

function Toolbox() {
  const [open, setOpen] = useState<number | null>(0);
  const [lid, setLid] = useState(false);
  return (
    <section id="skills" className="mx-auto max-w-4xl px-6 py-28">
      <Title k="Skills and tools">The rolling toolbox</Title>
      <motion.div onViewportEnter={() => setTimeout(() => setLid(true), 500)} viewport={{ once: true, amount: 0.4 }}
        className="rounded-lg border-4 border-[#3a0d14] p-3 shadow-[0_30px_80px_-30px_#d4a84faa]" style={{ backgroundImage: "linear-gradient(#14181e,#0b0c0f)" }}>
        {/* lid + top tray */}
        <div className="relative mb-3 h-28" style={{ perspective: 900 }}>
          <div className="absolute inset-0 flex items-center justify-around rounded bg-[#07080a] px-4">
            {["Torque wrench", "OBD-II scanner", "Spark plug", "Multimeter"].map((t, i) => (
              <motion.div key={t} className="grid justify-items-center gap-1 text-xs text-[#a8a59b]" animate={lid ? { y: 0, opacity: 1 } : { y: 14, opacity: 0 }} transition={{ delay: 0.5 + i * 0.12 }}>
                <Icon i={[0, 1, 3, 1][i]} size={34} />{t}
              </motion.div>
            ))}
          </div>
          <motion.button onClick={() => setLid(!lid)} aria-label={lid ? "Close toolbox lid" : "Open toolbox lid"}
            className="absolute inset-0 rounded border-2 border-[#3a0d14] bg-gradient-to-b from-[#7d1f2c] to-[#4a1019] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c9d3dd]"
            style={{ originY: 0, backfaceVisibility: "hidden", transformStyle: "preserve-3d" }}
            animate={{ rotateX: lid ? -104 : 0 }} transition={{ type: "spring", stiffness: 60, damping: 11 }}>
            <span className="absolute left-1/2 top-1/2 h-3 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#f1d9a0] to-[#9a7a35]" />
          </motion.button>
        </div>
        {DRAWERS.map((d, i) => (
          <div key={d.name} className="mb-2 last:mb-0 overflow-hidden rounded border border-[#2a2f37] bg-[#161a20]">
            <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}
              className="flex w-full items-center justify-between px-5 py-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c9d3dd]">
              <span className={`${head.className} text-lg font-bold text-white`}>{d.name}</span>
              <motion.span className="h-2 w-16 rounded-full" style={{ background: "linear-gradient(#e9e4d8,#8a8576)" }} animate={{ x: open === i ? -18 : 0 }} />
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ type: "spring", stiffness: 160, damping: 22 }} className="overflow-hidden bg-[#07080a]">
                  <div className="grid gap-6 p-5 sm:grid-cols-2">
                    <ul className="grid grid-cols-2 gap-2">
                      {d.tools.map((t, ti) => (
                        <motion.li key={t} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: ti * 0.07 }}
                          className="flex items-center gap-2 rounded border border-[#2a2f37] p-2 text-sm text-[#e9e4d8]"><Icon i={ti + i} />{t}</motion.li>
                      ))}
                    </ul>
                    <div className="space-y-4">
                      {d.skills.map(([sk, v]) => (
                        <div key={sk as string}>
                          <div className={`${mono.className} mb-1 flex justify-between text-xs text-[#a8a59b]`}><span>{sk}</span><span style={{ color: GOLD }}>{Math.round((v as number) * 1.5)} Nm</span></div>
                          <div className="h-2 rounded bg-[#20252c]"><motion.div className="h-2 rounded" style={{ background: GOLD }} initial={{ width: 0 }} animate={{ width: `${v}%` }} transition={{ duration: 0.8 }} /></div>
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
        background: "#0a0f18",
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
                <motion.rect x="1" y="1" width="calc(100% - 2px)" height="calc(100% - 2px)" fill="none" stroke={ICE} strokeWidth="1.5"
                  variants={{ h: { pathLength: 0 }, v: { pathLength: 1, transition: { duration: 1.6 } } }} />
              </svg>
              <p className={`${mono.className} text-xs`} style={{ color: ICE }}>{c.y}</p>
              <h3 className={`${head.className} mt-2 text-xl font-bold text-white`}>{c.t}</h3>
              <p className="mt-1 text-sm text-[#a8a59b]">{c.s}</p>
              <div className={`${head.className} absolute bottom-3 right-3 -rotate-12 rounded-full border-2 px-3 py-1 text-xs font-bold opacity-0 transition group-hover:scale-100 group-hover:opacity-100 scale-150`} style={{ borderColor: GOLD, color: GOLD }}>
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
          <motion.button key={p.n} onClick={() => setSel(i)} whileHover="up" initial="down" className="relative pb-6 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c9d3dd]">
            <span className="absolute bottom-0 left-4 h-24 w-3 rounded-t bg-[#262b33]" />
            <span className="absolute bottom-0 right-4 h-24 w-3 rounded-t bg-[#262b33]" />
            <motion.div variants={{ down: { y: 0 }, up: { y: -26 } }} transition={{ type: "spring", stiffness: 120, damping: 14 }}
              className="relative mx-2 rounded border border-[#2a2f37] bg-[#101318] p-7">
              {/* set img: "/projects/your-photo.jpg" in PROJECTS to show a real photo */}
              <div className="mb-4 grid h-28 place-items-center overflow-hidden rounded" style={{ background: "linear-gradient(135deg,#14181e,#07080a)" }}>
                {"img" in p && (p as { img?: string }).img ? <img src={(p as { img?: string }).img} alt={p.n} className="h-full w-full object-cover" /> : <Icon i={PROJECTS.indexOf(p)} size={44} />}
              </div>
              <p className={`${mono.className} text-xs`} style={{ color: ICE }}>{p.tag}</p>
              <h3 className={`${head.className} mt-1 text-2xl font-bold text-white`}>{p.n}</h3>
              <p className="mt-2 text-[#a8a59b]">{p.problem}</p>
              <p className={`${mono.className} mt-4 text-xs`} style={{ color: GOLD }}>Open inspection report</p>
            </motion.div>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {sel !== null && (
          <motion.div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSel(null)}>
            <motion.div role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()} initial={{ y: 40, scale: 0.96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 40 }}
              className="w-full max-w-lg rounded border-2 bg-[#0f1216] p-8" style={{ borderColor: GOLD }}>
              <p className={`${mono.className} text-xs`} style={{ color: ICE }}>Vehicle inspection report</p>
              <h3 className={`${head.className} mt-1 text-3xl font-bold text-white`}>{PROJECTS[sel].n}</h3>
              <dl className="mt-6 space-y-4 text-[#e9e4d8]">
                {[["Problem diagnosed", PROJECTS[sel].problem], ["Parts replaced", PROJECTS[sel].parts], ["Test result", PROJECTS[sel].result]].map(([k, v]) => (
                  <div key={k}><dt className={`${mono.className} text-xs text-[#7c7a72]`}>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
              <button onClick={() => setSel(null)} className="mt-8 rounded-sm px-5 py-2 font-semibold text-black" style={{ background: GOLD }}>Close report</button>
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
      <div className="pointer-events-none absolute left-1/2 top-0 h-full w-[70%] -translate-x-1/2 opacity-30" style={{ background: "conic-gradient(from 180deg at 50% 0%,transparent 40%,#e9c97e 50%,transparent 60%)" }} />
      <div className="relative mx-auto max-w-2xl">
        <Title k="Book a bay">Open a job card</Title>
        <motion.p className={`${mono.className} mb-6 inline-block rounded border px-3 py-1 text-sm`} style={{ color: ICE, borderColor: ICE, textShadow: `0 0 8px ${ICE}` }}
          animate={{ opacity: [1, 1, 0.55, 1, 0.7, 1] }} transition={{ duration: 3, repeat: Infinity }}>
          Bay available
        </motion.p>
        <a href="https://www.google.com/maps/search/?api=1&query=Hanwella,+Sri+Lanka" target="_blank" rel="noreferrer"
          className="mb-6 flex items-center gap-4 rounded border border-[#2a2f37] bg-[#0f1216] p-5 transition hover:border-[#c9d3dd]">
          <motion.svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="2" animate={{ y: [0, -5, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
            <path d="M12 22s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" />
          </motion.svg>
          <div>
            <p className={`${head.className} text-lg font-bold text-white`}>Workshop in Hanwella</p>
            <p className="text-sm text-[#a8a59b]">Hanwella, Colombo District, Sri Lanka. Tap for directions.</p>
          </div>
        </a>
        <div className="relative rounded border border-[#2a2f37] bg-[#0f1216] p-8">
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid gap-5">
            {[["Name", "text"], ["Email", "email"], ["Vehicle (make, model, year)", "text"]].map(([l, t]) => (
              <label key={l} className="grid gap-1 text-sm text-[#a8a59b]">{l}
                <input required type={t} className="rounded-sm border border-[#2a2f37] bg-[#08090b] px-3 py-2 text-white outline-none focus:border-[#c9d3dd]" />
              </label>
            ))}
            <label className="grid gap-1 text-sm text-[#a8a59b]">What&apos;s the problem?
              <textarea required rows={4} className="rounded-sm border border-[#2a2f37] bg-[#08090b] px-3 py-2 text-white outline-none focus:border-[#c9d3dd]" />
            </label>
            <button className="rounded-sm py-3 font-semibold text-black" style={{ background: GOLD }}>Log the job ticket</button>
          </form>
          <AnimatePresence>
            {sent && (
              <motion.div className="absolute inset-0 grid place-items-center bg-[#08090b]/90" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <motion.div className={`${head.className} -rotate-6 border-4 px-6 py-3 text-3xl font-bold`} style={{ borderColor: GOLD, color: GOLD }}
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

/* ───────────────────────── BACKGROUND ───────────────────────── */
const EMBERS = Array.from({ length: 16 }, (_, i) => ({ x: (i * 61 + 7) % 100, d: 9 + ((i * 7) % 9), s: 2 + (i % 3), dl: (i * 1.3) % 8 }));

function Gear({ size, teeth, className, dur, rev }: { size: number; teeth: number; className: string; dur: number; rev?: boolean }) {
  const circ = 2 * Math.PI * 78;
  return (
    <motion.div className={`absolute ${className}`} animate={{ rotate: rev ? -360 : 360 }} transition={{ duration: dur, ease: "linear", repeat: Infinity }}>
      <svg width={size} height={size} viewBox="0 0 200 200" fill="none" stroke="currentColor">
        <circle cx="100" cy="100" r="78" strokeWidth="22" strokeDasharray={circ / (teeth * 2)} />
        <circle cx="100" cy="100" r="66" strokeWidth="6" />
        <circle cx="100" cy="100" r="18" strokeWidth="6" />
        {[0, 60, 120].map((d) => <line key={d} x1="100" y1="34" x2="100" y2="166" strokeWidth="5" transform={`rotate(${d} 100 100)`} />)}
      </svg>
    </motion.div>
  );
}

function AmbientBg() {
  const calm = useReducedMotion();
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <div className="text-[#1a1c21]">
        <Gear size={420} teeth={16} className="-left-32 top-[12%]" dur={90} />
        <Gear size={260} teeth={10} className="left-[14%] top-[38%]" dur={56} rev />
        <Gear size={520} teeth={20} className="-right-40 top-[48%]" dur={120} rev />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[42vh] opacity-40" style={{ transform: "perspective(420px) rotateX(64deg)", transformOrigin: "bottom", WebkitMaskImage: "linear-gradient(transparent,#000 70%)", maskImage: "linear-gradient(transparent,#000 70%)" }}>
        <motion.div className="h-full w-full" style={{ backgroundImage: "linear-gradient(#c9d3dd33 1px,transparent 1px),linear-gradient(90deg,#c9d3dd33 1px,transparent 1px)", backgroundSize: "60px 60px" }}
          animate={calm ? undefined : { backgroundPositionY: ["0px", "60px"] }} transition={{ duration: 2.4, ease: "linear", repeat: Infinity }} />
      </div>
      {!calm && EMBERS.map((e, i) => (
        <motion.span key={i} className="absolute bottom-0 rounded-full" style={{ left: `${e.x}%`, width: e.s, height: e.s, background: GOLD, boxShadow: `0 0 8px ${GOLD}` }}
          animate={{ y: ["0vh", "-100vh"], opacity: [0, 0.9, 0] }} transition={{ duration: e.d, delay: e.dl, ease: "easeOut", repeat: Infinity }} />
      ))}
    </div>
  );
}

/* ───────────────────────── NEW SECTIONS ───────────────────────── */
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const v = useMotionValue(0);
  const txt = useTransform(v, (n) => Math.round(n) + suffix);
  useEffect(() => {
    if (!inView) return;
    const c = animate(v, to, { duration: 2, ease: "easeOut" });
    return () => c.stop();
  }, [inView, to, v]);
  return <motion.span ref={ref}>{txt}</motion.span>;
}

function Gauge({ label, to, suffix, pct }: { label: string; to: number; suffix: string; pct: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true });
  const f = useMotionValue(0);
  const dash = useTransform(f, (n) => `${n * 235.6} 314.16`);
  useEffect(() => {
    if (!inView) return;
    const c = animate(f, pct, { duration: 2, ease: "easeOut" });
    return () => c.stop();
  }, [inView, pct, f]);
  return (
    <div className="grid justify-items-center gap-2">
      <div className="relative h-36 w-36 sm:h-40 sm:w-40">
        <svg ref={ref} viewBox="0 0 120 120" className="h-full w-full rotate-[135deg]">
          <circle cx="60" cy="60" r="50" fill="none" stroke="#20252c" strokeWidth="8" strokeLinecap="round" strokeDasharray="235.6 314.16" />
          <motion.circle cx="60" cy="60" r="50" fill="none" stroke={GOLD} strokeWidth="8" strokeLinecap="round" style={{ strokeDasharray: dash, filter: `drop-shadow(0 0 6px ${GOLD})` }} />
        </svg>
        <div className={`${head.className} absolute inset-0 grid place-items-center text-3xl font-bold text-white`}><Counter to={to} suffix={suffix} /></div>
      </div>
      <p className="max-w-[9rem] text-center text-sm text-[#a8a59b]">{label}</p>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-28">
      <Title k="About">The mechanic behind the bay</Title>
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-4 text-lg text-[#e9e4d8]">
          <p>I&apos;m Achintha Imesh, an automotive engineer and mechanic working out of Hanwella, in the Colombo district of Sri Lanka.</p>
          <p>Most of my days go into finding the real cause of a fault, not just clearing a warning light. I explain what I found, quote it plainly, and test the car on the road before it goes back to you.</p>
          <p className="text-[#a8a59b]">Petrol, diesel and hybrid cars are all welcome, from daily commuters to weekend builds.</p>
        </div>
        {/* placeholder numbers: replace with Achintha's real figures */}
        <div className="grid grid-cols-2 gap-6 rounded-lg border border-[#2a2f37] bg-[#0f1216]/80 p-6 backdrop-blur sm:grid-cols-4 lg:grid-cols-2">
          <Gauge label="Vehicles serviced" to={320} suffix="+" pct={0.85} />
          <Gauge label="Engines rebuilt" to={45} suffix="+" pct={0.6} />
          <Gauge label="Years in the bay" to={8} suffix="" pct={0.5} />
          <Gauge label="Customers who return" to={96} suffix="%" pct={0.96} />
        </div>
      </div>
    </section>
  );
}

const SERVICES = [
  ["Full service & oil change", "Filters, fluids and a 30-point check."],
  ["Engine rebuild & repair", "Teardown, measuring and rebuild to spec."],
  ["ECU diagnostics", "Scan, live data and wiring faults traced."],
  ["Hybrid & EV care", "Battery, inverter and cooling-loop service."],
  ["Brakes & suspension", "Pads, discs, shocks, bushings and arms."],
  ["Wheel alignment", "Four-wheel alignment and tyre wear checks."],
  ["Air-conditioning", "Gas, leaks, compressor and cabin filters."],
  ["Pre-purchase inspection", "A written report before you buy a used car."],
];
const BRANDS = ["Toyota", "Honda", "Nissan", "Suzuki", "Mitsubishi", "Mazda", "Hyundai", "Kia", "BMW", "Mercedes-Benz"];

function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-28">
      <Title k="Services">What I fix</Title>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map(([n, d], i) => (
          <motion.div key={n} whileHover="h" className="group relative overflow-hidden rounded border border-[#2a2f37] bg-[#0f1216]/85 p-6 backdrop-blur transition hover:border-[#d4a84f]">
            <motion.span className="absolute inset-x-0 top-0 h-0.5 origin-left" style={{ background: `linear-gradient(90deg,${ICE},${GOLD})` }} variants={{ h: { scaleX: 1 } }} initial={{ scaleX: 0 }} transition={{ duration: 0.5 }} />
            <motion.div variants={{ h: { rotate: 90 } }} className="mb-4 inline-block"><Icon i={i} size={30} /></motion.div>
            <h3 className={`${head.className} text-lg font-bold text-white`}>{n}</h3>
            <p className="mt-1 text-sm text-[#a8a59b]">{d}</p>
          </motion.div>
        ))}
      </div>
      <p className="mt-10 mb-3 text-sm text-[#a8a59b]">Makes I work on regularly</p>
      <div className="flex flex-wrap gap-2">
        {BRANDS.map((b) => <span key={b} className={`${mono.className} rounded-full border border-[#2a2f37] px-3 py-1 text-xs text-[#e9e4d8]`}>{b}</span>)}
      </div>
    </section>
  );
}

const STEPS = [
  ["Book a bay", "Tell me the car and the problem. I confirm a time."],
  ["Diagnose", "Scan, inspect and test to find the root cause."],
  ["Approve the quote", "You get the parts and labour in writing first."],
  ["Repair & road test", "Fixed, test-driven and handed back with notes."],
];

function Process() {
  return (
    <section id="process" className="mx-auto max-w-6xl px-6 py-28">
      <Title k="How a repair works">From the gate to the road</Title>
      <div className="relative grid gap-6 md:grid-cols-4">
        <svg className="absolute left-0 top-7 hidden h-1 w-full md:block" aria-hidden>
          <motion.line x1="6%" y1="2" x2="94%" y2="2" stroke={ICE} strokeWidth="2" strokeDasharray="8 8" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6 }} />
        </svg>
        {STEPS.map(([n, d], i) => (
          <div key={n} className="relative">
            <motion.div className={`${head.className} relative z-10 grid h-14 w-14 place-items-center rounded-full border-2 bg-[#08090b] text-xl font-bold`} style={{ borderColor: GOLD, color: GOLD }}
              initial={{ scale: 0.6, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.25, type: "spring" }}>{i + 1}</motion.div>
            <h3 className={`${head.className} mt-4 text-xl font-bold text-white`}>{n}</h3>
            <p className="mt-1 text-sm text-[#a8a59b]">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* replace with real customer reviews */
const REVIEWS = [
  ["He found the fault two other garages missed and showed me the worn part.", "Customer, Hanwella"],
  ["Clear quote, no surprises, and the car drives like new after the engine work.", "Customer, Avissawella"],
  ["Fixed my hybrid battery warning at a fair price and explained everything.", "Customer, Colombo"],
];

function Reviews() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-28">
      <Title k="Customer feedback">What drivers say</Title>
      <div className="grid gap-6 md:grid-cols-3">
        {REVIEWS.map(([q, who], i) => (
          <motion.figure key={who} className="rounded border border-[#2a2f37] bg-[#0f1216]/85 p-6 backdrop-blur" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}>
            <div className="mb-3 flex gap-1" aria-label="5 out of 5 stars">{Array.from({ length: 5 }).map((_, k) => <svg key={k} width="16" height="16" viewBox="0 0 24 24" fill={GOLD}><path d="M12 2l3 7 7 .6-5.3 4.7 1.6 7.2L12 17.8 5.7 21.5l1.6-7.2L2 9.6 9 9z" /></svg>)}</div>
            <blockquote className="text-[#e9e4d8]">{q}</blockquote>
            <figcaption className={`${mono.className} mt-4 text-xs text-[#7c7a72]`}>{who}</figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── PAGE ───────────────────────── */
const NAV = ["about", "services", "experience", "skills", "projects", "contact"];
// placeholders: put his real number here, digits only with country code (Sri Lanka = 94)
const PHONE = "94700000000";

export default function Page() {
  const [ready, setReady] = useState(false);
  const [menu, setMenu] = useState(false);
  const rpm = useMotionValue(900);
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <main className={`${body.className} relative min-h-screen bg-[#08090b] text-[#e9e4d8] antialiased`}>
      <AnimatePresence>{!ready && <Loader done={() => setReady(true)} />}</AnimatePresence>
      <AmbientBg />
      <motion.div className="fixed inset-x-0 top-0 z-50 h-1 origin-left" style={{ scaleX: bar, background: `linear-gradient(90deg,${ICE},${GOLD})` }} />
      <nav className="fixed inset-x-0 top-0 z-40 flex items-center justify-between border-b border-[#20252c] bg-[#08090b]/80 px-6 py-4 backdrop-blur">
        <a href="#top" className={`${head.className} font-bold text-white`}>Achintha Imesh</a>
        <div className={`${mono.className} hidden items-center gap-6 text-xs md:flex`}>
          {NAV.slice(0, -1).map((n) => <a key={n} href={`#${n}`} className="capitalize text-[#a8a59b] transition hover:text-white">{n}</a>)}
          <a href="#contact" className="rounded-sm px-4 py-2 font-semibold text-black" style={{ background: GOLD }}>Book a bay</a>
        </div>
        <button className="grid h-10 w-10 place-items-center md:hidden" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>
          <svg width="24" height="24" viewBox="0 0 24 24" stroke="white" strokeWidth="2" strokeLinecap="round">{menu ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
        </button>
      </nav>
      <AnimatePresence>
        {menu && (
          <motion.div className="fixed inset-x-0 top-[64px] z-40 grid gap-1 border-b border-[#20252c] bg-[#08090b]/95 p-4 backdrop-blur md:hidden" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
            {NAV.map((n) => <a key={n} href={`#${n}`} onClick={() => setMenu(false)} className={`${head.className} rounded px-3 py-3 text-lg capitalize text-white hover:bg-[#101318]`}>{n}</a>)}
          </motion.div>
        )}
      </AnimatePresence>
      <div className="relative z-10">
        <Hero rpm={rpm} ready={ready} />
        <Marquee />
        <About />
        <Services />
        <Experience />
        <Toolbox />
        <Process />
        <Blueprints />
        <Projects />
        <Reviews />
        <Contact />
        <footer className={`${mono.className} border-t border-[#20252c] py-8 text-center text-xs text-[#7c7a72]`}>
          © 2026 Achintha Imesh · Hanwella, Colombo, Sri Lanka · Mon–Sat 8:00–18:00
        </footer>
      </div>
      <a href={`https://wa.me/${PHONE}`} target="_blank" rel="noreferrer" aria-label="Message on WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full text-black shadow-lg" style={{ background: "#25D366" }}>
        <motion.span className="absolute inset-0 rounded-full" style={{ border: "2px solid #25D366" }} animate={{ scale: [1, 1.6], opacity: [0.8, 0] }} transition={{ duration: 1.8, repeat: Infinity }} />
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 01-13.3 7.9L3 21l1.2-4.5A9 9 0 1121 12z" /><path d="M9 9c0 3 3 6 6 6l1.5-1.5-2-1-1 .8c-1-.4-1.8-1.2-2.2-2.2l.8-1-1-2z" /></svg>
      </a>
    </main>
  );
}
