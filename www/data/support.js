// Susținerea aplicației: tot ce se schimbă des stă aici (texte, link, niveluri), fără să umbli în cod.
export const CHANNEL = 'github';   // 'github' = Ko-fi + cod; 'play' = fără niciun link extern (plata Google vine separat)
export const KOFI = '';            // ex. 'https://ko-fi.com/nume'. Cât e gol, nu se cere nimic și nivelurile nu apar.
export const NEXT_FEATURE = '📰 texte și dialoguri pe domeniile tale';       // pe ce merg banii acum

export const STORY_ASK = 'Iar dacă vrei, îmi poți face cinste cu o cafea ☕ ca s-o fac și mai bună.';
export const STORY_SHORT = 'Făcută de un singur om, în timpul liber, gratuită. ❤️';

// hash = SHA-256 al codului fără liniuțe; codurile în clar NU se pun în repo (e public).
// url = linkul produsului din Ko-fi Shop (opțional; altfel se deschide magazinul).
export const TIERS = [
  { id: 'scone', icon: '🧁', name: 'Susținător', price: '3 €', gives: 'insignă + flacără aurie', url: '', hash: 'b47d4286db21551d31b3df10cd73085db0d6e8d359b0e7e8e25cfc73727a73aa' },
  { id: 'latte', icon: '☕', name: 'Mecena', price: '7 €', top: true, gives: 'insignă + flacără aurie + 🧪 Laborator: funcțiile noi cu 2 săptămâni înainte', url: '', hash: 'b43e8c673927be3d54724730f02f54507834345b9abca3a19cbba1bf7a6988bc' },
  { id: 'roast', icon: '🍽️', name: 'Patron', price: '15 €', gives: 'tot ce are Mecena + numele tău pe pagina „Mulțumiri” (dacă vrei)', url: '', hash: 'c8b72db2cc318d5e1eea3eb26f283c19457b87aac630034407bc5cacf0b2a68f' },
];
export const THANKS = [];  // numele de pe pagina „Mulțumiri”, doar cu acordul lor
// Funcții în Laborator: { id, name, from: 'AAAA-LL-ZZ' }; din ziua `from` sunt pentru toți.
export const LABS = [];
