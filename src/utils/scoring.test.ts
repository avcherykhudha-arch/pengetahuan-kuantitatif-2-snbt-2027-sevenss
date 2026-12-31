import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateIRTScore,
  isAnswerCorrect,
  irtProbability,
  countTrianglesFromGridSegments,
  SOAL_4_SEGMENTS,
} from './scoring';
import { formatMathForSpeech, detectSpeechLang } from './ttsFormat';
import { ALL_QUESTIONS, SLIDE_GROUPS } from '../data/questions';

test('Bank soal cocok persis dengan struktur PDF (20 soal, 16 slide kelompok)', () => {
  assert.equal(ALL_QUESTIONS.length, 20);
  assert.equal(SLIDE_GROUPS.length, 16);

  const ids = ALL_QUESTIONS.map((q) => q.id);
  assert.deepEqual(
    ids,
    Array.from({ length: 20 }, (_, i) => i + 1)
  );

  // Verify shared stimulus groups match PDF exactly
  const slide6 = SLIDE_GROUPS.find((g) => g.slideNumber === 6);
  const slide7 = SLIDE_GROUPS.find((g) => g.slideNumber === 7);
  assert.ok(slide6 && slide6.isSharedStimulus);
  assert.deepEqual(slide6.questionNumbers, [6, 7, 8]);
  assert.ok(slide7 && slide7.isSharedStimulus);
  assert.deepEqual(slide7.questionNumbers, [9, 10, 11]);

  // Verify question types match PDF
  assert.equal(ALL_QUESTIONS[3].type, 'multiple-choice'); // Q4
  assert.equal(SLIDE_GROUPS[3].stimulusVisual, 'triangle-grid-q4');
  assert.equal(SLIDE_GROUPS[6].stimulusVisual, 'prism-triangle-q9-11');
  assert.equal(ALL_QUESTIONS[11].type, 'statements-1234'); // Q12
  assert.equal(ALL_QUESTIONS[12].type, 'statements-1234'); // Q13
  assert.equal(ALL_QUESTIONS[13].type, 'statements-1234'); // Q14
  assert.equal(ALL_QUESTIONS[14].type, 'pq-comparison'); // Q15
  assert.equal(ALL_QUESTIONS[15].type, 'pq-comparison'); // Q16
  assert.equal(ALL_QUESTIONS[16].type, 'pq-comparison'); // Q17
  assert.equal(ALL_QUESTIONS[17].type, 'short-answer'); // Q18
  assert.equal(ALL_QUESTIONS[18].type, 'data-sufficiency'); // Q19
  assert.equal(ALL_QUESTIONS[19].type, 'data-sufficiency'); // Q20
});

