import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Mail, MessageCircle, Sparkles, Volume2 } from 'lucide-react';
import type { ProjectItem } from '../../data/portfolio';

function WeedbotHudVisual() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative h-full min-h-[245px] w-full overflow-hidden rounded-xl border border-emerald-500/25 bg-[#060B10] p-3 text-slate-100 select-none">
      {/* Subtle Tactical Crop Grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(16,185,129,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.22) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />

      {/* Top HUD Telemetry Bar */}
      <div className="relative z-20 flex items-center justify-between gap-2 rounded-lg border border-emerald-500/20 bg-slate-950/80 px-2.5 py-1.5 font-mono text-[10px] backdrop-blur-md">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          <span className="text-emerald-300">YOLOv8 // ROVER_CAM_01</span>
        </div>
        <div className="flex items-center gap-2.5 text-slate-300">
          <span>
            mAP: <strong className="text-emerald-400">89%</strong>
          </span>
          <span className="hidden sm:inline">
            ACC: <strong className="text-cyan-400">95%</strong>
          </span>
        </div>
      </div>

      {/* Crop & Weed Top-Down Canopy SVG */}
      <svg
        viewBox="0 0 420 190"
        className="relative z-10 mt-1 h-[175px] w-full"
        aria-hidden="true"
      >
        {/* Soil furrows */}
        <line x1="0" y1="54" x2="420" y2="54" stroke="rgba(148,163,184,0.14)" strokeDasharray="4 6" />
        <line x1="0" y1="132" x2="420" y2="132" stroke="rgba(148,163,184,0.14)" strokeDasharray="4 6" />

        {/* Crop 1 (Healthy) */}
        <g transform="translate(88 64)">
          <circle r="18" fill="rgba(16,185,129,0.18)" />
          <ellipse rx="14" ry="6" transform="rotate(-25)" fill="#10B981" fillOpacity="0.82" />
          <ellipse rx="14" ry="6" transform="rotate(35)" fill="#34D399" fillOpacity="0.78" />
          <circle r="4" fill="#A7F3D0" />
        </g>

        {/* Weed Target 1 */}
        <g transform="translate(210 92)">
          <circle r="20" fill="rgba(245,158,11,0.15)" />
          <path
            d="M0 -15 L5 -5 L15 -8 L8 2 L14 13 L2 8 L-7 15 L-5 4 L-15 -1 L-4 -6 Z"
            fill="#F59E0B"
            fillOpacity="0.85"
          />
          <circle r="3.5" fill="#FEF3C7" />
        </g>

        {/* Crop 2 (Healthy) */}
        <g transform="translate(328 58)">
          <circle r="17" fill="rgba(16,185,129,0.16)" />
          <ellipse rx="13" ry="5.5" transform="rotate(20)" fill="#10B981" fillOpacity="0.8" />
          <ellipse rx="13" ry="5.5" transform="rotate(-40)" fill="#34D399" fillOpacity="0.78" />
          <circle r="3.5" fill="#A7F3D0" />
        </g>

        {/* Weed Target 2 */}
        <g transform="translate(312 138)">
          <circle r="15" fill="rgba(245,158,11,0.14)" />
          <path
            d="M0 -11 L4 -3 L11 -5 L6 2 L10 10 L1 6 L-6 11 L-4 3 L-11 0 L-3 -4 Z"
            fill="#FB923C"
            fillOpacity="0.85"
          />
        </g>

        {/* Bounding Box: CROP 0.98 */}
        <motion.g
          initial={{ opacity: 0.7 }}
          animate={prefersReduced ? undefined : { opacity: [0.75, 1, 0.75] }}
          transition={{ duration: 2.6, repeat: Infinity }}
        >
          <rect
            x="55"
            y="34"
            width="66"
            height="60"
            rx="4"
            fill="rgba(16,185,129,0.08)"
            stroke="#34D399"
            strokeWidth="1.5"
          />
          <rect x="55" y="18" width="66" height="15" rx="3" fill="#059669" />
          <text x="61" y="29" fill="#ECFDF5" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            CROP 0.98
          </text>
        </motion.g>

        {/* Bounding Box: WEED 0.95 with targeting reticle */}
        <motion.g
          animate={prefersReduced ? undefined : { scale: [1, 1.03, 1] }}
          transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '210px 92px' }}
        >
          <rect
            x="173"
            y="58"
            width="74"
            height="68"
            rx="4"
            fill="rgba(245,158,11,0.1)"
            stroke="#F59E0B"
            strokeWidth="1.75"
          />
          {/* Crosshair */}
          <line x1="210" y1="74" x2="210" y2="110" stroke="#FBBF24" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="192" y1="92" x2="228" y2="92" stroke="#FBBF24" strokeWidth="1" strokeDasharray="2 2" />
          <rect x="173" y="42" width="68" height="15" rx="3" fill="#D97706" />
          <text x="179" y="52.5" fill="#FFFBEB" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            WEED 0.95
          </text>
        </motion.g>

        {/* Bounding Box: WEED 0.92 */}
        <motion.g
          animate={prefersReduced ? undefined : { opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 2.9, repeat: Infinity, delay: 0.6 }}
        >
          <rect
            x="284"
            y="114"
            width="56"
            height="48"
            rx="4"
            fill="rgba(251,146,60,0.09)"
            stroke="#FB923C"
            strokeWidth="1.4"
            strokeDasharray="4 2"
          />
          <rect x="284" y="99" width="62" height="14" rx="3" fill="#EA580C" />
          <text x="289" y="109" fill="#FFF7ED" fontSize="8" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            WEED 0.92
          </text>
        </motion.g>
      </svg>

      {/* Sweeping Laser Scan Line */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          animate={{ y: [0, 175, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute right-3 left-3 top-12 z-20 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_16px_3px_rgba(52,211,153,0.75)]"
        />
      )}

      {/* Bottom Telemetry Strip */}
      <div className="relative z-20 flex items-center justify-between font-mono text-[10px] text-slate-400">
        <span>ACTUATOR: ARMED</span>
        <span className="text-emerald-400">HERBICIDE SAVED · AUTONOMOUS</span>
      </div>
    </div>
  );
}

