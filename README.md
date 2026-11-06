# 🌍 GeoAventura

Joc educativ de geografie pentru clasa a V-a (≈12 ani), construit pe baza materialelor de la ore:

1. **Universul** – aspecte generale (Big Bang, galaxii, Calea Lactee, stele, an-lumină)
2. **Sistemul Solar** – Soarele, planetele, sateliți, comete, asteroizi, meteoriți, cratere
3. **Terra** – forma (geoid), dimensiunile, axa, rotația și revoluția
4. **Globul geografic și harta** – elementele hărții, scara, Ecuatorul, meridianul de 0°, paralele, meridiane, coordonate geografice
5. **🏆 Marele Test** – 15 întrebări amestecate, deblocat după toate zonele

## Cum funcționează

- **Profiluri fără login** – fiecare copil își face profilul (nume + avatar). Progresul se salvează în `localStorage`, separat pe profil.
- **Lecții** ilustrate cu fotografii NASA/ESA/ESO și vizualizări interactive (Sistemul Solar animat, axa Pământului, rețeaua de grade, explorator de coordonate etc.). Citirea unei lecții dă +20 XP.
- **Niveluri** – 3 niveluri pe zonă. Cu ≥ 60% răspunsuri corecte treci nivelul și îl deblochezi pe următorul; după toate cele 3 niveluri se deblochează zona următoare.
- **Tipuri de întrebări**: alegere multiplă, adevărat/fals, ordonare, potrivire de perechi, găsirea unui punct pe hartă după coordonate.
- **Puncte**: 10 XP / răspuns corect, +5 XP bonus pentru serii de 3+, un „50/50” pe nivel. Se păstrează recordul fiecărui nivel (XP-ul nu se poate „farma”).
- **Stele** (1–3), **insigne**, **ranguri** (Cadet spațial → Maestru Geograf), confetti și sunete (se pot opri).
- **Reset** – „Resetează progresul” din pagina principală, sau ștergerea profilului.
- **Refresh și navigare** – rutele hash (`#/player/<profil>/lesson/univers/1`, `quiz/univers-0`, `results/univers-0`) păstrează pagina la reîncărcare și permit Înapoi/Înainte în browser, fără configurare de server pe GitHub Pages. URL-ul identifică profilul local; profilurile inexistente și paginile blocate revin la pagina principală.
- **Starea din fila curentă** – `sessionStorage` păstrează încercările separat pe profil și nivel: ordinea întrebărilor și variantelor, răspunsurile parțiale, 50/50, scorul, seriile și rezultatul. Se păstrează și numele/avatarul nefinalizat, planeta selectată, pauza animației și punctul ales în exploratorul de coordonate. Închiderea filei încheie această sesiune; progresul finalizat rămâne în `localStorage`. „Joacă din nou” începe o încercare nouă; resetarea/ștergerea profilului elimină și starea sa din sesiune. Reîncărcarea rezultatului nu acordă XP sau insigne din nou. Dacă stocarea este blocată, starea rămâne doar în memorie și nu poate supraviețui refresh-ului.

## Dezvoltare

```bash
npm install
npm run dev       # http://localhost:5173
npm test          # verifică conținutul și logica de progres
npm run build     # build static în dist/
```

### Imagini

Imaginile NASA/ESA/ESO și Wikimedia Commons sunt incluse în `public/img/` și se încarcă de pe site, inclusiv în build-ul pentru GitHub Pages. Lecțiile nu depind de redirecționări sau de disponibilitatea Wikimedia; linkurile din legendă păstrează sursa și atribuirea originală. Pentru a reîmprospăta copiile locale (necesită internet):

```bash
npm run images    # descarcă în public/img/ și regenerează src/images-local.js
```

Scriptul raportează imaginile lipsă și descărcările eșuate (de exemplu, limita Wikimedia HTTP 429). Verifică raportul înainte de publicare: imaginile fără copie locală se încarcă de pe Commons, iar dacă încărcarea eșuează apare o ilustrație de rezervă.

## Publicare (GitHub Pages)

Workflow-ul `.github/workflows/deploy.yml` construiește și publică site-ul la fiecare push pe `main`.

1. Creează repo-ul pe GitHub și fă push.
2. În repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

Build-ul folosește `base: './'`, deci funcționează la orice adresă (`https://<user>.github.io/<repo>/`).
