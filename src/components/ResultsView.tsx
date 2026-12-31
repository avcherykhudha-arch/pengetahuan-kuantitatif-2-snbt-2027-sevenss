import React from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Maximize2,
  Minimize2,
  MinusCircle,
  RotateCcw,
  Target,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import { IRTResult } from '../types/exam';
import { RESULTS_MOTIVATION } from '../data/motivations';
import { formatDuration } from '../utils/storage';

interface ResultsViewProps {
  result: IRTResult;
  elapsedSeconds: number;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onReviewQuestions: () => void;
  onBackToCover: () => void;
  onOpenReset: () => void;
}

const ScoreGauge: React.FC<{ score: number }> = ({ score }) => {
  const ratio = Math.max(0, Math.min(1, (score - 200) / 600));
  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const arcLen = circumference * 0.75; // 270 deg gauge
  const offset = arcLen * (1 - ratio);

  return (
    <div className="relative flex flex-col items-center justify-center w-56 h-56 mx-auto">
      <svg
        viewBox="0 0 210 210"
        className="w-full h-full -rotate-[225deg]"
        role="img"
        aria-label={`Skor estimasi IRT ${score} dari rentang 200 sampai 800`}
      >
        <defs>
          <linearGradient id="irtGaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="50%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>
        </defs>
        <circle
          cx="105"
          cy="105"
          r={radius}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="16"
          strokeDasharray={`${arcLen} ${circumference}`}
          strokeLinecap="round"
        />
        <circle
          cx="105"
          cy="105"
          r={radius}
          fill="none"
          stroke="url(#irtGaugeGrad)"
          strokeWidth="16"
          strokeDasharray={`${arcLen} ${circumference}`}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center pt-2">
        <span className="text-xs font-bold tracking-wider uppercase text-blue-700">
          Skor Estimasi
        </span>
        <span className="text-5xl font-extrabold font-mono-nums text-[#0b1e3d] leading-none my-1">
          {score}
        </span>
        <span className="text-xs font-medium text-slate-500 font-mono-nums">
          Rentang 200–800
        </span>
      </div>
    </div>
  );
};

