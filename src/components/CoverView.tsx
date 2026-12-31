import React from 'react';
import { ArrowRight, Maximize2, Minimize2, RotateCcw } from 'lucide-react';
import { COVER_MOTIVATION } from '../data/motivations';

interface CoverViewProps {
  onStart: () => void;
  onViewResults?: () => void;
  answeredCount: number;
  totalQuestions: number;
  isSubmitted: boolean;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onOpenReset: () => void;
}

/**
 * Elegant futuristic mathematics & geometry SVG illustration for the Cover screen.
 * Crafted in crisp navy, electric blue, and cyan strokes.
 */
const CoverMathGraphic: React.FC = () => (
  <svg
    viewBox="0 0 460 400"
    className="w-full h-auto max-w-[440px] select-none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="covBlueCyan" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#1d4ed8" />
        <stop offset="100%" stopColor="#06b6d4" />
      </linearGradient>
      <linearGradient id="covArea" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#2563eb" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.02" />
      </linearGradient>
    </defs>

    {/* Subtle Coordinate Frame */}
    <rect
      x="20"
      y="20"
      width="420"
      height="360"
      rx="24"
      fill="#ffffff"
      stroke="#dbeafe"
      strokeWidth="1.5"
    />
    {[70, 120, 170, 220, 270, 320, 370].map((x) => (
      <line
        key={`cx-${x}`}
        x1={x}
        y1="44"
        x2={x}
        y2="356"
        stroke="#eff6ff"
        strokeWidth="1"
      />
    ))}
    {[70, 120, 170, 220, 270, 320].map((y) => (
      <line
        key={`cy-${y}`}
        x1="44"
        y1={y}
        x2="416"
        y2={y}
        stroke="#eff6ff"
        strokeWidth="1"
      />
    ))}

    {/* Axes */}
    <line x1="56" y1="295" x2="404" y2="295" stroke="#94a3b8" strokeWidth="1.4" />
    <line x1="92" y1="340" x2="92" y2="54" stroke="#94a3b8" strokeWidth="1.4" />

    {/* Shaded Gaussian / IRT Ability Bell Curve */}
    <path
      d="M 70 295 C 125 294, 155 268, 185 205 C 208 156, 225 112, 248 112 C 271 112, 288 156, 311 205 C 341 268, 371 294, 412 295 Z"
      fill="url(#covArea)"
    />
    <path
      d="M 70 295 C 125 294, 155 268, 185 205 C 208 156, 225 112, 248 112 C 271 112, 288 156, 311 205 C 341 268, 371 294, 412 295"
      fill="none"
      stroke="url(#covBlueCyan)"
      strokeWidth="3"
      strokeLinecap="round"
    />

    {/* Quadratic parabola intersecting linear line */}
    <path
      d="M 110 130 Q 210 340, 345 100"
      fill="none"
      stroke="#0b1e3d"
      strokeWidth="2"
      strokeDasharray="6 5"
      opacity="0.72"
    />
    <line
      x1="96"
      y1="262"
      x2="375"
      y2="112"
      stroke="#06b6d4"
      strokeWidth="2"
      strokeLinecap="round"
    />

    {/* Geometric Triangle Overlay */}
    <polygon
      points="170,295 248,112 326,295"
      fill="rgba(6, 182, 212, 0.08)"
      stroke="#1d4ed8"
      strokeWidth="1.6"
    />
    <line
      x1="248"
      y1="112"
      x2="248"
      y2="295"
      stroke="#0284c7"
      strokeWidth="1.3"
      strokeDasharray="4 4"
    />
    <rect
      x="248"
      y="283"
      width="12"
      height="12"
      fill="none"
      stroke="#0284c7"
      strokeWidth="1.3"
    />

    {/* Key Nodes */}
    <circle cx="248" cy="112" r="5" fill="#1d4ed8" stroke="#fff" strokeWidth="2" />
    <circle cx="170" cy="295" r="4.2" fill="#06b6d4" stroke="#fff" strokeWidth="1.5" />
    <circle cx="326" cy="295" r="4.2" fill="#06b6d4" stroke="#fff" strokeWidth="1.5" />
    <circle cx="320" cy="142" r="4.5" fill="#0b1e3d" stroke="#fff" strokeWidth="1.5" />

    {/* Mathematical Symbols & Annotations */}
    <text x="64" y="88" className="font-math" fontSize="18" fontStyle="italic" fill="#0b1e3d" opacity="0.82">
      f(x) = ax² + bx + c
    </text>
    <text x="275" y="96" className="font-mono" fontSize="12" fontWeight="600" fill="#1d4ed8">
      θ ∈ [200, 800]
    </text>
    <text x="64" y="330" className="font-math" fontSize="15" fontStyle="italic" fill="#0284c7">
      sin²θ + cos²θ = 1
    </text>
    <text x="305" y="330" className="font-math" fontSize="15" fontStyle="italic" fill="#0b1e3d">
      Σ uₙ = n·uₜ
    </text>
    <text x="342" y="218" className="font-math" fontSize="22" fill="#1d4ed8" opacity="0.35">
      √
    </text>
    <text x="112" y="205" className="font-math" fontSize="20" fill="#06b6d4" opacity="0.55">
      π
    </text>
    <text x="368" y="82" className="font-math" fontSize="20" fill="#0b1e3d" opacity="0.38">
      Δ
    </text>
  </svg>
);

