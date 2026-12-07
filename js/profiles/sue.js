// Sue's profile. The colours themselves live in sue.data.js; this file holds the wording around them.
import data from './sue.data.js';

export default {
  id: 'sue',
  name: 'Sue',
  season: 'Deep Soft Summer',
  eyebrow: 'Sue · Deep Soft Summer · Cool',
  tagline: 'cool · muted · low contrast · budget 3 steps',
  accent: '#8C6B7E',
  paper: '#F7F5F6',
  status: 'confirmed',

  // How many value steps an outfit should span, and which values work at each distance from the face.
  budget: 3,
  zones: { face: [3, 6], mid: [4, 7], coat: [5, 9], lower: [5, 10], veryLight: ['mid', 'lower'] },

  yesIntro:
    'Every ladder runs <b>light → deep</b>. The tags on each colour say where on your body it works. Keep an outfit within about 3 steps of value. <b>Tap any colour to fill the screen</b>, then swipe through the ladder.',
  heroSub: 'The colours that lift your face. Wear them at the collar.',
  noIntro:
    'Warm, golden, orange-based or too bright. These drain a cool, soft colouring at any distance from your face. Each one shows the nearest colour from your Yes list to buy instead. Tap any colour to fill the screen.',
  combosIntro: 'Top · middle · bottom. Each keeps within about 3 value steps. Tap to see it full screen.',

  whiteLabels: {
    yours: ['Soft white', 'Chalk', 'Pearl', 'Oyster', 'Dove', 'Cloud', 'Mist', 'Ice', 'Porcelain', 'Winter white'],
    check: ['Off-white', 'Stone', 'Natural', 'Eggshell', 'Bone', 'Linen', 'Oat'],
    not: ['Ivory', 'Cream', 'Ecru', 'Vanilla', 'Butter', 'Champagne', 'Oatmeal', 'Parchment', 'Antique white', 'Brilliant white (at the collar)'],
    paper:
      "Hold the item against a sheet of printer paper, or open Soft White full screen on your phone. A white that suits you looks soft and slightly grey, blue or pink beside it. If it looks yellow or beige, it's warm. If it matches the paper exactly, it's brilliant white: fine below the waist, too stark at the collar.",
  },

  denimText: {
    lead: 'A <b>soft mid-wash with grey in it</b> — Slate Blue is your anchor. Not bright indigo, not black, not stark white-wash. Faded and slightly greyed is the target.',
    yours: 'Mid to light greyed wash. Raw dark indigo is fine below the waist.',
    notYours: 'Bright saturated indigo, black denim at the collar, or a stark bleached white-wash.',
  },

  ...data,
};
