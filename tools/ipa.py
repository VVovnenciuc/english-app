"""Generează www/data/ipa.js: transcrierea fonetică (IPA) a cuvintelor, britanică și americană.
Sursa: dicționarele misaki (Apache-2.0, https://github.com/hexgrad/misaki); ce lipsește vine din espeak-ng.
Folosire (după ce adaugi vocabular):
  python3 -m venv /tmp/ipa/v && /tmp/ipa/v/bin/pip install --no-deps misaki espeakng-loader phonemizer-fork
  /tmp/ipa/v/bin/pip install segments joblib typing_extensions attrs dlinfo
  node -e "import(process.cwd()+'/www/js/data.js').then(D=>require('fs').writeFileSync('/tmp/ipa/words.json',JSON.stringify(D.WORDS.map(w=>[w.id,w.en,w.alts,w.pos,w.sense]))))"
  /tmp/ipa/v/bin/python tools/ipa.py /tmp/ipa/words.json www/data/ipa.js
"""
import importlib.util, json, os, re, sys

DATA = os.path.join(importlib.util.find_spec('misaki').submodule_search_locations[0], 'data')
load = lambda n: json.load(open(os.path.join(DATA, n + '.json'), encoding='utf-8'))
DICT = {'gb': [load('gb_gold'), load('gb_silver')], 'us': [load('us_gold'), load('us_silver')]}
TAG = {'n': 'NOUN', 'v': 'VERB', 'adj': 'ADJ', 'adv': 'ADV'}
# forme pe care dicționarul nu le deosebește bine: (cuvânt, parte de vorbire sau '*') → (britanic, american)
FIX = {
    ('fiancé', '*'): ('fiˈɒnseɪ', 'ˌfiːɑːnˈseɪ'), ('avant-garde', '*'): ('ˌævɒ̃ˈɡɑːd', 'ˌævɑːnˈɡɑːrd'), ('force majeure', '*'): ('ˌfɔːs mæˈʒɜː', 'ˌfɔːrs mɑːˈʒɜːr'),
    ("maître d'", '*'): ('ˌmeɪtrə ˈdiː', 'ˌmeɪtrə ˈdiː'), ('mise en place', '*'): ('ˌmiːz ɒ̃ ˈplæs', 'ˌmiːz ɑːn ˈplɑːs'), ('à la carte', '*'): ('ˌæ læ ˈkɑːt', 'ˌɑː lə ˈkɑːrt'),
    ('embodied', '*'): ('ɪmˈbɒdid', 'ɪmˈbɑːdid'), ('liberalism', '*'): ('ˈlɪbərəlɪzəm', 'ˈlɪbərəlɪzəm'), ('wi-fi', '*'): ('ˈwaɪ faɪ', 'ˈwaɪ faɪ'),
    ('diversified', '*'): ('daɪˈvɜːsɪfaɪd', 'daɪˈvɜːrsɪfaɪd'), ('savoury', '*'): ('ˈseɪvəri', 'ˈseɪvəri'), ('savory', '*'): ('ˈseɪvəri', 'ˈseɪvəri'),
    ('mentoring', '*'): ('ˈmentərɪŋ', 'ˈmentərɪŋ'), ('byproduct', '*'): ('ˈbaɪprɒdʌkt', 'ˈbaɪprɑːdʌkt'), ('sauté', '*'): ('ˈsəʊteɪ', 'soʊˈteɪ'),
    ('rebranding', '*'): ('ˌriːˈbrændɪŋ', 'ˌriːˈbrændɪŋ'),
}
WEAK = {'a': 'ə', 'an': 'ən', 'the': 'ðə', 'to': 'tə', 'of': 'əv', 'and': 'ənd', 'for': ('fə', 'fər'), 'at': 'ət', 'from': ('frəm', 'frəm'), 'as': 'əz', 'your': ('jɔː', 'jʊr')}

MAP = [('ʤ', 'dʒ'), ('ʧ', 'tʃ'), ('ɹ', 'r'), ('A', 'eɪ'), ('I', 'aɪ'), ('W', 'aʊ'), ('Y', 'ɔɪ'), ('O', 'oʊ'), ('Q', 'əʊ'), ('ᵊ', 'ə'), ('ᵻ', 'ɪ'), ('g', 'ɡ')]
VOW = 'aeiouæɑɒɔəɛɜɪʊʌAIWYOQᵊᵻɐ'
ON2 = {'pɹ', 'pl', 'pj', 'bɹ', 'bl', 'bj', 'tɹ', 'tw', 'tj', 'dɹ', 'dw', 'dj', 'kɹ', 'kl', 'kw', 'kj', 'ɡɹ', 'ɡl', 'ɡw', 'fɹ', 'fl', 'fj', 'vj', 'θɹ', 'θw', 'ʃɹ', 'sp', 'st', 'sk', 'sm', 'sn', 'sl', 'sw', 'sf', 'mj', 'nj', 'hj', 'lj', 'spɹ', 'spl', 'stɹ', 'skɹ', 'skw', 'spj', 'stj', 'skj'}