function ZapierPipelineVisual() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative flex h-[205px] w-full flex-col justify-between overflow-hidden rounded-xl border border-cyan-500/20 bg-[#070C14] p-4 text-slate-100 select-none">
      <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
        <span className="text-cyan-300">ZAPIER // EVENT STREAM</span>
        <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-emerald-300">
          MATCH 94%
        </span>
      </div>

      {/* Node-Flow Pipeline */}
      <div className="relative flex items-center justify-between gap-2 px-1 py-2">
        {/* Connecting Beams */}
        <svg
          viewBox="0 0 320 60"
          className="pointer-events-none absolute inset-x-6 top-1/2 h-12 w-[calc(100%-3rem)] -translate-y-1/2"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="beamGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#06B6D4" />
              <stop offset="50%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#34D399" />
            </linearGradient>
          </defs>
          <line
            x1="12"
            y1="30"
            x2="308"
            y2="30"
            stroke="url(#beamGrad)"
            strokeWidth="2"
            strokeOpacity="0.35"
            strokeDasharray="4 4"
          />
          {!prefersReduced && (
            <>
              <motion.circle
                r="4"
                cy="30"
                fill="#22D3EE"
                initial={{ cx: 18, opacity: 0 }}
                animate={{ cx: [18, 155], opacity: [0, 1, 1, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.circle
                r="4"
                cy="30"
                fill="#34D399"
                initial={{ cx: 165, opacity: 0 }}
                animate={{ cx: [165, 302], opacity: [0, 1, 1, 0] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  delay: 0.9,
                  ease: 'easeInOut',
                }}
              />
            </>
          )}
        </svg>

        {/* Gmail Node */}
        <div className="relative z-10 flex flex-col items-center gap-1.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-rose-400/35 bg-rose-500/15 text-rose-300 shadow-[0_0_20px_rgba(244,63,94,0.2)]">
            <Mail className="h-5 w-5" />
          </div>
          <span className="font-mono text-[10px] text-slate-300">Gmail</span>
        </div>

        {/* AI Resume Matcher Node */}
        <div className="relative z-10 flex flex-col items-center gap-1.5">
          <motion.div
            animate={
              prefersReduced
                ? undefined
                : { boxShadow: ['0 0 0 0 rgba(16,185,129,0.35)', '0 0 0 10px rgba(16,185,129,0)'] }
            }
            transition={{ duration: 2, repeat: Infinity }}
            className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/50 bg-gradient-to-br from-emerald-500/25 to-cyan-500/20 text-emerald-300"
          >
            <Sparkles className="h-6 w-6" />
          </motion.div>
          <span className="font-mono text-[10px] font-semibold text-emerald-300">
            AI Matcher
          </span>
        </div>

        {/* WhatsApp Alert Node */}
        <div className="relative z-10 flex flex-col items-center gap-1.5">
          <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.25)]">
            <MessageCircle className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-400 font-mono text-[8px] font-bold text-slate-950">
              1
            </span>
          </div>
          <span className="font-mono text-[10px] text-slate-300">WhatsApp</span>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/75 px-2.5 py-1.5 font-mono text-[10px] text-slate-300">
        <span className="truncate text-emerald-300">&gt; Alert dispatched: AI Engineer Role</span>
        <span className="shrink-0 text-slate-500">1.2s</span>
      </div>
    </div>
  );
}

