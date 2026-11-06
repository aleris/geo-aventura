// Learning content extracted & expanded from the class materials:
//  1. Universul – aspecte generale   2. Sistemul Solar
//  3. Terra – o planetă a Sistemului Solar   4. Globul geografic și harta. Coordonatele geografice
//
// Question types:
//  mc    { q, o:[...], a:index, img?, vis?, ex }
//  tf    { q, a:true|false, img?, ex }
//  order { q, items:[...in correct order], ex }
//  match { q, pairs:[[left,right],...], ex }
//  point { q, lat, lon, tol?, ex }   – click on the world grid

export const AREAS = [
  {
    id: 'univers',
    title: 'Universul',
    emoji: '🌌',
    color: '#a78bfa',
    tagline: 'Galaxii, stele și Big Bang',
    cover: 'deepField',
    lessons: [
      { title: 'Ce este Universul?', img: 'deepField', text: '<b>Universul</b> este tot ce există: spațiul, timpul, materia și energia – toate galaxiile, stelele, planetele și chiar noi. Fiecare punct din imagine este o <b>galaxie</b> întreagă!' },
      { title: 'Big Bang – începutul', img: 'bigBang', text: 'Astronomii consideră că Universul a apărut acum aproximativ <b>14 miliarde de ani</b>, în urma unei explozii uriașe numite <b>Big Bang</b>. De atunci, Universul se <b>extinde</b> (se mărește) continuu.' },
      { title: 'Galaxiile', img: 'andromeda', vis: 'galaxyShapes', text: '<b>Galaxia</b> este o grupare uriașă de stele, gaz și praf cosmic. După formă, galaxiile pot fi: <b>spirale</b>, <b>eliptice</b> sau <b>neregulate</b>. Cea mai apropiată galaxie mare de noi este <b>Andromeda</b>.' },
      { title: 'Calea Lactee – galaxia noastră', img: 'milkyWay', vis: 'hierarchy', text: 'Galaxia noastră se numește <b>Calea Lactee</b>. Are formă de <b>spirală</b> și conține sute de miliarde de stele (100–400 de miliarde). <b>Sistemul Solar</b> se află la <b>periferia</b> ei, într-unul dintre brațe. Pe cerul nopții, departe de orașe, o vedem ca pe o fâșie albicioasă.' },
      { title: 'Stele și nebuloase', img: 'nebula', text: '<b>Stelele</b> sunt corpuri cerești uriașe și foarte fierbinți care produc <b>lumină și căldură proprie</b>. <b>Soarele</b> este o stea – cea mai apropiată de Pământ. Stelele se nasc în <b>nebuloase</b> – nori uriași de gaz și praf. Grupurile de stele care formează „desene” pe cer se numesc <b>constelații</b> (ex.: Ursa Mare, cu „Carul Mare”).' },
      { title: 'Anul-lumină', vis: 'lightTravel', text: 'Distanțele din Univers sunt atât de mari încât le măsurăm în <b>ani-lumină</b>. Un an-lumină este <b>distanța</b> parcursă de lumină într-un an – aproximativ <b>9 500 de miliarde de km</b>. Lumina Soarelui ajunge la noi în aproximativ <b>8 minute</b>.' },
    ],
    levels: [
      {
        title: 'Cadet cosmic',
        questions: [
          { t: 'mc', q: 'Ce este Universul?', o: ['Tot ce există: spațiu, timp, materie și energie', 'Doar Sistemul Solar', 'Doar Pământul și Luna', 'Doar stelele pe care le vedem noaptea'], a: 0, ex: 'Universul cuprinde absolut tot: galaxii, stele, planete, spațiul dintre ele – și pe noi.' },
          { t: 'mc', q: 'Cum se numește explozia uriașă în urma căreia a apărut Universul?', o: ['Big Bang', 'Supernova Mare', 'Marea Erupție', 'Cutremurul Cosmic'], a: 0, img: 'bigBang', ex: 'Big Bang („Marea Explozie”) – începutul Universului.' },
          { t: 'mc', q: 'Acum aproximativ câți ani a apărut Universul?', o: ['14 miliarde de ani', '14 milioane de ani', '4,5 miliarde de ani', '2 000 de ani'], a: 0, ex: 'Aprox. 14 miliarde de ani (13,8). Atenție: 4,5 miliarde de ani este vârsta Pământului!' },
          { t: 'mc', q: 'Cum se numește galaxia în care ne aflăm?', o: ['Calea Lactee', 'Andromeda', 'Galaxia Solară', 'Steaua Polară'], a: 0, img: 'milkyWay', ex: 'Trăim în Calea Lactee. Andromeda este galaxia mare vecină.' },
          { t: 'tf', q: 'Soarele este o stea.', a: true, img: 'sun', ex: 'Da! Soarele este o stea – cea mai apropiată stea de Pământ.' },
          { t: 'mc', q: 'Ce formă are Calea Lactee?', o: ['De spirală', 'De cub', 'De inel', 'Perfect rotundă, ca o minge'], a: 0, ex: 'Calea Lactee este o galaxie spirală, cu brațe care se rotesc în jurul centrului.' },
        ],
      },
      {
        title: 'Explorator al galaxiilor',
        questions: [
          { t: 'mc', q: 'Ce este o galaxie?', o: ['O grupare uriașă de stele, gaz și praf cosmic', 'O planetă foarte mare', 'Un satelit natural', 'O cometă cu coadă lungă'], a: 0, img: 'andromeda', ex: 'Galaxiile sunt „orașe” de stele – conțin miliarde de stele, gaz și praf.' },
          { t: 'mc', q: 'Unde se află Sistemul Solar în Calea Lactee?', o: ['La periferie, într-un braț al spiralei', 'Chiar în centrul galaxiei', 'În afara oricărei galaxii', 'În galaxia Andromeda'], a: 0, ex: 'Sistemul Solar se află la periferia Căii Lactee, într-unul dintre brațele spiralei.' },
          { t: 'tf', q: 'Universul se extinde (se mărește) și în prezent.', a: true, ex: 'Adevărat. De la Big Bang, Universul continuă să se extindă.' },
          { t: 'mc', q: 'Anul-lumină este o unitate de măsură pentru…', o: ['distanță', 'timp', 'greutate', 'temperatură'], a: 0, ex: 'Capcană! Deși are „an” în nume, anul-lumină măsoară distanța parcursă de lumină într-un an.' },
          { t: 'mc', q: 'În cât timp ajunge lumina Soarelui pe Pământ?', o: ['Aproximativ 8 minute', 'Aproximativ 8 secunde', 'Aproximativ 8 ore', 'Aproximativ 8 zile'], a: 0, ex: 'Lumina parcurge cei aproximativ 150 de milioane de km în circa 8 minute.' },
          { t: 'mc', q: 'Ce este o nebuloasă?', o: ['Un nor uriaș de gaz și praf în care se pot naște stele', 'O planetă acoperită de nori', 'O stea care a căzut pe Pământ', 'Un grup de comete'], a: 0, img: 'nebula', ex: 'Nebuloasele sunt „maternitățile” stelelor.' },
          { t: 'mc', q: 'Cum se numesc grupurile de stele care formează figuri pe cer?', o: ['Constelații', 'Galaxii', 'Planete', 'Meteoriți'], a: 0, ex: 'Constelațiile – de exemplu Ursa Mare, în care se află „Carul Mare”.' },
          { t: 'mc', q: 'Care este cea mai apropiată galaxie mare de Calea Lactee?', o: ['Andromeda', 'Sistemul Solar', 'Luna', 'Big Bang'], a: 0, img: 'andromeda', ex: 'Andromeda se află la aproximativ 2,5 milioane de ani-lumină de noi.' },
        ],
      },
      {
        title: 'Astronom expert',
        questions: [
          { t: 'order', q: 'Ordonează de la cel mai MIC la cel mai MARE:', items: ['Pământul', 'Sistemul Solar', 'Calea Lactee', 'Universul'], ex: 'Pământul face parte din Sistemul Solar, care face parte din Calea Lactee, care e una dintre miliardele de galaxii ale Universului.' },
          { t: 'match', q: 'Potrivește fiecare termen cu explicația lui:', pairs: [['Big Bang', 'începutul Universului'], ['Galaxie', 'grupare uriașă de stele'], ['Stea', 'produce lumină și căldură'], ['Nebuloasă', 'nor de gaz și praf'], ['An-lumină', 'unitate de distanță']], ex: 'Bravo – acestea sunt noțiunile de bază despre Univers!' },
          { t: 'tf', q: 'Stelele nu au lumină proprie, ele doar reflectă lumina Soarelui.', a: false, ex: 'Fals! Stelele produc lumină proprie. Planetele și sateliții sunt cei care doar reflectă lumina.' },
          { t: 'mc', q: 'Aproximativ câte stele are Calea Lactee?', o: ['Între 100 și 400 de miliarde', 'Aproximativ 1 000', 'Exact 8', 'Aproximativ 1 milion'], a: 0, ex: 'Sute de miliarde de stele! Soarele este doar una dintre ele.' },
          { t: 'mc', q: 'Care dintre acestea NU este o formă de galaxie?', o: ['Pătrată', 'Spirală', 'Eliptică', 'Neregulată'], a: 0, ex: 'Galaxiile pot fi spirale, eliptice sau neregulate – nu există galaxii pătrate.' },
          { t: 'mc', q: 'Care este steaua cea mai apropiată de Pământ?', o: ['Soarele', 'Steaua Polară', 'Luna', 'Sirius'], a: 0, ex: 'Soarele! Luna nu este stea – este satelitul natural al Pământului.' },
          { t: 'mc', q: 'Fotografia telescopului Hubble arată mii de puncte luminoase. Ce sunt majoritatea?', o: ['Galaxii', 'Planete', 'Sateliți artificiali', 'Meteoriți'], a: 0, img: 'deepField', ex: 'Aproape fiecare punct din „Hubble Ultra Deep Field” este o galaxie îndepărtată.' },
          { t: 'tf', q: 'Departe de luminile orașului, Calea Lactee se vede pe cer ca o fâșie albicioasă.', a: true, img: 'milkyWay', ex: 'Adevărat – de aici vine și numele ei: „lapte” vărsat pe cer.' },
        ],
      },
    ],
  },
  {
    id: 'solar',
    title: 'Sistemul Solar',
    emoji: '☀️',
    color: '#fbbf24',
    tagline: 'Soarele, planetele și vecinii lor',
    cover: 'sun',
    lessons: [
      { title: 'Ce este Sistemul Solar?', vis: 'solarSystem', text: '<b>Sistemul Solar</b> este format din <b>Soare</b> și toate corpurile cerești care se rotesc în jurul lui: <b>8 planete</b>, sateliții lor, planete pitice, asteroizi, comete și meteoriți. Apasă pe planete ca să le descoperi!' },
      { title: 'Soarele', img: 'sun', text: '<b>Soarele</b> este o <b>stea</b> aflată în centrul Sistemului Solar. Are aproape <b>99,8%</b> din toată masa Sistemului Solar și ne oferă <b>lumină și căldură</b>.' },
      { title: 'Planetele telurice (stâncoase)', img: 'mars', text: 'Cele mai apropiate de Soare sunt <b>Mercur, Venus, Pământ și Marte</b>. Sunt mici și au suprafața solidă, din roci. Ține minte: <b>Mercur</b> este <b>cea mai mică</b> planetă.' },
      { title: 'Planetele gigant', img: 'jupiter', vis: 'planetSizes', text: 'Mai departe se află <b>Jupiter, Saturn, Uranus și Neptun</b> – planete uriașe, formate mai ales din gaze și gheață. <b>Jupiter</b> este <b>cea mai mare</b> planetă. Truc pentru ordinea planetelor: „<b>M</b>ergem <b>V</b>ineri <b>P</b>e <b>M</b>unte, <b>J</b>os <b>S</b>ăpăm <b>U</b>n <b>N</b>ap” = Mercur, Venus, Pământ, Marte, Jupiter, Saturn, Uranus, Neptun.' },
      { title: 'Sateliții naturali', img: 'moon', text: '<b>Satelitul natural</b> este un corp ceresc care se rotește în jurul unei planete. Satelitul Pământului este <b>Luna</b>. Luna nu are lumină proprie – <b>reflectă</b> lumina Soarelui.' },
      { title: 'Cometele', img: 'comet', text: '<b>Cometele</b> sunt corpuri formate din <b>gheață, praf și roci</b>. Când se apropie de Soare, gheața se evaporă și se formează o <b>coadă</b> luminoasă, lungă de milioane de km.' },
      { title: 'Asteroizi, meteoriți și cratere', img: 'crater', text: '<b>Asteroizii</b> sunt corpuri stâncoase; cei mai mulți se află în <b>centura de asteroizi</b>, între Marte și Jupiter. Când o bucată de rocă intră în atmosferă și arde, vedem o „stea căzătoare” (<b>meteor</b>). Dacă ajunge pe sol se numește <b>meteorit</b>, iar groapa formată la impact este un <b>crater</b>.' },
    ],
    levels: [
      {
        title: 'Pilot de rachetă',
        questions: [
          { t: 'mc', q: 'Ce corp ceresc se află în centrul Sistemului Solar?', o: ['Soarele', 'Pământul', 'Luna', 'Jupiter'], a: 0, ex: 'Soarele se află în centru și toate planetele se rotesc în jurul lui.' },
          { t: 'mc', q: 'Câte planete are Sistemul Solar?', o: ['8', '9', '7', '12'], a: 0, ex: '8 planete. Pluto a fost „retrogradat” în 2006 la planetă pitică.' },
          { t: 'mc', q: 'Care este cea mai mare planetă din Sistemul Solar?', o: ['Jupiter', 'Saturn', 'Pământul', 'Neptun'], a: 0, img: 'jupiter', ex: 'Jupiter – în el ar încăpea peste 1 000 de Pământuri!' },
          { t: 'mc', q: 'Care este cea mai mică planetă din Sistemul Solar?', o: ['Mercur', 'Marte', 'Venus', 'Luna'], a: 0, img: 'mercury', ex: 'Mercur. Luna nu este planetă, ci satelit.' },
          { t: 'mc', q: 'Pe ce loc se află Pământul, numărând de la Soare?', o: ['Al treilea', 'Primul', 'Al doilea', 'Al cincilea'], a: 0, ex: 'Mercur, Venus, apoi Pământul – al treilea.' },
          { t: 'mc', q: 'Cum se numește satelitul natural al Pământului?', o: ['Luna', 'Soarele', 'Marte', 'Steaua Polară'], a: 0, img: 'moon', ex: 'Luna se rotește în jurul Pământului.' },
        ],
      },
      {
        title: 'Navigator planetar',
        questions: [
          { t: 'mc', q: 'Care planetă este cea mai apropiată de Soare?', o: ['Mercur', 'Venus', 'Pământul', 'Neptun'], a: 0, ex: 'Mercur este prima planetă de la Soare.' },
          { t: 'mc', q: 'Ce planetă este celebră pentru inelele ei spectaculoase?', o: ['Saturn', 'Marte', 'Mercur', 'Venus'], a: 0, img: 'saturn', ex: 'Saturn – inelele lui sunt făcute din bucăți de gheață și rocă.' },
          { t: 'mc', q: 'Care planetă este numită „Planeta roșie”?', o: ['Marte', 'Jupiter', 'Venus', 'Uranus'], a: 0, img: 'mars', ex: 'Marte – culoarea vine de la rugina (oxidul de fier) din sol.' },
          { t: 'mc', q: 'Care planetă este cea mai îndepărtată de Soare?', o: ['Neptun', 'Uranus', 'Saturn', 'Pluto'], a: 0, img: 'neptune', ex: 'Neptun – a opta planetă. Pluto nu mai este considerat planetă.' },
          { t: 'mc', q: 'Ce este o cometă?', o: ['Un corp din gheață și praf care formează o coadă luminoasă lângă Soare', 'O stea foarte mică', 'Un satelit al lui Jupiter', 'O gaură în atmosferă'], a: 0, img: 'comet', ex: 'Cometele sunt „bulgări de zăpadă murdari” cu coadă strălucitoare.' },
          { t: 'mc', q: 'Ce este un crater?', o: ['O groapă formată prin impactul unui meteorit', 'Un munte foarte înalt', 'Un lac sărat', 'O peșteră'], a: 0, img: 'crater', ex: 'Craterul Meteor din Arizona are aproape 1,2 km în diametru!' },
          { t: 'tf', q: 'Luna are lumină proprie, la fel ca Soarele.', a: false, img: 'moon', ex: 'Fals – Luna reflectă lumina Soarelui.' },
          { t: 'mc', q: 'Unde se află centura de asteroizi?', o: ['Între Marte și Jupiter', 'Între Pământ și Lună', 'Dincolo de Neptun', 'În interiorul Soarelui'], a: 0, img: 'asteroid', ex: 'Între Marte și Jupiter se află milioane de asteroizi.' },
        ],
      },
      {
        title: 'Comandant galactic',
        questions: [
          { t: 'order', q: 'Așază planetele în ordine, începând de la Soare:', items: ['Mercur', 'Venus', 'Pământ', 'Marte', 'Jupiter', 'Saturn', 'Uranus', 'Neptun'], ex: '„Mergem Vineri Pe Munte, Jos Săpăm Un Nap” 🚀' },
          { t: 'match', q: 'Potrivește planeta cu descrierea ei:', pairs: [['Mercur', 'cea mai mică planetă'], ['Jupiter', 'cea mai mare planetă'], ['Saturn', 'inele spectaculoase'], ['Marte', 'planeta roșie'], ['Venus', 'cea mai fierbinte planetă']], ex: 'Super! Le cunoști pe toate.' },
          { t: 'mc', q: 'Care sunt planetele telurice (stâncoase)?', o: ['Mercur, Venus, Pământ, Marte', 'Jupiter, Saturn, Uranus, Neptun', 'Pământ, Lună, Soare, Marte', 'Mercur, Jupiter, Saturn, Neptun'], a: 0, ex: 'Primele patru planete de la Soare sunt telurice – au suprafață solidă.' },
          { t: 'mc', q: 'Cum se numește roca venită din spațiu care AJUNGE pe suprafața Pământului?', o: ['Meteorit', 'Meteor', 'Cometă', 'Satelit'], a: 0, ex: 'Meteorul este dâra de lumină din atmosferă; meteoritul este bucata care ajunge pe sol.' },
          { t: 'tf', q: 'Pluto este considerat astăzi planetă pitică.', a: true, ex: 'Adevărat – din 2006.' },
          { t: 'mc', q: 'Cât din masa întregului Sistem Solar are Soarele?', o: ['Aproape 99,8%', 'Jumătate', 'Aproximativ 10%', 'Aproximativ 1%'], a: 0, img: 'sun', ex: 'Soarele are aproape toată masa – planetele sunt „firimituri”.' },
          { t: 'mc', q: 'Această planetă albastră este a opta de la Soare. Cum se numește?', o: ['Neptun', 'Pământul', 'Uranus', 'Venus'], a: 0, img: 'neptune', ex: 'Neptun – fotografiat de sonda Voyager 2.' },
          { t: 'mc', q: 'Cum se numesc corpurile cerești care se rotesc în jurul unei planete?', o: ['Sateliți naturali', 'Stele', 'Galaxii', 'Comete'], a: 0, ex: 'Sateliții naturali – ca Luna pentru Pământ.' },
        ],
      },
    ],
  },
  {
    id: 'terra',
    title: 'Terra',
    emoji: '🌍',
    color: '#34d399',
    tagline: 'Forma, mărimea și mișcările Pământului',
    cover: 'earth',
    lessons: [
      { title: 'Terra – planeta noastră', img: 'earth', text: 'Pământul (<b>Terra</b>) este <b>a treia planetă</b> de la Soare, aflată la aproximativ <b>150 de milioane de km</b> de el. Este singura planetă cunoscută pe care există <b>viață</b>, datorită apei lichide și atmosferei. Apa acoperă aproximativ <b>71%</b> din suprafață – de aceea arată albastră din spațiu.' },
      { title: 'Forma Pământului', vis: 'earthShape', text: 'Pământul are forma unei <b>sfere ușor turtite la poli și bombate la Ecuator</b>. Cauza care determină turtirea este <b>mișcarea de rotație</b>.' },
      { title: 'Denumirile formei Pământului', img: 'geoid', text: 'Forma reală a Pământului este unică, de aceea are nume speciale: <b>geoid</b> (forma proprie a Pământului), <b>elipsoid</b> (forma geometrică cea mai apropiată) și <b>terroid / teluroid</b>. În imagine, denivelările geoidului sunt mult exagerate.' },
      { title: 'Dimensiunile Pământului', vis: 'earthShape', text: '<b>Raza ecuatorială</b> ≈ <b>6 378 km</b>, iar <b>raza polară</b> ≈ <b>6 357 km</b> – raza ecuatorială este mai mare cu aproximativ 21 km. Lungimea <b>Ecuatorului</b> este de aproximativ <b>40 000 km</b>.' },
      { title: 'Axa Pământului', vis: 'axisTilt', text: '<b>Axa Pământului</b> este o linie imaginară care trece prin centrul Pământului și unește <b>Polul Nord</b> cu <b>Polul Sud</b>. Axa este <b>înclinată</b> cu aproximativ <b>23,5°</b> (23°27′).' },
      { title: 'Mișcările Pământului', vis: 'motions', img: 'earthrise', text: '<b>Rotația</b> – în jurul axei, de la <b>vest la est</b>, în aproximativ <b>24 de ore</b> → <b>ziua și noaptea</b>. <b>Revoluția</b> – în jurul Soarelui, în <b>365 de zile și 6 ore</b> → împreună cu înclinarea axei produce <b>anotimpurile</b>. Cele 6 ore se adună: la fiecare 4 ani avem un <b>an bisect</b> de 366 de zile.' },
    ],
    levels: [
      {
        title: 'Ucenic terestru',
        questions: [
          { t: 'mc', q: 'Al câtelea este Pământul, numărând de la Soare?', o: ['Al treilea', 'Al doilea', 'Al patrulea', 'Primul'], a: 0, ex: 'Mercur, Venus, Pământ.' },
          { t: 'mc', q: 'Ce formă are Pământul?', o: ['Sferă ușor turtită la poli și bombată la Ecuator', 'Disc plat', 'Sferă perfectă', 'Cub cu colțuri rotunjite'], a: 0, ex: 'Sferă ușor turtită la poli și bombată la Ecuator.' },
          { t: 'mc', q: 'Care este cauza turtirii Pământului la poli?', o: ['Mișcarea de rotație', 'Atracția Lunii', 'Vânturile puternice', 'Erupțiile vulcanilor'], a: 0, ex: 'Rotația „împinge” materia spre Ecuator, ca o pizza învârtită în aer!' },
          { t: 'mc', q: 'Ce este axa Pământului?', o: ['O linie imaginară care trece prin centrul Pământului și unește polii', 'Un drum care înconjoară Pământul', 'Un munte foarte înalt', 'Un fir real din oțel'], a: 0, ex: 'Axa este imaginară – n-o poți vedea, dar Pământul se rotește în jurul ei.' },
          { t: 'tf', q: 'Pământul este singura planetă cunoscută pe care există viață.', a: true, img: 'earth', ex: 'Adevărat – deocamdată nu cunoaștem viață în altă parte.' },
          { t: 'mc', q: 'În cât timp face Pământul o rotație completă în jurul axei?', o: ['Aproximativ 24 de ore', 'O săptămână', 'O lună', 'Un an'], a: 0, ex: 'Aproximativ 24 de ore = o zi.' },
        ],
      },
      {
        title: 'Cercetător al planetei',
        questions: [
          { t: 'mc', q: 'Cum se numește forma proprie, unică, a Pământului?', o: ['Geoid', 'Cub', 'Con', 'Cilindru'], a: 0, img: 'geoid', ex: 'Geoid = „formă de Pământ”.' },
          { t: 'mc', q: 'Cât este, aproximativ, raza ecuatorială a Pământului?', o: ['6 378 km', '637 km', '63 780 km', '1 000 km'], a: 0, ex: 'Aproximativ 6 378 km.' },
          { t: 'mc', q: 'Care rază a Pământului este mai mare?', o: ['Raza ecuatorială', 'Raza polară', 'Sunt perfect egale', 'Depinde de anotimp'], a: 0, ex: 'Pământul e bombat la Ecuator, deci raza ecuatorială e mai mare.' },
          { t: 'mc', q: 'Cât durează mișcarea de revoluție a Pământului în jurul Soarelui?', o: ['365 de zile și 6 ore', '24 de ore', '30 de zile', '100 de ani'], a: 0, ex: '365 de zile și aproximativ 6 ore = un an.' },
          { t: 'mc', q: 'Ce mișcare a Pământului produce succesiunea zilelor și a nopților?', o: ['Rotația', 'Revoluția', 'Mișcarea Lunii', 'Cutremurele'], a: 0, ex: 'Rotația: partea dinspre Soare are zi, cealaltă noapte.' },
          { t: 'mc', q: 'Cu aproximativ câte grade este înclinată axa Pământului?', o: ['23,5°', '90°', '45°', '0°'], a: 0, ex: '23°27′, adică aproximativ 23,5°.' },
          { t: 'tf', q: 'Pământul se rotește de la est spre vest.', a: false, ex: 'Fals – de la vest spre est. De aceea Soarele „răsare” la est.' },
          { t: 'mc', q: 'Care este, aproximativ, lungimea Ecuatorului?', o: ['40 000 km', '4 000 km', '400 km', '400 000 km'], a: 0, ex: 'Aproximativ 40 000 km (exact: 40 075 km).' },
        ],
      },
      {
        title: 'Expert Terra',
        questions: [
          { t: 'match', q: 'Potrivește noțiunea cu explicația:', pairs: [['Geoid', 'forma proprie a Pământului'], ['Rotație', 'ziua și noaptea'], ['Revoluție', 'anotimpurile'], ['Axa', 'unește Polul Nord cu Polul Sud'], ['Ecuator', 'la egală distanță de poli']], ex: 'Excelent!' },
          { t: 'mc', q: 'Cu aproximativ câți km este mai mare raza ecuatorială decât raza polară?', o: ['21 km', '210 km', '2 100 km', '2 km'], a: 0, ex: '6 378 − 6 357 = 21 km.' },
          { t: 'mc', q: 'Câte zile are un an bisect?', o: ['366', '365', '364', '360'], a: 0, ex: 'Cele 6 ore în plus din fiecare an se adună: 4 × 6 = 24 de ore = o zi în plus la 4 ani.' },
          { t: 'mc', q: 'Care este, aproximativ, distanța dintre Pământ și Soare?', o: ['150 de milioane de km', '150 de mii de km', '1,5 milioane de km', '15 miliarde de km'], a: 0, ex: 'Aproximativ 150 de milioane de km.' },
          { t: 'mc', q: 'În ce parte a orizontului răsare Soarele?', o: ['La est', 'La vest', 'La nord', 'La sud'], a: 0, ex: 'Pentru că Pământul se rotește de la vest la est, Soarele pare să răsară la est.' },
          { t: 'tf', q: 'Dacă Pământul nu s-ar roti, ar fi mai puțin turtit la poli.', a: true, ex: 'Adevărat – rotația este cauza turtirii.' },
          { t: 'mc', q: 'Ce produce anotimpurile?', o: ['Revoluția Pământului împreună cu înclinarea axei', 'Doar rotația Pământului', 'Fazele Lunii', 'Vânturile'], a: 0, ex: 'Pe rând, emisferele primesc mai multă sau mai puțină lumină de la Soare.' },
          { t: 'mc', q: 'De ce arată Pământul albastru văzut din spațiu?', o: ['Pentru că apa acoperă aproximativ 71% din suprafață', 'Pentru că e vopsit', 'Pentru că e foarte rece', 'Din cauza Lunii'], a: 0, img: 'earth', ex: 'Oceanele și mările acoperă cea mai mare parte a planetei.' },
        ],
      },
    ],
  },
  {
    id: 'harta',
    title: 'Globul și harta',
    emoji: '🗺️',
    color: '#38bdf8',
    tagline: 'Hărți, paralele, meridiane și coordonate',
    cover: 'worldMap',
    lessons: [
      { title: 'Globul geografic', vis: 'globeGrid', text: '<b>Globul geografic</b> este o reprezentare la <b>dimensiuni foarte mici</b> a întregii planete. Redă <b>forma Pământului</b> și <b>înclinarea axei</b> sale.' },
      { title: 'Harta', vis: 'mapElements', text: '<b>Harta</b> este o reprezentare <b>în plan</b> (pe o suprafață plană) a suprafeței sferice a Terrei. Elementele unei hărți sunt: <b>1. titlul</b>, <b>2. scara</b>, <b>3. legenda</b>, plus <b>orientarea</b> (săgeata spre Nord).' },
      { title: 'Scara hărții', vis: 'mapScale', text: '<b>Scara</b> arată de câte ori a fost <b>micșorată</b> realitatea pe hartă. Poate fi <b>numerică</b> (ex.: 1:100 000) sau <b>grafică</b> (o linie împărțită în segmente).' },
      { title: 'Ecuatorul și emisferele', vis: 'hemispheres', text: '<b>Ecuatorul</b> este un cerc imaginar aflat la <b>egală distanță de cei doi poli</b>. Este cel mai mare cerc și împarte Pământul în <b>emisfera nordică</b> și <b>emisfera sudică</b>. Are latitudinea de <b>0°</b>.' },
      { title: 'Meridianul de 0° (Greenwich)', img: 'greenwich', text: '<b>Meridianul de 0°</b> trece prin observatorul din <b>Greenwich</b> (lângă Londra). Împreună cu meridianul de 180°, împarte Pământul în <b>emisfera estică</b> și <b>emisfera vestică</b>.' },
      { title: 'Paralele și meridiane', vis: 'globeGrid', img: 'latLong', text: '<b>Paralelele</b> sunt cercuri imaginare paralele cu Ecuatorul; devin tot mai mici spre poli. <b>Meridianele</b> sunt semicercuri imaginare care unesc cei doi poli; toate au aceeași lungime. Împreună formează <b>rețeaua de grade</b>.' },
      { title: 'Coordonatele geografice', vis: 'coordExplorer', text: '<b>Latitudinea</b> = distanța în grade de la <b>Ecuator</b> până la un punct: între <b>0° și 90°</b>, <b>Nord</b> sau <b>Sud</b>. <b>Longitudinea</b> = distanța în grade de la <b>meridianul de 0°</b> până la un punct: între <b>0° și 180°</b>, <b>Est</b> sau <b>Vest</b>. Împreună arată poziția exactă a oricărui loc. Încearcă pe hartă!' },
    ],
    levels: [
      {
        title: 'Cartograf începător',
        questions: [
          { t: 'mc', q: 'Ce este globul geografic?', o: ['O reprezentare la dimensiuni foarte mici a întregii planete', 'O hartă a unui oraș', 'O minge de fotbal', 'O fotografie a Lunii'], a: 0, vis: 'globeGrid', ex: 'Globul este o „machetă” a Pământului.' },
          { t: 'mc', q: 'Ce este harta?', o: ['O reprezentare în plan a suprafeței Terrei', 'O fotografie a cerului', 'O machetă rotundă a Pământului', 'Un tabel cu numere'], a: 0, img: 'worldMap', ex: 'Harta e o reprezentare în plan (pe hârtie sau ecran).' },
          { t: 'mc', q: 'Care dintre acestea NU este un element al hărții?', o: ['Termometrul', 'Titlul', 'Scara', 'Legenda'], a: 0, ex: 'Elementele hărții: titlul, scara, legenda (și orientarea).' },
          { t: 'mc', q: 'Ce element al hărții explică semnele și culorile folosite?', o: ['Legenda', 'Titlul', 'Scara', 'Rama'], a: 0, ex: 'Legenda este „dicționarul” hărții.' },
          { t: 'tf', q: 'Globul geografic redă și înclinarea axei Pământului.', a: true, ex: 'Adevărat – de aceea globul stă puțin înclinat pe suport.' },
          { t: 'mc', q: 'Ecuatorul împarte Pământul în…', o: ['emisfera nordică și emisfera sudică', 'emisfera estică și emisfera vestică', 'continente și oceane', 'zi și noapte'], a: 0, ex: 'Nord deasupra Ecuatorului, Sud dedesubt.' },
        ],
      },
      {
        title: 'Navigator pe hartă',
        questions: [
          { t: 'mc', q: 'Prin ce localitate trece meridianul de 0°?', o: ['Greenwich (lângă Londra)', 'București', 'Paris', 'New York'], a: 0, img: 'greenwich', ex: 'Greenwich, Marea Britanie.' },
          { t: 'mc', q: 'Ce ne arată scara hărții?', o: ['De câte ori a fost micșorată realitatea', 'Cât de înalți sunt munții', 'Ce temperatură este', 'Unde este Nordul'], a: 0, ex: 'Scara arată raportul dintre distanța de pe hartă și cea reală.' },
          { t: 'mc', q: 'Latitudinea se măsoară pornind de la…', o: ['Ecuator', 'Meridianul de 0°', 'Polul Sud', 'București'], a: 0, ex: 'Latitudinea: de la Ecuator spre poli.' },
          { t: 'mc', q: 'Longitudinea se măsoară pornind de la…', o: ['Meridianul de 0°', 'Ecuator', 'Polul Nord', 'Meridianul de 90°'], a: 0, ex: 'Longitudinea: de la meridianul de 0° (Greenwich) spre est sau vest.' },
          { t: 'mc', q: 'Care este valoarea maximă a latitudinii?', o: ['90°', '180°', '360°', '45°'], a: 0, ex: '90° – la Polul Nord sau la Polul Sud.' },
          { t: 'mc', q: 'Care este valoarea maximă a longitudinii?', o: ['180°', '90°', '360°', '60°'], a: 0, ex: '180° Est sau Vest.' },
          { t: 'tf', q: 'Toate meridianele au aceeași lungime.', a: true, ex: 'Adevărat – toate merg de la un pol la altul. Paralelele, în schimb, se micșorează spre poli.' },
          { t: 'mc', q: 'Care este cea mai lungă paralelă?', o: ['Ecuatorul', 'Paralela de 45°', 'Cercul polar', 'Toate sunt egale'], a: 0, ex: 'Ecuatorul – cel mai mare cerc al Pământului.' },
        ],
      },
      {
        title: 'Maestru al coordonatelor',
        questions: [
          { t: 'point', q: 'Apasă pe hartă punctul cu coordonatele 0°, 0° (unde Ecuatorul întâlnește meridianul de 0°).', lat: 0, lon: 0, ex: 'Punctul 0°, 0° se află în Oceanul Atlantic, în Golful Guineei.' },
          { t: 'point', q: 'Găsește pe hartă punctul: 30° N, 90° E', lat: 30, lon: 90, ex: '30° N, 90° E este în Asia – în Podișul Tibet, aproape de munții Himalaya.' },
          { t: 'point', q: 'Găsește pe hartă punctul: 30° S, 60° V', lat: -30, lon: -60, ex: '30° S, 60° V este în America de Sud (Argentina).' },
          { t: 'match', q: 'Potrivește termenul cu explicația:', pairs: [['Latitudine', 'grade față de Ecuator'], ['Longitudine', 'grade față de meridianul 0°'], ['Paralel', 'cerc paralel cu Ecuatorul'], ['Meridian', 'semicerc de la pol la pol'], ['Legendă', 'explică semnele hărții']], ex: 'Perfect!' },
          { t: 'mc', q: 'Pe o hartă cu scara 1:100 000, cât înseamnă 1 cm în realitate?', o: ['1 km', '100 m', '10 km', '100 km'], a: 0, ex: '100 000 cm = 1 000 m = 1 km.' },
          { t: 'mc', q: 'Care sunt, aproximativ, coordonatele Bucureștiului?', o: ['44° N, 26° E', '44° S, 26° V', '26° N, 44° E', '0°, 0°'], a: 0, ex: 'București: aprox. 44° latitudine nordică și 26° longitudine estică.' },
          { t: 'mc', q: 'Ce latitudine are Polul Nord?', o: ['90° N', '0°', '180° N', '45° N'], a: 0, ex: '90° N – cel mai nordic punct.' },
          { t: 'mc', q: 'Un loc aflat la longitudinea de 20° V se află în emisfera…', o: ['vestică', 'estică', 'sudică', 'nordică'], a: 0, ex: 'V = Vest → emisfera vestică.' },
        ],
      },
    ],
  },
];

