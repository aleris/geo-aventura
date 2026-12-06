// English – December 2026. Grammar topics:
//  1. Present Perfect Simple   2. Present Perfect Continuous (with a reading text that uses both tenses)
// Explanations, hints and feedback are in Romanian; examples, questions and answers are in English.
// Course shape and question types are documented in courses.js.

const SIMPLE = {
  id: 'ppsimple',
  title: 'Present Perfect Simple',
  emoji: '✅',
  color: '#60a5fa',
  tagline: 'have/has + forma a III-a: rezultate, experiențe, just/already/yet, for/since',
  cover: 'passportStamps',
  lessons: [
    {
      title: 'Ce exprimă Present Perfect Simple?',
      vis: 'ppsTimeline',
      text: '<p><b>Present Perfect Simple</b> leagă <b>trecutul</b> de <b>prezent</b>. Îl folosim când o acțiune s-a petrecut în trecut, dar <b>nu spunem când</b>, pentru că ne interesează <b>rezultatul de acum</b>.</p><ul><li><i>I have lost my keys.</i> – Mi-am pierdut cheile (și acum nu le am).</li><li><i>Tom has broken his arm.</i> – Tom și-a rupt mâna (acum are ghips).</li><li><i>We have cleaned the classroom.</i> – Am curățat clasa (acum e curată).</li></ul><p>În română traducem de obicei cu <b>perfectul compus</b> („am pierdut”, „a rupt”). În engleză însă alegem timpul după <b>legătura cu prezentul</b>.</p>',
      check: [
        { t: 'mc', q: 'Which sentence is in the Present Perfect Simple?', o: ['Mum has made a cake.', 'Mum made a cake yesterday.', 'Mum is making a cake.', 'Mum makes a cake every Sunday.'], a: 0, hint: 'Caută propoziția cu „have” sau „has” urmat de verbul la forma a III-a.', ex: '„Has made” = has + forma a III-a a lui „make”. Nu spunem când – contează rezultatul: tortul e gata.' },
        { t: 'tf', q: '“Dad has washed the car.” This means the car is probably clean now.', a: true, hint: 'Recitește începutul: ce ne interesează la Present Perfect – momentul din trecut sau rezultatul de acum?', ex: 'Adevărat: Present Perfect arată rezultatul de acum – mașina e curată.' },
      ],
    },
    {
      title: 'Cum se formează',
      vis: 'ppsForm',
      text: '<p>Formula: <b>have / has + verbul la forma a III-a</b> (participiul trecut).</p><ul><li><b>have</b> – cu <i>I, you, we, they</i></li><li><b>has</b> – cu <i>he, she, it</i> și cu un singur nume: <i>Maria has…</i>, <i>The dog has…</i></li></ul><p><b>Negativ:</b> have not = <b>haven’t</b>, has not = <b>hasn’t</b>.<br><b>Întrebare:</b> mutăm <i>have/has</i> în fața subiectului: <i>Have you…? Has he…?</i><br><b>Răspuns scurt:</b> <i>Yes, I have. / No, she hasn’t.</i></p><p>Prescurtări: <i>I’ve, you’ve, we’ve, they’ve, he’s, she’s, it’s</i>. Atenție: <i>she’s</i> poate însemna și <i>she is</i> – îți dai seama după verbul care urmează.</p>',
      check: [
        { t: 'mc', q: 'My sister ___ a new tablet.', o: ['has bought', 'have bought', 'has buy', 'have buyed'], a: 0, hint: '„My sister” înseamnă „she”. Ce merge cu she: have sau has? Apoi caută forma a III-a a lui „buy”.', ex: 'She → has; buy – bought – bought. Corect: has bought.' },
        { t: 'order', q: 'Put the words in order to make a question:', items: ['Have', 'your parents', 'met', 'my teacher?'], hint: 'La întrebare, „have/has” trece primul, înaintea subiectului.', ex: 'Have your parents met my teacher? – have + subiect + forma a III-a.' },
      ],
    },
    {
      title: 'Forma a III-a: verbe regulate și neregulate',
      vis: 'irregularVerbs',
      text: '<p><b>Verbele regulate</b> primesc <b>-ed</b>, ca la Past Simple: <i>play → played</i>, <i>watch → watched</i>. Reguli de scriere: <i>stop → stopped</i> (se dublează consoana), <i>study → studied</i> (y devine i), <i>like → liked</i> (se adaugă doar -d).</p><p><b>Verbele neregulate</b> au forme proprii, pe care le învățăm pe de rost din tabelul cu cele trei forme. La Present Perfect folosim mereu <b>forma a III-a</b>, nu pe a doua: <i>I have <b>seen</b></i>, nu <s>I have saw</s>.</p>',
      check: [
        { t: 'match', q: 'Match each verb with its third form (past participle):', pairs: [['go', 'gone'], ['write', 'written'], ['eat', 'eaten'], ['fly', 'flown']], hint: 'Caută verbele în coloana „Forma a III-a” din tabel.', ex: 'go – went – gone; write – wrote – written; eat – ate – eaten; fly – flew – flown.' },
        { t: 'mc', q: 'Choose the correct sentence:', o: ['I have seen this film twice.', 'I have saw this film twice.', 'I have see this film twice.', 'I has seen this film twice.'], a: 0, hint: 'După have/has vine forma a III-a. Caută „see” în tabel și verifică ce merge cu „I”.', ex: 'see – saw – seen: după have folosim „seen”, iar cu I folosim have.' },
      ],
    },
    {
      title: 'Experiențe: ever, never, been și gone',
      img: 'passportStamps',
      text: '<p>Present Perfect vorbește despre <b>experiențele</b> din viața noastră, fără să spunem când s-au petrecut.</p><ul><li><b>ever</b> = vreodată – în întrebări: <i>Have you <b>ever</b> ridden a horse?</i></li><li><b>never</b> = niciodată – în propoziții fără „not” (never are deja sens negativ): <i>I have <b>never</b> tried sushi.</i></li></ul><p><i>Ever</i> și <i>never</i> stau <b>între have/has și verb</b>.</p><p><b>Been</b> sau <b>gone</b>?</p><ul><li><i>Ana has <b>been</b> to Italy.</i> – a fost în Italia și <b>s-a întors</b>.</li><li><i>Ana has <b>gone</b> to Italy.</i> – a plecat în Italia și <b>e încă acolo</b>.</li></ul>',
      check: [
        { t: 'mc', q: 'Dad isn’t at home. He ___ to the bakery.', o: ['has gone', 'has been', 'have gone', 'has went'], a: 0, hint: 'Tata nu e acasă, deci e încă acolo. Care verb arată asta: been sau gone?', ex: 'Has gone = a plecat și e încă acolo. Has been = a fost și s-a întors.' },
        { t: 'tf', q: '“I haven’t never flown in a plane.” is a correct sentence.', a: false, hint: 'Recitește regula despre „never”: se folosește împreună cu „not”?', ex: 'Fals: corect este „I have never flown in a plane.” – never e deja negativ.' },
      ],
    },
    {
      title: 'Just, already și yet',
      img: 'packing',
      text: '<ul><li><b>just</b> = tocmai (acum puțin timp): <i>The bus has <b>just</b> left.</i> – Autobuzul tocmai a plecat.</li><li><b>already</b> = deja (mai devreme decât ne așteptam): <i>We have <b>already</b> packed our suitcases.</i></li><li><b>yet</b> = încă (în negații) sau deja (în întrebări): <i>I haven’t packed my toothbrush <b>yet</b>.</i> / <i>Have you packed <b>yet</b>?</i></li></ul><p><i>Just</i> și <i>already</i> stau <b>între have/has și verb</b>. <i>Yet</i> stă <b>la sfârșitul propoziției</b>.</p>',
      check: [
        { t: 'mc', q: 'I haven’t finished my project ___.', o: ['yet', 'already', 'just', 'ever'], a: 0, hint: 'Care dintre aceste cuvinte stă la sfârșitul unei propoziții negative?', ex: 'În negații și întrebări, „yet” stă la final: I haven’t finished my project yet.' },
        { t: 'order', q: 'Put the words in order:', items: ['The film', 'has', 'just', 'started.'], hint: '„Just” stă între has și verb.', ex: 'The film has just started. – Filmul tocmai a început.' },
      ],
    },
    {
      title: 'How long? – for și since',
      text: '<p>Present Perfect arată și o situație care a început în trecut și <b>durează și acum</b>. Întrebăm cu <b>How long…?</b> (De cât timp…?).</p><ul><li><b>for</b> + <b>durată</b>: <i>for ten minutes, for three weeks, for a long time</i></li><li><b>since</b> + <b>momentul de început</b>: <i>since Monday, since 2019, since 9 o’clock, since I was six</i></li></ul><p><i>We <b>have lived</b> in Cluj <b>since</b> 2019.</i> – Locuim în Cluj din 2019.<br><i>My grandparents <b>have had</b> this dog <b>for</b> ten years.</i> – Bunicii au câinele acesta de zece ani.</p><p>⚠️ În română spunem la prezent („locuiesc aici de trei ani”), dar în engleză <b>nu</b> folosim prezentul: <s>I live here for three years</s> → <i>I <b>have lived</b> here for three years.</i></p>',
      check: [
        { t: 'mc', q: 'She has played the violin ___ she was five.', o: ['since', 'for', 'yet', 'ago'], a: 0, hint: '„She was five” este o durată sau momentul în care a început?', ex: 'Since + momentul de început: since she was five.' },
        { t: 'mc', q: 'I ___ my best friend for six years.', o: ['have known', 'know', 'am knowing', 'has known'], a: 0, hint: 'Prietenia a început în trecut și durează și acum. Ce timp cere engleza? Atenție și la have/has cu „I”.', ex: 'I have known my best friend for six years. În engleză nu folosim prezentul pentru „de șase ani”.' },
      ],
    },
    {
      title: 'Present Perfect sau Past Simple?',
      text: '<p><b>Past Simple</b> – când spunem sau știm <b>momentul</b> din trecut, care s-a încheiat: <i>yesterday, last week, in 2020, two days ago, when I was little</i>.</p><p><b>Present Perfect</b> – când momentul <b>nu contează</b> sau perioada <b>nu s-a încheiat</b>: <i>ever, never, just, already, yet, today, this week, so far, for, since</i>.</p><ul><li><i>I <b>have visited</b> Rome.</i> – am fost cândva, e o experiență.</li><li><i>I <b>visited</b> Rome <b>last summer</b>.</i> – spunem când.</li></ul><p>O conversație începe des cu Present Perfect și continuă cu Past Simple când apar detaliile:<br><i>– <b>Have</b> you <b>seen</b> the new Pixar film?<br>– Yes, I <b>saw</b> it on Saturday. It <b>was</b> great!</i></p>',
      check: [
        { t: 'mc', q: 'We ___ a great football match last Sunday.', o: ['watched', 'have watched', 'has watched', 'have watch'], a: 0, hint: 'Caută în propoziție un moment precis din trecut.', ex: '„Last Sunday” este un moment încheiat → Past Simple: watched.' },
        { t: 'tf', q: '“I have finished my homework two hours ago.” is correct.', a: false, hint: 'Ce timp cere „ago”? Recitește lista de cuvinte pentru Past Simple.', ex: 'Fals: cu „ago” folosim Past Simple – I finished my homework two hours ago.' },
      ],
    },
  ],
  levels: [
    {
      title: 'Primii pași',
      questions: [
        { t: 'mc', q: 'Which sentence is correct?', o: ['The children have painted the fence.', 'The children has painted the fence.', 'The children have paint the fence.', 'The children have painted the fence yesterday.'], a: 0, ex: 'Children = they → have; paint → painted. Cu „yesterday” am folosi Past Simple.' },
        { t: 'mc', q: 'Our cat ___ all the milk.', o: ['has drunk', 'have drunk', 'has drank', 'has drink'], a: 0, ex: 'The cat = it → has; drink – drank – drunk.' },
        { t: 'tf', q: '“He’s lost his wallet.” In this sentence, “he’s” means “he has”.', a: true, ex: 'Adevărat: după „he’s” vine „lost” (forma a III-a), deci he’s = he has.' },
        { t: 'match', q: 'Match each verb with its past participle:', pairs: [['take', 'taken'], ['do', 'done'], ['swim', 'swum'], ['buy', 'bought']], ex: 'take – took – taken; do – did – done; swim – swam – swum; buy – bought – bought.' },
        { t: 'mc', q: 'Make it negative: “Ben has called me.”', o: ['Ben hasn’t called me.', 'Ben haven’t called me.', 'Ben didn’t has called me.', 'Ben hasn’t call me.'], a: 0, ex: 'Negativul: hasn’t + forma a III-a (called).' },
        { t: 'mc', q: 'Choose the correct question:', o: ['Has Lisa read the new book?', 'Have Lisa read the new book?', 'Has Lisa readed the new book?', 'Does Lisa has read the new book?'], a: 0, ex: 'Lisa = she → Has, apoi subiectul și forma a III-a: read – read – read.' },
        { t: 'order', q: 'Put the words in order:', items: ['My parents', 'have', 'painted', 'the kitchen.'], ex: 'Subiect + have + forma a III-a + restul propoziției.' },
        { t: 'mc', q: '“Have you tidied your room?” – “Yes, I ___.”', o: ['have', 'has', 'do', 'am'], a: 0, ex: 'Răspunsul scurt repetă auxiliarul din întrebare: Yes, I have.' },
      ],
    },
    {
      title: 'Vânătorul de indicii',
      questions: [
        { t: 'mc', q: 'Have you ___ seen a shooting star?', o: ['ever', 'yet', 'since', 'ago'], a: 0, ex: '„Ever” = vreodată, în întrebările despre experiențe.' },
        { t: 'mc', q: 'I have ___ eaten snails, and I don’t want to try them!', o: ['never', 'ever', 'yet', 'just'], a: 0, ex: '„Never” = niciodată: nu a mâncat și nici nu vrea să încerce.' },
        { t: 'mc', q: '“Where is Mihai?” – “He has ___ to the dentist. He’ll be back at 5.”', o: ['gone', 'been', 'went', 'go'], a: 0, ex: 'Mihai e încă la dentist, deci „has gone”. „Has been” ar însemna că s-a și întors.' },
        { t: 'mc', q: 'Sorry I’m late! ___ the lesson started yet?', o: ['Has', 'Have', 'Did', 'Is'], a: 0, ex: 'The lesson = it → Has; „started” este forma a III-a, iar „yet” cere Present Perfect.' },
        { t: 'mc', q: 'Shh! The baby has ___ fallen asleep.', o: ['just', 'yet', 'ever', 'since'], a: 0, ex: '„Just” = tocmai; stă între has și verb.' },
        { t: 'mc', q: 'Choose the correct sentence:', o: ['We have had our car for eight months.', 'We have had our car since eight months.', 'We have our car for eight months.', 'We had our car since eight months.'], a: 0, ex: 'Opt luni este o durată → for. Situația durează și acum → have had.' },
        { t: 'tf', q: '“They have already finished the puzzle.” means they finished it earlier than expected.', a: true, ex: 'Adevărat: „already” = deja, mai devreme decât ne așteptam.' },
        { t: 'mc', q: 'How long ___ in this town?', o: ['have you lived', 'do you live', 'did you lived', 'have you live'], a: 0, ex: 'How long + Present Perfect: How long have you lived in this town?' },
      ],
    },
    {
      title: 'Maestrul timpurilor',
      questions: [
        { t: 'mc', q: 'Shakespeare ___ many famous plays.', o: ['wrote', 'has written', 'have written', 'has wrote'], a: 0, ex: 'Viața lui Shakespeare s-a încheiat de mult, deci folosim Past Simple: wrote.' },
        { t: 'mc', q: 'Oh no! I ___ my ticket! I can’t get on the train.', o: ['have lost', 'has lost', 'have lose', 'was lost'], a: 0, ex: 'Contează rezultatul de acum (nu are bilet) → I have lost.' },
        { t: 'mc', q: '“Have you ever been to the seaside?” – “Yes, I ___ to Constanța last July.”', o: ['went', 'have gone', 'have been', 'go'], a: 0, ex: 'Răspunsul dă un moment precis (last July) → Past Simple: went.' },
        { t: 'tf', q: '“My brother has broken his leg in 2021.” is correct.', a: false, ex: 'Fals: cu un an precis folosim Past Simple – My brother broke his leg in 2021.' },
        { t: 'mc', q: 'Which sentence is correct?', o: ['Look! Somebody has opened the window.', 'Look! Somebody has open the window.', 'Look! Somebody have opened the window.', 'Look! Somebody opened the window yet.'], a: 0, ex: 'Somebody → has; open → opened. Vedem rezultatul acum: fereastra e deschisă.' },
        { t: 'order', q: 'Put the words in order to make a question:', items: ['Has', 'the postman', 'brought', 'the parcel', 'yet?'], ex: 'Has + subiect + forma a III-a … yet?' },
        { t: 'mc', q: 'This is the best pizza I ___!', o: ['have ever eaten', 'have never eaten', 'has ever eaten', 'have ever eat'], a: 0, ex: 'După „the best … I” spunem „have ever + forma a III-a”: cea mai bună pizza pe care am mâncat-o vreodată.' },
        { t: 'mc', q: 'We ___ in this flat since I was born.', o: ['have lived', 'live', 'lived', 'are living'], a: 0, ex: 'Since + o situație care durează și acum → Present Perfect: have lived.' },
      ],
    },
  ],
};

