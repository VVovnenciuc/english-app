// Registrul conținutului. Fiecare etapă adaugă fișiere noi aici.
import vocabA1 from './vocab_a1.js';
import vocabA1b from './vocab_a1b.js';
import vocabItA1 from './vocab_it_a1.js';
import vocabA2 from './vocab_a2.js';
import vocabA2b from './vocab_a2b.js';
import vocabA2c from './vocab_a2c.js';
import vocabA2d from './vocab_a2d.js';
import vocabItA2 from './vocab_it_a2.js';
import vocabB1 from './vocab_b1.js';
import vocabB1b from './vocab_b1b.js';
import vocabB1c from './vocab_b1c.js';
import vocabB1d from './vocab_b1d.js';
import vocabB1e from './vocab_b1e.js';
import vocabB1f from './vocab_b1f.js';
import vocabItB1 from './vocab_it_b1.js';
import vocabB2 from './vocab_b2.js';
import vocabB2b from './vocab_b2b.js';
import vocabB2c from './vocab_b2c.js';
import vocabB2d from './vocab_b2d.js';
import vocabB2e from './vocab_b2e.js';
import vocabB2f from './vocab_b2f.js';
import vocabB2g from './vocab_b2g.js';
import vocabB2h from './vocab_b2h.js';
import vocabB2i from './vocab_b2i.js';
import vocabB2j from './vocab_b2j.js';
import vocabB2k from './vocab_b2k.js';
import vocabB2l from './vocab_b2l.js';
import vocabB2m from './vocab_b2m.js';
import vocabB2n from './vocab_b2n.js';
import vocabB2o from './vocab_b2o.js';
import vocabItB2 from './vocab_it_b2.js';
import vocabC1 from './vocab_c1.js';
import vocabC1b from './vocab_c1b.js';
import vocabC1c from './vocab_c1c.js';
import vocabC1d from './vocab_c1d.js';
import vocabC1e from './vocab_c1e.js';
import vocabC1f from './vocab_c1f.js';
import vocabC1g from './vocab_c1g.js';
import vocabC1h from './vocab_c1h.js';
import vocabC1i from './vocab_c1i.js';
import vocabC1j from './vocab_c1j.js';
import vocabC1k from './vocab_c1k.js';
import vocabC1l from './vocab_c1l.js';
import vocabC1m from './vocab_c1m.js';
import vocabC1n from './vocab_c1n.js';
import vocabC1o from './vocab_c1o.js';
import vocabItC1 from './vocab_it_c1.js';
import grammarA1 from './grammar_a1.js';
import grammarA1b from './grammar_a1b.js';
import grammarA2 from './grammar_a2.js';
import grammarA2b from './grammar_a2b.js';
import grammarB1 from './grammar_b1.js';
import grammarB1b from './grammar_b1b.js';
import grammarB2 from './grammar_b2.js';
import grammarB2b from './grammar_b2b.js';
import grammarC1 from './grammar_c1.js';
import grammarC1b from './grammar_c1b.js';
import extraA1 from './extra_a1.js';
import extraA2 from './extra_a2.js';
import extraB1 from './extra_b1.js';
import extraB2 from './extra_b2.js';
import extraC1 from './extra_c1.js';
import { COLLOCATIONS } from './collocations.js';
import chapters from './chapters.js';
import textsA1 from './texts_a1.js';
import textsA2 from './texts_a2.js';
import textsB1 from './texts_b1.js';
import textsB2 from './texts_b2.js';
import textsC1 from './texts_c1.js';
import texts2A1 from './texts2_a1.js';
import texts2A2 from './texts2_a2.js';
import texts2B1 from './texts2_b1.js';
import texts2B2 from './texts2_b2.js';
import texts2C1 from './texts2_c1.js';
import { parseTexts } from '../js/extra.js';
import exams from './exams.js';
import writing from './writing.js';
import { FRIENDS, TRAP_LESSONS } from './traps.js';
import { CULTURE, REGIONAL } from './culture.js';
import { PRON } from './pronunciation.js';
import { PHRASAL, MINI } from './trainers.js';

export const VOCAB_SOURCES = [vocabA1, vocabA1b, vocabItA1, vocabA2, vocabA2b, vocabA2c, vocabA2d, vocabItA2, vocabB1, vocabB1b, vocabB1c, vocabB1d, vocabB1e, vocabB1f, vocabItB1, vocabB2, vocabB2b, vocabB2c, vocabB2d, vocabB2e, vocabB2f, vocabB2g, vocabB2h, vocabB2i, vocabB2j, vocabB2k, vocabB2l, vocabB2m, vocabB2n, vocabB2o, vocabItB2, vocabC1, vocabC1b, vocabC1c, vocabC1d, vocabC1e, vocabC1f, vocabC1g, vocabC1h, vocabC1i, vocabC1j, vocabC1k, vocabC1l, vocabC1m, vocabC1n, vocabC1o, vocabItC1];
export const LESSON_SOURCES = [grammarA1, grammarA1b, grammarA2, grammarA2b, grammarB1, grammarB1b, grammarB2, grammarB2b, grammarC1, grammarC1b];
export const EXTRA_SOURCES = [extraA1, extraA2, extraB1, extraB2, extraC1]; // regulă pe scurt + exemple + exerciții în plus
export const CHAPTERS = chapters;
const T2 = (first, second) => { // al doilea text al capitolului vine imediat după primul
  const more = parseTexts(second);
  return first.flatMap((t) => [t, ...more.filter((x) => x.ch === t.ch)]);
};
export const TEXTS = [...T2(textsA1, texts2A1), ...T2(textsA2, texts2A2), ...T2(textsB1, texts2B1), ...T2(textsB2, texts2B2), ...T2(textsC1, texts2C1)];
export const EXAMS = exams;
export const WRITING = writing;
export { FRIENDS, TRAP_LESSONS, CULTURE, REGIONAL, PRON, PHRASAL, MINI, COLLOCATIONS };

// lessons/vocab: true = conținut disponibil în această versiune
export const LEVELS = [
  { id: 'A1', name: 'Începător', lessons: true, vocab: true },
  { id: 'A2', name: 'Elementar', lessons: true, vocab: true },
  { id: 'B1', name: 'Intermediar', lessons: true, vocab: true },
  { id: 'B2', name: 'Intermediar avansat', lessons: true, vocab: true },
  { id: 'C1', name: 'Avansat', lessons: true, vocab: true },
];
