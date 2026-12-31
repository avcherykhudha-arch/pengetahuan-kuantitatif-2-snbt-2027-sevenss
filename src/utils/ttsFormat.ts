/**
 * Convert mathematical symbols and notation into natural, clear Indonesian
 * (or English if specified) spoken text for browser Web Speech API synthesis.
 */
export function formatMathForSpeech(
  text: string,
  lang: 'id-ID' | 'en-US' = 'id-ID'
): string {
  if (!text) return '';

  const isEn = lang === 'en-US';
  let result = text;

  // Remove custom display tags if any remain
  result = result.replace(/<\/?[a-z]+[^>]*>/gi, ' ');

  // Fractions written like a/b or (expr)/b — common patterns
  result = result.replace(
    /(\d+)\s*\/\s*(\d+)/g,
    isEn ? '$1 over $2' : '$1 per $2'
  );

  // Common math Unicode symbols
  const replacements: Array<[RegExp, string]> = isEn
    ? [
        [/√\(([^)]+)\)/g, 'square root of $1'],
        [/√(\d+)/g, 'square root of $1'],
        [/√([a-zA-Z])/g, 'square root of $1'],
        [/x²/g, 'x squared'],
        [/²/g, ' squared'],
        [/³/g, ' cubed'],
        [/\^\(([^)]+)\)/g, ' to the power of $1'],
        [/\^(\d+)/g, ' to the power of $1'],
        [/≤/g, ' less than or equal to '],
        [/≥/g, ' greater than or equal to '],
        [/≠/g, ' not equal to '],
        [/÷/g, ' divided by '],
        [/×/g, ' times '],
        [/±/g, ' plus or minus '],
        [/−/g, ' minus '],
        [/°/g, ' degrees'],
        [/θ/g, 'theta'],
        [/α/g, 'alpha'],
        [/Δ/g, 'triangle '],
        [/∠/g, 'angle '],
        [/⊥/g, ' perpendicular to '],
        [/⋯|\.\.\./g, ' and so on '],
      ]
    : [
        [/√\(([^)]+)\)/g, 'akar dari $1'],
        [/√(\d+)/g, 'akar $1'],
        [/√([a-zA-Z])/g, 'akar $1'],
        [/⟨([^⟩]+)⟩/g, 'kurung khusus $1'],
        [/²/g, ' kuadrat'],
        [/³/g, ' pangkat tiga'],
        [/\^\(([^)]+)\)/g, ' pangkat $1'],
        [/\^(\d+)/g, ' pangkat $1'],
        [/≤/g, ' kurang dari atau sama dengan '],
        [/≥/g, ' lebih dari atau sama dengan '],
        [/≠/g, ' tidak sama dengan '],
        [/÷/g, ' dibagi '],
        [/×/g, ' dikali '],
        [/±/g, ' plus minus '],
        [/−/g, ' negatif atau kurang '],
        [/°/g, ' derajat'],
        [/θ/g, 'teta'],
        [/α/g, 'alfa'],
        [/Δ/g, 'segitiga '],
        [/∠/g, 'sudut '],
        [/⊥/g, ' tegak lurus terhadap '],
        [/⅚/g, ' lima per enam'],
        [/½/g, ' setengah'],
        [/₁/g, ' satu'],
        [/₂/g, ' dua'],
        [/₃/g, ' tiga'],
        [/₄/g, ' empat'],
        [/₅/g, ' lima'],
        [/₇/g, ' tujuh'],
        [/⋯|\.\.\./g, ' dan seterusnya '],
        [/=/g, ' sama dengan '],
        [/</g, ' kurang dari '],
        [/>/g, ' lebih dari '],
        [/\+/g, ' ditambah '],
        [/\s*-\s*/g, ' dikurang '],
      ];

  for (const [pattern, replacement] of replacements) {
    result = result.replace(pattern, replacement);
  }

  // Tidy whitespace and double punctuation
  result = result.replace(/\s+/g, ' ').trim();
  return result;
}

/**
 * Simple heuristic language detector so mixed Indonesian/English passages
 * automatically select the matching TTS voice.
 */
export function detectSpeechLang(
  text: string,
  fallback: 'id-ID' | 'en-US' = 'id-ID'
): 'id-ID' | 'en-US' {
  const sample = text.toLowerCase();
  const enMarkers = [' the ', ' is ', ' are ', ' find ', ' value of ', ' which ', ' therefore '];
  const idMarkers = [' yang ', ' dan ', ' dari ', ' nilai ', ' dengan ', ' jika ', ' maka ', ' adalah ', ' pernyataan ', ' segitiga ', ' bilangan '];

  let enHits = 0;
  let idHits = 0;
  for (const m of enMarkers) if (sample.includes(m)) enHits += 1;
  for (const m of idMarkers) if (sample.includes(m)) idHits += 1;

  if (enHits > idHits && enHits >= 2) return 'en-US';
  if (idHits > 0) return 'id-ID';
  return fallback;
}

/**
 * Pick the best natural browser SpeechSynthesisVoice for the given language.
 */
export function pickBestVoice(
  voices: SpeechSynthesisVoice[],
  lang: 'id-ID' | 'en-US'
): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const prefix = lang.split('-')[0].toLowerCase();

  const exact = voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase());
  if (exact) return exact;

  const natural = voices.find(
    (v) =>
      v.lang.toLowerCase().startsWith(prefix) &&
      (v.name.toLowerCase().includes('natural') ||
        v.name.toLowerCase().includes('google') ||
        v.name.toLowerCase().includes('gadis') ||
        v.name.toLowerCase().includes('ardi'))
  );
  if (natural) return natural;

  return voices.find((v) => v.lang.toLowerCase().startsWith(prefix)) ?? null;
}
