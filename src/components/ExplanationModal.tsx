import React, { useEffect } from 'react';
import { CheckCircle2, Lightbulb, X, Zap } from 'lucide-react';
import { QuestionItem } from '../types/exam';
import { SpeechNarratorState } from '../hooks/useSpeechNarrator';
import { NarrationControls } from './NarrationControls';

interface ExplanationModalProps {
  question: QuestionItem | null;
  userAnswer: string | undefined;
  isOpen: boolean;
  onClose: () => void;
  narrator: SpeechNarratorState;
}

export const ExplanationModal: React.FC<ExplanationModalProps> = ({
  question,
  userAnswer,
  isOpen,
  onClose,
  narrator,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen || !question) return null;

  const { explanation } = question;
  const trimmed = (userAnswer ?? '').trim();
  const isCorrect =
    trimmed !== '' &&
    (question.type === 'short-answer'
      ? trimmed.replace(/\s+/g, '') === question.correctAnswer
      : trimmed.toUpperCase() === question.correctAnswer.toUpperCase());

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#071630]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pembahasan-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="mechanical-wave-box w-full max-w-3xl max-h-[90vh] flex flex-col animate-fade-up">
        <div className="mechanical-wave-inner flex flex-col max-h-[calc(90vh-5px)] overflow-hidden">
          <div className="mechanical-scan-clip" aria-hidden="true">
            <div className="mechanical-scan-bar" />
          </div>

          {/* Modal Header */}
          <div className="px-5 sm:px-6 py-4 border-b border-slate-200 bg-gradient-to-r from-[#f8fbff] to-white flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-blue-700 mb-1">
                <span>PEMBAHASAN PREMIUM</span>
                <span aria-hidden="true">·</span>
                <span>{question.topic}</span>
                <span aria-hidden="true">·</span>
                <span className="text-slate-600">{question.difficultyLabel}</span>
              </div>
              <h2
                id="pembahasan-title"
                className="text-lg sm:text-xl font-extrabold text-[#0b1e3d]"
              >
                Soal {question.id} — Kunci: {explanation.correctAnswerDisplay}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => {
                narrator.stop();
                onClose();
              }}
              className="p-2 rounded-lg text-slate-500 hover:text-[#0b1e3d] hover:bg-slate-100 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              aria-label="Tutup panel pembahasan"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Narration Toolbar */}
          <div className="px-5 sm:px-6 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs sm:text-sm font-medium">
              {trimmed === '' ? (
                <span className="text-slate-600">Status jawabanmu: Belum dijawab</span>
              ) : isCorrect ? (
                <span className="text-emerald-700 font-bold">
                  Jawabanmu benar ({trimmed})
                </span>
              ) : (
                <span className="text-rose-700 font-bold">
                  Jawabanmu ({trimmed}) belum tepat
                </span>
              )}
            </div>

            <NarrationControls
              narrator={narrator}
              questionId={question.id}
              canReadExplanation={true}
              compact
              onReadExplanation={() =>
                narrator.speak(
                  explanation.ttsSummary,
                  'explanation',
                  question.id,
                  question.lang ?? 'id-ID'
                )
              }
            />
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-5 text-sm sm:text-[15px] leading-relaxed text-slate-800">
            {/* 1. Jawaban Benar & Konsep Dasar */}
            <section className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
              <div className="flex items-start gap-2.5">
                <CheckCircle2
                  className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-bold text-emerald-900">
                    Jawaban Benar: {explanation.correctAnswerDisplay}
                  </h3>
                  <p className="text-slate-700 mt-1">
                    <span className="font-semibold text-[#0b1e3d]">Konsep dasar: </span>
                    {explanation.basicConcept}
                  </p>
                </div>
              </div>
            </section>

            {/* 2. Informasi Penting Stimulus */}
            <section>
              <h3 className="text-xs font-bold tracking-wider uppercase text-blue-700 mb-2">
                Informasi Penting dari Stimulus
              </h3>
              <ul className="space-y-1.5 list-disc pl-5 text-slate-700">
                {explanation.stimulusKeyInfo.map((info, idx) => (
                  <li key={idx}>{info}</li>
                ))}
              </ul>
            </section>

            {/* 3. CARA FORMAL */}
            <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
              <h3 className="text-sm font-extrabold text-[#0b1e3d] tracking-wide mb-3 flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-blue-600" aria-hidden="true" />
                CARA FORMAL (Langkah Sistematis)
              </h3>
              <ol className="space-y-2.5 list-decimal pl-5 text-slate-800">
                {explanation.formalSteps.map((step, idx) => (
                  <li key={idx} className="pl-1">
                    {step}
                  </li>
                ))}
              </ol>
            </section>

            {/* 4. CARA CEPAT GACOR */}
            <section className="rounded-xl border border-cyan-200 bg-gradient-to-br from-cyan-50/90 to-blue-50/80 p-4 sm:p-5">
              <h3 className="text-sm font-extrabold text-[#0b1e3d] tracking-wide mb-1 flex items-center gap-2">
                <Zap className="w-4 h-4 text-cyan-600" aria-hidden="true" />
                CARA CEPAT GACOR — {explanation.quickTrickTitle}
              </h3>
              <ol className="space-y-2 list-decimal pl-5 text-[#0b1e3d] font-medium mt-3">
                {explanation.quickTrickSteps.map((step, idx) => (
                  <li key={idx} className="pl-1">
                    {step}
                  </li>
                ))}
              </ol>
            </section>

            {/* 5. Analisis Jebakan Opsi */}
            {explanation.trapAnalysis.length > 0 && (
              <section className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
                <h3 className="text-xs font-bold tracking-wider uppercase text-amber-900 mb-2">
                  Waspada Jebakan & Kesalahan Umum
                </h3>
                <ul className="space-y-1.5 list-disc pl-5 text-slate-700 text-sm">
                  {explanation.trapAnalysis.map((trap, idx) => (
                    <li key={idx}>{trap}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* Footer Close */}
          <div className="px-5 sm:px-6 py-3.5 border-t border-slate-200 bg-slate-50 flex justify-end">
            <button
              type="button"
              onClick={() => {
                narrator.stop();
                onClose();
              }}
              className="px-5 py-2.5 text-sm font-bold text-white bg-[#0b1e3d] hover:bg-blue-800 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              TUTUP PEMBAHASAN
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
