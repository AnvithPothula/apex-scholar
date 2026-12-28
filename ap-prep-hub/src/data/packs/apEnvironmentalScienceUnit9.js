/**
 * AP Environmental Science Unit 9: Global Change — study pack.
 *
 * Written against the AP Environmental Science CED (topics 9.1–9.10, enduring
 * understandings STB-4 and EIN-4). Topic 9.5 is long, so it has two sections:
 * what climate change does, and why the poles warm fastest.
 *
 * Simulations: greenhouse-lab (9.3–9.4), arctic-lab (9.5) and fragment-lab (9.10)
 * start from three simulations in Dan McCreary's ecology book, so the pack carries
 * his license and a credit. ozone-lab (9.1–9.2) and coral-lab (9.6–9.7) are original:
 * the ozone hole sizes are NASA Ozone Watch's, and the heat limits for coral are
 * NOAA Coral Reef Watch's.
 * Figures checked in December 2026: carbon dioxide 427 ppm for 2025 (NOAA), global
 * warming potentials over 100 years and 100,000 ozone molecules per chlorine atom
 * (EPA), sea level up about 20 cm in a century and acidity up about 30% (NASA).
 * Forests, towns and animal counts in the examples are invented.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const order = (title, instruction, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, hideYears: true, instruction, events: events.map((label, i) => ({ year: i + 1, label })) } });
const sim = (id) => ({ type: 'sim', sim: id, props: {} });

const pack = {
  slug: 'ap-environmental-science/unit-9',
  subject: 'AP Environmental Science',
  unit: 'Unit 9: Global Change',
  examWeight: '15–20% of the exam',
  intro:
    'Small local actions that add up to changes for the whole planet: a thinner ozone layer, a warmer climate, a more acidic ocean and fewer species. This is the heaviest unit on the exam. ' +
    'Watch for the biggest trap: the ozone hole and climate change are two different problems. Ozone depletion lets in more UV light. Greenhouse gases keep in more heat.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Ecology: Systems Thinking for a Changing Planet',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/ecology/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The greenhouse, Arctic and forest simulations start from its Greenhouse Effect Energy Balance, Climate Feedback Loops and Habitat Fragmentation Simulator.',
    },
  ],
  sections: [
    {
      id: '9.1',
      ced: 'STB-4.A',
      title: 'Stratospheric Ozone Depletion',
      minutes: 7,
      summary:
        'Ozone high in the stratosphere absorbs harmful UV light. Chlorine from CFCs destroys it, so more UV reaches the ground and causes skin cancer and cataracts.',
      body: String.raw`### Good ozone, high up
The **stratosphere** is the layer of air above the one we breathe. Its ozone, $\mathrm{O_3}$, absorbs most of the Sun's **ultraviolet (UV)** light. Life on land could only spread after this layer formed, because UV light damages DNA.

This is the same gas as the ozone in smog. At ground level it harms your lungs. In the stratosphere it protects you.

### How CFCs destroy it
**Chlorofluorocarbons (CFCs)** were used in refrigerators, air conditioners and spray cans. They don't react with anything near the ground, so they last long enough to rise into the stratosphere. There, UV light breaks off a **chlorine** atom:

$$\mathrm{Cl + O_3 \rightarrow ClO + O_2}$$

$$\mathrm{ClO + O \rightarrow Cl + O_2}$$

Look at the chlorine. It is there at the start **and** at the end. One chlorine atom can destroy more than **100,000** ozone molecules.

### Why there is a hole over Antarctica
In the dark winter, clouds of **ice crystals** form in the very cold air. Chlorine collects on them. In the **Antarctic spring**, sunlight returns, the ice melts, and a lot of chlorine is set free at once. So the hole opens every spring, in September and October.

Human CFCs are the main cause. The ice is the natural part that makes it worse there.

### What more UV does
- **Humans:** skin cancer and cataracts (a cloudy lens in the eye).
- **Ecosystems:** damage to plants and to phytoplankton at the base of ocean food webs.`,
      blocks: [
        sim('ozone-lab'),
        order('From an old refrigerator to more UV', 'Put the steps in order.',
          'A CFC leaks out of an old refrigerator.',
          'The CFC rises slowly into the stratosphere.',
          'UV light breaks a chlorine atom off the CFC.',
          'The chlorine destroys ozone molecules, one after another.',
          'More UV light reaches the ground.'),
      ],
      precheck: ask('What does the ozone layer do for life on Earth?',
        ['It absorbs harmful UV light', 'This is why it matters to life.'],
        ['It holds in Earth’s heat', 'That is the job of greenhouse gases.'],
        ['It provides oxygen to breathe', 'We breathe O₂ from the lower air.'],
        ['It stops acid rain', 'Acid rain comes from sulfur and nitrogen oxides.']),
      checkpoints: [
        ask('Why can one chlorine atom destroy so many ozone molecules?',
          ['The reactions set the chlorine free again', 'It isn’t used up, so it repeats the cycle.'],
          ['Each chlorine atom splits into thousands of atoms', 'Atoms don’t split in this reaction.'],
          ['Chlorine makes new CFCs', 'CFCs are made by people.'],
          ['Chlorine absorbs the UV light', 'UV light breaks the CFC. Chlorine attacks the ozone.']),
        ask('Why does the ozone hole open in the Antarctic spring?',
          ['Sunlight returns, ice crystals melt, and chlorine is released', 'The cold winter collects chlorine, and spring frees it.'],
          ['People use more CFCs in spring', 'CFCs last for decades, so the season of use doesn’t matter.'],
          ['Warm air from cities pushes the ozone away', 'The cause is chemistry in very cold air.'],
          ['Penguins return and release methane', 'Animals don’t cause the hole.']),
      ],
      revisit:
        'Stratospheric ozone absorbs UV. CFCs release chlorine, which destroys ozone again and again. Antarctic ice crystals melt in spring and free chlorine. More UV: skin cancer and cataracts.',
    },
    {
      id: '9.2',
      ced: 'STB-4.B',
      title: 'Reducing Ozone Depletion',
      minutes: 5,
      summary:
        'Replacing CFCs with chemicals that don’t harm ozone lets the layer recover. HFCs are one replacement, but some are strong greenhouse gases.',
      body: String.raw`### A treaty that worked
In 1987 countries signed the **Montreal Protocol** and agreed to stop making CFCs. The levels of ozone-destroying chemicals are now falling. But CFCs last for decades, so the layer should recover only around the **middle of this century**.

### What replaced CFCs
| Chemical | Ozone | Climate |
|---|---|---|
| **CFCs** | Destroy it | Very strong greenhouse gas |
| **HFCs** | Don't harm it | Some are strong greenhouse gases |

**HFC** stands for hydrofluorocarbon. Compare the letters: a **C**FC contains **chlorine**, and an HFC doesn't. No chlorine means no harm to ozone.

### A trade-off that the exam likes
HFCs solved one problem and added to another. So in 2016 countries agreed to reduce HFCs too.

**How to write it:** "Replacing CFCs with HFCs protects the ozone layer, because HFCs contain no chlorine. A disadvantage is that some HFCs are strong greenhouse gases, so leaks add to climate change."

### Other things that help
- Collect the CFCs from old refrigerators and air conditioners before they are scrapped.
- Repair leaks.
- Use pump sprays instead of spray cans that need a gas.`,
      blocks: [
        sort('Which problem does it belong to?', ['Ozone depletion', 'Climate change', 'Both'],
          ['More people get cataracts', 'Ozone depletion', 'Cataracts come from extra UV light.'],
          ['Sea level rises', 'Climate change', 'Warm water expands, and ice on land melts.'],
          ['CFCs leak from an old refrigerator', 'Both', 'They destroy ozone, and they are also strong greenhouse gases.'],
          ['HFCs leak from a new air conditioner', 'Climate change', 'HFCs have no chlorine, but some hold in a lot of heat.'],
          ['More people get skin cancer from sunlight', 'Ozone depletion', 'More UV light reaches the ground.'],
          ['Cars release carbon dioxide', 'Climate change', 'Carbon dioxide holds in heat. It doesn’t cause the ozone hole.']),
      ],
      precheck: ask('Why do HFCs not harm the ozone layer?',
        ['They contain no chlorine', 'Chlorine is what destroys ozone.'],
        ['They are heavier than air and never rise', 'They mix through the air like CFCs.'],
        ['They are made by plants', 'They are synthetic.'],
        ['They turn into ozone', 'They don’t make ozone.']),
      checkpoints: [
        ask('Which statement gives a disadvantage of replacing CFCs with HFCs?',
          ['Some HFCs are strong greenhouse gases', 'They help the ozone layer but add to warming.'],
          ['HFCs release more chlorine than CFCs', 'HFCs contain no chlorine.'],
          ['HFCs cause acid rain', 'Acid rain comes from sulfur and nitrogen oxides.'],
          ['HFCs can’t cool a refrigerator', 'They work well, which is why they were chosen.']),
        ask('CFCs are no longer made, but the ozone hole still opens each year. What is the best explanation?',
          ['CFCs made long ago are still in the stratosphere', 'They last for decades.'],
          ['HFCs destroy ozone faster than CFCs did', 'HFCs don’t destroy ozone.'],
          ['Carbon dioxide turns into chlorine', 'Carbon dioxide contains no chlorine.'],
          ['The Montreal Protocol was never followed', 'It was followed, and CFC levels are falling.']),
      ],
      revisit:
        'The Montreal Protocol (1987) ended CFC production. HFCs replace CFCs: no chlorine, so no harm to ozone, but some are strong greenhouse gases.',
    },
    {
      id: '9.3',
      ced: 'STB-4.C, STB-4.D',
      title: 'The Greenhouse Effect',
      minutes: 9,
      summary:
        'Greenhouse gases absorb infrared from the ground and send part of it back, which keeps Earth warm enough for life. Global warming potential compares how strongly each gas does this.',
      body: String.raw`### How it works
1. **Sunlight** passes through the air and warms the ground.
2. The ground gives off **infrared radiation** (heat).
3. **Greenhouse gases** absorb some of the infrared and send it out in all directions.
4. Part of it comes back down and warms the ground again.

This is natural, and life depends on it. Without it the average temperature would be about **−18 °C** instead of about 15 °C.

*Careful:* greenhouse gases absorb **infrared leaving the ground**. They don't trap sunlight on its way in, and they don't reflect like a mirror.

### The gases and their strength
**Global warming potential (GWP)** says how much heat one ton of a gas holds in over 100 years, compared with one ton of $\mathrm{CO_2}$.

| Gas | GWP | Main human sources |
|---|---|---|
| **Carbon dioxide** | 1 | Fossil fuels, deforestation |
| **Methane** | about 28 | Cattle, landfills, rice, gas leaks |
| **Nitrous oxide** | 273 | Fertilizer |
| **CFCs** | thousands | Old refrigerators and sprays |

Learn the order: **CFCs, nitrous oxide, methane, carbon dioxide**. Carbon dioxide is the reference, so its GWP is exactly 1.

${steps({
  title: 'A gas well leaks 5 tons of methane. How many tons of carbon dioxide would cause the same warming? Use a GWP of 28.',
  steps: [
    { title: 'Say what GWP means', body: '1 ton of methane warms as much as **28 tons** of carbon dioxide.' },
    { title: 'Multiply', body: '$5 \\text{ tons} \\times 28 = 140 \\text{ tons}$' },
  ],
  answer: '140 tons of carbon dioxide. Graphs often call this “CO₂ equivalent”.',
})}

### If carbon dioxide is the weakest, why does it matter most?
Because we release so much more of it, and it stays in the climate for a very long time.

### The odd one: water vapor
Water vapor is a greenhouse gas too. But it **doesn't contribute much to climate change**, because it stays in the air for only a short time before it falls as rain. This is its **short residence time**.`,
      blocks: [
        sim('greenhouse-lab'),
        sort('Which greenhouse gas?', ['Carbon dioxide', 'Methane', 'Nitrous oxide', 'CFCs'],
          ['Cows digest grass', 'Methane', 'Bacteria in their stomachs make it.'],
          ['A power plant burns coal', 'Carbon dioxide', 'Burning any fossil fuel releases it.'],
          ['Bacteria break down fertilizer in a field', 'Nitrous oxide', 'Fertilizer contains nitrogen.'],
          ['An old refrigerator leaks', 'CFCs', 'They were the cooling fluid.'],
          ['Trash decays without oxygen in a landfill', 'Methane', 'Decay without oxygen makes methane.'],
          ['A forest is cut down and burned', 'Carbon dioxide', 'The carbon in the wood goes into the air.']),
      ],
      precheck: ask('What do greenhouse gases absorb?',
        ['Infrared radiation from the ground', 'They absorb it and send part of it back.'],
        ['UV light from the Sun', 'Ozone does that in the stratosphere.'],
        ['Most of the sunlight coming in', 'Sunlight passes through them easily.'],
        ['Rain and snow', 'These aren’t radiation.']),
      checkpoints: [
        ask('Which gas has the highest global warming potential?',
          ['CFCs', 'Their GWP is in the thousands.'],
          ['Methane', 'About 28.'],
          ['Nitrous oxide', '273, which is second.'],
          ['Carbon dioxide', 'It is the reference, with a GWP of 1.']),
        ask('Water vapor is a greenhouse gas. Why isn’t it a main cause of climate change?',
          ['It stays in the atmosphere for only a short time', 'It soon falls as rain or snow.'],
          ['It doesn’t absorb infrared', 'It does, so it is a greenhouse gas.'],
          ['It is found only in the stratosphere', 'Most of it is in the lower air.'],
          ['There is less of it than CFCs', 'There is far more water vapor.']),
      ],
      revisit:
        'Greenhouse gases absorb infrared from the ground and send part back. Without them: about −18 °C. GWP order: CFCs, N₂O, CH₄, CO₂ (= 1). Water vapor: short residence time.',
    },
    {
      id: '9.4',
      ced: 'STB-4.E',
      title: 'Increases in the Greenhouse Gases',
      minutes: 7,
      summary:
        'Extra greenhouse gases warm the climate. Sea level rises because land ice melts and warm water expands, and disease carriers spread from the tropics toward the poles.',
      body: String.raw`### How much has changed
Before industry, the air held about **280 ppm** of carbon dioxide. In 2025 the average was **427 ppm**.

${steps({
  title: 'By what percent did carbon dioxide rise from 280 ppm to 427 ppm?',
  steps: [
    { title: 'Find the change', body: '$427 - 280 = 147 \\text{ ppm}$' },
    { title: 'Divide by the starting value', body: '$\\dfrac{147}{280} = 0.525$' },
    { title: 'Change to a percent', body: '$0.525 \\times 100 = 52.5\\%$' },
  ],
  answer: 'About 53%. Always divide by the old value, not the new one.',
})}

### Why sea level rises: two causes
1. **Ice on land melts.** Ice sheets and glaciers add water to the ocean.
2. **Water expands when it warms.** This is **thermal expansion**.

Sea level rose about 20 cm (8 inches) in the last century, and it is speeding up.

*Trap:* melting **sea ice** hardly changes sea level. It already floats, like an ice cube in a full glass.

### Why diseases move
A **vector** is an animal that carries a disease. Mosquitoes that carry malaria and dengue live where it is warm. As cooler places warm up, these vectors spread **from the tropics toward the poles**.

### What happens to populations
- People leave low coasts and islands.
- Species move toward the poles or up mountains to stay cool.
- Some populations grow in their new range, and others shrink.

### Answer with a chain
"More carbon dioxide → more infrared absorbed → warmer ocean → water expands → sea level rises → coastal towns flood." Each arrow needs its own link.`,
      blocks: [
        sort('Does it raise sea level?', ['Raises it', 'Hardly changes it'],
          ['The Greenland ice sheet melts', 'Raises it', 'This ice is on land, so it adds water.'],
          ['Floating sea ice melts', 'Hardly changes it', 'It already takes up its space in the water.'],
          ['Ocean water warms by 1 °C', 'Raises it', 'Water expands when it warms.'],
          ['Mountain glaciers melt into rivers', 'Raises it', 'The rivers carry the water to the sea.'],
          ['An iceberg melts far out at sea', 'Hardly changes it', 'It was already floating.'],
          ['Ice from Antarctica slides off the land into the sea', 'Raises it', 'It pushes water up as soon as it floats.']),
      ],
      precheck: ask('Which two processes raise sea level?',
        ['Ice on land melts, and warm water expands', 'Both add volume to the ocean.'],
        ['Sea ice melts, and more rain falls at sea', 'Sea ice already floats, and rain at sea came from the sea.'],
        ['Water freezes, and winds get stronger', 'Freezing on land would lower sea level.'],
        ['Ozone breaks down, and UV increases', 'These don’t change the volume of water.']),
      checkpoints: [
        ask('Malaria appears in a mountain town where it was never found before. Which explanation fits climate change best?',
          ['Warmer temperatures let mosquitoes live at higher places', 'The vector moved because its range got larger.'],
          ['More UV light creates the parasite', 'UV light doesn’t create a parasite.'],
          ['Sea level rise flooded the mountains', 'Mountains are far above the sea.'],
          ['Carbon dioxide carries the parasite', 'Mosquitoes carry it.']),
        ask('A graph shows sea level still rising in years when no land ice melted. What explains this?',
          ['Thermal expansion', 'The ocean was warming, so its water took up more space.'],
          ['Melting sea ice', 'Floating ice hardly changes sea level.'],
          ['Ocean acidification', 'pH doesn’t change the volume of water.'],
          ['The Coriolis effect', 'It turns winds and currents. It adds no water.']),
      ],
      revisit:
        'CO₂: 280 ppm before industry, 427 ppm in 2025. Sea level rises from melting land ice and thermal expansion, not from sea ice. Disease vectors spread toward the poles, and people and species move.',
    },
    {
      id: '9.5a',
      ced: 'STB-4.F.1–F.6',
      title: 'Global Climate Change: Evidence and Effects',
      minutes: 8,
      summary:
        'Ice cores show that climate and carbon dioxide have risen and fallen together for ages. Today’s warming changes sea level, winds, ocean currents and soil.',
      body: String.raw`### How we know about the past
Snow that turned to ice in Antarctica holds tiny **bubbles of old air**. Drill down, and each deeper layer is older. An **ice core** gives:

- the **carbon dioxide** level, from the bubbles
- the **temperature**, from the ice itself

For about 800,000 years the two rose and fell together through warm and cold periods. Carbon dioxide stayed below about **300 ppm** in all that time. Today it is above 420.

*Careful:* Earth's climate has always changed. What is different now is the **speed**, and that people are the main cause.

### What is changing
| Part of Earth | Effects |
|---|---|
| **Ice** | Sea ice and **permafrost** (frozen ground) melt |
| **Coast** | Sea level rises, and people must move |
| **Air** | **Hadley cells** and the **jet stream** may shift, so rain and storms do too |
| **Ocean** | Currents may slow or change |
| **Soil** | Drier or wetter soil, less fertile, more erosion |

### Winners and losers in the sea
Higher sea level isn't bad for every species:

- **Gain:** shallow water now covers the edge of the **continental shelf**, and new habitat forms there.
- **Loss:** deeper communities end up **below the photic zone**, where there is too little light for photosynthesis.

### The ocean conveyor belt
Large currents carry warm water from the tropics toward the poles. This keeps places such as western Europe mild. The belt runs because cold, salty water sinks. If melting ice adds **fresh** water, less water sinks, and the belt may slow. Then some coasts could get **colder** while the planet warms.`,
      blocks: [
        sort('Who gains habitat, and who loses it?', ['Gains', 'Loses'],
          ['Fish in shallow water that now covers old coastland', 'Gains', 'The flooded shelf is new habitat.'],
          ['Seaweed that is now below the photic zone', 'Loses', 'It gets too little light.'],
          ['Polar bears that hunt from sea ice', 'Loses', 'The ice they hunt from melts.'],
          ['Mosquitoes in a place with milder winters', 'Gains', 'Their range spreads toward the poles.'],
          ['Farmers on a low coral island', 'Loses', 'Salt water floods the land.'],
          ['Tree-eating beetles that used to freeze in winter', 'Gains', 'More of them survive each year.']),
      ],
      precheck: ask('How do scientists know how much carbon dioxide was in the air 100,000 years ago?',
        ['They measure air bubbles in ice cores', 'The bubbles are samples of old air.'],
        ['They read weather records from that time', 'Nobody kept records then.'],
        ['They measure the ozone hole', 'It appeared only in recent decades.'],
        ['They count tree rings from living trees', 'No living tree is that old.']),
      checkpoints: [
        ask('Melting ice adds fresh water to the North Atlantic. How could this change the ocean conveyor belt?',
          ['The water is less salty, so less of it sinks, and the belt slows', 'Sinking cold, salty water drives the belt.'],
          ['The water is heavier, so the belt speeds up', 'Fresh water is less dense than salt water.'],
          ['The water becomes acidic, so the belt turns around', 'pH doesn’t drive the belt.'],
          ['Nothing changes, because only wind moves deep water', 'Differences in temperature and salt move deep water.']),
        ask('Which effect of sea level rise would help some marine species?',
          ['Flooded continental shelves become new shallow habitat', 'Shallow water gets enough light for producers.'],
          ['Deep communities get more light', 'They get less, because the water above is deeper.'],
          ['Coastal cities lose land', 'This is a harm to people.'],
          ['Coral pushes out its algae', 'That is bleaching, and it comes from heat.']),
      ],
      revisit:
        'Ice cores: air bubbles give CO₂, and the ice gives temperature. Effects: melting ice and permafrost, displaced people, changed Hadley cells, jet stream and currents, poorer soil. Shelf species may gain, and deep producers lose light.',
    },
    {
      id: '9.5b',
      ced: 'STB-4.F.7–F.10',
      title: 'Why the Poles Warm Fastest',
      minutes: 7,
      summary:
        'Ice and snow reflect sunlight. When they melt, dark land and sea absorb it, warm up and melt more. Thawing tundra adds methane. Both are positive feedback loops.',
      body: String.raw`### Albedo
**Albedo** is the share of sunlight that a surface reflects. Snow and ice have a **high** albedo. Open sea and bare ground have a **low** albedo, so they absorb more and get warmer.

### Loop 1: ice
1. The air warms.
2. Ice and snow melt.
3. Dark sea and ground are uncovered.
4. They absorb more sunlight.
5. The air warms more. *Back to step 2.*

### Loop 2: tundra
**Permafrost** under the tundra holds dead plants that never fully decayed. When it thaws, bacteria digest them and release **methane** and carbon dioxide. These warm the air, and more permafrost thaws.

### "Positive" doesn't mean good
| | Positive feedback | Negative feedback |
|---|---|---|
| **The change** | Gets larger | Gets smaller |
| **Example** | Melting ice causes more melting | More $\mathrm{CO_2}$ makes some plants grow faster and take in $\mathrm{CO_2}$ |

### What it does to polar life
Species that need the ice lose both habitat and food:

- **Polar bears** hunt seals from sea ice.
- **Seals** rest and give birth on it.
- **Algae** grow on its underside and feed krill, and krill feed fish, penguins and whales.

### Full marks on a feedback question
Name **every step** and close the circle. "Ice melts and it gets warmer" isn't enough. Say what reflects, what absorbs, and why more ice then melts.`,
      blocks: [
        sim('arctic-lab'),
        order('Close the ice loop', 'Start with a warmer Arctic and put the steps in order.',
          'Greenhouse gases warm the Arctic.',
          'Bright sea ice melts.',
          'Dark ocean water is uncovered.',
          'The water absorbs sunlight that ice used to reflect.',
          'The warmer water melts even more ice.'),
        sort('Positive or negative feedback?', ['Positive: speeds it up', 'Negative: slows it down'],
          ['Snow melts and uncovers dark rock', 'Positive: speeds it up', 'Dark rock absorbs more sunlight.'],
          ['Thawing tundra releases methane', 'Positive: speeds it up', 'Methane adds to the warming.'],
          ['Extra CO₂ helps a forest grow and store carbon', 'Negative: slows it down', 'The trees remove some CO₂.'],
          ['Hot, dry forests burn and release CO₂', 'Positive: speeds it up', 'The CO₂ adds to the warming.'],
          ['Warmer air holds more water vapor, a greenhouse gas', 'Positive: speeds it up', 'The extra vapor holds in more heat.'],
          ['More low, bright clouds form and reflect sunlight', 'Negative: slows it down', 'Less sunlight reaches the ground.']),
      ],
      precheck: ask('Why does melting sea ice lead to more warming?',
        ['Dark water absorbs sunlight that the ice reflected', 'The surface changes from high to low albedo.'],
        ['Ice releases stored sunlight as it melts', 'Ice doesn’t store sunlight.'],
        ['Melting ice releases CFCs', 'CFCs come from products that people made.'],
        ['Water reflects more sunlight than ice', 'It reflects much less.']),
      checkpoints: [
        ask('Which is a complete positive feedback loop?',
          ['Permafrost thaws, methane is released, the air warms, and more permafrost thaws', 'The last step feeds the first one.'],
          ['Permafrost thaws, and buildings sink into the mud', 'This is an effect, but it doesn’t loop back.'],
          ['Trees take in carbon dioxide, and the warming slows', 'This is negative feedback.'],
          ['Ice melts, and polar bears lose habitat', 'This is an effect, not a loop.']),
        ask('Which place would you expect to warm fastest when greenhouse gases increase?',
          ['The Arctic coast', 'Losing ice and snow changes its albedo the most.'],
          ['A tropical rainforest', 'It has no ice to lose.'],
          ['The middle of the Sahara', 'Its surface hardly changes.'],
          ['The deep ocean floor', 'It warms very slowly.']),
      ],
      revisit:
        'Albedo: the share of sunlight reflected. Ice melts → dark surface → absorbs more → warmer → more melting. Tundra thaws → methane → warmer → more thawing. Positive feedback makes a change larger. Ice species lose habitat and food.',
    },
    {
      id: '9.6',
      ced: 'STB-4.G',
      title: 'Ocean Warming',
      minutes: 6,
      summary:
        'The ocean absorbs most of the extra heat from greenhouse gases. Marine species lose habitat or can’t reproduce normally, and corals bleach when they lose their algae.',
      body: String.raw`### Cause
More greenhouse gases in the air hold in more heat, and the ocean absorbs most of that extra heat.

### What warm water does to marine life
- **Habitat:** species move toward the poles or deeper to find cool water. Some have nowhere to go.
- **Metabolism:** cold-blooded animals burn energy faster, so they need more food and oxygen. But warm water holds **less** oxygen.
- **Reproduction:** many species spawn at a certain temperature. In sea turtles, the sand's temperature decides the sex, so hot beaches produce mostly females.

### Coral bleaching
A coral is an animal. **Algae** live in its tissue and do photosynthesis, and they give the coral most of its food **and** its color.

1. The water stays too warm for weeks.
2. The stressed coral pushes out its algae.
3. Its white skeleton shows through: the coral has **bleached**.
4. It isn't dead yet, but it is starving.

If the water cools soon, the algae can return and the coral **recovers**. If the heat lasts, the coral **dies**.

NOAA's rule of thumb counts weeks of heat: about 4 weeks at 1 °C above the usual summer high causes bleaching, and about 8 weeks starts to kill coral.

### Why it matters
Reefs give food and shelter to about a quarter of all marine species. They also protect coasts from waves, and people depend on them for fishing and tourism.`,
      blocks: [
        order('How a coral bleaches', 'Put the steps in order.',
          'Greenhouse gases hold in more heat.',
          'The ocean stays warmer than normal for weeks.',
          'The stressed coral pushes out its algae.',
          'The coral turns white and begins to starve.',
          'If the heat lasts, the coral dies.'),
      ],
      precheck: ask('Why does a bleached coral look white?',
        ['It has lost the algae that gave it color', 'The white skeleton shows through clear tissue.'],
        ['Salt has covered it', 'Salt stays dissolved in the water.'],
        ['UV light painted it white', 'The coral lost its algae because of stress.'],
        ['It has turned to ice', 'Bleaching happens in water that is too warm.']),
      checkpoints: [
        ask('A reef bleaches, and then the water cools after two weeks. What is most likely?',
          ['Some corals take in algae again and recover', 'Bleached coral is still alive for a while.'],
          ['All the coral is already dead', 'Bleaching isn’t death.'],
          ['The coral turns into algae', 'They are two different organisms.'],
          ['The water becomes acidic, because coral is an acid', 'Coral skeletons are calcium carbonate, not an acid.']),
        ask('Why is warm water a double problem for fish?',
          ['They need more oxygen, but the water holds less', 'Their metabolism speeds up as oxygen falls.'],
          ['They need less food, but the water holds more', 'They need more food.'],
          ['They grow gills, but the water has no salt', 'Fish already have gills, and the salt stays.'],
          ['They lose their algae and turn white', 'That happens to coral.']),
      ],
      revisit:
        'Greenhouse gases warm the ocean. Effects: lost habitat, faster metabolism with less oxygen, changed reproduction. Bleaching: warm water → coral loses its algae → white and starving → recovers or dies.',
    },
    {
      id: '9.7',
      ced: 'STB-4.H',
      title: 'Ocean Acidification',
      minutes: 7,
      summary:
        'The ocean absorbs carbon dioxide, which forms an acid and lowers the pH. Less carbonate is left, so corals and shellfish have trouble building shells.',
      body: String.raw`### The chemistry
Carbon dioxide dissolves in seawater and forms **carbonic acid**:

$$\mathrm{CO_2 + H_2O \rightarrow H_2CO_3}$$

The acid releases **hydrogen ions**, which lower the pH:

$$\mathrm{H_2CO_3 \rightarrow H^+ + HCO_3^-}$$

The hydrogen ions then take **carbonate** out of use:

$$\mathrm{H^+ + CO_3^{2-} \rightarrow HCO_3^-}$$

### Why shells suffer
Corals, clams, oysters and some plankton build with **calcium carbonate**, $\mathrm{CaCO_3}$. With less carbonate in the water, they grow slowly and their shells are thin. In very acidic water, shells begin to dissolve.

### How much has changed
The average ocean pH has dropped from about **8.2 to 8.1**. That looks small, but pH isn't a normal scale: one whole step is 10 times. This drop means about **30% more acidity**.

*Careful:* the ocean is still a base, because its pH is above 7. "More acidic" means that the pH is **falling**.

### Human causes
Anything that raises carbon dioxide in the air:

- burning **fossil fuels**
- **vehicle** exhaust
- **deforestation**, because fewer trees take in carbon dioxide

### Two problems, one cause
| | Ocean warming | Ocean acidification |
|---|---|---|
| **What changes** | Temperature | pH |
| **How** | Air holds in more heat | Sea absorbs $\mathrm{CO_2}$ |
| **Harm to coral** | Bleaching | Weak skeleton |

Don't write that acid bleaches coral. **Heat** is the main cause of bleaching.`,
      blocks: [
        sim('coral-lab'),
        sort('Ocean warming or ocean acidification?', ['Warming', 'Acidification'],
          ['Coral pushes out its algae', 'Warming', 'Heat stress causes bleaching.'],
          ['Oyster shells become thin', 'Acidification', 'There is less carbonate to build with.'],
          ['The pH of the sea falls', 'Acidification', 'Dissolved carbon dioxide forms an acid.'],
          ['Most baby sea turtles are female', 'Warming', 'Hot sand produces females.'],
          ['Fish move toward the poles', 'Warming', 'They look for cooler water.'],
          ['Hydrogen ions remove carbonate from the water', 'Acidification', 'This is the third equation.']),
      ],
      precheck: ask('What makes the ocean more acidic?',
        ['It absorbs carbon dioxide from the air', 'Dissolved carbon dioxide forms carbonic acid.'],
        ['It gets more UV light', 'UV light doesn’t change the pH.'],
        ['Oil spills cover the surface', 'Oil harms animals but isn’t the cause.'],
        ['Coral skeletons dissolve', 'They dissolve because the water is acidic.']),
      checkpoints: [
        ask('Why does acidification make it hard for coral to build a skeleton?',
          ['Hydrogen ions use up the carbonate that coral needs', 'Coral builds with calcium carbonate.'],
          ['The acid kills all the plankton that coral eats', 'The main problem is the building material.'],
          ['The water becomes too cold', 'Acidification changes pH, not temperature.'],
          ['The water contains too much carbonate', 'It contains less.']),
        ask('Which action would slow ocean acidification most directly?',
          ['Burning less coal and gas', 'Less carbon dioxide enters the air, so less enters the sea.'],
          ['Replacing CFCs with HFCs', 'This helps the ozone layer.'],
          ['Using sunscreen that is safe for reefs', 'It helps coral locally but doesn’t change the pH.'],
          ['Adding fertilizer to coastal water', 'This causes eutrophication.']),
      ],
      revisit:
        'CO₂ + water → carbonic acid → H⁺, which uses up carbonate. pH fell from about 8.2 to 8.1, or 30% more acidity. Shells and coral skeletons grow thin. Causes: fossil fuels, vehicles, deforestation. Heat bleaches; acid weakens.',
    },
    {
      id: '9.8',
      ced: 'EIN-4.A',
      title: 'Invasive Species',
      minutes: 6,
      summary:
        'Invasive species live outside their normal habitat and threaten native species. Many are r-selected generalists with no local predators. People control them in several ways.',
      body: String.raw`### What makes a species invasive
A species can be brought to a new place and do no harm, or even help. It is **invasive** only when it **threatens native species**.

### Why they win
Many invasive species are:

- **generalists**, so they eat many foods and live in many conditions
- **r-selected**, so they have many offspring, early and often

They also arrive **without their predators, parasites and diseases**. So they outcompete native species for food, space and light.

### Examples to know
| Species | Where | Harm |
|---|---|---|
| **Zebra mussel** | Great Lakes | Filters out plankton and blocks pipes |
| **Kudzu** | US South | Grows over trees and blocks light |
| **Burmese python** | Florida | Eats native mammals and birds |

Zebra mussels arrived in ships' **ballast water**, which ships carry to stay steady.

### How to control them
| Method | Example | Drawback |
|---|---|---|
| **Prevent** | Clean boats, treat ballast water | Needs rules and checks |
| **Remove** | Hunt, trap, pull out | Slow and costly |
| **Chemicals** | Pesticides | Can harm native species |
| **Biological control** | Bring in a natural enemy | The enemy may become invasive |

Prevention is the cheapest. Once a species has spread, removing all of it is almost impossible.

### When control goes wrong
In 1935 Australia brought in **cane toads** to eat beetles in sugarcane. The toads hardly touched the beetles. They spread across the country, and their poison kills native animals that eat them.`,
      blocks: [
        sort('How is the invader controlled?', ['Prevention', 'Removal', 'Chemical', 'Biological control'],
          ['Inspectors check boats before they enter a lake', 'Prevention', 'The species never gets in.'],
          ['Volunteers pull kudzu out by hand', 'Removal', 'This is physical work.'],
          ['A herbicide is sprayed on an invasive grass', 'Chemical', 'A herbicide is a chemical that kills plants.'],
          ['A beetle is released that eats only the invasive weed', 'Biological control', 'It uses a natural enemy.'],
          ['Hunters are paid to catch pythons', 'Removal', 'They take the animals out.'],
          ['Ships must treat their ballast water', 'Prevention', 'It stops larvae from arriving.']),
      ],
      precheck: ask('Which traits help a species become invasive?',
        ['It is a generalist and has many offspring', 'It can live almost anywhere and grows fast.'],
        ['It is a specialist and has few offspring', 'Such species are more likely to be endangered.'],
        ['It eats only one plant', 'This limits where it can live.'],
        ['It has many predators in its new home', 'Predators would keep its numbers low.']),
      checkpoints: [
        ask('A snail from Asia spreads through a US river, and native snails decline. What most likely helps the new snail?',
          ['It has no natural predators in the river', 'Nothing there controls its numbers.'],
          ['It is K-selected and reproduces slowly', 'Most invaders reproduce quickly.'],
          ['It needs one rare food', 'A specialist would struggle in a new place.'],
          ['Native snails share their food with it', 'They compete for food.']),
        ask('A park wants to release a wasp that attacks an invasive moth. Which test should come first?',
          ['Whether the wasp also attacks native insects', 'Biological control can create a new invader.'],
          ['Whether the wasp is a popular insect', 'This doesn’t affect the ecosystem.'],
          ['Whether the moth is attractive', 'This has no effect on the harm it does.'],
          ['Whether pesticides kill the wasp', 'This matters less than harm to native species.']),
      ],
      revisit:
        'Invasive: outside its normal habitat and harmful to native species. Often generalist, r-selected and without predators. Control: prevention, removal, chemicals, biological control. Zebra mussel, kudzu, python, cane toad.',
    },
    {
      id: '9.9',
      ced: 'EIN-4.B',
      title: 'Endangered Species',
      minutes: 7,
      summary:
        'Species are at risk when they are hunted, need a special diet or habitat, or are outcompeted. Those that can adapt or move are safer. Laws and protected habitat help.',
      body: String.raw`### Why some species are at risk
- They are **hunted** heavily, like rhinos for their horns.
- They have a **limited diet**, like giant pandas, which eat almost only bamboo.
- They are **outcompeted by invasive species**.
- They need a **special, limited habitat**, like a fish found in one spring.

### Not every species is in danger
The same change can harm one species and not another. A species is safer if it can:

1. **adapt** to the new conditions, or
2. **move** to a new place.

Slow reproduction makes both harder. An elephant has one calf every few years, so a population takes decades to recover.

### Selective pressure
A **selective pressure** is anything that changes the behavior or fitness of organisms in an environment. Example: poachers kill elephants with large tusks. Elephants with small tusks or none survive and have more young, so more elephants are born without tusks.

### Competition
Species compete for **territory, food, mates and habitat**. If one always loses, its numbers fall. It may become endangered or extinct.

### How to protect them
| Strategy | Example |
|---|---|
| **Make poaching a crime** | Fines, prison, armed rangers |
| **Protect habitat** | National parks, marine reserves |
| **Pass laws** | Endangered Species Act, CITES |

- The **Endangered Species Act** (US, 1973) protects listed species and the habitat they need.
- **CITES** is an agreement between countries that limits **trade** in endangered species and their parts, such as ivory.

*Memory help:* the ESA works **inside** the US. CITES works **across borders**.`,
      blocks: [
        sort('More at risk, or less?', ['More at risk', 'Less at risk'],
          ['A panda that eats almost only bamboo', 'More at risk', 'It has a limited diet.'],
          ['A raccoon that eats almost anything', 'Less at risk', 'Generalists adapt easily.'],
          ['A rhino whose horn sells for a high price', 'More at risk', 'It is heavily hunted.'],
          ['A pigeon that nests on buildings', 'Less at risk', 'It adapted to cities.'],
          ['A fish found in only one desert spring', 'More at risk', 'One change could destroy its whole habitat.'],
          ['A bird that can fly north as the climate warms', 'Less at risk', 'It can move to a new place.']),
      ],
      precheck: ask('Two species lose half their forest. Which is more likely to become extinct?',
        ['The one that eats only one kind of tree', 'A specialist can’t switch to other food.'],
        ['The one that also lives in cities', 'It has other habitat.'],
        ['The one with many young each year', 'Its numbers can recover quickly.'],
        ['The one that can fly to another forest', 'It can move.']),
      checkpoints: [
        ask('Which law would most directly stop the sale of ivory from one country to another?',
          ['CITES', 'It limits trade in endangered species between countries.'],
          ['The Montreal Protocol', 'It limits chemicals that destroy ozone.'],
          ['The Clean Water Act', 'It limits water pollution in the US.'],
          ['The Endangered Species Act', 'It protects species within the United States.']),
        ask('Fishers keep only large fish. After 30 years, most fish in the lake are small as adults. What happened?',
          ['Fishing was a selective pressure that favored small fish', 'Small fish escaped and had more young.'],
          ['Each fish decided to stop growing', 'Organisms don’t choose their traits.'],
          ['The large fish moved to another lake', 'The question says that they were caught.'],
          ['Invasive species shrank the fish', 'Nothing in the question suggests an invader.']),
      ],
      revisit:
        'At risk: hunted, limited diet, outcompeted, limited habitat. Safer: can adapt or move. Selective pressure changes behavior and fitness. Protect: punish poaching, protect habitat, laws (ESA in the US, CITES for trade).',
    },
    {
      id: '9.10',
      ced: 'EIN-4.C',
      title: 'Human Impacts on Biodiversity',
      minutes: 10,
      summary:
        'HIPPCO lists the main causes of biodiversity loss. Roads and clearing cut habitat into pieces. Protected areas, corridors, sustainable land use and restoration help.',
      body: String.raw`### HIPPCO
| Letter | Cause | Example |
|---|---|---|
| **H** | Habitat destruction | A wetland is drained for homes |
| **I** | Invasive species | Pythons in Florida |
| **P** | Population growth (human) | More people need more land and food |
| **P** | Pollution | Plastic in the sea |
| **C** | Climate change | Warmer water bleaches reefs |
| **O** | Overexploitation | Too many cod are caught |

**Habitat destruction** is the largest cause.

### Habitat fragmentation
**Fragmentation** means that a large habitat is broken into smaller, separate pieces. Causes: **roads, pipelines, farms, buildings and logging**.

Two things go wrong, even if little land is lost:

1. **Isolation.** Animals can't reach food or mates in other pieces. Small groups lose genetic diversity.
2. **More edge.** Edges are windier, drier and brighter. Deep-forest species can't live there.

How much it hurts **depends on the species**. A mouse may not notice a road. A big cat needs a large area.

${steps({
  title: 'Two roads cut a 10 km by 10 km forest into 4 equal squares. How much deep forest is lost?',
  steps: [
    { title: 'Deep forest before', body: 'The outer 0.5 km is edge, so take 0.5 km off each side: $9 \\times 9 = 81 \\text{ km}^2$' },
    { title: 'Deep forest in one square after', body: 'Each square is 5 km wide.\n\n$4 \\times 4 = 16 \\text{ km}^2$' },
    { title: 'All four squares', body: '$4 \\times 16 = 64 \\text{ km}^2$' },
    { title: 'Compare', body: '$81 - 64 = 17 \\text{ km}^2$, and $\\dfrac{17}{81} = 0.21$' },
  ],
  answer: '17 km², or 21% of the deep forest, is lost, although the roads themselves cover almost no land.',
})}

### Climate change destroys habitat too
Changes in **temperature**, **rain** and **sea level** can make a place unlivable for the species that are there.

### Domesticated species
People breed **livestock** and **honeybees** for profit. They choose a few productive types, so the animals become very alike. With little **genetic diversity**, one disease can kill most of them.

### What helps
- **Protected areas**, such as parks and reserves
- **Habitat corridors** that join the pieces, such as a green bridge over a highway
- **Sustainable land use**, such as cutting single trees and not whole forests
- **Restoring** lost habitat, such as replanting a wetland`,
      blocks: [
        sim('fragment-lab'),
        sort('Which letter of HIPPCO?', ['Habitat', 'Invasive', 'Population', 'Pollution', 'Climate', 'Overexploitation'],
          ['A rainforest is cleared to raise cattle', 'Habitat', 'The habitat itself is destroyed.'],
          ['Rats from ships eat the eggs of island birds', 'Invasive', 'The rats came from another place.'],
          ['A growing city needs more farmland', 'Population', 'More people use more resources.'],
          ['Runoff from farms creates a dead zone', 'Pollution', 'Nutrients pollute the water.'],
          ['Mountain plants run out of cool places to grow', 'Climate', 'Warming pushes them up the mountain.'],
          ['Tuna are caught faster than they can reproduce', 'Overexploitation', 'People take too many.']),
      ],
      precheck: ask('A new highway cuts a forest in two. Little land is lost, but some species decline. Why?',
        ['The habitat is fragmented, so animals are isolated', 'They can’t reach food or mates on the other side.'],
        ['The road makes new species', 'Species decline here.'],
        ['The forest gets a lower GWP', 'GWP describes gases.'],
        ['The highway raises the pH of the soil', 'This isn’t the main effect of a road.']),
      checkpoints: [
        ask('Which solution would best help a large predator in a forest that is cut up by roads?',
          ['Wildlife bridges that connect the pieces', 'It could use all the pieces as one habitat.'],
          ['More roads, so that rangers can visit', 'They would cut the forest into more pieces.'],
          ['More edge habitat around each piece', 'Edges have less deep forest.'],
          ['An invasive prey species', 'It could harm native species.']),
        ask('Why is a farm of 10,000 nearly identical honeybee colonies at risk?',
          ['One disease could kill most of them, because they have little genetic diversity', 'If one is weak against it, nearly all are.'],
          ['Domesticated bees can’t make honey', 'They are bred to make it.'],
          ['They are r-selected, so they always go extinct', 'r-selected species usually recover fast.'],
          ['They have too much genetic diversity', 'Nearly identical means little diversity.']),
      ],
      revisit:
        'HIPPCO: habitat destruction, invasive species, population growth, pollution, climate change, overexploitation. Fragmentation isolates animals and adds edge, and its effect depends on the species. Help: protected areas, corridors, sustainable land use, restoration.',
    },
  ],
};

export default pack;
