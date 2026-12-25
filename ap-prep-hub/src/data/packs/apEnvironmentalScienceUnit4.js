/**
 * AP Environmental Science Unit 4: Earth Systems and Resources — study pack.
 *
 * Written against the AP Environmental Science CED (effective Fall 2026,
 * topics 4.1–4.9, enduring understandings ERT-4 and ENG-2). Sticks to what the
 * essential knowledge names: the three plate boundaries, soil horizons,
 * porosity, permeability and the texture triangle, the five atmosphere layers,
 * wind patterns, watersheds, insolation and seasons, rain shadows, and ENSO.
 *
 * Three simulations are rebuilt from Dan McCreary's "Ecology" (CC BY-NC-SA
 * 4.0): soil-lab (4.3), winds-lab (4.5) and rain-shadow-lab (4.8).
 * sun-angle-lab (4.7) and enso-lab (4.9) are original. All are simplified
 * models, not data.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const R = String.raw;
const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const sort = (title, buckets, items) => ({
  type: 'sim',
  sim: 'sort-buckets',
  props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) },
});

const pack = {
  slug: 'ap-environmental-science/unit-4',
  subject: 'AP Environmental Science',
  unit: 'Unit 4: Earth Systems and Resources',
  examWeight: '10–15% of the exam',
  intro:
    'Moving plates, soil, air, sunlight and water. You will learn to name a soil from its grains, and to explain why deserts, ' +
    'seasons and wet mountainsides are where they are.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Ecology',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/ecology/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The soil texture, global winds and rain shadow simulations are rebuilt from its MicroSims.',
    },
  ],
  sections: [
    {
      id: '4.1',
      ced: 'ERT-4.A',
      title: 'Plate Tectonics',
      minutes: 7,
      summary:
        'Plates move together (convergent), apart (divergent) or past each other (transform). All three cause earthquakes. Only convergent and divergent boundaries usually have volcanoes. An earthquake happens when stress overcomes a locked fault.',
      body: R`### Three kinds of boundary
| Boundary | Plates move | What you find |
|---|---|---|
| **Convergent** | **Together** | Mountains, island arcs, volcanoes, earthquakes |
| **Divergent** | **Apart** | Seafloor spreading, rift valleys, volcanoes, earthquakes |
| **Transform** | **Past** each other | Earthquakes |

### Convergent boundaries depend on the crust
- **Ocean meets ocean:** one plate sinks below the other. This is **subduction**. It makes an **island arc**, like Japan or the Aleutians.
- **Ocean meets continent:** the ocean plate sinks because it is denser. This makes volcanic mountains, like the Andes.
- **Continent meets continent:** neither sinks easily. The crust folds up into mountains, like the Himalayas.

### Earthquakes
Plates push, but rock on a **fault** is stuck. **Stress** builds up. When the stress overcomes the **locked fault**, it slips and releases the stored energy.

### Reading a map
Volcanoes and earthquakes lie in lines along plate boundaries. The **Ring of Fire** around the Pacific is the best example.

A **hot spot** is different. It is a place where hot rock rises from deep below, often far from a boundary. As the plate moves over it, a **chain of islands** forms. Hawaii is one.`,
      blocks: [
        sort('Which boundary made it?', ['Convergent', 'Divergent', 'Transform'], [
          ['The Himalayas keep rising', 0, 'Two continental plates push together.'],
          ['New seafloor forms in the middle of the Atlantic', 1, 'The plates move apart and magma fills the gap.'],
          ['The San Andreas Fault has earthquakes but no volcanoes', 2, 'The plates slide past each other.'],
          ['A curved line of volcanic islands stands next to a deep trench', 0, 'One ocean plate sinks below another.'],
          ['A long valley opens across East Africa', 1, 'A continent is splitting, which makes a rift valley.'],
        ]),
      ],
      precheck: {
        question: 'At which boundary do plates slide past each other?',
        choices: ['Transform', 'Convergent', 'Divergent', 'Subduction'],
        answer: 0,
        explanations: [
          'Correct. It has earthquakes but usually no volcanoes.',
          'Incorrect. There, plates move together.',
          'Incorrect. There, plates move apart.',
          'Incorrect. Subduction happens at some convergent boundaries.',
        ],
      },
      checkpoints: [
        {
          question: 'What causes an earthquake?',
          choices: [
            'Stress overcomes a locked fault and stored energy is released',
            'Magma cools at the surface',
            'The Moon pulls on the ocean',
            'Water freezes in small cracks in rock',
          ],
          answer: 0,
          explanations: [
            'Correct. The rock was stuck, then it slips.',
            'Incorrect. That makes new rock.',
            'Incorrect. That causes tides.',
            'Incorrect. That is a kind of weathering.',
          ],
        },
        {
          question: 'A chain of volcanic islands lies in the middle of a plate. The islands get older with distance from the active volcano. What made them?',
          choices: ['A hot spot', 'A transform boundary', 'A rift valley', 'A collision of two continents'],
          answer: 0,
          explanations: [
            'Correct. The plate carries each island away from the hot spot.',
            'Incorrect. Transform boundaries usually have no volcanoes.',
            'Incorrect. That is at a divergent boundary.',
            'Incorrect. That makes folded mountains.',
          ],
        },
      ],
      revisit: 'Convergent: together (mountains, island arcs, volcanoes). Divergent: apart (rifts, seafloor spreading). Transform: past (earthquakes only). Hot spot: volcanoes inside a plate.',
    },
    {
      id: '4.2',
      ced: 'ERT-4.B',
      title: 'Soil Formation and Erosion',
      minutes: 6,
      summary:
        'Soil forms when parent material is weathered, moved and deposited. It has layers called horizons: O, A, E, B, C and bedrock. Wind and water erode it. Healthy soil also filters water.',
      body: R`### How soil forms
1. **Weathering** breaks rock, the **parent material**, into small pieces. This can be physical (ice, roots), chemical (acid rain) or biological (lichens).
2. Wind, water or ice **transports** the pieces.
3. They are **deposited**, and dead plants and animals mix in.

It takes a very long time. A few centimeters can take hundreds of years.

### Soil horizons, from the top down
| Horizon | What it is |
|---|---|
| **O** | **Organic**: leaves and humus |
| **A** | **Topsoil**: minerals and humus. Most roots are here |
| **E** | **Leached** layer, found in some soils |
| **B** | **Subsoil**: minerals that washed down collect here |
| **C** | Broken parent material |
| **R** | Solid **bedrock** |

### Erosion
**Weathering** breaks rock in place. **Erosion** carries it away, by **wind** or **water**. Bare soil erodes fastest, because no roots hold it.

### Why protect soil?
- Plants lose **topsoil**, the most fertile layer.
- Eroded soil makes rivers and lakes cloudy.
- Soil **filters and cleans water** that moves through it. Less soil means dirtier water.`,
      blocks: [
        {
          type: 'sim',
          sim: 'timeline-order',
          props: {
            title: 'Dig down through the soil',
            events: [
              { year: 1, label: 'O: leaves and humus' },
              { year: 2, label: 'A: topsoil with most of the roots' },
              { year: 3, label: 'B: subsoil where minerals collect' },
              { year: 4, label: 'C: broken parent material' },
              { year: 5, label: 'R: solid bedrock' },
            ],
            hideYears: true,
            instruction: 'put the layers in order from the top down',
          },
        },
      ],
      precheck: {
        question: 'Which horizon is topsoil?',
        choices: ['A', 'O', 'B', 'C'],
        answer: 0,
        explanations: [
          'Correct. It has minerals, humus and most of the roots.',
          'Incorrect. That is the layer of leaves and humus on top.',
          'Incorrect. That is subsoil.',
          'Incorrect. That is broken parent material.',
        ],
      },
      checkpoints: [
        {
          question: 'A forest on a slope is cut down. A nearby stream turns brown. What is the best explanation?',
          choices: [
            'Without roots, rain erodes the soil into the stream',
            'New parent material forms in the stream',
            'The soil filters more water than before',
            'The bedrock melts',
          ],
          answer: 0,
          explanations: [
            'Correct. Plants hold soil in place and slow the water.',
            'Incorrect. That takes a very long time.',
            'Incorrect. Lost soil filters less.',
            'Incorrect. Bedrock doesn’t melt at the surface.',
          ],
        },
        {
          question: 'Which one is weathering and not erosion?',
          choices: [
            'Ice splits a rock that stays where it is',
            'Wind blows topsoil off a field',
            'A river carries sand to the sea',
            'Rain washes mud down a hill',
          ],
          answer: 0,
          explanations: [
            'Correct. The rock breaks but doesn’t move.',
            'Incorrect. The soil moves, so this is erosion.',
            'Incorrect. The sand moves, so this is erosion.',
            'Incorrect. The mud moves, so this is erosion.',
          ],
        },
      ],
      revisit: 'Weathering breaks, erosion moves. Horizons down: O, A, (E), B, C, R. Soil filters water, and roots hold soil.',
    },
    {
      id: '4.3',
      ced: 'ERT-4.C',
      title: 'Soil Composition and Properties',
      minutes: 9,
      summary:
        'Sand grains are large, silt is medium and clay is tiny. Sand drains fast and holds little water. Clay holds the most and drains slowly. Loam is a blend that suits many crops. The texture triangle names a soil from its three percentages.',
      body: R`### Three grain sizes
| Grain | Size | Drains | Holds water |
|---|---|---|---|
| **Sand** | Largest | Fast | Little |
| **Silt** | Medium | Medium | Medium to high |
| **Clay** | Smallest | Slowly | The most |

**Loam** is a blend of the three. It holds water **and** drains, so it can support many crops.

### Two words that sound alike
- **Porosity:** how much empty space is in the soil.
- **Permeability:** how easily water moves **through** it.

Clay has many tiny spaces. Its porosity is high, but its permeability is **low**. **Water holding capacity** is the total amount of water a soil can hold. Soil that holds water well is usually more productive, up to a point. If it stays full of water, roots get no air.

### Read the texture triangle
The three percentages always add up to 100. You need only **two** of them. Follow each line into the triangle and read the name where they meet.

${steps({
        title: 'A dry soil sample has 60 g of sand, 90 g of silt and 50 g of clay. Name the soil.',
        steps: [
          { title: 'Add the masses', body: R`$60 + 90 + 50 = 200$ g` },
          { title: 'Find each percent', body: R`Sand: $60 \div 200 = 30\%$. Silt: $90 \div 200 = 45\%$. Clay: $50 \div 200 = 25\%$.` },
          { title: 'Check the total', body: R`$30 + 45 + 25 = 100$` },
          { title: 'Read the triangle', body: 'Set the simulation to 30% sand and 25% clay. The dot is in the loam region.' },
        ],
        answer: 'Loam',
      })}

### Test soil before you farm it
| Test | It tells you |
|---|---|
| **Chemical:** pH, nitrogen, phosphorus | Which fertilizer to add, and how much |
| **Physical:** texture, water drainage | How often to irrigate |
| **Biological:** earthworms, microbes | How well dead matter is recycled |`,
      blocks: [{ type: 'sim', sim: 'soil-lab' }],
      precheck: {
        question: 'Which soil lets water drain through it fastest?',
        choices: ['Sand', 'Clay', 'Silt', 'Loam'],
        answer: 0,
        explanations: [
          'Correct. Its large grains leave large gaps.',
          'Incorrect. Clay drains the slowest.',
          'Incorrect. Silt is between sand and clay.',
          'Incorrect. Loam is a blend and drains at a medium speed.',
        ],
      },
      checkpoints: [
        {
          question: 'A soil is 20% sand and 15% clay. How much of it is silt?',
          choices: ['65%', '35%', '5%', '80%'],
          answer: 0,
          explanations: [
            'Correct. 100 − 20 − 15 = 65.',
            'Incorrect. That is sand plus clay.',
            'Incorrect. That is 20 − 15. The three must add up to 100.',
            'Incorrect. You also have to subtract the clay.',
          ],
        },
        {
          question: 'Clay has high porosity but low permeability. What does that mean?',
          choices: [
            'It has a lot of space for water, but water moves through it slowly',
            'It has little space, and water moves through it quickly',
            'It holds no water at all',
            'It is made of large grains',
          ],
          answer: 0,
          explanations: [
            'Correct. The spaces are many but tiny.',
            'Incorrect. That is the opposite.',
            'Incorrect. Clay holds the most water.',
            'Incorrect. Clay grains are the smallest.',
          ],
        },
      ],
      revisit: 'Sand: big, fast, dry. Clay: tiny, slow, holds the most. Loam: a blend, good for crops. Porosity is space, permeability is flow. Percentages add up to 100.',
    },
    {
      id: '4.4',
      ced: 'ERT-4.D',
      title: 'Earth’s Atmosphere',
      minutes: 6,
      summary:
        'Dry air is about 78% nitrogen, 21% oxygen and 0.9% argon. The five layers are the troposphere, stratosphere, mesosphere, thermosphere and exosphere. They are divided by how temperature changes with height.',
      body: R`### What air is made of
| Gas | Share of dry air |
|---|---|
| **Nitrogen** (N₂) | 78% |
| **Oxygen** (O₂) | 21% |
| **Argon** (Ar) | 0.9% |
| **Carbon dioxide** (CO₂) | About 0.04% |

**Water vapor** changes from place to place, from almost 0% to about 4%.

### Five layers, from the ground up
| Layer | As you go up, it gets | Know this |
|---|---|---|
| **Troposphere** | Colder | Weather. Most of the air |
| **Stratosphere** | **Warmer** | **Ozone layer** |
| **Mesosphere** | Colder | Coldest layer. Most meteors burn up |
| **Thermosphere** | **Warmer** | Auroras |
| **Exosphere** | Fades into space | Very few particles |

**Memory tip:** **T**he **S**trong **M**an **T**hrows **E**verything.

### Why does the temperature change direction?
- The **troposphere** is heated from **below**, by the ground. So it is warmest at the bottom.
- The **stratosphere** is heated from **within**. Its **ozone** absorbs ultraviolet light from the Sun.
- The **thermosphere** absorbs very high-energy sunlight.`,
      blocks: [
        sort('Which layer is it?', ['Troposphere', 'Stratosphere', 'Mesosphere', 'Thermosphere'], [
          ['A thunderstorm forms', 0, 'Weather happens in the lowest layer.'],
          ['Ozone absorbs ultraviolet light', 1, 'The ozone layer is in the stratosphere.'],
          ['Most small meteors burn up', 2, 'This happens in the mesosphere.'],
          ['Auroras glow near the poles', 3, 'Particles from the Sun hit gases there.'],
          ['You breathe', 0, 'We live at the bottom of the troposphere.'],
        ]),
      ],
      precheck: {
        question: 'Which gas makes up most of the air?',
        choices: ['Nitrogen', 'Oxygen', 'Carbon dioxide', 'Argon'],
        answer: 0,
        explanations: [
          'Correct. It is about 78%.',
          'Incorrect. Oxygen is about 21%.',
          'Incorrect. It is only about 0.04%.',
          'Incorrect. Argon is a little under 1%.',
        ],
      },
      checkpoints: [
        {
          question: 'A balloon rises. The air gets colder, and then it starts to get warmer. Which layer did it just enter?',
          choices: ['Stratosphere', 'Mesosphere', 'Exosphere', 'Troposphere'],
          answer: 0,
          explanations: [
            'Correct. Ozone absorbs ultraviolet light and warms it.',
            'Incorrect. The mesosphere gets colder with height.',
            'Incorrect. That is the outermost layer.',
            'Incorrect. That is where the balloon started.',
          ],
        },
        {
          question: 'What are the layers of the atmosphere based on?',
          choices: [
            'How temperature changes with height',
            'The color of the sky',
            'The amount of nitrogen',
            'The distance from the equator',
          ],
          answer: 0,
          explanations: [
            'Correct. Each boundary is where the change reverses.',
            'Incorrect. Color isn’t used.',
            'Incorrect. The share of nitrogen is about the same in the lower layers.',
            'Incorrect. That affects climate, not the names of the layers.',
          ],
        },
      ],
      revisit: 'N₂ 78%, O₂ 21%, Ar 0.9%. Up: troposphere (colder, weather), stratosphere (warmer, ozone), mesosphere (colder), thermosphere (warmer), exosphere.',
    },
    {
      id: '4.5',
      ced: 'ERT-4.E',
      title: 'Global Wind Patterns',
      minutes: 8,
      summary:
        'The strongest sunlight hits the equator. Warm air rises there and sinks near 30°. That makes a wet equator and dry deserts. The Coriolis effect bends winds to the right in the north and to the left in the south.',
      body: R`### It starts with the Sun
1. The **equator** gets the most intense sunlight.
2. Warm air is **less dense**, so it **rises**.
3. It cools as it rises. Its water vapor condenses and it **rains**.
4. The dry air moves away from the equator and **sinks near 30°**.
5. Some of it flows back to the equator along the ground. This loop is a **Hadley cell**.

### Where air rises and sinks
| Latitude | Air | Result |
|---|---|---|
| **0°** | Rises | Wet: tropical rainforests |
| **30°** | Sinks | Dry: many of the great deserts |
| **60°** | Rises | Wet and stormy |
| **90°** | Sinks | Cold and dry |

### The Coriolis effect
Earth **spins**, so moving air seems to curve. It curves to the **right** in the Northern Hemisphere and to the **left** in the Southern Hemisphere.

### Three belts of wind
| Belt | Latitude | Blows from the |
|---|---|---|
| **Trade winds** | 0° to 30° | East |
| **Westerlies** | 30° to 60° | West |
| **Polar easterlies** | 60° to 90° | East |

A wind is named for where it comes **from**. Westerlies blow from the west toward the east.`,
      blocks: [{ type: 'sim', sim: 'winds-lab' }],
      precheck: {
        question: 'Why does air rise at the equator?',
        choices: [
          'Intense sunlight warms it, and warm air is less dense',
          'Cold water pushes it up',
          'The Coriolis effect lifts it',
          'It is closer to the Moon',
        ],
        answer: 0,
        explanations: [
          'Correct. Density differences drive the circulation.',
          'Incorrect. The surface there is warm.',
          'Incorrect. The Coriolis effect turns moving air. It doesn’t lift it.',
          'Incorrect. The Moon causes tides.',
        ],
      },
      checkpoints: [
        {
          question: 'Why are many deserts near 30° north and south?',
          choices: [
            'Dry air sinks and warms there, so few clouds form',
            'Moist air rises there',
            'They get the most intense sunlight on Earth',
            'The Coriolis effect stops there',
          ],
          answer: 0,
          explanations: [
            'Correct. The air already lost its water near the equator.',
            'Incorrect. Rising moist air makes rain.',
            'Incorrect. Over a year, that is the equator, which is wet.',
            'Incorrect. The Coriolis effect is weakest at the equator, not at 30°.',
          ],
        },
        {
          question: 'In the Southern Hemisphere, which way does the Coriolis effect turn moving air?',
          choices: ['To the left', 'To the right', 'Straight up', 'It has no effect'],
          answer: 0,
          explanations: [
            'Correct. It is the opposite of the Northern Hemisphere.',
            'Incorrect. That is the Northern Hemisphere.',
            'Incorrect. Heating makes air rise.',
            'Incorrect. It has no effect only at the equator.',
          ],
        },
      ],
      revisit: '0° rises (wet), 30° sinks (desert), 60° rises (wet), 90° sinks (dry). Coriolis: right in the north, left in the south. Trades from the east, westerlies from the west.',
    },
    {
      id: '4.6',
      ced: 'ERT-4.F',
      title: 'Watersheds',
      minutes: 5,
      summary:
        'A watershed is all the land that drains to the same body of water. A divide, usually a ridge, separates two watersheds. Its area, length, slope, soil and plants decide how fast and how clean the runoff is.',
      body: R`### What it is
A **watershed** is all the land whose water drains into the same river, lake or bay. A **divide** is the high ground between two watersheds. Rain on one side goes one way, and rain on the other side goes the other way.

### What describes a watershed
| Feature | How it changes the water |
|---|---|
| **Area and length** | A larger area collects more water |
| **Slope** | Steeper land means faster runoff and more erosion |
| **Soil** | Sandy soil lets water soak in. Clay sends more of it over the surface |
| **Vegetation** | Plants slow the water, hold soil and take up nutrients |
| **Divides** | They set the borders |

### Everything runs downhill
A farm far from a bay can still harm it. Fertilizer from the whole **Chesapeake Bay** watershed flows into the bay. It feeds algae, and when they decompose, oxygen falls.

**On the exam:** connect the change to the water. "Cutting trees leaves fewer roots, so more soil erodes, so the river gets cloudier."`,
      blocks: [
        sort('More runoff or less?', ['More runoff', 'Less runoff'], [
          ['A field is paved for parking', 0, 'Water can’t soak into pavement.'],
          ['Trees are planted along a stream', 1, 'Roots and leaves slow and take up water.'],
          ['The land is steep', 0, 'Water flows down faster and has less time to soak in.'],
          ['The soil is sandy', 1, 'Water soaks in quickly.'],
          ['A wetland is restored', 1, 'Wetlands hold water and release it slowly.'],
        ]),
      ],
      precheck: {
        question: 'What separates two watersheds?',
        choices: ['A divide, such as a ridge', 'A river', 'A state border', 'The water table'],
        answer: 0,
        explanations: [
          'Correct. Water flows away from it on both sides.',
          'Incorrect. A river is usually in the middle of a watershed.',
          'Incorrect. Watersheds often cross political borders.',
          'Incorrect. That is the top of the groundwater.',
        ],
      },
      checkpoints: [
        {
          question: 'Two watersheds get the same rain. One has steep clay hills with few plants. The other is flat and sandy with a forest. Which river rises faster?',
          choices: [
            'The one with the steep clay hills',
            'The one with the flat sandy forest',
            'Both rise at the same speed',
            'Neither river changes',
          ],
          answer: 0,
          explanations: [
            'Correct. Slope, clay and few plants all increase runoff.',
            'Incorrect. There, water soaks in and plants slow it.',
            'Incorrect. The land changes how fast water arrives.',
            'Incorrect. Runoff reaches both, but at different speeds.',
          ],
        },
        {
          question: 'Why can fertilizer used 200 km away pollute a bay?',
          choices: [
            'The farm is in the bay’s watershed, so its runoff flows there',
            'Fertilizer travels only by air',
            'Every farm on Earth drains into every bay',
            'The bay is higher than the farm',
          ],
          answer: 0,
          explanations: [
            'Correct. Streams and rivers carry it down to the bay.',
            'Incorrect. Most of it moves with water.',
            'Incorrect. Only land in the watershed drains there.',
            'Incorrect. Water flows down, so the bay is lower.',
          ],
        },
      ],
      revisit: 'Watershed: land that drains to one place. Divide: the ridge between two. Steep, clay, bare or paved means more runoff.',
    },
    {
      id: '4.7',
      ced: 'ENG-2.A',
      title: 'Solar Radiation and Seasons',
      minutes: 8,
      summary:
        'Insolation depends on latitude and season. When the Sun is high, light is concentrated. When it is low, the same light spreads over more ground. Seasons come from the 23.4° tilt of Earth’s axis, not from distance to the Sun.',
      body: R`### Insolation
**Insolation** is **in**coming **sol**ar radi**ation**. It is Earth's main source of energy.

### Why the angle matters
A beam that comes **straight down** covers a small area, so it is **intense**. A beam that comes in **low** spreads the same energy over a larger area, so it is **weak**. Low light also crosses more air.

Over a year, the **equator** gets the most sunlight per square meter. The amount falls toward the **poles**.

### Why there are seasons
Earth's axis is **tilted** by about 23.4°. It points the same way all year.
- **June:** the Northern Hemisphere tilts **toward** the Sun. It has summer, with higher Sun and longer days.
- **December:** it tilts **away**. It has winter.
- The Southern Hemisphere has the opposite seasons.

**Distance is not the reason.** Earth is closest to the Sun in early **January**, in the middle of northern winter.

${steps({
        title: 'Find the height of the noon Sun at 40° N in June and in December.',
        steps: [
          { title: 'Find where the Sun is overhead', body: 'On the June solstice it is overhead at 23.4° N. On the December solstice it is overhead at 23.4° S.' },
          { title: 'Find the difference in latitude', body: R`June: $40 - 23.4 = 16.6°$. December: $40 + 23.4 = 63.4°$.` },
          { title: 'Subtract from 90°', body: R`June: $90 - 16.6 = 73.4°$. December: $90 - 63.4 = 26.6°$.` },
          { title: 'Explain it', body: 'In June the Sun is much higher. The light is concentrated and the days are longer, so it is warmer.' },
        ],
        answer: '73.4° in June and 26.6° in December',
      })}

You won't often need this calculation on the exam. You do need the explanation in the last step.`,
      blocks: [{ type: 'sim', sim: 'sun-angle-lab' }],
      precheck: {
        question: 'What causes the seasons?',
        choices: [
          'The tilt of Earth’s axis',
          'Earth’s changing distance from the Sun',
          'The rotation of Earth once a day',
          'The Moon’s orbit',
        ],
        answer: 0,
        explanations: [
          'Correct. It changes the angle of sunlight and the length of the day.',
          'Incorrect. Earth is closest to the Sun in January.',
          'Incorrect. That causes day and night.',
          'Incorrect. That causes tides and Moon phases.',
        ],
      },
      checkpoints: [
        {
          question: 'Why is sunlight weaker near the poles than at the equator?',
          choices: [
            'It arrives at a low angle and spreads over a larger area',
            'The poles are much farther from the Sun',
            'The Sun gives off less light in that direction',
            'The poles don’t have an atmosphere',
          ],
          answer: 0,
          explanations: [
            'Correct. The same energy covers more ground.',
            'Incorrect. The difference in distance is tiny.',
            'Incorrect. The Sun shines about equally in all directions.',
            'Incorrect. They do. Light crosses even more air there.',
          ],
        },
        {
          question: 'If Earth’s axis had no tilt, what would change?',
          choices: [
            'Every place would have about 12 hours of daylight all year',
            'Summer would last all year at the poles',
            'The equator would get the least sunlight',
            'There would be no day or night',
          ],
          answer: 0,
          explanations: [
            'Correct. Without tilt, there are no seasons.',
            'Incorrect. The Sun would always be on the horizon there.',
            'Incorrect. The equator would still get the most.',
            'Incorrect. Day and night come from the rotation.',
          ],
        },
      ],
      revisit: 'High Sun: concentrated. Low Sun: spread out. Tilt of 23.4° causes seasons, not distance. June: the north tilts toward the Sun.',
    },
    {
      id: '4.8',
      ced: 'ENG-2.B',
      title: 'Geography and Climate',
      minutes: 7,
      summary:
        'Mountains and oceans change climate. Moist air rises over a mountain, cools and rains on the windward side. The leeward side gets dry, sinking air, which makes a rain shadow. Oceans warm and cool slowly, so coasts are milder.',
      body: R`### Weather or climate?
**Weather** is what happens today. **Climate** is the average over about 30 years or more.

### The rain shadow
1. Wind from the ocean carries **moist** air to a mountain.
2. The air **rises and cools** on the **windward** side.
3. Water vapor **condenses**, and it **rains**.
4. The air, now dry, **sinks and warms** on the **leeward** side.
5. That side is a **rain shadow**: dry, sometimes a desert.

**Examples:** Death Valley is behind the Sierra Nevada. The Atacama Desert is in the rain shadow of the Andes, and a cold ocean current makes it even drier.

**Memory tip:** the **wind**ward side faces the **wind**. The **lee**ward side is what the rain **leaves** dry.

### Oceans
Water warms and cools **slowly**. So places near the coast have **milder** summers and winters than places inland.

**Currents** matter too. The warm **Gulf Stream** and the winds above it help keep western Europe mild. Cold currents make coasts cool and dry.

### Other factors
| Factor | Effect |
|---|---|
| **Latitude** | Closer to the equator is warmer |
| **Altitude** | Higher is colder |
| **Distance from the ocean** | Farther has hotter summers and colder winters |`,
      blocks: [{ type: 'sim', sim: 'rain-shadow-lab' }],
      precheck: {
        question: 'Which side of a mountain is in the rain shadow?',
        choices: ['The leeward side', 'The windward side', 'The top', 'Both sides'],
        answer: 0,
        explanations: [
          'Correct. It is the side away from the wind.',
          'Incorrect. That side gets the rain.',
          'Incorrect. The top is cold and often gets snow.',
          'Incorrect. Only the side behind the mountain is dry.',
        ],
      },
      checkpoints: [
        {
          question: 'Wind blows from the ocean in the west toward a mountain range. Where would you expect a desert?',
          choices: ['East of the mountains', 'West of the mountains', 'On the beach', 'On the western slope'],
          answer: 0,
          explanations: [
            'Correct. The air has lost its water before it gets there.',
            'Incorrect. Moist air rises there, so it is wet.',
            'Incorrect. The beach gets moist ocean air.',
            'Incorrect. That is the windward side.',
          ],
        },
        {
          question: 'Two cities are at the same latitude and altitude. One is on the coast and one is 1,000 km inland. Which has colder winters?',
          choices: ['The inland city', 'The coastal city', 'They are always the same', 'The one with more people'],
          answer: 0,
          explanations: [
            'Correct. Land cools faster than water.',
            'Incorrect. The ocean releases heat slowly and keeps it milder.',
            'Incorrect. Latitude isn’t the only factor.',
            'Incorrect. Cities can be a little warmer, but distance from the ocean matters more here.',
          ],
        },
      ],
      revisit: 'Windward: rises, cools, rains. Leeward: sinks, warms, dry (rain shadow). Coasts are milder because water changes temperature slowly.',
    },
    {
      id: '4.9',
      ced: 'ENG-2.C',
      title: 'El Niño and La Niña',
      minutes: 7,
      summary:
        'Normally, trade winds push warm Pacific water west. In El Niño the trade winds weaken and warm water spreads east. In La Niña they get stronger. Both change rainfall, winds and fishing around the world.',
      body: R`### A normal year
Trade winds blow from **east to west** across the Pacific. They push warm surface water toward **Asia and Australia**, where it rains. Near **South America**, cold water rises to replace it. This is **upwelling**. It brings nutrients, so there are many fish.

### Compare the two
| | El Niño | La Niña |
|---|---|---|
| **Trade winds** | **Weak** | **Strong** |
| **Eastern Pacific** | Warmer | Colder |
| **Upwelling off Peru** | Weak, fewer fish | Strong, more fish |
| **Peru and Ecuador** | Heavy rain, floods | Drier |
| **Australia and Indonesia** | Drought, fires | Very wet |

**Memory tip:** La Niña is a normal year, but **more** of it. El Niño is the **reverse**.

### It reaches the whole world
Together they are called **ENSO**, the El Niño–Southern Oscillation. It comes every few years, and each event is different.

In the United States, an El Niño winter is often **wetter in the south**. A La Niña winter is often **drier in the south**. During El Niño, there are usually **fewer Atlantic hurricanes**.

**On the exam:** start with the trade winds. Then explain the water, and then the effect.`,
      blocks: [
        { type: 'sim', sim: 'enso-lab' },
        sort('El Niño or La Niña?', ['El Niño', 'La Niña'], [
          ['Trade winds get weaker', 0, 'That lets warm water move east.'],
          ['Upwelling near Peru gets stronger', 1, 'Strong winds push more surface water away.'],
          ['Peru’s fishing industry has a very bad year', 0, 'Less upwelling means fewer nutrients and fewer fish.'],
          ['Australia has a very wet year with floods', 1, 'More warm water collects in the west.'],
          ['Indonesia has a drought', 0, 'The rain moves east with the warm water.'],
        ]),
      ],
      precheck: {
        question: 'What happens to the trade winds during El Niño?',
        choices: ['They weaken', 'They strengthen', 'They stay normal', 'They blow only at night'],
        answer: 0,
        explanations: [
          'Correct. Sometimes they even reverse.',
          'Incorrect. That is La Niña.',
          'Incorrect. The change in the winds is what starts it.',
          'Incorrect. Time of day isn’t the cause.',
        ],
      },
      checkpoints: [
        {
          question: 'Why do fish catches off Peru fall during El Niño?',
          choices: [
            'Less cold, nutrient-rich water rises',
            'The water becomes too cold for fish',
            'Stronger winds sink the boats',
            'The ocean loses its salt',
          ],
          answer: 0,
          explanations: [
            'Correct. Fewer nutrients means less plankton and fewer fish.',
            'Incorrect. The water is warmer than normal.',
            'Incorrect. Trade winds are weaker in El Niño.',
            'Incorrect. The ocean stays salty.',
          ],
        },
        {
          question: 'Ocean temperatures in the eastern Pacific are far below normal, and trade winds are strong. What would you expect in Australia?',
          choices: ['More rain than normal', 'A severe drought', 'No change', 'Snow on the coast'],
          answer: 0,
          explanations: [
            'Correct. This is La Niña. Warm water and rain are in the west.',
            'Incorrect. That is more likely in El Niño.',
            'Incorrect. ENSO strongly affects Australia.',
            'Incorrect. ENSO changes rainfall, but doesn’t bring snow there.',
          ],
        },
      ],
      revisit: 'El Niño: weak trades, warm east, wet Peru, few fish, dry Australia. La Niña: strong trades, cold east, wet Australia. Explain winds, then water, then the effect.',
    },
  ],
};

export default pack;
