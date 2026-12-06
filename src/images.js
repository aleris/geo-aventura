// High-quality images from Wikimedia Commons (NASA / ESA / ESO, CDC, USDA and other public domain or CC BY / CC BY-SA authors).
// Local copies are bundled in public/img/ so lessons do not depend on Wikimedia hot-linking.
// Run `npm run images` to refresh them; source and attribution links stay on Commons.
import { LOCAL_IMAGES } from './images-local.js';

export const IMAGES = {
  deepField: { file: 'Hubble_ultra_deep_field.jpg', alt: 'Hubble Ultra Deep Field – mii de galaxii', credit: 'NASA, ESA, S. Beckwith (STScI)', emoji: '🌌' },
  bigBang: { file: 'CMB_Timeline300_no_WMAP.jpg', alt: 'Evoluția Universului de la Big Bang până azi', credit: 'NASA / WMAP Science Team', emoji: '💥' },
  milkyWay: { file: 'ESO_-_Milky_Way.jpg', alt: 'Calea Lactee văzută de pe Pământ', credit: 'ESO / S. Brunier (CC BY 4.0)', emoji: '🌠' },
  andromeda: { file: 'Andromeda_Galaxy_(with_h-alpha).jpg', alt: 'Galaxia Andromeda', credit: 'Adam Evans (CC BY 2.0)', emoji: '🌀' },
  nebula: { file: 'Eagle_nebula_pillars.jpg', alt: 'Stâlpii Creației din Nebuloasa Vulturului', credit: 'NASA, ESA, J. Hester & P. Scowen', emoji: '☁️' },
  sun: { file: "The_Sun_by_the_Atmospheric_Imaging_Assembly_of_NASA's_Solar_Dynamics_Observatory_-_20100819.jpg", alt: 'Soarele', credit: 'NASA / SDO (AIA)', emoji: '☀️' },
  mercury: { file: 'Mercury_in_true_color.jpg', alt: 'Planeta Mercur', credit: 'NASA / JHUAPL / Carnegie Institution', emoji: '🪨' },
  venus: { file: 'Venus-real_color.jpg', alt: 'Planeta Venus', credit: 'NASA', emoji: '🟡' },
  earth: { file: 'The_Earth_seen_from_Apollo_17.jpg', alt: 'Pământul fotografiat din Apollo 17 („Blue Marble”)', credit: 'NASA / Apollo 17', emoji: '🌍' },
  mars: { file: 'OSIRIS_Mars_true_color.jpg', alt: 'Planeta Marte', credit: 'ESA / MPS / OSIRIS (CC BY-SA 3.0 IGO)', emoji: '🔴' },
  jupiter: { file: 'Jupiter_and_its_shrunken_Great_Red_Spot.jpg', alt: 'Planeta Jupiter', credit: 'NASA, ESA, A. Simon (GSFC)', emoji: '🟠' },
  saturn: { file: 'Saturn_during_Equinox.jpg', alt: 'Planeta Saturn cu inelele sale', credit: 'NASA / JPL / Space Science Institute', emoji: '🪐' },
  uranus: { file: 'Uranus2.jpg', alt: 'Planeta Uranus', credit: 'NASA / JPL / Voyager 2', emoji: '🔵' },
  neptune: { file: 'Neptune_Full.jpg', alt: 'Planeta Neptun', credit: 'NASA / JPL / Voyager 2', emoji: '🔵' },
  moon: { file: 'FullMoon2010.jpg', alt: 'Luna plină', credit: 'Gregory H. Revera (CC BY-SA 3.0)', emoji: '🌕' },
  comet: { file: 'Comet-Hale-Bopp-29-03-1997_hires_adj.jpg', alt: 'Cometa Hale-Bopp', credit: 'Philipp Salzgeber (CC BY-SA 2.0 AT)', emoji: '☄️' },
  asteroid: { file: 'Eros_-_PIA02923_(color).jpg', alt: 'Asteroidul Eros', credit: 'NASA / JPL / JHUAPL', emoji: '🪨' },
  crater: { file: 'Meteor_Crater_-_Arizona.jpg', alt: 'Craterul Meteor din Arizona', credit: 'USGS / D. Roddy', emoji: '🕳️' },
  earthrise: { file: 'NASA-Apollo8-Dec24-Earthrise.jpg', alt: 'Răsăritul Pământului văzut de pe Lună (Apollo 8)', credit: 'NASA / Bill Anders', emoji: '🌏' },
  geoid: { file: 'Geoids_sm.jpg', alt: 'Geoidul – forma reală a Pământului (exagerată)', credit: 'NASA / ESA GOCE', emoji: '🥔' },
  axialTilt: { file: 'AxialTiltObliquity.png', alt: 'Înclinarea axei Pământului', credit: 'Dna-Dennis (CC BY 3.0)', emoji: '📐' },
  latLong: { file: 'Latitude_and_Longitude_of_the_Earth.svg', alt: 'Latitudinea și longitudinea pe glob', credit: 'Djexplo (CC0)', emoji: '🧭' },
  worldMap: { file: 'Whole_world_-_land_and_oceans_12000.jpg', alt: 'Harta lumii – uscat și oceane (Blue Marble)', credit: 'NASA Earth Observatory', emoji: '🗺️' },
  greenwich: { file: 'Prime_meridian.jpg', alt: 'Linia meridianului de 0° la Greenwich', credit: 'Wikimedia Commons', emoji: '📍' },
  // Biology – December 2026
  microscopePhoto: { file: 'Compound Microscope (cropped).JPG', alt: 'Microscop optic școlar, cu oglindă', credit: 'Acagastya (CC0)', emoji: '🔬' },
  labWork: { file: 'Giulia usa il microscopio.jpg', alt: 'Elevă în halat lucrând la microscop în laboratorul de biologie', credit: 'Silviaelzi (CC BY 4.0)', emoji: '🧑‍🔬' },
  glassware: { file: 'Laboratory Glasswares.jpg', alt: 'Vase de sticlă din laborator: pahare, eprubete, baloane', credit: 'Ajay Kumar Chaurasiya (CC BY-SA 4.0)', emoji: '🧪' },
  magnifier: { file: 'Magnifying glass2.jpg', alt: 'Lupă care mărește un timbru', credit: 'Heptagon (public domain)', emoji: '🔍' },
  parameciumPhoto: { file: 'Paramecium caudatum Ehrenberg, 1833.jpg', alt: 'Parameci (Paramecium caudatum) la microscop', credit: 'Deuterostome (CC BY-SA 3.0)', emoji: '🥿' },
  amoebaPhoto: { file: 'Amoeba proteus with many pseudopodia.jpg', alt: 'Amiba (Amoeba proteus) cu multe pseudopode; se văd nucleul și vacuola contractilă', credit: 'SmallRex (CC BY-SA 4.0)', emoji: '🫧' },
  euglenaPhoto: { file: 'Euglena gracilis Augentierchen 20969.jpg', alt: 'Euglene văzute la microscop, pe ecranul unui calculator', credit: 'Michael KR (CC BY-SA 4.0)', emoji: '🟢' },
  ecoli: { file: 'Escherichia coli (SEM).jpg', alt: 'Bacterii Escherichia coli (bacili) la microscopul electronic', credit: 'CDC / E. Sowers, J. Carr (public domain)', emoji: '🦠' },
  streptococcus: { file: 'Streptococcus pyogenes 01.jpg', alt: 'Streptococi – coci așezați în lanț', credit: 'CDC (public domain)', emoji: '🔗' },
  nostoc: { file: 'Cyanobacteria Nostoc commune.jpg', alt: 'Cianobacterii: colonie de Nostoc', credit: 'Holger Krisp (CC BY 3.0)', emoji: '🟦' },
  lactobacillus: { file: 'Lactobacillus delbrueckii subsp. bulgaricus in yogurt.jpg', alt: 'Bacterii lactice (Lactobacillus) din iaurt, la microscop', credit: 'Bondarev.gal (CC BY 4.0)', emoji: '🥛' },
  herbarium: { file: 'Nepeta cataria herbarium specimen by Joseph Witry.jpg', alt: 'Planșă de ierbar: plantă presată și uscată, cu etichetă', credit: "Musée national d'histoire naturelle Luxembourg (CC BY 4.0)", emoji: '🌿' },
  sweepNet: { file: 'Sweep-net.jpg', alt: 'Fileu entomologic pentru prins insecte', credit: 'Kieren (CC BY 3.0)', emoji: '🦋' },
  insectCollection: { file: 'Insect specimen drawer New Zealand Arthropod Collection.jpg', alt: 'Insectar: colecție de insecte prinse în ace', credit: 'Siobhan Leachman (CC0)', emoji: '🪲' },
  binoculars: { file: 'BINOCULARS.jpg', alt: 'Binoclu', credit: 'BORNTHISWAYMEDIA (CC BY-SA 4.0)', emoji: '🔭' },
  petri: { file: 'Enterobacter cloacae MacConkey colonies 93.jpg', alt: 'Colonii de bacterii crescute într-o placă Petri', credit: 'A doubt (CC BY-SA 4.0)', emoji: '🧫' },

  passportStamps: { file: 'Passport stamps france israel.jpg', alt: 'Ștampile de intrare și ieșire într-un pașaport', credit: 'Evan (CC BY 2.0)', emoji: '🛂' },
  packing: { file: 'Packing for a Family Vacation.jpg', alt: 'Bagaj făcut pentru vacanță: haine și jucării într-o valiză', credit: 'Familydestinationsguide.com (CC BY 2.0)', emoji: '🧳' },
  gardenGirl: { file: 'Young girl planting seedlings in the garden at summer sunny day.jpg', alt: 'Fetiță care plantează flori în grădină', credit: 'Shixart1985 (CC BY 2.0)', emoji: '🌱' },
  runner: { file: 'Runner kneels on the ground after finishing a marathon on a city street in the morning time.jpg', alt: 'Alergător obosit, în genunchi, după un maraton', credit: 'Shixart1985 (CC BY 2.0)', emoji: '🏃' },
};

export function imageUrl(key, width = 900) {
  if (LOCAL_IMAGES[key]) return LOCAL_IMAGES[key];
  const img = IMAGES[key];
  if (!img) return '';
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(img.file)}?width=${width}`;
}

export function commonsPage(key) {
  const img = IMAGES[key];
  return img ? `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(img.file)}` : '';
}