def onset(before, first):
    """câte consoane dinaintea vocalei accentuate țin de silaba ei"""
    cons = re.search(rf'[^{VOW}ːˈˌ]*$', before).group()
    if first:
        return len(cons)
    for k in range(min(3, len(cons)), 1, -1):
        if cons[-k:] in ON2:
            return k
    return min(1, len(cons))


def tidy(p, acc, word, ref=None):
    p = p.replace('ʔ', 't').replace('g', 'ɡ')
    if 'ɾ' in p:  # t/d „bătut” american: dicționarele pentru elevi scriu t sau d, ca în varianta britanică
        want, have = re.findall('[td]', ref or ''), re.findall('[tdɾ]', p)
        for i, h in enumerate(have):
            if h == 'ɾ':
                new = want[i] if len(want) == len(have) else 'd' if 'd' in word and 't' not in word else 't'
                p = p.replace('ɾ', new, 1)
    vowels = re.findall(rf'[{VOW}]', p)
    # accentul se mută înaintea silabei
    out = ''
    for i, ch in enumerate(p):
        if ch in 'ˈˌ':
            k = onset(out, not re.search(rf'[{VOW}]', out))
            out = out[:len(out) - k] + ch + out[len(out) - k:]
        else:
            out += ch
    p = out
    # prefixele își păstrează consoana: up·load, out·run, dis·like
    p = re.sub('^(ˌ?W)(ˈ)t(?=ɹ|w)', r'\1t\2', p) if word.startswith('out') else p
    p = re.sub('^(ˌ?ʌ)(ˈ)p', r'\1p\2', p) if word.startswith('up') else p
    p = re.sub('^(ˌ?[dm][ɪə])(ˈ)s(?=[lmnɹwj])', r'\1s\2', p) if re.match('[dm]is', word) else p
    if len(vowels) == 1:
        p = re.sub('[ˈˌ]', '', p)
    elif 'ˈ' not in p:
        p = p.replace('ˌ', 'ˈ', 1)
    head, mark, tail = p.partition('ˈ')
    p = head + mark + tail.replace('ˌ', '')  # accentul secundar se notează doar înaintea celui principal
    if acc == 'gb':
        # area /ˈeəriə/, create /kriˈeɪt/, dar near /nɪə/, atmosphere /-fɪə/
        p = re.sub(f'ɪ(?=ˈ[{VOW}])', 'i', p)
        if not re.search('r(e|es|s)?$', word):
            p = re.sub(f'(?<![ˈˌ])(?<![ˈˌ][^{VOW}ˈˌ])(?<![ˈˌ][^{VOW}ˈˌ][^{VOW}ˈˌ])ɪ(?=[əeɒæA])', lambda m: 'i' if re.search(f'[{VOW}ː]', p[:m.start()]) else 'ɪ', p)
        p = p.replace('a', 'æ').replace('ɛː', 'eə').replace('əː', 'ɜː')
    else:
        one = len(vowels) == 1
        p = p.replace('ɜɹ', 'ɜːɹ').replace('ɑ', 'ɑː').replace('ɔ', 'ɔː')
        # i / u lungi doar în silabă accentuată
        def lng(m):
            seg = re.search(rf'[ˈˌ]?[^{VOW}ˈˌ]*$', p[:m.start()]).group()
            end = p[m.end():]
            return m.group() + ('ː' if one or seg[:1] in ('ˈ', 'ˌ') or re.match(rf'[^{VOW}ˈˌ]+$', end) else '')
        p = re.sub('[iu]', lng, p)
    p = p.replace('ɛ', 'e')
    for a, b in MAP:
        p = p.replace(a, b)
    return p.replace('ːː', 'ː')


_es = {}
def espeak(word, acc):
    from phonemizer.backend import EspeakBackend
    import espeakng_loader
    from phonemizer.backend.espeak.wrapper import EspeakWrapper
    EspeakWrapper.set_library(espeakng_loader.get_library_path())
    if hasattr(EspeakWrapper, 'set_data_path'):
        EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
    if acc not in _es:
        _es[acc] = EspeakBackend('en-gb' if acc == 'gb' else 'en-us', with_stress=True, preserve_punctuation=False)
    s = _es[acc].phonemize([word], strip=True)[0].replace(' ', '')
    for a, b in [('dʒ', 'ʤ'), ('tʃ', 'ʧ'), ('eɪ', 'A'), ('aɪ', 'I'), ('aʊ', 'W'), ('ɔɪ', 'Y'), ('oʊ', 'O'), ('əʊ', 'Q'), ('r', 'ɹ'), ('ɚ', 'əɹ'), ('ɝ', 'ɜɹ'), ('ɐ', 'ə'), ('oː', 'ɔ' if acc == 'us' else 'ɔː'), ('l̩', 'ᵊl'), ('n̩', 'ᵊn')]:
        s = s.replace(a, b)
    if acc == 'us':
        s = re.sub('ɜ(?!ɹ)', 'ɜɹ', s.replace('ː', ''))
    return s


