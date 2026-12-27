import type { Bilingual } from './parts'

const T = (fr: string, en: string): Bilingual => ({ fr, en })

/** Fourchette indicative en euros. `retail` : neuf en boutique ; `market` : modèle arrêté, occasion. */
export interface Price {
  lo: number
  hi: number
  kind: 'retail' | 'market'
}

export interface Story {
  /** Année de naissance de la lignée (différente de l'année de la référence). */
  born: number
  designer: { name: string; role: Bilingual }
  origin: Bilingual
  design: Bilingual
  timeline: [number, Bilingual][]
  variants: { name: string; note: Bilingual }[]
  price: Price
  fact: Bilingual
}

const submariner: Omit<Story, 'price'> = {
  born: 1953,
  designer: { name: 'René-Paul Jeanneret', role: T('Directeur chez Rolex et plongeur amateur', 'Rolex director and amateur diver') },
  origin: T(
    "Au début des années 1950, le scaphandre autonome de Cousteau et Gagnan ouvre la mer à tous. Jeanneret, plongeur lui-même, convainc Rolex de créer une montre pour cet usage, aussi à l’aise sous l’eau qu’à la ville. Les premiers exemplaires sortent en 1953 et sont montrés à Bâle en 1954.",
    'In the early 1950s Cousteau and Gagnan’s aqualung opened the sea to all. Jeanneret, a diver himself, persuaded Rolex to create a watch for it, as much at ease underwater as in town. The first examples were made in 1953 and shown in Basel in 1954.',
  ),
  design: T(
    "Tout part de la lisibilité. On place le zéro de la lunette face à l’aiguille des minutes, et le temps de plongée se lit d’un coup d'œil. Les index sont de tailles et de formes différentes pour rester identifiables dans le noir. L’aiguille des heures à cercle évite toute confusion avec celle des minutes.",
    'Everything starts with legibility. Align the bezel zero with the minute hand and dive time reads at a glance. Markers differ in shape and size so they stay identifiable in the dark. The circled hour hand cannot be mistaken for the minute hand.',
  ),
  timeline: [
    [1953, T('Réf. 6204 et 6205, étanches à 100 m', 'Refs 6204 and 6205, water-resistant to 100 m')],
    [1959, T('Réf. 5512 : apparition du protège-couronne', 'Ref. 5512: crown guards appear')],
    [1969, T('Réf. 1680 : première avec date', 'Ref. 1680: first with a date')],
    [2010, T('Lunette en céramique', 'Ceramic bezel')],
    [2020, T('Boîtier de 41 mm et calibres 3230 et 3235', '41 mm case, calibres 3230 and 3235')],
  ],
  variants: [
    { name: '124060', note: T('Sans date, acier', 'No date, steel') },
    { name: '126610LN', note: T('Date, lunette noire', 'Date, black bezel') },
    { name: '126610LV', note: T('Date, lunette verte', 'Date, green bezel') },
    { name: '126613', note: T('Acier et or jaune', 'Steel and yellow gold') },
    { name: '126618 / 126619', note: T('Or jaune, or gris', 'Yellow gold, white gold') },
  ],
  fact: T('En 1962, Sean Connery en porte une dans le premier James Bond, sur un bracelet trop étroit pour les cornes.', 'In 1962 Sean Connery wore one in the first James Bond film, on a strap too narrow for the lugs.'),
}

const royalOak: Omit<Story, 'price' | 'variants'> = {
  born: 1972,
  designer: { name: 'Gérald Genta', role: T('Designer indépendant genevois', 'Independent designer from Geneva') },
  origin: T(
    "La veille d’un salon de Bâle, le directeur d’Audemars Piguet, Georges Golay, téléphone à Genta : il lui faut pour le lendemain matin une montre en acier jamais vue. Genta la dessine dans la nuit. Présentée en avril 1972 à 3 300 francs suisses, plus chère que bien des montres en or, elle est d’abord jugée absurde.",
    'On the eve of a Basel fair, Audemars Piguet’s head Georges Golay phoned Genta: he needed an unprecedented steel watch by the next morning. Genta drew it overnight. Unveiled in April 1972 at 3,300 Swiss francs, dearer than many gold watches, it was first judged absurd.',
  ),
  design: T(
    "Genta dit s’être inspiré du casque de scaphandrier, vissé sur huit boulons. La lunette octogonale montre ses vis au lieu de les cacher. Le bracelet, qui prolonge le boîtier sans corne, est la pièce la plus difficile à fabriquer : chaque maillon a sa propre taille. Le cadran Tapisserie est gravé sur un tour à guillocher ancien.",
    'Genta said he was inspired by a diver’s helmet screwed down with eight bolts. The octagonal bezel shows its screws instead of hiding them. The bracelet, flowing from the case with no lugs, is the hardest part to make: every link has its own size. The Tapisserie dial is cut on an antique engine-turning lathe.',
  ),
  timeline: [
    [1972, T('Réf. 5402ST, 39 mm, dite Jumbo', 'Ref. 5402ST, 39 mm, the Jumbo')],
    [1976, T('Premier modèle féminin, par Jacqueline Dimier', 'First ladies’ model, by Jacqueline Dimier')],
    [1997, T('Premier chronographe', 'First chronograph')],
    [2012, T('Réf. 15400, 41 mm', 'Ref. 15400, 41 mm')],
    [2022, T('Cinquantenaire et nouveaux calibres', '50th anniversary and new calibres')],
  ],
  fact: T('Le nom vient des HMS Royal Oak, des navires britanniques, eux-mêmes nommés d’après le chêne creux où se cacha Charles II.', 'The name comes from the British warships HMS Royal Oak, themselves named after the hollow oak where Charles II hid.'),
}

