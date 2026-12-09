# Marc Vidal — Arquitectura & Modelatge 3D

Web estàtica de demostració per a un portfoli d'arquitectura. Està feta amb HTML, CSS i JavaScript, sense dependències ni procés de compilació, de manera que es pot publicar directament amb GitHub Pages.

## Contingut

- `index.html`: estructura i contingut de la web.
- `styles.css`: disseny adaptable a mòbil, tauleta i escriptori.
- `script.js`: menú mòbil, filtres del portfoli i finestres de detall dels projectes.
- `assets/`: il·lustracions SVG i favicon.

> **Avís:** el nom, la biografia, els projectes, les especificacions i les dades de contacte són ficticis i s'han inclòs només com a exemple. Canvia'ls abans de fer servir la web com a portfoli real.

## Publicar amb GitHub Pages

1. Entra a [GitHub](https://github.com/) i crea un repositori nou. Per exemple, `portfoli-arquitectura`.
2. Descomprimeix aquest paquet. Puja **el contingut de la carpeta** al repositori: `index.html`, `styles.css`, `script.js`, `README.md` i la carpeta `assets/`. `index.html` ha de quedar a l'arrel del repositori.
3. Fes `Commit changes` per desar els fitxers a la branca principal (`main`).
4. Al repositori, obre **Settings → Pages**.
5. A **Build and deployment**, selecciona **Deploy from a branch**.
6. A **Branch**, selecciona `main` i la carpeta `/(root)`. Prem **Save**.
7. Espera que GitHub Pages publiqui el lloc. L'adreça tindrà aquest format: `https://EL-TEU-USUARI.github.io/portfoli-arquitectura/`.

Per a un lloc d'usuari amb URL `https://EL-TEU-USUARI.github.io/`, el repositori ha de dir-se exactament `EL-TEU-USUARI.github.io`.

## Personalitzar la web

- Canvia el nom, la presentació i el correu a `index.html`.
- Canvia les descripcions i les especificacions dels projectes a `index.html` i a l'objecte `projectData` de `script.js`.
- Substitueix els SVG de `assets/` per renders o imatges pròpies. Mantén els noms dels fitxers o actualitza les rutes a `index.html` i `script.js`.
- El formulari de contacte d'aquesta demo és un enllaç `mailto:`; no envia dades a cap servidor. Canvia `hola@marcvidal.studio` pel teu correu real.

## Prova local

Obre `index.html` al navegador. També pots iniciar un servidor local des d'aquesta carpeta amb:

```bash
python3 -m http.server 8000
```

i visita `http://localhost:8000`.
