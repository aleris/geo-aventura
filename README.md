# 🌍 GeoAventura

Joc educativ pentru clasa a V-a (≈12 ani), construit pe baza materialelor de la ore. După alegerea profilului, pagina principală afișează materiile. Fiecare materie are etape, denumite după luna și anul în care au fost adăugate materialele (`src/domains.js`):

- **🌍 Geografie** – etapa *Noiembrie 2026* (`src/geography.js`).
- **🧬 Biologie** – etapa *Decembrie 2026* (`src/biology.js`), pentru testul din 7 decembrie.
- **🇬🇧 Engleză** – etapa *Decembrie 2026* (`src/english.js`).

O etapă nouă se adaugă în `DOMAINS` din `src/domains.js`, iar materialele ei se înregistrează ca un curs în `COURSES` din `src/courses.js` (aceeași `domain` și `milestone`). Etapele fără curs deschid o pagină goală.

Geografie – Noiembrie 2026:

1. **Universul** – aspecte generale (Big Bang, galaxii, Calea Lactee, stele, an-lumină)
2. **Sistemul Solar** – Soarele, planetele, sateliți, comete, asteroizi, meteoriți, cratere
3. **Terra** – forma (geoid), dimensiunile, axa, rotația și revoluția
4. **Globul geografic și harta** – elementele hărții, scara, Ecuatorul, meridianul de 0°, paralele, meridiane, coordonate geografice
5. **🏆 Marele Test** – 15 întrebări amestecate, deblocat după toate zonele

Biologie – Decembrie 2026 (după programa școlară de clasa a V-a, 2017):

1. **Laboratorul de biologie** – reguli de protecție, instrumente, vase de laborator, lupa, microscopul optic (părți, mărire, folosire), preparatul microscopic
2. **Investigarea mediului** – observația, experimentul, etapele unei investigații, instrumente de teren (fileu, ierbar, insectar, binoclu, termometru etc.)
3. **Regnul Monera – bacteriile** – structura bacteriei, forme (coci, bacili, spirili, vibrioni), hrănire, înmulțire, spori, bacterii folositoare și dăunătoare
4. **Regnul Protista** – euglena verde, amiba, parameciul: structură, deplasare, hrănire, înmulțire, comparație și reguli pentru desenul biologic (cu desene numerotate, ca la test)
5. **🏆 Marele Test** – 20 de întrebări amestecate, deblocat după toate zonele

Lecțiile de biologie verifică atenția: fiecare pagină are 1–2 întrebări despre conceptele importante, iar butonul „Înainte” rămâne blocat până la răspunsul corect. După o greșeală apare un indiciu și o pauză scurtă înainte de reîncercare, ca să recitești lecția în loc să ghicești. Desenele au butonul „Ascunde denumirile”, pentru autoverificare.

Engleză – Decembrie 2026 (explicațiile sunt în română; exemplele, întrebările și răspunsurile sunt în engleză):

1. **Present Perfect Simple** – formă (have/has + forma a III-a), verbe regulate și neregulate, experiențe (ever, never, been/gone), just/already/yet, for/since, diferența față de Past Simple
2. **Present Perfect Continuous** – formă (have/has been + -ing), durată, rezultate vizibile, Simple sau Continuous, verbe de stare și textul de lectură „The School Garden”, cu întrebări de înțelegere și de analiză a timpurilor
3. **🏆 Marele Test** – 15 întrebări amestecate, deblocat după ambele zone

Lecțiile de engleză folosesc aceleași întrebări de verificare cu indicii ca la biologie.

## Cum funcționează

- **Profiluri fără login** – fiecare copil își face profilul (nume + avatar). Progresul se salvează în `localStorage`, separat pe profil.
- **Lecții** ilustrate cu fotografii NASA/ESA/ESO și vizualizări interactive (Sistemul Solar animat, axa Pământului, rețeaua de grade, explorator de coordonate etc.). Citirea unei lecții dă +20 XP.
- **Niveluri** – 3 niveluri pe zonă. Cu ≥ 60% răspunsuri corecte treci nivelul și îl deblochezi pe următorul; după toate cele 3 niveluri se deblochează zona următoare.
- **Tipuri de întrebări**: alegere multiplă, adevărat/fals, ordonare, potrivire de perechi, găsirea unui punct pe hartă după coordonate.
- **Puncte**: 10 XP / răspuns corect, +5 XP bonus pentru serii de 3+, un „50/50” pe nivel. Se păstrează recordul fiecărui nivel (XP-ul nu se poate „farma”).
- **Stele** (1–3, cu jumătăți de stea): 60% răspunsuri corecte = 1 stea, apoi încă o jumătate de stea la fiecare 10% (70% = 1½, 80% = 2, 90% = 2½), iar 3 stele doar pentru toate răspunsurile corecte. Plus **insigne**, **ranguri** (Cadet spațial → Maestru Geograf), confetti și sunete (se pot opri).
- **Reset** – „Resetează progresul” din pagina principală (alegerea materiei), sau ștergerea profilului.
- **Refresh și navigare** – rutele hash (`#/player/<profil>/home`, `domain/geografie`, `domain/geografie/2026-11`, `lesson/univers/1`, `quiz/univers-0`, `results/univers-0`) păstrează pagina la reîncărcare și permit Înapoi/Înainte în browser, fără configurare de server pe GitHub Pages. URL-ul identifică profilul local; profilurile inexistente, etapele necunoscute și paginile blocate revin la pagina principală.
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
2. În repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**. Nu folosi **Deploy from a branch** cu `main / (root)`: acesta publică sursele fără build Vite, iar imaginile din `public/img/` nu ajung la adresele `img/` cerute de aplicație.
3. Dacă ai schimbat sursa după primul push: **Actions → Deploy to GitHub Pages → Run workflow → main**. Așteaptă finalizarea jobului `deploy` înainte de reîncărcarea site-ului.

Workflow-ul publică exclusiv directorul `dist/`, care conține `index.html`, `assets/` și `img/`. După publicare, `https://<user>.github.io/<repo>/img/deepField.jpg` trebuie să deschidă fotografia; un 404 la această adresă indică un artefact de publicare incomplet sau o sursă Pages greșită.

Build-ul folosește `base: './'`, deci funcționează la orice adresă (`https://<user>.github.io/<repo>/`).
