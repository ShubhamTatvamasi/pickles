import type { Recipe } from '../recipe-types';

export const vinegarRecipes: Recipe[] = [
  {
    slug: 'refrigerator-dill-pickles',
    title: 'Refrigerator Dill Pickles',
    subtitle: 'The 20-minute pickle: no fermentation, no canner, ready tomorrow.',
    cuisine: 'American',
    method: 'Vinegar',
    difficulty: 'Easy',
    activeTime: '20 minutes',
    totalTime: '24 hours',
    yield: '2 pint jars',
    intro:
      'When you want pickles today, or tomorrow at least, vinegar is the answer. This is a 1:1 brine with enough salt to season and enough acid to keep the cucumbers safe in the fridge. It is not a shelf-stable preserve, but it is the most useful pickle recipe in this book.',
    whyItWorks:
      'A 1:1 ratio of 5% vinegar to water gives a brine around 2.5% acetic acid, which is acidic enough to inhibit spoilage when combined with refrigeration. Salt draws water from the cucumber and seasons it. Heating the brine dissolves the salt and sugar and drives the aromatics into the liquid.',
    ingredients: [
      {
        items: [
          '1 kg (2.2 lb) Kirby or Persian cucumbers',
          '240 ml (1 cup) white vinegar, 5% acidity',
          '240 ml (1 cup) water',
          '4 tsp pickling salt (about 20 g)',
          '2 tsp sugar',
          '6 cloves garlic, smashed',
          '2 tbsp dill seed, or 4 heads fresh dill',
          '1 tsp black peppercorns',
          '1/2 tsp red pepper flakes (optional)',
        ],
      },
    ],
    equipment: ['2 pint jars', 'Small saucepan', 'Knife or crinkle cutter'],
    steps: [
      {
        title: 'Prepare the cucumbers',
        text: 'Wash and cut off the blossom ends. Slice into spears, coins or chips. Pack tightly into clean jars with the garlic, dill, peppercorns and chili flakes.',
      },
      {
        title: 'Make the brine',
        text: 'Combine vinegar, water, salt and sugar in a saucepan. Bring to a boil, stirring until dissolved. Turn off the heat.',
      },
      {
        title: 'Pour and seal',
        text: 'Pour the hot brine over the cucumbers, leaving 1 cm of headspace. Tap the jars to release air bubbles. Seal and let cool on the counter.',
      },
      {
        title: 'Chill',
        text: 'Refrigerate for at least 24 hours before eating. The pickles are best after 3–5 days and keep for about a month.',
      },
    ],
    notes: [
      'Do not alter the vinegar, water or cucumber proportions in this refrigerator recipe. For a milder pickle, use a recipe formulated for that balance rather than adding water.',
      'A grape leaf in each jar helps keep the pickles crisp.',
      'Do not water-bath this recipe as a shortcut to shelf stability. For a canned version, use a complete tested NCHFP or university-extension recipe and its exact processing directions.',
    ],
    storage: 'Refrigerate. Keeps about 1 month; best within 2 weeks.',
    safety:
      'Use vinegar labeled 5% acidity. Keep the jars refrigerated. Do not leave them at room temperature for more than 2 hours.',
    variations: [
      'Use apple cider vinegar for a fruitier brine.',
      'Add 1 tbsp pickling spice for a deli-style flavor.',
      'For spicy pickles, add a sliced jalapeño or serrano.',
    ],
    tags: ['quick', 'refrigerator', 'dill', 'beginner'],
    featured: true,
    prepTime: 'PT20M',
    cookTime: 'PT5M',
    schemaTotalTime: 'P1D',
  },
  {
    slug: 'bread-and-butter-pickles',
    title: 'Bread & Butter Pickles',
    subtitle: 'Sweet, sour, yellow, and built for a sandwich.',
    cuisine: 'American',
    method: 'Vinegar',
    difficulty: 'Easy',
    activeTime: '30 minutes',
    totalTime: '24 hours',
    yield: '4 pint jars',
    intro:
      'Bread-and-butter pickles are the sweet-sour chip of the American pantry. The turmeric gives them their familiar yellow color, the mustard and celery seed give them their diner flavor, and the onion is not optional. They are excellent on a burger, with cheese, or straight from the jar.',
    whyItWorks:
      'Salting the cucumbers first pulls out water so the chips stay crisp in the brine. A hot pack partially cooks the cucumbers and drives the brine into the flesh. The sugar balances the vinegar, while the turmeric and mustard seed provide the classic flavor and color.',
    ingredients: [
      {
        items: [
          '1.5 kg (3 lb) pickling cucumbers, sliced into 5 mm chips',
          '2 medium onions, thinly sliced',
          '2 tbsp pickling salt',
          '720 ml (3 cups) white vinegar, 5% acidity',
          '400 g (2 cups) sugar',
          '1 tbsp yellow mustard seed',
          '1 tsp celery seed',
          '1 tsp turmeric',
          '1/2 tsp ground cloves (optional)',
        ],
      },
    ],
    equipment: ['Large bowl', 'Colander', 'Stock pot', '4 pint jars'],
    steps: [
      {
        title: 'Salt the vegetables',
        text: 'Toss the cucumber chips and onion with the salt. Cover with ice water and leave for 2 hours. Drain thoroughly and press gently.',
      },
      {
        title: 'Make the brine',
        text: 'Combine vinegar, sugar, mustard seed, celery seed, turmeric and cloves in a pot. Bring to a boil, stirring until the sugar dissolves.',
      },
      {
        title: 'Hot pack',
        text: 'Add the cucumbers and onions to the brine and return to a boil. Remove from heat. Pack into hot jars, cover with brine, and leave 1 cm of headspace.',
      },
      {
        title: 'Seal and chill',
        text: 'Seal the jars, let them cool and refrigerate. This recipe is refrigerator-only. For a shelf-stable version, use a complete tested NCHFP or university-extension bread-and-butter recipe. Processing adjustments are specific to the product, jar size and process; use that recipe’s exact altitude table rather than a generic minutes-per-altitude rule.',
      },
      {
        title: 'Wait',
        text: 'Let the jars rest in the fridge for at least 24 hours before eating. The flavor improves for a week.',
      },
    ],
    notes: [
      'A crinkle cutter makes the classic ridged chip, but a sharp knife is fine.',
      'Do not skip the salt-and-ice step. It is what keeps the chips crunchy.',
      'If the brine does not cover the pickles, make more with the same proportions of vinegar, sugar and spices; do not top up with water or a different vinegar-water mixture.',
    ],
    storage: 'Refrigerate. Keeps 1 month.',
    safety:
      'Use vinegar labeled 5% acidity and keep the vinegar and produce proportions unchanged. Keep the jars refrigerated.',
    variations: [
      'Add 1/2 tsp ground ginger for a warmer spice note.',
      'Use cider vinegar for a darker, fruitier pickle.',
      'Add sliced red pepper for color and a little heat.',
    ],
    tags: ['sweet-sour', 'sandwich', 'turmeric', 'American'],
    pickleSlug: 'bread-and-butter',
    featured: true,
    prepTime: 'PT30M',
    cookTime: 'PT10M',
    schemaTotalTime: 'P1D',
  },
  {
    slug: 'giardiniera',
    title: 'Giardiniera',
    subtitle: 'Italian garden vegetables in vinegar, oregano and chili.',
    cuisine: 'Italian / Italian-American',
    method: 'Vinegar',
    difficulty: 'Easy',
    activeTime: '30 minutes',
    totalTime: '3 days',
    yield: '3 pint jars',
    intro:
      'Giardiniera means “garden,” and the recipe is a template: firm vegetables, a sharp brine, oregano and chili. The Italian version is bright and vinegary, an antipasto. The Chicago version drains the brine and covers everything in oil, which makes it hotter, richer and completely addictive on a beef sandwich.',
    whyItWorks:
      'A 1:1 vinegar-water brine made with 5% vinegar preserves the vegetables in the fridge. Salting the vegetables first firms them and seasons them. Oregano and chili infuse the brine and coat the vegetables. This recipe is not a validated canning process.',
    ingredients: [
      {
        items: [
          '1 small cauliflower, cut into florets',
          '3 carrots, sliced on the diagonal',
          '3 celery stalks, sliced',
          '2 bell peppers, cut into strips',
          '1 small onion, sliced',
          '3 cloves garlic, sliced',
          '480 ml (2 cups) white vinegar, 5% acidity',
          '480 ml (2 cups) water',
          '2 tbsp pickling salt',
          '1 tbsp sugar',
          '1 tbsp dried oregano',
          '1 tsp red pepper flakes',
          '1 tsp black peppercorns',
          '1/2 cup olive oil (for Chicago style)',
        ],
      },
    ],
    equipment: ['Large pot', '3 pint jars', 'Colander'],
    steps: [
      {
        title: 'Salt the vegetables',
        text: 'Toss the cauliflower, carrot, celery, pepper and onion with 1 tbsp of the salt. Leave for 1 hour, then rinse and drain.',
      },
      {
        title: 'Make the brine',
        text: 'Bring vinegar, water, remaining salt, sugar, oregano, chili flakes and peppercorns to a boil.',
      },
      {
        title: 'Blanch',
        text: 'Add the vegetables and garlic to the brine and simmer for 3–4 minutes. They should be crisp-tender, not soft. Remove from heat.',
      },
      {
        title: 'Pack',
        text: 'Pack the vegetables into jars and cover with the hot brine, leaving 1 cm of headspace. Seal.',
      },
      {
        title: 'Chill',
        text: 'Cool and refrigerate for at least 3 days. For shelf-stable giardiniera, follow a complete tested NCHFP or university-extension recipe instead of adding a processing step to this one.',
      },
      {
        title: 'Chicago style',
        text: 'Drain the chilled giardiniera, toss with olive oil and more oregano and chili, and refrigerate. Use within 2 weeks.',
      },
    ],
    notes: [
      'Cut the vegetables to roughly the same size so they pickle evenly.',
      'Do not overcook the vegetables. The point is crunch.',
      'For Chicago style, use a neutral oil or olive oil, but keep it refrigerated.',
    ],
    storage:
      'Refrigerate. Keeps 1 month. Oil-packed Chicago style keeps 2 weeks refrigerated.',
    safety:
      'If packing in oil, keep refrigerated and use within 2 weeks. Oil without acid and refrigeration can create a botulism risk.',
    variations: [
      'Add sport peppers or serranos for a hotter version.',
      'Use red wine vinegar for a softer acidity.',
      'Add fennel seed for an anise note.',
    ],
    tags: ['Italian', 'mixed vegetables', 'antipasto', 'Chicago'],
    pickleSlug: 'giardiniera',
    prepTime: 'PT30M',
    cookTime: 'PT10M',
    schemaTotalTime: 'P3D',
  },
  {
    slug: 'pickled-red-onions',
    title: 'Quick Pickled Red Onions',
    subtitle: 'Thirty minutes to a brighter taco, sandwich or salad.',
    cuisine: 'Mexican / International',
    method: 'Vinegar',
    difficulty: 'Easy',
    activeTime: '10 minutes',
    totalTime: '30 minutes',
    yield: '2 pint jars',
    intro:
      'If you keep one jar in the fridge, make it this one. Red onions turn a shocking pink in a hot vinegar brine and soften just enough to lose their raw bite. They go on tacos, sandwiches, grain bowls, eggs, and anything that needs acid and color.',
    whyItWorks:
      'Hot brine poured over thin slices softens the onion and drives the vinegar into the layers. The sugar rounds the acid, and the salt seasons from the inside. The onion’s own pigments turn the brine pink, which is a free visual upgrade.',
    ingredients: [
      {
        items: [
          '2 medium red onions, thinly sliced',
          '240 ml (1 cup) white or apple cider vinegar, 5% acidity',
          '240 ml (1 cup) water',
          '1 tbsp sugar',
          '1.5 tsp pickling salt',
          '1 tsp black peppercorns',
          '1 bay leaf',
          '1 clove garlic, smashed (optional)',
        ],
      },
    ],
    equipment: ['Saucepan', '2 pint jars', 'Knife or mandoline'],
    steps: [
      {
        title: 'Slice',
        text: 'Slice the onions as thinly as you can. Divide them between two clean pint jars with the peppercorns, bay leaf and garlic.',
      },
      {
        title: 'Heat the brine',
        text: 'Bring vinegar, water, sugar and salt to a boil, stirring until dissolved.',
      },
      {
        title: 'Pour',
        text: 'Use enough hot brine to cover the onions in each jar while leaving 1 cm of headspace; you may not need it all. Press the onions down so they are submerged.',
      },
      {
        title: 'Cool',
        text: 'Let cool at room temperature for 30 minutes, then refrigerate. They are ready immediately but best after a few hours.',
      },
    ],
    notes: [
      'A mandoline makes a difference. Thin slices pickle faster and look better.',
      'Use clean jars and keep the onions submerged.',
      'Do not reuse brine that has already held vegetables. Make fresh brine at the recipe proportions for another batch.',
    ],
    storage: 'Refrigerate. Keeps 2–3 weeks.',
    safety:
      'These are refrigerator pickles, not shelf-stable. Keep cold and use a clean fork.',
    variations: [
      'Add sliced jalapeño for heat.',
      'Use lime juice in place of half the vinegar for a ceviche-like tang.',
      'Add 1 tsp cumin seed for a warming note.',
    ],
    tags: ['quick', 'onion', 'taco', 'condiment'],
    prepTime: 'PT10M',
    cookTime: 'PT5M',
    schemaTotalTime: 'PT30M',
  },
  {
    slug: 'pickled-onions',
    title: 'British Pub Pickled Onions',
    subtitle: 'Silverskin onions in malt vinegar, sharp enough for a pint.',
    cuisine: 'British',
    method: 'Vinegar',
    difficulty: 'Easy',
    activeTime: '40 minutes',
    totalTime: '3 weeks',
    yield: '2 pint jars',
    intro:
      'These are the small, pale onions behind the bar, the ones that make a packet of crisps into a meal. The secret is a long salt brine before the vinegar, which keeps the onions crisp and pulls out their raw harshness. Malt vinegar gives them a dark, malty flavor that white vinegar cannot copy.',
    whyItWorks:
      'Salting the onions overnight draws out water and firms the flesh. The malt vinegar, sugar and pickling spice create a sweet-sour brine that penetrates slowly. Three weeks is the minimum; a month is better.',
    ingredients: [
      {
        items: [
          '1 kg small pickling onions or silverskin onions',
          '100 g coarse salt',
          '700 ml malt vinegar',
          '150 g sugar',
          '1 tbsp pickling spice',
          '2 dried chilies (optional)',
        ],
      },
    ],
    equipment: ['Large bowl', '2 pint jars', 'Saucepan'],
    steps: [
      {
        title: 'Peel and salt',
        text: 'Peel the onions. Layer them with the salt in a bowl, cover, and leave overnight. Rinse well and drain.',
      },
      {
        title: 'Make the brine',
        text: 'Bring the malt vinegar, sugar and pickling spice to a boil. Turn off the heat and let it cool slightly.',
      },
      {
        title: 'Pack',
        text: 'Pack the onions into clean jars with a chili in each if using. Pour over the warm brine, covering the onions completely.',
      },
      {
        title: 'Wait',
        text: 'Seal and refrigerate for at least 3 weeks before eating. Keep the jars refrigerated after opening.',
      },
    ],
    notes: [
      'Peeling small onions is tedious. Pour boiling water over them for 30 seconds, then drain; the skins slip off more easily.',
      'Do not use pickled onions immediately. They need time to mellow.',
      'A little sugar is important; malt vinegar is harsh without it.',
    ],
    storage: 'Refrigerate for at least 3 weeks before eating and keep refrigerated afterward.',
    safety:
      'Use 5% malt vinegar and keep the onions covered. Do not store these jars at room temperature; this recipe provides no validated canning process.',
    variations: [
      'Add 1 tsp black peppercorns and 2 bay leaves.',
      'Use cider vinegar for a lighter color and a sharper bite.',
      'Add a sliced beet for pink onions.',
    ],
    tags: ['British', 'onion', 'pub', 'malt vinegar'],
    pickleSlug: 'pickled-onions',
    prepTime: 'PT40M',
    cookTime: 'PT5M',
    schemaTotalTime: 'P21D',
  },
  {
    slug: 'cornichons',
    title: 'Cornichons',
    subtitle: 'Tiny gherkins, tarragon and white wine vinegar.',
    cuisine: 'French',
    method: 'Vinegar',
    difficulty: 'Medium',
    activeTime: '30 minutes',
    totalTime: '2 weeks',
    yield: 'About 3 pints (6 half-pint jars)',
    intro:
      'Cornichons are a size as much as a recipe: cucumbers picked at 2–4 cm, before they are fully formed. They are salted, packed with tarragon, shallot and spice, and covered in white wine vinegar. The result is a sharp, herbal, impossibly crunchy pickle that makes pâté taste better.',
    whyItWorks:
      'Salting the gherkins draws out water and keeps them firm. White wine vinegar is milder than white distilled vinegar, so the pickle is sour but not harsh. Tarragon and shallot are the classic French pairing; the spice is a background hum.',
    ingredients: [
      {
        items: [
          '1 kg tiny gherkins (2–4 cm)',
          '60 g coarse salt',
          '500 ml white wine vinegar, 5% acidity',
          '250 ml water',
          '100 g sugar',
          '2 shallots, sliced',
          '4 sprigs fresh tarragon, or 2 tsp dried',
          '1 tsp black peppercorns',
          '1 tsp mustard seed',
          '2 bay leaves',
        ],
      },
    ],
    equipment: ['Large bowl', '6 half-pint jars', 'Saucepan'],
    steps: [
      {
        title: 'Salt',
        text: 'Rub the gherkins with the salt and leave in a colander for 3–4 hours. Rinse and drain well.',
      },
      {
        title: 'Make the brine',
        text: 'Bring the vinegar, water, sugar, peppercorns, mustard seed and bay to a boil. Turn off the heat and add the tarragon.',
      },
      {
        title: 'Pack',
        text: 'Pack the gherkins into jars with the shallots and tarragon. Use enough hot brine to cover them while leaving 1 cm of headspace; you may not need it all.',
      },
      {
        title: 'Seal and wait',
        text: 'Seal and let cool. Refrigerate for at least 2 weeks before eating. For a shelf-stable version, use a complete tested NCHFP or university-extension recipe rather than processing this one.',
      },
    ],
    notes: [
      'Use the smallest cucumbers you can find. A full-size cucumber is not a cornichon.',
      'White wine vinegar should be 5% acidity. Do not use homemade vinegar of unknown strength.',
      'The tarragon will darken over time; that is normal.',
    ],
    storage: 'Refrigerate for 2 weeks before eating. Keeps 2 months refrigerated.',
    safety:
      'Use vinegar labeled 5% acidity, keep the vinegar, water and produce proportions unchanged, and keep the gherkins covered and refrigerated.',
    variations: [
      'Add 1 tsp fennel seed for a licorice note.',
      'Use cider vinegar for a rounder flavor.',
      'Add a small dried chili for a warm finish.',
    ],
    tags: ['French', 'gherkin', 'tarragon', 'classic'],
    pickleSlug: 'cornichons',
    prepTime: 'PT30M',
    cookTime: 'PT5M',
    schemaTotalTime: 'P14D',
  },
  {
    slug: 'pickled-beets',
    title: 'Sweet-Sour Pickled Beets',
    subtitle: 'Jewel-bright slices in a clove-and-vinegar brine.',
    cuisine: 'Northern European / Australian',
    method: 'Vinegar',
    difficulty: 'Easy',
    activeTime: '20 minutes',
    totalTime: '2 hours',
    yield: '3 pint jars',
    intro:
      'Pickled beets are one of the most useful jars in the fridge: they add color, acid and earthiness to salads, sandwiches and cheese boards. Roasting the beets first concentrates their sugar; the brine does the rest. Wear gloves unless you want pink hands for a day.',
    whyItWorks:
      'Beets are naturally sweet and low in acid, so this recipe uses a 1:1 vinegar-water brine and refrigeration. Sugar and salt give a balanced sweet-sour profile, while cloves and bay add depth without competing with the beet. Do not assume this brine ratio establishes a safe canning process.',
    ingredients: [
      {
        items: [
          '1 kg beets, roasted or boiled until tender',
          '240 ml (1 cup) apple cider vinegar, 5% acidity',
          '240 ml (1 cup) water',
          '100 g (1/2 cup) sugar',
          '1 tsp salt',
          '4 whole cloves',
          '2 bay leaves',
          '1 tsp black peppercorns',
        ],
      },
    ],
    equipment: ['Oven or pot', '3 pint jars', 'Saucepan', 'Gloves'],
    steps: [
      {
        title: 'Cook the beets',
        text: 'Roast at 200 °C for 45–60 minutes, or boil until a knife slides in easily. Cool, then rub off the skins with a paper towel. Cut into slices or wedges.',
      },
      {
        title: 'Make the brine',
        text: 'Bring vinegar, water, sugar, salt, cloves, bay and peppercorns to a boil, stirring until the sugar dissolves.',
      },
      {
        title: 'Pack',
        text: 'Pack the beets into jars and cover with the hot brine, leaving 1 cm of headspace. Add a clove and bay leaf to each jar.',
      },
      {
        title: 'Seal and chill',
        text: 'Seal, cool and refrigerate for at least 24 hours. For shelf-stable pickled beets, use a complete tested NCHFP or university-extension recipe and its exact processing and altitude instructions; do not water-bath this recipe.',
      },
    ],
    notes: [
      'Do not peel raw beets. Roasting makes them sweeter and easier to handle.',
      'The brine will turn deep red. That is the point.',
      'Use a stainless steel or enamel pot; beets react with aluminum.',
    ],
    storage: 'Refrigerate; keeps 2 months.',
    safety:
      'Beets are low-acid. Use vinegar labeled 5% acidity, do not alter the vinegar, water or beet proportions, and keep the jars refrigerated.',
    variations: [
      'Add 1 tsp horseradish for a Polish-style beet.',
      'Use red wine vinegar for a darker, more savory pickle.',
      'Add a sliced onion to the jar.',
    ],
    tags: ['beetroot', 'sweet-sour', 'Australian', 'salad'],
    pickleSlug: 'pickled-beetroot',
    prepTime: 'PT20M',
    cookTime: 'PT1H',
    schemaTotalTime: 'PT2H',
  },
  {
    slug: 'pickled-okra',
    title: 'Pickled Okra',
    subtitle: 'Whole pods, dill and garlic, with a grape leaf for crunch.',
    cuisine: 'American South',
    method: 'Vinegar',
    difficulty: 'Easy',
    activeTime: '20 minutes',
    totalTime: '1 week',
    yield: '2 pint jars',
    intro:
      'Pickled okra is a Southern bar snack and a bloody mary’s best friend. Small pods stay whole and crisp, with a dill-garlic brine and a hint of chili. The grape leaf is a traditional trick: tannins help keep the okra from turning soft.',
    whyItWorks:
      'Packing the okra upright keeps the pods intact and makes the jar look good. A 1:1 vinegar-water brine is used here with refrigeration, not as a stand-alone basis for canning. The grape leaf adds tannins that inhibit the enzymes that soften the pods.',
    ingredients: [
      {
        items: [
          '500 g small okra pods',
          '480 ml (2 cups) white vinegar, 5% acidity',
          '480 ml (2 cups) water',
          '2 tbsp pickling salt',
          '4 cloves garlic',
          '2 tsp dill seed, or 2 heads fresh dill',
          '1 tsp red pepper flakes',
          '2 fresh grape leaves (optional)',
        ],
      },
    ],
    equipment: ['2 pint jars', 'Saucepan'],
    steps: [
      {
        title: 'Prepare the okra',
        text: 'Wash and dry the okra. Trim the stems but do not cut into the pod. Pack upright into jars with garlic, dill, chili and a grape leaf.',
      },
      {
        title: 'Brine',
        text: 'Bring vinegar, water and salt to a boil. Use enough hot brine to cover the okra while leaving 1 cm of headspace; you will have brine left over.',
      },
      {
        title: 'Seal and chill',
        text: 'Seal, cool and refrigerate for at least a week before eating. For a shelf-stable version, use a complete tested NCHFP or university-extension recipe and its exact processing and altitude instructions.',
      },
    ],
    notes: [
      'Small pods are better. Large okra turns woody and soft.',
      'Do not pierce the pods; the brine will make them slimy.',
      'The grape leaf is optional but traditional.',
    ],
    storage: 'Refrigerate; keeps 2 months.',
    safety:
      'Use vinegar labeled 5% acidity, keep the vinegar, water and okra proportions unchanged, and keep the jars refrigerated.',
    variations: [
      'Add a dried chili or a slice of jalapeño.',
      'Use cider vinegar for a softer flavor.',
      'Add 1 tsp mustard seed.',
    ],
    tags: ['Southern', 'okra', 'dill', 'bloody mary'],
    pickleSlug: 'pickled-okra',
    prepTime: 'PT20M',
    cookTime: 'PT5M',
    schemaTotalTime: 'P7D',
  },
  {
    slug: 'pickled-jalapenos',
    title: 'Jalapeños en Escabeche',
    subtitle: 'Chilies, carrots and onions in a tangy Mexican brine.',
    cuisine: 'Mexican',
    method: 'Vinegar',
    difficulty: 'Easy',
    activeTime: '15 minutes',
    totalTime: '24 hours',
    yield: '2 pint jars',
    intro:
      'Escabeche is the Mexican pickle you have seen on every taqueria counter: jalapeños, carrots, onions and garlic in a sharp, oregano-scented brine. The chilies keep their heat but lose their raw edge, and the carrots become the surprise favorite. Spoon the brine over everything.',
    whyItWorks:
      'A quick simmer softens the vegetables and infuses the brine without making them mushy. The vinegar brine preserves the vegetables in the fridge; this recipe does not provide a validated canning process. Oregano and bay give the pickle its distinctive herbal backbone.',
    ingredients: [
      {
        items: [
          '500 g jalapeños, sliced or left whole',
          '1 large carrot, sliced on the diagonal',
          '1/2 onion, sliced',
          '4 cloves garlic, smashed',
          '240 ml (1 cup) white vinegar, 5% acidity',
          '240 ml (1 cup) water',
          '1 tbsp pickling salt',
          '1 tsp dried oregano',
          '2 bay leaves',
          '1 tbsp olive oil (optional)',
        ],
      },
    ],
    equipment: ['Saucepan', '2 pint jars'],
    steps: [
      {
        title: 'Simmer',
        text: 'Combine vinegar, water, salt, oregano and bay in a saucepan and bring to a boil. Add the jalapeños, carrot, onion and garlic and simmer for 5 minutes.',
      },
      {
        title: 'Pack',
        text: 'Pack the vegetables into jars, cover with the hot brine, and add a little olive oil to each jar if using. Leave 1 cm of headspace.',
      },
      {
        title: 'Seal and chill',
        text: 'Seal, cool and refrigerate for at least 24 hours. For shelf-stable escabeche, use a complete tested NCHFP or university-extension recipe rather than adding a water-bath step to this one.',
      },
    ],
    notes: [
      'Leave the seeds in for more heat, or scrape them out for a milder pickle.',
      'The oil is traditional in small amounts but can cloud the brine. Keep refrigerated if using it.',
      'The carrots are best after a few days, once they have absorbed the brine.',
    ],
    storage: 'Refrigerate; keeps 1 month, or use within 2 weeks if adding oil.',
    safety:
      'Use 5% vinegar. If adding oil, keep the jars refrigerated and use within 2 weeks; oil can create an anaerobic environment.',
    variations: [
      'Use serranos for a hotter pickle.',
      'Add cauliflower florets for a mixed escabeche.',
      'Add 1 tsp cumin seed for a warmer note.',
    ],
    tags: ['spicy', 'Mexican', 'escabeche', 'condiment'],
    pickleSlug: 'pickled-jalapenos',
    prepTime: 'PT15M',
    cookTime: 'PT10M',
    schemaTotalTime: 'P1D',
  },
  {
    slug: 'curtido',
    title: 'Curtido',
    subtitle: 'Salvadoran cabbage pickle, oregano and carrot, for pupusas.',
    cuisine: 'Salvadoran',
    method: 'Vinegar',
    difficulty: 'Easy',
    activeTime: '15 minutes',
    totalTime: '2 hours',
    yield: '1 quart',
    intro:
      'Curtido is the pile of pink-tinged cabbage on top of a pupusa, and it is not an afterthought. It is crunchy, tangy and herbal, with enough acid to cut through the cheese and masa. It takes fifteen minutes and gets better after a couple of hours in the fridge.',
    whyItWorks:
      'Salting the cabbage draws out water and softens it slightly without cooking. Vinegar and oregano flavor the vegetable quickly. A short rest in the fridge lets the flavors marry while keeping the crunch.',
    ingredients: [
      {
        items: [
          '1 small green cabbage (about 1 kg), finely shredded',
          '2 carrots, grated',
          '1 small onion, thinly sliced',
          '1 jalapeño, sliced (optional)',
          '120 ml (1/2 cup) white vinegar, 5% acidity',
          '120 ml (1/2 cup) water',
          '2 tsp salt',
          '1 tsp dried oregano',
        ],
      },
    ],
    equipment: ['Large bowl', '1 quart jar', 'Colander'],
    steps: [
      {
        title: 'Salt',
        text: 'Toss the cabbage, carrot, onion and jalapeño with the salt. Leave for 30 minutes, then drain the excess water.',
      },
      {
        title: 'Dress',
        text: 'Add the vinegar, water and oregano. Toss well.',
      },
      {
        title: 'Chill',
        text: 'Pack into a jar and refrigerate for at least 2 hours before serving. It keeps for about a week.',
      },
    ],
    notes: [
      'Do not overcook or heat the cabbage. Curtido is a slaw, not a cooked pickle.',
      'A splash of fermented pineapple juice or pupusa dough water is traditional in some households.',
      'Use a clean fork to serve; the pickle is lightly acidic but not shelf-stable.',
    ],
    storage: 'Refrigerate. Best within 5 days; keeps about 1 week.',
    safety:
      'This is a refrigerator pickle. Keep cold and use clean utensils.',
    variations: [
      'Add grated beet for a pink curtido.',
      'Use lime juice in place of half the vinegar.',
      'Add 1 tsp cumin for a warmer flavor.',
    ],
    tags: ['Salvadoran', 'cabbage', 'slaw', 'pupusa'],
    pickleSlug: 'curtido',
    prepTime: 'PT15M',
    cookTime: 'PT0M',
    schemaTotalTime: 'PT2H',
  },
  {
    slug: 'quick-takuan',
    title: 'Quick Takuan-Style Daikon',
    subtitle: 'Golden daikon ribbons in rice vinegar, ready overnight.',
    cuisine: 'Japanese',
    method: 'Vinegar',
    difficulty: 'Easy',
    activeTime: '15 minutes',
    totalTime: '24 hours',
    yield: '1 pint jar',
    intro:
      'Real takuan takes months in a rice-bran bed. This is the weeknight version: daikon cut into thin ribbons, briefly salted, and covered in a sweet rice-vinegar brine with turmeric for the classic yellow color. It is not the same pickle, but it scratches the same itch.',
    whyItWorks:
      'Salting the daikon removes water and makes it pliable, so the ribbons pickle quickly. Rice vinegar is milder than white vinegar, which suits the delicate daikon. Turmeric provides the color that traditional takuan gets from persimmon peel and fermentation.',
    ingredients: [
      {
        items: [
          '500 g daikon radish',
          '2 tsp salt',
          '120 ml (1/2 cup) rice vinegar',
          '120 ml (1/2 cup) water',
          '3 tbsp sugar',
          '1/2 tsp ground turmeric',
        ],
      },
    ],
    equipment: ['Mandoline or knife', '1 pint jar', 'Saucepan'],
    steps: [
      {
        title: 'Cut and salt',
        text: 'Peel the daikon and cut into thin ribbons or half-moons. Toss with salt and leave for 30 minutes. Squeeze gently and drain.',
      },
      {
        title: 'Brine',
        text: 'Heat the rice vinegar, water, sugar and turmeric until the sugar dissolves. Cool slightly.',
      },
      {
        title: 'Pack',
        text: 'Pack the daikon into a jar and cover with the brine. Refrigerate for at least 24 hours.',
      },
    ],
    notes: [
      'The turmeric stains. Use a glass jar and avoid white plastic.',
      'For a more traditional flavor, add a piece of kombu to the brine.',
      'This is a refrigerator pickle, not a long-term preserve.',
      'Rice vinegar is often 4.2–4.5% acidity, not 5%. That is fine for a refrigerator pickle; do not treat it as shelf-stable.',
    ],
    storage: 'Refrigerate. Keeps 2–3 weeks.',
    safety:
      'Keep refrigerated and submerged. Use clean utensils.',
    variations: [
      'Add 1 tsp yuzu juice or lemon zest.',
      'Use less sugar for a sharper pickle.',
      'Add a dried chili for a spicy version.',
    ],
    tags: ['Japanese', 'daikon', 'quick', 'yellow'],
    prepTime: 'PT15M',
    cookTime: 'PT5M',
    schemaTotalTime: 'P1D',
  },
  {
    slug: 'pickled-eggs',
    title: 'Beet-Pickled Eggs',
    subtitle: 'Pink-edged bar eggs in a sweet-sour beet brine.',
    cuisine: 'British / American',
    method: 'Vinegar',
    difficulty: 'Easy',
    activeTime: '20 minutes',
    totalTime: '3 days',
    yield: '12 eggs (1 half-gallon jar)',
    intro:
      'Pickled eggs are a pub snack, a salad ingredient and a beautiful thing to open in the fridge. The beet turns the whites pink at the edges and the yolks stay bright. The brine is sweet-sour, with bay and peppercorn, and the eggs take three days to absorb it.',
    whyItWorks:
      'Hard-boiled eggs are a low-acid food, so they need an acidic brine and refrigeration. This recipe uses a 2:1 vinegar-to-water ratio with salt and sugar. The beet is for color and a little earthiness, not preservation; refrigeration remains essential.',
    ingredients: [
      {
        items: [
          '12 large eggs',
          '480 ml (2 cups) white or cider vinegar, 5% acidity',
          '240 ml (1 cup) water',
          '100 g (1/2 cup) sugar',
          '1 tbsp pickling salt',
          '1 cooked beet, sliced',
          '1 onion, sliced',
          '1 tsp black peppercorns',
          '2 bay leaves',
        ],
      },
    ],
    equipment: ['Large pot', '1 half-gallon jar', 'Saucepan', 'Ice bath'],
    steps: [
      {
        title: 'Boil the eggs',
        text: 'Place the eggs in a pot, cover with cold water, and bring to a boil. Turn off the heat, cover, and wait 10 minutes. Transfer to an ice bath, then peel.',
      },
      {
        title: 'Make the brine',
        text: 'Bring vinegar, water, sugar, salt, peppercorns and bay to a boil. Turn off the heat and add the beet and onion.',
      },
      {
        title: 'Pack',
        text: 'Pack the eggs into a clean jar with the beet and onion. Pour over the brine, making sure the eggs are covered.',
      },
      {
        title: 'Cure',
        text: 'Seal and refrigerate for at least 3 days before eating. The eggs will turn pink at the edges after a week.',
      },
    ],
    notes: [
      'Older eggs peel more easily than very fresh ones.',
      'Do not leave pickled eggs at room temperature. They are a low-acid food and require refrigeration.',
      'Use a clean jar and clean utensils; the eggs will keep longer.',
    ],
    storage: 'Refrigerate. Keeps 3–4 months, but best within 1 month.',
    safety:
      'Pickled eggs must be kept refrigerated. Discard if the brine becomes cloudy, smells off, or the eggs feel slimy. Do not eat eggs that have been left out for more than 2 hours.',
    variations: [
      'Add 1 tsp mustard seed and 1 tsp dill seed for a deli-style egg.',
      'Use apple cider vinegar for a fruitier brine.',
      'Add a sliced jalapeño for heat.',
    ],
    tags: ['eggs', 'beet', 'pub', 'refrigerator'],
    prepTime: 'PT20M',
    cookTime: 'PT15M',
    schemaTotalTime: 'P3D',
  },
  {
    slug: 'atchara',
    title: 'Atchara',
    subtitle: 'Filipino green papaya pickle, sweet, sour and crunchy.',
    cuisine: 'Filipino',
    method: 'Vinegar',
    difficulty: 'Easy',
    activeTime: '30 minutes',
    totalTime: '24 hours',
    yield: '3 pint jars',
    intro:
      'Atchara is the Filipino answer to rich fried food: shredded green papaya, carrot, onion and ginger in a sweet-tart brine with peppercorns and raisins. It is bright, crunchy and slightly sweet, and it belongs next to lechon, fried chicken or anything with crackling skin.',
    whyItWorks:
      'Salting the papaya removes excess water so the shreds stay crunchy. A vinegar-sugar brine with a high enough acidity preserves the pickle in the fridge. The ginger and peppercorns keep the sweetness from becoming cloying.',
    ingredients: [
      {
        items: [
          '1 kg green papaya, peeled, seeded and shredded',
          '2 carrots, shredded',
          '1 onion, thinly sliced',
          '4 cloves garlic, sliced',
          '1 thumb-size piece ginger, julienned',
          '240 ml (1 cup) white vinegar, 5% acidity',
          '240 ml (1 cup) water',
          '150 g (3/4 cup) sugar',
          '1 tbsp salt',
          '1 tsp black peppercorns',
          '1/4 cup raisins',
        ],
      },
    ],
    equipment: ['Large bowl', '3 pint jars', 'Saucepan', 'Colander'],
    steps: [
      {
        title: 'Salt the papaya',
        text: 'Toss the shredded papaya with 1 tbsp salt and leave for 30 minutes. Squeeze out the water and rinse.',
      },
      {
        title: 'Make the brine',
        text: 'Bring vinegar, water, sugar and peppercorns to a boil, stirring until the sugar dissolves. Cool slightly.',
      },
      {
        title: 'Pack',
        text: 'Pack papaya, carrot, onion, garlic, ginger and raisins into jars. Pour over the brine, covering completely.',
      },
      {
        title: 'Chill',
        text: 'Seal and refrigerate for at least 24 hours. The flavor improves over 3–4 days.',
      },
    ],
    notes: [
      'Green papaya is firm and pale. Ripe papaya will turn to mush.',
      'Squeeze the papaya well; excess water dilutes the brine.',
      'The raisins are traditional but optional.',
    ],
    storage: 'Refrigerate. Keeps 1 month.',
    safety:
      'This is a refrigerator pickle. Keep cold and use clean utensils.',
    variations: [
      'Add julienned red bell pepper for color.',
      'Add 1 tsp chili flakes for heat.',
      'Use pineapple vinegar for a fruitier brine.',
    ],
    tags: ['Filipino', 'papaya', 'sweet-sour', 'lechon'],
    pickleSlug: 'atchara',
    prepTime: 'PT30M',
    cookTime: 'PT5M',
    schemaTotalTime: 'P1D',
  },
  {
    slug: 'watermelon-rind',
    title: 'Pickled Watermelon Rind',
    subtitle: 'The white rind, candied in vinegar, cinnamon and clove.',
    cuisine: 'American South',
    method: 'Sugar',
    difficulty: 'Medium',
    activeTime: '30 minutes',
    totalTime: '24 hours',
    yield: '3 pint jars',
    intro:
      'Watermelon rind pickle is an old Southern preserve that turns a throwaway into something jewel-like. The white rind is salted, simmered in a spiced syrup, and jarred. It is sweet, sour and aromatic, and it belongs on a plate with ham or sharp cheese.',
    whyItWorks:
      'Salting the rind draws out water and firms it. Simmering in a sugar-vinegar syrup replaces that water with syrup, making the rind translucent. The cinnamon and cloves give it a warm, holiday flavor. This version is kept refrigerated; the syrup alone does not establish shelf stability.',
    ingredients: [
      {
        items: [
          '1 kg watermelon rind, green skin removed, white part cut into strips',
          '2 tbsp salt',
          '400 g (2 cups) sugar',
          '480 ml (2 cups) white vinegar, 5% acidity',
          '240 ml (1 cup) water',
          '1 cinnamon stick',
          '4 whole cloves',
          '1 lemon, thinly sliced',
        ],
      },
    ],
    equipment: ['Large bowl', 'Stock pot', '3 pint jars'],
    steps: [
      {
        title: 'Salt the rind',
        text: 'Toss the rind with salt and cover with water. Leave overnight, then drain and rinse.',
      },
      {
        title: 'Simmer',
        text: 'Combine sugar, vinegar, water, cinnamon, cloves and lemon in a pot. Bring to a boil, add the rind, and simmer gently for 45–60 minutes, until the rind is translucent.',
      },
      {
        title: 'Pack',
        text: 'Pack the rind into jars with the syrup and spices, leaving 1 cm of headspace. Seal.',
      },
      {
        title: 'Chill',
        text: 'Cool and refrigerate. For a shelf-stable watermelon-rind pickle, use a complete tested NCHFP or university-extension recipe and its exact processing and altitude instructions instead of processing this version.',
      },
    ],
    notes: [
      'Remove all the green skin. It is bitter and tough.',
      'The rind should be translucent, not falling apart.',
      'The syrup will thicken as it cools. That is normal.',
    ],
    storage: 'Refrigerate. Keeps 2 months.',
    safety:
      'Use vinegar labeled 5% acidity and do not alter the vinegar, water or rind proportions. Keep the jars refrigerated; do not treat this recipe as shelf-stable.',
    variations: [
      'Add 1 tsp grated ginger.',
      'Use cider vinegar for a warmer flavor.',
      'Add a star anise pod for a licorice note.',
    ],
    tags: ['Southern', 'watermelon', 'sweet', 'zero waste'],
    pickleSlug: 'watermelon-rind',
    prepTime: 'PT30M',
    cookTime: 'PT1H',
    schemaTotalTime: 'P1D',
  },
];