missing = {'gb': [], 'us': []}
def raw(word, acc, pos):
    for d in DICT[acc]:
        for w in (word, word.lower(), word.capitalize(), word.upper()):
            if w in d:
                v = d[w]
                if isinstance(v, dict):
                    v = v.get(TAG.get(pos, 'DEFAULT')) or v.get('DEFAULT') or next(x for x in v.values() if x)
                if v:
                    return v
    # posesiv
    if word.endswith("'s"):
        b = raw(word[:-2], acc, 'n')
        return b + ('ɪz' if b[-1] in 'szʃʒʧʤ' else 's' if b[-1] in 'ptkfθ' else 'z')
    # ortografia -ise/-isation și formele cu -s/-ed/-ing lipsesc uneori: se iau de la cuvântul de bază
    z = re.sub('is(e|ed|es|ing|ation|ations)$', r'iz\1', word)
    if z != word and any(z in d for d in DICT[acc]):
        return raw(z, acc, pos)
    if re.search('[^s]s$', word) and any(word[:-1] in d for d in DICT[acc]):
        b = raw(word[:-1], acc, 'n')
        return b + ('ɪz' if b[-1] in 'szʃʒʧʤ' else 's' if b[-1] in 'ptkfθ' else 'z')
    if word.endswith('ies') and any(word[:-3] + 'y' in d for d in DICT[acc]):
        return raw(word[:-3] + 'y', acc, 'n') + 'z'
    missing[acc].append(word)
    return espeak(word, acc)


def one(word, acc, pos):
    f = FIX.get((word.lower(), pos)) or FIX.get((word.lower(), '*'))
    if f:
        return f[0 if acc == 'gb' else 1]
    if re.fullmatch('[A-Z]{2,5}', word) and word not in DICT[acc][0]:  # sigle: se citesc pe litere
        ls = [tidy(raw(c, acc, 'x'), acc, c) for c in word]
        return ' '.join(ls[:-1] + ['ˈ' + ls[-1]])
    return tidy(raw(word, acc, pos), acc, word.lower(), raw(word, 'gb', pos) if acc == 'us' else None)


def phrase(text, acc, pos):
    f = FIX.get((text.lower(), '*'))
    if f:
        return f[0 if acc == 'gb' else 1]
    text = re.sub(r"[.…!?,]", ' ', text.replace('’', "'")).replace('/', ' ')
    ws = text.split()
    if len(ws) == 1 and '-' not in ws[0]:
        return one(ws[0], acc, pos)
    out = []
    for i, w in enumerate(ws):
        k = WEAK.get(w.lower())
        if k and i < len(ws) - 1 and len(ws) > 1 and w != 'A':
            out.append(k if isinstance(k, str) else k[0 if acc == 'gb' else 1])
            continue
        for part in ([w] if any(w.lower() in d for d in DICT[acc]) else w.split('-')):
            if part:
                out.append(one(part, acc, pos if len(ws) == 1 or (i == 0 and pos == 'v') else 'x'))
    return ' '.join(out)


if __name__ == '__main__':
    words = json.load(open(sys.argv[1], encoding='utf-8'))
    rows = {}
    for wid, en, alts, pos, sense in words:
        us = alts[0] if alts else en
        key = f'{en}|{us if us != en else ""}|{pos}'
        rows[key] = (phrase(en, 'gb', pos), phrase(us, 'us', pos))
    # partea de vorbire apare doar unde schimbă pronunția
    by = {}
    for k, v in rows.items():
        en, us, pos = k.split('|')
        by.setdefault((en, us), {})[pos] = v
    lines = []
    for (en, us), m in sorted(by.items(), key=lambda x: x[0][0].lower()):
        same = len(set(m.values())) == 1
        for pos, (g, u) in (list(m.items())[:1] if same else m.items()):
            lines.append('|'.join([en, us, '' if same else pos, g, '' if u == g else u]))
    with open(sys.argv[2], 'w', encoding='utf-8') as f:
        f.write('// Transcrierea fonetică (IPA). Generat de tools/ipa.py: nu edita aici, corecturile se pun în FIX.\n'
                '// cuvânt GB|cuvânt US (dacă diferă)|partea de vorbire (dacă schimbă pronunția)|britanic|american (dacă diferă)\n'
                '// Date: misaki (Apache-2.0), https://github.com/hexgrad/misaki\n'
                'export default `' + '\n'.join(lines) + '`;\n')
    print(len(lines), 'rânduri; lipsă în dicționar GB', len(set(missing['gb'])), 'US', len(set(missing['us'])))
    json.dump({k: sorted(set(v)) for k, v in missing.items()}, open('/tmp/ipa/missing.json', 'w'), ensure_ascii=False)
