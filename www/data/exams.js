// Examene Cambridge (simulare): A2 Key, B1 Preliminary, B2 First, C1 Advanced.
// Două simulări pe nivel (exam_*.js și exam2_*.js). Fiecare: reading/listening (texte cu întrebări), use (exerciții în formatul examenului), writing (sarcină + model).
import a2 from './exam_a2.js';
import b1 from './exam_b1.js';
import b2 from './exam_b2.js';
import c1 from './exam_c1.js';
import a2b from './exam2_a2.js';
import b1b from './exam2_b1.js';
import b2b from './exam2_b2.js';
import c1b from './exam2_c1.js';

export default { A2: [a2, a2b], B1: [b1, b1b], B2: [b2, b2b], C1: [c1, c1b] };
