// Chloe: Soft Summer (leaning Deep) palette data
// Extracted from the earlier colour card on 7 Dec 2026. Edit colours here: one line per colour.
// n = name, h = hex, note = advice, hero = lifts the face, z = hand-set zones (otherwise worked out from the hex).

export default {
  heroes: ["Dove Grey","Periwinkle","Powder Blue","Lavender","Dusty Pink","Heather Navy","Cool Plum","Soft Navy"],

  groups: [
    {
      title: "Primaries",
      sub: "Red, blue and yellow: the three colours every other colour is mixed from.",
      fams: [
        {
          id: "red",
          fam: "Red",
          sub: "Blue-based only. A good red for you looks pink or berry, never orange.",
          tip: "Not sure about a red? Open Cool Berry full screen and hold your phone next to the item. If the item looks orange or brown beside it, it's a warm red.",
          rungs: [
            {"n":"Soft Watermelon","h":"#C0707C","note":"The lightest red. Tops and scarves."},
            {"n":"Cool Berry","h":"#A86670","note":"The red in your powder blue cardigan's embroidery. Exactly the right red."},
            {"n":"Cool Berry Red","h":"#94505C","note":"Core red. Can come to the face."},
            {"n":"Cranberry","h":"#7B3F4D","note":"Deep red for coats and knitwear."},
            {"n":"Deep Wine","h":"#5E3340","note":"Your burgundy. Below the waist or a coat worn open."}
          ],
          wrong: [
            {"n":"Tomato","h":"#D9442B","note":"orange underneath"},
            {"n":"Scarlet","h":"#E0231C","note":"too bright"},
            {"n":"Brick","h":"#9E4A34","note":"brown-orange"}
          ],
        },
        {
          id: "blue",
          fam: "Blue",
          sub: "Your safest lane: greyed, cool and drapey. Nearly the whole ladder is wearable top to bottom.",
          tip: "Denim check for listings: cool washes look slightly grey-blue in photos; warm washes look green-gold at the seams. When unsure, ask the seller for a daylight photo.",
          rungs: [
            {"n":"Ice Blue","h":"#DCE6EE","note":"Palest usable blue. Shirting and soft knits. Crisper on you than optic white."},
            {"n":"Sky","h":"#BDD0E0","note":"Clear and light. Your incoming Sezane Emile cardigan sits here."},
            {"n":"Powder Blue","h":"#B3C9DC","note":"The signature. Near the face it does the most lifting of any colour you own.","hero":true},
            {"n":"Periwinkle","h":"#AAB4CC","note":"Signature hero. Wakes up your eyes.","hero":true},
            {"n":"Dusty Blue","h":"#8CA7BE","note":"The bridge tone. Links powder blue to navy without breaking the 3-step rule."},
            {"n":"Cornflower","h":"#94A3C1","note":"Mid-blue."},
            {"n":"Slate Blue","h":"#64809C","note":"Quietly polished. Workwear knits and midi dresses."},
            {"n":"Heather Navy","h":"#6C7A98","note":"Your hero colour. Cool navy with a violet lift, lovely in a heathered marl.","hero":true},
            {"n":"Greyed Denim","h":"#46617D","note":"Mid-dark washes with a cool grey cast."},
            {"n":"Soft Navy","h":"#2E4360","note":"Hero anchor and your black substitute. Bags, coats, tailoring.","hero":true}
          ],
          wrong: [
            {"n":"Turquoise","h":"#2EC4C6","note":"warm and loud"},
            {"n":"Electric royal","h":"#2C55E8","note":"too clear, too bright"},
            {"n":"Warm teal","h":"#1F8A70","note":"drifts green-warm"}
          ],
        },
        {
          id: "yellow",
          fam: "Yellow",
          sub: "Keep it pale and lemony with a little grey in it. Wear it away from your face, or with a hero colour at the collar.",
          tip: "Test yellows in daylight next to Lemon Ice on your screen. If the item looks golden or creamy beside it, it's warm.",
          rungs: [
            {"n":"Lemon Ice","h":"#EAE8CF","note":"Lightest and safest. Blouses under a cool cardigan."},
            {"n":"Soft Lemon","h":"#DDDAAE","note":"Pale lemon, not butter."},
            {"n":"Primrose Grey","h":"#CBC8A2","note":"Greyed lemon. Easier near the face than clear yellow."},
            {"n":"Greyed Citron","h":"#B0AD8A","note":"The deepest yellow to try. With blue or lavender."}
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
      extra: "Orange, coral and peach aren't in your palette. When you want warmth, reach for Soft Watermelon or Powder Pink instead.",
      fams: [
        {
          id: "green",
          fam: "Green",
          sub: "The trickiest family. Most high-street green is warm. Yours are greyed and blue-leaning: eucalyptus and spruce, never olive or lime.",
          tip: "Khaki, olive and warm sage dominate secondhand listings. If a green could be described as military or earthy, it's not yours.",
          rungs: [
            {"n":"Sea Mist","h":"#D8E2DC","note":"Barely-there grey-green. A softer alternative to ice blue."},
            {"n":"Eucalyptus","h":"#ABC0B4","note":"Safest light green. Beautiful with dusty pink."},
            {"n":"Cool Sage","h":"#8CA396","note":"Check carefully. High-street sage is usually yellowed. Yours reads grey first, green second."},
            {"n":"Greyed Jade","h":"#648779","note":"Mid-depth accent. Pairs with soft navy and greyed denim."},
            {"n":"Spruce","h":"#40615A","note":"Blue-green depth. Occasion dresses and coats."},
            {"n":"Deep Pine","h":"#29443F","note":"Alternative anchor to soft navy below the waist."}
          ],
          wrong: [
            {"n":"Olive","h":"#77802F","note":"yellow-brown base"},
            {"n":"Lime","h":"#9BC53D","note":"loud and yellow"},
            {"n":"Kelly","h":"#3BB143","note":"too clear"}
          ],
        },
        {
          id: "purple",
          fam: "Purple",
          sub: "Your accent family: soft, cool, slightly muted. Never warm or electric.",
          rungs: [
            {"n":"Pale Lilac","h":"#DDD6E3","note":"Whisper-light shirts and knits."},
            {"n":"Lavender","h":"#C5BDD1","note":"Confirmed hero. The lavender tank lives here.","hero":true},
            {"n":"Cool Lilac","h":"#B0A3C0","note":"Slightly deeper lavender."},
            {"n":"Mauve","h":"#9C8696","note":"Greyed purple. Almost a neutral."},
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
          sub: "Muted, cool, rose-based. If a pink looks mixed with grey and a drop of blue, it's yours. If it's been mixed with peach, walk away.",
          tip: "Screenshot test: hold a listing photo next to Dusty Pink. If the listing looks yellowed or browned beside it, it's warm.",
          rungs: [
            {"n":"Shell Pink","h":"#EAD5DA","note":"Low-impact. Tonal columns and layering rather than a solo near-face piece."},
            {"n":"Cool Rose","h":"#D8C2CB","note":"Soft pink. With sky blue for misty-garden softness."},
            {"n":"Powder Pink","h":"#DDBAC4","note":"Everyday tee and knit territory. Pairs with greyed denim and slate blue."},
            {"n":"Dusty Rose","h":"#C9A8AC","note":"Muted pink. With cool plum for a deeper pairing."},
            {"n":"Dusty Pink","h":"#C08D9B","note":"Near-face colour that actually lifts. Cropped top + dark high-rise is the formula.","hero":true},
            {"n":"Rose Mauve","h":"#A96E85","note":"Everyday-elevated. Your lip colour in fabric form. Lovely with soft navy."},
            {"n":"Muted Raspberry","h":"#94506B","note":"Statement without shouting. Dresses and occasion knits."},
            {"n":"Cool Plum","h":"#6E3D56","note":"Hero anchor. Works near the face, below the waist and in outerwear.","hero":true}
          ],
          wrong: [
            {"n":"Salmon","h":"#F2A38E","note":"orange base"},
            {"n":"Peach blush","h":"#F2BFA4","note":"yellowed pink"},
            {"n":"Rose gold","h":"#C88A7B","note":"brown-warm rose"}
          ],
        },
        {
          id: "teal",
          fam: "Teal",
          sub: "Muted blue-greens, cool throughout. The failure point is saturation, not depth: any teal goes off-palette once it brightens.",
          tip: "Silver hardware holds across all four teals. With soft navy, keep three value steps between them or it reads as a mismatch.",
          rungs: [
            {"n":"Harbour Mist","h":"#82A6A8","note":"Safest all-rounder. Reads soft grey-teal rather than aqua. Best with powder blue."},
            {"n":"Slate Teal","h":"#5D858A","note":"The bridge. Sits beside soft navy, takes dusty pink, and is the one rung that pairs with cool plum."},
            {"n":"Petrol","h":"#3E6771","note":"Where the Abercrombie cardigan sits. Put dusty pink over it rather than beside the lighter rungs."},
            {"n":"Deep Pine Teal","h":"#274954","note":"Deepest keeper. Behaves like navy with a green lean."}
          ],
          wrong: [
            {"n":"Jewel turquoise","h":"#1FB5B0","note":"too bright"},
            {"n":"Jade","h":"#00A07A","note":"too clear"},
            {"n":"Emerald","h":"#0F8A55","note":"too saturated"}
          ],
        },
      ],
    },
    {
      title: "Neutrals",
      sub: "Whites, cool greys and near-blacks. Beige, taupe and brown aren't yours: greys and navy do that job.",
      fams: [
        {
          id: "white",
          fam: "White",
          sub: "The narrowest family you own. Optic white is too stark and warm cream is a documented avoid. Your whites are soft, grey-cast off-whites.",
          isWhite: true,
          rungs: [
            {"n":"Soft White","h":"#F6F6F4","note":"Your white. Tees, shirting, trainers."},
            {"n":"Cloud","h":"#ECEFF2","note":"Blue-cast white. The crispest you should go. Shirts under navy."},
            {"n":"Pearl","h":"#E8E9E7","note":"Grey-cast off-white for knits and drapey fabrics."},
            {"n":"Chalk","h":"#E2E1DE","note":"Deepest usable off-white. Anything murkier drifts warm."}
          ],
          wrong: [
            {"n":"Optic white","h":"#FFFFFF","note":"too stark"},
            {"n":"Warm cream","h":"#F3E9D2","note":"documented avoid"},
            {"n":"Ivory","h":"#F7EFDB","note":"yellowed"}
          ],
        },
        {
          id: "grey",
          fam: "Grey",
          sub: "Your true neutral, but only while it stays blue-cool. Once a grey drifts toward beige it becomes greige.",
          tip: "Cool greys photograph slightly blue or lilac; warm greys photograph slightly khaki. If a listing calls it stone or mushroom, it has left your palette.",
          rungs: [
            {"n":"Silver Mist","h":"#E4E4EA","note":"Palest grey. Cleaner on you than optic white."},
            {"n":"Dove Grey","h":"#C7C8D1","note":"Hero neutral. Lifts your eyes and evens your skin.","hero":true},
            {"n":"French Grey","h":"#B9BEC6","note":"Grey with a slight lavender cast."},
            {"n":"Silver Grey","h":"#A5A7B4","note":"Workhorse mid-grey. Matches your silver hardware."},
            {"n":"Slate Grey","h":"#7D8090","note":"Trousers, skirts and structured pieces."},
            {"n":"Storm","h":"#565A6B","note":"Blue-cast deep grey. A softer alternative to navy for tailoring."},
            {"n":"Charcoal","h":"#383C4A","note":"Anchor depth. Interchangeable with soft navy."}
          ],
          wrong: [
            {"n":"Greige","h":"#B8AFA1","note":"beige in disguise"},
            {"n":"Mushroom","h":"#A79383","note":"warm brown-grey"},
            {"n":"Stone","h":"#8E8578","note":"yellowed grey"}
          ],
        },
        {
          id: "black",
          fam: "Black",
          sub: "Jet black is harsher than your colouring, but your deep lean means near-blacks work. The trick is black with an undertone.",
          tip: "Near-black against your light heroes is a 5–6 step jump. Bridge it with slate, dusty blue or silver grey, or keep black below the waist.",
          rungs: [
            {"n":"Soft Black","h":"#3A3A42","note":"Charcoal-black. Your near-face black for knits and dresses.","z":["face","coat","lower"]},
            {"n":"Pine Black","h":"#232E2C","note":"Green-cast black for coats and boots.","z":["coat","lower"]},
            {"n":"Ink","h":"#23283A","note":"Navy-black. Reads black indoors, navy in daylight.","z":["coat","lower"]},
            {"n":"Plum Black","h":"#2E2531","note":"Black with cool plum underneath. The most flattering black you can wear.","z":["mid","coat","lower"]},
            {"n":"Near Black","h":"#1C1C20","note":"Deepest usable. Below the waist and shoes.","z":["lower"]}
          ],
          wrong: [
            {"n":"Jet black","h":"#000000","note":"harsh near the face"},
            {"n":"Espresso black","h":"#2A211B","note":"warm brown-black"},
            {"n":"Bitter chocolate","h":"#33291E","note":"brown pretending"}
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
          sub: "A hat sits nearer your face than your top, so use face colours (v3–6). A dark hat shadows you like a dark collar.",
          rungs: [
            {"n":"Powder Blue","h":"#B3C9DC","note":"Sun hats and beanies.","hero":true,"z":["face"]},
            {"n":"Periwinkle","h":"#AAB4CC","hero":true,"z":["face"]},
            {"n":"Lavender","h":"#C5BDD1","hero":true,"z":["face"]},
            {"n":"Dusty Pink","h":"#C08D9B","hero":true,"z":["face"]},
            {"n":"Dove Grey","h":"#C7C8D1","note":"For straw, choose grey or bleached straw over golden.","hero":true,"z":["face"]},
            {"n":"French Grey","h":"#B9BEC6","note":"Felt and wool.","z":["face"]},
            {"n":"Rose Mauve","h":"#A96E85","note":"The deepest hat to wear at your face.","z":["face"]}
          ],
          wrong: [
            {"n":"Golden straw","h":"#D9B56A","note":"yellow at the face"},
            {"n":"Jet black","h":"#000000","note":"too heavy"},
            {"n":"Camel","h":"#C19A6B","note":"warm"}
          ],
        },
        {
          id: "shoe",
          fam: "Shoe",
          sub: "Shoes sit outside the contrast budget, so any depth works. Echo a colour from the outfit or use a soft dark.",
          rungs: [
            {"n":"Soft White","h":"#F6F6F4","note":"Trainers. Optic white is fine on your feet.","z":[]},
            {"n":"Dove Grey","h":"#C7C8D1","z":[]},
            {"n":"Silver Grey","h":"#A5A7B4","note":"Metallic silver for evenings.","z":[]},
            {"n":"Slate Blue","h":"#64809C","note":"Suede and trainers.","z":[]},
            {"n":"Cool Plum","h":"#6E3D56","note":"Colour that still sits low.","z":[]},
            {"n":"Soft Navy","h":"#2E4360","note":"Everyday dark shoe.","z":[]},
            {"n":"Storm","h":"#565A6B","z":[]},
            {"n":"Near Black","h":"#1C1C20","note":"Mary-Janes and boots.","z":[]}
          ],
          wrong: [
            {"n":"Tan","h":"#C69C6D","note":"yellow-beige"},
            {"n":"Cognac","h":"#9A5A2B","note":"orange-brown"},
            {"n":"Gold metallic","h":"#C9A646","note":"brassy"}
          ],
        },
        {
          id: "belt",
          fam: "Belt & bag",
          sub: "Silver is your hardware standard. Match a belt to trousers to lengthen, or echo your top.",
          rungs: [
            {"n":"Silver Grey","h":"#A5A7B4","note":"Grey or metallic leather.","z":[]},
            {"n":"Slate Grey","h":"#7D8090","z":[]},
            {"n":"Soft Navy","h":"#2E4360","note":"Your navy bag lives here.","z":[]},
            {"n":"Cool Plum","h":"#6E3D56","note":"Berry-plum leather.","z":[]},
            {"n":"Plum Black","h":"#2E2531","note":"Your softest black leather.","z":[]},
            {"n":"Ink","h":"#23283A","z":[]},
            {"n":"Charcoal","h":"#383C4A","z":[]}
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
          sub: "Silver first. Brushed or matte finishes are softer than high shine.",
          rungs: [
            {"n":"Silver","h":"#BFC1C2","note":"Your hardware standard.","z":[]},
            {"n":"White gold","h":"#D9D7D0","z":[]},
            {"n":"Soft rose gold","h":"#C9A19A","note":"Brushed, not shiny.","z":[]},
            {"n":"Grey pearl","h":"#B9B7BA","z":[]},
            {"n":"Pink pearl","h":"#EAD5DA","z":[]},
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
            {"n":"Silver Grey","h":"#A5A7B4","z":[]},
            {"n":"Slate Grey","h":"#7D8090","z":[]},
            {"n":"Cool Lilac","h":"#B0A3C0","z":[]},
            {"n":"Rose Mauve","h":"#A96E85","z":[]},
            {"n":"Storm","h":"#565A6B","z":[]},
            {"n":"Soft Navy","h":"#2E4360","z":[]}
          ],
          wrong: [
            {"n":"Golden tortoise","h":"#8B5A2B","note":"yellow-brown"},
            {"n":"Gold wire","h":"#D4AF37","note":"too warm"},
            {"n":"Jet black","h":"#000000","note":"too heavy"}
          ],
        },
        {
          id: "lips",
          fam: "Lips",
          sub: "Rosy, berry and mauve. Nothing coral or orange.",
          tip: "If a lipstick looks orange next to Cool Berry on your screen, it's warm.",
          rungs: [
            {"n":"Powder Pink","h":"#DDBAC4","note":"Sheer, everyday.","z":[]},
            {"n":"Dusty Pink","h":"#C08D9B","z":[]},
            {"n":"Rose Mauve","h":"#A96E85","note":"Your everyday-elevated lip.","z":[]},
            {"n":"Cool Berry","h":"#A86670","note":"Your red lip.","z":[]},
            {"n":"Muted Raspberry","h":"#94506B","z":[]},
            {"n":"Cool Plum","h":"#6E3D56","note":"Evenings.","z":[]}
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
          sub: "Soft cool pinks. Contour with a cool grey-mauve instead of bronzer.",
          rungs: [
            {"n":"Shell Pink","h":"#EAD5DA","note":"Highlight.","z":[]},
            {"n":"Powder Pink","h":"#DDBAC4","z":[]},
            {"n":"Dusty Pink","h":"#C08D9B","z":[]},
            {"n":"Rose Mauve","h":"#A96E85","z":[]},
            {"n":"Cool contour","h":"#9A93A0","note":"Grey-mauve shade.","z":[]}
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
          sub: "Cool greys, lilacs and plums. Charcoal or navy liner and soft black mascara are gentler than jet black.",
          rungs: [
            {"n":"Dove Grey","h":"#C7C8D1","z":[]},
            {"n":"French Grey","h":"#B9BEC6","z":[]},
            {"n":"Cool Lilac","h":"#B0A3C0","z":[]},
            {"n":"Slate Grey","h":"#7D8090","z":[]},
            {"n":"Cool Plum","h":"#6E3D56","z":[]},
            {"n":"Navy liner","h":"#2E4360","z":[]},
            {"n":"Soft Black","h":"#3A3A42","note":"Mascara.","z":[]}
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
            {"n":"Shell Pink","h":"#EAD5DA","z":[]},
            {"n":"Dusty Pink","h":"#C08D9B","z":[]},
            {"n":"Rose Mauve","h":"#A96E85","z":[]},
            {"n":"Lavender","h":"#C5BDD1","z":[]},
            {"n":"Muted Raspberry","h":"#94506B","z":[]},
            {"n":"Cool Plum","h":"#6E3D56","z":[]},
            {"n":"Soft Navy","h":"#2E4360","z":[]}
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
      sub: "Mustard and warm yellow are outside your palette.",
      rungs: [
        {"n":"Butter","h":"#F2DE93","note":"Creamy and warm.","inst":"Lemon Ice"},
        {"n":"Golden Yellow","h":"#F0B92E","note":"Gold undertone.","inst":"Soft Lemon"},
        {"n":"Mustard","h":"#CE9A1C","note":"Warm yellow-brown.","inst":"Greyed Citron"},
        {"n":"Ochre","h":"#B07D1E","note":"Brown-gold.","inst":"Silver Grey"},
        {"n":"Olive Gold","h":"#7F6B22","note":"Muddy and warm.","inst":"Cool Sage"}
      ],
    },
    {
      fam: "Oranges, corals & peach",
      sub: "Anything with orange in it, including salmon and peach pinks.",
      rungs: [
        {"n":"Peach","h":"#F3B593","note":"Yellowed pink.","inst":"Shell Pink"},
        {"n":"Salmon","h":"#F2A38E","note":"Orange base, not rose.","inst":"Powder Pink"},
        {"n":"Apricot","h":"#F2A35E","note":"Orange-based.","inst":"Dusty Pink"},
        {"n":"Coral","h":"#EE7A5E","note":"Orange-pink.","inst":"Soft Watermelon"},
        {"n":"Orange","h":"#E8762A","note":"Warm and loud.","inst":"Cool Berry"},
        {"n":"Terracotta","h":"#B85A3A","note":"Earthy orange.","inst":"Muted Raspberry"},
        {"n":"Burnt Orange","h":"#9C4A1C","note":"Deep warm orange.","inst":"Cranberry"}
      ],
    },
    {
      fam: "Warm reds",
      sub: "Tomato, scarlet and brick.",
      rungs: [
        {"n":"Tomato","h":"#D9442B","note":"Orange underneath.","inst":"Cool Berry"},
        {"n":"Scarlet","h":"#E0231C","note":"Too bright and warm.","inst":"Cool Berry Red"},
        {"n":"Brick","h":"#9E4A34","note":"Brown-orange.","inst":"Cranberry"},
        {"n":"Oxblood","h":"#5B2622","note":"Brown, not berry.","inst":"Deep Wine"}
      ],
    },
    {
      fam: "Browns, camel & warm beige",
      sub: "Your greys and navy do the job brown does for other people.",
      rungs: [
        {"n":"Tan","h":"#D2B48C","note":"Yellow-beige.","inst":"Chalk"},
        {"n":"Camel","h":"#C19A6B","note":"Warm.","inst":"Silver Grey"},
        {"n":"Caramel","h":"#A8723E","note":"Orange-brown.","inst":"Slate Grey"},
        {"n":"Chestnut","h":"#7B4A2A","note":"Red-orange brown.","inst":"Cool Plum"},
        {"n":"Chocolate","h":"#4E2E1E","note":"Warm and heavy.","inst":"Plum Black"},
        {"n":"Espresso black","h":"#2A211B","note":"Warm brown-black.","inst":"Ink"}
      ],
    },
    {
      fam: "Warm whites & creams",
      sub: "Whites with yellow or beige in them.",
      isWhite: true,
      rungs: [
        {"n":"Optic White","h":"#FFFFFF","note":"Too stark at the collar. Fine for trainers.","inst":"Soft White","cond":true},
        {"n":"Warm Cream","h":"#F3E9D2","note":"Documented avoid.","inst":"Pearl"},
        {"n":"Ivory","h":"#F7EFDB","note":"Yellowed white.","inst":"Cloud"},
        {"n":"Vanilla","h":"#F3E5B5","note":"Buttery.","inst":"Soft White"},
        {"n":"Ecru","h":"#E6D9BC","note":"Unbleached yellow-beige.","inst":"Chalk"},
        {"n":"Oatmeal","h":"#D8C8A8","note":"Warm beige.","inst":"Chalk"}
      ],
    },
    {
      fam: "Greige & warm greys",
      sub: "The beige drift. Greige is taupe's accomplice.",
      rungs: [
        {"n":"Greige","h":"#B8AFA1","note":"Beige in disguise.","inst":"Dove Grey"},
        {"n":"Taupe","h":"#A39A93","note":"Leans greige on you.","inst":"French Grey"},
        {"n":"Mushroom","h":"#A79383","note":"Warm brown-grey.","inst":"Silver Grey"},
        {"n":"Stone","h":"#8E8578","note":"Yellowed grey.","inst":"Slate Grey"},
        {"n":"Khaki Grey","h":"#8A8470","note":"Green-yellow grey.","inst":"Storm"}
      ],
    },
    {
      fam: "Olive & warm greens",
      sub: "Military and earthy greens.",
      rungs: [
        {"n":"Lime","h":"#9BC53D","note":"Loud and yellow.","inst":"Sea Mist"},
        {"n":"Khaki","h":"#9A8F5E","note":"Yellow-green.","inst":"Eucalyptus"},
        {"n":"Kelly","h":"#3BB143","note":"Too clear.","inst":"Greyed Jade"},
        {"n":"Olive","h":"#77802F","note":"Yellow-brown base.","inst":"Greyed Jade"},
        {"n":"Army","h":"#4B5320","note":"Muddy yellow-green.","inst":"Deep Pine"}
      ],
    },
    {
      fam: "Brights & jewel tones",
      sub: "Clear, saturated colours overpower soft colouring.",
      rungs: [
        {"n":"Bubblegum","h":"#F49CC2","note":"Too sweet.","inst":"Dusty Pink"},
        {"n":"Fuchsia","h":"#D81F86","note":"Too bright.","inst":"Muted Raspberry"},
        {"n":"Electric Violet","h":"#7A2BE2","note":"Too clear.","inst":"Muted Violet"},
        {"n":"Royal Blue","h":"#2C55E8","note":"Too clear and bright.","inst":"Cornflower"},
        {"n":"Turquoise","h":"#2EC4C6","note":"Warm and loud.","inst":"Harbour Mist"},
        {"n":"Jade","h":"#00A07A","note":"Too bright.","inst":"Slate Teal"},
        {"n":"Warm Teal","h":"#1F8A70","note":"Green-warm drift.","inst":"Petrol"}
      ],
    },
    {
      fam: "Jet black",
      sub: "Conditional. Fine away from your face.",
      rungs: [
        {"n":"Jet Black","h":"#000000","note":"Harsh near the face. Fine below the waist.","inst":"Soft Black","cond":true}
      ],
    },
  ],

  denim: [
    {"n":"Faded wash","h":"#8CA7BE"},
    {"n":"Greyed Denim","h":"#46617D"},
    {"n":"Dark wash","h":"#2E4360"}
  ],

  combos: [
    {"title":"Dove × Lavender","parts":["Lavender","Dove Grey"]},
    {"title":"The cardigan formula","parts":["Powder Blue","Lavender","Cool Berry"]},
    {"title":"Heather Navy × Dove","parts":["Heather Navy","Dove Grey"]},
    {"title":"Sky × Cool Rose","parts":["Sky","Cool Rose"]},
    {"title":"Soft White × Heather Navy","parts":["Soft White","Heather Navy"]},
    {"title":"Cool Plum × Dusty Rose","parts":["Dusty Rose","Cool Plum"]},
    {"title":"Pink & dark denim","parts":["Dusty Pink","Greyed Denim"]},
    {"title":"Eucalyptus & pink","parts":["Dusty Pink","Eucalyptus","Slate Grey"]},
    {"title":"Blue bridge","parts":["Powder Blue","Dusty Blue","Soft Navy"]},
    {"title":"Harbour & powder","parts":["Powder Blue","Harbour Mist","Slate Teal"]}
  ],
};
