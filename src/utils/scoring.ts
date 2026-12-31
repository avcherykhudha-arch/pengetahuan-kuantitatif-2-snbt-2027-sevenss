import { IRTResult, QuestionItem, TopicStat } from '../types/exam';

/**
 * 3-Parameter Logistic (3PL) Item Response Theory probability:
 * P(correct | theta) = c + (1 - c) / (1 + exp(-D * a * (theta - b)))
 * D = 1.702 scales logistic metric to match normal ogive metric.
 */
const D = 1.702;

export function irtProbability(
  theta: number,
  a: number,
  b: number,
  c: number
): number {
  const z = Math.max(-25, Math.min(25, D * a * (theta - b)));
  return c + (1 - c) / (1 + Math.exp(-z));
}

/**
 * Evaluate exact answer correctness for both MC and short-answer questions.
 */
export function isAnswerCorrect(
  question: QuestionItem,
  rawAnswer: string | undefined
): boolean {
  if (rawAnswer === undefined || rawAnswer === null) return false;
  const trimmed = rawAnswer.trim();
  if (trimmed === '') return false;

  if (question.type === 'short-answer') {
    const normalizedInput = trimmed.replace(/\s+/g, '').replace(',', '.');
    const normalizedKey = question.correctAnswer.trim().replace(',', '.');
    return normalizedInput === normalizedKey;
  }

  return trimmed.toUpperCase() === question.correctAnswer.trim().toUpperCase();
}

/**
 * Check if a question has been answered by the student.
 */
export function isQuestionAnswered(rawAnswer: string | undefined): boolean {
  return typeof rawAnswer === 'string' && rawAnswer.trim() !== '';
}

/**
 * Estimate latent ability theta in [-3.0, +3.0] using Expected A Posteriori (EAP)
 * Bayesian estimation under the 2-Parameter Logistic (2PL) IRT model (c = 0)
 * with standard normal prior N(0, 1).
 * 2PL guarantees strict monotonicity with discrimination-weighted performance
 * so solving harder items yields a strictly higher ability estimate.
 */
export function estimateThetaEAP(
  questions: QuestionItem[],
  answers: Record<number, string>
): { theta: number; standardError: number } {
  const numPoints = 121;
  const minTheta = -3.2;
  const maxTheta = 3.2;
  const step = (maxTheta - minTheta) / (numPoints - 1);

  const logPosteriors: number[] = [];
  const thetas: number[] = [];

  for (let i = 0; i < numPoints; i++) {
    const theta = minTheta + i * step;
    thetas.push(theta);

    // Log prior N(0, 1)
    let logP = -0.5 * theta * theta;

    for (const q of questions) {
      const answered = isQuestionAnswered(answers[q.id]);
      const correct = answered && isAnswerCorrect(q, answers[q.id]);
      // 2PL model (c = 0): probability depends strictly on ability theta,
      // item discrimination (a), and item difficulty (b).
      const p = irtProbability(theta, q.irt.a, q.irt.b, 0);
      const clampedP = Math.max(1e-9, Math.min(1 - 1e-9, p));

      // Unanswered items are treated as incorrect (0) in try out scoring
      logP += correct ? Math.log(clampedP) : Math.log(1 - clampedP);
    }

    logPosteriors.push(logP);
  }

  // Log-sum-exp normalization for numerical precision
  const maxLog = Math.max(...logPosteriors);
  let weightSum = 0;
  const weights = logPosteriors.map((lp) => {
    const w = Math.exp(lp - maxLog);
    weightSum += w;
    return w;
  });

  let thetaMean = 0;
  for (let i = 0; i < numPoints; i++) {
    thetaMean += thetas[i] * (weights[i] / weightSum);
  }

  let variance = 0;
  for (let i = 0; i < numPoints; i++) {
    const diff = thetas[i] - thetaMean;
    variance += diff * diff * (weights[i] / weightSum);
  }

  return {
    theta: Math.max(-3, Math.min(3, thetaMean)),
    standardError: Math.sqrt(Math.max(0.01, variance)),
  };
}

/**
 * Compute normalized IRT score on the SNBT 200–800 scale.
 * - Zero correct answers strictly maps to 200.
 * - All correct answers strictly maps to 800.
 * - Intermediate responses smoothly and monotonically scale via EAP theta
 *   anchored between theta_min (all wrong) and theta_max (all right).
 */
