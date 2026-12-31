import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Flag,
  Home,
  LayoutGrid,
  Lock,
  Maximize2,
  Minimize2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { QuestionItem, QuestionSlideGroup } from '../types/exam';
import { SLIDE_MOTIVATIONS } from '../data/motivations';
import { isAnswerCorrect, isQuestionAnswered } from '../utils/scoring';
import { formatDuration } from '../utils/storage';
import { SpeechNarratorState } from '../hooks/useSpeechNarrator';
import { NarrationControls } from './NarrationControls';
import {
  MatrixFormulaQ16,
  PiecewiseFormulaQ5,
  PQComparisonTable,
  PrismTriangleQ911,
  SPLTVFormulaQ17,
  TriangleGridQ4,
} from './MathDiagrams';

interface ExamWorkspaceProps {
  slides: QuestionSlideGroup[];
  currentSlideIndex: number;
  answers: Record<number, string>;
  flagged: number[];
  elapsedSeconds: number;
  isSubmitted: boolean;
  isFullscreen: boolean;
  narrator: SpeechNarratorState;
  onSelectAnswer: (questionId: number, value: string) => void;
  onToggleFlag: (questionId: number) => void;
  onGoToSlide: (slideIndex: number) => void;
  onOpenExplanation: (question: QuestionItem) => void;
  onSubmitTryOut: () => void;
  onViewResults: () => void;
  onBackToCover: () => void;
  onOpenReset: () => void;
  onToggleFullscreen: () => void;
}

