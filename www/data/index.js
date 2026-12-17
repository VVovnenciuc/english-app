// Registrul conținutului. Fiecare etapă adaugă fișiere noi aici.
import vocabA1 from './vocab_a1.js';
import vocabA1b from './vocab_a1b.js';
import vocabItA1 from './vocab_it_a1.js';
import vocabA2 from './vocab_a2.js';
import vocabA2b from './vocab_a2b.js';
import vocabA2c from './vocab_a2c.js';
import vocabItA2 from './vocab_it_a2.js';
import grammarA1 from './grammar_a1.js';
import grammarA1b from './grammar_a1b.js';
import grammarA2 from './grammar_a2.js';
import grammarA2b from './grammar_a2b.js';
import chapters from './chapters.js';
import textsA1 from './texts_a1.js';
import textsA2 from './texts_a2.js';
import exams from './exams.js';
import writing from './writing.js';
import { FRIENDS, TRAP_LESSONS } from './traps.js';
import { CULTURE, REGIONAL } from './culture.js';
import { PRON } from './pronunciation.js';
import { PHRASAL, MINI } from './trainers.js';

export const VOCAB_SOURCES = [vocabA1, vocabA1b, vocabItA1, vocabA2, vocabA2b, vocabA2c, vocabItA2];
export const LESSON_SOURCES = [grammarA1, grammarA1b, grammarA2, grammarA2b];
export const CHAPTERS = chapters;
export const TEXTS = [...textsA1, ...textsA2];
export const EXAMS = exams;
export const WRITING = writing;
export { FRIENDS, TRAP_LESSONS, CULTURE, REGIONAL, PRON, PHRASAL, MINI };

// lessons/vocab: true = conținut disponibil în această versiune
export const LEVELS = [
  { id: 'A1', name: 'Începător', lessons: true, vocab: true },
  { id: 'A2', name: 'Elementar', lessons: true, vocab: true },
  { id: 'B1', name: 'Intermediar', lessons: false, vocab: false },
  { id: 'B2', name: 'Intermediar avansat', lessons: false, vocab: false },
  { id: 'C1', name: 'Avansat', lessons: false, vocab: false },
];
