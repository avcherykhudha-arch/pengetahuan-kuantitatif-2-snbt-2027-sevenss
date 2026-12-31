export type QuestionType =
  | 'multiple-choice' // PG 5 opsi A-E
  | 'statements-1234' // PG Pernyataan (1)(2)(3)(4) A-E
  | 'pq-comparison' // PG 4 opsi perbandingan kuantitas P dan Q A-D
  | 'short-answer' // Isian singkat bilangan cacah
  | 'data-sufficiency'; // PG Kecukupan data (1) dan (2) A-E

export type StimulusVisualType =
  | 'none'
  | 'triangle-grid-q4' // Gambar geometri koordinat untuk Soal 4
  | 'prism-triangle-q9-11' // Gambar segitiga KLM pada bidang koordinat untuk Soal 9-11
  | 'piecewise-q5' // Notasi fungsi sepotong-sepotong untuk Soal 5
  | 'pq-table' // Tabel perbandingan P dan Q
  | 'matrix-pq-q16' // Notasi matriks 3x2 khusus + tabel P dan Q
  | 'spltv-pq-q17'; // SPLTV kurung kurawal + tabel P dan Q

export interface QuestionOption {
  label: string; // 'A' | 'B' | 'C' | 'D' | 'E'
  text: string; // Display text (can contain simple markup tags supported by MathText)
}

export interface PQTableData {
  pContent: string;
  qContent: string;
}

export interface ExplanationData {
  correctAnswerDisplay: string;
  basicConcept: string;
  stimulusKeyInfo: string[];
  formalSteps: string[];
  quickTrickTitle: string;
  quickTrickSteps: string[];
  trapAnalysis: string[];
  ttsSummary: string; // Cleaned Indonesian prose for natural Web Speech narration
}

export interface IRTParams {
  /** Discrimination parameter (a > 0) */
  a: number;
  /** Difficulty parameter (b, typically -2.0 to +2.0) */
  b: number;
  /** Guessing parameter (c = 0.2 for 5-opt, 0.25 for 4-opt, 0 for short answer) */
  c: number;
}

export interface QuestionItem {
  id: number; // 1..20 exact PDF numbering
  groupId: string;
  type: QuestionType;
  topic: string; // Materi & kompetensi
  difficultyLabel: 'Mudah' | 'Sedang' | 'Sulit' | 'HOTS';
  irt: IRTParams;
  prompt: string;
  /** Optional statements list for statements-1234 or data-sufficiency */
  statements?: string[];
  /** Optional pq comparison table displayed with this question */
  pqTable?: PQTableData;
  /** Optional inline math block specific to this question */
  mathBlock?: 'piecewise-q5' | 'matrix-pq-q16' | 'spltv-pq-q17';
  /** Optional short-answer hint */
  shortAnswerHint?: string;
  options?: QuestionOption[];
  correctAnswer: string; // 'A'..'E' or numeric string like '40'
  explanation: ExplanationData;
  /** Clean text for TTS reading of the question */
  ttsQuestionText: string;
  /** Optional language override for TTS */
  lang?: 'id-ID' | 'en-US';
}

export interface QuestionSlideGroup {
  id: string;
  slideNumber: number; // 1..16
  questionNumbers: number[]; // e.g., [6, 7, 8]
  isSharedStimulus: boolean;
  title: string;
  topic: string;
  stimulusTypeLabel: string;
  stimulusText?: string;
  stimulusVisual: StimulusVisualType;
  ttsStimulusText: string;
  questions: QuestionItem[];
}

export type AppView = 'cover' | 'exam' | 'results';

export interface StoredProgress {
  version: 2;
  answers: Record<number, string>;
  flagged: number[];
  currentSlideIndex: number;
  isSubmitted: boolean;
  submittedAt: string | null;
  elapsedSeconds: number;
  lastUpdated: string;
}

export interface TopicStat {
  topic: string;
  total: number;
  correct: number;
  wrong: number;
  unanswered: number;
  accuracy: number;
  status: 'Kuat' | 'Cukup' | 'Perlu Latihan';
}

export interface IRTResult {
  score: number; // 200..800
  theta: number; // Estimated latent ability (-3..+3)
  standardError: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  totalQuestions: number;
  accuracyPercent: number;
  levelLabel: string;
  levelDescription: string;
  topicStats: TopicStat[];
  weakTopics: string[];
  strongTopics: string[];
}
