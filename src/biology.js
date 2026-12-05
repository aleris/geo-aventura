// Biology – December 2026 (clasa a V-a). Test topics:
//  1. Laboratorul de biologie   2. Metode și instrumente de investigare a mediului înconjurător
//  3. Regnul Monera – bacteriile   4. Regnul Protista: euglena verde, amiba, parameciul (inclusiv desenele)
// Content follows the 2017 curriculum (OMEN 3393/2017) and the usual 5th-grade terminology.
// Course shape and question types are documented in courses.js.

const AREAS = [
  {
    id: 'laborator',
    title: 'Laboratorul de biologie',
    emoji: '🔬',
    color: '#38bdf8',
    tagline: 'Reguli, instrumente, vase și microscopul',
    cover: 'labWork',
    lessons: [
      {
        title: 'Biologia și laboratorul',
        img: 'labWork',
        text: '<p><b>Biologia</b> este știința care studiază <b>viețuitoarele</b> (ființele vii): plantele, animalele, ciupercile, bacteriile, protistele. Cuvântul vine din limba greacă: <i>bios</i> = viață și <i>logos</i> = știință.</p><p><b>Laboratorul de biologie</b> este sala special amenajată în care facem <b>observații</b> și <b>experimente</b>. Aici găsim <b>instrumente</b> (lupă, microscop, pensetă…), <b>vase de laborator</b> (eprubete, pahare…), planșe, mulaje și colecții.</p>',
        check: [
          { t: 'mc', q: 'Ce studiază biologia?', o: ['Viețuitoarele (ființele vii)', 'Stelele și planetele', 'Rocile și mineralele', 'Numerele și figurile geometrice'], a: 0, hint: 'Gândește-te la ce înseamnă cuvântul grecesc „bios”.', ex: 'Bios = viață, logos = știință: biologia este știința despre viață.' },
          { t: 'mc', q: 'Ce facem în laboratorul de biologie?', o: ['Observații și experimente', 'Doar ore de sport', 'Doar lecturi de povești', 'Doar desene libere'], a: 0, hint: 'Recitește a doua parte a textului: pentru ce este amenajată sala?', ex: 'Laboratorul este locul observațiilor și al experimentelor.' },
        ],
      },
      {
        title: 'Reguli de protecție în laborator',
        text: '<p>În laborator lucrăm <b>în siguranță</b>. Reguli importante:</p><ul><li>Intri și lucrezi doar <b>cu acordul profesorului</b> și respecți instrucțiunile din fișa de lucru.</li><li><b>Nu alergi</b>, nu te joci, <b>nu mănânci și nu bei</b> în laborator.</li><li><b>Nu guști</b> și nu miroși direct substanțele. Dacă trebuie să miroși, faci o „pâlnie” cu mâna și aduci aerul spre nas.</li><li>Porți <b>halat</b>, iar când este nevoie, <b>mănuși</b> și <b>ochelari de protecție</b>.</li><li>Dacă se <b>sparge</b> un vas de sticlă, <b>anunți profesorul</b> – nu strângi cioburile cu mâna.</li><li><b>Spirtiera</b> se aprinde doar de profesor sau sub supravegherea lui și se stinge cu <b>capacul</b>, nu suflând.</li><li>Instrumentele tăioase (bisturiu, foarfecă) se folosesc cu grijă.</li><li>La sfârșit <b>faci curat</b> pe masă și <b>te speli pe mâini</b>.</li></ul>',
        check: [
          { t: 'mc', q: 'S-a spart o eprubetă pe masă. Ce faci?', o: ['Anunți imediat profesorul', 'Strângi repede cioburile cu mâna', 'Le arunci la coșul clasei fără să spui nimic', 'Continui lucrul ca și cum nu s-a întâmplat nimic'], a: 0, hint: 'Caută în listă regula despre vasele de sticlă sparte.', ex: 'Cioburile pot tăia. Profesorul le strânge în siguranță.' },
          { t: 'mc', q: 'Cum se stinge spirtiera?', o: ['Cu capacul ei', 'Suflând în flacără', 'Turnând apă peste ea', 'Cu mâna'], a: 0, hint: 'Regula despre spirtieră spune clar ce NU faci și ce folosești.', ex: 'Spirtiera se stinge acoperind flacăra cu capacul.' },
        ],
      },
      {
        title: 'Instrumente de laborator',
        vis: 'labInstruments',
        text: '<p><b>Instrumentele</b> ne ajută să observăm și să pregătim materialul biologic:</p><ul><li><b>Lupa</b> și <b>microscopul</b> – măresc imaginea.</li><li><b>Lama</b> – plăcuță dreptunghiulară de sticlă, mai groasă, <b>pe care așezăm</b> materialul de observat.</li><li><b>Lamela</b> – plăcuță foarte subțire și mică, cu care <b>acoperim</b> materialul de pe lamă.</li><li><b>Acul spatulat</b> – întinde și mută materialul.</li><li><b>Penseta</b> – prinde fragmente mici.</li><li><b>Bisturiul</b> și <b>foarfeca</b> – taie.</li><li><b>Pipeta</b> – ia și picură cantități mici de lichid.</li></ul><p>Truc: <b>lama</b> e „masa” materialului, <b>lamela</b> e „pătura” lui.</p>',
        check: [
          { t: 'match', q: 'Potrivește instrumentul cu folosirea lui:', pairs: [['Lama', 'pe ea așezăm materialul'], ['Lamela', 'acoperă materialul'], ['Penseta', 'prinde fragmente mici'], ['Pipeta', 'picură lichide']], hint: 'Recitește lista și trucul cu „masa” și „pătura”.', ex: 'Lama e groasă (dedesubt), lamela e subțire (deasupra).' },
        ],
      },
      {
        title: 'Vase de laborator',
        img: 'glassware',
        vis: 'labGlassware',
        text: '<p><b>Vasele de laborator</b> sunt, de obicei, din <b>sticlă</b> rezistentă:</p><ul><li><b>Eprubeta</b> – tub de sticlă închis la un capăt, pentru experimente cu cantități mici. Se ține într-un <b>stativ pentru eprubete</b>.</li><li><b>Paharul Berzelius</b> – pahar cilindric, cu fundul plat și cu <b>cioc</b> pentru turnare.</li><li><b>Cilindrul gradat</b> – vas înalt, cu gradații, care <b>măsoară volumul</b> lichidelor.</li><li><b>Pâlnia</b> – pentru turnare și filtrare.</li><li><b>Cristalizorul</b> – vas larg și jos.</li><li><b>Placa (cutia) Petri</b> – vas rotund, plat, cu capac, în care se cresc culturi de microorganisme.</li><li><b>Sticla de ceas</b>, <b>balonul</b>, <b>pipeta</b>, iar pentru încălzire, <b>spirtiera</b>.</li></ul>',
        check: [
          { t: 'mc', q: 'Cu ce vas măsurăm volumul unui lichid?', o: ['Cilindrul gradat', 'Placa Petri', 'Pâlnia', 'Sticla de ceas'], a: 0, hint: 'Caută vasul care are „gradații”.', ex: 'Gradațiile de pe cilindru arată volumul.' },
          { t: 'mc', q: 'Ce este paharul Berzelius?', o: ['Un pahar cilindric, cu fund plat și cioc', 'Un tub de sticlă închis la un capăt', 'Un vas rotund și plat, cu capac', 'O plăcuță subțire de sticlă'], a: 0, hint: 'Recitește descrierea paharului din listă: ce formă are și ce are pentru turnare?', ex: 'Ciocul ajută la turnarea lichidului.' },
        ],
      },
      {
        title: 'Lupa',
        img: 'magnifier',
        text: '<p><b>Lupa</b> este cel mai simplu instrument optic. Are o <b>lentilă</b> mai groasă la mijloc (lentilă convergentă), prinsă într-o ramă cu mâner sau pe un suport.</p><p>Lupa mărește obiectele de <b>câteva ori</b> (de obicei de 2 până la 20 de ori). Cu ea observăm <b>detalii</b>: nervurile unei frunze, părțile unei flori, picioarele unei insecte.</p><p>Celulele și organismele foarte mici <b>nu</b> se văd cu lupa – pentru ele avem nevoie de <b>microscop</b>.</p>',
        check: [
          { t: 'mc', q: 'Ce putem observa bine cu lupa?', o: ['Nervurile unei frunze', 'Bacteriile', 'Celulele unei frunze', 'Interiorul unui parameci'], a: 0, hint: 'Lupa mărește doar de câteva ori. Ce lucruri mici sunt totuși vizibile?', ex: 'Lupa e bună pentru detalii vizibile și cu ochiul liber.' },
        ],
      },
      {
        title: 'Microscopul optic – părțile lui',
        vis: 'microscope',
        img: 'microscopePhoto',
        text: '<p><b>Microscopul optic</b> mărește de <b>sute de ori</b>. Are două feluri de părți:</p><ul><li><b>Partea mecanică</b> (de susținere și reglare): <b>piciorul</b>, <b>brațul</b>, <b>tubul</b>, <b>revolverul</b>, <b>platina</b> (masa microscopului) cu <b>clemele</b>, <b>macroșurubul</b> și <b>microșurubul</b>.</li><li><b>Partea optică</b> (cu lentile și lumină): <b>ocularul</b>, <b>obiectivele</b>, <b>oglinda</b> (sau becul – sursa de lumină) și <b>diafragma</b>.</li></ul><p>Macroșurubul și microșurubul se mai numesc <b>vis macrometric</b> și <b>vis micrometric</b>. Platina se mai numește <b>masa</b> sau <b>măsuța</b> microscopului.</p><p>👉 Folosește butonul de sub desen ca să ascunzi denumirile și să verifici dacă le știi.</p>',
        check: [
          { t: 'mc', q: 'Care dintre acestea face parte din partea OPTICĂ a microscopului?', o: ['Ocularul', 'Piciorul', 'Brațul', 'Clemele'], a: 0, hint: 'Partea optică are lentile și lumină.', ex: 'Ocularul are lentile: prin el privim.' },
          { t: 'mc', q: 'Cum se mai numește platina microscopului?', o: ['Masa microscopului', 'Revolverul', 'Ocularul', 'Tubul'], a: 0, hint: 'Ultimul paragraf dă alte nume pentru unele părți.', ex: 'Platina = masa (măsuța) microscopului.' },
        ],
      },
      {
        title: 'Ce face fiecare parte',
        vis: 'microscope',
        text: '<ul><li><b>Ocularul</b> – lentila de sus, prin care <b>privim</b> (mărește, de exemplu, 10×).</li><li><b>Tubul</b> – leagă ocularul de obiective.</li><li><b>Revolverul</b> – piesa care <b>se rotește</b> ca să schimbăm obiectivele.</li><li><b>Obiectivele</b> – lentilele de lângă preparat (de exemplu 4×, 10×, 40×).</li><li><b>Platina</b> – pe ea <b>așezăm lama</b> cu preparatul; are un orificiu prin care trece lumina.</li><li><b>Clemele</b> – <b>fixează lama</b> pe platină.</li><li><b>Oglinda / sursa de lumină</b> – trimite <b>lumina</b> prin preparat.</li><li><b>Diafragma</b> – reglează <b>cantitatea de lumină</b>.</li><li><b>Macroșurubul</b> – reglaj <b>rapid</b>: găsim imaginea.</li><li><b>Microșurubul</b> – reglaj <b>fin</b>: facem imaginea <b>clară</b>.</li><li><b>Brațul</b> – susține tubul; de el ținem microscopul când îl mutăm.</li><li><b>Piciorul</b> – asigură <b>stabilitatea</b>.</li></ul>',
        check: [
          { t: 'match', q: 'Potrivește partea microscopului cu rolul ei:', pairs: [['Revolverul', 'schimbă obiectivele'], ['Clemele', 'fixează lama'], ['Diafragma', 'reglează lumina'], ['Microșurubul', 'face imaginea clară']], hint: 'Recitește rolul fiecărei părți din listă.', ex: 'Revolverul se rotește, clemele țin lama, diafragma doza lumina, microșurubul clarifică.' },
        ],
      },
      {
        title: 'Mărirea microscopului',
        vis: 'magnification',
        text: '<p>Pe ocular și pe obiective este scris de câte ori măresc (de exemplu <b>10×</b> sau <b>40×</b>).</p><p><b>Mărirea microscopului = mărirea ocularului × mărirea obiectivului</b></p><p>Exemplu: ocular 10× și obiectiv 40× → 10 × 40 = <b>400×</b>. Imaginea este de 400 de ori mai mare decât obiectul.</p><p>Încearcă mai jos alte combinații!</p>',
        check: [
          { t: 'mc', q: 'Ocularul mărește 10×, iar obiectivul 10×. Care este mărirea microscopului?', o: ['100×', '20×', '10×', '1000×'], a: 0, hint: 'Măririle nu se adună – recitește formula cu semnul „×”.', ex: '10 × 10 = 100×.' },
          { t: 'mc', q: 'Ocular 15×, obiectiv 4×. Mărirea este:', o: ['60×', '19×', '11×', '154×'], a: 0, hint: 'Înmulțește mărirea ocularului cu mărirea obiectivului.', ex: '15 × 4 = 60×.' },
        ],
      },
      {
        title: 'Preparatul microscopic',
        text: '<p><b>Preparatul microscopic</b> este materialul biologic pregătit pentru a fi observat la microscop. Trebuie să fie <b>foarte subțire</b>, ca lumina să treacă prin el.</p><ul><li><b>Preparatul proaspăt</b> (temporar) – îl facem pe loc, din material viu (de exemplu o picătură de apă de baltă) și se păstrează puțin timp.</li><li><b>Preparatul permanent</b> (fixat) – este prelucrat special și se păstrează mulți ani.</li></ul><p><b>Cum facem un preparat proaspăt:</b></p><ol><li>Punem cu <b>pipeta</b> o picătură de apă pe <b>lamă</b>.</li><li>Așezăm materialul în picătură (cu penseta sau acul spatulat).</li><li>Acoperim cu <b>lamela</b>, lăsând-o <b>înclinat</b>, ca să nu rămână <b>bule de aer</b>.</li><li>Ștergem apa în plus cu hârtie de filtru.</li><li>Punem lama pe platină, o fixăm cu clemele și observăm.</li></ol>',
        check: [
          { t: 'order', q: 'Ordonează pașii pentru un preparat proaspăt:', items: ['Pui o picătură de apă pe lamă', 'Așezi materialul în picătură', 'Acoperi cu lamela, înclinat', 'Fixezi lama pe platină și observi'], hint: 'Urmează lista numerotată din text: ce pui primul pe lamă?', ex: 'Apă → material → lamelă → microscop.' },
          { t: 'mc', q: 'De ce lăsăm lamela înclinat peste picătură?', o: ['Ca să nu rămână bule de aer', 'Ca să se încălzească preparatul', 'Ca să se coloreze materialul', 'Ca să se spargă mai greu lama'], a: 0, hint: 'Pasul 3 spune ce vrem să evităm.', ex: 'Bulele de aer încurcă observația.' },
        ],
      },
      {
        title: 'Cum lucrăm la microscop',
        text: '<ol><li>Mutăm microscopul cu <b>ambele mâini</b>: una ține <b>brațul</b>, cealaltă susține <b>piciorul</b>.</li><li>Reglăm <b>lumina</b> (oglinda sau becul) și diafragma.</li><li>Rotim revolverul pe <b>obiectivul cu mărirea cea mai mică</b>.</li><li>Punem preparatul pe platină și îl prindem cu <b>clemele</b>.</li><li><b>Privind din lateral</b>, apropiem obiectivul de lamă cu <b>macroșurubul</b> (ca să nu spargem lama).</li><li>Privind prin ocular, îndepărtăm încet obiectivul până apare imaginea.</li><li>Facem imaginea <b>clară</b> cu <b>microșurubul</b>.</li><li>Abia apoi putem trece la un obiectiv mai mare.</li></ol><p>La final: obiectivul mic, scoatem preparatul, stingem lumina, acoperim microscopul.</p>',
        check: [
          { t: 'mc', q: 'Cu ce obiectiv începem observația?', o: ['Cu cel cu mărirea cea mai mică', 'Cu cel cu mărirea cea mai mare', 'Cu oricare, nu contează', 'Fără obiectiv'], a: 0, hint: 'Uită-te la pasul 3.', ex: 'Cu obiectivul mic găsim ușor ce vrem să vedem.' },
          { t: 'mc', q: 'Cum transportăm microscopul?', o: ['Cu ambele mâini: de braț și de picior', 'Cu o mână, de ocular', 'Ținându-l de platină', 'Târându-l pe masă'], a: 0, hint: 'Primul pas spune cum îl ținem.', ex: 'Microscopul e greu și fragil – îl ținem cu ambele mâini.' },
        ],
      },
    ],
    levels: [
      {
        title: 'Ucenic de laborator',
        questions: [
          { t: 'mc', q: 'Cuvântul „biologie” înseamnă…', o: ['știința despre viață', 'știința despre Pământ', 'știința despre stele', 'știința despre numere'], a: 0, ex: 'Bios = viață, logos = știință.' },
          { t: 'tf', q: 'În laborator avem voie să gustăm substanțele, dacă sunt în pahare curate.', a: false, ex: 'Niciodată nu gustăm substanțele din laborator!' },
          { t: 'mc', q: 'Pe ce plăcuță de sticlă așezăm materialul pe care îl observăm la microscop?', o: ['Pe lamă', 'Pe lamelă', 'Pe sticla de ceas', 'Pe placa Petri'], a: 0, ex: 'Lama e plăcuța groasă de dedesubt; lamela îl acoperă.' },
          { t: 'mc', q: 'Ce vas folosim pentru culturi de bacterii?', o: ['Placa Petri', 'Cilindrul gradat', 'Pâlnia', 'Paharul Berzelius'], a: 0, img: 'petri', ex: 'Placa (cutia) Petri e rotundă, plată și are capac.' },
          { t: 'mc', q: 'Ce echipament de protecție purtăm în laborator?', o: ['Halat, mănuși și ochelari de protecție', 'Cască de bicicletă', 'Umbrelă', 'Echipament de sport'], a: 0, img: 'labWork', ex: 'Halatul, mănușile și ochelarii ne protejează.' },
          { t: 'match', q: 'Potrivește vasul de laborator cu descrierea lui:', pairs: [['Eprubeta', 'tub închis la un capăt'], ['Cilindrul gradat', 'măsoară volumul lichidelor'], ['Pâlnia', 'ajută la turnare și filtrare'], ['Paharul Berzelius', 'pahar cu cioc']], ex: 'Bravo – acestea sunt vasele de bază!' },
          { t: 'tf', q: 'Lamela este o plăcuță de sticlă foarte subțire, cu care acoperim materialul.', a: true, ex: 'Adevărat: lamela se pune peste material.' },
          { t: 'mc', q: 'Ce instrument mărește de câteva ori și e bun pentru a observa o floare?', o: ['Lupa', 'Microscopul electronic', 'Binoclul', 'Termometrul'], a: 0, img: 'magnifier', ex: 'Lupa mărește de câteva ori.' },
        ],
      },
      {
        title: 'Microscopistul',
        questions: [
          { t: 'match', q: 'Ce părți ale microscopului sunt numerotate?', vis: 'microscopeQuiz', pairs: [['1', 'ocular'], ['3', 'revolver'], ['4', 'obiective'], ['6', 'platină'], ['8', 'oglindă']], ex: 'Ocularul sus, revolverul cu obiectivele, platina, oglinda jos.' },
          { t: 'match', q: 'Ce părți ale microscopului sunt numerotate?', vis: 'microscopeQuiz', pairs: [['2', 'tub'], ['5', 'cleme'], ['9', 'picior'], ['10', 'braț'], ['11', 'macroșurub'], ['12', 'microșurub']], ex: 'Macroșurubul e mare, microșurubul e mic.' },
          { t: 'mc', q: 'Prin ce parte a microscopului privim?', o: ['Prin ocular', 'Prin obiectiv', 'Prin diafragmă', 'Prin platină'], a: 0, ex: 'Ochiul stă la ocular; obiectivul stă lângă preparat.' },
          { t: 'mc', q: 'Ce parte se rotește ca să schimbăm obiectivele?', o: ['Revolverul', 'Macroșurubul', 'Diafragma', 'Clemele'], a: 0, ex: 'Revolverul ține obiectivele și se rotește.' },
          { t: 'mc', q: 'Cu ce parte facem imaginea foarte clară (reglaj fin)?', o: ['Microșurubul', 'Macroșurubul', 'Oglinda', 'Brațul'], a: 0, ex: 'Microșurubul (vis micrometric) face reglajul fin.' },
          { t: 'mc', q: 'Ce rol are diafragma?', o: ['Reglează cantitatea de lumină', 'Mărește imaginea', 'Fixează lama', 'Susține tubul'], a: 0, ex: 'Diafragma lasă să treacă mai multă sau mai puțină lumină.' },
          { t: 'mc', q: 'Care dintre acestea face parte din partea MECANICĂ a microscopului?', o: ['Brațul', 'Ocularul', 'Obiectivul', 'Oglinda'], a: 0, ex: 'Partea mecanică: picior, braț, tub, revolver, platină, cleme, macro- și microșurub.' },
          { t: 'tf', q: 'Clemele fixează lama pe platină.', a: true, ex: 'Adevărat – așa lama nu alunecă.' },
        ],
      },
      {
        title: 'Expert în preparate',
        questions: [
          { t: 'mc', q: 'Ocular 10×, obiectiv 40×. Care este mărirea?', o: ['400×', '50×', '30×', '4000×'], a: 0, vis: 'microscopeQuiz', ex: '10 × 40 = 400×.' },
          { t: 'mc', q: 'Un microscop mărește 150×, iar ocularul lui 15×. Cât mărește obiectivul?', o: ['10×', '135×', '165×', '15×'], a: 0, ex: '15 × 10 = 150, deci obiectivul mărește 10×.' },
          { t: 'order', q: 'Ordonează pașii pentru un preparat proaspăt:', items: ['Picătură de apă pe lamă', 'Materialul în picătură', 'Lamela pusă înclinat', 'Lama pe platină, prinsă cu clemele'], ex: 'Apă → material → lamelă → microscop.' },
          { t: 'order', q: 'Ordonează pașii observației la microscop (după ce ai pus preparatul pe platină):', items: ['Alegi obiectivul cel mai mic', 'Privind din lateral, apropii obiectivul cu macroșurubul', 'Privind prin ocular, cauți imaginea', 'Clarifici imaginea cu microșurubul'], ex: 'Mic → macroșurub (din lateral) → imagine → microșurub.' },
          { t: 'tf', q: 'Când apropiem obiectivul de lamă cu macroșurubul, privim din lateral, ca să nu spargem lama.', a: true, ex: 'Adevărat – altfel obiectivul poate lovi lama.' },
          { t: 'mc', q: 'Ce este un preparat proaspăt?', o: ['Un preparat făcut pe loc, din material viu, păstrat puțin timp', 'Un preparat cumpărat, care durează mulți ani', 'O lamă goală, fără material', 'O placă Petri cu bacterii'], a: 0, ex: 'Preparatul proaspăt (temporar) se face pe loc; cel permanent durează ani.' },
          { t: 'mc', q: 'De ce materialul unui preparat trebuie să fie foarte subțire?', o: ['Ca să treacă lumina prin el', 'Ca să fie mai ușor de mâncat', 'Ca să se usuce repede', 'Ca să miroasă mai puțin'], a: 0, ex: 'La microscopul optic, lumina trece prin preparat.' },
          { t: 'tf', q: 'Observația la microscop începe cu obiectivul cu mărirea cea mai mare.', a: false, ex: 'Fals: începem cu obiectivul cel mai mic.' },
        ],
      },
    ],
  },
  {
    id: 'investigare',
    title: 'Investigarea mediului',
    emoji: '🌳',
    color: '#4ade80',
    tagline: 'Observația, experimentul și instrumentele de teren',
    cover: 'sweepNet',
    lessons: [
      {
        title: 'Mediul de viață',
        text: '<p>Fiecare viețuitoare trăiește într-un <b>mediu de viață</b>: pădurea, lacul, pajiștea, solul. Mediul are două feluri de factori:</p><ul><li><b>Factori abiotici</b> (fără viață): <b>lumina</b>, <b>temperatura</b>, <b>apa</b> (umiditatea, precipitațiile), <b>aerul</b> (vântul), <b>solul</b>.</li><li><b>Factori biotici</b> (vii): <b>plantele</b>, <b>animalele</b>, <b>ciupercile</b>, <b>microorganismele</b> și relațiile dintre ele.</li></ul><p>Locul cu factorii lui abiotici se numește <b>biotop</b>, iar toate viețuitoarele care trăiesc acolo formează <b>biocenoza</b>. Împreună alcătuiesc un <b>ecosistem</b>.</p><p>Ca să cunoaștem mediul, îl <b>investigăm</b>: observăm, măsurăm, comparăm și notăm.</p>',
        check: [
          { t: 'mc', q: 'Care dintre acestea este un factor ABIOTIC?', o: ['Temperatura', 'Iepurele', 'Stejarul', 'Ciuperca'], a: 0, hint: '„A-biotic” = fără viață. Caută în listă factorii fără viață.', ex: 'Temperatura nu e o ființă vie – e factor abiotic.' },
          { t: 'mc', q: 'Biotopul și biocenoza formează împreună…', o: ['un ecosistem', 'un regn', 'un microscop', 'un preparat'], a: 0, hint: 'Ultima propoziție din al doilea paragraf.', ex: 'Ecosistem = biotop + biocenoză.' },
        ],
      },
      {
        title: 'Observația',
        img: 'magnifier',
        text: '<p><b>Observația</b> este urmărirea <b>atentă</b> și <b>planificată</b> a unei viețuitoare sau a unui fenomen, <b>fără să-l schimbăm</b>.</p><ul><li><b>Directă</b> – cu ochiul liber.</li><li><b>Cu instrumente</b> – cu lupa, microscopul, binoclul.</li><li>Poate fi <b>de scurtă durată</b> (câteva minute) sau <b>de lungă durată</b> (zile, săptămâni – de exemplu, cum crește o plantă).</li></ul><p>Ce observăm notăm în <b>fișa de observație</b>: <b>data</b>, <b>locul</b>, ce am observat, măsurători, un <b>desen</b> sau o <b>fotografie</b>.</p>',
        check: [
          { t: 'mc', q: 'Ce este caracteristic observației?', o: ['Urmărim atent, fără să schimbăm nimic', 'Schimbăm intenționat condițiile', 'Ghicim rezultatul fără să ne uităm', 'Copiem răspunsul din carte'], a: 0, hint: 'Prima propoziție: ce NU facem cu ce observăm?', ex: 'La observație doar privim și notăm.' },
          { t: 'mc', q: 'Unde notăm ce am observat?', o: ['În fișa de observație', 'Pe lamelă', 'Pe eticheta de la iaurt', 'Nicăieri, ținem minte'], a: 0, hint: 'Ultimul paragraf numește documentul.', ex: 'Fișa de observație: dată, loc, observații, desen.' },
        ],
      },
      {
        title: 'Experimentul',
        text: '<p>La <b>experiment</b> <b>provocăm</b> noi un fenomen, în condiții controlate, ca să verificăm o presupunere (<b>ipoteză</b>).</p><p>Exemplu: <i>Au nevoie plantele de lumină?</i> Luăm două plante la fel. Una stă la <b>lumină</b>, cealaltă la <b>întuneric</b>. Toate celelalte condiții (apă, căldură, sol) rămân <b>la fel</b>.</p><ul><li>Planta lăsată în condiții obișnuite este <b>martorul</b> (proba de control) – cu ea comparăm.</li><li>Schimbăm <b>un singur lucru</b> odată, ca să știm ce a produs rezultatul.</li></ul><p>După câteva zile comparăm și tragem o <b>concluzie</b>.</p>',
        check: [
          { t: 'mc', q: 'Prin ce se deosebește experimentul de observație?', o: ['La experiment provocăm noi fenomenul', 'La experiment nu folosim nimic', 'Experimentul se face doar noaptea', 'Nu se deosebesc deloc'], a: 0, hint: 'Ce verb din prima propoziție arată că intervenim?', ex: 'Observăm fără să schimbăm; experimentăm schimbând condițiile.' },
          { t: 'mc', q: 'Ce este martorul într-un experiment?', o: ['Proba lăsată în condiții obișnuite, cu care comparăm', 'Elevul care privește', 'Planta care moare prima', 'Profesorul'], a: 0, hint: 'Caută cuvântul „martorul” în listă.', ex: 'Martorul = proba de control.' },
        ],
      },
      {
        title: 'Investigația pas cu pas',
        text: '<p><b>Investigația</b> este o cercetare completă, în care folosim observația, măsurarea și experimentul. Are etape:</p><ol><li>Punem o <b>întrebare</b> (problema).</li><li>Facem o <b>presupunere</b> (ipoteza).</li><li>Facem un <b>plan</b>: ce metode și ce instrumente folosim.</li><li>Facem <b>observații și măsurători</b>.</li><li><b>Notăm datele</b> în tabele, desene, fotografii.</li><li>Tragem <b>concluzii</b>.</li><li><b>Comunicăm</b> rezultatele colegilor.</li></ol><p>Alte metode utile: <b>măsurarea</b>, <b>compararea</b>, <b>documentarea</b> (cărți, atlase, internet) și <b>modelarea</b> (machete, desene).</p>',
        check: [
          { t: 'order', q: 'Ordonează etapele investigației:', items: ['Întrebarea', 'Ipoteza', 'Observații și măsurători', 'Concluziile'], hint: 'Urmează lista numerotată din text.', ex: 'Întrebare → ipoteză → plan → observații → date → concluzii → comunicare.' },
        ],
      },
      {
        title: 'Instrumente de teren',
        vis: 'fieldTools',
        img: 'binoculars',
        text: '<p>Când investigăm natura (pe <b>teren</b>), luăm cu noi:</p><ul><li><b>Lupa</b> – pentru detalii.</li><li><b>Binoclul</b> – pentru animale aflate <b>departe</b> (păsări), fără să le speriem.</li><li><b>Fileul entomologic</b> – plasă pentru prins <b>insecte</b>.</li><li><b>Borcane, cutii, eprubete</b> – pentru probe de apă, sol, frunze.</li><li><b>Termometrul</b> – temperatura aerului, apei, solului.</li><li><b>Busola</b> – orientarea.</li><li><b>Ruleta</b> – măsurarea distanțelor.</li><li><b>Aparatul foto</b> și <b>caietul (fișa) de observații</b>.</li></ul>',
        check: [
          { t: 'match', q: 'Potrivește instrumentul cu folosirea lui:', pairs: [['Binoclul', 'păsări aflate departe'], ['Fileul entomologic', 'prinderea insectelor'], ['Termometrul', 'temperatura'], ['Busola', 'orientarea']], hint: 'Recitește lista: ce face fiecare instrument?', ex: 'Fiecare instrument are rolul lui pe teren.' },
        ],
      },
      {
        title: 'Colecții: ierbarul și insectarul',
        img: 'herbarium',
        text: '<p>Materialul adunat se poate păstra în <b>colecții</b>:</p><ul><li><b>Ierbarul</b> – colecție de <b>plante presate și uscate</b>, prinse pe coli de hârtie, fiecare cu o <b>etichetă</b>: numele plantei, locul și data colectării, cine a cules-o.</li><li><b>Insectarul</b> – colecție de <b>insecte</b> fixate în <b>ace entomologice</b>, în cutii, tot cu etichete.</li><li>Colecții de <b>semințe, fructe uscate, conuri, frunze, cochilii de melci, pene</b>.</li></ul><p>Nu culegem plante <b>ocrotite</b> și nu distrugem natura pentru o colecție!</p>',
        check: [
          { t: 'mc', q: 'Ce este ierbarul?', o: ['O colecție de plante presate și uscate', 'O colecție de insecte în ace', 'Un vas pentru culturi de bacterii', 'Un instrument pentru măsurarea temperaturii'], a: 0, hint: 'Prima regulă din listă descrie ierbarul.', ex: 'Ierbar → plante; insectar → insecte.' },
          { t: 'mc', q: 'Ce scriem pe eticheta unei plante din ierbar?', o: ['Numele, locul și data colectării', 'Prețul plantei', 'Doar culoarea ei', 'Nimic, eticheta e decorativă'], a: 0, hint: 'Ce informații sunt enumerate pentru etichetă?', ex: 'Eticheta face colecția utilă pentru știință.' },
        ],
      },
      {
        title: 'Reguli în natură',
        img: 'insectCollection',
        text: '<ul><li>Mergem pe teren doar <b>însoțiți de profesor</b> și cu echipament potrivit.</li><li><b>Nu rupem</b> plante inutil și <b>nu culegem plante ocrotite</b>.</li><li><b>Nu deranjăm</b> animalele și cuiburile; insectele prinse pentru observare le <b>eliberăm</b>.</li><li>Nu lăsăm <b>gunoaie</b>.</li><li>Nu atingem cu mâna goală animale necunoscute, ciuperci sau plante otrăvitoare.</li><li>După lucru ne <b>spălăm pe mâini</b>.</li></ul>',
        check: [
          { t: 'mc', q: 'Ce faci cu o insectă prinsă ca s-o observi cu lupa?', o: ['O eliberezi după observare', 'O iei acasă fără să spui nimic', 'O strivești ca să nu fugă', 'O închizi într-un borcan pentru totdeauna'], a: 0, hint: 'Citește regula despre animale și insecte.', ex: 'Observăm fără să facem rău.' },
        ],
      },
    ],
    levels: [
      {
        title: 'Observator',
        questions: [
          { t: 'mc', q: 'Care dintre acestea este un factor BIOTIC?', o: ['Plantele dintr-o pădure', 'Lumina', 'Temperatura', 'Vântul'], a: 0, ex: 'Factorii biotici sunt viețuitoarele.' },
          { t: 'tf', q: 'Observația înseamnă să urmărim atent o viețuitoare fără să schimbăm nimic.', a: true, ex: 'Adevărat.' },
          { t: 'mc', q: 'Cu ce instrument observăm de aproape detaliile unei frunze?', o: ['Lupa', 'Binoclul', 'Busola', 'Ruleta'], a: 0, img: 'magnifier', ex: 'Lupa mărește detaliile.' },
          { t: 'mc', q: 'Cu ce instrument observăm o pasăre aflată în vârful unui copac?', o: ['Binoclul', 'Microscopul', 'Lupa', 'Termometrul'], a: 0, img: 'binoculars', ex: 'Binoclul apropie imaginea obiectelor îndepărtate.' },
          { t: 'mc', q: 'Ce NU scriem neapărat în fișa de observație?', o: ['Numele colegului de bancă', 'Data', 'Locul', 'Ce am observat'], a: 0, ex: 'Fișa: data, locul, observațiile, măsurătorile, desenul.' },
          { t: 'mc', q: 'Ce măsurăm cu termometrul?', o: ['Temperatura', 'Lungimea', 'Direcția nordului', 'Volumul'], a: 0, ex: 'Temperatura aerului, a apei sau a solului.' },
          { t: 'tf', q: 'Biotopul este locul cu factorii lui abiotici: lumină, temperatură, apă, sol.', a: true, ex: 'Adevărat; viețuitoarele formează biocenoza.' },
        ],
      },
      {
        title: 'Cercetător de teren',
        questions: [
          { t: 'mc', q: 'Ce este fileul entomologic?', o: ['O plasă pentru prins insecte', 'O lupă mare', 'O cutie pentru plante', 'Un termometru de apă'], a: 0, img: 'sweepNet', ex: '„Entomologie” = știința despre insecte.' },
          { t: 'match', q: 'Potrivește colecția cu ce conține:', pairs: [['Ierbar', 'plante presate și uscate'], ['Insectar', 'insecte fixate în ace'], ['Colecție de semințe', 'semințe și fructe uscate']], ex: 'Fiecare colecție are etichete cu nume, loc și dată.' },
          { t: 'mc', q: 'Ce imagine vezi?', o: ['Un ierbar', 'Un insectar', 'O placă Petri', 'Un preparat microscopic'], a: 0, img: 'herbarium', ex: 'Plante presate pe coli, cu etichete: ierbar.' },
          { t: 'mc', q: 'Ce imagine vezi?', o: ['Un insectar', 'Un ierbar', 'Un acvariu', 'Un fileu'], a: 0, img: 'insectCollection', ex: 'Insecte prinse în ace, în cutii: insectar.' },
          { t: 'tf', q: 'Pe teren putem culege orice plantă, chiar dacă este ocrotită.', a: false, ex: 'Fals: plantele ocrotite nu se culeg.' },
          { t: 'match', q: 'Potrivește instrumentul de teren cu folosirea lui:', pairs: [['Busola', 'orientarea'], ['Ruleta', 'măsurarea distanțelor'], ['Borcanul', 'probe de apă sau sol'], ['Aparatul foto', 'înregistrarea imaginilor']], ex: 'Bravo!' },
          { t: 'mc', q: 'De ce folosim binoclul ca să observăm păsările?', o: ['Ca să le vedem de departe, fără să le speriem', 'Ca să le prindem', 'Ca să le măsurăm temperatura', 'Ca să le auzim mai bine'], a: 0, ex: 'Observăm natura fără s-o deranjăm.' },
        ],
      },
      {
        title: 'Om de știință',
        questions: [
          { t: 'order', q: 'Ordonează etapele unei investigații:', items: ['Întrebarea', 'Ipoteza', 'Planul', 'Observații și măsurători', 'Concluziile'], ex: 'Întrebare → ipoteză → plan → observații → concluzii.' },
          { t: 'mc', q: 'Punem o plantă la lumină și una la întuneric, cu aceeași apă și căldură. Ce metodă folosim?', o: ['Experimentul', 'Observația directă', 'Documentarea', 'Colecționarea'], a: 0, ex: 'Am schimbat noi o condiție: este un experiment.' },
          { t: 'mc', q: 'Ce este o ipoteză?', o: ['O presupunere pe care o verificăm', 'Rezultatul final sigur', 'Un instrument de laborator', 'Un tip de colecție'], a: 0, ex: 'Ipoteza se confirmă sau nu prin experiment.' },
          { t: 'tf', q: 'Într-un experiment bine făcut schimbăm un singur lucru odată.', a: true, ex: 'Adevărat – așa știm ce a produs rezultatul.' },
          { t: 'mc', q: 'În experimentul cu plantele, planta lăsată în condiții obișnuite este…', o: ['martorul', 'ipoteza', 'concluzia', 'biotopul'], a: 0, ex: 'Martorul este proba de control.' },
          { t: 'mc', q: 'Când cauți informații într-un atlas sau o carte, folosești metoda…', o: ['documentării', 'experimentului', 'măsurării', 'observației la microscop'], a: 0, ex: 'Documentarea completează observațiile.' },
          { t: 'match', q: 'Potrivește metoda cu exemplul:', pairs: [['Observația', 'privești o furnică cu lupa'], ['Experimentul', 'ții o plantă la întuneric'], ['Măsurarea', 'afli temperatura apei'], ['Modelarea', 'faci o machetă a unei bălți']], ex: 'Metodele se folosesc împreună în investigație.' },
        ],
      },
    ],
  },
  {
    id: 'monera',
    title: 'Regnul Monera – bacteriile',
    emoji: '🦠',
    color: '#fb923c',
    tagline: 'Cele mai mici și mai simple viețuitoare',
    cover: 'ecoli',
    lessons: [
      {
        title: 'Lumea vie: cele 5 regnuri',
        text: '<p>Oamenii de știință au împărțit viețuitoarele în grupe mari numite <b>regnuri</b>:</p><ol><li><b>Monera</b> – bacteriile (și cianobacteriile)</li><li><b>Protista</b> – protistele (euglena, amiba, parameciul, algele)</li><li><b>Fungi</b> – ciupercile</li><li><b>Plantae</b> – plantele</li><li><b>Animalia</b> – animalele</li></ol><p>Viețuitoarele formate dintr-o singură celulă sunt <b>unicelulare</b>; cele formate din multe celule sunt <b>pluricelulare</b>. Cele foarte mici, care se văd doar la microscop, se numesc <b>microorganisme</b>.</p>',
        check: [
          { t: 'mc', q: 'Din ce regn fac parte bacteriile?', o: ['Monera', 'Protista', 'Fungi', 'Plantae'], a: 0, hint: 'Primul regn din listă.', ex: 'Regnul Monera = bacteriile.' },
          { t: 'mc', q: 'Cum se numesc viețuitoarele formate dintr-o singură celulă?', o: ['Unicelulare', 'Pluricelulare', 'Regnuri', 'Colecții'], a: 0, hint: '„Uni” înseamnă „unu”.', ex: 'Unicelular = o celulă.' },
        ],
      },
      {
        title: 'Ce sunt bacteriile?',
        img: 'ecoli',
        text: '<p><b>Bacteriile</b> sunt cele mai <b>mici</b> și mai <b>simple</b> viețuitoare. Sunt <b>unicelulare</b> și <b>microscopice</b>: o bacterie are cam 1–10 micrometri (un micrometru este a mia parte dintr-un milimetru).</p><p>Bacteriile <b>nu au nucleu adevărat</b>: materialul lor genetic stă liber în citoplasmă, fără membrană în jur. De aceea se numesc <b>procariote</b> („înainte de nucleu”).</p><p>Trăiesc <b>peste tot</b>: în aer, în apă, în sol, pe piele, în intestin, chiar și în izvoare fierbinți sau în gheață.</p>',
        check: [
          { t: 'mc', q: 'De ce spunem că bacteriile sunt procariote?', o: ['Nu au nucleu adevărat', 'Au doi nuclei', 'Sunt pluricelulare', 'Au cloroplaste'], a: 0, hint: 'Recitește al doilea paragraf: ce lipsește bacteriei?', ex: 'Materialul genetic nu e închis într-un nucleu.' },
          { t: 'mc', q: 'Unde trăiesc bacteriile?', o: ['Peste tot: aer, apă, sol, corpul viețuitoarelor', 'Doar în apă', 'Doar în laborator', 'Doar în corpul oamenilor bolnavi'], a: 0, hint: 'Ultimul paragraf începe cu „Trăiesc…”.', ex: 'Bacteriile sunt răspândite peste tot.' },
        ],
      },
      {
        title: 'Structura bacteriei',
        vis: 'bacterium',
        text: '<p>O bacterie este o singură celulă, cu următoarele părți:</p><ul><li><b>Capsula</b> (la unele bacterii) – învelișul de protecție din exterior.</li><li><b>Peretele celular</b> – învelișul rigid care dă <b>forma</b> bacteriei.</li><li><b>Membrana</b> – sub perete; lasă să intre și să iasă substanțele.</li><li><b>Citoplasma</b> – materia din interior.</li><li><b>Materialul genetic</b> (nucleoid) – liber în citoplasmă, <b>fără membrană</b> nucleară.</li><li><b>Ribozomii</b> – granule mici în citoplasmă.</li><li><b>Flagelul</b> (la unele bacterii) – „codița” cu care se <b>deplasează</b>.</li></ul>',
        check: [
          { t: 'mc', q: 'Ce parte dă forma bacteriei?', o: ['Peretele celular', 'Flagelul', 'Citoplasma', 'Ribozomii'], a: 0, hint: 'Care înveliș este „rigid”?', ex: 'Peretele celular e rigid și păstrează forma.' },
          { t: 'mc', q: 'Ce rol are flagelul?', o: ['Deplasarea', 'Hrănirea cu lumină', 'Protecția', 'Păstrarea materialului genetic'], a: 0, hint: 'Citește ultima parte din listă.', ex: 'Flagelul se mișcă precum o elice.' },
        ],
      },
      {
        title: 'Formele bacteriilor',
        vis: 'bacteriaShapes',
        img: 'streptococcus',
        text: '<p>După formă, bacteriile pot fi:</p><ul><li><b>Coci</b> – sferice (rotunde). Se pot grupa: <b>diplococi</b> (câte doi), <b>streptococi</b> (în lanț), <b>stafilococi</b> (în ciorchine).</li><li><b>Bacili</b> – în formă de <b>bastonaș</b>.</li><li><b>Vibrioni</b> – în formă de <b>virgulă</b>.</li><li><b>Spirili</b> – în formă de <b>spirală</b>.</li></ul><p>Truc: „<b>c</b>oc = <b>c</b>erc”, „<b>b</b>acil = <b>b</b>ăț”, „<b>v</b>ibrion = <b>v</b>irgulă”, „<b>s</b>piril = <b>s</b>pirală”.</p>',
        check: [
          { t: 'match', q: 'Potrivește forma bacteriei cu numele ei:', pairs: [['sferă', 'coci'], ['bastonaș', 'bacili'], ['virgulă', 'vibrioni'], ['spirală', 'spirili']], hint: 'Folosește trucul cu primele litere.', ex: 'Coc = cerc, bacil = băț, vibrion = virgulă, spiril = spirală.' },
          { t: 'mc', q: 'Cum se numesc cocii așezați în lanț?', o: ['Streptococi', 'Stafilococi', 'Diplococi', 'Bacili'], a: 0, hint: 'Recitește cele trei moduri de grupare a cocilor.', ex: 'Strepto = lanț, stafilo = ciorchine, diplo = doi.' },
        ],
      },
      {
        title: 'Hrănirea și înmulțirea bacteriilor',
        img: 'petri',
        text: '<p><b>Hrănirea.</b> Cele mai multe bacterii sunt <b>heterotrofe</b> – nu își pot face singure hrana:</p><ul><li><b>Saprofitele</b> se hrănesc cu <b>resturi</b> de plante și animale moarte și le descompun.</li><li><b>Parazitele</b> trăiesc pe seama altor viețuitoare și pot produce <b>boli</b>.</li></ul><p>Unele bacterii (cianobacteriile) sunt <b>autotrofe</b>: își fac hrana singure, cu ajutorul luminii.</p><p><b>Înmulțirea</b> se face prin <b>diviziune directă</b>: o bacterie se împarte în <b>două</b>. În condiții bune (căldură, umezeală, hrană) se divid la fiecare <b>20–30 de minute</b>! Așa apar <b>coloniile</b>, care se văd cu ochiul liber, ca în placa Petri din imagine.</p><p>Când condițiile sunt grele, unele bacterii formează <b>spori</b> – forme de rezistență.</p>',
        check: [
          { t: 'mc', q: 'Cum se înmulțesc bacteriile?', o: ['Prin diviziune directă: una se împarte în două', 'Prin semințe', 'Prin ouă', 'Prin conjugare cu flagelii'], a: 0, hint: 'Caută paragraful despre înmulțire.', ex: 'Diviziune directă: 1 → 2 → 4 → 8…' },
          { t: 'mc', q: 'Cum se numesc bacteriile care se hrănesc cu resturi de plante și animale moarte?', o: ['Saprofite', 'Parazite', 'Autotrofe', 'Spori'], a: 0, hint: 'Prima categorie din listă.', ex: 'Saprofitele descompun resturile și curăță natura.' },
        ],
      },
      {
        title: 'Cianobacteriile – „algele albastre-verzi”',
        img: 'nostoc',
        text: '<p><b>Cianobacteriile</b> (numite și <b>alge albastre-verzi</b>) fac parte tot din regnul <b>Monera</b>: nu au nucleu adevărat.</p><p>Au <b>clorofilă</b> (verde) și un pigment <b>albastru</b>, de aceea sunt <b>albastre-verzui</b>. Sunt <b>autotrofe</b>: își fac singure hrana prin <b>fotosinteză</b>, folosind lumina, și eliberează oxigen.</p><p>Trăiesc în ape dulci și sărate și pe soluri umede, singure, în colonii sau în filamente. Exemple: <b>Nostoc</b> (colonii gelatinoase, ca în imagine), <b>Anabaena</b>, <b>Spirulina</b>. Când se înmulțesc foarte mult, apa devine verde – „<b>înflorirea apei</b>”.</p>',
        check: [
          { t: 'mc', q: 'Cum se hrănesc cianobacteriile?', o: ['Autotrof, prin fotosinteză', 'Doar cu resturi moarte', 'Doar ca parazite', 'Nu se hrănesc deloc'], a: 0, hint: 'Ce pigment verde au și ce fac cu lumina?', ex: 'Cu clorofilă și lumină își fac singure hrana.' },
        ],
      },
      {
        title: 'Bacterii folositoare',
        img: 'lactobacillus',
        text: '<p>Multe bacterii ne sunt <b>prietene</b>:</p><ul><li><b>Bacteriile lactice</b> (de exemplu <i>Lactobacillus</i>) transformă laptele în <b>iaurt</b>, <b>lapte bătut</b>, <b>chefir</b>, <b>brânză</b>. Tot ele fac <b>murăturile</b> și varza murată.</li><li>Alte bacterii transformă vinul în <b>oțet</b>.</li><li><b>Bacteriile fixatoare de azot</b> trăiesc în umflăturile (nodozitățile) de pe rădăcinile <b>leguminoaselor</b> (fasole, mazăre, trifoi) și îngrașă natural solul.</li><li>Bacteriile <b>descompunătoare</b> transformă resturile moarte în substanțe din sol – „curăță” natura.</li><li><b>Bacteriile din intestin</b> ne ajută la digestie și produc unele <b>vitamine</b>.</li><li>Unele bacterii se folosesc pentru <b>medicamente</b> și pentru <b>curățarea apelor</b> uzate.</li></ul>',
        check: [
          { t: 'mc', q: 'Ce bacterii fac iaurtul?', o: ['Bacteriile lactice', 'Bacilul tetanic', 'Vibrionul holerei', 'Bacilul Koch'], a: 0, hint: '„Lactic” vine de la lapte.', ex: 'Lactobacillus transformă laptele în iaurt.' },
          { t: 'mc', q: 'Unde trăiesc bacteriile fixatoare de azot?', o: ['În nodozitățile rădăcinilor de fasole, mazăre, trifoi', 'În frunzele de stejar', 'În aripile păsărilor', 'Doar în iaurt'], a: 0, hint: 'Recitește punctul despre azot.', ex: 'Ele îngrașă natural solul.' },
        ],
      },
      {
        title: 'Bacterii dăunătoare și cum ne ferim',
        text: '<p>Unele bacterii sunt <b>parazite</b> și produc <b>boli</b> (bacterioze):</p><ul><li><b>Tuberculoza</b> – produsă de <b>bacilul Koch</b>.</li><li><b>Holera</b> – produsă de <b>vibrionul holeric</b>.</li><li><b>Tetanosul</b> – produs de bacilul tetanic, care intră prin răni murdare.</li><li><b>Angina</b> și <b>scarlatina</b> – produse de <b>streptococi</b>.</li><li><b>Toxiinfecțiile alimentare</b> – de exemplu, cu <i>Salmonella</i>.</li></ul><p>Alte bacterii <b>strică alimentele</b> (le alterează).</p><p><b>Cum ne ferim:</b> ne <b>spălăm pe mâini</b>, bem apă curată sau fiartă, păstrăm alimentele <b>la rece</b>, spălăm fructele, curățăm rănile, ne facem <b>vaccinurile</b>. <b>Antibioticele</b> se iau <b>doar</b> la recomandarea medicului.</p>',
        check: [
          { t: 'match', q: 'Potrivește boala cu bacteria care o produce:', pairs: [['Tuberculoza', 'bacilul Koch'], ['Holera', 'vibrionul holeric'], ['Angina', 'streptococii']], hint: 'Recitește lista de boli: fiecare are bacteria scrisă îngroșat.', ex: 'Ține minte: Koch → tuberculoză, vibrion → holeră.' },
          { t: 'mc', q: 'Care este cea mai simplă metodă de a ne feri de bacteriile dăunătoare?', o: ['Spălatul pe mâini', 'Să luăm antibiotice în fiecare zi', 'Să nu mai mâncăm iaurt', 'Să stăm doar în casă'], a: 0, hint: 'Primul obicei din „Cum ne ferim”.', ex: 'Igiena este prima apărare; antibioticele doar cu rețetă.' },
        ],
      },
    ],
    levels: [
      {
        title: 'Vânător de microbi',
        questions: [
          { t: 'mc', q: 'Bacteriile sunt organisme…', o: ['unicelulare, fără nucleu adevărat', 'pluricelulare, cu flori', 'unicelulare, cu doi nuclei', 'mari, vizibile cu ochiul liber'], a: 0, ex: 'O singură celulă, procariotă.' },
          { t: 'tf', q: 'Bacteriile au un nucleu adevărat, înconjurat de membrană.', a: false, ex: 'Fals: materialul lor genetic e liber în citoplasmă.' },
          { t: 'mc', q: 'Câte regnuri are lumea vie (în clasificarea învățată)?', o: ['5', '2', '3', '10'], a: 0, ex: 'Monera, Protista, Fungi, Plantae, Animalia.' },
          { t: 'mc', q: 'Ce formă au bacilii?', o: ['De bastonaș', 'De sferă', 'De spirală', 'De virgulă'], a: 0, img: 'ecoli', ex: 'Bacil = bastonaș (ca E. coli din imagine).' },
          { t: 'mc', q: 'Ce vezi în imagine: coci așezați…', o: ['în lanț (streptococi)', 'în ciorchine (stafilococi)', 'câte doi (diplococi)', 'singuri, ca spirală'], a: 0, img: 'streptococcus', ex: 'Lanțurile de coci sunt streptococi.' },
          { t: 'tf', q: 'Bacteriile trăiesc doar în locuri murdare.', a: false, ex: 'Fals: bacteriile trăiesc peste tot – în aer, apă, sol, pe piele și în intestin.' },
          { t: 'tf', q: 'O singură bacterie se poate vedea doar la microscop.', a: true, ex: 'Adevărat – o bacterie are doar câțiva micrometri. Coloniile, formate din milioane de bacterii, se văd însă cu ochiul liber.' },
        ],
      },
      {
        title: 'Detectiv bacterian',
        questions: [
          { t: 'match', q: 'Ce părți ale bacteriei sunt numerotate?', vis: 'bacteriumQuiz', pairs: [['1', 'capsulă'], ['2', 'perete celular'], ['5', 'material genetic'], ['7', 'flagel']], ex: 'Capsula e în exterior, flagelul e „codița”.' },
          { t: 'match', q: 'Potrivește gruparea cocilor sau forma cu numele bacteriei:', pairs: [['câte doi', 'diplococi'], ['în ciorchine', 'stafilococi'], ['în lanț', 'streptococi'], ['virgulă', 'vibrioni']], ex: 'Diplo = doi, stafilo = ciorchine, strepto = lanț.' },
          { t: 'mc', q: 'Cum se înmulțesc bacteriile?', o: ['Prin diviziune directă', 'Prin semințe', 'Prin muguri', 'Prin ouă'], a: 0, ex: 'O bacterie se împarte în două.' },
          { t: 'mc', q: 'Ce sunt sporii bacteriilor?', o: ['Forme de rezistență în condiții grele', 'Bacterii foarte mari', 'Hrana bacteriilor', 'Flagelii bacteriilor'], a: 0, ex: 'Sporii supraviețuiesc frigului, căldurii, uscăciunii.' },
          { t: 'mc', q: 'Ce sunt bacteriile saprofite?', o: ['Bacterii care se hrănesc cu resturi moarte', 'Bacterii care produc boli', 'Bacterii care fac fotosinteză', 'Bacterii care trăiesc doar în aer'], a: 0, ex: 'Saprofitele descompun resturile.' },
          { t: 'mc', q: 'Ce imagine vezi?', o: ['Cianobacterii (Nostoc)', 'O ciupercă de pădure', 'Un mușchi de piatră', 'O colonie de parameci'], a: 0, img: 'nostoc', ex: 'Nostoc formează colonii gelatinoase verzi-albăstrui.' },
          { t: 'tf', q: 'Cianobacteriile sunt autotrofe: își fac hrana prin fotosinteză.', a: true, ex: 'Adevărat – au clorofilă.' },
        ],
      },
      {
        title: 'Microbiolog',
        questions: [
          { t: 'match', q: 'Potrivește boala cu bacteria:', pairs: [['Tuberculoza', 'bacilul Koch'], ['Holera', 'vibrionul holeric'], ['Tetanosul', 'bacilul tetanic'], ['Scarlatina', 'streptococul']], ex: 'Acestea sunt bacteriozele cerute la test.' },
          { t: 'mc', q: 'Care dintre acestea este un rol FOLOSITOR al bacteriilor?', o: ['Fac iaurtul și brânza', 'Produc tuberculoza', 'Strică alimentele', 'Produc tetanosul'], a: 0, img: 'lactobacillus', ex: 'Bacteriile lactice fac iaurtul.' },
          { t: 'mc', q: 'Ce rol au bacteriile fixatoare de azot?', o: ['Îngrașă natural solul', 'Produc holera', 'Fac oțetul', 'Strică fructele'], a: 0, ex: 'Trăiesc pe rădăcinile leguminoaselor.' },
          { t: 'mc', q: 'Care este un obicei GREȘIT?', o: ['Iau antibiotice fără rețetă când mă doare capul', 'Mă spăl pe mâini înainte de masă', 'Păstrez laptele în frigider', 'Spăl fructele înainte să le mănânc'], a: 0, ex: 'Antibioticele se iau doar la recomandarea medicului.' },
          { t: 'tf', q: 'Bacteriile descompunătoare „curăță” natura transformând resturile moarte în substanțe din sol.', a: true, ex: 'Adevărat – fără ele, resturile s-ar aduna peste tot.' },
          { t: 'mc', q: 'În condiții bune, o bacterie se divide la aproximativ…', o: ['20–30 de minute', '20–30 de zile', '20–30 de ani', '20–30 de secunde'], a: 0, ex: 'De aceea bacteriile se înmulțesc atât de repede.' },
          { t: 'mc', q: 'Cianobacteriile fac parte din regnul…', o: ['Monera', 'Protista', 'Plantae', 'Fungi'], a: 0, ex: 'Nu au nucleu adevărat – sunt Monera.' },
        ],
      },
    ],
  },
  {
    id: 'protista',
    title: 'Regnul Protista',
    emoji: '🟢',
    color: '#c084fc',
    tagline: 'Euglena verde, amiba și parameciul',
    cover: 'parameciumPhoto',
    lessons: [
      {
        title: 'Ce sunt protistele?',
        text: '<p><b>Protistele</b> sunt viețuitoare, cele mai multe <b>unicelulare</b>, care au <b>nucleu adevărat</b> (sunt <b>eucariote</b>). Prin aceasta se deosebesc de bacterii!</p><ul><li><b>Unde trăiesc:</b> mai ales în <b>ape dulci stătătoare</b> (bălți, lacuri, iazuri), în mări și în sol umed; unele sunt parazite.</li><li><b>Cum se deplasează:</b> cu <b>flagel</b>, cu <b>cili</b> sau cu <b>pseudopode</b>.</li><li><b>Cum se hrănesc:</b> <b>autotrof</b> (își fac singure hrana), <b>heterotrof</b> (iau hrana gata făcută) sau <b>mixotrof</b> (în ambele feluri).</li><li><b>Cum se înmulțesc:</b> prin <b>diviziune directă</b> (o celulă se împarte în două).</li></ul><p>Le studiem pe trei: <b>euglena verde</b>, <b>amiba</b> și <b>parameciul</b>.</p>',
        check: [
          { t: 'mc', q: 'Prin ce se deosebesc protistele de bacterii?', o: ['Protistele au nucleu adevărat', 'Protistele nu au citoplasmă', 'Protistele sunt toate pluricelulare', 'Protistele trăiesc doar în aer'], a: 0, hint: 'Prima propoziție arată ce au protistele și le lipsește bacteriilor.', ex: 'Protistele sunt eucariote; bacteriile sunt procariote.' },
          { t: 'mc', q: 'Unde trăiesc cel mai des euglena, amiba și parameciul?', o: ['În ape dulci stătătoare', 'În deșert', 'În aer', 'În gheața polară'], a: 0, hint: 'Citește punctul „Unde trăiesc”.', ex: 'Bălți, lacuri, iazuri.' },
        ],
      },
      {
        title: 'Cum găsim protiste: infuzia de fân',
        text: '<p>Protistele se pot obține printr-o <b>infuzie (cultură) de fân</b>:</p><ol><li>Punem puțin <b>fân</b> într-un borcan cu <b>apă de baltă</b> sau apă de ploaie.</li><li>Lăsăm borcanul <b>neacoperit</b>, la <b>căldură</b> și <b>lumină</b> (dar nu în soare puternic), <b>5–7 zile</b>.</li><li>Mai întâi se înmulțesc <b>bacteriile</b>, apoi apar protistele care se hrănesc cu ele.</li><li>Cu <b>pipeta</b> luăm o picătură (de la suprafață pentru parameci, de la fund pentru amibe) și facem un <b>preparat proaspăt</b>.</li></ol><p>Un fir de vată pus în picătură le <b>încetinește</b>, ca să le putem observa.</p><p>Euglenele le găsim ușor în apa <b>verde</b> a bălților, la lumină.</p>',
        check: [
          { t: 'mc', q: 'Cât timp lăsăm infuzia de fân până apar protistele?', o: ['5–7 zile', '5 minute', 'O oră', 'Un an'], a: 0, hint: 'Pasul 2 spune cât așteptăm.', ex: 'Câteva zile, ca să se înmulțească bacteriile și apoi protistele.' },
          { t: 'mc', q: 'De ce apar protistele în infuzie după bacterii?', o: ['Pentru că se hrănesc cu bacteriile', 'Pentru că sunt făcute din fân', 'Pentru că bacteriile se transformă în protiste', 'Pentru că le aduce vântul doar după o săptămână'], a: 0, hint: 'Citește pasul 3.', ex: 'Bacteriile sunt hrana multor protiste.' },
        ],
      },
      {
        title: 'Euglena verde – structura',
        vis: 'euglena',
        img: 'euglenaPhoto',
        text: '<p><b>Euglena verde</b> trăiește în <b>ape dulci stătătoare</b>, pe care le colorează în verde. Are corpul <b>alungit</b>, în formă de <b>fus</b>, și se vede doar la microscop.</p><ul><li><b>Flagelul</b> – un singur „bici” lung, în partea din față, cu care <b>înoată</b>.</li><li><b>Stigma</b> – <b>pata roșie</b> de lângă flagel; este <b>sensibilă la lumină</b> și o ajută să se îndrepte spre lumină.</li><li><b>Cloroplastele</b> – conțin <b>clorofilă</b>; cu ele face fotosinteză.</li><li><b>Nucleul</b> – conduce viața celulei.</li><li><b>Vacuola contractilă</b> – elimină <b>apa în plus</b>.</li><li><b>Citoplasma</b> și <b>membrana</b> (o peliculă elastică ce îi permite să-și schimbe puțin forma).</li></ul><p>👉 Ascunde denumirile din desen și verifică dacă le știi pe toate!</p>',
        check: [
          { t: 'mc', q: 'Cu ce se deplasează euglena?', o: ['Cu un flagel', 'Cu cili', 'Cu pseudopode', 'Cu picioare'], a: 0, hint: 'Primul element din listă.', ex: 'Un singur flagel lung.' },
          { t: 'mc', q: 'Ce rol are stigma (pata roșie)?', o: ['Simte lumina', 'Digeră hrana', 'Elimină apa în plus', 'Face fotosinteză'], a: 0, hint: 'Citește descrierea stigmei.', ex: 'Stigma o ajută să găsească lumina.' },
        ],
      },
      {
        title: 'Euglena – hrănire mixotrofă',
        vis: 'euglena',
        text: '<p>Euglena are un fel special de hrănire, <b>mixtă</b> (<b>mixotrofă</b>):</p><ul><li><b>La lumină</b> se hrănește <b>autotrof</b>, ca plantele: își face singură hrana prin <b>fotosinteză</b>, cu ajutorul <b>cloroplastelor</b>.</li><li><b>La întuneric</b> se hrănește <b>heterotrof</b>, ca animalele: <b>absoarbe</b> substanțe hrănitoare gata făcute din apă, prin toată suprafața corpului.</li></ul><p>De aceea se spune că euglena face <b>legătura dintre plante și animale</b>.</p><p><b>Respiră</b> prin toată suprafața corpului și se <b>înmulțește</b> prin <b>diviziune directă longitudinală</b> (se împarte pe lungime, în două).</p>',
        check: [
          { t: 'mc', q: 'Ce înseamnă că euglena este mixotrofă?', o: ['La lumină își face hrana, la întuneric o absoarbe gata făcută', 'Mănâncă doar alte euglene', 'Nu se hrănește deloc', 'Se hrănește doar noaptea'], a: 0, hint: 'Compară ce face euglena la lumină și ce face la întuneric.', ex: 'Mixotrof = autotrof + heterotrof.' },
          { t: 'mc', q: 'Cum se înmulțește euglena?', o: ['Prin diviziune directă longitudinală', 'Prin semințe', 'Prin conjugare cu amiba', 'Prin spori zburători'], a: 0, hint: 'Ultimul paragraf.', ex: 'Se împarte pe lungime, în două.' },
        ],
      },
      {
        title: 'Amiba – structura',
        vis: 'amoeba',
        img: 'amoebaPhoto',
        text: '<p><b>Amiba</b> trăiește pe <b>fundul bălților</b>, în mâl și în sol umed. Este o masă gelatinoasă, incoloră, <b>fără formă fixă</b> – își <b>schimbă mereu forma</b>.</p><ul><li><b>Pseudopodele</b> („picioare false”) – prelungiri ale citoplasmei cu care se <b>deplasează</b> și <b>prinde hrana</b>.</li><li><b>Membrana</b> – foarte subțire.</li><li><b>Citoplasma</b> – în exterior mai clară (<b>ectoplasmă</b>), în interior cu granule (<b>endoplasmă</b>).</li><li><b>Nucleul</b> – unul singur.</li><li><b>Vacuolele digestive</b> – „bule” în care se digeră hrana.</li><li><b>Vacuola contractilă</b> – elimină apa în plus.</li></ul><p>În fotografie se văd pseudopodele, nucleul (discul cenușiu din mijloc) și vacuola contractilă (bula de jos).</p>',
        check: [
          { t: 'mc', q: 'Cu ce se deplasează amiba?', o: ['Cu pseudopode', 'Cu flagel', 'Cu cili', 'Nu se deplasează'], a: 0, hint: 'Primul element din listă.', ex: 'Pseudopode = „picioare false”.' },
          { t: 'mc', q: 'Ce formă are amiba?', o: ['Nu are formă fixă, și-o schimbă mereu', 'De fus', 'De talpă de pantof', 'De spirală'], a: 0, hint: 'Prima parte a textului descrie forma.', ex: 'Forma ei se schimbă când întinde pseudopodele.' },
        ],
      },
      {
        title: 'Amiba – hrănire și înmulțire',
        vis: 'amoeba',
        text: '<p>Amiba este <b>heterotrofă</b>: nu are clorofilă, deci ia hrana gata făcută – bacterii, alge unicelulare, alte protiste.</p><p>Amiba <b>nu are gură</b>. Când întâlnește hrana, o <b>înconjoară cu pseudopodele</b> și o închide într-o <b>vacuolă digestivă</b>, unde hrana se digeră. Resturile sunt eliminate prin <b>orice loc</b> de pe suprafața corpului. Acest fel de „a înghiți” se numește <b>fagocitoză</b>.</p><p>Amiba respiră prin toată suprafața corpului și se înmulțește prin <b>diviziune directă</b>: mai întâi se împarte nucleul, apoi citoplasma. Când condițiile sunt grele, se închide într-un înveliș protector (<b>chist</b>).</p><p>Unele amibe sunt <b>parazite</b> și produc boli – de exemplu, <b>dizenteria amibiană</b>.</p>',
        check: [
          { t: 'order', q: 'Ordonează cum se hrănește amiba:', items: ['Întâlnește hrana', 'O înconjoară cu pseudopodele', 'Se formează vacuola digestivă', 'Hrana este digerată'], hint: 'Urmează al doilea paragraf, pas cu pas.', ex: 'Aceasta este fagocitoza.' },
          { t: 'mc', q: 'Amiba se hrănește…', o: ['heterotrof', 'autotrof', 'mixotrof', 'prin fotosinteză'], a: 0, hint: 'Are amiba clorofilă? Citește prima propoziție.', ex: 'Fără clorofilă → ia hrana gata făcută.' },
        ],
      },
      {
        title: 'Parameciul – structura',
        vis: 'paramecium',
        img: 'parameciumPhoto',
        text: '<p><b>Parameciul</b> trăiește în <b>ape dulci stătătoare</b> bogate în resturi care putrezesc. Are formă de <b>talpă de pantof</b> (papuc).</p><ul><li><b>Cilii</b> – firișoare scurte și multe, care acoperă tot corpul; prin mișcarea lor parameciul <b>înoată</b>.</li><li><b>Cavitatea bucală</b> (<b>peristomul</b>) – o adâncitură prin care intră hrana, până la <b>gura celulară</b> (citostom).</li><li><b>Doi nuclei</b>: <b>macronucleul</b> (mare – conduce viața celulei) și <b>micronucleul</b> (mic – are rol la înmulțire).</li><li><b>Două vacuole contractile</b>, în formă de <b>stea</b> – elimină apa în plus.</li><li><b>Vacuolele digestive</b> – în ele se digeră hrana.</li><li><b>Porul anal</b> – pe aici se elimină resturile.</li><li><b>Citoplasma</b> și <b>membrana</b>.</li></ul>',
        check: [
          { t: 'mc', q: 'Cu ce se deplasează parameciul?', o: ['Cu cili', 'Cu un flagel', 'Cu pseudopode', 'Cu aripioare'], a: 0, hint: 'Primul element din listă.', ex: 'Mii de cili se mișcă precum vâslele.' },
          { t: 'mc', q: 'Câți nuclei are parameciul?', o: ['Doi: macronucleu și micronucleu', 'Unul', 'Niciunul', 'Patru'], a: 0, hint: 'Caută în listă punctul despre nuclei.', ex: 'Macronucleu (mare) + micronucleu (mic).' },
        ],
      },
      {
        title: 'Parameciul – hrănire și înmulțire',
        vis: 'paramecium',
        text: '<p>Parameciul este <b>heterotrof</b>. Se hrănește mai ales cu <b>bacterii</b>: cilii din jurul cavității bucale <b>mătură</b> hrana spre gura celulară. Hrana ajunge în <b>vacuole digestive</b>, care circulă prin citoplasmă; resturile ies prin <b>porul anal</b>.</p><p>Pentru că mănâncă bacterii, parameciul ajută la <b>curățarea apelor</b>.</p><p><b>Înmulțirea</b>:</p><ul><li>Prin <b>diviziune directă transversală</b> – se împarte de-a curmezișul, în două.</li><li>Din când în când, prin <b>conjugare</b> – doi parameci se alipesc prin cavitatea bucală și fac schimb de material din nuclei, apoi se despart.</li></ul>',
        check: [
          { t: 'mc', q: 'Cu ce se hrănește mai ales parameciul?', o: ['Cu bacterii', 'Cu lumină', 'Cu nisip', 'Cu frunze întregi'], a: 0, hint: 'A doua propoziție spune ce mănâncă.', ex: 'Așa ajută la curățarea apei.' },
          { t: 'mc', q: 'Cum se numește alipirea a doi parameci care fac schimb de material din nuclei?', o: ['Conjugare', 'Fagocitoză', 'Fotosinteză', 'Fermentație'], a: 0, hint: 'Citește al doilea mod de înmulțire.', ex: 'Conjugarea – specifică parameciului.' },
        ],
      },
      {
        title: 'Comparăm cele trei protiste',
        vis: 'protistCompare',
        text: '<p>Tabelul de mai jos adună ce trebuie să știi. Atenție mai ales la <b>organul de deplasare</b> și la <b>felul hrănirii</b> – sunt cele mai cerute la test!</p>',
        check: [
          { t: 'match', q: 'Potrivește protistul cu organul de deplasare:', pairs: [['Euglena verde', 'flagel'], ['Amiba', 'pseudopode'], ['Parameciul', 'cili']], hint: 'Uită-te pe rândul „Deplasare” din tabel.', ex: 'Euglena – flagel, amiba – pseudopode, parameciul – cili.' },
          { t: 'match', q: 'Potrivește protistul cu felul hrănirii:', pairs: [['Euglena verde', 'mixotrofă'], ['Amiba', 'heterotrofă, prin pseudopode'], ['Parameciul', 'heterotrof, prin cavitatea bucală']], hint: 'Uită-te pe rândul „Hrănire” din tabel.', ex: 'Doar euglena are cloroplaste.' },
        ],
      },
      {
        title: 'Cum desenăm la biologie',
        text: '<p>La test vei desena euglena, amiba și parameciul. Reguli pentru un <b>desen biologic</b> corect:</p><ol><li>Desenezi cu <b>creionul</b>, nu cu pixul.</li><li>Faci desenul <b>mare</b>, în mijlocul paginii, cu <b>contur clar</b>, fără mâzgăleli și umbre.</li><li>Desenezi doar ce există cu adevărat (de exemplu: parameciul are <b>2 nuclei</b> și <b>2 vacuole contractile</b> stelate; euglena are <b>un singur flagel</b> și <b>stigma</b> lângă el).</li><li>Tragi <b>linii de indicație</b> cu <b>rigla</b>, drepte, care <b>nu se încrucișează</b>.</li><li>Scrii denumirile <b>orizontal</b>, la capătul liniilor, aliniate frumos.</li><li>Sub desen scrii <b>titlul</b> (de exemplu „Parameciul”) și, dacă știi, mărirea (ex.: 400×).</li></ol><p>Exersează: desenează pe o foaie parameciul din întrebarea de mai jos și scrie lângă fiecare număr denumirea!</p>',
        check: [
          { t: 'match', q: 'Ce părți sunt numerotate pe desenul parameciului?', vis: 'parameciumQuiz', pairs: [['1', 'cili'], ['3', 'cavitate bucală (peristom)'], ['5', 'macronucleu'], ['6', 'micronucleu']], hint: 'Întoarce-te la pagina „Parameciul – structura” și uită-te la desen.', ex: 'Exact așa vei completa legenda la test.' },
          { t: 'mc', q: 'Cum trebuie să fie liniile de indicație dintr-un desen biologic?', o: ['Drepte, trase cu rigla, fără să se încrucișeze', 'Ondulate și colorate', 'Încrucișate, ca să fie mai multe', 'Nu se folosesc linii'], a: 0, hint: 'Recitește regula 4.', ex: 'Liniile drepte fac desenul ușor de citit.' },
        ],
      },
    ],
    levels: [
      {
        title: 'Explorator de bălți',
        questions: [
          { t: 'mc', q: 'Protistele sunt organisme…', o: ['cu nucleu adevărat, mai ales unicelulare', 'fără nucleu, ca bacteriile', 'pluricelulare, cu flori', 'fără citoplasmă'], a: 0, ex: 'Sunt eucariote.' },
          { t: 'match', q: 'Potrivește protistul cu organul de deplasare:', pairs: [['Euglena verde', 'flagel'], ['Amiba', 'pseudopode'], ['Parameciul', 'cili']], ex: 'Cea mai importantă asociere de la test!' },
          { t: 'mc', q: 'Ce protist are formă de talpă de pantof?', o: ['Parameciul', 'Amiba', 'Euglena verde', 'Bacilul'], a: 0, img: 'parameciumPhoto', ex: 'Parameciul seamănă cu un papuc.' },
          { t: 'mc', q: 'Ce protist își schimbă mereu forma?', o: ['Amiba', 'Parameciul', 'Euglena verde', 'Streptococul'], a: 0, img: 'amoebaPhoto', ex: 'Amiba n-are formă fixă.' },
          { t: 'mc', q: 'Ce protist are pată roșie (stigmă) și cloroplaste?', o: ['Euglena verde', 'Amiba', 'Parameciul', 'Niciunul'], a: 0, ex: 'Euglena e verde datorită cloroplastelor.' },
          { t: 'mc', q: 'Cum obținem ușor protiste pentru observat?', o: ['Dintr-o infuzie de fân lăsată câteva zile', 'Din apă fiartă și răcită', 'Din aer, cu o plasă', 'Din zahăr'], a: 0, ex: 'Infuzia de fân, lăsată 5–7 zile.' },
          { t: 'tf', q: 'Euglena, amiba și parameciul trăiesc mai ales în ape dulci stătătoare.', a: true, ex: 'Adevărat: bălți, lacuri, iazuri.' },
        ],
      },
      {
        title: 'Cunoscător de protiste',
        questions: [
          { t: 'mc', q: 'Ce înseamnă că euglena este mixotrofă?', o: ['La lumină e autotrofă, la întuneric e heterotrofă', 'Mănâncă doar alge', 'Mănâncă doar bacterii', 'Nu se hrănește'], a: 0, ex: 'Face legătura dintre plante și animale.' },
          { t: 'mc', q: 'Cum se hrănește amiba?', o: ['Înconjoară hrana cu pseudopodele (fagocitoză)', 'Prin fotosinteză', 'Prin cavitatea bucală, cu cili', 'Prin flagel'], a: 0, ex: 'Hrana ajunge într-o vacuolă digestivă.' },
          { t: 'mc', q: 'Ce rol are vacuola contractilă?', o: ['Elimină apa în plus', 'Digeră hrana', 'Simte lumina', 'Face fotosinteză'], a: 0, ex: 'O au toate cele trei protiste.' },
          { t: 'mc', q: 'Câte vacuole contractile are parameciul?', o: ['Două, în formă de stea', 'Una', 'Niciuna', 'Zece'], a: 0, ex: 'Câte una la fiecare capăt.' },
          { t: 'tf', q: 'Amiba are gură și anus.', a: false, ex: 'Fals: hrana intră și resturile ies prin orice loc al suprafeței.' },
          { t: 'mc', q: 'Ce este conjugarea?', o: ['Alipirea a doi parameci care fac schimb de material din nuclei', 'Împărțirea euglenei pe lungime', 'Înghițirea hranei de către amibă', 'Fotosinteza euglenei'], a: 0, ex: 'Conjugarea – la parameci.' },
          { t: 'mc', q: 'Cum se înmulțesc euglena, amiba și parameciul?', o: ['Prin diviziune directă', 'Prin semințe', 'Prin ouă', 'Prin muguri și flori'], a: 0, ex: 'O celulă se împarte în două.' },
          { t: 'tf', q: 'Parameciul ajută la curățarea apei, pentru că se hrănește cu bacterii.', a: true, ex: 'Adevărat.' },
        ],
      },
      {
        title: 'Maestrul desenelor',
        questions: [
          { t: 'match', q: 'Ce părți ale euglenei sunt numerotate?', vis: 'euglenaQuiz', pairs: [['1', 'flagel'], ['2', 'stigmă'], ['4', 'cloroplaste'], ['5', 'nucleu']], ex: 'Flagelul în față, stigma lângă el, cloroplastele verzi.' },
          { t: 'match', q: 'Ce părți ale amibei sunt numerotate?', vis: 'amoebaQuiz', pairs: [['1', 'pseudopode'], ['2', 'nucleu'], ['3', 'vacuolă digestivă'], ['4', 'vacuolă contractilă']], ex: 'Vacuola digestivă conține hrană; cea contractilă e limpede.' },
          { t: 'match', q: 'Ce părți ale parameciului sunt numerotate?', vis: 'parameciumQuiz', pairs: [['1', 'cili'], ['3', 'cavitate bucală'], ['4', 'vacuolă contractilă'], ['5', 'macronucleu'], ['6', 'micronucleu']], ex: 'Vacuolele contractile sunt stelate; nucleii sunt doi.' },
          { t: 'mc', q: 'Ce organism este desenat?', o: ['Euglena verde', 'Parameciul', 'Amiba', 'O bacterie'], a: 0, vis: 'euglenaQuiz', ex: 'Corp de fus, flagel și cloroplaste: euglena.' },
          { t: 'mc', q: 'Ce organism este desenat?', o: ['Amiba', 'Euglena verde', 'Parameciul', 'Un bacil'], a: 0, vis: 'amoebaQuiz', ex: 'Fără formă fixă, cu pseudopode: amiba.' },
          { t: 'mc', q: 'Ce greșeală a făcut un elev care a desenat parameciul cu un flagel lung?', o: ['Parameciul are cili, nu flagel', 'Parameciul are pseudopode', 'Nu a greșit nimic', 'Parameciul are două flageluri'], a: 0, ex: 'Flagelul îl desenăm doar la euglenă.' },
          { t: 'mc', q: 'Cum trebuie trase liniile de indicație la un desen biologic?', o: ['Cu rigla, drepte, fără să se încrucișeze', 'Ondulate, cu carioca', 'Încrucișate', 'Nu se trag deloc'], a: 0, ex: 'Și denumirile se scriu orizontal, de aceeași parte.' },
        ],
      },
    ],
  },
];