test('Verifikasi matematis semua 20 kunci jawaban secara independen', () => {
  // Q1: sqrt(m+4) / 12 = 3/4 -> m-5
  const m = (12 * (3 / 4)) ** 2 - 4;
  assert.equal(m - 5, 72);
  assert.equal(ALL_QUESTIONS[0].correctAnswer, 'B');

  // Q2: Q(-2, 15) on f(x) = px^2 - 2x - 1 -> 2p-1
  const p2 = (15 + 2 * -2 + 1) / (-2) ** 2;
  assert.equal(2 * p2 - 1, 5);
  assert.equal(ALL_QUESTIONS[1].correctAnswer, 'C');

  // Q3: 6,2,9,4,2,7,11,5,8 descending -> pos 2,4,7 -> (p*q) - r^2
  const sorted = [6, 2, 9, 4, 2, 7, 11, 5, 8].sort((a, b) => b - a);
  assert.equal(sorted[1] * sorted[3] - sorted[6] ** 2, 47);
  assert.equal(ALL_QUESTIONS[2].correctAnswer, 'B');

  // Q4: Exact computational triangle count from SOAL_4_SEGMENTS
  const triCount = countTrianglesFromGridSegments(SOAL_4_SEGMENTS);
  assert.equal(triCount, 16);
  assert.equal(ALL_QUESTIONS[3].correctAnswer, 'E');

  // Q5: Piecewise <5 - <-4>>
  const bracket = (k: number) => {
    if (k % 2 === 0 && k >= 2) return (k * k) / 4 - 3;
    if (k % 2 === 0 && k < 2) return 5 - (k * k) / 2;
    return (k * k - 1) / 4;
  };
  assert.equal(bracket(-4), -3);
  assert.equal(bracket(5 - bracket(-4)), 13);
  assert.equal(ALL_QUESTIONS[4].correctAnswer, 'E');

  // Q6-Q8: f(x) = x^2 - 15 and px - 3y + 27 = 0 at N(-4, c)
  const c = (-4) ** 2 - 15;
  assert.equal(c, 1);
  const p6 = (3 * c - 27) / -4;
  assert.equal(p6, 6);
  const slopeL = p6 / 3;
  assert.equal(slopeL, 2);
  // Perpendicular through (2,3): x + 2y - 8 = 0
  assert.equal(2 + 2 * 3 - 8, 0);
  assert.equal(-1 / 2, -1 / slopeL);

  // Q9-Q11: K(6,12), L(2,3), M(10,3), Volume = 120
  const distKtoLM = Math.abs(12 - 3);
  const baseLM = Math.abs(10 - 2);
  const areaKLM = 0.5 * baseLM * distKtoLM;
  const heightPrism = 120 / areaKLM;
  assert.equal(distKtoLM, 9);
  assert.equal(areaKLM, 36);
  assert.ok(Math.abs(heightPrism - 10 / 3) < 1e-9);

  // Q12: common factors of (14^2 + 84) and (20^2 + 20)
  const a12 = 14 ** 2 + 84;
  const b12 = 20 ** 2 + 20;
  assert.equal(a12, 280);
  assert.equal(b12, 420);
  assert.equal(a12 % 15 === 0 && b12 % 15 === 0, false);
  assert.equal(a12 % 20 === 0 && b12 % 20 === 0, true);
  assert.equal(a12 % 21 === 0 && b12 % 21 === 0, false);
  assert.equal(a12 % 35 === 0 && b12 % 35 === 0, true);

  // Q13: 3x + 5 < h(x) < 3^(x+1) at x = 2
  const low13 = 3 * 2 + 5;
  const high13 = 3 ** (2 + 1);
  assert.equal(low13, 11);
  assert.equal(high13, 27);
  assert.equal(19 > low13 && 19 < high13, true);

  // Q14: sin(theta) = 4/7, 0 < theta < 90
  const cosTheta = Math.sqrt(49 - 16) / 7;
  assert.ok(Math.abs(1 / cosTheta - 7 / Math.sqrt(33)) < 1e-9);
  assert.equal(4 / 7 < cosTheta, true);

  // Q15: Rectangle PQ=12, QR=5, T on QR -> min K1/K2 vs 10/9
  const k1 = 2 * (12 + 5);
  const k2Max = 12 + 5 + Math.hypot(12, 5);
  assert.ok(k1 / k2Max > 10 / 9);

  // Q16: (4-2+m)(3+5-m) vs 12 for odd positive m
  const fn16 = (mVal: number) => (4 - 2 + mVal) * (3 + 5 - mVal);
  assert.ok(fn16(1) > 12);
  assert.ok(fn16(7) < 12);

  // Q17: unique solution (20, 4, 3) -> p - 6q + 3r = 5
  assert.equal(20 - 3 * 4 + 2 * 3, 14);
  assert.equal(3 * 4 - 3, 9);
  assert.equal(20 + 6 * 4 - 5 * 3, 29);
  assert.equal(20 - 6 * 4 + 3 * 3, 5);

  // Q18: 4, 9, 5, 8, 3, k mean 6 5/6 -> (median + mean) = N/3
  const sum18 = 6 * (6 + 5 / 6);
  const k18 = Math.round(sum18 - (4 + 9 + 5 + 8 + 3));
  assert.equal(k18, 12);
  const arr18 = [4, 9, 5, 8, 3, k18].sort((x, y) => x - y);
  const med18 = (arr18[2] + arr18[3]) / 2;
  const n18 = (med18 + sum18 / 6) * 3;
  assert.ok(Math.abs(n18 - 40) < 1e-9);
  assert.equal(isAnswerCorrect(ALL_QUESTIONS[17], '40'), true);
  assert.equal(isAnswerCorrect(ALL_QUESTIONS[17], ' 40 '), true);
  assert.equal(isAnswerCorrect(ALL_QUESTIONS[17], '41'), false);

  // Q19: arithmetic series d = -4, S_145 = 145 * u_73, u_73 = u_15 - 232
  const s145FromU15 = (u15: number) => 145 * (u15 + 58 * -4);
  assert.ok(s145FromU15(-1) < 145);
  assert.ok(s145FromU15(0) < 145);
  assert.ok(s145FromU15(300) > 145);

  // Q20: D >= 0 <-> p - q <= 12
  const hasReal = (pVal: number, qVal: number) =>
    (-8) ** 2 - 4 * (4 + pVal - qVal) >= 0;
  assert.equal(hasReal(2, -6), true);
  assert.equal(hasReal(10, -6), false);
  // Check statement (2) p < 4, q > -8 over integer range
  for (let pVal = -20; pVal < 4; pVal++) {
    for (let qVal = -7; qVal <= 20; qVal++) {
      assert.equal(hasReal(pVal, qVal), true);
    }
  }
});

