import type { Bilingual, Lang } from './parts'
import { BRANDS, type BrandId } from './watches'

const T = (fr: string, en: string): Bilingual => ({ fr, en })

export type CountryId = 'CH' | 'FR' | 'DE' | 'JP'

export interface Country {
  name: Bilingual
  /** Cadrage du globe : latitude, longitude, distance caméra (rayon = 1). */
  view: [number, number, number]
  region: Bilingual
  text: Bilingual
  facts: { v: string; l: Bilingual }[]
}

export const COUNTRIES: Record<CountryId, Country> = {
  CH: {
    name: T('Suisse', 'Switzerland'),
    view: [46.8, 8, 1.24],
    region: T("Genève et l’Arc jurassien", 'Geneva and the Jura Arc'),
    text: T(
      "Au XVIe siècle, Calvin proscrit les bijoux à Genève : les orfèvres se tournent vers la montre, rejoints par des horlogers huguenots chassés de France. Le métier gagne ensuite les vallées du Jura, où les paysans, bloqués par la neige, taillent des pièces l’hiver. Les savoir-faire en mécanique horlogère de l’Arc jurassien, partagés avec la France voisine, sont inscrits au patrimoine immatériel de l’UNESCO depuis 2020.",
      'In the 16th century Calvin banned jewellery in Geneva: goldsmiths turned to watches, joined by Huguenot watchmakers driven out of France. The craft then spread to the Jura valleys, where snowed-in farmers cut parts through the winter. The mechanical watchmaking skills of the Jura Arc, shared with neighbouring France, joined the UNESCO intangible heritage list in 2020.',
    ),
    facts: [
      { v: '1601', l: T('première corporation des horlogers, à Genève', 'first watchmakers’ guild, in Geneva') },
      { v: '1886', l: T('création du Poinçon de Genève', 'Geneva Seal created') },
      { v: '60 %', l: T('de valeur suisse exigée pour le label Swiss made', 'Swiss value required for the Swiss made label') },
    ],
  },
  FR: {
    name: T('France', 'France'),
    view: [46.8, 2.6, 1.45],
    region: T('Paris', 'Paris'),
    text: T(
      "Paris est au XVIIIe siècle la capitale des arts et des sciences du temps. L’île de la Cité abrite les ateliers des horlogers du roi ; Breguet s’y installe en 1775. Un siècle plus tard, rue de la Paix, Cartier fait de la montre-bracelet un objet de style. La production, elle, s’est concentrée à Besançon puis en Suisse.",
      'In the 18th century Paris was the capital of the arts and sciences of time. The Île de la Cité housed the king’s watchmakers; Breguet set up there in 1775. A century later, on rue de la Paix, Cartier turned the wristwatch into an object of style. Production itself gathered in Besançon, then Switzerland.',
    ),
    facts: [
      { v: '1775', l: T("Breguet ouvre quai de l’Horloge", 'Breguet opens on the Quai de l’Horloge') },
      { v: '1801', l: T('brevet du tourbillon', 'tourbillon patent') },
      { v: '1904', l: T('Cartier dessine la montre de Santos-Dumont', 'Cartier designs Santos-Dumont’s watch') },
    ],
  },
  DE: {
    name: T('Allemagne', 'Germany'),
    view: [51, 10.8, 1.42],
    region: T('Glashütte, Saxe', 'Glashütte, Saxony'),
    text: T(
      "Glashütte est une petite ville minière ruinée, au sud de Dresde, quand Ferdinand Adolph Lange y forme quinze apprentis en 1845 avec un prêt de l’État saxon. La ville entière devient horlogère. Bombardée le dernier jour de la guerre puis nationalisée par la RDA, elle renaît après 1990. Son nom est aujourd’hui protégé : une montre Glashütte doit y réaliser au moins la moitié de la valeur de son mouvement.",
      'Glashütte was an impoverished mining town south of Dresden when Ferdinand Adolph Lange trained fifteen apprentices there in 1845 with a loan from the Saxon state. The whole town became watchmakers. Bombed on the last day of the war, then nationalised by the GDR, it was reborn after 1990. Its name is now protected: a Glashütte watch must have at least half of its movement value created there.',
    ),
    facts: [
      { v: '15', l: T('apprentis au départ, en 1845', 'apprentices at the start, in 1845') },
      { v: '3/4', l: T('la platine trois-quarts, signature locale', 'the three-quarter plate, a local signature') },
      { v: '1990', l: T('renaissance après la réunification', 'rebirth after reunification') },
    ],
  },
  JP: {
    name: T('Japon', 'Japan'),
    view: [37.2, 138.2, 1.75],
    region: T('Nagano et Iwate', 'Nagano and Iwate'),
    text: T(
      "Le Japon a longtemps divisé le jour en heures inégales, qui s’allongeaient l’été. Il adopte l’heure occidentale en 1873 ; huit ans plus tard, Kintarō Hattori ouvre sa boutique à Tokyo. Grand Seiko naît en 1960 près du lac Suwa, avec l’ambition de rivaliser avec la Suisse. Deux ateliers se partagent la production : Shinshu, dans les Alpes japonaises, pour le Spring Drive et le quartz, et Shizukuishi, au nord, pour les mouvements mécaniques.",
      'Japan long divided the day into unequal hours that stretched in summer. It adopted Western time in 1873; eight years later Kintarō Hattori opened his shop in Tokyo. Grand Seiko was born in 1960 near Lake Suwa, aiming to rival Switzerland. Two studios share production: Shinshu, in the Japanese Alps, for Spring Drive and quartz, and Shizukuishi, in the north, for mechanical movements.',
    ),
    facts: [
      { v: '1873', l: T("passage à l’heure occidentale", 'switch to Western time') },
      { v: '1969', l: T('Seiko Astron, première montre-bracelet à quartz vendue', 'Seiko Astron, first quartz wristwatch sold') },
      { v: '±1 s', l: T('par jour pour un Spring Drive', 'per day for Spring Drive') },
    ],
  },
}

