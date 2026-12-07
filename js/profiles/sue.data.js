// Sue: Deep Soft Summer palette data
// Extracted from the earlier colour card on 7 Dec 2026. Edit colours here: one line per colour.
// n = name, h = hex, note = advice, hero = lifts the face, z = hand-set zones (otherwise worked out from the hex).

export default {
  heroes: ["Powder Blue","Lavender","Dusty Pink","Cool Plum"],

  groups: [
    {
      title: "Primaries",
      sub: "Red, blue and yellow: the three colours every other colour is mixed from.",
      fams: [
        {
          id: "red",
          fam: "Red",
          sub: "Blue-based only. A good red for you looks slightly pink or berry, never orange.",
          tip: "Not sure about a red? Open Cool Berry Red full screen and hold your phone next to the item. If the item looks orange or brown beside it, it's a warm red.",
          rungs: [
            {"n":"Soft Watermelon","h":"#C0707C","note":"The lightest red, and the one to take to the collar."},
            {"n":"Rose Red","h":"#AD5A68","note":"A true red that still leans pink."},
            {"n":"Cool Raspberry","h":"#A55C6E","note":"Accent colour. Tops, scarves, a statement cardigan."},
            {"n":"Cool Berry Red","h":"#94505C","note":"Your core red. Can come to the face."},
            {"n":"Cranberry","h":"#7B3F4D","note":"Deep red for coats and knitwear."},
            {"n":"Deep Wine","h":"#5E3340","note":"Your burgundy. Below the waist, or a coat worn open."}
          ],
          wrong: [
            {"n":"Tomato","h":"#D9442B","note":"orange underneath"},
            {"n":"Brick","h":"#9E4A34","note":"brown-orange"},
            {"n":"Oxblood","h":"#5B2622","note":"brown, not berry"}
          ],
        },
        {
          id: "blue",
          fam: "Blue",
          sub: "Greyed and soft. Never bright or electric.",
          rungs: [
            {"n":"Ice Blue","h":"#D3DCE3","note":"Shirts and summer knits."},
            {"n":"Powder Blue","h":"#A9C2D1","note":"Hero. Lifts your face more than any other colour.","hero":true},
            {"n":"Periwinkle","h":"#9AA4C8","note":"Blue with a touch of lavender."},
            {"n":"Cornflower","h":"#8590B0","note":"Mid blue for knits and dresses."},
            {"n":"Slate Blue","h":"#5E6E84","note":"Your denim anchor."},
            {"n":"Soft Navy","h":"#3C4658","note":"Use it wherever you'd use black."}
          ],
          wrong: [
            {"n":"Cobalt","h":"#1F4FC8","note":"too bright"},
            {"n":"Turquoise","h":"#14B3C4","note":"too clear"},
            {"n":"Bright indigo","h":"#3B2F9E","note":"too saturated"}
          ],
        },
        {
          id: "yellow",
          fam: "Yellow",
          sub: "Your hardest colour. Keep it pale and lemony, with a little grey in it.",
          tip: "Test yellows in daylight next to Lemon Ice on your screen. If the item looks golden or creamy beside it, it's warm. When yellow is near your face, put Powder Blue, Lavender or Dove Grey at the collar.",
          rungs: [
            {"n":"Lemon Ice","h":"#EAE8CF","note":"Lightest and safest. Blouses under a cool cardigan."},
            {"n":"Soft Lemon","h":"#DDDAAE","note":"Pale lemon, not butter."},
            {"n":"Primrose Grey","h":"#CBC8A2","note":"Greyed lemon. Easier near the face than a clear yellow."},
            {"n":"Greyed Citron","h":"#B0AD8A","note":"The deepest yellow to try. Wear it with blue or lavender."}
          ],
          wrong: [
            {"n":"Butter","h":"#F2DE93","note":"warm, creamy"},
            {"n":"Golden","h":"#F0B92E","note":"gold undertone"},
            {"n":"Mustard","h":"#CE9A1C","note":"yellow-brown"}
          ],
        },
      ],
    },
    {
      title: "Secondaries",
      sub: "Mixed from two primaries: green, purple and orange.",
      extraTitle: "Orange",
      extra: "Orange isn't in your palette. When you want that warmth, reach for Soft Watermelon or Dusty Rose instead.",
      fams: [
        {
          id: "green",
          fam: "Green",
          sub: "Grey-greens. They calm redness in your skin.",
          rungs: [
            {"n":"Pale Mint","h":"#D2DDD7","note":"Soft shirting and knitwear."},
            {"n":"Cool Mint","h":"#AEC0B8"},
            {"n":"Cool Sage","h":"#9DAE9C","note":"Quiet and easy to pair."},
            {"n":"Grey Green","h":"#7C8C80","note":"Mid-depth. Good in linen and wool."},
            {"n":"Pine Slate","h":"#45554B","note":"The deep end. Coats and trousers."}
          ],
          wrong: [
            {"n":"Olive","h":"#7A7A2E","note":"yellow-green"},
            {"n":"Lime","h":"#A7C83A","note":"too bright"},
            {"n":"Kelly","h":"#1E9A4A","note":"too clear"}
          ],
        },
        {
          id: "purple",
          fam: "Purple",
          sub: "Your home turf. The lowest-risk family to shop.",
          rungs: [
            {"n":"Pale Lilac","h":"#DDD6E3","note":"Whisper-light shirts and knits."},
            {"n":"Lavender","h":"#B3A9C6","note":"Hero.","hero":true},
            {"n":"Mauve","h":"#9C8696","note":"Greyed purple. Almost a neutral."},
            {"n":"Cool Plum","h":"#8C6B7E","note":"Hero. Matches the depth of your hair.","hero":true},
            {"n":"Muted Violet","h":"#6B5783","note":"Occasion dresses."},
            {"n":"Aubergine","h":"#4A3355","note":"Anchor for coats and trousers."}
          ],
          wrong: [
            {"n":"Electric violet","h":"#7A2BE2","note":"too clear"},
            {"n":"Magenta","h":"#D0208A","note":"too bright"},
            {"n":"Plum brown","h":"#7A5A50","note":"warm, muddy"}
          ],
        },
      ],
    },
    {
      title: "Tertiaries",
      sub: "In-between colours like red-violet and blue-green. Many of your best colours live here.",
      fams: [
        {
          id: "pink",
          fam: "Pink",
          sub: "Red-violet. Dusty, never sugary.",
          rungs: [
            {"n":"Pale Rose","h":"#E3CFD3","note":"Soft blouses and knits."},
            {"n":"Dusty Pink","h":"#C99BA4","note":"Hero.","hero":true},
            {"n":"Dusty Rose","h":"#BE8E96","note":"Easy with grey and navy."},
            {"n":"Antique Rose","h":"#A77A86","note":"Mid pink with depth."},
            {"n":"Deep Rose","h":"#85596A","note":"Deep pink for layers and skirts."}
          ],
          wrong: [
            {"n":"Bubblegum","h":"#F49CC2","note":"too sweet"},
            {"n":"Peach","h":"#F3B593","note":"warm"},
            {"n":"Fuchsia","h":"#D81F86","note":"too bright"}
          ],
        },
        {
          id: "teal",
          fam: "Teal",
          sub: "Blue-green, softened with grey.",
          rungs: [
            {"n":"Aqua Grey","h":"#BCCDCB"},
            {"n":"Soft Teal","h":"#74908F"},
            {"n":"Teal Slate","h":"#587A7F","note":"Knitwear and dresses."},
            {"n":"Deep Spruce","h":"#3E5C5A","note":"Coats and trousers."},
            {"n":"Deep Teal","h":"#2E474C","note":"Almost a neutral. Use it like navy."}
          ],
          wrong: [
            {"n":"Turquoise","h":"#14B3C4","note":"too clear"},
            {"n":"Jade","h":"#00A07A","note":"too bright"},
            {"n":"Emerald","h":"#0F8A55","note":"too clear"}
          ],
        },
      ],
    },
    {
      title: "Neutrals",
      sub: "Whites, greys, black and browns. They ground an outfit.",
      fams: [
        {
          id: "white",
          fam: "White & cream",
          sub: "Soft whites with a grey, blue or pink cast. In shops these are often called soft white, chalk, pearl or oyster.",
          isWhite: true,
          rungs: [
            {"n":"Soft White","h":"#EDECE8","note":"Your everyday white. Shirts, tees, trousers."},
            {"n":"Chalk","h":"#EBEBE7","note":"Matt, slightly grey white."},
            {"n":"Ice White","h":"#E6EAED","note":"White with a blue cast. Crisp without being stark."},
            {"n":"Lilac White","h":"#E8E5EB","note":"White with a hint of lavender."},
            {"n":"Pink Pearl","h":"#EAE3E3","note":"White with a hint of rose. Kind to your skin."},
            {"n":"Pearl","h":"#E6E4E1","note":"Soft grey-white, often with a slight sheen."},
            {"n":"Cloud","h":"#DFE0E0","note":"Pale grey-white. Also sold as mist or light grey."},
            {"n":"Cool Cream","h":"#E6E1D4","note":"Your cream: greyed, no yellow. Check it isn't ivory."},
            {"n":"Oyster","h":"#DDD8CF","note":"Grey-beige white. Winter white and knits."},
            {"n":"Cool Stone","h":"#D3CFC8","note":"The deepest of your whites. Trousers and coats."}
          ],
          wrong: [
            {"n":"Brilliant white","h":"#FFFFFF","note":"stark at the collar"},
            {"n":"Ivory","h":"#F5ECCF","note":"yellow cream"},
            {"n":"Ecru","h":"#E6D9BC","note":"yellow-beige"}
          ],
        },
        {
          id: "grey",
          fam: "Grey & black",
          sub: "Cool greys running down to black. Black stays below the waist.",
          rungs: [
            {"n":"Dove Grey","h":"#C9C8C5"},
            {"n":"Soft Grey","h":"#B7B9BC"},
            {"n":"Pewter","h":"#8F9196","note":"Mid grey. Pairs with every colour here."},
            {"n":"Cool Grey","h":"#6D7076"},
            {"n":"Cool Charcoal","h":"#4A4B50","note":"Your softest dark."},
            {"n":"Soft Black","h":"#2F3034","note":"Near-black for coats and trousers.","z":["coat","lower"]},
            {"n":"Black","h":"#141414","note":"Trousers, shoes and bags only.","z":["lower"]}
          ],
          wrong: [
            {"n":"Warm greige","h":"#A89E86","note":"yellow-grey"},
            {"n":"Brown grey","h":"#6B6258","note":"warm"}
          ],
        },
        {
          id: "brown",
          fam: "Brown",
          sub: "Cool, rosy browns only. Think mushroom and cocoa, not camel.",
          rungs: [
            {"n":"Cool Taupe","h":"#A39A93","note":"Your beige."},
            {"n":"Mushroom","h":"#8E837E","note":"Soft brown for knits."},
            {"n":"Rose Brown","h":"#7A6368","note":"Brown with a hint of plum."},
            {"n":"Cool Cocoa","h":"#5D4E50","note":"Deep brown for coats and boots."},
            {"n":"Espresso Plum","h":"#3E3336","note":"Your darkest brown. Use it like charcoal."}
          ],
          wrong: [
            {"n":"Camel","h":"#C19A6B","note":"your clearest fail"},
            {"n":"Chocolate","h":"#6B3E26","note":"warm"},
            {"n":"Rust","h":"#A4481F","note":"orange-brown"}
          ],
        },
      ],
    },
    {
      title: "Accessories",
      sub: "Hats count as your face. Shoes, belts and bags sit outside the contrast budget, so they're more forgiving.",
      fams: [
        {
          id: "hat",
          fam: "Hat",
          sub: "A hat is nearer your face than your top, so it follows the Face rule (v3–6). A dark hat drains you just like a dark collar.",
          rungs: [
            {"n":"Powder Blue","h":"#A9C2D1","note":"Sun hats and knitted beanies.","hero":true,"z":["face"]},
            {"n":"Lavender","h":"#B3A9C6","hero":true,"z":["face"]},
            {"n":"Dusty Pink","h":"#C99BA4","hero":true,"z":["face"]},
            {"n":"Dove Grey","h":"#C9C8C5","note":"For straw, choose grey or bleached straw over golden.","z":["face"]},
            {"n":"Cool Taupe","h":"#A39A93","note":"Felt and wool hats.","z":["face"]},
            {"n":"Soft Teal","h":"#74908F","z":["face"]},
            {"n":"Cool Plum","h":"#8C6B7E","note":"The deepest hat to wear at your face.","hero":true,"z":["face"]}
          ],
          wrong: [
            {"n":"Golden straw","h":"#D9B56A","note":"yellow at the face"},
            {"n":"Black","h":"#141414","note":"too heavy at the face"},
            {"n":"Camel","h":"#C19A6B","note":"your clearest fail"}
          ],
        },
        {
          id: "shoe",
          fam: "Shoe",
          sub: "Shoes sit outside the contrast budget, so any depth works. Echo a colour from the outfit, or use a soft dark.",
          rungs: [
            {"n":"Soft White","h":"#EDECE8","note":"Trainers. Brilliant white is fine here too.","z":[]},
            {"n":"Dove Grey","h":"#C9C8C5","z":[]},
            {"n":"Cool Taupe","h":"#A39A93","note":"Your nude shoe.","z":[]},
            {"n":"Pewter","h":"#8F9196","note":"Metallic pewter or silver for evenings.","z":[]},
            {"n":"Slate Blue","h":"#5E6E84","note":"Suede and trainers.","z":[]},
            {"n":"Deep Wine","h":"#5E3340","note":"Colour that still sits low.","z":[]},
            {"n":"Soft Navy","h":"#3C4658","note":"Everyday dark shoe.","z":[]},
            {"n":"Cool Charcoal","h":"#4A4B50","z":[]},
            {"n":"Black","h":"#141414","note":"Fine on your feet.","z":[]}
          ],
          wrong: [
            {"n":"Tan","h":"#C69C6D","note":"yellow-beige"},
            {"n":"Cognac","h":"#9A5A2B","note":"orange-brown leather"},
            {"n":"Gold metallic","h":"#C9A646","note":"brassy"}
          ],
        },
        {
          id: "belt",
          fam: "Belt & bag",
          sub: "Match a belt to your trousers to lengthen, or echo your top. Pick silver, pewter or gunmetal buckles and hardware over yellow gold.",
          rungs: [
            {"n":"Cool Taupe","h":"#A39A93","note":"Soft neutral leather.","z":[]},
            {"n":"Mushroom","h":"#8E837E","note":"Brown that isn't tan.","z":[]},
            {"n":"Rose Brown","h":"#7A6368","note":"Your brown leather.","z":[]},
            {"n":"Cool Cocoa","h":"#5D4E50","note":"Deep brown leather.","z":[]},
            {"n":"Deep Wine","h":"#5E3340","note":"Berry leather.","z":[]},
            {"n":"Soft Navy","h":"#3C4658","z":[]},
            {"n":"Cool Charcoal","h":"#4A4B50","z":[]},
            {"n":"Pewter","h":"#8F9196","note":"Metallic or grey leather.","z":[]}
          ],
          wrong: [
            {"n":"Tan leather","h":"#B5835A","note":"orange-brown"},
            {"n":"Cognac","h":"#9A5A2B","note":"orange-brown"},
            {"n":"Gold hardware","h":"#C9A646","note":"brassy yellow"}
          ],
        },
      ],
    },
    {
      title: "Jewellery, glasses & make-up",
      sub: "These sit right at your face, so they follow the same cool, soft rules as your face colours.",
      fams: [
        {
          id: "metals",
          fam: "Jewellery & metal",
          sub: "Cool metals. Brushed or matte finishes are softer than high shine.",
          rungs: [
            {"n":"Silver","h":"#BFC1C2","note":"Your main metal.","z":[]},
            {"n":"White gold","h":"#D9D7D0","z":[]},
            {"n":"Soft rose gold","h":"#C9A19A","note":"Brushed, not shiny.","z":[]},
            {"n":"Gunmetal","h":"#5B5E62","z":[]},
            {"n":"Grey pearl","h":"#B9B7BA","z":[]},
            {"n":"Pink pearl","h":"#E3CFD3","z":[]},
            {"n":"Moonstone","h":"#D8DCE0","z":[]},
            {"n":"Rose quartz","h":"#D9B8C0","z":[]},
            {"n":"Amethyst","h":"#9C7FB0","z":[]}
          ],
          wrong: [
            {"n":"Yellow gold","h":"#D4AF37","note":"too warm"},
            {"n":"Brass","h":"#B5A642","note":"brassy"},
            {"n":"Copper","h":"#B87333","note":"orange"}
          ],
        },
        {
          id: "glasses",
          fam: "Glasses",
          sub: "Frames sit on your face all day. Soft cool colours are kinder than black.",
          rungs: [
            {"n":"Pewter","h":"#8F9196","z":[]},
            {"n":"Cool Grey","h":"#6D7076","z":[]},
            {"n":"Mauve","h":"#9C8696","z":[]},
            {"n":"Cool Plum","h":"#8C6B7E","z":[]},
            {"n":"Cool tortoise","h":"#7A6368","note":"Rosy-brown tortoiseshell.","z":[]},
            {"n":"Soft Navy","h":"#3C4658","z":[]}
          ],
          wrong: [
            {"n":"Golden tortoise","h":"#8B5A2B","note":"yellow-brown"},
            {"n":"Gold wire","h":"#D4AF37","note":"too warm"},
            {"n":"Jet black","h":"#0A0A0A","note":"too heavy"}
          ],
        },
        {
          id: "lips",
          fam: "Lips",
          sub: "Rosy, berry and mauve. Nothing coral or orange.",
          tip: "If a lipstick looks orange next to Cool Berry Red on your screen, it's warm.",
          rungs: [
            {"n":"Cool nude","h":"#B8948F","note":"Everyday.","z":[]},
            {"n":"Rose","h":"#B86E7E","z":[]},
            {"n":"Mauve pink","h":"#A87C8C","z":[]},
            {"n":"Raspberry","h":"#A55C6E","z":[]},
            {"n":"Soft berry","h":"#94505C","note":"Your red lip.","z":[]},
            {"n":"Plum","h":"#7B4E62","note":"Evenings.","z":[]}
          ],
          wrong: [
            {"n":"Coral","h":"#EE7A5E","note":"orange"},
            {"n":"Orange red","h":"#D9442B","note":"warm"},
            {"n":"Peach nude","h":"#D9A07E","note":"warm"},
            {"n":"Brown nude","h":"#9B6B52","note":"muddy"}
          ],
        },
        {
          id: "cheeks",
          fam: "Blush & contour",
          sub: "Soft cool pinks. Contour with a cool taupe instead of bronzer.",
          rungs: [
            {"n":"Soft rose","h":"#D39AA3","z":[]},
            {"n":"Cool pink","h":"#C99BA4","z":[]},
            {"n":"Plum rose","h":"#A77A86","z":[]},
            {"n":"Taupe contour","h":"#A39A93","z":[]}
          ],
          wrong: [
            {"n":"Peach","h":"#F3B593","note":"warm"},
            {"n":"Coral","h":"#EE7A5E","note":"orange"},
            {"n":"Bronzer","h":"#B07A4E","note":"orange-brown"}
          ],
        },
        {
          id: "eyes",
          fam: "Eyes",
          sub: "Greyed taupes, mauves and plums. Charcoal, navy or brown-black liner and mascara are softer than jet black.",
          rungs: [
            {"n":"Taupe","h":"#A39A93","z":[]},
            {"n":"Mushroom","h":"#8E837E","z":[]},
            {"n":"Soft grey","h":"#8F9196","z":[]},
            {"n":"Mauve","h":"#9C8696","z":[]},
            {"n":"Plum","h":"#7B4E62","z":[]},
            {"n":"Navy liner","h":"#3C4658","z":[]},
            {"n":"Charcoal","h":"#4A4B50","note":"Liner and mascara.","z":[]}
          ],
          wrong: [
            {"n":"Gold","h":"#D4AF37","note":"warm"},
            {"n":"Copper","h":"#B87333","note":"orange"},
            {"n":"Orange-brown","h":"#A0522D","note":"warm"}
          ],
        },
        {
          id: "nails",
          fam: "Nails",
          sub: "Any colour from your Yes ladders works. These are the easiest.",
          rungs: [
            {"n":"Pale Rose","h":"#E3CFD3","z":[]},
            {"n":"Dusty Rose","h":"#BE8E96","z":[]},
            {"n":"Mauve","h":"#9C8696","z":[]},
            {"n":"Cool Berry Red","h":"#94505C","z":[]},
            {"n":"Deep Wine","h":"#5E3340","z":[]},
            {"n":"Soft Navy","h":"#3C4658","z":[]}
          ],
          wrong: [
            {"n":"Coral","h":"#EE7A5E","note":"orange"},
            {"n":"Tomato","h":"#D9442B","note":"orange-red"},
            {"n":"Gold glitter","h":"#D4AF37","note":"warm"}
          ],
        },
      ],
    },
  ],

  no: [
    {
      fam: "Yellows & golds",
      sub: "Golden, buttery or mustardy yellows.",
      rungs: [
        {"n":"Butter","h":"#F2DE93","note":"Creamy and warm.","inst":"Lemon Ice"},
        {"n":"Golden Yellow","h":"#F0B92E","note":"Gold undertone.","inst":"Soft Lemon"},
        {"n":"Mustard","h":"#CE9A1C","note":"Warm yellow-brown.","inst":"Greyed Citron"},
        {"n":"Ochre","h":"#B07D1E","note":"Brown-gold.","inst":"Cool Taupe"},
        {"n":"Olive Gold","h":"#7F6B22","note":"Muddy and warm.","inst":"Grey Green"}
      ],
    },
    {
      fam: "Oranges & corals",
      sub: "Any colour with orange in it.",
      rungs: [
        {"n":"Peach","h":"#F3B593","note":"Warm pink-orange.","inst":"Pale Rose"},
        {"n":"Apricot","h":"#F2A35E","note":"Orange-based.","inst":"Dusty Pink"},
        {"n":"Coral","h":"#EE7A5E","note":"Orange-pink.","inst":"Soft Watermelon"},
        {"n":"Orange","h":"#E8762A","note":"Warm and loud.","inst":"Rose Red"},
        {"n":"Terracotta","h":"#B85A3A","note":"Earthy orange.","inst":"Cool Raspberry"},
        {"n":"Burnt Orange","h":"#9C4A1C","note":"Deep warm orange.","inst":"Cranberry"}
      ],
    },
    {
      fam: "Orange-reds",
      sub: "Reds that lean orange or brown.",
      rungs: [
        {"n":"Tomato","h":"#D9442B","note":"Orange underneath.","inst":"Rose Red"},
        {"n":"Scarlet","h":"#E0231C","note":"Too bright and warm.","inst":"Cool Berry Red"},
        {"n":"Brick","h":"#9E4A34","note":"Brown-orange.","inst":"Cranberry"},
        {"n":"Oxblood","h":"#5B2622","note":"Brown, not berry.","inst":"Deep Wine"}
      ],
    },
    {
      fam: "Warm browns",
      sub: "Golden and orange-based browns.",
      rungs: [
        {"n":"Tan","h":"#D2B48C","note":"Yellow-beige.","inst":"Cool Cream"},
        {"n":"Camel","h":"#C19A6B","note":"Your clearest fail.","inst":"Cool Taupe"},
        {"n":"Caramel","h":"#A8723E","note":"Orange-brown.","inst":"Mushroom"},
        {"n":"Chestnut","h":"#7B4A2A","note":"Red-orange brown.","inst":"Rose Brown"},
        {"n":"Chocolate","h":"#4E2E1E","note":"Warm and heavy.","inst":"Cool Cocoa"}
      ],
    },
    {
      fam: "Warm whites & creams",
      sub: "Whites with yellow or beige in them. They make your skin look sallow.",
      isWhite: true,
      rungs: [
        {"n":"Brilliant White","h":"#FFFFFF","note":"Too stark at the collar. Fine for trainers and trousers.","inst":"Soft White","cond":true},
        {"n":"Antique White","h":"#F4EDDF","note":"Yellowed white.","inst":"Chalk"},
        {"n":"Ivory","h":"#F5ECCF","note":"Yellow cream.","inst":"Cool Cream"},
        {"n":"Vanilla","h":"#F3E5B5","note":"Buttery.","inst":"Lemon Ice"},
        {"n":"Cream","h":"#F1E4C3","note":"Warm yellow cream.","inst":"Cool Cream"},
        {"n":"Champagne","h":"#EBD9B4","note":"Gold-beige.","inst":"Pink Pearl"},
        {"n":"Ecru","h":"#E6D9BC","note":"Unbleached yellow-beige.","inst":"Oyster"},
        {"n":"Parchment","h":"#E3D5B8","note":"Aged, yellowish.","inst":"Oyster"},
        {"n":"Oatmeal","h":"#D8C8A8","note":"Warm beige.","inst":"Cool Stone"}
      ],
    },
    {
      fam: "Warm greys & beiges",
      sub: "Greys and beiges with yellow or brown underneath.",
      rungs: [
        {"n":"Beige","h":"#D8C4A0","note":"Yellow beige.","inst":"Cool Cream"},
        {"n":"Sand","h":"#C8B48E","note":"Golden.","inst":"Cool Taupe"},
        {"n":"Greige","h":"#A89E86","note":"Yellow-grey.","inst":"Soft Grey"},
        {"n":"Khaki Grey","h":"#8A8470","note":"Green-yellow grey.","inst":"Pewter"},
        {"n":"Brown Grey","h":"#6B6258","note":"Warm and muddy.","inst":"Cool Grey"}
      ],
    },
    {
      fam: "Warm & bright greens",
      sub: "Yellow-greens and clear greens.",
      rungs: [
        {"n":"Lime","h":"#A7C83A","note":"Too bright.","inst":"Pale Mint"},
        {"n":"Khaki","h":"#9A8F5E","note":"Yellow-green.","inst":"Cool Sage"},
        {"n":"Kelly","h":"#1E9A4A","note":"Too clear.","inst":"Grey Green"},
        {"n":"Olive","h":"#7A7A2E","note":"Warm green.","inst":"Grey Green"},
        {"n":"Army","h":"#4B5320","note":"Muddy yellow-green.","inst":"Pine Slate"}
      ],
    },
    {
      fam: "Brights",
      sub: "Clear, saturated colours overpower soft colouring.",
      rungs: [
        {"n":"Bubblegum","h":"#F49CC2","note":"Too sweet.","inst":"Dusty Pink"},
        {"n":"Fuchsia","h":"#D81F86","note":"Too bright.","inst":"Cool Raspberry"},
        {"n":"Electric Violet","h":"#7A2BE2","note":"Too clear.","inst":"Muted Violet"},
        {"n":"Cobalt","h":"#1F4FC8","note":"Too bright.","inst":"Cornflower"},
        {"n":"Turquoise","h":"#14B3C4","note":"Too clear.","inst":"Soft Teal"},
        {"n":"Emerald","h":"#0F8A55","note":"Too clear.","inst":"Teal Slate"}
      ],
    },
    {
      fam: "Jet black",
      sub: "Conditional. Fine away from your face.",
      rungs: [
        {"n":"Jet Black","h":"#0A0A0A","note":"Too heavy at the collar. Fine below the waist.","inst":"Soft Navy","cond":true}
      ],
    },
  ],

  denim: [
    {"n":"Faded wash","h":"#93A2B8"},
    {"n":"Mid (anchor)","h":"#5E6E84"},
    {"n":"Raw / deep","h":"#3C4658"}
  ],

  combos: [
    {"title":"Tonal lavender","parts":["Lavender","Mauve","Cool Plum"]},
    {"title":"Blue on blue","parts":["Powder Blue","Periwinkle","Faded wash"]},
    {"title":"Rose & dove","parts":["Dusty Pink","Dove Grey","Cool Taupe"]},
    {"title":"Mint & sage","parts":["Cool Mint","Cool Sage","Soft Teal"]},
    {"title":"Denim day","parts":["Dusty Rose","Cool Taupe","Mid (anchor)"]},
    {"title":"Periwinkle & plum","parts":["Periwinkle","Cornflower","Cool Plum"]},
    {"title":"Raspberry & charcoal","parts":["Cool Raspberry","Cool Plum","Cool Charcoal"]},
    {"title":"Berry & navy","parts":["Cool Berry Red","Slate Blue","Soft Navy"]},
    {"title":"Deep evening","parts":["Cool Plum","Aubergine","Soft Navy"]},
    {"title":"Spruce & wine","parts":["Soft Teal","Deep Spruce","Deep Wine"]}
  ],
};
