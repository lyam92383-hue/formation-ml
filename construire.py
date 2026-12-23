#!/usr/bin/env python3
"""Fabrique static/cours.js et le sommaire du README à partir de cours/ et de source/.

À relancer après chaque modification : python3 construire.py
"""
import json
import os
import re
import sys
import unicodedata

sys.dont_write_bytecode = True
ICI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(ICI, "source"))
from exercices import EXERCICES, videos  # noqa: E402
from glossaire import GLOSSAIRE  # noqa: E402
from programme import PROGRAMME  # noqa: E402

LOCAL = re.compile(r"torch|fastapi|modele\.classifier|optimiseur")


def slug(t):
    t = unicodedata.normalize("NFD", t.lower()).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", t).strip("-")


def marquer(texte):
    """Dans les corrigés, un bloc sans langue est du Python."""
    def bloc(m):
        return "```python%s\n%s```" % (" local" if LOCAL.search(m.group(1)) else "", m.group(1))
    return re.sub(r"^```\n(.*?)^```$", bloc, texte, flags=re.S | re.M)


def construire():
    modules, sommaire, connues = [], [], set()
    for m, (titre, resume, lecons) in enumerate(PROGRAMME, 1):
        dossier = "cours/%02d-%s" % (m, slug(titre))
        sommaire.append("\n### %d. %s\n\n%s\n" % (m, titre, resume))
        liste = []
        for k, (nom, minutes) in enumerate(lecons, 1):
            chemin = "%s/%02d-%s.md" % (dossier, k, slug(nom))
            with open(os.path.join(ICI, chemin), encoding="utf-8") as f:
                entete, texte = f.read().split("\n", 1)
            if entete != "# " + nom:
                sys.exit("Le titre de %s doit être « # %s »." % (chemin, nom))
            exercices = [dict(x, corrige=marquer(x["corrige"])) for x in EXERCICES.get(nom, [])]
            liste.append({"id": slug(nom), "titre": nom, "minutes": minutes, "fichier": chemin, "texte": texte.strip(),
                          "exercices": exercices, "videos": videos(nom)})
            connues.add(nom)
            sommaire.append("%d. [%s](%s)" % (k, nom, chemin))
        modules.append({"titre": titre, "resume": resume, "lecons": liste})
    for nom in list(EXERCICES) + [g[2] for g in GLOSSAIRE]:
        if nom not in connues:
            sys.exit("Leçon inconnue : %s" % nom)
    glossaire = [{"mot": a, "sens": b, "lecon": slug(c)} for a, b, c in GLOSSAIRE]
    with open(os.path.join(ICI, "static", "cours.js"), "w", encoding="utf-8") as f:
        f.write("// Fichier fabriqué par construire.py : modifie plutôt cours/ et source/.\nconst COURS = ")
        f.write(json.dumps({"modules": modules, "glossaire": glossaire}, ensure_ascii=False, indent=1))
        f.write(";\n")
    chemin = os.path.join(ICI, "README.md")
    if os.path.exists(chemin):
        with open(chemin, encoding="utf-8") as f:
            texte = f.read()
        debut, fin = "<!-- sommaire -->", "<!-- /sommaire -->"
        if debut in texte and fin in texte:
            texte = texte.split(debut)[0] + debut + "\n" + "\n".join(sommaire) + "\n\n" + fin + texte.split(fin, 1)[1]
            with open(chemin, "w", encoding="utf-8") as f:
                f.write(texte)
    toutes = [x for m in modules for x in m["lecons"]]
    print("%d leçons, %d exercices, %d vidéos." % (len(toutes), sum(len(x["exercices"]) for x in toutes),
                                                   sum(len(x["videos"]) for x in toutes)))


if __name__ == "__main__":
    construire()