export const BIOLOGY = {
  domain: 'biologie',
  milestone: '2026-12',
  areas: AREAS,
  final: {
    id: 'biofinal',
    title: 'Marele Test',
    emoji: '🏆',
    color: '#f472b6',
    tagline: 'Întrebări din toate lecțiile de biologie',
    count: 20,
  },
  reader: 'bioreader',
  badges: {
    bioreader: { icon: '📗', name: 'Biolog cititor', desc: 'Ai citit toate lecțiile de biologie' },
    laborator: { icon: '🔬', name: 'Laborantul', desc: 'Ai terminat zona Laboratorul de biologie' },
    investigare: { icon: '🌳', name: 'Cercetătorul naturii', desc: 'Ai terminat zona Investigarea mediului' },
    monera: { icon: '🦠', name: 'Vânătorul de bacterii', desc: 'Ai terminat zona Regnul Monera' },
    protista: { icon: '🟢', name: 'Prietenul protistelor', desc: 'Ai terminat zona Regnul Protista' },
    biofinal: { icon: '🧬', name: 'Campion la biologie', desc: 'Ai trecut Marele Test de biologie' },
  },
  credits: 'Imagini: CDC, USDA și autori de pe Wikimedia Commons (vezi sursa sub fiecare imagine). Desenele sunt realizate pentru acest joc.',
};
