import { useCallback, useEffect, useRef, useState } from 'react';
import {
  detectSpeechLang,
  formatMathForSpeech,
  pickBestVoice,
} from '../utils/ttsFormat';

export type NarrationTarget = 'stimulus' | 'question' | 'explanation' | null;

export interface SpeechNarratorState {
  supported: boolean;
  isSpeaking: boolean;
  isPaused: boolean;
  activeTarget: NarrationTarget;
  activeQuestionId: number | null;
  speak: (
    text: string,
    target: NarrationTarget,
    questionId?: number | null,
    explicitLang?: 'id-ID' | 'en-US'
  ) => void;
  togglePause: () => void;
  stop: () => void;
}

/**
 * Browser Web Speech API hook with automatic Indonesian/English detection,
 * math-to-speech formatting, pause/resume, and safe SSR checks.
 */
export function useSpeechNarrator(): SpeechNarratorState {
  const [supported, setSupported] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeTarget, setActiveTarget] = useState<NarrationTarget>(null);
  const [activeQuestionId, setActiveQuestionId] = useState<number | null>(null);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    setSupported(true);

    const loadVoices = () => {
      voicesRef.current = window.speechSynthesis.getVoices() || [];
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.cancel();
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  const stop = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
    setActiveTarget(null);
    setActiveQuestionId(null);
  }, []);

  const speak = useCallback(
    (
      text: string,
      target: NarrationTarget,
      questionId: number | null = null,
      explicitLang?: 'id-ID' | 'en-US'
    ) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();

      const lang = explicitLang ?? detectSpeechLang(text, 'id-ID');
      const cleaned = formatMathForSpeech(text, lang);
      if (!cleaned) return;

      const utterance = new SpeechSynthesisUtterance(cleaned);
      utterance.lang = lang;
      utterance.rate = lang === 'id-ID' ? 0.98 : 0.96;
      utterance.pitch = 1.0;

      const voices =
        voicesRef.current.length > 0
          ? voicesRef.current
          : window.speechSynthesis.getVoices();
      const chosen = pickBestVoice(voices, lang);
      if (chosen) {
        utterance.voice = chosen;
        utterance.lang = chosen.lang;
      }

      utterance.onstart = () => {
        setIsSpeaking(true);
        setIsPaused(false);
        setActiveTarget(target);
        setActiveQuestionId(questionId);
      };

      utterance.onend = () => {
        setIsSpeaking(false);
        setIsPaused(false);
        setActiveTarget(null);
        setActiveQuestionId(null);
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
        setIsPaused(false);
        setActiveTarget(null);
        setActiveQuestionId(null);
      };

      window.speechSynthesis.speak(utterance);
    },
    []
  );

  const togglePause = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (!isSpeaking) return;

    if (isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    } else {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  }, [isPaused, isSpeaking]);

  return {
    supported,
    isSpeaking,
    isPaused,
    activeTarget,
    activeQuestionId,
    speak,
    togglePause,
    stop,
  };
}