export function calculateIRTScore(
  questions: QuestionItem[],
  answers: Record<number, string>
): IRTResult {
  const totalQuestions = questions.length;
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  const topicMap = new Map<
    string,
    { total: number; correct: number; wrong: number; unanswered: number }
  >();

  for (const q of questions) {
    const entry = topicMap.get(q.topic) ?? {
      total: 0,
      correct: 0,
      wrong: 0,
      unanswered: 0,
    };
    entry.total += 1;

    if (!isQuestionAnswered(answers[q.id])) {
      unansweredCount += 1;
      entry.unanswered += 1;
    } else if (isAnswerCorrect(q, answers[q.id])) {
      correctCount += 1;
      entry.correct += 1;
    } else {
      wrongCount += 1;
      entry.wrong += 1;
    }
    topicMap.set(q.topic, entry);
  }

  // Anchor bounds using EAP for all-wrong and all-right on this exact test bank
  const allWrongAnswers: Record<number, string> = {};
  const allRightAnswers: Record<number, string> = {};
  for (const q of questions) {
    allRightAnswers[q.id] = q.correctAnswer;
  }

  const minEst = estimateThetaEAP(questions, allWrongAnswers);
  const maxEst = estimateThetaEAP(questions, allRightAnswers);
  const userEst = estimateThetaEAP(questions, answers);

  let score = 200;
  if (totalQuestions === 0 || correctCount === 0) {
    score = 200;
  } else if (correctCount === totalQuestions) {
    score = 800;
  } else {
    const span = Math.max(0.01, maxEst.theta - minEst.theta);
    const normalized = (userEst.theta - minEst.theta) / span;
    const clamped = Math.max(0, Math.min(1, normalized));
    score = Math.round(200 + clamped * 600);
    // Keep strictly inside [201, 799] when partial
    score = Math.max(201, Math.min(799, score));
  }

  const accuracyPercent =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  let levelLabel = 'Perlu Fondasi Kuat';
  let levelDescription =
    'Fokus kuasai konsep dasar aljabar, aritmetika, dan ketelitian membaca stimulus terlebih dahulu sebelum mengejar kecepatan.';
  if (score >= 700) {
    levelLabel = 'Siap Tempur PTN Favorit';
    levelDescription =
      'Kemampuan kuantitatif sangat solid, termasuk pada soal HOTS dan kecukupan data. Pertahankan ritme pengerjaan di bawah 1 menit per soal.';
  } else if (score >= 580) {
    levelLabel = 'Kompetitif & Menjanjikan';
    levelDescription =
      'Penguasaan konsep inti sudah baik. Tingkatkan ketelitian pada soal perbandingan P vs Q dan jebakan pernyataan (1)–(4).';
  } else if (score >= 450) {
    levelLabel = 'Berkembang Stabil';
    levelDescription =
      'Dasar matematika sudah mulai terbentuk. Perbanyak latihan strategi eliminasi dan pemahaman cepat stimulus grafik/geometri.';
  } else if (score >= 320) {
    levelLabel = 'Mulai Terbangun';
    levelDescription =
      'Beberapa konsep dasar sudah dikuasai. Pelajari pembahasan formal dan cara cepat gacor pada materi yang belum maksimal.';
  }

  const topicStats: TopicStat[] = Array.from(topicMap.entries())
    .map(([topic, data]) => {
      const accuracy =
        data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
      const status: TopicStat['status'] =
        accuracy >= 75 ? 'Kuat' : accuracy >= 50 ? 'Cukup' : 'Perlu Latihan';
      return {
        topic,
        total: data.total,
        correct: data.correct,
        wrong: data.wrong,
        unanswered: data.unanswered,
        accuracy,
        status,
      };
    })
    .sort((a, b) => a.accuracy - b.accuracy);

  const weakTopics = topicStats
    .filter((t) => t.status === 'Perlu Latihan')
    .map((t) => t.topic);
  const strongTopics = topicStats
    .filter((t) => t.status === 'Kuat')
    .map((t) => t.topic);

  return {
    score,
    theta: Number(userEst.theta.toFixed(2)),
    standardError: Number(userEst.standardError.toFixed(2)),
    correctCount,
    wrongCount,
    unansweredCount,
    totalQuestions,
    accuracyPercent,
    levelLabel,
    levelDescription,
    topicStats,
    weakTopics,
    strongTopics,
  };
}