export const STORIES: Record<string, Story> = {
  'rolex-submariner-date': { ...submariner, price: { lo: 10500, hi: 12000, kind: 'retail' } },
  'rolex-submariner': { ...submariner, price: { lo: 9500, hi: 10500, kind: 'retail' } },
  'rolex-gmt-master-ii': {
    born: 1955,
    designer: { name: 'Rolex, avec Pan Am', role: T('Conçue avec la compagnie américaine', 'Developed with the American airline') },
    origin: T(
      "Les premiers vols transatlantiques décalent les équipages de cinq heures en une nuit. Pan Am demande à Rolex une montre qui indique deux heures à la fois : celle de l’escale et l’heure de Greenwich, référence de l’aviation.",
      'The first transatlantic flights shifted crews by five hours overnight. Pan Am asked Rolex for a watch showing two times at once: local time and Greenwich time, aviation’s reference.',
    ),
    design: T(
      "Une quatrième aiguille fait un tour en 24 heures et pointe la lunette graduée. Le bicolore a une fonction : rouge pour le jour, bleu pour la nuit. Fabriquer cette lunette en une seule pièce de céramique a demandé des années, car le rouge est très instable à la cuisson.",
      'A fourth hand turns once in 24 hours and points to the graduated bezel. The two colours have a job: red for day, blue for night. Making that bezel in a single piece of ceramic took years, as red is highly unstable when fired.',
    ),
    timeline: [
      [1955, T('Réf. 6542, lunette en bakélite', 'Ref. 6542, Bakelite bezel')],
      [1959, T('Réf. 1675, produite vingt ans', 'Ref. 1675, made for twenty years')],
      [1982, T('GMT-Master II : heure locale réglable seule', 'GMT-Master II: independent local hour')],
      [2014, T('Céramique rouge et bleue, sur or gris', 'Red and blue ceramic, on white gold')],
      [2018, T('Retour en acier, bracelet Jubilé', 'Back in steel, on Jubilee bracelet')],
    ],
    variants: [
      { name: 'BLRO, « Pepsi »', note: T('Lunette rouge et bleue', 'Red and blue bezel') },
      { name: 'BLNR, « Batman »', note: T('Lunette bleue et noire', 'Blue and black bezel') },
      { name: 'VTNR, « Sprite »', note: T('Verte et noire, couronne à gauche', 'Green and black, left-hand crown') },
      { name: 'CHNR, « Root Beer »', note: T('Brune et noire, or Everose', 'Brown and black, Everose gold') },
    ],
    price: { lo: 11000, hi: 12000, kind: 'retail' },
    fact: T('Les surnoms viennent des collectionneurs. Rolex ne les emploie jamais.', 'The nicknames come from collectors. Rolex never uses them.'),
  },
  'rolex-daytona': {
    born: 1963,
    designer: { name: 'Bureau de création Rolex', role: T('Dessin interne', 'In-house design') },
    origin: T(
      "Rolex parraine le circuit de Daytona, en Floride, et lance un chronographe pour ses pilotes. L’échelle tachymétrique passe du cadran à la lunette, où elle se lit mieux. Le succès n’est pas au rendez-vous : pendant vingt ans, les détaillants peinent à s’en défaire.",
      'Rolex sponsored the Daytona track in Florida and launched a chronograph for its drivers. The tachymeter moved from dial to bezel, where it reads better. Success did not follow: for twenty years retailers struggled to sell it.',
    ),
    design: T(
      "Des compteurs de couleur opposée au cadran, trois poussoirs vissés, une lunette qui donne la vitesse moyenne : on lance le chronographe à une borne, on l’arrête au kilomètre suivant, on lit. En 2023, le calibre 4131 et une lunette cerclée de métal affinent le dessin.",
      'Sub-dials in contrasting colour, screw-down pushers, a bezel that gives average speed: start the chronograph at one marker, stop at the next kilometre, read. In 2023 calibre 4131 and a metal-rimmed bezel refined the design.',
    ),
    timeline: [
      [1963, T('Réf. 6239, remontage manuel', 'Ref. 6239, hand-wound')],
      [1988, T('Réf. 16520, automatique sur base Zenith El Primero', 'Ref. 16520, automatic on a Zenith El Primero base')],
      [2000, T('Calibre 4130, entièrement maison', 'Calibre 4130, fully in-house')],
      [2016, T('Lunette en céramique', 'Ceramic bezel')],
      [2023, T('Réf. 126500LN, calibre 4131', 'Ref. 126500LN, calibre 4131')],
    ],
    variants: [
      { name: '126500LN', note: T('Acier, céramique noire', 'Steel, black ceramic') },
      { name: '126518LN', note: T('Or jaune, bracelet Oysterflex', 'Yellow gold, Oysterflex strap') },
      { name: '126506', note: T('Platine, cadran bleu glacier', 'Platinum, ice-blue dial') },
    ],
    price: { lo: 16000, hi: 17500, kind: 'retail' },
    fact: T('Celle de Paul Newman, offerte par sa femme et gravée « Drive carefully, me », a été vendue 17,75 millions de dollars en 2017.', 'Paul Newman’s own, a gift from his wife engraved “Drive carefully, me”, sold for 17.75 million dollars in 2017.'),
  },
  'rolex-datejust-41': {
    born: 1945,
    designer: { name: 'Hans Wilsdorf', role: T('Fondateur de Rolex', 'Founder of Rolex') },
    origin: T(
      "Wilsdorf fête les quarante ans de sa société avec une montre qui réunit tout ce qu’elle a appris : étanche, automatique, certifiée chronomètre. Il y ajoute une première, une date qui change seule dans un guichet à 3 heures.",
      'Wilsdorf marked his company’s fortieth anniversary with a watch combining all it had learned: waterproof, self-winding, chronometer-certified. He added a first: a date changing by itself in a window at 3 o’clock.',
    ),
    design: T(
      "Les cannelures de la lunette servaient à l’origine à la visser avec un outil. Devenues ornement, elles sont aujourd’hui réservées à l’or. Le bracelet Jubilé à cinq rangs est créé pour ce lancement. La loupe sur la date arrive en 1953 ; on raconte que Wilsdorf y pensa pour sa femme, qui lisait mal le quantième.",
      'The bezel’s fluting was originally there to screw it down with a tool. Now an ornament, it is reserved for gold. The five-row Jubilee bracelet was created for the launch. The date magnifier arrived in 1953; the story goes that Wilsdorf thought of it for his wife, who struggled to read the date.',
    ),
    timeline: [
      [1945, T('Réf. 4467, en or', 'Ref. 4467, in gold')],
      [1953, T('Loupe Cyclope', 'Cyclops magnifier')],
      [1957, T('Lady-Datejust', 'Lady-Datejust')],
      [2009, T('Datejust II, 41 mm', 'Datejust II, 41 mm')],
      [2016, T('Datejust 41 et calibre 3235', 'Datejust 41 and calibre 3235')],
    ],
    variants: [
      { name: '126300', note: T('Acier, lunette lisse', 'Steel, smooth bezel') },
      { name: '126334', note: T('Acier, lunette or gris', 'Steel, white gold bezel') },
      { name: '126333 / 126331', note: T('Acier et or jaune ou Everose', 'Steel with yellow or Everose gold') },
    ],
    price: { lo: 10500, hi: 12500, kind: 'retail' },
    fact: T('Winston Churchill reçut le 100 000e chronomètre certifié de Rolex, une Datejust.', 'Winston Churchill was given Rolex’s 100,000th certified chronometer, a Datejust.'),
  },
  'rolex-day-date-40': {
    born: 1956,
    designer: { name: 'Bureau de création Rolex', role: T('Dessin interne', 'In-house design') },
    origin: T(
      "Onze ans après la Datejust, Rolex va plus loin : la première montre-bracelet à écrire le jour de la semaine en toutes lettres. Elle n’existera jamais en acier, seulement en or ou en platine.",
      'Eleven years after the Datejust, Rolex went further: the first wristwatch to spell out the day of the week in full. It would never exist in steel, only gold or platinum.',
    ),
    design: T(
      "Le jour occupe un arc à midi, la date sa place à 3 heures ; les deux disques sautent ensemble à minuit. Le bracelet Président, à maillons demi-ronds et fermoir invisible, est créé pour elle. Le disque des jours existe en vingt-six langues.",
      'The day sits in an arc at noon, the date in its place at 3; both discs jump together at midnight. The President bracelet, with half-round links and concealed clasp, was created for it. The day disc comes in twenty-six languages.',
    ),
    timeline: [
      [1956, T('Réf. 6510 et 6511', 'Refs 6510 and 6511')],
      [1977, T('Changement rapide de la date', 'Quick-set date')],
      [2008, T('Day-Date II, 41 mm', 'Day-Date II, 41 mm')],
      [2015, T('Day-Date 40, calibre 3255', 'Day-Date 40, calibre 3255')],
    ],
    variants: [
      { name: '228238', note: T('Or jaune', 'Yellow gold') },
      { name: '228235', note: T('Or Everose', 'Everose gold') },
      { name: '228239', note: T('Or gris', 'White gold') },
      { name: '228206', note: T('Platine', 'Platinum') },
    ],
    price: { lo: 44000, hi: 50000, kind: 'retail' },
    fact: T('Lyndon B. Johnson en a fait la « montre des présidents ».', 'Lyndon B. Johnson made it the “presidents’ watch”.'),
  },
  'rolex-explorer': {
    born: 1953,
    designer: { name: 'Bureau de création Rolex', role: T("Né des essais en Himalaya", 'Born from Himalayan testing') },
    origin: T(
      "Dès 1933, Rolex équipe des expéditions en altitude et recueille l’avis des alpinistes. Le 29 mai 1953, Edmund Hillary et Tenzing Norgay atteignent le sommet de l’Everest avec une expédition fournie en Oyster Perpetual. L’Explorer paraît la même année.",
      'From 1933 Rolex equipped high-altitude expeditions and collected climbers’ feedback. On 29 May 1953 Edmund Hillary and Tenzing Norgay reached the summit of Everest with an expedition supplied with Oyster Perpetuals. The Explorer appeared the same year.',
    ),
    design: T(
      "Trois chiffres, 3, 6 et 9, un triangle à midi, et rien d’autre : le cerveau privé d’oxygène doit lire l’heure sans réfléchir. Pas de date, pas de lunette tournante. Après des années en 39 mm, elle a retrouvé en 2021 son diamètre d’origine, 36 mm.",
      'Three numerals, 3, 6 and 9, a triangle at noon and nothing else: an oxygen-starved brain must read the time without thinking. No date, no rotating bezel. After years at 39 mm it returned in 2021 to its original 36 mm.',
    ),
    timeline: [
      [1953, T('Premières Explorer', 'First Explorers')],
      [1963, T('Réf. 1016, produite jusqu’en 1989', 'Ref. 1016, made until 1989')],
      [2010, T('39 mm', '39 mm')],
      [2021, T('Retour à 36 mm', 'Back to 36 mm')],
      [2023, T('Version 40 mm', '40 mm version')],
    ],
    variants: [
      { name: '124270', note: T('36 mm, acier', '36 mm, steel') },
      { name: '124273', note: T('36 mm, acier et or jaune', '36 mm, steel and yellow gold') },
      { name: '224270', note: T('40 mm, acier', '40 mm, steel') },
    ],
    price: { lo: 7500, hi: 8500, kind: 'retail' },
    fact: T("Ian Fleming, le créateur de James Bond, portait une Explorer.", 'Ian Fleming, James Bond’s creator, wore an Explorer.'),
  },
  'rolex-explorer-ii': {
    born: 1971,
    designer: { name: 'Bureau de création Rolex', role: T('Dessin interne', 'In-house design') },
    origin: T(
      "Dans une grotte ou une nuit polaire, comment savoir s’il est dix heures du matin ou du soir ? L’Explorer II répond avec une aiguille orange qui fait un tour en 24 heures. Elle vise les spéléologues et les polaires, un public minuscule.",
      'In a cave or a polar night, how do you tell ten in the morning from ten at night? The Explorer II answers with an orange hand that turns once in 24 hours. It was aimed at cavers and polar explorers, a tiny audience.',
    ),
    design: T(
      "La lunette d’acier gravée sur 24 heures ne tourne pas. Depuis les années 1980, l’aiguille se règle séparément et la montre peut suivre un second fuseau. Le cadran blanc, dit Polar, cerne ses index de noir pour rester lisible sur la neige.",
      'The steel bezel engraved with 24 hours is fixed. Since the 1980s the hand sets independently, so the watch can track a second time zone. The white “Polar” dial outlines its markers in black to stay legible against snow.',
    ),
    timeline: [
      [1971, T('Réf. 1655', 'Ref. 1655')],
      [1985, T('Réf. 16550, premier cadran blanc', 'Ref. 16550, first white dial')],
      [2011, T('42 mm, retour de la grande aiguille orange', '42 mm, big orange hand returns')],
      [2021, T('Réf. 226570, calibre 3285', 'Ref. 226570, calibre 3285')],
    ],
    variants: [{ name: '226570', note: T('Cadran blanc ou noir', 'White or black dial') }],
    price: { lo: 9800, hi: 10800, kind: 'retail' },
    fact: T('Les Italiens l’appellent « Freccione », la grande flèche.', 'Italians call it “Freccione”, the big arrow.'),
  },
  'rolex-sea-dweller': {
    born: 1967,
    designer: { name: 'Rolex, avec la Comex', role: T('Développée avec les plongeurs professionnels', 'Developed with professional divers') },
    origin: T(
      "Les plongeurs à saturation vivent des jours entiers sous pression, dans une atmosphère d’hélium. L’atome est si petit qu’il s’infiltre dans les montres ; à la remontée, il se dilate et fait sauter le verre. Rolex, puis la Comex de Marseille, testent la solution : une soupape.",
      'Saturation divers live for days under pressure in a helium atmosphere. The atom is so small it seeps into watches; on ascent it expands and pops the crystal. Rolex, then Marseille’s Comex, tested the solution: a valve.',
    ),
    design: T(
      "À 9 heures, une valve à sens unique laisse sortir l’hélium. Le boîtier, plus épais, tient 1 220 mètres. Pendant cinquante ans, la Sea-Dweller se passe de loupe sur la date ; elle ne l’adopte qu’en 2017, avec un nom écrit en rouge comme sur les premières.",
      'At 9 o’clock a one-way valve lets the helium out. The thicker case withstands 1,220 metres. For fifty years the Sea-Dweller went without a date magnifier; it adopted one only in 2017, with its name in red like the earliest models.',
    ),
    timeline: [
      [1967, T('Réf. 1665, 610 m', 'Ref. 1665, 610 m')],
      [1978, T('Étanche à 1 220 m', 'Water-resistant to 1,220 m')],
      [2008, T('Deepsea, 3 900 m', 'Deepsea, 3,900 m')],
      [2017, T('43 mm pour les 50 ans', '43 mm for the 50th anniversary')],
    ],
    variants: [
      { name: '126600', note: T('Acier', 'Steel') },
      { name: '126603', note: T('Acier et or jaune', 'Steel and yellow gold') },
      { name: '136660', note: T('Deepsea, 3 900 m', 'Deepsea, 3,900 m') },
    ],
    price: { lo: 13500, hi: 14800, kind: 'retail' },
    fact: T('Les premières, avec deux lignes rouges au cadran, sont surnommées « Double Red ».', 'The earliest, with two red lines on the dial, are nicknamed “Double Red”.'),
  },
  'rolex-yacht-master-40': {
    born: 1992,
    designer: { name: 'Bureau de création Rolex', role: T('Dessin interne', 'In-house design') },
    origin: T(
      "Rolex accompagne la voile depuis les années 1950. La Yacht-Master naît en or jaune, comme une cousine élégante de la Submariner, faite pour le pont plutôt que pour le fond.",
      'Rolex has supported sailing since the 1950s. The Yacht-Master was born in yellow gold, an elegant cousin of the Submariner, made for the deck rather than the depths.',
    ),
    design: T(
      "Les chiffres de la lunette sont en relief, polis sur fond mat, et se lisent au toucher. En 2015, elle inaugure l’Oysterflex : des lames de titane et nickel gainées d’élastomère noir, avec de petits coussins qui laissent respirer la peau.",
      'The bezel numerals are raised, polished on a matt ground and readable by touch. In 2015 it introduced the Oysterflex: titanium and nickel blades sheathed in black elastomer, with small cushions that let the skin breathe.',
    ),
    timeline: [
      [1992, T('Réf. 16628, or jaune', 'Ref. 16628, yellow gold')],
      [1999, T('Rolesium : acier et platine', 'Rolesium: steel and platinum')],
      [2015, T('Or Everose et bracelet Oysterflex', 'Everose gold and Oysterflex strap')],
      [2023, T('42 mm en titane', '42 mm in titanium')],
    ],
    variants: [
      { name: '126655', note: T('Or Everose, Oysterflex', 'Everose gold, Oysterflex') },
      { name: '126622', note: T('Acier et platine', 'Steel and platinum') },
      { name: '126621', note: T('Acier et or Everose', 'Steel and Everose gold') },
    ],
    price: { lo: 30000, hi: 36000, kind: 'retail' },
    fact: T('La version titane est née des tests du navigateur olympique Ben Ainslie.', 'The titanium version grew out of testing by Olympic sailor Ben Ainslie.'),
  },
  'rolex-oyster-perpetual-41': {
    born: 1931,
    designer: { name: 'Hans Wilsdorf et Emile Borer', role: T("L’idée et le rotor", 'The idea and the rotor') },
    origin: T(
      "En 1927, la jeune Mercedes Gleitze nage dans la Manche, une Oyster autour du cou. Après plus de dix heures, la montre fonctionne ; Wilsdorf achète la une du Daily Mail pour le raconter. En 1931, Emile Borer ajoute le rotor qui remonte la montre à chaque geste.",
      'In 1927 young Mercedes Gleitze swam in the Channel with an Oyster around her neck. After more than ten hours the watch still ran; Wilsdorf bought the front page of the Daily Mail to say so. In 1931 Emile Borer added the rotor that winds the watch with every gesture.',
    ),
    design: T(
      "C’est la Rolex réduite à l’essentiel : trois aiguilles, une boîte étanche, un mouvement automatique. La couleur fait le reste. Les cadrans laqués vifs de 2020 reprennent les teintes des cadrans Stella des années 1970.",
      'This is Rolex pared to the essentials: three hands, a waterproof case, an automatic movement. Colour does the rest. The bright lacquer dials of 2020 echo the Stella dials of the 1970s.',
    ),
    timeline: [
      [1926, T('Boîte Oyster', 'Oyster case')],
      [1931, T('Rotor Perpetual', 'Perpetual rotor')],
      [2020, T('41 mm et cadrans laqués de couleur', '41 mm and coloured lacquer dials')],
      [2023, T('Cadran Celebration à bulles', 'Celebration bubble dial')],
    ],
    variants: [
      { name: '124300', note: T('41 mm', '41 mm') },
      { name: '126000', note: T('36 mm', '36 mm') },
      { name: '277200', note: T('31 mm', '31 mm') },
    ],
    price: { lo: 6500, hi: 7300, kind: 'retail' },
    fact: T('Le cadran turquoise a été surnommé « Tiffany » par les collectionneurs, sans lien avec le joaillier.', 'Collectors nicknamed the turquoise dial “Tiffany”, though it has no link with the jeweller.'),
  },
  'patek-nautilus-5711': {
    born: 1976,
    designer: { name: 'Gérald Genta', role: T('Designer indépendant genevois', 'Independent designer from Geneva') },
    origin: T(
      "Pendant le salon de Bâle, Genta dîne seul dans un hôtel et aperçoit à une autre table des dirigeants de Patek Philippe. Il demande un crayon et dessine la Nautilus en cinq minutes. Quatre ans après la Royal Oak, il recommence le même coup dans la maison la plus classique de Genève.",
      'During the Basel fair Genta was dining alone in a hotel when he spotted Patek Philippe executives at another table. He asked for a pencil and drew the Nautilus in five minutes. Four years after the Royal Oak he did it again, at Geneva’s most classical house.',
    ),
    design: T(
      "Un hublot de paquebot : la lunette octogonale aux côtés arrondis, et deux « oreilles » qui rappellent les charnières. Le cadran bleu à rainures horizontales s’assombrit vers le bord. Le nom vient du sous-marin de Jules Verne.",
      'A liner’s porthole: an octagonal bezel with rounded sides and two “ears” recalling the hinges. The blue dial with horizontal grooves darkens toward the edge. The name comes from Jules Verne’s submarine.',
    ),
    timeline: [
      [1976, T('Réf. 3700/1A, 42 mm, en acier', 'Ref. 3700/1A, 42 mm, in steel')],
      [2006, T('Réf. 5711/1A pour les 30 ans', 'Ref. 5711/1A for the 30th anniversary')],
      [2021, T('Arrêt de la 5711 ; ultime série au cadran Tiffany', '5711 discontinued; final Tiffany-dial series')],
      [2022, T('Réf. 5811/1G, or gris', 'Ref. 5811/1G, white gold')],
    ],
    variants: [
      { name: '5711/1A', note: T('Acier, arrêtée en 2021', 'Steel, discontinued in 2021') },
      { name: '5811/1G', note: T('Or gris, 41 mm, remplaçante', 'White gold, 41 mm, successor') },
      { name: '5712', note: T('Phases de lune, date, réserve', 'Moon phase, date, reserve') },
      { name: '5980', note: T('Chronographe', 'Chronograph') },
    ],
    price: { lo: 80000, hi: 120000, kind: 'market' },
    fact: T('Publicité de 1976 : « l’une des montres les plus chères du monde est en acier ».', 'The 1976 advert read: “One of the world’s costliest watches is made of steel”.'),
  },
  'patek-aquanaut-5167': {
    born: 1997,
    designer: { name: 'Bureau de création Patek Philippe', role: T('Dessin interne', 'In-house design') },
    origin: T(
      "Patek cherche une clientèle plus jeune à la fin des années 1990. L’Aquanaut reprend l’octogone arrondi de la Nautilus, en plus simple, et ose dans cette maison un bracelet en matière composite.",
      'In the late 1990s Patek sought younger clients. The Aquanaut took the Nautilus’s rounded octagon, simplified it, and dared a composite strap at this most traditional house.',
    ),
    design: T(
      "Un même quadrillage en relief, comme un globe terrestre, court du cadran au bracelet. La matière, baptisée Tropical, résiste au sel et aux ultraviolets.",
      'One raised grid, like a globe, runs from dial to strap. The material, named Tropical, resists salt and ultraviolet light.',
    ),
    timeline: [
      [1997, T('Réf. 5060A', 'Ref. 5060A')],
      [2007, T('Réf. 5167A pour les dix ans', 'Ref. 5167A for the tenth anniversary')],
      [2011, T('Travel Time, réf. 5164A', 'Travel Time, ref. 5164A')],
      [2018, T('Chronographe, réf. 5968A', 'Chronograph, ref. 5968A')],
    ],
    variants: [
      { name: '5167A', note: T('Acier, 40,8 mm', 'Steel, 40.8 mm') },
      { name: '5167R', note: T('Or rose', 'Rose gold') },
      { name: '5168G', note: T('Or gris, 42 mm', 'White gold, 42 mm') },
      { name: '5164', note: T('Second fuseau', 'Second time zone') },
    ],
    price: { lo: 24000, hi: 29000, kind: 'retail' },
    fact: T('Le bracelet se coupe à la taille du client, une seule fois.', 'The strap is cut to the client’s wrist, once only.'),
  },
  'patek-calatrava-6119': {
    born: 1932,
    designer: { name: 'Attribué à David Penney', role: T('Horloger anglais, pour la réf. 96', 'English watchmaker, for ref. 96') },
    origin: T(
      "L’année où les frères Stern reprennent Patek Philippe, en pleine crise, la maison a besoin d’une montre simple à produire. La référence 96 applique le principe du Bauhaus : la fonction dicte la forme. La Calatrava était née, même si le nom ne vient que bien plus tard.",
      'The year the Stern brothers took over Patek Philippe, amid the Depression, the house needed a watch that was simple to make. Reference 96 applied the Bauhaus principle: form follows function. The Calatrava was born, though the name came much later.',
    ),
    design: T(
      "Des cornes qui prolongent la carrure d’un seul trait, un cadran sans rien de trop. La 6119 porte la lunette à clous de Paris, un guillochage de petites pyramides. Son calibre manuel à deux barillets n’a que 2,55 mm d’épaisseur.",
      'Lugs that extend the case in a single line, a dial with nothing superfluous. The 6119 wears the hobnail bezel, a guilloché of tiny pyramids. Its hand-wound twin-barrel calibre is just 2.55 mm thick.',
    ),
    timeline: [
      [1932, T('Réf. 96, 31 mm', 'Ref. 96, 31 mm')],
      [1985, T('Réf. 3919, la « montre du banquier »', 'Ref. 3919, the “banker’s watch”')],
      [2006, T('Réf. 5119', 'Ref. 5119')],
      [2021, T('Réf. 6119, 39 mm, calibre 30-255 PS', 'Ref. 6119, 39 mm, calibre 30-255 PS')],
    ],
    variants: [
      { name: '6119G', note: T('Or gris, cadran anthracite', 'White gold, charcoal dial') },
      { name: '6119R', note: T('Or rose, cadran argenté', 'Rose gold, silvered dial') },
      { name: '5227', note: T('Fond à charnière invisible', 'Invisible-hinge case back') },
    ],
    price: { lo: 30000, hi: 36000, kind: 'retail' },
    fact: T("La croix de Calatrava, emblème d’un ordre de chevalerie espagnol, est la marque de la maison depuis 1887.", 'The Calatrava cross, emblem of a Spanish order of knights, has been the house’s mark since 1887.'),
  },
  'patek-5524-travel-time': {
    born: 2015,
    designer: { name: 'Bureau de création Patek Philippe', role: T('Sous la direction de Thierry Stern', 'Under Thierry Stern') },
    origin: T(
      "Patek et l’aviation ? Dans les années 1930, la maison avait fabriqué quelques montres d’angle horaire, des instruments de navigation pour pilotes. Thierry Stern s’en sert de point de départ. L’accueil est houleux à Bâle ; la liste d’attente, immédiate.",
      'Patek and aviation? In the 1930s the house made a few hour-angle watches, navigation instruments for pilots. Thierry Stern used them as a starting point. The reception in Basel was stormy; the waiting list, immediate.',
    ),
    design: T(
      "Deux aiguilles d’heures, l’une pleine pour l’heure locale, l’autre ajourée pour celle de la maison. Des poussoirs verrouillables à gauche avancent ou reculent d’une heure. Les gros chiffres appliqués sont remplis de matière luminescente.",
      'Two hour hands, one solid for local time, one skeletonised for home. Lockable pushers on the left move it forward or back an hour. The large applied numerals are filled with luminous material.',
    ),
    timeline: [
      [1936, T('Montres d’angle horaire pour pilotes', 'Hour-angle watches for pilots')],
      [2015, T('Réf. 5524G', 'Ref. 5524G')],
      [2018, T('Or rose, et version 37,5 mm', 'Rose gold, and a 37.5 mm version')],
      [2023, T('Chronographe Travel Time, réf. 5924G', 'Travel Time chronograph, ref. 5924G')],
    ],
    variants: [
      { name: '5524G', note: T('Or gris', 'White gold') },
      { name: '5524R', note: T('Or rose, cadran brun', 'Rose gold, brown dial') },
      { name: '7234', note: T('37,5 mm', '37.5 mm') },
    ],
    price: { lo: 48000, hi: 60000, kind: 'retail' },
    fact: T("Les deux boucles du bracelet rappellent les sangles de parachute.", 'The strap’s clevis buckle recalls parachute harnesses.'),
  },
  'ap-royal-oak-15510': {
    ...royalOak,
    variants: [
      { name: '15510ST', note: T('Acier, 41 mm', 'Steel, 41 mm') },
      { name: '16202ST', note: T('Jumbo extra-plate, 39 mm', 'Jumbo extra-thin, 39 mm') },
      { name: '15510OR', note: T('Or rose', 'Rose gold') },
      { name: '15550ST', note: T('37 mm', '37 mm') },
    ],
    price: { lo: 28000, hi: 34000, kind: 'retail' },
  },
  'ap-royal-oak-chrono-26240': {
    ...royalOak,
    timeline: [
      [1972, T('Royal Oak, réf. 5402ST', 'Royal Oak, ref. 5402ST')],
      [1997, T('Premier chronographe, 39 mm', 'First chronograph, 39 mm')],
      [2017, T('Réf. 26331, compteurs contrastés', 'Ref. 26331, contrasting counters')],
      [2022, T('Réf. 26240, calibre flyback 4401', 'Ref. 26240, flyback calibre 4401')],
    ],
    variants: [
      { name: '26240ST', note: T('Acier, 41 mm', 'Steel, 41 mm') },
      { name: '26315ST', note: T('38 mm', '38 mm') },
      { name: '26240OR', note: T('Or rose', 'Rose gold') },
    ],
    price: { lo: 40000, hi: 52000, kind: 'retail' },
    fact: T('Flyback : une seule pression remet le chronographe à zéro et le relance. Les aviateurs en avaient besoin pour enchaîner les étapes.', 'Flyback: one press resets and restarts the chronograph. Aviators needed it to chain legs together.'),
  },
  'ap-royal-oak-offshore': {
    born: 1993,
    designer: { name: 'Emmanuel Gueit', role: T('Designer maison, 22 ans au début du projet', 'In-house designer, 22 when the project began') },
    origin: T(
      "En 1989, on demande au jeune Gueit de rajeunir la Royal Oak. Il l’agrandit jusqu’à 42 mm, à une époque où 36 mm est la norme. Quatre ans d’hésitations plus tard, elle est présentée à Bâle. On raconte que Genta, furieux, fit irruption sur le stand.",
      'In 1989 young Gueit was asked to rejuvenate the Royal Oak. He blew it up to 42 mm at a time when 36 mm was the norm. Four hesitant years later it was shown in Basel. The story goes that a furious Genta stormed the booth.',
    ),
    design: T(
      "Le joint noir, caché sur la Royal Oak, devient visible sous la lunette. Les poussoirs sont gainés de caoutchouc, le cadran passe à la Méga Tapisserie. Depuis 2021, un système à poussoir permet de changer le bracelet sans outil.",
      'The black gasket, hidden on the Royal Oak, shows beneath the bezel. Pushers are clad in rubber, the dial goes Mega Tapisserie. Since 2021 a push system swaps the strap without tools.',
    ),
    timeline: [
      [1993, T('Réf. 25721ST, « The Beast »', 'Ref. 25721ST, “The Beast”')],
      [1999, T('Série avec Arnold Schwarzenegger', 'Series with Arnold Schwarzenegger')],
      [2010, T('Diver, réf. 15703', 'Diver, ref. 15703')],
      [2021, T('Réf. 26420, 43 mm, calibre 4401 ou 4404', 'Ref. 26420, 43 mm, calibre 4401 or 4404')],
    ],
    variants: [
      { name: '26420SO', note: T('Acier et céramique', 'Steel and ceramic') },
      { name: '26238', note: T('42 mm, dans l’esprit de 1993', '42 mm, in the 1993 spirit') },
      { name: '15720ST', note: T('Diver, 42 mm', 'Diver, 42 mm') },
    ],
    price: { lo: 38000, hi: 48000, kind: 'retail' },
    fact: T('Les cent premières ne portent pas le mot Offshore sur le fond : la maison craignait un échec.', 'The first hundred don’t carry the word Offshore on the back: the house feared a flop.'),
  },
  'vc-overseas-4500v': {
    born: 1996,
    designer: { name: 'Vincent Kaufmann et Dino Modolo', role: T('Héritiers de la 222 de Jorg Hysek', 'Heirs to Jorg Hysek’s 222') },
    origin: T(
      "En 1977, pour ses 222 ans, Vacheron confie à Jorg Hysek, 24 ans, une montre de sport à bracelet intégré : la 222, longtemps attribuée à tort à Genta. L’Overseas en reprend l’esprit en 1996 et lui donne le goût du voyage.",
      'In 1977, for its 222nd year, Vacheron asked 24-year-old Jorg Hysek for a sports watch with an integrated bracelet: the 222, long wrongly credited to Genta. The Overseas revived its spirit in 1996 and gave it a taste for travel.',
    ),
    design: T(
      "La lunette à six pans évoque la croix de Malte, comme les maillons du bracelet. Le cadran reçoit plusieurs couches de laque translucide. Acier, cuir et caoutchouc s’échangent en quelques secondes, sans outil.",
      'The six-sided bezel evokes the Maltese cross, as do the bracelet links. The dial gets several coats of translucent lacquer. Steel, leather and rubber swap in seconds, without tools.',
    ),
    timeline: [
      [1977, T('La 222 de Jorg Hysek', 'Jorg Hysek’s 222')],
      [1996, T('Première Overseas', 'First Overseas')],
      [2004, T('Deuxième génération, croix de Malte affirmée', 'Second generation, bolder Maltese cross')],
      [2016, T('Troisième génération, calibre 5100', 'Third generation, calibre 5100')],
    ],
    variants: [
      { name: '4500V', note: T('Date, 41 mm', 'Date, 41 mm') },
      { name: '5500V', note: T('Chronographe', 'Chronograph') },
      { name: '7900V', note: T('Double fuseau', 'Dual time') },
    ],
    price: { lo: 20000, hi: 28000, kind: 'market' },
    fact: T("Le rotor en or porte une rose des vents.", 'The gold rotor carries a compass rose.'),
  },
  'vc-patrimony': {
    born: 2004,
    designer: { name: 'Bureau de création Vacheron Constantin', role: T('D’après un modèle de 1957', 'After a 1957 model') },
    origin: T(
      "La Patrimony part d’une montre de 1957, plate et ronde, retrouvée dans les archives. L’idée est de garder ses proportions et d’enlever tout ce qui peut l’être.",
      'The Patrimony started from a flat, round 1957 watch in the archives. The idea was to keep its proportions and remove everything that could go.',
    ),
    design: T(
      "Le cadran est bombé, donc les aiguilles et les index le sont aussi, courbés à la main. La minuterie est faite de petites perles d’or serties. Le calibre 1400, à remontage manuel, mesure 2,6 mm et porte le Poinçon de Genève.",
      'The dial is domed, so hands and markers are too, curved by hand. The minute track is made of tiny set gold pearls. Hand-wound calibre 1400 measures 2.6 mm and bears the Geneva Seal.',
    ),
    timeline: [
      [1957, T('Le modèle d’origine', 'The original model')],
      [2004, T('Collection Patrimony', 'Patrimony collection')],
      [2024, T('Nouvelle taille de 39 mm, cadran argent vieilli', 'New 39 mm size, aged silver dial')],
    ],
    variants: [
      { name: '81180', note: T('Remontage manuel, 40 mm', 'Hand-wound, 40 mm') },
      { name: '85180', note: T('Automatique, date', 'Automatic, date') },
      { name: '4010U', note: T('Phases de lune, date rétrograde', 'Moon phase, retrograde date') },
    ],
    price: { lo: 22000, hi: 28000, kind: 'retail' },
    fact: T('Le bombé du cadran se devine à peine de face : il se révèle au reflet.', 'The dial’s curve is barely visible head-on: a reflection gives it away.'),
  },
  'omega-speedmaster': {
    born: 1957,
    designer: { name: 'Claude Baillod', role: T('Designer chez Omega', 'Designer at Omega') },
    origin: T(
      "Omega la dessine pour les pilotes automobiles. En 1964, la NASA achète discrètement plusieurs chronographes et les martyrise : 93\u00a0°C, vide, chocs, vibrations. Un seul survit à tout. La Speedmaster est qualifiée le 1er mars 1965, et Omega l’apprend après coup.",
      'Omega designed it for racing drivers. In 1964 NASA quietly bought several chronographs and tortured them: 93 °C, vacuum, shock, vibration. Only one survived everything. The Speedmaster was qualified on 1 March 1965, and Omega found out afterwards.',
    ),
    design: T(
      "C’est le premier chronographe à porter son échelle tachymétrique sur la lunette. Le verre en hésalite, un plastique, ne vole pas en éclats, ce qui compte dans une capsule. Le remontage manuel reste de rigueur : sans gravité, on n’avait aucune certitude sur les rotors.",
      'It was the first chronograph with its tachymeter on the bezel. The hesalite crystal, a plastic, doesn’t shatter, which matters in a capsule. Hand-winding remains the rule: without gravity nobody was sure about rotors.',
    ),
    timeline: [
      [1957, T('Réf. CK 2915, calibre 321', 'Ref. CK 2915, calibre 321')],
      [1965, T('Qualifiée par la NASA', 'Qualified by NASA')],
      [1969, T('Portée sur la Lune par Buzz Aldrin', 'Worn on the Moon by Buzz Aldrin')],
      [1970, T('Chronomètre la correction de trajectoire d’Apollo 13', 'Times Apollo 13’s course correction')],
      [2021, T('Calibre 3861 Master Chronometer', 'Calibre 3861 Master Chronometer')],
    ],
    variants: [
      { name: '310.30…01.001', note: T('Verre hésalite', 'Hesalite crystal') },
      { name: '310.30…01.002', note: T('Verre saphir', 'Sapphire crystal') },
      { name: '310.60…', note: T('Or Canopus, or Moonshine', 'Canopus gold, Moonshine gold') },
    ],
    price: { lo: 7500, hi: 9500, kind: 'retail' },
    fact: T("Neil Armstrong n’avait pas la sienne au poignet : il l’avait laissée dans le module pour remplacer une horloge en panne.", 'Neil Armstrong wasn’t wearing his: he had left it in the module to replace a broken timer.'),
  },
  'omega-seamaster-300m': {
    born: 1993,
    designer: { name: 'Bureau de création Omega', role: T('Dessin interne', 'In-house design') },
    origin: T(
      "La Seamaster descend des montres étanches fournies à l’armée britannique pendant la guerre. La Diver 300M arrive en 1993. Deux ans plus tard, la costumière Lindy Hemming la choisit pour le James Bond de Pierce Brosnan : un officier de la Royal Navy porterait celle-là.",
      'The Seamaster descends from waterproof watches supplied to British forces during the war. The Diver 300M arrived in 1993. Two years later costume designer Lindy Hemming chose it for Pierce Brosnan’s James Bond: a Royal Navy officer would wear this one.',
    ),
    design: T(
      "Des vagues sur le cadran, désormais gravées au laser dans la céramique, des aiguilles squelettes, une lunette festonnée. La valve à hélium se dévisse à la main, à 10 heures : c’est sa silhouette.",
      'Waves on the dial, now laser-engraved into ceramic, skeleton hands, a scalloped bezel. The helium valve unscrews by hand at 10 o’clock: that is its silhouette.',
    ),
    timeline: [
      [1948, T('Première Seamaster', 'First Seamaster')],
      [1993, T('Diver 300M', 'Diver 300M')],
      [1995, T('GoldenEye', 'GoldenEye')],
      [2018, T('Refonte : 42 mm, céramique, calibre 8800', 'Redesign: 42 mm, ceramic, calibre 8800')],
    ],
    variants: [
      { name: '210.30…03.001', note: T('Bleue, bracelet acier', 'Blue, steel bracelet') },
      { name: '210.90…', note: T('Édition 007, titane', '007 edition, titanium') },
      { name: '210.30.44.51', note: T('Chronographe, 44 mm', 'Chronograph, 44 mm') },
    ],
    price: { lo: 6000, hi: 7500, kind: 'retail' },
    fact: T('Son mouvement résiste à 15 000 gauss, le champ d’un appareil d’IRM hospitalier courant (1,5 tesla).', 'Its movement withstands 15,000 gauss, the field of a common 1.5-tesla hospital MRI scanner.'),
  },
  'omega-aqua-terra': {
    born: 2002,
    designer: { name: 'Bureau de création Omega', role: T('Dessin interne', 'In-house design') },
    origin: T(
      "Entre la plongeuse et la montre habillée, Omega place une Seamaster à tout faire, sans lunette tournante mais étanche à 150 mètres. Son nom dit le programme : la mer et la terre.",
      'Between dive watch and dress watch Omega placed a do-everything Seamaster, with no rotating bezel but water-resistant to 150 metres. The name says it all: sea and land.',
    ),
    design: T(
      "Les rainures du cadran reprennent les lattes de teck d’un pont de voilier. D’abord verticales, elles sont horizontales depuis 2017. Les index triangulaires évoquent des coques.",
      'The dial grooves echo the teak planks of a yacht deck. First vertical, they have been horizontal since 2017. The triangular markers suggest hulls.',
    ),
    timeline: [
      [2002, T('Première Aqua Terra', 'First Aqua Terra')],
      [2008, T('Calibre 8500, cadran teck', 'Calibre 8500, teak dial')],
      [2013, T('Version antimagnétique à 15 000 gauss', '15,000-gauss antimagnetic version')],
      [2017, T('Nouveau dessin, Master Chronometer', 'New design, Master Chronometer')],
    ],
    variants: [
      { name: '41 mm', note: T('Calibre 8900', 'Calibre 8900') },
      { name: '38 mm', note: T('Calibre 8800', 'Calibre 8800') },
      { name: 'Worldtimer', note: T('24 fuseaux, 43 mm', '24 time zones, 43 mm') },
    ],
    price: { lo: 6800, hi: 7800, kind: 'retail' },
    fact: T('Omega chronomètre la Coupe de l’America et la course au large, d’où les lattes de teck.', 'Omega times the America’s Cup and offshore racing, hence the teak planks.'),
  },
  'tudor-black-bay-58': {
    born: 2012,
    designer: { name: 'Ander Ugarte', role: T('Directeur artistique de Tudor à l’époque', 'Tudor’s creative director at the time') },
    origin: T(
      "La Black Bay de 2012 assemble des morceaux choisis des plongeuses Tudor : la grosse couronne de 1958, les aiguilles snowflake de 1969. En 2018, la Fifty-Eight ramène l’ensemble aux proportions d’époque.",
      'The 2012 Black Bay assembled choice pieces of Tudor divers: the big crown of 1958, the snowflake hands of 1969. In 2018 the Fifty-Eight brought it all back to period proportions.',
    ),
    design: T(
      "39 mm de diamètre, 11,9 mm d’épaisseur, pas de protège-couronne. Les touches dorées du cadran et le triangle rouge de la lunette viennent des années 1950. Les rivets apparents du bracelet, eux, ne sont que décoratifs.",
      '39 mm across, 11.9 mm thick, no crown guards. The gilt dial accents and the bezel’s red triangle come from the 1950s. The bracelet’s visible rivets are purely decorative.',
    ),
    timeline: [
      [1958, T('Réf. 7924 « Big Crown », 200 m', 'Ref. 7924 “Big Crown”, 200 m')],
      [1969, T('Aiguilles snowflake', 'Snowflake hands')],
      [2012, T('Black Bay, 41 mm', 'Black Bay, 41 mm')],
      [2018, T('Fifty-Eight, 39 mm', 'Fifty-Eight, 39 mm')],
      [2020, T('Version bleu marine', 'Navy blue version')],
    ],
    variants: [
      { name: 'M79030N', note: T('Noire', 'Black') },
      { name: 'M79030B', note: T('Bleue', 'Blue') },
      { name: 'M79012M', note: T('Bronze', 'Bronze') },
      { name: 'M7939G1A0NRU', note: T('GMT', 'GMT') },
    ],
    price: { lo: 4200, hi: 5000, kind: 'retail' },
    fact: T('Les aiguilles snowflake ont été dessinées pour les nageurs de combat, qui voulaient distinguer l’heure en pleine nuit.', 'Snowflake hands were drawn for combat swimmers, who needed to tell the hour in total darkness.'),
  },
  'tudor-pelagos': {
    born: 2012,
    designer: { name: 'Bureau de création Tudor', role: T('Dessin interne', 'In-house design') },
    origin: T(
      "Quand la Black Bay regarde en arrière, la Pelagos, sortie la même année, répond à une question : à quoi ressemblerait aujourd’hui la montre des plongeurs de la Marine nationale ?",
      'While the Black Bay looked back, the Pelagos, released the same year, answered a question: what would the French Navy divers’ watch look like today?',
    ),
    design: T(
      "Boîtier et bracelet en titane, valve à hélium, 500 mètres d’étanchéité. La lunette en céramique mate est entièrement luminescente. Le fermoir à ressort se resserre seul quand la pression comprime la combinaison.",
      'Titanium case and bracelet, helium valve, 500 metres of water resistance. The matt ceramic bezel is fully luminous. The spring-loaded clasp tightens by itself as pressure compresses the wetsuit.',
    ),
    timeline: [
      [2012, T('Première Pelagos', 'First Pelagos')],
      [2015, T('Calibre maison et version bleue', 'In-house calibre and blue version')],
      [2016, T('LHD, couronne à gauche', 'LHD, left-hand crown')],
      [2021, T('FXD, avec la Marine nationale', 'FXD, with the French Navy')],
      [2022, T('Pelagos 39', 'Pelagos 39')],
    ],
    variants: [
      { name: 'M25600TB', note: T('Bleue, 42 mm', 'Blue, 42 mm') },
      { name: 'M25407N', note: T('Pelagos 39', 'Pelagos 39') },
      { name: 'M25707B', note: T('FXD, barrettes fixes', 'FXD, fixed bars') },
    ],
    price: { lo: 5000, hi: 5900, kind: 'retail' },
    fact: T('« Pelagos » signifie « haute mer » en grec ancien.', '“Pelagos” means “open sea” in ancient Greek.'),
  },
  'iwc-pilot-mark-xx': {
    born: 1948,
    designer: { name: 'Albert Pellaton', role: T('Directeur technique, pour la Mark 11', 'Technical director, for the Mark 11') },
    origin: T(
      "En 1948, la Royal Air Force veut une montre de navigation lisible et insensible au magnétisme des radars. IWC livre la Mark 11, avec le calibre 89 d’Albert Pellaton dans une cage de fer doux. Elle reste en service plus de trente ans.",
      'In 1948 the Royal Air Force wanted a legible navigation watch immune to radar magnetism. IWC delivered the Mark 11, with Albert Pellaton’s calibre 89 in a soft-iron cage. It served for over thirty years.',
    ),
    design: T(
      "Un cadran d’instrument de bord : fond sombre, grands chiffres, et un triangle flanqué de deux points à midi pour s’orienter dans le noir. La Mark XX porte la réserve de marche à cinq jours et l’étanchéité à 100 mètres.",
      'A cockpit-instrument dial: dark ground, large numerals, and a triangle with two dots at noon to orient in the dark. The Mark XX raises the power reserve to five days and water resistance to 100 metres.',
    ),
    timeline: [
      [1936, T('Première montre d’aviateur IWC', 'First IWC pilot’s watch')],
      [1948, T('Mark 11 pour la RAF', 'Mark 11 for the RAF')],
      [1994, T('Mark XII, automatique', 'Mark XII, automatic')],
      [2016, T('Mark XVIII', 'Mark XVIII')],
      [2022, T('Mark XX, calibre 32111', 'Mark XX, calibre 32111')],
    ],
    variants: [
      { name: 'IW328201', note: T('Noire, cuir', 'Black, leather') },
      { name: 'IW328203', note: T('Bleue, cuir', 'Blue, leather') },
      { name: 'IW328207', note: T('Blanche, cuir', 'White, leather') },
    ],
    price: { lo: 5500, hi: 7000, kind: 'retail' },
    fact: T("Il n’y a jamais eu de Mark XIII, XIV ni XIX.", 'There has never been a Mark XIII, XIV or XIX.'),
  },
  'iwc-portugieser-chrono': {
    born: 1939,
    designer: { name: 'Rodrigues et Teixeira', role: T('Importateurs portugais, à l’origine de la commande', 'Portuguese importers behind the order') },
    origin: T(
      "À la fin des années 1930, deux négociants portugais demandent à IWC une montre-bracelet aussi précise qu’un chronomètre de marine. Seule solution : loger un mouvement de montre de poche dans un boîtier de 42 mm. Quelques centaines sont produites, puis on l’oublie jusqu’en 1993.",
      'In the late 1930s two Portuguese merchants asked IWC for a wristwatch as precise as a marine chronometer. The only answer was to fit a pocket-watch movement in a 42 mm case. A few hundred were made, then it was forgotten until 1993.',
    ),
    design: T(
      "Lunette très fine, chiffres arabes appliqués, aiguilles feuille : le cadran prend toute la place. Les deux compteurs alignés à la verticale gardent l’équilibre. Le quart de seconde se lit sur le rehaut.",
      'A very slim bezel, applied Arabic numerals, leaf hands: the dial takes all the space. Two vertically aligned counters keep the balance. Quarter-seconds read on the flange.',
    ),
    timeline: [
      [1939, T('Réf. 325, 42 mm', 'Ref. 325, 42 mm')],
      [1993, T('Réédition pour les 125 ans de la maison', 'Reissue for the house’s 125th anniversary')],
      [1998, T('Chronographe réf. 3714', 'Chronograph ref. 3714')],
      [2020, T('Calibre maison 69355', 'In-house calibre 69355')],
    ],
    variants: [
      { name: 'IW371605', note: T('Acier, cadran argenté et bleu', 'Steel, silver and blue dial') },
      { name: 'IW371611', note: T('Or rouge', 'Red gold') },
      { name: 'IW371617', note: T('Bracelet acier', 'Steel bracelet') },
    ],
    price: { lo: 8500, hi: 10000, kind: 'retail' },
    fact: T('La première fut livrée non pas à Lisbonne, mais à un grossiste d’Odessa.', 'The first was delivered not to Lisbon but to a wholesaler in Odessa.'),
  },
  'breitling-navitimer-b01': {
    born: 1952,
    designer: { name: 'Willy Breitling', role: T('Petit-fils du fondateur', 'Founder’s grandson') },
    origin: T(
      "L’association américaine des pilotes AOPA demande un instrument de poignet pour ses membres. Willy Breitling adapte la règle à calcul circulaire de son Chronomat aux besoins du vol. Le nom contracte « navigation » et « timer ».",
      'The American pilots’ association AOPA wanted a wrist instrument for its members. Willy Breitling adapted the circular slide rule of his Chronomat to flying. The name contracts “navigation” and “timer”.',
    ),
    design: T(
      "En tournant la lunette, on multiplie, on divise, on convertit : consommation, vitesse, taux de montée, distance en milles ou en kilomètres. Le cadran paraît chargé, il est simplement complet. La version de 2022 aplatit la règle et affine le boîtier.",
      'Turn the bezel to multiply, divide, convert: fuel burn, speed, climb rate, nautical miles to kilometres. The dial looks busy; it is simply complete. The 2022 version flattens the rule and slims the case.',
    ),
    timeline: [
      [1942, T('Chronomat, première règle à calcul', 'Chronomat, first slide rule')],
      [1952, T('Navitimer pour l’AOPA', 'Navitimer for AOPA')],
      [1962, T('Cosmonaute, en orbite avec Scott Carpenter', 'Cosmonaute, in orbit with Scott Carpenter')],
      [2009, T('Calibre maison B01', 'In-house calibre B01')],
      [2022, T('Refonte pour les 70 ans', 'Redesign for the 70th anniversary')],
    ],
    variants: [
      { name: 'B01 41', note: T('41 mm', '41 mm') },
      { name: 'B01 43', note: T('43 mm', '43 mm') },
      { name: 'B01 46', note: T('46 mm', '46 mm') },
      { name: 'Automatic 35', note: T('Sans chronographe', 'No chronograph') },
    ],
    price: { lo: 9000, hi: 10500, kind: 'retail' },
    fact: T('La montre de Scott Carpenter affichait 24 heures sur le cadran : en orbite, le jour se lève toutes les quatre-vingt-dix minutes.', 'Scott Carpenter’s watch had a 24-hour dial: in orbit the sun rises every ninety minutes.'),
  },
  'zenith-chronomaster-sport': {
    born: 1969,
    designer: { name: 'Raoul Pellaton et les équipes du Locle', role: T('Développement du calibre El Primero', 'Development of the El Primero calibre') },
    origin: T(
      "Le 10 janvier 1969, Zenith présente le premier chronographe automatique intégré, après sept ans de travail. Il bat à 36 000 alternances par heure et mesure donc le dixième de seconde. L’outillage caché par Charles Vermot permet de le relancer en 1984.",
      'On 10 January 1969 Zenith unveiled the first integrated automatic chronograph, after seven years’ work. It beats at 36,000 vibrations per hour, so it times to a tenth of a second. The tooling hidden by Charles Vermot let it restart in 1984.',
    ),
    design: T(
      "Les trois compteurs, gris clair, anthracite et bleu, se chevauchent depuis 1969. L’aiguille du chronographe fait un tour en dix secondes, et la lunette en céramique se lit au dixième.",
      'The three counters, light grey, charcoal and blue, have overlapped since 1969. The chronograph hand laps the dial in ten seconds and the ceramic bezel reads tenths.',
    ),
    timeline: [
      [1969, T('El Primero A386', 'El Primero A386')],
      [1975, T('Production arrêtée, outillage caché', 'Production stopped, tooling hidden')],
      [1988, T('L’El Primero équipe la Rolex Daytona', 'El Primero powers the Rolex Daytona')],
      [2021, T('Chronomaster Sport, El Primero 3600', 'Chronomaster Sport, El Primero 3600')],
    ],
    variants: [
      { name: '03.3100.3600/69', note: T('Cadran blanc', 'White dial') },
      { name: '03.3100.3600/21', note: T('Cadran noir', 'Black dial') },
      { name: '51.3100.3600', note: T('Acier et or', 'Steel and gold') },
    ],
    price: { lo: 10500, hi: 12500, kind: 'retail' },
    fact: T('« El Primero » veut dire « le premier » en espagnol.', '“El Primero” means “the first” in Spanish.'),
  },
  'jlc-master-ultra-thin-moon': {
    born: 1992,
    designer: { name: 'Bureau de création Jaeger-LeCoultre', role: T('Ligne Master', 'Master line') },
    origin: T(
      "La ligne Master naît avec un test maison plus sévère que le chronomètre officiel : mille heures, soit près de six semaines, montre emboîtée, dans plusieurs positions et températures. La version lune en est devenue le visage.",
      'The Master line was born with an in-house test tougher than the official chronometer: a thousand hours, nearly six weeks, with the watch cased, in several positions and temperatures. The moon version became its face.',
    ),
    design: T(
      "Un seul compteur rassemble la date et la lune, à 6 heures. Le reste du cadran soleillé reste vide. Les index effilés et les aiguilles dauphine viennent des Jaeger-LeCoultre des années 1950.",
      'A single counter at 6 o’clock gathers date and moon. The rest of the sunburst dial stays empty. The tapered markers and dauphine hands come from 1950s Jaeger-LeCoultres.',
    ),
    timeline: [
      [1907, T('Calibre 145, record de finesse', 'Calibre 145, record thinness')],
      [1992, T('Master Control 1 000 heures', 'Master Control 1,000 Hours')],
      [2012, T('Master Ultra Thin Moon', 'Master Ultra Thin Moon')],
      [2020, T('Calibre 925 amélioré, 70 h', 'Improved calibre 925, 70 h')],
    ],
    variants: [
      { name: 'Q1368430', note: T('Acier, cadran argenté', 'Steel, silvered dial') },
      { name: 'Q1368480', note: T('Acier, cadran bleu', 'Steel, blue dial') },
      { name: 'Q1362510', note: T('Or rose', 'Rose gold') },
    ],
    price: { lo: 11000, hi: 13500, kind: 'retail' },
    fact: T("La Lune revient tous les 29,53 jours. Un disque simple à 59 dents se décale d’un jour en deux ans et demi environ.", 'The Moon returns every 29.53 days. A simple 59-tooth disc drifts one day in about two and a half years.'),
  },
  'lange-saxonia-thin': {
    born: 1994,
    designer: { name: 'Walter Lange et Günter Blümlein', role: T('Refondateurs de la maison', 'Refounders of the house') },
    origin: T(
      "Le 24 octobre 1994, au château de Dresde, Lange présente quatre montres après quarante-six ans de silence. La Saxonia, qui porte le nom latin de la Saxe, est la plus simple. Les douze détaillants présents se partagent les 123 pièces disponibles.",
      'On 24 October 1994, at Dresden Castle, Lange unveiled four watches after forty-six years of silence. The Saxonia, bearing Saxony’s Latin name, was the simplest. The twelve retailers present shared out the 123 pieces available.',
    ),
    design: T(
      "Deux aiguilles, douze index, un cadran en argent massif. Tout le luxe est au dos : platine trois-quarts en maillechort non traité, qui se patine, coq gravé à main levée, vis bleuies au feu. Le mouvement n’a que 2,9 mm d’épaisseur.",
      'Two hands, twelve markers, a solid silver dial. The luxury is on the back: a three-quarter plate in untreated German silver that develops a patina, a hand-engraved balance cock, screws blued by heat. The movement is just 2.9 mm thick.',
    ),
    timeline: [
      [1994, T('Saxonia, réf. 102', 'Saxonia, ref. 102')],
      [2011, T('Saxonia Thin, 40 mm', 'Saxonia Thin, 40 mm')],
      [2016, T('Version 37 mm', '37 mm version')],
      [2018, T('Cadran « copper blue » pailleté', 'Glittering “copper blue” dial')],
    ],
    variants: [
      { name: '201.033', note: T('Or rose, 37 mm', 'Pink gold, 37 mm') },
      { name: '201.027', note: T('Or gris, 37 mm', 'White gold, 37 mm') },
      { name: '205.086', note: T('Cadran copper blue, 39 mm', 'Copper blue dial, 39 mm') },
    ],
    price: { lo: 22000, hi: 28000, kind: 'retail' },
    fact: T('Chaque coq est gravé par une seule personne, dont les initiés reconnaissent la main.', 'Each balance cock is engraved by one person, whose hand insiders can recognise.'),
  },
  'gs-snowflake': {
    born: 2005,
    designer: { name: 'Yoshikazu Akahane', role: T('Ingénieur, père du Spring Drive', 'Engineer, father of Spring Drive') },
    origin: T(
      "En 1977, un jeune ingénieur de Suwa rêve d’une montre remontée par ressort mais régulée avec la précision du quartz. Il lui faudra vingt ans et quelque 600 prototypes. Akahane meurt en 1998, un an avant la sortie du premier Spring Drive.",
      'In 1977 a young Suwa engineer dreamed of a watch wound by a spring yet regulated with quartz precision. It took twenty years and some 600 prototypes. Akahane died in 1998, a year before the first Spring Drive was released.',
    ),
    design: T(
      "Le cadran reproduit la neige que le vent sculpte autour de l’atelier. Il ne contient aucun pigment blanc : la couleur vient de l’argenture et du relief. La trotteuse bleuie glisse sans le moindre battement, car rien ne bloque le rouage.",
      'The dial reproduces the snow sculpted by wind around the studio. It contains no white pigment: the colour comes from silver plating and relief. The blued seconds hand glides without a single tick, because nothing ever stops the gear train.',
    ),
    timeline: [
      [1977, T('Première idée du Spring Drive', 'First idea of Spring Drive')],
      [2004, T('Calibre 9R65 pour Grand Seiko', 'Calibre 9R65 for Grand Seiko')],
      [2005, T('Premier cadran neige', 'First snow dial')],
      [2017, T('SBGA211, sous la marque indépendante', 'SBGA211, under the independent brand')],
    ],
    variants: [
      { name: 'SBGA211', note: T('Cadran neige', 'Snow dial') },
      { name: 'SBGA407', note: T('Cadran bleu ciel, 40 mm', 'Sky-blue dial, 40 mm') },
      { name: 'SLGA009', note: T('White Birch, 40 mm, calibre 9RA2', 'White Birch, 40 mm, calibre 9RA2') },
    ],
    price: { lo: 6200, hi: 7200, kind: 'retail' },
    fact: T('Le surnom Snowflake vient des amateurs. La marque l’a adopté.', 'The Snowflake nickname came from fans. The brand adopted it.'),
  },
  'blancpain-fifty-fathoms': {
    born: 1953,
    designer: { name: 'Jean-Jacques Fiechter', role: T('Directeur de Blancpain et plongeur', 'Head of Blancpain and diver') },
    origin: T(
      "Fiechter manque de se noyer en Méditerranée : il a oublié l’heure, et son air. Il décide de créer la montre qui l’aurait prévenu. Au même moment, Robert Maloubier et Claude Riffaud fondent les nageurs de combat français et cherchent exactement cela.",
      'Fiechter nearly drowned in the Mediterranean: he had lost track of time, and of his air. He resolved to build the watch that would have warned him. At the same moment Robert Maloubier and Claude Riffaud were founding the French combat swimmers and looking for just that.',
    ),
    design: T(
      "Lunette tournante verrouillée, double joint de couronne, cage antimagnétique, remontage automatique pour ménager la couronne, contraste maximal : tout le cahier des charges de la plongeuse moderne y est. La lunette bombée en saphir de 2007 donne aujourd’hui son relief à la montre.",
      'Locking rotating bezel, double-sealed crown, antimagnetic cage, automatic winding to spare the crown, maximum contrast: the full brief of the modern dive watch is there. The domed sapphire bezel of 2007 now gives the watch its depth.',
    ),
    timeline: [
      [1953, T('Première Fifty Fathoms', 'First Fifty Fathoms')],
      [1956, T('Au poignet de l’équipe du Monde du silence', 'Worn by the crew of The Silent World')],
      [2003, T('Réédition des 50 ans', '50th anniversary reissue')],
      [2007, T('Réf. 5015, calibre 1315, cinq jours', 'Ref. 5015, calibre 1315, five days')],
      [2023, T('70 ans, version 42 mm', '70th anniversary, 42 mm version')],
    ],
    variants: [
      { name: '5015', note: T('45 mm', '45 mm') },
      { name: '5010', note: T('42 mm', '42 mm') },
      { name: 'Bathyscaphe', note: T('Ligne plus épurée, née en 1956', 'Cleaner line, born in 1956') },
    ],
    price: { lo: 16000, hi: 20000, kind: 'retail' },
    fact: T('Cinquante brasses, soit 91 mètres : la profondeur que l’on croyait alors maximale pour un plongeur à l’air.', 'Fifty fathoms is 91 metres: then thought the deepest a diver could go on air.'),
  },
  'breguet-classique-5177': {
    born: 1783,
    designer: { name: 'Abraham-Louis Breguet', role: T('Créateur des codes, il y a plus de deux siècles', 'Creator of the codes, over two centuries ago') },
    origin: T(
      "À une époque de cadrans surchargés, Breguet épure. Il dessine vers 1783 des aiguilles bleuies à pomme évidée, puis des chiffres penchés qui portent encore son nom. La Classique 5177 n’invente rien : elle transmet.",
      'In an age of overloaded dials Breguet simplified. Around 1783 he drew blued hands with hollow moon tips, then slanted numerals that still bear his name. The Classique 5177 invents nothing: it hands things on.',
    ),
    design: T(
      "Le cadran est en émail grand feu, cuit plusieurs fois au-dessus de 800 °C : une bulle, et tout est à refaire. Il ne jaunira jamais. La carrure est cannelée. Une étoile, une fleur de lys et des losanges servent de minuterie, comme en 1790.",
      'The dial is grand feu enamel, fired several times above 800 °C: one bubble and it all starts again. It will never yellow. The case band is fluted. A star, a fleur-de-lys and lozenges form the minute track, as in the 1790s.',
    ),
    timeline: [
      [1783, T('Aiguilles à pomme évidée', 'Hollow-moon hands')],
      [1795, T('Signature secrète contre les faussaires', 'Secret signature against forgers')],
      [2006, T('Classique 5177', 'Classique 5177')],
      [2010, T('Calibre 777Q, spiral en silicium', 'Calibre 777Q, silicon hairspring')],
    ],
    variants: [
      { name: '5177 émail', note: T('Émail grand feu blanc ou bleu', 'White or blue grand feu enamel') },
      { name: '5177 guilloché', note: T('Or guilloché main', 'Hand-guilloché gold') },
      { name: '7147', note: T('Extra-plate, petite seconde', 'Extra-thin, small seconds') },
    ],
    price: { lo: 23000, hi: 29000, kind: 'retail' },
    fact: T('Balzac, Pouchkine, Stendhal et Victor Hugo citent tous une montre Breguet.', 'Balzac, Pushkin, Stendhal and Victor Hugo all mention a Breguet watch.'),
  },
  'cartier-ballon-bleu': {
    born: 2007,
    designer: { name: 'Studio de création Cartier', role: T('Dessin interne', 'In-house design') },
    origin: T(
      "Cartier est connu pour ses montres rectangulaires, carrées ou en tonneau. En 2007, la maison se mesure à la forme la plus banale, le rond, et l’aborde en volume : un galet, bombé des deux côtés.",
      'Cartier is known for rectangular, square and barrel watches. In 2007 the house took on the most ordinary shape, the circle, and approached it in volume: a pebble, domed on both sides.',
    ),
    design: T(
      "Le saphir de la couronne, d’ordinaire en saillie, est logé sous un arceau de métal, et le cadran s’incurve pour lui faire place : le chiffre III semble poussé. Chiffres romains, guillochage et aiguilles en glaive restent ceux de Cartier.",
      'The crown’s sapphire, usually proud, sits beneath a metal arch, and the dial curves to make room: the III seems nudged aside. Roman numerals, guilloché and sword hands remain pure Cartier.',
    ),
    timeline: [
      [2007, T('Lancement en 28, 36 et 42 mm', 'Launched in 28, 36 and 42 mm')],
      [2014, T('Tourbillon volant et modèles joailliers', 'Flying tourbillon and jewelled models')],
      [2015, T('Calibre maison 1847 MC', 'In-house calibre 1847 MC')],
      [2021, T('Version 40 mm', '40 mm version')],
    ],
    variants: [
      { name: '42 mm', note: T('Automatique, 1847 MC', 'Automatic, 1847 MC') },
      { name: '40 / 36 / 33 mm', note: T('Tailles intermédiaires', 'Mid sizes') },
      { name: '28 mm', note: T('Quartz', 'Quartz') },
    ],
    price: { lo: 7000, hi: 8500, kind: 'retail' },
    fact: T('La princesse de Galles porte une Ballon Bleu depuis 2014.', 'The Princess of Wales has worn a Ballon Bleu since 2014.'),
  },
  'tag-carrera-chrono': {
    born: 1963,
    designer: { name: 'Jack Heuer', role: T('Arrière-petit-fils du fondateur', 'Founder’s great-grandson') },
    origin: T(
      "En 1962, au circuit de Sebring, les parents des frères Rodríguez racontent à Jack Heuer la Carrera Panamericana, course mexicaine si meurtrière qu’on l’a arrêtée. Le mot lui plaît : route, course, carrière. Il dépose le nom dès son retour.",
      'In 1962 at Sebring, the parents of the Rodríguez brothers told Jack Heuer about the Carrera Panamericana, a Mexican race so deadly it had been stopped. He loved the word: road, race, career. He registered it as soon as he got home.',
    ),
    design: T(
      "Ingénieur de formation et amateur de Le Corbusier, il vide le cadran. L’échelle au cinquième de seconde passe sur l’anneau incliné qui tend le verre. Tout le reste respire : un pilote doit lire en un clin d'œil.",
      'An engineer by training and an admirer of Le Corbusier, he emptied the dial. The fifth-of-a-second scale moved to the sloping ring that tensions the crystal. Everything else breathes: a driver must read it in a blink.',
    ),
    timeline: [
      [1963, T('Réf. 2447, 36 mm', 'Ref. 2447, 36 mm')],
      [1969, T('Version automatique, calibre 11', 'Automatic version, calibre 11')],
      [1996, T('Retour de la Carrera', 'The Carrera returns')],
      [2020, T('Calibre maison Heuer 02', 'In-house calibre Heuer 02')],
      [2023, T('Glassbox, pour les 60 ans', 'Glassbox, for the 60th anniversary')],
    ],
    variants: [
      { name: 'CBN2A1B', note: T('44 mm, lunette céramique', '44 mm, ceramic bezel') },
      { name: 'CBS2210', note: T('Glassbox, 39 mm', 'Glassbox, 39 mm') },
      { name: 'CBU2010', note: T('× Porsche', '× Porsche') },
    ],
    price: { lo: 6000, hi: 7500, kind: 'retail' },
    fact: T('Dans les années 1970, Jack Heuer offrait une Carrera en or à chaque pilote Ferrari, gravée à son nom et à son groupe sanguin.', 'In the 1970s Jack Heuer gave each Ferrari driver a gold Carrera engraved with his name and blood group.'),
  },
}