export const ResultsView: React.FC<ResultsViewProps> = ({
  result,
  elapsedSeconds,
  isFullscreen,
  onToggleFullscreen,
  onReviewQuestions,
  onBackToCover,
  onOpenReset,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#f4f7fc]">
      {/* Consistent Header */}
      <header className="sticky top-0 z-30 border-b border-blue-100 bg-white/95 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <p className="text-xs sm:text-sm font-medium text-[#0b1e3d]/85 truncate">
            {RESULTS_MOTIVATION.header}
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">RESET PROGRES</span>
            </button>
            <button
              type="button"
              onClick={onToggleFullscreen}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0b1e3d] bg-slate-100 hover:bg-blue-50 hover:text-blue-700 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              aria-label={isFullscreen ? 'Keluar dari mode layar penuh' : 'Masuk mode layar penuh'}
            >
              {isFullscreen ? (
                <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {isFullscreen ? 'KELUAR' : 'FULLSCREEN'}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Top Hero Score Card */}
        <section className="mechanical-wave-box">
          <div className="mechanical-wave-inner p-6 sm:p-8">
            <div className="mechanical-scan-clip" aria-hidden="true">
              <div className="mechanical-scan-bar" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4">
                <ScoreGauge score={result.score} />
              </div>

              <div className="lg:col-span-8 space-y-4">
                <div>
                  <p className="text-xs font-bold tracking-wider uppercase text-blue-700 mb-1">
                    Hasil Try Out · Pengetahuan Kuantitatif Gacor Mister Jonas 2
                  </p>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0b1e3d]">
                    {result.levelLabel}
                  </h1>
                  <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed max-w-2xl">
                    {result.levelDescription}
                  </p>
                </div>

                {/* Key Stats Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800 mb-1">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Benar
                    </div>
                    <p className="text-2xl font-extrabold font-mono-nums text-emerald-900">
                      {result.correctCount}
                    </p>
                  </div>

                  <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-3.5">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-800 mb-1">
                      <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      Salah
                    </div>
                    <p className="text-2xl font-extrabold font-mono-nums text-rose-900">
                      {result.wrongCount}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1">
                      <MinusCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      Kosong
                    </div>
                    <p className="text-2xl font-extrabold font-mono-nums text-slate-800">
                      {result.unansweredCount}
                    </p>
                  </div>

                  <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-3.5">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-800 mb-1">
                      <Target className="w-3.5 h-3.5" aria-hidden="true" />
                      Akurasi
                    </div>
                    <p className="text-2xl font-extrabold font-mono-nums text-blue-900">
                      {result.accuracyPercent}%
                    </p>
                  </div>
                </div>

                {/* Unboxed quiet technical IRT disclaimer */}
                <p className="text-xs text-slate-500 leading-relaxed">
                  Waktu pengerjaan:{' '}
                  <span className="font-mono-nums font-semibold text-slate-700">
                    {formatDuration(elapsedSeconds)}
                  </span>{' '}
                  · Parameter kemampuan latent (θ):{' '}
                  <span className="font-mono-nums font-semibold text-slate-700">
                    {result.theta >= 0 ? `+${result.theta}` : result.theta}
                  </span>{' '}
                  · Dihitung dengan model simulasi IRT 2PL (estimasi latihan menggunakan
                  parameter kesulitan soal konsisten, bukan skor IRT resmi SNBT).
                </p>

                {/* Primary Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={onReviewQuestions}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#0b1e3d] to-[#1d4ed8] hover:brightness-110 transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                  >
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    BUKA PEMBAHASAN SEMUA SOAL
                  </button>
                  <button
                    type="button"
                    onClick={onBackToCover}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-[#0b1e3d] bg-white border border-slate-300 hover:bg-slate-50 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    KEMBALI KE COVER
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Per-Topic Breakdown & Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
            <h2 className="text-base sm:text-lg font-extrabold text-[#0b1e3d] mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600" aria-hidden="true" />
              Evaluasi Penguasaan per Materi
            </h2>

            <div className="space-y-4">
              {result.topicStats.map((stat) => {
                const barColor =
                  stat.status === 'Kuat'
                    ? 'bg-emerald-500'
                    : stat.status === 'Cukup'
                    ? 'bg-amber-500'
                    : 'bg-rose-500';
                const labelClass =
                  stat.status === 'Kuat'
                    ? 'text-emerald-700'
                    : stat.status === 'Cukup'
                    ? 'text-amber-700'
                    : 'text-rose-700';

                return (
                  <div key={stat.topic} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <span className="font-semibold text-[#0b1e3d]">{stat.topic}</span>
                      <div className="flex items-center gap-2 text-xs font-mono-nums shrink-0">
                        <span className="text-slate-600">
                          {stat.correct}/{stat.total} benar
                        </span>
                        <span aria-hidden="true" className="text-slate-300">·</span>
                        <span className={`font-bold font-sans ${labelClass}`}>
                          {stat.status} ({stat.accuracy}%)
                        </span>
                      </div>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${barColor} transition-all duration-500`}
                        style={{ width: `${stat.accuracy}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs flex flex-col gap-5">
            <div>
              <h2 className="text-base font-extrabold text-[#0b1e3d] mb-2">
                Rekomendasi Belajar
              </h2>
              {result.weakTopics.length > 0 ? (
                <>
                  <p className="text-sm text-slate-600 mb-3">
                    Prioritaskan pendalaman konsep dan latihan Cara Cepat Gacor pada materi:
                  </p>
                  <ul className="space-y-2 list-disc pl-5 text-sm font-medium text-rose-800">
                    {result.weakTopics.map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl p-3">
                  Hebat! Tidak ada materi di bawah 50%. Pertahankan konsistensi dan coba
                  tingkatkan kecepatan waktu pengerjaan di bawah 18 menit.
                </p>
              )}
            </div>

            {result.strongTopics.length > 0 && (
              <div className="pt-4 border-t border-slate-100">
                <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2">
                  Materi Sudah Kuat
                </h3>
                <ul className="space-y-1 text-sm text-slate-700 list-disc pl-5">
                  {result.strongTopics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Consistent Footer */}
      <footer className="border-t border-blue-100 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-600">
          <p className="text-center sm:text-left font-medium">{RESULTS_MOTIVATION.footer}</p>
          <p className="font-semibold text-[#0b1e3d] whitespace-nowrap shrink-0">
            MISTER JONAS · SNBT 2027
          </p>
        </div>
      </footer>
    </div>
  );
};
