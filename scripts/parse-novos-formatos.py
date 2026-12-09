#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Parse Manual_Prompts_TikTok_Shop.docx extracted text into structured JSON.
Fidelity-first: texts are copied verbatim from the document."""
import json, re, sys

src = open('/tmp/doc-extract.txt', encoding='utf-8').read()
paras = src.split('\n')
# The extraction joined each docx paragraph as one line; blank lines are separators.
P = paras

VAR_RE = re.compile(r'^([A-Z]{2}-\d{2}) — (.+), (\d+) segundos\.$')
HDR_RE = re.compile(r'^([A-Z]{2}-\d{2}) — (.+)$')

CATEGORY_NAMES = {
    'FC': 'Faceless — Celular cobrindo o rosto',
    'FP': 'Faceless — Do pescoço para baixo',
    'ME': 'Faceless — Manequim na esteira',
    'PS': 'POV — Roupa sobre superfície',
    'PC': 'POV — Roupa no cabide',
    'PV': 'Provador — Modelo com rosto',
}
CATEGORY_ORDER = ['FC', 'FP', 'ME', 'PS', 'PC', 'PV']
DOC_TITLE_PREFIX = {
    'FC': 'Faceless com celular',
    'FP': 'Faceless do pescoço',
    'ME': 'Manequim faceless',
    'PS': 'POV de roupa sobre',
    'PC': 'POV de roupa no cabide',
    'PV': 'Provador com rosto',
}

def idx_of(text, start=0):
    for i in range(start, len(P)):
        if P[i].strip() == text:
            return i
    return -1

# ---- intro / guide content ----
i_como = idx_of('Como usar')
i_mapa = idx_of('Mapa das categorias')
como_usar = [p for p in P[i_como+1:i_mapa] if p.strip()]

i_prep = idx_of('Preparação e revisão')
i_faceless_hdr = idx_of('Faceless com celular cobrindo o rosto', i_prep)
prep_pairs = []
cur_sub = None
for p in P[i_prep+1:i_faceless_hdr]:
    if not p.strip():
        continue
    if cur_sub is None:
        cur_sub = p.strip()
    else:
        prep_pairs.append({'title': cur_sub, 'text': p})
        cur_sub = None

# ---- categories & prompts ----
section_starts = []
for i, p in enumerate(P):
    if (i+1 < len(P) and p.strip()
            and P[i+1].strip() == 'Antes de usar esta seção'
            and not HDR_RE.match(p.strip())):
        section_starts.append(i)

doc_titles = [P[i].strip() for i in section_starts]
assert len(section_starts) == 6, f'expected 6 sections, got {len(section_starts)}: {doc_titles}'

categories = {}
for si, start in enumerate(section_starts):
    end = section_starts[si+1] if si+1 < len(section_starts) else len(P)
    title = P[start].strip()
    cat = {'docTitle': title, 'requisitos': P[start+2]}
    i_img = idx_of('Prepare a imagem neste formato', start)
    i_var = idx_of('Escolha uma variação', start)
    i_base = idx_of('Base aproveitada', start)
    cat['imagemPrompt'] = ''.join(P[i_img+1:i_var]).strip()
    variations = [VAR_RE.match(p.strip()).groups() for p in P[i_var+1:i_base] if VAR_RE.match(p.strip())]
    cat['variations'] = variations
    base_lines = []
    for p in P[i_base+1:end]:
        if p.strip():
            base_lines.append(p)
        elif base_lines:
            break
    cat['baseAproveitada'] = '\n'.join(base_lines)
    categories[title] = cat

# prompts: header lines like "FC-01 — ..." where next line is "N segundos. ..."
prompts = {}
for i, p in enumerate(P):
    s = p.strip()
    m = HDR_RE.match(s)
    if m and i+1 < len(P) and re.match(r'^\d+ segundos\. ', P[i+1].strip()):
        code, title = m.group(1), m.group(2)
        meta = P[i+1].strip()
        dur = int(re.match(r'^(\d+) segundos', meta).group(1))
        img_req = P[i+2].strip()
        assert img_req.startswith('Imagem necessária:'), img_req[:40]
        img_req = img_req[len('Imagem necessária:'):].strip()
        i_vpc = idx_of('Prompt de vídeo completo', i)
        i_cam = idx_of('CÂMERA', i_vpc)
        i_rules = idx_of('REGRAS DESTE FORMATO', i_vpc)
        i_seq = idx_of('SEQUÊNCIA EXATA — EXECUTAR UMA ÚNICA VEZ', i_vpc)
        i_final = idx_of('FINAL', i_vpc)
        duracao = P[i_vpc+1].strip()  # "DURAÇÃO: 8 segundos."
        body = '\n'.join(x for x in P[i_vpc+2:i_cam] if x.strip())
        cam = '\n'.join(x for x in P[i_cam+1:i_rules] if x.strip())
        rules = '\n'.join(x for x in P[i_rules+1:i_seq] if x.strip())
        seq = '\n'.join(x for x in P[i_seq+1:i_final] if x.strip())
        final = '\n'.join(x for x in P[i_final+1:i_final+2] if x.strip())
        vp = (f'{duracao}\n\n{body}\n\nCÂMERA\n{cam}\n\nREGRAS DESTE FORMATO\n{rules}\n\n'
              f'SEQUÊNCIA EXATA — EXECUTAR UMA ÚNICA VEZ\n{seq}\n\nFINAL\n{final}')
        prompts[code] = {
            'code': code,
            'title': title,
            'durationSeconds': dur,
            'meta': meta,
            'imagemNecessaria': img_req,
            'videoPrompt': vp,
        }

data = {
    'docTitle': P[0].strip(),
    'docSubtitle': P[1].strip(),
    'comoUsar': como_usar,
    'preparacao': prep_pairs,
    'categorias': [],
}

for order, code_prefix in enumerate(CATEGORY_ORDER):
    title = next(t for t in doc_titles if t.startswith(DOC_TITLE_PREFIX[code_prefix]))
    cat = categories[title]
    plist = []
    for vcode, vtitle, vsecs in cat['variations']:
        pr = prompts[vcode]
        assert pr['title'] == vtitle, (vcode, pr['title'], vtitle)
        plist.append(pr)
    assert len(plist) == 5
    data['categorias'].append({
        'id': code_prefix,
        'name': CATEGORY_NAMES[code_prefix],
        'docTitle': cat['docTitle'],
        'faceless': code_prefix in ('FC', 'FP', 'ME'),
        'requisitos': cat['requisitos'],
        'imagemPrompt': cat['imagemPrompt'],
        'baseAproveitada': cat['baseAproveitada'],
        'prompts': plist,
    })

total = sum(len(c['prompts']) for c in data['categorias'])
assert total == 30, total
all_text = json.dumps(data, ensure_ascii=False)
for field in ['{{CENÁRIO}}', '{{SUPERFÍCIE}}', '{{DETALHE_VISÍVEL}}']:
    assert field in all_text, field
assert all_text.count('prepare uma imagem compatível antes de gerar.') == 30

out = '/home/z/my-project/src/lib/novos-formatos-data.json'
json.dump(data, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
print('OK — categorias:', len(data['categorias']), '| prompts:', total)
for c in data['categorias']:
    print(f"  {c['id']} — {c['name']} ({len(c['prompts'])} prompts, faceless={c['faceless']})")
