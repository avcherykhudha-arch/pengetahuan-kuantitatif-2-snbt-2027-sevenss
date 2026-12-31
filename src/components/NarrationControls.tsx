import React from 'react';
import { Pause, Play, Square, Volume2 } from 'lucide-react';
import { SpeechNarratorState } from '../hooks/useSpeechNarrator';

interface NarrationControlsProps {
  narrator: SpeechNarratorState;
  onReadStimulus?: () => void;
  onReadQuestion?: () => void;
  onReadExplanation?: () => void;
  canReadExplanation?: boolean;
  questionId?: number | null;
  compact?: boolean;
}

export const NarrationControls: React.FC<NarrationControlsProps> = ({
  narrator,
  onReadStimulus,
  onReadQuestion,
  onReadExplanation,
  canReadExplanation = false,
  questionId = null,
  compact = false,
}) => {
  if (!narrator.supported) {
    return (
      <span className="text-xs text-slate-500">
        Narator suara tidak didukung di browser ini.
      </span>
    );
  }

  const isThisActive =
    narrator.isSpeaking &&
    (questionId === null || narrator.activeQuestionId === questionId);

  const btnBase = compact
    ? 'inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500'
    : 'inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500';

  return (
    <div
      className="flex flex-wrap items-center gap-2"
      role="group"
      aria-label="Kontrol narator suara otomatis"
    >
      {onReadStimulus && (
        <button
          type="button"
          onClick={onReadStimulus}
          className={`${btnBase} ${
            narrator.isSpeaking && narrator.activeTarget === 'stimulus'
              ? 'bg-cyan-600 text-white border-cyan-600'
              : 'bg-white text-[#0b1e3d] border-slate-200 hover:border-cyan-400 hover:bg-cyan-50'
          }`}
        >
          <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
          BACA STIMULUS
        </button>
      )}

      {onReadQuestion && (
        <button
          type="button"
          onClick={onReadQuestion}
          className={`${btnBase} ${
            isThisActive && narrator.activeTarget === 'question'
              ? 'bg-blue-600 text-white border-blue-600'
              : 'bg-white text-[#0b1e3d] border-slate-200 hover:border-blue-400 hover:bg-blue-50'
          }`}
        >
          <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
          BACA SOAL
        </button>
      )}

      {onReadExplanation && canReadExplanation && (
        <button
          type="button"
          onClick={onReadExplanation}
          className={`${btnBase} ${
            isThisActive && narrator.activeTarget === 'explanation'
              ? 'bg-violet-600 text-white border-violet-600'
              : 'bg-white text-[#0b1e3d] border-slate-200 hover:border-violet-400 hover:bg-violet-50'
          }`}
        >
          <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
          BACA PEMBAHASAN
        </button>
      )}

      {narrator.isSpeaking && (
        <>
          <button
            type="button"
            onClick={narrator.togglePause}
            className={`${btnBase} bg-amber-50 text-amber-800 border-amber-300 hover:bg-amber-100`}
            aria-label={narrator.isPaused ? 'Lanjutkan narasi' : 'Jeda narasi'}
          >
            {narrator.isPaused ? (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                LANJUTKAN
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                JEDA
              </>
            )}
          </button>

          <button
            type="button"
            onClick={narrator.stop}
            className={`${btnBase} bg-rose-50 text-rose-700 border-rose-300 hover:bg-rose-100`}
            aria-label="Hentikan narasi suara"
          >
            <Square className="w-3.5 h-3.5" aria-hidden="true" />
            HENTIKAN
          </button>
        </>
      )}
    </div>
  );
};
