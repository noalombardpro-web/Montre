import type { Bilingual } from './parts'
import type { WatchId } from './watches'

const T = (fr: string, en: string): Bilingual => ({ fr, en })

/** Grandes dates de l'horlogerie, reliées aux maisons et aux montres du site. */
export const ERAS: { year: number; title: Bilingual; text: Bilingual; href: string; watch?: WatchId }[] = [
  { year: 1755, title: T('Un apprenti à Genève', 'An apprentice in Geneva'), text: T("Jean-Marc Vacheron engage son premier apprenti. La maison n’a jamais fermé depuis.", 'Jean-Marc Vacheron takes on his first apprentice. The house has never closed since.'), href: '#/maison/vc', watch: 'vc-patrimony' },
  { year: 1801, title: T('Le tourbillon', 'The tourbillon'), text: T("Breguet fait tourner l’échappement sur lui-même pour compenser la gravité dans les montres de poche.", 'Breguet makes the escapement rotate on itself to offset gravity in pocket watches.'), href: '#/maison/breguet', watch: 'breguet-classique-5177' },
  { year: 1845, title: T('Glashütte se relève', 'Glashütte rises'), text: T('Ferdinand Adolph Lange forme quinze apprentis dans une ville minière à bout de souffle.', 'Ferdinand Adolph Lange trains fifteen apprentices in an exhausted mining town.'), href: '#/maison/lange', watch: 'lange-saxonia-thin' },
  { year: 1904, title: T('La montre passe au poignet', 'The watch moves to the wrist'), text: T("Louis Cartier dessine une montre-bracelet pour l’aviateur Santos-Dumont, qui a besoin de ses deux mains.", 'Louis Cartier designs a wristwatch for aviator Santos-Dumont, who needs both hands.'), href: '#/maison/cartier', watch: 'cartier-ballon-bleu' },
  { year: 1926, title: T('Étanche', 'Waterproof'), text: T('La boîte Oyster se visse comme un hublot. Un an plus tard, elle nage dans la Manche.', 'The Oyster case screws down like a porthole. A year later it swims in the Channel.'), href: '#/montre/rolex-oyster-perpetual-41', watch: 'rolex-oyster-perpetual-41' },
  { year: 1953, title: T("L’année des profondeurs", 'The year of the deep'), text: T("Fifty Fathoms et Submariner naissent la même année. Au même moment, l’Everest est vaincu.", 'Fifty Fathoms and Submariner are born the same year. Meanwhile, Everest is climbed.'), href: '#/montre/blancpain-fifty-fathoms', watch: 'blancpain-fifty-fathoms' },
  { year: 1969, title: T('La Lune, et le quartz', 'The Moon, and quartz'), text: T('En juillet, une montre mécanique marche sur la Lune. À Noël, Seiko vend la première montre-bracelet à quartz, qui va ruiner les autres.', 'In July a mechanical watch walks on the Moon. At Christmas Seiko sells the first quartz wristwatch, which will ruin the rest.'), href: '#/montre/omega-speedmaster', watch: 'omega-speedmaster' },
  { year: 1972, title: T("L’acier plus cher que l’or", 'Steel dearer than gold'), text: T('Gérald Genta dessine la Royal Oak en une nuit. La montre de sport de luxe existe.', 'Gérald Genta draws the Royal Oak in one night. The luxury sports watch exists.'), href: '#/montre/ap-royal-oak-15510', watch: 'ap-royal-oak-15510' },
  { year: 1994, title: T('Le retour', 'The return'), text: T("Quatre ans après la réunification, Lange présente quatre montres à Dresde. La mécanique n’est plus une nécessité : c’est un choix.", 'Four years after reunification Lange unveils four watches in Dresden. Mechanics is no longer a necessity but a choice.'), href: '#/montre/lange-saxonia-thin', watch: 'lange-saxonia-thin' },
]

/** Fabrication, dans l'ordre réel des opérations. */
export const MAKING: { img: string; alt: Bilingual; steps: { title: Bilingual; text: Bilingual }[] }[] = [
  {
    img: '/making/exploded.webp',
    alt: T('Montre en vue éclatée, pièces alignées sur leur axe de montage', 'Exploded watch, parts aligned on their assembly axis'),
    steps: [
      { title: T('Dessiner', 'Draw'), text: T("Tout commence par un croquis, parfois une gouache. L’épaisseur du mouvement dicte ensuite celle de la boîte, au dixième de millimètre. Entre le premier trait et la vitrine, il s’écoule souvent plusieurs années.", 'It all starts with a sketch, sometimes a gouache. The thickness of the movement then dictates that of the case, to a tenth of a millimetre. Years often pass between the first line and the shop window.') },
      { title: T('Usiner', 'Machine'), text: T("Les vis et les axes sont tournés dans des barres d’acier, la platine fraisée dans le laiton. Certaines vis sont si petites qu’on les prendrait pour de la poussière. Les tolérances se comptent en microns.", 'Screws and arbors are turned from steel bars, the main plate milled from brass. Some screws are small enough to pass for dust. Tolerances are counted in microns.') },
    ],
  },
  {
    img: '/making/movement.webp',
    alt: T('Mouvement automatique vu par le fond', 'Automatic movement seen from the back'),
    steps: [
      { title: T('Décorer', 'Finish'), text: T("Côtes de Genève sur les ponts, perlage sur la platine, angles adoucis à la lime puis polis au bois de gentiane. Une bonne partie de ce travail restera invisible, sous une roue ou contre le cadran.", 'Geneva stripes on the bridges, perlage on the plate, edges bevelled with a file then polished with gentian wood. Much of this work will stay invisible, under a wheel or against the dial.') },
      { title: T('Assembler', 'Assemble'), text: T("Un calibre automatique simple réunit environ deux cents pièces. L’horloger pose le barillet, le rouage, l’ancre, puis le balancier : à cet instant, la montre se met à battre. L’huile se dépose à la pointe d’une aiguille.", 'A simple automatic calibre brings together around two hundred parts. The watchmaker sets the barrel, train, pallet fork, then the balance: at that instant the watch starts to beat. Oil is applied from the tip of a needle.') },
    ],
  },
  {
    img: '/making/bracelet.webp',
    alt: T('Bracelet en acier et fermoir', 'Steel bracelet and clasp'),
    steps: [
      { title: T('Régler', 'Regulate'), text: T("Pour devenir chronomètre certifié, un mouvement passe quinze jours au COSC, dans cinq positions et à trois températures. Il doit rester entre −4 et +6 secondes par jour, soit une précision de 99,99 %.", 'To become a certified chronometer a movement spends fifteen days at COSC in five positions and at three temperatures. It must stay within −4 to +6 seconds a day: 99.99% accurate.') },
      { title: T('Emboîter', 'Case up'), text: T("Cadran, aiguilles, verre, joints, fond : la montre se referme. Elle subit un essai de pression, puis reçoit son bracelet, dont chaque maillon est ajusté pour plier sans jouer.", 'Dial, hands, crystal, gaskets, back: the watch closes. It goes through a pressure test, then receives its bracelet, each link fitted to flex without play.') },
    ],
  },
]