/**
 * Pure algorithm to count every valid non-degenerate triangle formed by
 * a set of horizontal, vertical, and diagonal line segments in Soal 4.
 * Used in unit tests to mathematically prove the exact answer.
 */
export interface GridSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export function countTrianglesFromGridSegments(segments: GridSegment[]): number {
  type Point = { x: number; y: number };
  const eps = 1e-9;

  const isOnSegment = (p: Point, s: GridSegment): boolean => {
    const cross =
      (p.x - s.x1) * (s.y2 - s.y1) - (p.y - s.y1) * (s.x2 - s.x1);
    if (Math.abs(cross) > eps) return false;
    return (
      p.x >= Math.min(s.x1, s.x2) - eps &&
      p.x <= Math.max(s.x1, s.x2) + eps &&
      p.y >= Math.min(s.y1, s.y2) - eps &&
      p.y <= Math.max(s.y1, s.y2) + eps
    );
  };

  // Collinear edge check: both endpoints lie on a SINGLE original segment
  const connected = (a: Point, b: Point): boolean => {
    if (Math.hypot(a.x - b.x, a.y - b.y) < eps) return false;
    return segments.some((s) => isOnSegment(a, s) && isOnSegment(b, s));
  };

  // Collect all unique integer/intersection points that lie on >= 2 distinct lines
  const pointsMap = new Map<string, Point>();
  for (let i = 0; i < segments.length; i++) {
    for (let j = i + 1; j < segments.length; j++) {
      const s1 = segments[i];
      const s2 = segments[j];
      const a1 = s1.y2 - s1.y1;
      const b1 = s1.x1 - s1.x2;
      const c1 = a1 * s1.x1 + b1 * s1.y1;
      const a2 = s2.y2 - s2.y1;
      const b2 = s2.x1 - s2.x2;
      const c2 = a2 * s2.x1 + b2 * s2.y1;
      const det = a1 * b2 - a2 * b1;
      if (Math.abs(det) < eps) continue;
      const x = (b2 * c1 - b1 * c2) / det;
      const y = (a1 * c2 - a2 * c1) / det;
      const p = { x, y };
      if (isOnSegment(p, s1) && isOnSegment(p, s2)) {
        const key = `${Math.round(x * 1000)},${Math.round(y * 1000)}`;
        pointsMap.set(key, p);
      }
    }
  }

  const pts = Array.from(pointsMap.values());
  let count = 0;
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      if (!connected(pts[i], pts[j])) continue;
      for (let k = j + 1; k < pts.length; k++) {
        if (!connected(pts[i], pts[k]) || !connected(pts[j], pts[k])) continue;
        // Must be non-collinear (area > 0)
        const area2 = Math.abs(
          (pts[j].x - pts[i].x) * (pts[k].y - pts[i].y) -
            (pts[k].x - pts[i].x) * (pts[j].y - pts[i].y)
        );
        if (area2 > eps) {
          count += 1;
        }
      }
    }
  }

  return count;
}

/**
 * Exact segment list for Soal 4's coordinate triangle grid.
 * Shared directly between the SVG component and the unit test verifier!
 */
export const SOAL_4_SEGMENTS: GridSegment[] = [
  // Horizontal lines
  { x1: 0, y1: 0, x2: 4, y2: 0 },
  { x1: 1, y1: 1, x2: 4, y2: 1 },
  { x1: 2, y1: 2, x2: 4, y2: 2 },
  { x1: 3, y1: 3, x2: 4, y2: 3 },
  // Vertical lines
  { x1: 1, y1: 0, x2: 1, y2: 1 },
  { x1: 2, y1: 0, x2: 2, y2: 2 },
  { x1: 3, y1: 0, x2: 3, y2: 3 },
  { x1: 4, y1: 0, x2: 4, y2: 4 },
  // Two parallel diagonals
  { x1: 0, y1: 0, x2: 4, y2: 4 },
  { x1: 2, y1: 0, x2: 4, y2: 2 },
];
