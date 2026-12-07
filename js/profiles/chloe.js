// Chloe's profile. The colours themselves live in chloe.data.js; this file holds the wording around them.
import data from './chloe.data.js';

export default {
  id: 'chloe',
  name: 'Chloe',
  season: 'Soft Summer, leaning Deep',
  eyebrow: 'Chloe · Soft Summer, leaning Deep · Cool',
  tagline: 'cool · muted · low contrast · budget 3 steps',
  accent: '#6C7A98',
  paper: '#F5F6F8',
  status: 'confirmed',

  budget: 3,
  zones: { face: [3, 6], mid: [4, 7], coat: [5, 9], lower: [5, 10], veryLight: ['mid', 'lower'] },

  yesIntro:
    'Every ladder runs <b>light → deep</b>. The tags on each colour say where on your body it works. Keep an outfit within about 3 steps of value. <b>Tap any colour to fill the screen</b>, then swipe through the ladder.',
  heroSub: 'The colours that lift your face. Wear them at the collar.',
  wash: ['Powder Blue', 'Lavender', 'Dusty Pink', 'Periwinkle'],
  noIntro:
    'Warm, golden, orange-based or too bright. These drain a cool, soft colouring at any distance from your face. Each one shows the nearest colour from your Yes list to buy instead. Tap any colour to fill the screen.',
  combosIntro: 'Top · middle · bottom. Each keeps within about 3 value steps. Tap to see it full screen.',

  whiteLabels: {
    yours: ['Soft white', 'Cloud', 'Pearl', 'Chalk', 'Ice white', 'Mist', 'Porcelain'],
    check: ['Off-white', 'Winter white', 'Eggshell', 'Oyster', 'Snow'],
    not: ['Ivory', 'Cream', 'Warm cream', 'Ecru', 'Vanilla', 'Butter', 'Champagne', 'Oatmeal', 'Stone', 'Natural', 'Linen', 'Bone', 'Parchment', 'Antique white', 'Optic white (at the collar)'],
    paper:
      "Your whites sit in a narrow band of soft, grey-cast off-whites. Hold the item against printer paper, or open Soft White full screen. If it looks yellow next to it, it's cream or ivory whatever the label says. If it matches the paper exactly, it's optic white: fine for trainers, too stark at the collar. Buying on Vinted? Sellers often photograph whites on bedsheets, so compare the garment to the sheet.",
  },

  denimText: {
    lead: 'Mid-dark washes with a <b>cool grey cast</b>. Greyed Denim is your anchor. Cool washes look slightly grey-blue in photos; warm washes look green-gold at the seams.',
    yours: 'Greyed mid to dark washes. Black or indigo high-waisted flares below the waist.',
    notYours: 'Warm indigo, green-gold casts, or a stark bleached white-wash. If unsure, ask the seller for a daylight photo.',
  },

  ...data,
};