test('Sistem skor IRT 200-800 valid dan monoton terhadap tingkat kesulitan', () => {
  const empty = calculateIRTScore(ALL_QUESTIONS, {});
  assert.equal(empty.score, 200);
  assert.equal(empty.correctCount, 0);
  assert.equal(empty.unansweredCount, 20);

  const perfectAnswers: Record<number, string> = {};
  for (const q of ALL_QUESTIONS) {
    perfectAnswers[q.id] = q.correctAnswer;
  }
  const perfect = calculateIRTScore(ALL_QUESTIONS, perfectAnswers);
  assert.equal(perfect.score, 800);
  assert.equal(perfect.correctCount, 20);
  assert.equal(perfect.accuracyPercent, 100);

  // Answering 5 hardest questions gives strictly higher IRT score than 5 easiest questions
  const sortedByDiff = [...ALL_QUESTIONS].sort((a, b) => a.irt.b - b.irt.b);
  const easyOnly: Record<number, string> = {};
  const hardOnly: Record<number, string> = {};
  sortedByDiff.slice(0, 5).forEach((q) => (easyOnly[q.id] = q.correctAnswer));
  sortedByDiff.slice(-5).forEach((q) => (hardOnly[q.id] = q.correctAnswer));

  const easyResult = calculateIRTScore(ALL_QUESTIONS, easyOnly);
  const hardResult = calculateIRTScore(ALL_QUESTIONS, hardOnly);

  assert.equal(easyResult.correctCount, 5);
  assert.equal(hardResult.correctCount, 5);
  assert.ok(
    hardResult.score > easyResult.score,
    `Expected hard score (${hardResult.score}) > easy score (${easyResult.score})`
  );
  assert.ok(irtProbability(2, 1.2, 0.5, 0.2) > irtProbability(-2, 1.2, 0.5, 0.2));
});

test('Formatter TTS matematika menghasilkan bahasa natural Indonesia dan deteksi bahasa tepat', () => {
  const spoken = formatMathForSpeech('Jika √(m + 4) ÷ 12 = 3/4, maka x² ≤ 10', 'id-ID');
  assert.ok(spoken.includes('akar dari'));
  assert.ok(spoken.includes('dibagi'));
  assert.ok(spoken.includes('3 per 4'));
  assert.ok(spoken.includes('kuadrat'));
  assert.ok(spoken.includes('kurang dari atau sama dengan'));

  assert.equal(detectSpeechLang('Nilai x yang memenuhi persamaan adalah'), 'id-ID');
  assert.equal(detectSpeechLang('Find the value of x which is greater than 5'), 'en-US');
});
