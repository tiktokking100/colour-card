// Rebecca's profile: a STARTER palette.
// These are typical True Spring colours (warm, clear, fresh), not colours tested on Rebecca.
// Replace them as she confirms what works. One line per colour: n = name, h = hex, note = advice.

const Y = rows => rows.map(([n, h, note, x]) => ({ n, h, ...(note ? { note } : {}), ...(x || {}) }));
const W = rows => rows.map(([n, h, note]) => ({ n, h, note }));
const N = rows => rows.map(([n, h, note, inst, cond]) => ({ n, h, note, inst, ...(cond ? { cond: true } : {}) }));

export default {
  id: 'rebecca',
  name: 'Rebecca',
  season: 'True Spring',
  eyebrow: 'Rebecca · True Spring · Warm',
  tagline: 'warm · clear · fresh · starter palette',
  accent: '#C9553D',
  paper: '#FAF6F1',
  status: 'starter',
  starterNote:
    'This is a starter palette: the standard True Spring colours, warm, clear and fresh. None of it has been checked against Rebecca yet, so use it as a first guide and change it as she tries things on.',

  // Not assessed yet, so no contrast budget or wear-zones are shown.
  budget: null,
  zones: null,

  yesIntro:
    'Every ladder runs <b>light → deep</b>. True Spring colours are warm and clear, like spring flowers in sunshine. <b>Tap any colour to fill the screen</b>, then swipe through the ladder.',
  heroTitle: 'Likely <em>heroes</em>',
  heroSub: 'The usual True Spring stars, still to confirm on Rebecca.',
  noIntro:
    'Cool, greyed, icy or very dark colours usually flatten a warm, clear colouring. Each one shows a True Spring colour to try instead. Tap any colour to fill the screen.',
  combosIntro: 'Typical True Spring pairings to try. Tap to see one full screen.',

  heroes: ['Coral', 'Aqua', 'Daffodil', 'Leaf Green'],

  groups: [
    {
      title: 'Primaries',
      sub: 'Red, blue and yellow: the three colours every other colour is mixed from.',
      fams: [
        {
          id: 'red',
          fam: 'Red',
          sub: 'Orange-based reds: poppy and tomato, not cherry or burgundy.',
          tip: "Not sure about a red? Open Poppy full screen and hold your phone next to the item. If the item looks pink, purple or wine-dark beside it, it's a cool red.",
          rungs: Y([
            ['Light Coral Red', '#F26B5B', 'The softest red. Tops and scarves.'],
            ['Poppy', '#E8452F', 'A clear orange-red.'],
            ['Tomato', '#D9442B', ''],
            ['Warm Red', '#C8362B', 'The deepest red to try.'],
          ]),
          wrong: W([
            ['Cherry', '#B3123A', 'blue-based'],
            ['Raspberry', '#A34766', 'cool and muted'],
            ['Burgundy', '#6B2D3F', 'too deep and cool'],
          ]),
        },
        {
          id: 'blue',
          fam: 'Blue',
          sub: 'Clear, bright blues with warmth in them. Navy stays light and bright.',
          rungs: Y([
            ['Sky', '#8CC6F0', 'Shirts and summer tops.'],
            ['Warm Periwinkle', '#7B93E8', ''],
            ['True Blue', '#2F7DD1', 'A clear mid blue.'],
            ['Light Navy', '#2B4C8C', 'Your dark neutral. Use it where others use black.'],
          ]),
          wrong: W([
            ['Dusty Blue', '#8CA7BE', 'greyed'],
            ['Slate', '#5E6E84', 'muted'],
            ['Midnight Navy', '#1B2238', 'almost black'],
          ]),
        },
        {
          id: 'yellow',
          fam: 'Yellow',
          sub: 'One of the easiest families: sunny and golden.',
          rungs: Y([
            ['Cream Yellow', '#F9EBA8', ''],
            ['Buttercup', '#F8DC5C', ''],
            ['Daffodil', '#F9CE3A', 'A classic True Spring colour.', { hero: true }],
            ['Golden Yellow', '#F2B92B', ''],
            ['Honey', '#E5A823', 'The deepest yellow.'],
          ]),
          wrong: W([
            ['Icy Lemon', '#EAE8CF', 'greyed and cool'],
            ['Mustard', '#B88A1C', 'muted and heavy'],
            ['Acid Yellow', '#D9F23A', 'sharp and cool'],
          ]),
        },
      ],
    },
    {
      title: 'Secondaries',
      sub: 'Mixed from two primaries: green, orange and purple.',
      fams: [
        {
          id: 'green',
          fam: 'Green',
          sub: 'Fresh yellow-greens: new leaves and apples, not olive or forest.',
          rungs: Y([
            ['Light Lime', '#CDE58B', ''],
            ['Apple Green', '#A2D45E', ''],
            ['Leaf Green', '#6FBF45', 'Fresh and clear.', { hero: true }],
            ['Kelly Green', '#33A852', ''],
            ['Grass', '#2F9648', 'The deepest green to try.'],
          ]),
          wrong: W([
            ['Sage', '#9DAE9C', 'greyed'],
            ['Olive', '#6B6B3A', 'muted and heavy'],
            ['Forest', '#1F4A3A', 'too dark and cool'],
          ]),
        },
        {
          id: 'orange',
          fam: 'Orange',
          sub: 'Light, juicy oranges. Rust and burnt orange are too heavy.',
          rungs: Y([
            ['Light Apricot', '#FBC58A', ''],
            ['Apricot', '#F9A65A', ''],
            ['Mango', '#F9963B', ''],
            ['Tangerine', '#F08228', ''],
          ]),
          wrong: W([
            ['Terracotta', '#B85A3A', 'earthy and muted'],
            ['Rust', '#A4481F', 'too deep'],
            ['Burnt Orange', '#9C4A1C', 'heavy'],
          ]),
        },
        {
          id: 'purple',
          fam: 'Purple',
          sub: 'The narrowest family. Keep it clear and violet, never greyed or plum-dark.',
          rungs: Y([
            ['Light Violet', '#B79BE0', ''],
            ['Violet', '#8E6FD0', ''],
            ['Iris', '#7A56C2', ''],
          ]),
          wrong: W([
            ['Icy Lilac', '#E0D8E8', 'icy'],
            ['Mauve', '#9C8696', 'greyed'],
            ['Aubergine', '#4A3355', 'too deep'],
          ]),
        },
      ],
    },
    {
      title: 'Tertiaries',
      sub: 'In-between colours like coral and aqua. Many True Spring favourites live here.',
      fams: [
        {
          id: 'pink',
          fam: 'Pink & coral',
          sub: 'Peachy, warm pinks. If a pink looks mixed with a little orange, it belongs here.',
          rungs: Y([
            ['Peach', '#F8C2A0', ''],
            ['Light Salmon', '#F9A78B', ''],
            ['Coral Pink', '#F58276', ''],
            ['Warm Pink', '#F2728A', ''],
            ['Coral', '#EE6352', 'A classic True Spring colour.', { hero: true }],
          ]),
          wrong: W([
            ['Icy Pink', '#F4D6E0', 'icy and cool'],
            ['Dusty Rose', '#BE8E96', 'greyed'],
            ['Fuchsia', '#D81F86', 'cool and harsh'],
          ]),
        },
        {
          id: 'teal',
          fam: 'Aqua & turquoise',
          sub: 'Clear, warm blue-greens: tropical water, not petrol.',
          rungs: Y([
            ['Light Aqua', '#A8E3DA', ''],
            ['Aqua', '#5FCFC4', 'Clear and fresh.', { hero: true }],
            ['Turquoise', '#22B8B0', ''],
            ['Warm Teal', '#1F9E96', 'The deepest to try.'],
          ]),
          wrong: W([
            ['Icy Mint', '#D6F0EA', 'icy'],
            ['Dusty Teal', '#74908F', 'greyed'],
            ['Petrol', '#1F4E5A', 'too dark'],
          ]),
        },
      ],
    },
    {
      title: 'Neutrals',
      sub: 'Creams, camels and warm browns. They do the job black, grey and white do for cooler colourings.',
      fams: [
        {
          id: 'white',
          fam: 'White & cream',
          sub: 'Warm whites with a little yellow in them.',
          rungs: Y([
            ['Ivory', '#FAF3E0', 'Your white.'],
            ['Cream', '#F5E9CC', ''],
            ['Vanilla', '#F3E5B5', ''],
            ['Warm Beige', '#E8D5B0', ''],
          ]),
          wrong: W([
            ['Optic White', '#FFFFFF', 'stark'],
            ['Blue White', '#ECEFF2', 'cool'],
            ['Grey White', '#E2E1DE', 'greyed'],
          ]),
        },
        {
          id: 'brown',
          fam: 'Camel & brown',
          sub: 'Golden, light-to-mid browns. Very dark browns get heavy.',
          rungs: Y([
            ['Light Camel', '#D9B382', ''],
            ['Camel', '#C19A6B', ''],
            ['Golden Tan', '#B8894F', ''],
            ['Caramel', '#A8723E', ''],
            ['Milk Chocolate', '#7B4A2A', 'Your darkest brown.'],
          ]),
          wrong: W([
            ['Cool Taupe', '#A39A93', 'greyed'],
            ['Charcoal', '#4A4B50', 'cool and heavy'],
            ['Black', '#141414', 'too heavy'],
          ]),
        },
        {
          id: 'metals',
          fam: 'Jewellery & metal',
          sub: 'Warm metals. Yellow gold is the usual choice for True Spring.',
          rungs: Y([
            ['Light Gold', '#E3C878', ''],
            ['Yellow Gold', '#D4AF37', ''],
            ['Peachy Rose Gold', '#D99A82', ''],
          ]),
          wrong: W([
            ['Silver', '#BFC1C2', 'cool'],
            ['Pewter', '#8F9196', 'cool and dull'],
            ['Gunmetal', '#5B5E62', 'cool and dark'],
          ]),
        },
      ],
    },
  ],

  no: [
    {
      fam: 'Black & near-black',
      sub: 'Usually too heavy for a light, warm colouring.',
      rungs: N([
        ['Jet Black', '#0A0A0A', 'Heavy and cold.', 'Light Navy'],
        ['Charcoal', '#4A4B50', 'Cool and heavy.', 'Milk Chocolate'],
        ['Midnight Navy', '#1B2238', 'Almost black.', 'Light Navy'],
        ['Espresso', '#3E2A1E', 'Too dark.', 'Milk Chocolate'],
      ]),
    },
    {
      fam: 'Cool whites & icy pastels',
      isWhite: true,
      sub: 'Whites and pastels with blue or grey in them.',
      rungs: N([
        ['Optic White', '#FFFFFF', 'Stark.', 'Ivory'],
        ['Blue White', '#ECEFF2', 'Cool.', 'Cream'],
        ['Icy Pink', '#F4D6E0', 'Icy.', 'Peach'],
        ['Icy Lilac', '#E0D8E8', 'Icy.', 'Light Violet'],
        ['Icy Mint', '#D6F0EA', 'Icy.', 'Light Aqua'],
      ]),
    },
    {
      fam: 'Dusty & greyed',
      sub: 'Colours with grey mixed in look dull beside clear colouring.',
      rungs: N([
        ['Dusty Rose', '#BE8E96', 'Greyed pink.', 'Coral Pink'],
        ['Mauve', '#9C8696', 'Greyed purple.', 'Light Violet'],
        ['Dusty Blue', '#8CA7BE', 'Greyed blue.', 'Sky'],
        ['Sage', '#9DAE9C', 'Greyed green.', 'Apple Green'],
        ['Dusty Teal', '#74908F', 'Greyed blue-green.', 'Aqua'],
        ['Cool Taupe', '#A39A93', 'Greyed beige.', 'Camel'],
        ['Cool Grey', '#8F9196', 'Cool and flat.', 'Light Camel'],
      ]),
    },
    {
      fam: 'Deep & heavy',
      sub: 'Very dark colours tend to overpower.',
      rungs: N([
        ['Burgundy', '#6B2D3F', 'Deep and cool.', 'Warm Red'],
        ['Aubergine', '#4A3355', 'Too deep.', 'Iris'],
        ['Forest', '#1F4A3A', 'Dark and cool.', 'Grass'],
        ['Petrol', '#1F4E5A', 'Too dark.', 'Warm Teal'],
        ['Rust', '#A4481F', 'Deep and muted.', 'Tangerine'],
        ['Olive', '#6B6B3A', 'Muted and heavy.', 'Leaf Green'],
      ]),
    },
    {
      fam: 'Cool brights',
      sub: 'Bright is good, but these lean blue.',
      rungs: N([
        ['Fuchsia', '#D81F86', 'Cool and harsh.', 'Warm Pink'],
        ['Cherry', '#B3123A', 'Blue-based red.', 'Poppy'],
        ['Acid Yellow', '#D9F23A', 'Sharp and cool.', 'Buttercup'],
      ]),
    },
  ],

  denim: [],

  combos: [
    { title: 'Coral & aqua', parts: ['Coral', 'Aqua', 'Ivory'] },
    { title: 'Daffodil & blue', parts: ['Daffodil', 'True Blue', 'Light Navy'] },
    { title: 'Peach & camel', parts: ['Peach', 'Camel', 'Milk Chocolate'] },
    { title: 'Leaf & cream', parts: ['Cream', 'Leaf Green', 'Golden Tan'] },
    { title: 'Mango & turquoise', parts: ['Mango', 'Turquoise', 'Light Navy'] },
    { title: 'Violet & buttercup', parts: ['Buttercup', 'Violet', 'Light Navy'] },
  ],
};