const CONTINUOUS = {
  id: 'ppcontinuous',
  title: 'Present Perfect Continuous',
  emoji: '⏳',
  color: '#f59e0b',
  tagline: 'have/has been + -ing: durată, rezultate vizibile, Simple sau Continuous, text de lectură',
  cover: 'gardenGirl',
  lessons: [
    {
      title: 'Ce exprimă Present Perfect Continuous?',
      vis: 'ppcTimeline',
      text: '<p><b>Present Perfect Continuous</b> descrie o activitate care <b>a început în trecut</b> și <b>se desfășoară până acum</b> (sau tocmai s-a oprit). Accentul cade pe <b>durată</b> – cât timp ține activitatea.</p><ul><li><i>It <b>has been snowing</b> since 8 o’clock.</i> – Ninge de la ora 8 (și încă ninge).</li><li><i>I <b>have been waiting</b> for the bus for twenty minutes.</i> – Aștept autobuzul de douăzeci de minute.</li><li><i>The twins <b>have been playing</b> chess all afternoon.</i> – Gemenii joacă șah toată după-amiaza.</li></ul><p>Și aici folosim <b>for</b> (durată), <b>since</b> (momentul de început) și întrebarea <b>How long…?</b>. Expresii frecvente: <i>all day, all morning, lately, recently</i>.</p>',
      check: [
        { t: 'mc', q: 'Which sentence shows an activity that started in the past and is still going on?', o: ['Dan has been fixing his bike since lunch.', 'Dan fixed his bike after lunch.', 'Dan fixes bikes on Saturdays.', 'Dan will fix his bike tomorrow.'], a: 0, hint: 'Caută propoziția cu have/has + been + -ing și un moment de început.', ex: '„Has been fixing … since lunch” = repară bicicleta de la prânz și încă lucrează la ea.' },
        { t: 'tf', q: '“Ella has been practising the piano for an hour.” means she started an hour ago and is probably still practising.', a: true, hint: 'Recitește prima propoziție a lecției: când începe și până când ține activitatea?', ex: 'Adevărat: a început acum o oră și exersează până acum.' },
      ],
    },
    {
      title: 'Cum se formează',
      vis: 'ppcForm',
      text: '<p>Formula: <b>have / has + been + verb-ing</b>.</p><p><i>Been</i> nu se schimbă niciodată; se schimbă doar <i>have/has</i>, după subiect.</p><p><b>Negativ:</b> <i>haven’t / hasn’t been + -ing</i>.<br><b>Întrebare:</b> <i>Have/Has + subiect + been + -ing?</i> – <i>How long have you been learning English?</i></p><p><b>Reguli pentru -ing:</b></p><ul><li>la cele mai multe verbe adăugăm -ing: <i>read → reading, play → playing</i></li><li><b>-e</b> de la final dispare: <i>make → making, write → writing</i></li><li>consoana finală se dublează după o vocală scurtă accentuată: <i>swim → swimming, run → running, sit → sitting</i></li><li><b>-ie</b> devine <b>-y</b>: <i>lie → lying, tie → tying</i></li></ul>',
      check: [
        { t: 'mc', q: 'Grandma ___ cookies all afternoon.', o: ['has been baking', 'have been baking', 'has been bake', 'has baking'], a: 0, hint: 'Grandma = she. Formula are trei părți: has + been + verb-ing.', ex: 'She → has been baking.' },
        { t: 'match', q: 'Match each verb with its -ing form:', pairs: [['swim', 'swimming'], ['write', 'writing'], ['lie', 'lying'], ['study', 'studying']], hint: 'Recitește regulile pentru -ing: ce se întâmplă cu -e, cu -ie și cu consoana finală?', ex: 'swim → swimming (dublăm m), write → writing (dispare e), lie → lying (ie → y), study → studying.' },
      ],
    },
    {
      title: 'Rezultat vizibil: de ce arăți așa?',
      img: 'runner',
      text: '<p>Folosim Present Perfect Continuous și ca să <b>explicăm ce vedem acum</b>. Activitatea poate să se fi oprit chiar adineauri, dar „urmele” ei se văd:</p><ul><li><i>– Why are you out of breath? – I <b>have been running</b>.</i> – Gâfâi pentru că am alergat.</li><li><i>Your hands are dirty. <b>Have</b> you <b>been playing</b> in the garden?</i></li><li><i>Her eyes are red. She <b>has been crying</b>.</i></li></ul><p>În fotografie, alergătorul e epuizat: <i>he has been running for hours</i>.</p>',
      check: [
        { t: 'mc', q: 'Ana’s fingers are covered in paint. She ___ a picture.', o: ['has been painting', 'has painting', 'has been paint', 'have been painting'], a: 0, hint: 'Vopseaua de pe degete este „urma” unei activități. Ce timp explică ce vedem acum?', ex: 'She has been painting – de aceea are vopsea pe degete.' },
        { t: 'tf', q: '“The grass is wet because it has been raining.” The wet grass is the visible result.', a: true, hint: 'Recitește ideea principală: ce explică Present Perfect Continuous?', ex: 'Adevărat: vedem iarba udă, iar „it has been raining” explică de ce.' },
      ],
    },
    {
      title: 'Simple sau Continuous?',
      vis: 'ppCompare',
      text: '<p>Cele două timpuri seamănă, dar privesc acțiunea diferit:</p><ul><li><b>Simple</b> → <b>rezultatul</b>, ce s-a terminat. Răspunde la <b>How many? / How much?</b><br><i>Leo <b>has written</b> five emails this morning.</i></li><li><b>Continuous</b> → <b>activitatea</b> și <b>durata</b>. Răspunde la <b>How long?</b><br><i>Leo <b>has been writing</b> emails since 9 o’clock.</i></li></ul><p>Truc: dacă apare un <b>număr de lucruri terminate</b> (five emails, three chapters, ten kilometres), alege <b>Simple</b>. Dacă apare <b>cât timp</b> (for two hours, all day, since 9 o’clock), alege de obicei <b>Continuous</b>.</p>',
      check: [
        { t: 'mc', q: 'Our class ___ 300 paper cranes so far.', o: ['has made', 'has been making', 'have been making', 'has making'], a: 0, hint: 'Avem un număr exact de lucruri gata. Ce timp arată rezultatul?', ex: '300 de cocori gata = rezultat → Present Perfect Simple: has made.' },
        { t: 'mc', q: 'How long ___ paper cranes?', o: ['have you been making', 'has you been making', 'are you making', 'did you making'], a: 0, hint: '„How long?” întreabă despre durată. Ce timp pune accentul pe durată?', ex: 'How long + Present Perfect Continuous: How long have you been making paper cranes?' },
      ],
    },
    {
      title: 'Verbe care nu stau la Continuous',
      text: '<p>Unele verbe descriu o <b>stare</b>, nu o activitate. Ele <b>nu</b> se folosesc cu -ing, deci nici la Present Perfect Continuous. Cu ele folosim <b>Present Perfect Simple</b>, chiar și cu for sau since:</p><ul><li>gânduri: <i>know, understand, believe, remember</i></li><li>sentimente: <i>like, love, hate, want, prefer</i></li><li>posesie: <i>have</i> (= a avea), <i>own, belong</i></li></ul><p><i>I <b>have known</b> Maria since kindergarten.</i> ✓ – <s>I have been knowing</s> ✗<br><i>Paul <b>has had</b> his phone for a year.</i> ✓ – <s>Paul has been having his phone</s> ✗<br><i>They <b>have wanted</b> a puppy for ages.</i> ✓</p>',
      check: [
        { t: 'mc', q: 'Radu ___ that bike since his birthday.', o: ['has had', 'has been having', 'have had', 'is having'], a: 0, hint: '„Have” cu sensul „a avea” este un verb de stare. Ce timp folosim cu verbele de stare?', ex: 'Have (posesie) nu stă la -ing → Radu has had that bike since his birthday.' },
        { t: 'tf', q: '“I have been liking this song for a week.” is correct.', a: false, hint: 'Caută „like” în listele de mai sus.', ex: 'Fals: like este verb de stare → I have liked this song for a week.' },
      ],
    },
    {
      title: 'Text: The School Garden',
      vis: 'schoolGarden',
      text: '<p>Citește cu atenție textul de mai jos. Mara folosește <b>ambele timpuri</b> învățate (și câteva verbe la prezent). În timp ce citești, încearcă să recunoști fiecare formă: <i>have/has + forma a III-a</i> sau <i>have/has + been + -ing</i>.</p><p>Cuvinte noi: <i>fence</i> = gard, <i>bucket</i> = găleată, <i>diary</i> = jurnal, <i>so far</i> = până acum, <i>grow</i> = a cultiva.</p>',
      check: [
        { t: 'mc', q: 'How long has Mara been writing her garden diary?', o: ['For two months.', 'Since March.', 'For half an hour.', 'For forty pages.'], a: 0, hint: 'Caută în ultimul paragraf propoziția cu „diary”.', ex: '„I have been writing a garden diary for two months.”' },
        { t: 'mc', q: 'Why is Radu’s T-shirt wet?', o: ['He has been carrying buckets of water.', 'It has been raining all morning.', 'He has fallen into a pond.', 'He has just washed it.'], a: 0, hint: 'Recitește al doilea paragraf: ce face Radu de o jumătate de oră?', ex: '„He has been carrying buckets of water for half an hour” – tricoul ud este rezultatul vizibil.' },
        { t: 'tf', q: 'The class has already seen the newspaper article.', a: false, hint: 'Caută în al treilea paragraf cuvântul „yet”.', ex: 'Fals: „We haven’t seen the article yet.”' },
      ],
    },
    {
      title: 'Text: de ce acest timp?',
      vis: 'schoolGarden',
      text: '<p>Acum citește textul ca un detectiv 🕵️: pentru fiecare verb, întreabă-te <b>de ce</b> a ales Mara acel timp.</p><ul><li>Vorbește despre <b>durată</b> (for, since, cât timp)? → <b>Continuous</b>.</li><li>Explică <b>ceva ce se vede acum</b>? → <b>Continuous</b>.</li><li>Vorbește despre un <b>rezultat</b> sau un <b>număr</b> de lucruri terminate? → <b>Simple</b>.</li><li>Este o <b>experiență</b> (ever, never) sau un verb de stare? → <b>Simple</b>.</li></ul>',
      check: [
        { t: 'match', q: 'Match each phrase from the text with the reason for its tense:', pairs: [['has been working … since March', 'an activity that is still going on'], ['have planted tomatoes', 'a result: the plants are in the garden now'], ['has been carrying buckets', 'it explains something we can see now'], ['have filled forty pages', 'an exact number of things done']], hint: 'Folosește lista de mai sus: durată, ce se vede acum, rezultat, număr.', ex: 'Durata și urmele vizibile cer Continuous; rezultatele și numerele cer Simple.' },
        { t: 'mc', q: 'Mara writes “I have filled forty pages”, not “I have been filling forty pages”. Why?', o: ['She gives an exact number of finished pages.', 'The verb “fill” never takes -ing.', 'She stopped writing the diary last year.', 'She is talking about the future.'], a: 0, hint: 'Recitește trucul din lecția „Simple sau Continuous?”: ce alegem când apare un număr?', ex: 'Patruzeci de pagini scrise = un număr de lucruri terminate → Simple.' },
        { t: 'mc', q: 'Which phrase from the text talks about an experience?', o: ['Have you ever grown your own vegetables?', 'Our class has been working on a school garden', 'She has already sent them to the local newspaper', 'I have been writing a garden diary'], a: 0, hint: 'Ce cuvânt mic arată o experiență din viață?', ex: '„Ever” = vreodată: întrebăm despre o experiență.' },
      ],
    },
  ],
  levels: [
    {
      title: 'Ucenicul',
      questions: [
        { t: 'mc', q: 'The neighbours’ dog ___ all morning.', o: ['has been barking', 'have been barking', 'has been bark', 'is been barking'], a: 0, ex: 'The dog = it → has been + barking.' },
        { t: 'mc', q: 'Make it negative: “They have been sleeping well.”', o: ['They haven’t been sleeping well.', 'They hasn’t been sleeping well.', 'They haven’t being sleeping well.', 'They didn’t been sleeping well.'], a: 0, ex: 'Negativul: haven’t been + -ing.' },
        { t: 'match', q: 'Match each verb with its -ing form:', pairs: [['run', 'running'], ['make', 'making'], ['tie', 'tying'], ['play', 'playing']], ex: 'run → running (dublăm n), make → making (dispare e), tie → tying (ie → y), play → playing.' },
        { t: 'order', q: 'Put the words in order to make a question:', items: ['How long', 'has', 'your sister', 'been', 'dancing?'], ex: 'How long + has + subiect + been + -ing?' },
        { t: 'tf', q: '“She has been read for two hours.” is correct.', a: false, ex: 'Fals: după „been” vine forma cu -ing – She has been reading for two hours.' },
        { t: 'mc', q: '“Have you been waiting long?” – “No, I ___.”', o: ['haven’t', 'hasn’t', 'don’t', 'wasn’t'], a: 0, ex: 'Răspunsul scurt repetă auxiliarul: No, I haven’t.' },
        { t: 'mc', q: 'Which sentence is in the Present Perfect Continuous?', o: ['They have been building a treehouse.', 'They have built a treehouse.', 'They are building a treehouse.', 'They built a treehouse.'], a: 0, ex: 'Have been + building = Present Perfect Continuous.' },
        { t: 'mc', q: 'Mihai and I ___ for the school play since October.', o: ['have been rehearsing', 'has been rehearsing', 'have rehearsing', 'are been rehearsing'], a: 0, ex: 'Mihai and I = we → have been rehearsing (repetăm pentru piesă din octombrie).' },
      ],
    },
    {
      title: 'Detectivul de urme',
      questions: [
        { t: 'mc', q: 'Why is the kitchen so messy? – Because the kids ___ pancakes.', o: ['have been making', 'are been making', 'has been making', 'have been make'], a: 0, ex: 'Bucătăria murdară este urma vizibilă a activității: the kids have been making pancakes.' },
        { t: 'mc', q: 'Your face is red. ___ in the sun?', o: ['Have you been sitting', 'Has you been sitting', 'Are you been sitting', 'Have you sitting'], a: 0, ex: 'Fața roșie se vede acum; întrebăm despre activitatea care a produs-o.' },
        { t: 'mc', q: 'It has been raining ___ Friday.', o: ['since', 'for', 'ago', 'yet'], a: 0, ex: 'Friday este momentul de început → since.' },
        { t: 'mc', q: 'They have been talking on the phone ___ forty minutes.', o: ['for', 'since', 'ago', 'already'], a: 0, ex: 'Patruzeci de minute este o durată → for.' },
        { t: 'mc', q: 'I ___ this song since I first heard it on the radio.', o: ['have loved', 'have been loving', 'has loved', 'am loving'], a: 0, ex: '„Love” este verb de stare → Present Perfect Simple: have loved.' },
        { t: 'tf', q: '“He has been running for hours.” This sentence explains what we can see in the photo.', img: 'runner', a: true, ex: 'Adevărat: oboseala se vede acum, iar propoziția explică de ce.' },
        { t: 'mc', q: 'Which sentence is correct?', o: ['My uncle has owned this shop for twenty years.', 'My uncle has been owning this shop for twenty years.', 'My uncle owns this shop for twenty years.', 'My uncle have owned this shop for twenty years.'], a: 0, ex: '„Own” este verb de stare și situația durează până acum → has owned.' },
        { t: 'mc', q: '“Your shoes are muddy. What have you been doing?”', o: ['I have been walking in the forest.', 'I have walked in the forest yesterday.', 'I walk in the forest.', 'I have been walk in the forest.'], a: 0, ex: 'Explicăm urma vizibilă (pantofii plini de noroi) cu Present Perfect Continuous.' },
      ],
    },
    {
      title: 'Expertul',
      questions: [
        { t: 'mc', q: 'Sara ___ three cups of tea today.', o: ['has drunk', 'has been drinking', 'have drunk', 'has drinking'], a: 0, ex: 'Trei căni = un număr de lucruri terminate → Simple: has drunk.' },
        { t: 'mc', q: 'Sara ___ tea since she woke up – she can’t stop!', o: ['has been drinking', 'have been drinking', 'has been drink', 'is drinking'], a: 0, ex: 'Activitate care ține de dimineață până acum → has been drinking.' },
        { t: 'mc', q: 'Someone ___ my chocolate! There is only half left.', o: ['has been eating', 'has eaten', 'is eating', 'have been eating'], a: 0, ex: 'A mai rămas jumătate: activitatea nu e terminată → has been eating. „Has eaten” ar însemna că nu mai e deloc.' },
        { t: 'mc', q: 'How many pages ___ so far?', o: ['have you read', 'have you been reading', 'has you read', 'are you reading'], a: 0, ex: '„How many?” întreabă despre rezultat → Simple: have you read.' },
        { t: 'tf', q: 'Read the text. “We have built a small wooden fence” shows a finished result.', vis: 'schoolGarden', a: true, ex: 'Adevărat: gardul este gata – rezultat → Present Perfect Simple.' },
        { t: 'mc', q: 'Read the text. Which tense does Mara use to say how long the class has worked on the garden?', vis: 'schoolGarden', o: ['Present Perfect Continuous: has been working', 'Present Perfect Simple: has worked', 'Past Simple: worked', 'Present Simple: works'], a: 0, ex: '„Our class has been working on a school garden since March.” – durată → Continuous.' },
        { t: 'mc', q: 'Read the text. Which phrase describes a finished action with a result now?', vis: 'schoolGarden', o: ['She has already sent them to the local newspaper.', 'he has been carrying buckets of water', 'I have been writing a garden diary', 'Our class has been working on a school garden'], a: 0, ex: 'Fotografiile au fost deja trimise: acțiune terminată → Simple. Celelalte arată durata → Continuous.' },
        { t: 'order', q: 'Put the words in order:', items: ['Mara', 'has been', 'looking after', 'the sunflowers', 'since March.'], ex: 'Subiect + has been + -ing + complement + since…' },
      ],
    },
  ],
};

export const ENGLISH = {
  domain: 'engleza',
  milestone: '2026-12',
  areas: [SIMPLE, CONTINUOUS],
  final: {
    id: 'engfinal',
    title: 'Marele Test',
    emoji: '🏆',
    color: '#f472b6',
    tagline: 'Întrebări din ambele lecții de engleză',
    count: 15,
  },
  reader: 'engreader',
  badges: {
    engreader: { icon: '📕', name: 'Cititor în engleză', desc: 'Ai citit toate lecțiile de engleză' },
    ppsimple: { icon: '✅', name: 'Maestrul rezultatelor', desc: 'Ai terminat zona Present Perfect Simple' },
    ppcontinuous: { icon: '⏳', name: 'Maestrul duratei', desc: 'Ai terminat zona Present Perfect Continuous' },
    engfinal: { icon: '🇬🇧', name: 'Campion la engleză', desc: 'Ai trecut Marele Test de engleză' },
  },
  credits: 'Imagini: autori de pe Wikimedia Commons (vezi sursa sub fiecare imagine). Desenele și textul de lectură sunt realizate pentru acest joc.',
};
