/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AppView, QuestionItem, StoredProgress } from './types/exam';
import { ALL_QUESTIONS, SLIDE_GROUPS } from './data/questions';
import { calculateIRTScore, isQuestionAnswered } from './utils/scoring';
import {
  clearProgress,
  createInitialProgress,
  loadProgress,
  saveProgress,
} from './utils/storage';
import { useSpeechNarrator } from './hooks/useSpeechNarrator';
import { useFullscreen } from './hooks/useFullscreen';
import { CoverView } from './components/CoverView';
import { ExamWorkspace } from './components/ExamWorkspace';
import { ResultsView } from './components/ResultsView';
import { ExplanationModal } from './components/ExplanationModal';
import { ResetModal } from './components/ResetModal';

function getInitialView(): AppView {
  if (typeof window === 'undefined') return 'cover';
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') return 'exam';
  return 'cover';
}

export default function App() {
  const [progress, setProgress] = useState<StoredProgress>(() => loadProgress());
  const [view, setView] = useState<AppView>(() => getInitialView());
  const [activeExplanation, setActiveExplanation] =
    useState<QuestionItem | null>(null);
  const [showResetModal, setShowResetModal] = useState(false);

  const narrator = useSpeechNarrator();
  const { isFullscreen, toggleFullscreen } = useFullscreen();

  // Persist every progress update automatically to localStorage
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Elapsed timer runs strictly during active unsubmitted try out session
  useEffect(() => {
    if (view !== 'exam' || progress.isSubmitted) return;
    const id = window.setInterval(() => {
      setProgress((prev) => ({
        ...prev,
        elapsedSeconds: prev.elapsedSeconds + 1,
      }));
    }, 1000);
    return () => window.clearInterval(id);
  }, [view, progress.isSubmitted]);

  const answeredCount = useMemo(
    () =>
      ALL_QUESTIONS.filter((q) => isQuestionAnswered(progress.answers[q.id]))
        .length,
    [progress.answers]
  );

  const irtResult = useMemo(
    () => calculateIRTScore(ALL_QUESTIONS, progress.answers),
    [progress.answers]
  );

  const handleSelectAnswer = useCallback((questionId: number, value: string) => {
    setProgress((prev) => {
      if (prev.isSubmitted) return prev;
      return {
        ...prev,
        answers: {
          ...prev.answers,
          [questionId]: value,
        },
      };
    });
  }, []);

  const handleToggleFlag = useCallback((questionId: number) => {
    setProgress((prev) => {
      const exists = prev.flagged.includes(questionId);
      return {
        ...prev,
        flagged: exists
          ? prev.flagged.filter((id) => id !== questionId)
          : [...prev.flagged, questionId],
      };
    });
  }, []);

  const handleGoToSlide = useCallback(
    (slideIndex: number) => {
      const bounded = Math.max(0, Math.min(SLIDE_GROUPS.length - 1, slideIndex));
      narrator.stop();
      setProgress((prev) => ({
        ...prev,
        currentSlideIndex: bounded,
      }));
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [narrator]
  );

  const handleSubmitTryOut = useCallback(() => {
    narrator.stop();
    setProgress((prev) => ({
      ...prev,
      isSubmitted: true,
      submittedAt: new Date().toISOString(),
    }));
    setView('results');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [narrator]);

  const handleConfirmReset = useCallback(() => {
    narrator.stop();
    clearProgress();
    setProgress(createInitialProgress());
    setActiveExplanation(null);
    setShowResetModal(false);
    setView('cover');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [narrator]);

  const handleBackToCover = useCallback(() => {
    narrator.stop();
    setView('cover');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [narrator]);

  const handleStartExam = useCallback(() => {
    narrator.stop();
    setView('exam');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [narrator]);

  const handleReviewFromResults = useCallback(() => {
    narrator.stop();
    setProgress((prev) => ({ ...prev, currentSlideIndex: 0 }));
    setView('exam');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [narrator]);

  return (
    <>
      {view === 'cover' && (
        <CoverView
          onStart={handleStartExam}
          onViewResults={progress.isSubmitted ? () => setView('results') : undefined}
          answeredCount={answeredCount}
          totalQuestions={ALL_QUESTIONS.length}
          isSubmitted={progress.isSubmitted}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          onOpenReset={() => setShowResetModal(true)}
        />
      )}

      {view === 'exam' && (
        <ExamWorkspace
          slides={SLIDE_GROUPS}
          currentSlideIndex={Math.min(
            progress.currentSlideIndex,
            SLIDE_GROUPS.length - 1
          )}
          answers={progress.answers}
          flagged={progress.flagged}
          elapsedSeconds={progress.elapsedSeconds}
          isSubmitted={progress.isSubmitted}
          isFullscreen={isFullscreen}
          narrator={narrator}
          onSelectAnswer={handleSelectAnswer}
          onToggleFlag={handleToggleFlag}
          onGoToSlide={handleGoToSlide}
          onOpenExplanation={(q) => setActiveExplanation(q)}
          onSubmitTryOut={handleSubmitTryOut}
          onViewResults={() => {
            narrator.stop();
            setView('results');
          }}
          onBackToCover={handleBackToCover}
          onOpenReset={() => setShowResetModal(true)}
          onToggleFullscreen={toggleFullscreen}
        />
      )}

      {view === 'results' && (
        <ResultsView
          result={irtResult}
          elapsedSeconds={progress.elapsedSeconds}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          onReviewQuestions={handleReviewFromResults}
          onBackToCover={handleBackToCover}
          onOpenReset={() => setShowResetModal(true)}
        />
      )}

      <ExplanationModal
        question={activeExplanation}
        userAnswer={
          activeExplanation ? progress.answers[activeExplanation.id] : undefined
        }
        isOpen={Boolean(activeExplanation)}
        onClose={() => setActiveExplanation(null)}
        narrator={narrator}
      />

      <ResetModal
        isOpen={showResetModal}
        onCancel={() => setShowResetModal(false)}
        onConfirm={handleConfirmReset}
      />
    </>
  );
}
