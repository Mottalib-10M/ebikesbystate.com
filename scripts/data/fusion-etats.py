#!/usr/bin/env python3
"""Fusionne les relevés de lois par État (reports/.../recherche/lois-g*.json) en src/data/etats.json.
Rejouable. Normalise : source lue sur une copie Internet Archive -> adresse de la capture (règle §12.1),
date d'effet future -> valeur retirée et note datée (échéance), champs manquants -> null."""
import json, re, sys, glob, os
R = os.path.expanduser('~/Documents/GitHub/reports/etude-ve-velo-pays-2026-12-12/construction/ebikesbystate/recherche')
OUT = os.path.join(os.path.dirname(__file__), '../../src/data/etats.json')
CHAMPS = ['code','name','threeClass','definitionCite','definitionUrl','maxWatts','class1Mph','class2Mph','class3Mph','licenseRequired','registrationRequired','insuranceRequired','class3MinAge','minAgeAny','helmet','helmetUnderAge','helmetClass3All','bikePaths','class3OnPaths','sidewalks','labelRequired','notes','sources','unverified','autreRegime','licenseNote']
# Règles datées dans le futur au 2026-12-12 : non appliquées avant leur date (echeances.json).
FUTUR = {'IL': {'minAgeAny': None}}
# Juridictions hors des trois classes : la phrase que le vérificateur affiche (tirée des notes du relevé).
AUTRE = {
 'AK': 'Alaska has no statewide e-bike law: a 2023 bill creating the three classes was vetoed, and the classes exist only in the State Parks rules. On roads, how an e-bike is treated is not settled by the texts we read.',
 'DC': 'The District has no classes: an e-bike is a “motorized bicycle” whose motor cannot push it past 20 mph, so a 28 mph bike does not fit the definition.',
 'KY': 'Kentucky’s statutes have no e-bike definition: whether one counts as a bicycle or a moped is not settled by the texts we read.',
 'MA': 'Massachusetts defines only class 1 and class 2 e-bikes (750 W or less); a 28 mph pedal-assist bike is not an electric bicycle under its law, and its status is not settled.',
 'MT': 'Montana has one category, the electrically assisted bicycle, legally a bicycle: its motor cannot push it past 20 mph. A bike that goes faster on the motor falls under moped or motorcycle rules.',
 'NJ': 'New Jersey has its own categories: a pedal-assist bike that stops helping at 20 mph is a low-speed e-bike; throttle bikes and 28 mph bikes are motorized bicycles. Since January 2026 every e-bike must be registered, and riders need to be 15 with a license.',
 'PA': 'Pennsylvania has one category, the pedalcycle with electric assist: 750 W or less, 100 lb or less, no faster than 20 mph on the motor, rider 16 or older. Whether a 28 mph pedal-assist bike fits is not settled by the text.',
 'SC': 'South Carolina has one category, the electric-assist bicycle: 750 W or less and under 20 mph on the motor; there is no class 3.',
}
etats = []
for f in sorted(glob.glob(os.path.join(R, 'lois-g*.json'))):
    for e in json.load(open(f)):
        o = {k: e.get(k) for k in CHAMPS}
        o['notes'] = o['notes'] or []; o['unverified'] = o['unverified'] or []; o['sources'] = o['sources'] or []
        for k, v in FUTUR.get(o['code'], {}).items(): o[k] = v
        if o['code'] in AUTRE: o['autreRegime'] = AUTRE[o['code']]
        if o['code'] == 'NJ': o['licenseNote'] = 'Required: a driver’s license, or an e-bike or moped license (available from 15), under P.L.2025, c.285.'
        for s in o['sources']:
            # Libellés écrits en français par les relevés : remis en anglais (le site est en anglais).
            s['label'] = re.sub(r"\s*\(site officiel bloqué depuis notre réseau, texte lu via la copie Wayback Machine du ([0-9-]+)\)( \(archived copy\))?", lambda m: f" (official site unavailable when checked; read on the Internet Archive copy of {m.group(1)})", s['label'])
            m = re.search(r'(?:Wayback|Internet Archive|archived)', s['label'], re.I)
            if m and 'web.archive.org' not in s['url']:
                d = re.search(r'(?:copy of|copie[^0-9]*du|capture|copy)\D{0,12}(\d{4})-(\d{2})(?:-(\d{2}))?', s['label']) or re.search(r'(20[12]\d)-(0[1-9]|1[0-2])-(\d{2})', s['label'])
                stamp = (d.group(1) + d.group(2) + (d.group(3) or '01')) if d else '2026'
                s['url'] = f"https://web.archive.org/web/{stamp}/{s['url']}"
                if 'archive' not in s['label'].lower(): s['label'] += ' (archived copy)'
        etats.append(o)
codes = [e['code'] for e in etats]
assert len(codes) == len(set(codes)), 'doublon'
json.dump(sorted(etats, key=lambda e: e['name']), open(OUT, 'w'), indent=1, ensure_ascii=False)
print(len(etats), 'juridictions ->', OUT)