export const FINAL = {
  id: 'final',
  title: 'Marele Test',
  emoji: '🏆',
  color: '#f472b6',
  tagline: 'Întrebări din toate lecțiile',
  count: 15,
};

export const RANKS = [
  { min: 0, name: 'Cadet spațial', icon: '🧑‍🚀' },
  { min: 150, name: 'Explorator', icon: '🔭' },
  { min: 400, name: 'Astronaut', icon: '🚀' },
  { min: 700, name: 'Comandant', icon: '🛸' },
  { min: 1000, name: 'Maestru Geograf', icon: '👑' },
];

export const BADGES = {
  first: { icon: '🌟', name: 'Prima misiune', desc: 'Ai terminat primul nivel' },
  perfect: { icon: '💯', name: 'Perfect!', desc: 'Toate răspunsurile corecte la un nivel' },
  streak5: { icon: '🔥', name: 'În flăcări', desc: '5 răspunsuri corecte la rând' },
  reader: { icon: '📚', name: 'Șoricel de bibliotecă', desc: 'Ai citit toate lecțiile' },
  univers: { icon: '🌌', name: 'Stăpânul Universului', desc: 'Ai terminat zona Universul' },
  solar: { icon: '☀️', name: 'Prietenul Soarelui', desc: 'Ai terminat zona Sistemul Solar' },
  terra: { icon: '🌍', name: 'Gardianul Terrei', desc: 'Ai terminat zona Terra' },
  harta: { icon: '🧭', name: 'Cartograf', desc: 'Ai terminat zona Globul și harta' },
  final: { icon: '🏆', name: 'Campion GeoAventura', desc: 'Ai trecut Marele Test' },
};

export const PASS = 0.6; // 60% correct to pass a level & unlock the next one
export const levelId = (areaId, i) => `${areaId}-${i}`;