export const ExamWorkspace: React.FC<ExamWorkspaceProps> = ({
  slides,
  currentSlideIndex,
  answers,
  flagged,
  elapsedSeconds,
  isSubmitted,
  isFullscreen,
  narrator,
  onSelectAnswer,
  onToggleFlag,
  onGoToSlide,
  onOpenExplanation,
  onSubmitTryOut,
  onViewResults,
  onBackToCover,
  onOpenReset,
  onToggleFullscreen,
}) => {
  const [showMobileNav, setShowMobileNav] = useState(false);

  const slide = slides[currentSlideIndex] ?? slides[0];
  const motivation = SLIDE_MOTIVATIONS[currentSlideIndex] ?? SLIDE_MOTIVATIONS[0];

  const totalQuestions = useMemo(
    () => slides.reduce((sum, s) => sum + s.questions.length, 0),
    [slides]
  );

  const answeredCount = useMemo(
    () =>
      slides.reduce(
        (sum, s) =>
          sum + s.questions.filter((q) => isQuestionAnswered(answers[q.id])).length,
        0
      ),
    [slides, answers]
  );

  const unansweredCount = totalQuestions - answeredCount;
  const progressPercent = Math.round((answeredCount / totalQuestions) * 100);

  const hasLeftVisualStimulus =
    slide.isSharedStimulus ||
    slide.stimulusVisual === 'triangle-grid-q4' ||
    slide.stimulusVisual === 'prism-triangle-q9-11';

  const renderStimulusVisual = () => {
    switch (slide.stimulusVisual) {
      case 'triangle-grid-q4':
        return <TriangleGridQ4 />;
      case 'prism-triangle-q9-11':
        return <PrismTriangleQ911 />;
      default:
        return null;
    }
  };

  const renderQuestionCard = (q: QuestionItem) => {
    const userVal = answers[q.id];
    const answered = isQuestionAnswered(userVal);
    const isFlagged = flagged.includes(q.id);
    const correct = isSubmitted && answered && isAnswerCorrect(q, userVal);

    return (
      <article
        key={q.id}
        id={`soal-${q.id}`}
        className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4"
      >
        {/* Question Header Row */}
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-md bg-[#0b1e3d] text-white font-mono-nums text-xs font-bold shrink-0">
                Soal {q.id}
              </span>
              {isSubmitted ? (
                answered ? (
                  correct ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Benar
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700">
                      <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      Salah (Kunci: {q.correctAnswer})
                    </span>
                  )
                ) : (
                  <span className="text-xs font-semibold text-amber-700">
                    Belum dijawab (Kunci: {q.correctAnswer})
                  </span>
                )
              ) : answered ? (
                <span className="text-xs font-semibold text-emerald-700">Sudah dijawab</span>
              ) : (
                <span className="text-xs font-medium text-amber-700">Belum dijawab</span>
              )}
            </div>
            <p className="text-xs font-medium text-slate-500 truncate">
              {q.topic} · {q.difficultyLabel}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onToggleFlag(q.id)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
              isFlagged
                ? 'bg-amber-50 text-amber-800 border-amber-300'
                : 'bg-white text-slate-500 border-slate-200 hover:text-amber-700 hover:border-amber-300'
            }`}
            aria-pressed={isFlagged}
            aria-label={
              isFlagged
                ? `Hapus tanda ragu untuk soal ${q.id}`
                : `Tandai soal ${q.id} untuk ditinjau`
            }
          >
            <Flag className="w-3.5 h-3.5" aria-hidden="true" />
            {isFlagged ? 'Ditandai' : 'Tandai'}
          </button>
        </div>

        {/* Specific Question Math Blocks */}
        {q.mathBlock === 'piecewise-q5' && <PiecewiseFormulaQ5 />}
        {q.mathBlock === 'matrix-pq-q16' && <MatrixFormulaQ16 />}
        {q.mathBlock === 'spltv-pq-q17' && <SPLTVFormulaQ17 />}

        {/* Question Prompt */}
        <div className="space-y-2">
          {q.prompt.split('\n').map((line, idx) => (
            <p
              key={idx}
              className="text-[15px] sm:text-base font-medium leading-relaxed text-[#0b1e3d]"
            >
              {line}
            </p>
          ))}
        </div>

        {/* Statements (1)-(4) or (1)-(2) */}
        {q.statements && q.statements.length > 0 && (
          <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 space-y-2">
            {q.statements.map((st, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#0b1e3d] font-medium"
              >
                <span className="font-mono-nums font-bold text-blue-700 shrink-0">
                  ({idx + 1})
                </span>
                <span className="font-math text-base leading-snug">{st}</span>
              </div>
            ))}
          </div>
        )}

        {/* P vs Q Comparison Table */}
        {q.pqTable && (
          <PQComparisonTable
            data={q.pqTable}
            isMatrixP={q.mathBlock === 'matrix-pq-q16'}
          />
        )}

        {/* Answer Area */}
        {q.type === 'short-answer' ? (
          <div className="space-y-2 pt-1">
            <label
              htmlFor={`input-q-${q.id}`}
              className="block text-sm font-semibold text-[#0b1e3d]"
            >
              Jawaban (bilangan cacah):
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <input
                id={`input-q-${q.id}`}
                type="text"
                inputMode="numeric"
                value={userVal ?? ''}
                disabled={isSubmitted}
                onChange={(e) => {
                  // Allow digits only for clean bilangan cacah entry
                  const cleaned = e.target.value.replace(/[^\d]/g, '');
                  onSelectAnswer(q.id, cleaned);
                }}
                placeholder="Ketik angka..."
                className={`w-48 px-4 py-3 text-lg font-mono-nums font-bold rounded-xl border-2 bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                  isSubmitted
                    ? correct
                      ? 'border-emerald-500 bg-emerald-50/40 text-emerald-900'
                      : 'border-rose-400 bg-rose-50/40 text-rose-900'
                    : answered
                    ? 'border-blue-600 text-[#0b1e3d]'
                    : 'border-slate-300 text-[#0b1e3d]'
                }`}
              />
              {q.shortAnswerHint && (
                <span className="text-xs text-slate-500">{q.shortAnswerHint}</span>
              )}
            </div>
          </div>
        ) : (
          <div
            className="grid grid-cols-1 gap-2.5 pt-1"
            role="radiogroup"
            aria-label={`Pilihan jawaban untuk soal ${q.id}`}
          >
            {q.options?.map((opt) => {
              const selected =
                (userVal ?? '').toUpperCase() === opt.label.toUpperCase();
              const isCorrectOption =
                opt.label.toUpperCase() === q.correctAnswer.toUpperCase();

              let styleClasses =
                'border-slate-200 bg-white text-[#0b1e3d] hover:border-blue-400 hover:bg-blue-50/50';
              let letterClasses =
                'bg-slate-100 text-[#0b1e3d] border border-slate-200';

              if (isSubmitted) {
                if (isCorrectOption) {
                  styleClasses =
                    'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                  letterClasses = 'bg-emerald-600 text-white border-emerald-600';
                } else if (selected && !isCorrectOption) {
                  styleClasses = 'border-rose-400 bg-rose-50 text-rose-950';
                  letterClasses = 'bg-rose-600 text-white border-rose-600';
                } else {
                  styleClasses = 'border-slate-200 bg-slate-50/70 text-slate-500';
                }
              } else if (selected) {
                styleClasses =
                  'border-blue-600 bg-blue-50/80 text-[#0b1e3d] font-semibold shadow-xs';
                letterClasses = 'bg-blue-600 text-white border-blue-600';
              }

              return (
                <button
                  key={opt.label}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  disabled={isSubmitted}
                  onClick={() => onSelectAnswer(q.id, opt.label)}
                  className={`w-full text-left flex items-center gap-3 px-3.5 py-3 rounded-xl border-2 transition-all min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${styleClasses} ${
                    isSubmitted ? 'cursor-default' : 'cursor-pointer active:scale-[0.995]'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono-nums text-sm font-bold shrink-0 ${letterClasses}`}
                  >
                    {opt.label}
                  </span>
                  <span className="text-sm sm:text-[15px] leading-snug flex-1">
                    {opt.text}
                  </span>
                  {isSubmitted && isCorrectOption && (
                    <span className="text-xs font-bold text-emerald-700 shrink-0">
                      Kunci
                    </span>
                  )}
                  {isSubmitted && selected && !isCorrectOption && (
                    <span className="text-xs font-bold text-rose-700 shrink-0">
                      Pilihanmu
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Narration & Pembahasan Footer Row per Question */}
        <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <NarrationControls
            narrator={narrator}
            questionId={q.id}
            canReadExplanation={isSubmitted}
            compact
            onReadQuestion={() =>
              narrator.speak(q.ttsQuestionText, 'question', q.id, q.lang ?? 'id-ID')
            }
            onReadExplanation={() =>
              narrator.speak(
                q.explanation.ttsSummary,
                'explanation',
                q.id,
                q.lang ?? 'id-ID'
              )
            }
          />

          <button
            type="button"
            onClick={() => onOpenExplanation(q)}
            disabled={!isSubmitted}
            title={
              isSubmitted
                ? `Buka pembahasan Soal ${q.id}`
                : 'Selesaikan try out terlebih dahulu untuk membuka pembahasan'
            }
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
              isSubmitted
                ? 'bg-gradient-to-r from-[#0b1e3d] to-[#1d4ed8] text-white hover:brightness-110'
                : 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
            }`}
          >
            {isSubmitted ? (
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            BUKA PEMBAHASAN
          </button>
        </div>
      </article>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f7fc]">
      {/* Consistent Motivational Header + Utility Bar */}
      <header className="sticky top-0 z-30 border-b border-blue-100 bg-white/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-13 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onBackToCover}
              className="p-1.5 rounded-lg text-slate-600 hover:text-[#0b1e3d] hover:bg-slate-100 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              aria-label="Kembali ke halaman cover"
            >
              <Home className="w-4 h-4" aria-hidden="true" />
            </button>
            <p className="text-xs sm:text-[13px] font-medium text-[#0b1e3d]/85 truncate">
              {motivation.header}
            </p>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono-nums font-bold text-[#0b1e3d] bg-slate-100 rounded-md">
              <Clock className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
              {formatDuration(elapsedSeconds)}
            </span>

            <button
              type="button"
              onClick={() => setShowMobileNav((v) => !v)}
              className="lg:hidden inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-[#0b1e3d] bg-slate-100 hover:bg-blue-50 rounded-lg whitespace-nowrap"
              aria-label="Buka navigasi nomor soal"
            >
              <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
              {answeredCount}/{totalQuestions}
            </button>

            <button
              type="button"
              onClick={onOpenReset}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
              aria-label="Reset progres try out"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">RESET PROGRES</span>
            </button>

            <button
              type="button"
              onClick={onToggleFullscreen}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-[#0b1e3d] bg-slate-100 hover:bg-blue-50 hover:text-blue-700 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              aria-label={isFullscreen ? 'Keluar layar penuh' : 'Masuk layar penuh'}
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

        {/* Thin crisp progress indicator bar */}
        <div className="h-1 w-full bg-slate-100">
          <div
            className="h-full bg-gradient-to-r from-[#06b6d4] via-[#2563eb] to-[#7c3aed] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Main Active Slide Column */}
        <div className="lg:col-span-9 space-y-4">
          {/* Slide Identity & Status Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-blue-700">
                <span>
                  Slide {slide.slideNumber} dari {slides.length}
                </span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>{slide.stimulusTypeLabel}</span>
                {isSubmitted && (
                  <>
                    <span aria-hidden="true" className="text-slate-300">·</span>
                    <span className="text-emerald-700 font-bold">Mode Pembahasan Aktif</span>
                  </>
                )}
              </div>
              <h1 className="text-lg sm:text-xl font-extrabold text-[#0b1e3d]">
                {slide.title} — {slide.topic}
              </h1>
            </div>

            {isSubmitted ? (
              <button
                type="button"
                onClick={onViewResults}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors whitespace-nowrap"
              >
                <Award className="w-4 h-4" aria-hidden="true" />
                LIHAT SKOR IRT
              </button>
            ) : (
              <button
                type="button"
                onClick={onSubmitTryOut}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#0b1e3d] to-[#1d4ed8] hover:brightness-110 transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              >
                <Award className="w-4 h-4" aria-hidden="true" />
                SELESAI & LIHAT SKOR
              </button>
            )}
          </div>

          {/* Mechanical Wave Animated Question Box */}
          <div className="mechanical-wave-box">
            <div className="mechanical-wave-inner p-4 sm:p-6">
              <div className="mechanical-scan-clip" aria-hidden="true">
                <div className="mechanical-scan-bar" />
              </div>

              <div
                className={
                  hasLeftVisualStimulus
                    ? 'grid grid-cols-1 xl:grid-cols-12 gap-5 items-start'
                    : 'space-y-4'
                }
              >
                {/* Stimulus Panel (always visible/sticky alongside grouped questions!) */}
                {hasLeftVisualStimulus && (
                  <aside
                    className="xl:col-span-5 xl:sticky xl:top-20 rounded-xl border border-blue-100 bg-gradient-to-b from-[#f6faff] to-white p-4 space-y-3"
                    aria-label="Stimulus soal"
                  >
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-blue-100">
                      <span className="text-xs font-extrabold tracking-wider uppercase text-blue-800">
                        {slide.isSharedStimulus
                          ? `Stimulus Bersama (Soal ${slide.questionNumbers[0]}–${
                              slide.questionNumbers[slide.questionNumbers.length - 1]
                            })`
                          : 'Stimulus Gambar'}
                      </span>
                    </div>

                    {slide.stimulusText && (
                      <p className="text-sm sm:text-[15px] leading-relaxed text-[#0b1e3d] font-medium">
                        {slide.stimulusText}
                      </p>
                    )}

                    {renderStimulusVisual()}

                    <div className="pt-2">
                      <NarrationControls
                        narrator={narrator}
                        compact
                        onReadStimulus={() =>
                          narrator.speak(
                            slide.ttsStimulusText,
                            'stimulus',
                            null,
                            'id-ID'
                          )
                        }
                      />
                    </div>
                  </aside>
                )}

                {/* Questions Column */}
                <div
                  className={
                    hasLeftVisualStimulus ? 'xl:col-span-7 space-y-4' : 'space-y-4'
                  }
                >
                  {!hasLeftVisualStimulus && slide.stimulusVisual === 'piecewise-q5' && (
                    <div className="flex justify-end">
                      <NarrationControls
                        narrator={narrator}
                        compact
                        onReadStimulus={() =>
                          narrator.speak(
                            slide.ttsStimulusText,
                            'stimulus',
                            null,
                            'id-ID'
                          )
                        }
                      />
                    </div>
                  )}

                  {slide.questions.map((q) => renderQuestionCard(q))}
                </div>
              </div>
            </div>
          </div>

          {/* Prev / Next Navigation Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              disabled={currentSlideIndex === 0}
              onClick={() => onGoToSlide(currentSlideIndex - 1)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold bg-white border border-slate-300 text-[#0b1e3d] hover:border-blue-400 hover:bg-blue-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              SEBELUMNYA
            </button>

            <span className="text-xs font-medium text-slate-600">
              {unansweredCount > 0
                ? `${unansweredCount} soal belum dijawab`
                : 'Semua 20 soal sudah dijawab!'}
            </span>

            {currentSlideIndex < slides.length - 1 ? (
              <button
                type="button"
                onClick={() => onGoToSlide(currentSlideIndex + 1)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#0b1e3d] to-[#1d4ed8] hover:brightness-110 transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              >
                SELANJUTNYA
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={isSubmitted ? onViewResults : onSubmitTryOut}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <Award className="w-4 h-4" aria-hidden="true" />
                {isSubmitted ? 'LIHAT SKOR IRT' : 'SELESAI TRY OUT'}
              </button>
            )}
          </div>

          {!isSubmitted && (
            <p className="text-xs text-center text-slate-500">
              Tombol <strong>BUKA PEMBAHASAN</strong> otomatis terbuka setelah kamu menekan{' '}
              <strong>SELESAI &amp; LIHAT SKOR</strong>. Progres tersimpan otomatis di browser.
            </p>
          )}
        </div>

        {/* Desktop Sidebar Navigator */}
        <aside
          className={`${
            showMobileNav ? 'block' : 'hidden'
          } lg:block lg:col-span-3 lg:sticky lg:top-[76px] rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-4`}
          aria-label="Navigasi nomor soal dan kelompok"
        >
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
            <h2 className="text-sm font-extrabold text-[#0b1e3d]">
              Navigasi Soal
            </h2>
            <span className="text-xs font-mono-nums font-bold text-blue-700">
              {answeredCount}/{totalQuestions}
            </span>
          </div>

          {/* Progress summary */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-2">
              <span className="block text-emerald-700 font-medium">Dijawab</span>
              <span className="font-mono-nums font-bold text-emerald-900 text-sm">
                {answeredCount}
              </span>
            </div>
            <div className="rounded-lg bg-amber-50 border border-amber-200 px-2.5 py-2">
              <span className="block text-amber-800 font-medium">Kosong</span>
              <span className="font-mono-nums font-bold text-amber-900 text-sm">
                {unansweredCount}
              </span>
            </div>
          </div>

          {/* Grouped Slide Grid (preserves exact PDF clustering!) */}
          <div className="grid grid-cols-4 lg:grid-cols-4 gap-2">
            {slides.map((s, idx) => {
              const allAns = s.questions.every((q) =>
                isQuestionAnswered(answers[q.id])
              );
              const someAns = s.questions.some((q) =>
                isQuestionAnswered(answers[q.id])
              );
              const hasFlag = s.questions.some((q) => flagged.includes(q.id));
              const isCurrent = idx === currentSlideIndex;

              let btnClass =
                'bg-white border-slate-200 text-[#0b1e3d] hover:border-blue-400';
              if (isCurrent) {
                btnClass =
                  'bg-[#0b1e3d] border-[#0b1e3d] text-white shadow-sm ring-2 ring-cyan-400/70';
              } else if (hasFlag) {
                btnClass = 'bg-amber-50 border-amber-400 text-amber-900';
              } else if (allAns) {
                btnClass = 'bg-emerald-50 border-emerald-400 text-emerald-900';
              } else if (someAns) {
                btnClass = 'bg-blue-50 border-blue-400 text-blue-900';
              }

              const label =
                s.questionNumbers.length > 1
                  ? `${s.questionNumbers[0]}–${
                      s.questionNumbers[s.questionNumbers.length - 1]
                    }`
                  : `${s.questionNumbers[0]}`;

              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    onGoToSlide(idx);
                    setShowMobileNav(false);
                  }}
                  className={`relative h-11 rounded-lg border font-mono-nums text-xs font-bold transition-all flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${btnClass} ${
                    s.isSharedStimulus ? 'col-span-2' : ''
                  }`}
                  aria-current={isCurrent ? 'step' : undefined}
                  aria-label={`Buka ${s.title}, status: ${
                    allAns ? 'sudah dijawab' : someAns ? 'sebagian dijawab' : 'belum dijawab'
                  }${hasFlag ? ', ditandai' : ''}`}
                >
                  {label}
                  {hasFlag && (
                    <Flag
                      className="w-2.5 h-2.5 absolute top-1 right-1"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-slate-100 space-y-1.5 text-[11px] text-slate-600">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-[#0b1e3d] shrink-0" />
              <span>Slide aktif</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-emerald-100 border border-emerald-400 shrink-0" />
              <span>Sudah dijawab lengkap</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-amber-100 border border-amber-400 shrink-0" />
              <span>Ditandai untuk ditinjau</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-white border border-slate-300 shrink-0" />
              <span>Belum dijawab (tombol lebar = 3 soal bersama)</span>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 text-xs flex items-center justify-between text-slate-500">
            <span>Waktu berjalan</span>
            <span className="font-mono-nums font-bold text-[#0b1e3d]">
              {formatDuration(elapsedSeconds)}
            </span>
          </div>
        </aside>
      </main>

      {/* Consistent Motivational Footer */}
      <footer className="mt-4 border-t border-blue-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-600">
          <p className="text-center sm:text-left font-medium">{motivation.footer}</p>
          <p className="font-semibold text-[#0b1e3d] whitespace-nowrap shrink-0">
            PK GACOR MISTER JONAS 2
          </p>
        </div>
      </footer>
    </div>
  );
};
