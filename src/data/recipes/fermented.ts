import type { Recipe } from '../recipe-types';

export const fermentedRecipes: Recipe[] = [
  {
    slug: 'fermented-dill-pickles',
    title: 'Barrel-Style Fermented Dill Pickles',
    subtitle: 'Garlic, dill and a salt brine. No vinegar shortcut, no heat.',
    cuisine: 'Eastern European / American deli',
    method: 'Fermented',
    difficulty: 'Medium',
    activeTime: '40 minutes',
    totalTime: '3–4 weeks',
    yield: '1 gallon (about 4 quarts)',
    intro:
      'This is the old way: cucumbers, salt water, dill and garlic, left alone until lactic acid does the work. The brine is strong by modern home standards because it is a traditional preservation ratio, not a flavor preference. The reward is a pickle that tastes of the barrel, with a sourness that builds slowly and a crunch that survives for months.',
    whyItWorks:
      'Salt pulls water out of the cucumber and creates an environment where lactic acid bacteria outcompete spoilage organisms. The small amount of vinegar lowers the starting pH, giving the good bacteria a head start. Keeping the cucumbers under the brine excludes oxygen, which is what mold and many spoilage microbes need.',
    ingredients: [
      {
        heading: 'The cucumbers',
        items: [
          '1.8 kg (4 lb) pickling cucumbers, 10–12 cm long, firm and blemish-free',
          '4–5 heads fresh dill, or 2 tbsp dill seed',
          '4 cloves garlic, peeled and halved',
          '1 tbsp whole mixed pickling spice',
          '2 dried red chilies (optional)',
          '1 fresh grape leaf or oak leaf (optional, for tannins)',
        ],
      },
      {
        heading: 'The brine',
        items: [
          '2 L (8 cups) soft or distilled water',
          '145 g (about 1/2 cup) pickling salt, non-iodized, no anti-caking agents',
          '60 ml (1/4 cup) white vinegar, 5% acidity',
        ],
      },
    ],
    equipment: [
      '1-gallon glass jar or food-grade crock',
      'A plate or glass weight that fits inside the jar',
      'Clean cloth or airlock lid',
      'Kitchen scale',
      'pH strips or meter (optional but useful)',
    ],
    steps: [
      {
        title: 'Prepare the cucumbers',
        text: 'Wash the cucumbers and scrub gently. Cut a 1/16-inch slice off the blossom end and discard it; the blossom end carries enzymes that soften pickles. Leave 1/4 inch of stem on the other end. Do not pierce the cucumbers unless they are very large.',
      },
      {
        title: 'Layer the jar',
        text: 'Put half the dill, garlic, spices and chilies in the bottom of the jar. Pack the cucumbers in upright and snug, then add the rest of the aromatics on top. A grape or oak leaf can go on top for tannins.',
      },
      {
        title: 'Make the brine',
        text: 'Dissolve the salt in the water, then stir in the vinegar. Pour the brine over the cucumbers so they are completely covered, with at least 2 cm of liquid above them.',
      },
      {
        title: 'Weight and cover',
        text: 'Place a clean weight on top to keep the cucumbers submerged. Cover the jar with a cloth secured with a band, or fit an airlock lid. Keep at 18–22 °C (65–72 °F), away from direct sunlight.',
      },
      {
        title: 'Ferment',
        text: 'Check daily. Skim any white film or foam from the surface, and press the cucumbers back under the brine. Fermentation begins within 2–3 days and is usually ready in 3–4 weeks at 20 °C, or 5–6 weeks at 15 °C. Taste a pickle at 2 weeks: it should be sour, salty and firm.',
      },
      {
        title: 'Finish',
        text: 'When the pickles are sour to your liking, remove the weight and aromatics, cover the jar, and refrigerate. They keep for several months in the fridge. Do not repack this batch into fresh brine for canning. For shelf-stable fermented pickles, use a complete tested NCHFP or university-extension recipe with its own brine, packing, processing-time and altitude instructions.',
      },
    ],
    notes: [
      'Do not reduce the salt in a fermented recipe. It is the safety margin, not a seasoning.',
      '145 g salt in 2 L water is about 7% salt by water weight, or roughly 4% of the total jar weight. Both ways of expressing brine strength are common; this is not a low-salt brine.',
      'Cloudy brine is normal. It is dead lactic bacteria and yeast, not spoilage.',
      'If the brine level drops, top up with a freshly made 5% salt brine, not plain water.',
      'Soft pickles usually mean warm fermentation, old cucumbers, or cucumbers that were not kept submerged.',
    ],
    storage:
      'Refrigerate after fermentation and keep refrigerated. They keep for several months in the fridge.',
    safety:
      'Keep cucumbers fully submerged. Discard the entire batch for fuzzy mold (not just a thin white film), pink or slimy brine, soft or slippery pickles, or a putrid smell. Do not rely on a normal smell or taste to rescue a questionable batch. Fermented pickles should reach a pH of 4.6 or below; a pH meter does not replace a tested process.',
    variations: [
      'Add 1 tbsp mustard seed and 1 tsp black peppercorns for a deli-style spice note.',
      'Use 1 tbsp dill seed instead of fresh heads if dill is out of season.',
      'For a half-sour, pull the pickles after 4–6 days and refrigerate.',
    ],
    tags: ['fermented', 'dill', 'garlic', 'classic'],
    pickleSlug: 'kosher-dill',
    featured: true,
    prepTime: 'PT40M',
    cookTime: 'PT0M',
    schemaTotalTime: 'P28D',
  },
  {
    slug: 'half-sour-pickles',
    title: 'New York Half-Sour Pickles',
    subtitle: 'Five days in brine, still green, still loud.',
    cuisine: 'American deli',
    method: 'Fermented',
    difficulty: 'Easy',
    activeTime: '20 minutes',
    totalTime: '4–6 days',
    yield: 'About 2 quarts',
    intro:
      'A half-sour is a pickle caught in the middle: fermented enough to be tangy and fizzy, but still bright green and crunchier than a full sour. This is the pickle that sits on a deli table before the sandwich arrives. The brine is lighter than a barrel brine, so it moves fast and needs the fridge sooner.',
    whyItWorks:
      'A 3.5–4% brine is strong enough to suppress spoilage but light enough for fermentation to start quickly at room temperature. A short ferment keeps the cucumber’s pectin intact, so the texture stays snappy. Cold storage slows the bacteria before the pickle turns olive and soft.',
    ingredients: [
      {
        items: [
          '1 kg (2.2 lb) small pickling cucumbers',
          '1.5 L (6 cups) filtered water',
          '52 g (about 3 tbsp) pickling salt',
          '4 cloves garlic, smashed',
          '3–4 heads fresh dill, or 1 tbsp dill seed',
          '1 tsp black peppercorns',
          '1 grape leaf (optional)',
        ],
      },
    ],
    equipment: ['2 quart glass jars', 'Small glass weights', 'Kitchen scale', 'Cloth covers or airlocks'],
    steps: [
      {
        title: 'Trim',
        text: 'Wash the cucumbers and cut off the blossom ends. Leave the stem end intact. Divide the cucumbers, garlic, dill, peppercorns and grape leaf between two clean quart jars.',
      },
      {
        title: 'Brine',
        text: 'Dissolve 52 g salt in 1.5 L water. Use enough brine to cover the cucumbers in each jar while leaving 3 cm of headspace; you may not need it all. Weigh the cucumbers down so they stay under the liquid.',
      },
      {
        title: 'Ferment briefly',
        text: 'Cover loosely and keep at 20–22 °C. Taste after 3 days. The brine should be slightly fizzy and the pickle lightly sour. Most batches are ready at 4–6 days.',
      },
      {
        title: 'Chill',
        text: 'When the pickles are where you want them, seal the jars and refrigerate. The fermentation will slow but not stop, so eat within 3–4 weeks for the crispest texture.',
      },
    ],
    notes: [
      'Half-sours are judged by color: bright green is good, olive is a full sour.',
      'Do not use table salt with anti-caking agents; it makes the brine cloudy and can affect texture.',
      'If the brine is too salty at day 3, do not add water. Use a lighter brine next time and keep this batch as a full sour.',
    ],
    storage: 'Refrigerate after 5 days. Keeps 3–4 weeks.',
    safety:
      'Keep the cucumbers submerged and use clean equipment. Discard the entire batch if there is fuzzy mold, pink brine, soft or slimy pickles, or a rotten smell; do not use smell or taste to override those signs. The final pickle should taste sour, not just salty.',
    variations: [
      'Add a dried chili for a spicy half-sour.',
      'Use 1 tbsp pickling spice in place of peppercorns.',
      'For a full sour, leave at room temperature for 10–14 days.',
    ],
    tags: ['fermented', 'quick', 'deli', 'cucumber'],
    pickleSlug: 'half-sour',
    featured: true,
    prepTime: 'PT20M',
    cookTime: 'PT0M',
    schemaTotalTime: 'P5D',
  },
  {
    slug: 'baechu-kimchi',
    title: 'Baechu Kimchi',
    subtitle: 'Napa cabbage, gochugaru and a paste that tastes like a season.',
    cuisine: 'Korean',
    method: 'Fermented',
    difficulty: 'Medium',
    activeTime: '1 hour 30 minutes',
    totalTime: '1–2 weeks',
    yield: 'About 2 kg (2 large jars)',
    intro:
      'Kimchi is not a single recipe, but baechu kimchi is the one most of the world knows: napa cabbage salted until limp, then packed with a red paste of chili, garlic, ginger and salted seafood. It ferments fast at room temperature and slowly in the fridge, becoming more sour and more complex over weeks. Make it in autumn if you can, and give a jar away.',
    whyItWorks:
      'Salting the cabbage first removes excess water and seasons it from the inside. The paste is high in sugar and starch, which feed lactic acid bacteria. Fish sauce and salted shrimp add salt and glutamate, while gochugaru brings color and a specific, fruity heat. Cold fermentation keeps the texture firm and builds flavor slowly.',
    ingredients: [
      {
        heading: 'Cabbage',
        items: [
          '2 kg napa cabbage (about 2 medium heads)',
          '100 g coarse sea salt or kosher salt (about 5% of the cabbage weight)',
          '1.5 L water for salting',
        ],
      },
      {
        heading: 'Paste',
        items: [
          '1 cup (60 g) gochugaru (Korean chili flakes)',
          '3 tbsp fish sauce',
          '1 tbsp soy sauce',
          '1 tbsp sugar',
          '6 cloves garlic',
          '1 thumb-size piece ginger, peeled',
          '1/2 small onion',
          '4 scallions, sliced',
          '1/2 cup Korean radish, cut into matchsticks',
          '1/2 cup rice porridge (1 tbsp rice flour cooked with 1/2 cup water), cooled',
          '1 tbsp salted shrimp (optional)',
        ],
      },
    ],
    equipment: ['Large bowl', 'Colander', 'Clean 1-quart jars', 'Kitchen scale', 'Gloves (for the chili paste)'],
    steps: [
      {
        title: 'Salt the cabbage',
        text: 'Cut the cabbage into quarters and then into bite-sized pieces. Dissolve 100 g salt in 1.5 L water. Soak the cabbage in the brine for 2 hours, turning once. Alternatively, salt the leaves directly and leave for 4–6 hours, turning every hour.',
      },
      {
        title: 'Rinse and drain',
        text: 'Rinse the cabbage twice under cold water. Taste a piece: it should be seasoned but not unpleasantly salty. Drain well and squeeze gently.',
      },
      {
        title: 'Make the paste',
        text: 'Blend garlic, ginger, onion, fish sauce, soy sauce and sugar into a smooth paste. Mix in the gochugaru, cooled rice porridge, salted shrimp, radish and scallions. Wear gloves; the chili will sting.',
      },
      {
        title: 'Coat the cabbage',
        text: 'Add the paste to the cabbage in batches, tossing with your hands until every piece is coated. Pack into clean jars, pressing down firmly to remove air pockets. Leave 3 cm of headspace.',
      },
      {
        title: 'Ferment',
        text: 'Leave the jars at room temperature for 1–2 days, burping them once a day to release gas. Taste after 24 hours. When it is tangy and slightly fizzy, move to the fridge.',
      },
      {
        title: 'Age',
        text: 'Kimchi is ready immediately but improves for 2–3 weeks in the fridge. It will become more sour over time. Use older kimchi for stews and fried rice.',
      },
    ],
    notes: [
      'Do not skip the rice porridge. It feeds the bacteria and helps the paste cling.',
      'If you do not have gochugaru, do not substitute generic chili powder; the flavor will be wrong.',
      'Use a jar with some headspace. Kimchi produces a lot of gas.',
      'A little white film on the surface is normal. Scoop it off and keep the kimchi submerged.',
    ],
    storage: 'Refrigerate after 1–2 days. Keeps for several months; flavor deepens and sourness increases.',
    safety:
      'Use clean jars and keep the kimchi submerged under its own liquid. Discard the entire batch if there is fuzzy mold, a slimy texture, or a putrid smell. Kimchi should smell sour and funky, not rotten.',
    variations: [
      'Add 1/2 cup julienned carrot for color.',
      'Use pear instead of sugar for a fruitier paste.',
      'For vegan kimchi, replace fish sauce and salted shrimp with soy sauce and a piece of kombu.',
    ],
    tags: ['kimchi', 'spicy', 'cabbage', 'Korean'],
    pickleSlug: 'baechu-kimchi',
    featured: true,
    prepTime: 'PT1H30M',
    cookTime: 'PT0M',
    schemaTotalTime: 'P14D',
  },
  {
    slug: 'sauerkraut',
    title: 'Two-Percent Sauerkraut',
    subtitle: 'Cabbage, salt, and a jar. The most reliable ferment in the kitchen.',
    cuisine: 'German / Central European',
    method: 'Fermented',
    difficulty: 'Easy',
    activeTime: '30 minutes',
    totalTime: '1–4 weeks',
    yield: '1 quart',
    intro:
      'Sauerkraut is the best first ferment because the ratio is simple and the ingredients are cheap. Two percent salt by weight, a tight pack, and a cool corner are all you need. The result is sharply sour, crunchy at first and softer with time, and it keeps for months in the fridge.',
    whyItWorks:
      'The 2% salt ratio is high enough to inhibit spoilage but low enough for lactic acid bacteria to thrive. Massaging the cabbage breaks cell walls and releases water, creating brine without adding any. A tight pack and a weight keep the cabbage under that brine, which is the whole trick.',
    ingredients: [
      {
        items: [
          '1 kg (2.2 lb) firm white cabbage',
          '20 g (about 1 tbsp) fine sea salt, no additives',
          '1 tsp caraway seed (optional)',
          '1 tsp juniper berries, crushed (optional)',
        ],
      },
    ],
    equipment: ['Large bowl', '1-quart jar or crock', 'Weight', 'Kitchen scale', 'Cloth cover'],
    steps: [
      {
        title: 'Shred',
        text: 'Remove the outer leaves and core. Shred the cabbage thinly, about 2 mm. Keep a couple of whole outer leaves for covering the top.',
      },
      {
        title: 'Salt and massage',
        text: 'Weigh the shredded cabbage. Add 2% of its weight in salt (20 g per kg). Massage for 5–10 minutes until the cabbage is wet and limp and a pool of brine forms.',
      },
      {
        title: 'Pack',
        text: 'Pack the cabbage into a clean jar in handfuls, pressing down hard after each addition. Add the caraway or juniper between layers. Pour in any brine left in the bowl.',
      },
      {
        title: 'Weight',
        text: 'Fold a reserved outer leaf over the top and press it under the brine with a weight. The cabbage must be completely submerged. Cover with a cloth or airlock.',
      },
      {
        title: 'Ferment',
        text: 'Keep at 18–22 °C. Check daily: press the cabbage down, skim any foam, and taste after 1 week. It is ready when it is pleasantly sour, usually 1–2 weeks at warm room temperature, 3–4 weeks in a cool kitchen.',
      },
      {
        title: 'Store',
        text: 'Seal and refrigerate when it reaches the sourness you like. It keeps for several months and becomes more sour over time.',
      },
    ],
    notes: [
      'Do not add water unless the cabbage is old and dry. The salt should draw enough liquid on its own.',
      'A thin white film (kahm yeast) can be skimmed off. Fuzzy mold is different: discard the entire batch and do not taste it.',
      'Use a clean fork or weight, not your fingers, to press the cabbage down.',
    ],
    storage: 'Refrigerate after fermentation. Keeps 4–6 months in a cold fridge.',
    safety:
      'Keep the cabbage under the brine at all times. Discard the entire batch for fuzzy mold, unexplained pink or black discoloration, a slimy texture, or a putrid smell. Pink from added beet or red cabbage is an expected pigment change, not spoilage by itself. Finished sauerkraut should be sour and smell like cabbage, not like rot.',
    variations: [
      'Add grated apple or beet for a sweeter, pinker kraut.',
      'Use red cabbage for a vivid magenta version.',
      'Add 1 tbsp grated horseradish for a Polish-style bite.',
    ],
    tags: ['fermented', 'cabbage', 'beginner', 'probiotic'],
    pickleSlug: 'sauerkraut',
    featured: true,
    prepTime: 'PT30M',
    cookTime: 'PT0M',
    schemaTotalTime: 'P14D',
  },
  {
    slug: 'oi-sobagi',
    title: 'Oi Sobagi (Stuffed Cucumber Kimchi)',
    subtitle: 'Summer cucumbers with a chili-scallion stuffing.',
    cuisine: 'Korean',
    method: 'Fermented',
    difficulty: 'Easy',
    activeTime: '45 minutes',
    totalTime: '1–2 days',
    yield: '1 quart',
    intro:
      'Oi sobagi is the crunchiest kimchi in the family. Small cucumbers are salted, slit into quarters, and stuffed with a bright paste of chili, garlic, scallion and salted shrimp. It ferments for a day or two, just enough to turn tangy. Make it in summer, when cucumbers are small and cheap.',
    whyItWorks:
      'Salting the cucumbers first draws out water and seasons them, so the stuffing does not dilute. The slit holds the paste against the flesh. A short fermentation keeps the cucumber crisp; this is not a pickle for long storage.',
    ingredients: [
      {
        heading: 'Cucumbers',
        items: [
          '1 kg small pickling cucumbers',
          '30 g coarse salt',
        ],
      },
      {
        heading: 'Stuffing',
        items: [
          '1/2 cup gochugaru',
          '1 tbsp fish sauce',
          '1 tbsp salted shrimp (optional)',
          '4 cloves garlic, minced',
          '1 tsp grated ginger',
          '3 scallions, finely sliced',
          '2 tbsp onion, minced',
          '1 tsp sugar',
          '1 tsp sesame seeds',
          '1 tsp sesame oil',
        ],
      },
    ],
    equipment: ['Mixing bowl', 'Clean quart jar', 'Kitchen scale', 'Gloves'],
    steps: [
      {
        title: 'Salt the cucumbers',
        text: 'Rub the cucumbers with salt and leave for 45 minutes, turning once. Rinse lightly and pat dry.',
      },
      {
        title: 'Slit',
        text: 'Cut each cucumber crosswise into 4 cm lengths, then slit each piece lengthwise into quarters, stopping 1 cm from the base so the pieces stay attached.',
      },
      {
        title: 'Make the stuffing',
        text: 'Mix gochugaru, fish sauce, salted shrimp, garlic, ginger, scallion, onion, sugar, sesame seeds and sesame oil into a paste.',
      },
      {
        title: 'Stuff',
        text: 'Open each cucumber at the slits and pack in about 1 tsp of stuffing. Press the cucumber closed and place it in the jar, stuffing side up.',
      },
      {
        title: 'Ferment',
        text: 'Press down gently, cover, and leave at room temperature for 1–2 days. Taste after 24 hours. Refrigerate when tangy.',
      },
    ],
    notes: [
      'Do not over-salt the cucumbers; the stuffing is already salty.',
      'Eat within 2 weeks. The cucumbers soften quickly after that.',
      'A little brine will form as the cucumbers release water. That is enough; do not add more.',
    ],
    storage: 'Refrigerate after 1–2 days. Best within 2 weeks.',
    safety:
      'Keep the stuffed cucumbers packed tightly and submerged in their own liquid. Discard the entire batch for fuzzy mold, soft or slimy cucumbers, or a putrid smell; do not use a normal smell or taste to decide whether questionable pickles are safe.',
    variations: [
      'Add julienned carrot to the stuffing.',
      'Use less gochugaru for a milder version.',
      'Add 1 tbsp perilla seeds for a nutty, aromatic note.',
    ],
    tags: ['kimchi', 'cucumber', 'summer', 'spicy'],
    pickleSlug: 'oi-sobagi',
    prepTime: 'PT45M',
    cookTime: 'PT0M',
    schemaTotalTime: 'P2D',
  },
  {
    slug: 'mango-achar',
    title: 'North Indian Mango Achar',
    subtitle: 'Raw mango, mustard oil, sun and a bold mix of spices.',
    cuisine: 'Indian',
    method: 'Oil',
    difficulty: 'Project',
    activeTime: '1 hour',
    totalTime: '3–4 weeks',
    yield: 'About 1.5 kg',
    intro:
      'Mango achar is a summer project, and it rewards patience. Raw mango is salted, dried briefly, then packed with toasted spices and mustard oil. The jar goes into the sun for weeks, where the mango softens and the oil takes on the color and perfume of the spices. Once cured, the jar belongs in the fridge, not the pantry.',
    whyItWorks:
      'Salt draws water out of the mango and seasons it. Mustard oil coats the fruit and carries the spice aromas, while the sun provides gentle warmth for this traditional cure. These steps do not establish a validated process for room-temperature storage, so keep the finished pickle refrigerated.',
    ingredients: [
      {
        heading: 'Mango',
        items: [
          '1 kg firm raw mango, peeled and cut into 2 cm pieces',
          '90 g non-iodized salt (about 9% of the mango weight)',
          '1 tsp turmeric',
        ],
      },
      {
        heading: 'Spice mix',
        items: [
          '3 tbsp yellow mustard seed',
          '1 tbsp fenugreek seed',
          '2 tbsp fennel seed',
          '4 tbsp Kashmiri chili powder (or 2 tbsp hot chili powder)',
          '1 tsp asafoetida',
          '1 tbsp nigella seed (optional)',
        ],
      },
      {
        heading: 'Oil',
        items: [
          '250 ml (1 cup) mustard oil',
          '1 tbsp salt, extra',
        ],
      },
    ],
    equipment: ['Large glass jar', 'Muslin cloth', 'Kitchen scale', 'Dry spoon', 'Sunny windowsill or terrace'],
    steps: [
      {
        title: 'Salt the mango',
        text: 'Toss the mango pieces with salt and turmeric in a non-reactive bowl. Cover and leave for 24 hours. Drain the released liquid and reserve it.',
      },
      {
        title: 'Dry briefly',
        text: 'Spread the mango on a clean cloth in the sun for 4–6 hours, until the surface is dry but the fruit is still firm. This step helps prevent mold.',
      },
      {
        title: 'Toast the spices',
        text: 'Dry-roast the mustard, fenugreek and fennel seeds separately until fragrant. Grind the mustard and fenugreek coarsely; leave the fennel whole or lightly crushed. Mix with the chili powder, asafoetida and nigella.',
      },
      {
        title: 'Heat the oil',
        text: 'Heat the mustard oil until it just smokes, then turn off the heat and let it cool completely. This removes the raw, pungent edge.',
      },
      {
        title: 'Combine',
        text: 'Mix the mango, spice mix and cooled oil. Add the reserved salted liquid if the mixture looks dry. Pack into a dry glass jar, pressing down, and pour a thin layer of oil on top.',
      },
      {
        title: 'Sun-cure',
        text: 'Cover the jar with muslin and place in direct sun for 2–3 hours a day for 3–4 weeks. Stir with a dry spoon every few days. The pickle is ready when the mango is soft and the oil is deeply colored.',
      },
    ],
    notes: [
      'Everything must be dry: jar, spoon, mango surface. Water is the enemy.',
      'Mustard oil is traditional, but any neutral oil can be used. Do not use olive oil; it solidifies in the fridge.',
      'If the oil level drops below the mango, top up with more cooled mustard oil.',
      'Do not skim fuzzy mold from the surface and keep the rest; discard the entire batch.',
    ],
    storage:
      'Refrigerate the finished pickle and keep it refrigerated after opening. Always use a dry spoon.',
    safety:
      'Salt and oil alone do not make this pickle shelf-stable; keep the finished pickle refrigerated. Discard the entire batch for fuzzy mold, a putrid or otherwise off smell, or bubbles that keep rising after the first week.',
    variations: [
      'Add 1 tbsp crushed dried red chili for more heat.',
      'Use 1 tbsp mustard seed oil and 1 tbsp sesame oil for a softer flavor.',
      'Add 2 tbsp jaggery for a sweet-sour version.',
    ],
    tags: ['Indian', 'mango', 'mustard oil', 'sun-cured'],
    pickleSlug: 'aam-ka-achar',
    featured: true,
    prepTime: 'PT1H',
    cookTime: 'PT0M',
    schemaTotalTime: 'P28D',
  },
  {
    slug: 'lemon-pickle',
    title: 'Kerala Lime Pickle',
    subtitle: 'Bitter peel, fierce sour, curry leaf and chili.',
    cuisine: 'Indian (Kerala)',
    method: 'Oil',
    difficulty: 'Medium',
    activeTime: '45 minutes',
    totalTime: '2–3 weeks',
    yield: 'About 1 kg',
    intro:
      'This is the lime pickle that makes a plate of rice feel like a meal. Limes are salted until soft, then cooked with chili, mustard seed, curry leaf and asafoetida in sesame oil. The peel stays slightly bitter, the flesh turns jammy, and the oil carries the spice into everything it touches.',
    whyItWorks:
      'Salt softens the lime peel before cooking. Cooking drives off water and concentrates the flavor, while the oil carries the aromas of the curry leaf, asafoetida and spices. Salt and oil alone do not establish a shelf-stable process, so the finished pickle needs refrigeration.',
    ingredients: [
      {
        heading: 'Limes',
        items: [
          '800 g limes (about 8), washed and dried',
          '90 g non-iodized salt (about 11% of the lime weight)',
          '1 tsp turmeric',
        ],
      },
      {
        heading: 'Spices and oil',
        items: [
          '3 tbsp Kashmiri chili powder',
          '1 tbsp mustard seed',
          '1 tbsp fenugreek seed',
          '1 tsp asafoetida',
          '15 fresh curry leaves',
          '4 cloves garlic, sliced',
          '120 ml (1/2 cup) sesame oil',
          '1 tbsp salt, extra',
        ],
      },
    ],
    equipment: ['Glass jar', 'Non-reactive pan', 'Dry spoon', 'Kitchen scale'],
    steps: [
      {
        title: 'Salt the limes',
        text: 'Cut the limes into quarters, leaving the base attached. Pack salt and turmeric into the cuts and into a clean glass jar. Press down and seal. Leave in a warm, sunny spot for 1–2 weeks, shaking daily, until the limes are soft and sitting in their own brine.',
      },
      {
        title: 'Prepare the spices',
        text: 'Dry-roast the mustard and fenugreek seeds until fragrant, then grind coarsely. Mix with the chili powder and asafoetida.',
      },
      {
        title: 'Fry the aromatics',
        text: 'Heat the sesame oil in a pan. Add the mustard seed and wait for it to pop, then add the curry leaves and garlic. Fry for 30 seconds.',
      },
      {
        title: 'Cook the limes',
        text: 'Add the salted limes with their brine and the spice mix. Cook gently for 10–15 minutes, stirring, until the peel is soft and the oil separates. Taste and add the extra salt if needed.',
      },
      {
        title: 'Jar and mature',
        text: 'Cool completely, then pack into dry jars and pour a little oil over the top. Cover and refrigerate for a week before eating; keep refrigerated thereafter.',
      },
    ],
    notes: [
      'Do not discard the brine from the salted limes. It is the sour backbone of the pickle.',
      'Use a non-reactive pan; aluminum will react with the acid.',
      'The pickle will darken over time. That is normal.',
    ],
    storage: 'Refrigerate after cooking and keep refrigerated, including after opening.',
    safety:
      'Keep the finished pickle refrigerated; do not store it at room temperature. Discard the entire batch for fuzzy mold, unexpected fizz, or a putrid or metallic smell. Use dry spoons only.',
    variations: [
      'Use 1 tbsp black mustard seed for a sharper note.',
      'Add 2 dried red chilies for more heat.',
      'Substitute lemon for lime; the peel will be thicker and the pickle slightly sweeter.',
    ],
    tags: ['Indian', 'lime', 'sour', 'chili'],
    pickleSlug: 'naranga-achar',
    prepTime: 'PT45M',
    cookTime: 'PT15M',
    schemaTotalTime: 'P21D',
  },
];