export const CoverView: React.FC<CoverViewProps> = ({
  onStart,
  onViewResults,
  answeredCount,
  totalQuestions,
  isSubmitted,
  isFullscreen,
  onToggleFullscreen,
  onOpenReset,
}) => {
  const hasProgress = answeredCount > 0 || isSubmitted;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-white via-[#f3f7ff] to-[#e6f6ff] cover-math-grid relative overflow-hidden">
      {/* Subtle ambient geometric glow accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 w-96 h-96 rounded-full bg-cyan-300/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 w-96 h-96 rounded-full bg-blue-400/15 blur-3xl"
      />

      {/* Consistent Header */}
      <header className="relative z-10 w-full border-b border-blue-100/80 bg-white/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <p className="text-xs sm:text-sm font-medium text-[#0b1e3d]/80 truncate">
            {COVER_MOTIVATION.header}
          </p>
          <div className="flex items-center gap-2 shrink-0">
            {hasProgress && (
              <button
                type="button"
                onClick={onOpenReset}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                aria-label="Reset seluruh progres latihan"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">RESET PROGRES</span>
              </button>
            )}
            <button
              type="button"
              onClick={onToggleFullscreen}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0b1e3d] bg-slate-100 hover:bg-blue-50 hover:text-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              aria-label={isFullscreen ? 'Keluar dari mode layar penuh' : 'Masuk mode layar penuh'}
            >
              {isFullscreen ? (
                <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {isFullscreen ? 'KELUAR FULLSCREEN' : 'FULLSCREEN'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Hero Cover */}
      <main className="relative z-10 flex-1 flex items-center">
        <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-10 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Dominant Typography Zone */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.14em] text-blue-700 uppercase mb-4">
                <span>PERSIAPAN SNBT 2027</span>
                <span aria-hidden="true" className="text-cyan-500">·</span>
                <span className="text-[#0b1e3d]">PENGAJAR: MISTER JONAS</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight leading-[1.08] text-[#0b1e3d] mb-5 text-balance">
                PENGETAHUAN KUANTITATIF{' '}
                <span className="bg-gradient-to-r from-[#1d4ed8] via-[#0284c7] to-[#06b6d4] bg-clip-text text-transparent">
                  GACOR
                </span>{' '}
                MISTER JONAS 2
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-7">
                Simulasi latihan dan try out terstruktur berbasis pola soal UTBK terkini,
                lengkap dengan stimulus gambar koordinat, kelompok soal terpadu, pembahasan
                formal dan cara cepat gacor, narator suara otomatis, serta estimasi skor
                model IRT 200–800.
              </p>

              {/* Quiet unboxed summary metadata */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600 font-medium mb-8">
                <span className="text-[#0b1e3d] font-bold font-mono-nums">20 Soal</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="text-[#0b1e3d] font-bold font-mono-nums">16 Slide Kelompok</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>Skor IRT 200–800</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>Progres Tersimpan Otomatis</span>
              </div>

              {/* Primary CTA */}
              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onStart}
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-base font-bold text-white bg-gradient-to-r from-[#0b1e3d] via-[#1d4ed8] to-[#0284c7] hover:brightness-110 active:scale-[0.99] transition-all shadow-[0_14px_30px_-10px_rgba(29,78,216,0.5)] whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-400"
                >
                  {hasProgress && !isSubmitted
                    ? `LANJUTKAN LATIHAN (${answeredCount}/${totalQuestions})`
                    : isSubmitted
                    ? 'BUKA REVIEW & PEMBAHASAN'
                    : 'MULAI LATIHAN'}
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </button>

                {isSubmitted && onViewResults && (
                  <button
                    type="button"
                    onClick={onViewResults}
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-sm font-bold text-[#0b1e3d] bg-white border border-slate-300 hover:border-blue-400 hover:bg-blue-50 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    LIHAT SKOR IRT
                  </button>
                )}
              </div>
            </div>

            {/* Right Futuristic Math Visual Zone */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="mechanical-wave-box w-full max-w-[440px]">
                <div className="mechanical-wave-inner p-2">
                  <div className="mechanical-scan-clip" aria-hidden="true">
                    <div className="mechanical-scan-bar" />
                  </div>
                  <CoverMathGraphic />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Consistent Footer */}
      <footer className="relative z-10 w-full border-t border-blue-100/80 bg-white/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-600">
          <p className="text-center sm:text-left font-medium">{COVER_MOTIVATION.footer}</p>
          <p className="font-semibold text-[#0b1e3d] whitespace-nowrap shrink-0">
            MISTER JONAS · SNBT 2027
          </p>
        </div>
      </footer>
    </div>
  );
};