export interface House {
  country: CountryId
  coords: [number, number]
  founder: { name: string; life: string; role: Bilingual; bio: Bilingual }
  /** Phrase qui résume la maison. */
  line: Bilingual
  story: Bilingual
  place: Bilingual
  timeline: [number, Bilingual][]
}

export const HOUSES: Record<BrandId, House> = {
  rolex: {
    country: 'CH',
    coords: [46.2, 6.14],
    founder: {
      name: 'Hans Wilsdorf',
      life: '1881 – 1960',
      role: T('Fondateur', 'Founder'),
      bio: T(
        "Né à Kulmbach, en Bavière, orphelin à douze ans, il apprend le commerce des montres à La Chaux-de-Fonds. À 24 ans, il fonde sa société à Londres avec Alfred Davis. Il croit à la montre-bracelet quand tout le monde la juge fragile et féminine. Sans enfant, il lègue Rolex à la fondation qui porte son nom et en est toujours propriétaire.",
        'Born in Kulmbach, Bavaria, orphaned at twelve, he learned the watch trade in La Chaux-de-Fonds. At 24 he founded his company in London with Alfred Davis. He believed in the wristwatch when everyone thought it fragile and feminine. Childless, he left Rolex to the foundation that bears his name and still owns it.',
      ),
    },
    line: T('La montre-bracelet devenue instrument fiable.', 'The wristwatch turned into a dependable instrument.'),
    story: T(
      "Wilsdorf cherche un nom court, prononçable dans toutes les langues et lisible sur un cadran : ce sera Rolex, déposé en 1908. Il obtient en 1914 un certificat de l’observatoire de Kew, jusque-là réservé aux chronomètres de marine. Suivent la boîte étanche Oyster en 1926, puis le rotor Perpetual en 1931 : étanchéité, précision et remontage automatique, les trois piliers de la montre moderne.",
      'Wilsdorf wanted a short name, pronounceable in any language and legible on a dial: Rolex, registered in 1908. In 1914 he obtained a Kew Observatory certificate, until then reserved for marine chronometers. The waterproof Oyster case followed in 1926, then the Perpetual rotor in 1931: water resistance, accuracy and self-winding, the three pillars of the modern watch.',
    ),
    place: T(
      "Installée à Genève après la Première Guerre mondiale pour échapper aux taxes britanniques sur l’or et l’argent, la marque fabrique ses mouvements à Bienne et assemble ses montres aux Acacias.",
      'Settled in Geneva after the First World War to escape British duties on gold and silver, the brand makes its movements in Biel and assembles its watches in Les Acacias.',
    ),
    timeline: [
      [1905, T('Wilsdorf & Davis ouvre à Londres', 'Wilsdorf & Davis opens in London')],
      [1908, T('Dépôt du nom Rolex', 'The Rolex name is registered')],
      [1926, T('Boîte étanche Oyster', 'Waterproof Oyster case')],
      [1931, T('Rotor Perpetual', 'Perpetual rotor')],
      [1953, T("Everest, et naissance de l’Explorer et de la Submariner", 'Everest, and birth of the Explorer and Submariner')],
      [1960, T('Mort de Wilsdorf, la fondation prend le relais', 'Wilsdorf dies, the foundation takes over')],
    ],
  },
  patek: {
    country: 'CH',
    coords: [46.23, 6.1],
    founder: {
      name: 'Antoine Norbert de Patek',
      life: '1812 – 1877',
      role: T('Cofondateur, avec Adrien Philippe', 'Co-founder, with Adrien Philippe'),
      bio: T(
        "Officier de cavalerie polonais exilé après l’insurrection de 1830, il s’établit à Genève et s’associe à l’horloger François Czapek en 1839. À Paris, en 1844, il découvre la montre à remontage sans clé d’un jeune Français, Adrien Philippe, et l’engage. Le nom Patek, Philippe & Cie est adopté en 1851.",
        'A Polish cavalry officer exiled after the 1830 uprising, he settled in Geneva and partnered with watchmaker François Czapek in 1839. In Paris in 1844 he discovered the keyless watch of a young Frenchman, Adrien Philippe, and hired him. The name Patek, Philippe & Cie was adopted in 1851.',
      ),
    },
    line: T('La grande complication, transmise de génération en génération.', 'Grand complications, handed down the generations.'),
    story: T(
      "La reine Victoria achète une Patek à l’Exposition universelle de Londres en 1851. La maison crée en 1868 l’une des premières montres-bracelets suisses, pour la comtesse Koscowicz, puis la première montre-bracelet à quantième perpétuel en 1925. En 1932, en pleine crise, les frères Stern, ses fournisseurs de cadrans, la rachètent. Leur famille la dirige toujours.",
      'Queen Victoria bought a Patek at London’s Great Exhibition in 1851. In 1868 the house made one of the first Swiss wristwatches, for Countess Koscowicz, then the first perpetual-calendar wristwatch in 1925. In 1932, amid the Depression, its dial suppliers, the Stern brothers, bought it. Their family still runs it.',
    ),
    place: T("La manufacture est à Plan-les-Ouates, dans la banlieue de Genève. Le musée Patek Philippe, en ville, retrace cinq siècles d’horlogerie.", 'The manufacture is in Plan-les-Ouates, on the outskirts of Geneva. The Patek Philippe Museum in town covers five centuries of watchmaking.'),
    timeline: [
      [1839, T('Patek, Czapek & Cie à Genève', 'Patek, Czapek & Cie in Geneva')],
      [1845, T('Adrien Philippe rejoint la maison', 'Adrien Philippe joins')],
      [1932, T('La famille Stern reprend la maison ; première Calatrava', 'The Stern family takes over; first Calatrava')],
      [1933, T('Supercomplication livrée au banquier Henry Graves', 'Supercomplication delivered to banker Henry Graves')],
      [1976, T('Nautilus', 'Nautilus')],
      [2009, T('Le Poinçon Patek Philippe remplace celui de Genève', 'The Patek Philippe Seal replaces the Geneva Seal')],
    ],
  },
  ap: {
    country: 'CH',
    coords: [46.585, 6.213],
    founder: {
      name: 'Jules Louis Audemars',
      life: '1851 – 1918',
      role: T('Cofondateur, avec Edward Auguste Piguet', 'Co-founder, with Edward Auguste Piguet'),
      bio: T(
        "Deux amis d’enfance de la vallée de Joux, tous deux fils de familles horlogères. Jules Audemars conçoit les mouvements, Edward Piguet (1853 – 1919) règle les montres et les vend. Ils s’associent en 1875 et créent leur société au début des années 1880.",
        'Two childhood friends from the Vallée de Joux, both from watchmaking families. Jules Audemars designed the movements, Edward Piguet (1853 – 1919) regulated and sold the watches. They joined forces in 1875 and incorporated in the early 1880s.',
      ),
    },
    line: T("Restée au village et dans la famille depuis 1875.", 'Still in the village, still in the family since 1875.'),
    story: T(
      "La maison se spécialise dans les complications : répétitions minutes, calendriers, chronographes. En 1972, au bord du gouffre face au quartz, elle ose une montre de sport en acier plus chère qu’une montre en or. La Royal Oak la sauve et invente une catégorie entière.",
      'The house specialised in complications: minute repeaters, calendars, chronographs. In 1972, on the brink because of quartz, it dared a steel sports watch dearer than a gold one. The Royal Oak saved it and invented an entire category.',
    ),
    place: T("Le Brassus, un village d’altitude au bout de la vallée de Joux. Le musée en spirale de verre dessiné par le cabinet BIG y a ouvert en 2020, contre l’atelier d’origine.", 'Le Brassus, a mountain village at the end of the Vallée de Joux. The spiral glass museum by architects BIG opened there in 2020, beside the original workshop.'),
    timeline: [
      [1875, T('Association au Brassus', 'Partnership in Le Brassus')],
      [1892, T('Première montre-bracelet à répétition minutes', 'First minute-repeating wristwatch')],
      [1972, T('Royal Oak', 'Royal Oak')],
      [1986, T('Première montre-bracelet automatique à tourbillon', 'First self-winding tourbillon wristwatch')],
      [1993, T('Royal Oak Offshore', 'Royal Oak Offshore')],
      [2020, T('Musée Atelier au Brassus', 'Musée Atelier in Le Brassus')],
    ],
  },
  vc: {
    country: 'CH',
    coords: [46.17, 6.1],
    founder: {
      name: 'Jean-Marc Vacheron',
      life: '1731 – 1805',
      role: T('Fondateur', 'Founder'),
      bio: T(
        "Fils de tisserand, horloger à 24 ans, il signe le 17 septembre 1755 le contrat de son premier apprenti : c’est l’acte de naissance de la maison. En 1819, son petit-fils s’associe à François Constantin, voyageur infatigable, dont une lettre donnera la devise : « faire mieux si possible, ce qui est toujours possible ».",
        'A weaver’s son and watchmaker at 24, on 17 September 1755 he signed his first apprentice’s contract: the birth certificate of the house. In 1819 his grandson partnered with François Constantin, a tireless traveller whose letter gave the motto: “do better if possible, and that is always possible”.',
      ),
    },
    line: T("La plus ancienne manufacture en activité ininterrompue.", 'The oldest watch manufacture in continuous operation.'),
    story: T(
      "Vacheron Constantin traverse la Révolution, l’Empire et deux guerres sans jamais s’arrêter. Vers 1839, Georges-Auguste Leschot y met au point le pantographe, une machine qui rend les pièces interchangeables et change le métier. La croix de Malte de son emblème reprend la forme d’une pièce de barillet.",
      'Vacheron Constantin lived through the Revolution, the Empire and two wars without ever stopping. Around 1839 Georges-Auguste Leschot developed the pantograph there, a machine that made parts interchangeable and changed the trade. The Maltese cross of its emblem takes the shape of a barrel component.',
    ),
    place: T("Longtemps installée sur l’île, au cœur de Genève, la maison occupe depuis 2004 un bâtiment de Bernard Tschumi à Plan-les-Ouates.", 'Long based on the Île in the heart of Geneva, the house has occupied a Bernard Tschumi building in Plan-les-Ouates since 2004.'),
    timeline: [
      [1755, T("Contrat d’apprentissage signé par Vacheron", 'Vacheron signs an apprenticeship contract')],
      [1819, T('François Constantin devient associé', 'François Constantin becomes partner')],
      [1880, T('La croix de Malte est déposée', 'The Maltese cross is registered')],
      [1977, T('La 222, pour les 222 ans', 'The 222, for 222 years')],
      [2015, T('Référence 57260 : 57 complications', 'Reference 57260: 57 complications')],
    ],
  },
  omega: {
    country: 'CH',
    coords: [47.137, 7.247],
    founder: {
      name: 'Louis Brandt',
      life: '1825 – 1879',
      role: T('Fondateur', 'Founder'),
      bio: T(
        "Il ouvre à 23 ans un comptoir d’établissage à La Chaux-de-Fonds : il assemble des montres à partir de pièces fabriquées dans les fermes voisines, puis part les vendre à travers l’Europe. Ses fils Louis-Paul et César choisissent l’usine et s’installent à Bienne en 1880.",
        'At 23 he opened an assembly workshop in La Chaux-de-Fonds: he built watches from parts made on nearby farms, then travelled Europe to sell them. His sons Louis-Paul and César chose the factory and moved to Biel in 1880.',
      ),
    },
    line: T('Le chronométrage, des stades à la Lune.', 'Timekeeping, from the stadium to the Moon.'),
    story: T(
      "En 1894, la maison sort un calibre si réussi, dont chaque pièce se remplace sans retouche, qu’on le nomme Omega : le dernier mot en horlogerie. La marque en prendra le nom. Elle chronomètre les Jeux olympiques dès 1932, équipe les astronautes de la NASA et industrialise en 1999 l’échappement Co-Axial de George Daniels.",
      'In 1894 the firm launched a calibre so successful, with every part replaceable without adjustment, that it was named Omega: the last word in watchmaking. The brand took its name. It has timed the Olympics since 1932, equipped NASA astronauts and in 1999 industrialised George Daniels’ Co-Axial escapement.',
    ),
    place: T("Bienne, ville bilingue au pied du Jura, est la capitale industrielle de l’horlogerie suisse. Omega y a son usine et son musée.", 'Biel/Bienne, a bilingual town at the foot of the Jura, is the industrial capital of Swiss watchmaking. Omega has its factory and museum there.'),
    timeline: [
      [1848, T('Atelier à La Chaux-de-Fonds', 'Workshop in La Chaux-de-Fonds')],
      [1894, T('Calibre Omega', 'The Omega calibre')],
      [1932, T('Chronométreur des Jeux de Los Angeles', 'Timekeeper of the Los Angeles Games')],
      [1957, T('Speedmaster', 'Speedmaster')],
      [1969, T('Première montre portée sur la Lune', 'First watch worn on the Moon')],
      [1999, T('Échappement Co-Axial', 'Co-Axial escapement')],
    ],
  },
  tudor: {
    country: 'CH',
    coords: [46.18, 6.17],
    founder: {
      name: 'Hans Wilsdorf',
      life: '1881 – 1960',
      role: T('Fondateur, également de Rolex', 'Founder, also of Rolex'),
      bio: T(
        "Le fondateur de Rolex veut proposer une montre moins chère, sans rien céder sur la fiabilité. Il fait déposer « The Tudor » en 1926 et crée la société Montres Tudor SA en 1946. La marque emprunte alors à Rolex la boîte étanche et le rotor.",
        'The founder of Rolex wanted to offer a more affordable watch with no compromise on reliability. He had “The Tudor” registered in 1926 and created Montres Tudor SA in 1946. The brand then borrowed Rolex’s waterproof case and rotor.',
      ),
    },
    line: T("L’outil robuste, à prix raisonnable.", 'The rugged tool at a sensible price.'),
    story: T(
      "La rose des Tudor, puis le bouclier, signent des montres d’usage : l’expédition britannique au Groenland en 1952, la Marine nationale française dans les années 1960 et 1970. La marque revient au premier plan avec la Black Bay en 2012 et ses propres calibres dès 2015.",
      'The Tudor rose, then the shield, marked working watches: the British North Greenland Expedition of 1952, the French Navy in the 1960s and 70s. The brand returned to the fore with the Black Bay in 2012 and its own calibres from 2015.',
    ),
    place: T("Le siège est à Genève, à côté de Rolex. Depuis 2023, la manufacture se trouve au Locle, à côté de Kenissi, qui fabrique ses mouvements.", 'Headquarters are in Geneva, next to Rolex. Since 2023 the manufacture has been in Le Locle, next to Kenissi, which makes its movements.'),
    timeline: [
      [1926, T('Dépôt du nom The Tudor', 'The Tudor name is registered')],
      [1954, T('Première montre de plongée, réf. 7922', 'First dive watch, ref. 7922')],
      [1969, T('Aiguilles « snowflake »', 'Snowflake hands')],
      [2012, T('Black Bay et Pelagos', 'Black Bay and Pelagos')],
      [2015, T('Premier calibre maison', 'First in-house calibre')],
    ],
  },
  iwc: {
    country: 'CH',
    coords: [47.697, 8.635],
    founder: {
      name: 'Florentine Ariosto Jones',
      life: '1841 – 1916',
      role: T('Fondateur', 'Founder'),
      bio: T(
        "Horloger de Boston, vétéran de la guerre de Sécession, il a une idée : réunir les machines américaines et la main-d'œuvre suisse. En 1868, il traverse l’Atlantique et fonde l’International Watch Company. Les droits de douane ruinent son projet, il rentre aux États-Unis en 1876. L’usine, elle, reste.",
        'A Boston watchmaker and Civil War veteran, he had an idea: combine American machinery with Swiss craftsmen. In 1868 he crossed the Atlantic and founded the International Watch Company. Customs duties ruined the plan and he returned to the US in 1876. The factory stayed.',
      ),
    },
    line: T("L’ingénierie, sur les bords du Rhin.", 'Engineering on the banks of the Rhine.'),
    story: T(
      "Reprise par l’industriel Rauschenbach, dont une fille épouse Carl Jung, IWC cultive un esprit d’ingénieur. Albert Pellaton y invente en 1950 un remontage automatique à cliquets, Kurt Klaus un quantième perpétuel programmable par la seule couronne en 1985.",
      'Taken over by the industrialist Rauschenbach, whose daughter married Carl Jung, IWC grew an engineer’s mind. Albert Pellaton invented a pawl-winding automatic system there in 1950, Kurt Klaus a perpetual calendar set by the crown alone in 1985.',
    ),
    place: T("Schaffhouse est la seule grande ville horlogère de Suisse orientale. Jones l’a choisie pour l’énergie hydraulique du Rhin, tout près des chutes.", 'Schaffhausen is the only major watchmaking town in eastern Switzerland. Jones chose it for the Rhine’s water power, close to the falls.'),
    timeline: [
      [1868, T('Fondation par F. A. Jones', 'Founded by F. A. Jones')],
      [1936, T('Première montre d’aviateur', 'First pilot’s watch')],
      [1939, T('Portugieser', 'Portugieser')],
      [1948, T('Mark 11 pour la Royal Air Force', 'Mark 11 for the Royal Air Force')],
      [1985, T('Da Vinci à quantième perpétuel', 'Da Vinci perpetual calendar')],
    ],
  },
  breitling: {
    country: 'CH',
    coords: [47.193, 7.396],
    founder: {
      name: 'Léon Breitling',
      life: '1860 – 1914',
      role: T('Fondateur', 'Founder'),
      bio: T(
        "À 24 ans, il ouvre un atelier à Saint-Imier et se consacre au chronographe, pour l’industrie, la science et le sport. Son fils Gaston ajoute en 1915 un poussoir séparé de la couronne ; son petit-fils Willy un second en 1934. Le chronographe moderne est né de ces deux gestes.",
        'At 24 he opened a workshop in Saint-Imier devoted to chronographs for industry, science and sport. His son Gaston added a pusher separate from the crown in 1915; his grandson Willy a second one in 1934. Those two moves created the modern chronograph.',
      ),
    },
    line: T('Le chronographe des cockpits.', 'The chronograph of the cockpit.'),
    story: T(
      "Dans les années 1930, Breitling fournit des chronographes de bord aux avions, dont ceux de la Royal Air Force. Le Navitimer, en 1952, met un calculateur de vol au poignet. La marque participe en 1969 au premier chronographe automatique avec Heuer, Hamilton-Büren et Dubois-Dépraz.",
      'In the 1930s Breitling supplied onboard aircraft chronographs, including to the Royal Air Force. The Navitimer of 1952 put a flight computer on the wrist. In 1969 the brand took part in the first automatic chronograph with Heuer, Hamilton-Büren and Dubois-Dépraz.',
    ),
    place: T("Ernest Schneider, pilote et industriel, rachète la marque en 1979 et l’installe à Granges, à deux pas d’un aérodrome. Les calibres naissent à La Chaux-de-Fonds.", 'Ernest Schneider, a pilot and industrialist, bought the brand in 1979 and moved it to Grenchen, next to an airfield. The calibres are made in La Chaux-de-Fonds.'),
    timeline: [
      [1884, T('Atelier à Saint-Imier', 'Workshop in Saint-Imier')],
      [1934, T('Second poussoir de chronographe', 'Second chronograph pusher')],
      [1952, T('Navitimer', 'Navitimer')],
      [1969, T('Calibre 11, chronographe automatique', 'Calibre 11, automatic chronograph')],
      [2009, T('Calibre maison B01', 'In-house calibre B01')],
    ],
  },
  zenith: {
    country: 'CH',
    coords: [47.058, 6.75],
    founder: {
      name: 'Georges Favre-Jacot',
      life: '1843 – 1917',
      role: T('Fondateur', 'Founder'),
      bio: T(
        "Il a 22 ans quand il réunit au Locle, sous un même toit, des métiers jusque-là dispersés de ferme en ferme. L’idée de manufacture intégrée est née. Bâtisseur, il commande sa villa à un jeune architecte local, le futur Le Corbusier.",
        'He was 22 when he gathered under one roof in Le Locle trades until then scattered from farm to farm. The integrated manufacture was born. A builder at heart, he commissioned his villa from a young local architect, the future Le Corbusier.',
      ),
    },
    line: T('La haute fréquence, sauvée par un homme dans un grenier.', 'High frequency, saved by one man in an attic.'),
    story: T(
      "Zenith collectionne les prix d’observatoire et dévoile en janvier 1969 l’El Primero, chronographe automatique battant à 36 000 alternances. En 1975, ses propriétaires américains ordonnent de jeter l’outillage. Le contremaître Charles Vermot désobéit et cache presses, cames et plans dans un grenier muré. Neuf ans plus tard, la production peut reprendre.",
      'Zenith collected observatory prizes and in January 1969 unveiled the El Primero, an automatic chronograph beating at 36,000 vibrations. In 1975 its American owners ordered the tooling scrapped. Foreman Charles Vermot disobeyed and hid presses, cams and plans in a walled-up attic. Nine years later production could resume.',
    ),
    place: T("Le Locle et sa voisine La Chaux-de-Fonds, bâties pour l’horlogerie avec leurs rangées d’ateliers bien exposés, sont inscrites au patrimoine mondial de l’UNESCO depuis 2009.", 'Le Locle and neighbouring La Chaux-de-Fonds, built for watchmaking with their rows of sunlit workshops, have been UNESCO World Heritage since 2009.'),
    timeline: [
      [1865, T('Manufacture au Locle', 'Manufacture in Le Locle')],
      [1911, T('La société prend le nom Zenith', 'The company takes the name Zenith')],
      [1969, T('El Primero', 'El Primero')],
      [1975, T("Vermot cache l’outillage", 'Vermot hides the tooling')],
      [2017, T('Defy El Primero 21, au centième de seconde', 'Defy El Primero 21, to 1/100th of a second')],
    ],
  },
  jlc: {
    country: 'CH',
    coords: [46.605, 6.232],
    founder: {
      name: 'Antoine LeCoultre',
      life: '1803 – 1881',
      role: T('Fondateur', 'Founder'),
      bio: T(
        "Fils de forgeron, inventeur autodidacte, il fonde son atelier au Sentier après avoir créé une machine à tailler les pignons. En 1844, il invente le Millionomètre, premier instrument à mesurer le micron. La précision de toute l’horlogerie en dépendra.",
        'A blacksmith’s son and self-taught inventor, he founded his workshop in Le Sentier after creating a pinion-cutting machine. In 1844 he invented the Millionomètre, the first instrument to measure a micron. The precision of the whole trade came to depend on it.',
      ),
    },
    line: T("L’horloger des horlogers.", 'The watchmaker’s watchmaker.'),
    story: T(
      "En 1903, le Parisien Edmond Jaeger met au défi les Suisses de fabriquer ses calibres ultra-plats. Jacques-David LeCoultre relève le pari ; leurs noms s’unissent en 1937. La manufacture a créé plus de 1 200 calibres et en a fourni à Patek Philippe, Vacheron Constantin, Audemars Piguet et Cartier.",
      'In 1903 the Parisian Edmond Jaeger challenged the Swiss to make his ultra-thin calibres. Jacques-David LeCoultre took it up; their names joined in 1937. The manufacture has created over 1,200 calibres and supplied Patek Philippe, Vacheron Constantin, Audemars Piguet and Cartier.',
    ),
    place: T("Au Sentier, face au lac de Joux qui gèle l’hiver. Quelque 180 savoir-faire y sont réunis sous un même toit.", 'In Le Sentier, facing Lake Joux, which freezes in winter. Some 180 skills are gathered under one roof.'),
    timeline: [
      [1833, T('Atelier au Sentier', 'Workshop in Le Sentier')],
      [1844, T('Millionomètre', 'Millionomètre')],
      [1907, T('Calibre 145, épais de 1,38 mm', 'Calibre 145, 1.38 mm thick')],
      [1929, T('Calibre 101, un gramme environ', 'Calibre 101, about one gram')],
      [1931, T('Reverso', 'Reverso')],
      [1992, T('Contrôle des 1 000 heures', '1,000-hour control')],
    ],
  },
  lange: {
    country: 'DE',
    coords: [50.85, 13.78],
    founder: {
      name: 'Ferdinand Adolph Lange',
      life: '1815 – 1875',
      role: T('Fondateur', 'Founder'),
      bio: T(
        "Formé auprès de l’horloger de la cour de Dresde, compagnon à Paris et en Suisse, il choisit Glashütte pour sortir la région de la misère. Il y impose le système métrique, invente la platine trois-quarts et sera maire de la ville pendant dix-huit ans.",
        'Trained by the Dresden court clockmaker, a journeyman in Paris and Switzerland, he chose Glashütte to lift the region out of poverty. He introduced the metric system, invented the three-quarter plate and served as mayor for eighteen years.',
      ),
    },
    line: T('Deux naissances, à 145 ans d’écart.', 'Born twice, 145 years apart.'),
    story: T(
      "La manufacture est bombardée le 8 mai 1945, puis expropriée en 1948. Walter Lange, arrière-petit-fils du fondateur, fuit à l’Ouest. Le 7 décembre 1990, un an après la chute du Mur, il refonde la maison à 66 ans avec Günter Blümlein. Quatre montres sont présentées en 1994. Chaque mouvement est assemblé deux fois.",
      'The manufacture was bombed on 8 May 1945, then expropriated in 1948. Walter Lange, the founder’s great-grandson, fled west. On 7 December 1990, a year after the Wall fell, he refounded the house at 66 with Günter Blümlein. Four watches were unveiled in 1994. Each movement is assembled twice.',
    ),
    place: T("Glashütte compte à peine sept mille habitants et une dizaine de marques horlogères, dans une vallée encaissée des monts Métallifères.", 'Glashütte has barely seven thousand people and about ten watch brands, in a narrow valley of the Ore Mountains.'),
    timeline: [
      [1845, T('Lange & Cie à Glashütte', 'Lange & Cie in Glashütte')],
      [1864, T('Platine trois-quarts', 'Three-quarter plate')],
      [1948, T('Expropriation', 'Expropriation')],
      [1990, T('Refondation par Walter Lange', 'Refounded by Walter Lange')],
      [1994, T('Lange 1, Saxonia, Arkade, Tourbillon', 'Lange 1, Saxonia, Arkade, Tourbillon')],
    ],
  },
  gs: {
    country: 'JP',
    coords: [36.11, 137.95],
    founder: {
      name: 'Kintarō Hattori',
      life: '1860 – 1934',
      role: T('Fondateur de Seiko', 'Founder of Seiko'),
      bio: T(
        "Il ouvre à 21 ans une boutique d’horlogerie à Ginza, puis l’usine Seikosha en 1892. Quand le séisme de 1923 détruit l’usine et 1 500 montres confiées en réparation, il les remplace toutes par des neuves. Son mot d’ordre : « toujours un pas d’avance ».",
        'At 21 he opened a clock shop in Ginza, then the Seikosha factory in 1892. When the 1923 earthquake destroyed the factory and 1,500 watches left for repair, he replaced every one with a new watch. His motto: “always one step ahead of the rest”.',
      ),
    },
    line: T('La lumière et l’ombre, polies à la main.', 'Light and shadow, polished by hand.'),
    story: T(
      "En 1960, les équipes de Suwa reçoivent une consigne : créer la meilleure montre du monde. En 1967, Taro Tanaka fixe une « grammaire du design », faite de plans nets et de surfaces sans distorsion. Le polissage Zaratsu en est l’outil. Grand Seiko devient une marque indépendante en 2017.",
      'In 1960 the Suwa teams were given one brief: make the best watch in the world. In 1967 Taro Tanaka set a “grammar of design” of crisp planes and distortion-free surfaces. Zaratsu polishing is its tool. Grand Seiko became an independent brand in 2017.',
    ),
    place: T("L’atelier Shinshu, à Shiojiri, regarde les monts Hotaka enneigés, qui ont inspiré le cadran Snowflake. Les mouvements mécaniques sont assemblés à Shizukuishi, face au mont Iwate.", 'The Shinshu studio in Shiojiri looks out on the snowy Hotaka mountains that inspired the Snowflake dial. Mechanical movements are assembled in Shizukuishi, facing Mount Iwate.'),
    timeline: [
      [1881, T('K. Hattori ouvre à Tokyo', 'K. Hattori opens in Tokyo')],
      [1960, T('Première Grand Seiko', 'First Grand Seiko')],
      [1967, T('44GS et grammaire du design', '44GS and the grammar of design')],
      [1999, T('Spring Drive', 'Spring Drive')],
      [2017, T('Marque indépendante', 'Independent brand')],
    ],
  },
  blancpain: {
    country: 'CH',
    coords: [46.58, 6.2],
    founder: {
      name: 'Jehan-Jacques Blancpain',
      life: 'v. 1693 – XVIIIe s.',
      role: T('Fondateur', 'Founder'),
      bio: T(
        "Paysan et maître d’école à Villeret, dans le Jura bernois, il s’inscrit comme horloger en 1735 et installe son établi à l’étage de sa ferme. On ne connaît aucun portrait authentifié de lui.",
        'A farmer and schoolmaster in Villeret, in the Bernese Jura, he registered as a watchmaker in 1735 and set up his bench on the upper floor of his farm. No authenticated portrait of him is known.',
      ),
    },
    line: T("Jamais de quartz.", 'Never quartz.'),
    story: T(
      "La famille Blancpain dirige la maison pendant près de deux siècles. En 1933, Betty Fiechter la rachète et devient l’une des premières femmes à la tête d’une marque horlogère ; son neveu Jean-Jacques créera la Fifty Fathoms. En sommeil dans les années 1970, la marque renaît en 1983 avec Jean-Claude Biver autour d’une promesse : ne jamais faire de quartz.",
      'The Blancpain family ran the house for nearly two centuries. In 1933 Betty Fiechter bought it and became one of the first women to lead a watch brand; her nephew Jean-Jacques created the Fifty Fathoms. Dormant in the 1970s, it was reborn in 1983 under Jean-Claude Biver around one promise: never to make quartz.',
    ),
    place: T("Née à Villeret, la marque travaille aujourd’hui dans la vallée de Joux, dans une ferme du Brassus où les grandes complications sont assemblées par un seul horloger.", 'Born in Villeret, the brand now works in the Vallée de Joux, in a farmhouse in Le Brassus where each grand complication is assembled by a single watchmaker.'),
    timeline: [
      [1735, T('Blancpain inscrit comme horloger à Villeret', 'Blancpain registered as a watchmaker in Villeret')],
      [1933, T('Betty Fiechter reprend la maison', 'Betty Fiechter takes over')],
      [1953, T('Fifty Fathoms', 'Fifty Fathoms')],
      [1983, T('Renaissance au Brassus', 'Rebirth in Le Brassus')],
      [1991, T('1735, six complications au poignet', '1735, six complications on the wrist')],
    ],
  },
  breguet: {
    country: 'FR',
    coords: [48.857, 2.343],
    founder: {
      name: 'Abraham-Louis Breguet',
      life: '1747 – 1823',
      role: T('Fondateur', 'Founder'),
      bio: T(
        "Né à Neuchâtel, formé à Versailles et à Paris, il ouvre à 28 ans sur l’île de la Cité. Marie-Antoinette, Napoléon, Talleyrand et le tsar Alexandre sont ses clients. Menacé sous la Terreur, il se réfugie en Suisse et revient en 1795 la tête pleine d’inventions.",
        'Born in Neuchâtel, trained in Versailles and Paris, he opened at 28 on the Île de la Cité. Marie-Antoinette, Napoleon, Talleyrand and Tsar Alexander were clients. Threatened during the Terror, he took refuge in Switzerland and returned in 1795 with a head full of inventions.',
      ),
    },
    line: T("L’homme qui a inventé la moitié du métier.", 'The man who invented half the trade.'),
    story: T(
      "Montre automatique, ressort-timbre, pare-chute, spiral à courbe terminale, tourbillon : la liste de ses inventions tient lieu de manuel. Il invente aussi une esthétique, avec le cadran guilloché, les chiffres et les aiguilles à pomme évidée. En 1810, il commence pour la reine de Naples, Caroline Murat, la première montre conçue pour le poignet que l’on connaisse.",
      'Self-winding watch, gong spring, shock protection, overcoil hairspring, tourbillon: the list of his inventions reads like a textbook. He also invented a style, with guilloché dials, his numerals and hollow-moon hands. In 1810 he began for Caroline Murat, Queen of Naples, the first known watch designed for the wrist.',
    ),
    place: T("La maison naît quai de l’Horloge, à Paris. La manufacture est aujourd’hui à L’Orient, dans la vallée de Joux ; la boutique-musée est place Vendôme.", 'The house was born on the Quai de l’Horloge in Paris. The manufacture is now in L’Orient, in the Vallée de Joux; the boutique-museum is on Place Vendôme.'),
    timeline: [
      [1775, T("Atelier quai de l’Horloge", 'Workshop on the Quai de l’Horloge')],
      [1783, T('Aiguilles « Breguet » ; commande de la Marie-Antoinette', '“Breguet” hands; Marie-Antoinette watch ordered')],
      [1801, T('Brevet du tourbillon', 'Tourbillon patent')],
      [1810, T('Montre-bracelet pour Caroline Murat', 'Wristwatch for Caroline Murat')],
      [1999, T('Nicolas G. Hayek reprend la maison', 'Nicolas G. Hayek takes over')],
    ],
  },
  cartier: {
    country: 'FR',
    coords: [48.869, 2.331],
    founder: {
      name: 'Louis Cartier',
      life: '1875 – 1942',
      role: T('Petit-fils du fondateur, créateur des montres', 'Founder’s grandson, creator of the watches'),
      bio: T(
        "Son grand-père Louis-François Cartier fonde la joaillerie en 1847. Louis, lui, se passionne pour l’horlogerie : en 1904, son ami l’aviateur Alberto Santos-Dumont se plaint de ne pouvoir lire sa montre de poche en vol. Louis lui dessine une montre-bracelet carrée, à vis apparentes.",
        'His grandfather Louis-François Cartier founded the jeweller in 1847. Louis was passionate about watches: in 1904 his friend, aviator Alberto Santos-Dumont, complained he could not read his pocket watch in flight. Louis designed him a square wristwatch with exposed screws.',
      ),
    },
    line: T('La forme avant tout.', 'Shape above all.'),
    story: T(
      "Santos, Tonneau, Tank, Baignoire, Crash : aucune maison n’a dessiné autant de formes durables. Le vocabulaire reste constant, chiffres romains, chemin de fer, aiguilles bleuies en glaive, cabochon de saphir sur la couronne. Edmond Jaeger puis LeCoultre fournissent longtemps les mouvements.",
      'Santos, Tonneau, Tank, Baignoire, Crash: no house has drawn so many lasting shapes. The vocabulary is constant: Roman numerals, railway track, blued sword hands, a sapphire cabochon on the crown. Edmond Jaeger, then LeCoultre, long supplied the movements.',
    ),
    place: T("Le 13, rue de la Paix, à Paris, est l’adresse historique depuis 1899. Les montres sont fabriquées à La Chaux-de-Fonds, dans une manufacture ouverte en 2001.", '13 rue de la Paix in Paris has been the historic address since 1899. The watches are made in La Chaux-de-Fonds, in a manufacture opened in 2001.'),
    timeline: [
      [1847, T('Louis-François Cartier reprend un atelier', 'Louis-François Cartier takes over a workshop')],
      [1904, T('Montre de Santos-Dumont', 'Santos-Dumont’s watch')],
      [1917, T('Dessin de la Tank', 'The Tank is designed')],
      [1967, T('Crash, à Londres', 'Crash, in London')],
      [2007, T('Ballon Bleu', 'Ballon Bleu')],
    ],
  },
  tag: {
    country: 'CH',
    coords: [47.104, 6.828],
    founder: {
      name: 'Edouard Heuer',
      life: '1840 – 1892',
      role: T('Fondateur', 'Founder'),
      bio: T(
        "Fils de paysan de Saint-Imier, il fonde son atelier à vingt ans. En 1887, il brevète le pignon oscillant, une pièce minuscule qui embraye le chronographe instantanément. Elle équipe encore des millions de mouvements.",
        'A farmer’s son from Saint-Imier, he founded his workshop at twenty. In 1887 he patented the oscillating pinion, a tiny part that engages a chronograph instantly. It is still used in millions of movements.',
      ),
    },
    line: T('Le temps des pilotes de course.', 'Racing drivers’ time.'),
    story: T(
      "Compteurs de bord, chronomètres au centième dès 1916 : Heuer mesure les courses avant de les parrainer. Jack Heuer, arrière-petit-fils du fondateur, crée la Carrera et la Monaco, et fait de Jo Siffert le premier pilote sponsorisé par un horloger. TAG rachète la maison en 1985 et lui donne son nom actuel.",
      'Dashboard timers, stopwatches to 1/100th of a second from 1916: Heuer timed races before sponsoring them. Jack Heuer, the founder’s great-grandson, created the Carrera and the Monaco and made Jo Siffert the first driver sponsored by a watchmaker. TAG bought the house in 1985 and gave it its current name.',
    ),
    place: T("La Chaux-de-Fonds, ville reconstruite en damier après l’incendie de 1794, que Marx décrivait comme une seule « ville-manufacture ».", 'La Chaux-de-Fonds, rebuilt on a grid after the fire of 1794, which Marx described as one single “factory-town”.'),
    timeline: [
      [1860, T('Atelier à Saint-Imier', 'Workshop in Saint-Imier')],
      [1887, T('Brevet du pignon oscillant', 'Oscillating pinion patent')],
      [1916, T('Mikrograph, au 1/100e de seconde', 'Mikrograph, to 1/100th of a second')],
      [1963, T('Carrera', 'Carrera')],
      [1969, T('Monaco, carrée et étanche', 'Monaco, square and water-resistant')],
      [1985, T('Naissance de TAG Heuer', 'TAG Heuer is born')],
    ],
  },
}

export const HOUSE_IDS = Object.keys(HOUSES) as BrandId[]

const CITY_EN: Record<string, string> = { Genève: 'Geneva', Bienne: 'Biel/Bienne', Schaffhouse: 'Schaffhausen', Granges: 'Grenchen' }

export const cityName = (id: BrandId, lang: Lang) => (lang === 'en' ? (CITY_EN[BRANDS[id].city] ?? BRANDS[id].city) : BRANDS[id].city)

/** Villes horlogères : plusieurs maisons peuvent partager le même repère. */
export interface City {
  key: string
  country: CountryId
  coords: [number, number]
  houses: BrandId[]
}
export const CITIES: City[] = HOUSE_IDS.reduce<City[]>((out, id) => {
  const key = BRANDS[id].city
  const found = out.find((c) => c.key === key)
  if (found) found.houses.push(id)
  else out.push({ key, country: HOUSES[id].country, coords: HOUSES[id].coords, houses: [id] })
  return out
}, [])