function PowerBiDashboardVisual() {
  const prefersReduced = useReducedMotion();
  const bars = [44, 68, 56, 84, 72, 94];

  return (
    <div className="relative flex h-[205px] w-full flex-col justify-between overflow-hidden rounded-xl border border-amber-500/20 bg-[#080C14] p-3.5 text-slate-100 select-none">
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="text-amber-300">POWER BI // NGO OPS SUITE</span>
        <span className="text-emerald-400">LIVE SYNC</span>
      </div>

      <div className="grid grid-cols-12 items-center gap-3 py-1">
        {/* Rising Bar Chart */}
        <div className="col-span-5 flex h-24 items-end gap-1.5 rounded-lg border border-slate-800/90 bg-slate-900/60 p-2.5">
          {bars.map((height, i) => (
            <div key={i} className="flex h-full flex-1 items-end">
              <motion.div
                initial={{ height: `${height * 0.4}%` }}
                animate={
                  prefersReduced
                    ? { height: `${height}%` }
                    : { height: [`${height * 0.65}%`, `${height}%`, `${height * 0.78}%`] }
                }
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  delay: i * 0.16,
                  ease: 'easeInOut',
                }}
                className={`w-full rounded-t-sm ${
                  i === bars.length - 1
                    ? 'bg-gradient-to-t from-amber-500 to-amber-300'
                    : 'bg-gradient-to-t from-emerald-600 to-cyan-400'
                }`}
              />
            </div>
          ))}
        </div>

        {/* Multi-City Pickup Pins */}
        <div className="relative col-span-4 h-24 overflow-hidden rounded-lg border border-slate-800/90 bg-slate-900/60 p-2">
          <svg viewBox="0 0 110 80" className="h-full w-full" aria-hidden="true">
            <path
              d="M22 56 Q 55 18 86 30"
              fill="none"
              stroke="#06B6D4"
              strokeWidth="1.2"
              strokeDasharray="3 3"
              strokeOpacity="0.65"
            />
            <path
              d="M22 56 Q 48 64 78 62"
              fill="none"
              stroke="#10B981"
              strokeWidth="1.2"
              strokeDasharray="3 3"
              strokeOpacity="0.65"
            />
            {[
              { x: 22, y: 56, c: '#34D399' },
              { x: 54, y: 34, c: '#22D3EE' },
              { x: 86, y: 30, c: '#F59E0B' },
              { x: 78, y: 62, c: '#34D399' },
            ].map((pin, idx) => (
              <g key={idx}>
                {!prefersReduced && (
                  <motion.circle
                    cx={pin.x}
                    cy={pin.y}
                    r={4}
                    fill={pin.c}
                    initial={{ scale: 1, opacity: 0.65 }}
                    animate={{ scale: [1, 2.4], opacity: [0.65, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, delay: idx * 0.45 }}
                    style={{ transformOrigin: `${pin.x}px ${pin.y}px` }}
                  />
                )}
                <circle cx={pin.x} cy={pin.y} r="3" fill={pin.c} />
              </g>
            ))}
          </svg>
          <span className="absolute right-1.5 bottom-1 font-mono text-[8px] text-slate-400">
            PICKUP DENSITY
          </span>
        </div>

        {/* Delivery Efficiency Ring */}
        <div className="col-span-3 flex h-24 flex-col items-center justify-center rounded-lg border border-slate-800/90 bg-slate-900/60 p-1.5">
          <svg viewBox="0 0 56 56" className="h-14 w-14 -rotate-90" aria-hidden="true">
            <circle cx="28" cy="28" r="21" fill="none" stroke="#1E293B" strokeWidth="5" />
            <motion.circle
              cx="28"
              cy="28"
              r="21"
              fill="none"
              stroke="#10B981"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={132}
              initial={{ strokeDashoffset: 36 }}
              animate={prefersReduced ? { strokeDashoffset: 12 } : { strokeDashoffset: [24, 10, 18] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>
          <span className="-mt-9 font-mono text-[11px] font-bold text-emerald-300">92%</span>
          <span className="mt-4 font-mono text-[8px] text-slate-400">DELIVERED</span>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
        <span>RESTAURANTS → NGOs → VOLUNTEERS</span>
        <span className="text-cyan-400">DAX MODEL</span>
      </div>
    </div>
  );
}

function CropYieldMlVisual() {
  const prefersReduced = useReducedMotion();
  const models = [
    {
      name: 'Decision Tree',
      path: 'M100 24 L148 50 L138 104 L62 102 L52 52 Z',
      color: '#10B981',
      score: 'R² 0.91',
    },
    {
      name: 'SVM Kernel',
      path: 'M100 18 L156 56 L130 108 L66 96 L58 46 Z',
      color: '#06B6D4',
      score: 'R² 0.93',
    },
    {
      name: 'KNN Regressor',
      path: 'M100 28 L142 58 L144 98 L58 104 L48 58 Z',
      color: '#F59E0B',
      score: 'R² 0.89',
    },
  ];
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % models.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [prefersReduced, models.length]);

  const active = models[activeIdx];

  return (
    <div className="relative flex h-[205px] w-full flex-col justify-between overflow-hidden rounded-xl border border-emerald-500/20 bg-[#070C13] p-3.5 text-slate-100 select-none">
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="text-emerald-300">SCIKIT-LEARN // SOIL &amp; CLIMATE</span>
        <span className="rounded bg-slate-800 px-1.5 py-0.5 text-cyan-300">{active.score}</span>
      </div>

      <div className="grid grid-cols-12 items-center gap-2">
        {/* Multi-Variable Soil/Weather Radar */}
        <div className="col-span-6 flex items-center justify-center">
          <svg viewBox="0 0 200 130" className="h-[126px] w-full" aria-hidden="true">
            {/* Radar webs */}
            <polygon
              points="100,16 158,52 138,112 62,112 42,52"
              fill="none"
              stroke="rgba(148,163,184,0.22)"
              strokeWidth="1"
            />
            <polygon
              points="100,38 136,60 124,96 76,96 64,60"
              fill="none"
              stroke="rgba(148,163,184,0.16)"
              strokeWidth="1"
            />
            <motion.path
              d={active.path}
              initial={{ d: models[0].path }}
              animate={{ d: active.path }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              fill={active.color}
              fillOpacity="0.22"
              stroke={active.color}
              strokeWidth="2"
            />
            <text x="92" y="12" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">NPK</text>
            <text x="162" y="54" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">RAIN</text>
            <text x="142" y="122" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">pH</text>
            <text x="38" y="122" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">TEMP</text>
            <text x="12" y="54" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">HUM</text>
          </svg>
        </div>

        {/* Active Model Selector Nodes */}
        <div className="col-span-6 space-y-2">
          {models.map((model, idx) => {
            const isCurrent = idx === activeIdx;
            return (
              <button
                key={model.name}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIdx(idx);
                }}
                className={`flex w-full items-center justify-between rounded-lg border px-2.5 py-1.5 font-mono text-[10px] transition-colors ${
                  isCurrent
                    ? 'border-emerald-400/50 bg-emerald-500/15 text-white'
                    : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:text-slate-200'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: model.color }}
                  />
                  {model.name}
                </span>
                <span>{model.score}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
        <span>FORECAST: CROP + MARKET PRICE</span>
        <span className="text-emerald-400">INTERACTIVE</span>
      </div>
    </div>
  );
}

function SignGloveWaveVisual() {
  const prefersReduced = useReducedMotion();
  const phrases = ['"Hello, nice to meet you"', '"Please help me"', '"Thank you so much"'];
  const [phraseIdx, setPhraseIdx] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setPhraseIdx((p) => (p + 1) % phrases.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [prefersReduced, phrases.length]);

  const bars = [26, 52, 74, 42, 88, 64, 92, 48, 70, 34];

  return (
    <div className="relative flex h-[205px] w-full flex-col justify-between overflow-hidden rounded-xl border border-cyan-500/20 bg-[#070B12] p-3.5 text-slate-100 select-none">
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="text-cyan-300">ARDUINO // FLEX → SPEECH</span>
        <span className="inline-flex items-center gap-1 text-emerald-300">
          <Volume2 className="h-3 w-3" />
          AUDIO OUT
        </span>
      </div>

      <div className="grid grid-cols-12 items-center gap-3 py-1">
        {/* Flex Sensor Waveform */}
        <div className="col-span-6 rounded-lg border border-slate-800 bg-slate-900/65 p-2">
          <svg viewBox="0 0 140 62" className="h-16 w-full" aria-hidden="true">
            <motion.path
              d="M0 34 Q 18 10 35 34 T 70 34 T 105 22 T 140 34"
              initial={{ d: 'M0 34 Q 18 10 35 34 T 70 34 T 105 22 T 140 34' }}
              fill="none"
              stroke="#06B6D4"
              strokeWidth="2"
              animate={
                prefersReduced
                  ? undefined
                  : {
                      d: [
                        'M0 34 Q 18 10 35 34 T 70 34 T 105 22 T 140 34',
                        'M0 34 Q 18 52 35 28 T 70 40 T 105 14 T 140 34',
                        'M0 34 Q 18 10 35 34 T 70 34 T 105 22 T 140 34',
                      ],
                    }
              }
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.path
              d="M0 44 Q 20 26 42 44 T 84 36 T 140 44"
              fill="none"
              stroke="#10B981"
              strokeWidth="1.4"
              strokeOpacity="0.65"
            />
          </svg>
          <div className="font-mono text-[8.5px] text-slate-400">5× FLEX ADC CHANNELS</div>
        </div>

        {/* Soundwave Output Bars */}
        <div className="col-span-6 flex h-[84px] flex-col justify-between rounded-lg border border-slate-800 bg-slate-900/65 p-2">
          <div className="flex h-12 items-center justify-center gap-1">
            {bars.map((h, i) => (
              <motion.span
                key={i}
                animate={
                  prefersReduced
                    ? { height: `${h}%` }
                    : { height: [`${Math.max(18, h * 0.35)}%`, `${h}%`, `${Math.max(20, h * 0.45)}%`] }
                }
                transition={{
                  duration: 0.95 + (i % 3) * 0.2,
                  repeat: Infinity,
                  delay: i * 0.08,
                  ease: 'easeInOut',
                }}
                className="w-1.5 rounded-full bg-gradient-to-t from-emerald-500 to-cyan-300"
              />
            ))}
          </div>
          <div className="font-mono text-[8.5px] text-emerald-300">SYNTHESIZED SPEECH</div>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/75 px-2.5 py-1.5 font-mono text-[10px] text-emerald-200">
        <span className="truncate">{phrases[phraseIdx]}</span>
        <span className="shrink-0 text-slate-500">12ms</span>
      </div>
    </div>
  );
}

export function ProjectVisual({ type }: { type: ProjectItem['visualType'] }) {
  switch (type) {
    case 'weedbot':
      return <WeedbotHudVisual />;
    case 'zapier':
      return <ZapierPipelineVisual />;
    case 'powerbi':
      return <PowerBiDashboardVisual />;
    case 'cropyield':
      return <CropYieldMlVisual />;
    case 'signglove':
      return <SignGloveWaveVisual />;
  }
}
