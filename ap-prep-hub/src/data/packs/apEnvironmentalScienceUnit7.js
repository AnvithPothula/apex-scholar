/**
 * AP Environmental Science Unit 7: Atmospheric Pollution — study pack.
 *
 * Written against the AP Environmental Science CED (topics 7.1–7.8, enduring
 * understanding STB-2). Sources and effects follow the wording of its essential
 * knowledge.
 *
 * Simulations: smog-lab (7.2), clean-up-lab (7.6) and acid-lake-lab (7.7) are
 * original. inversion-lab (7.3) starts from the Thermal Inversion Simulator in
 * Dan McCreary's ecology book, so the pack carries his license and a credit.
 * Emission changes for 1980–2025 are from the EPA's Air Quality National
 * Summary; the pH of acid rain (4.2–4.4) and the animals' limits are from its
 * acid rain pages. Cities, plants and lakes in the examples are invented.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const order = (title, instruction, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, hideYears: true, instruction, events: events.map((label, i) => ({ year: i + 1, label })) } });
const sim = (id) => ({ type: 'sim', sim: id, props: {} });

const pack = {
  slug: 'ap-environmental-science/unit-7',
  subject: 'AP Environmental Science',
  unit: 'Unit 7: Atmospheric Pollution',
  examWeight: '7–10% of the exam',
  intro:
    'What comes out of chimneys and tailpipes, what sunlight and weather do with it, and how to stop it. For every pollutant, learn three things: its source, one effect, and one way to reduce it. ' +
    'Watch for the traps: ozone is never emitted directly, an inversion makes no pollution, and a catalytic converter still lets out carbon dioxide.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Ecology: Systems Thinking for a Changing Planet',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/ecology/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The simulation about a lid of warm air starts from its Thermal Inversion Simulator.',
    },
  ],
  sections: [
    {
      id: '7.1',
      ced: 'STB-2.A',
      title: 'Where Air Pollution Comes From',
      minutes: 8,
      summary:
        'Most air pollution starts with burning fossil fuels. Primary pollutants come straight from a source. Secondary pollutants form later, in the air. Laws can work: lead has almost disappeared from US air.',
      body: String.raw`### What burning releases
| Pollutant | Main source | Effect |
|---|---|---|
| **Sulfur dioxide**, $\mathrm{SO_2}$ | Coal, diesel | Acid rain, irritated lungs |
| **Nitrogen oxides**, $\mathrm{NO_x}$ | Any hot burning: cars, power plants | Ozone, smog, acid rain |
| **Carbon monoxide**, CO | Burning with too little oxygen | Blood carries less oxygen |
| **Particulates** | Coal, diesel, wood smoke | Deep in the lungs |
| **Hydrocarbons** (VOCs) | Unburned fuel | Help to make smog |
| **Toxic metals** | Coal (mercury) | Damage nerves |

**Coal** is the worst for most of these. It releases carbon dioxide, sulfur dioxide, toxic metals and particulates.

$\mathrm{NO_x}$ means NO and $\mathrm{NO_2}$ together. Most of the nitrogen comes from the **air**, not from the fuel: heat makes nitrogen and oxygen in the air react.

### Primary or secondary?
- **Primary:** released directly. *Carbon monoxide, sulfur dioxide, soot.*
- **Secondary:** made in the air from primary pollutants. *Ozone, sulfuric acid, nitric acid.*

No chimney or tailpipe releases much ozone. To cut ozone, you have to cut what **makes** it.

### Lead: a success story
Lead was once added to gasoline so that engines ran smoothly. It damages children's brains. Under the **Clean Air Act**, the Environmental Protection Agency (**EPA**) limited lead, mainly in fuel.

| US emissions | Change, 1980 to 2025 |
|---|---|
| Lead | −99% |
| Sulfur dioxide | −94% |
| Carbon monoxide | −75% |
| Nitrogen oxides | −71% |

Source: EPA.

### Percent change on the exam
${steps({
  title: 'A state released 250,000 tons of sulfur dioxide in 1980 and 15,000 tons in 2025. Find the percent change.',
  steps: [
    { title: 'Write the formula', body: '$\\text{percent change} = \\dfrac{\\text{new} - \\text{old}}{\\text{old}} \\times 100$' },
    { title: 'Subtract', body: '$15{,}000 - 250{,}000 = -235{,}000$ tons' },
    { title: 'Divide by the old value', body: '$\\dfrac{-235{,}000}{250{,}000} = -0.94$' },
    { title: 'Multiply by 100', body: '$-0.94 \\times 100 = -94\\%$' },
  ],
  answer: 'Emissions fell by 94%. Show the setup and the units: the exam gives credit for the work.',
})}`,
      blocks: [
        sort('Primary or secondary pollutant?', ['Primary', 'Secondary'],
          ['Carbon monoxide from a car', 'Primary', 'It leaves the tailpipe as carbon monoxide.'],
          ['Ozone near the ground', 'Secondary', 'Sunlight makes it from other pollutants.'],
          ['Soot from a diesel truck', 'Primary', 'You can see it leave the exhaust pipe.'],
          ['Nitric acid in rain', 'Secondary', 'It forms when nitrogen oxides react in the air.'],
          ['Sulfur dioxide from a coal plant', 'Primary', 'It forms in the fire and leaves through the chimney.'],
          ['Sulfuric acid in a cloud', 'Secondary', 'It forms when sulfur dioxide reacts with oxygen and water.']),
      ],
      precheck: ask('What makes a pollutant “secondary”?',
        ['It forms in the air from other pollutants', 'Ozone and sulfuric acid are examples.'],
        ['It is less dangerous than a primary pollutant', 'The word says nothing about danger.'],
        ['It comes from a natural source', 'Natural sources can release primary pollutants.'],
        ['It is released by the second chimney of a power plant', 'It isn’t released at all. It forms later.']),
      checkpoints: [
        ask('Why did the amount of lead in US air fall so sharply?',
          ['The EPA, under the Clean Air Act, regulated lead in fuel', 'Leaded gasoline was the main source.'],
          ['Lead breaks down quickly in sunlight', 'Lead is an element, so it doesn’t break down.'],
          ['People began to drive less', 'Driving increased. The fuel changed.'],
          ['Trees absorbed it', 'Plants can’t explain a change this large.']),
        ask('A student measures particulates with sticky cards beside a busy road for one hour on Sunday. Which change would make the results more typical of the week?',
          ['Leaving cards out at the same hours on several weekdays and weekend days', 'Traffic changes from day to day, so one hour on Sunday isn’t typical.'],
          ['Using a different color of card', 'The color doesn’t change how typical the hour is.'],
          ['Counting only the largest particles', 'This would leave out part of the pollution.'],
          ['Moving the card indoors', 'This would measure a different kind of air.']),
      ],
      revisit:
        'Burning fossil fuels releases sulfur dioxide, nitrogen oxides, carbon monoxide, particulates, hydrocarbons and metals. Primary: released. Secondary: formed in the air. Percent change = (new − old) ÷ old × 100.',
    },
    {
      id: '7.2',
      ced: 'STB-2.B',
      title: 'Photochemical Smog',
      minutes: 9,
      summary:
        'Nitrogen oxides and VOCs react in heat and sunlight and make smog. Nitrogen oxide peaks in the morning. Ozone peaks in the afternoon and in summer.',
      body: String.raw`### The recipe
**Nitrogen oxides + VOCs + heat and sunlight → photochemical smog**

"Photo" means light. Take away one part of the recipe, and the smog doesn't form.

**VOCs** (volatile organic compounds) become gas at room temperature. Gasoline and formaldehyde are examples. You smell VOCs at a gas pump and in fresh paint. **Trees** release them too, so not every VOC comes from people.

### How ozone forms
Sunlight splits nitrogen dioxide:

$$\mathrm{NO_2} + \text{sunlight} \rightarrow \mathrm{NO} + \mathrm{O}$$

The free oxygen atom joins oxygen gas:

$$\mathrm{O} + \mathrm{O_2} \rightarrow \mathrm{O_3}$$

VOCs help to turn NO back into $\mathrm{NO_2}$, so the process can run again and again.

### The daily pattern
| Time | What happens |
|---|---|
| **Morning** | Traffic releases nitrogen oxide |
| **Midday** | Strong sun drives the reactions |
| **Afternoon** | Ozone is highest |
| **Night** | No light, so no new ozone |

This graph is a favorite on the exam. If one line peaks near 8 a.m. and another in the afternoon, the first is **nitrogen oxide** and the second is **ozone**.

### Where and when
Smog is worst in **cities** (many vehicles), in **summer** (long, strong sunlight), and on **calm** days.

### What it does, and what helps
Smog causes **breathing problems** and **eye irritation**. It also damages plants. To reduce it, cut **nitrogen oxides** and **VOCs**: fewer car trips, catalytic converters, and vapor recovery nozzles at gas pumps.

### Good ozone, bad ozone
High in the **stratosphere**, ozone blocks ultraviolet light and protects us. Near the **ground**, it hurts our lungs. It is the same molecule in a different place.`,
      blocks: [
        sim('smog-lab'),
        order('How ozone builds up on a summer day', 'put the steps in order',
          'Morning traffic releases nitrogen oxide.',
          'Nitrogen oxide reacts in the air and becomes nitrogen dioxide.',
          'Sunlight splits nitrogen dioxide and frees an oxygen atom.',
          'The oxygen atom joins oxygen gas and makes ozone.',
          'The Sun sets, and no new ozone forms.'),
      ],
      precheck: ask('When is ozone near the ground usually highest?',
        ['On a summer afternoon', 'The reactions need strong sunlight and time.'],
        ['On a summer morning, at rush hour', 'This is when nitrogen oxide peaks.'],
        ['On a winter night', 'There is no sunlight to drive the reactions.'],
        ['At the same level all day', 'It follows the Sun.']),
      checkpoints: [
        ask('Which city would you expect to have the most photochemical smog?',
          ['A sunny, warm city with heavy traffic and little wind', 'It has every part of the recipe.'],
          ['A cold, cloudy city with heavy traffic', 'It has too little sunlight.'],
          ['A sunny farm town with few cars', 'It has few nitrogen oxides.'],
          ['A windy city by the ocean with few cars', 'There is little to react, and the wind clears the air.']),
        ask('Why does it help to replace oil-based paint with water-based paint?',
          ['Water-based paint releases fewer VOCs, which are part of the recipe for smog', 'With fewer VOCs, less ozone forms.'],
          ['Water-based paint absorbs ozone', 'It just gives off less vapor.'],
          ['Oil-based paint releases ozone directly', 'Ozone is a secondary pollutant.'],
          ['Water-based paint blocks sunlight', 'Paint doesn’t change the sunlight over a city.']),
      ],
      revisit:
        'Nitrogen oxides + VOCs + heat and sunlight → smog. Nitrogen oxide peaks early, ozone in the afternoon, and more in summer. Cut nitrogen oxides and VOCs. Smog irritates eyes and lungs.',
    },
    {
      id: '7.3',
      ced: 'STB-2.C',
      title: 'Thermal Inversion',
      minutes: 6,
      summary:
        'Normally, air is warmest near the ground, and smoke rises. In a thermal inversion, the air at the surface is cooler than the air above it, and pollution is trapped near the ground.',
      body: String.raw`### Normal air
The ground warms the air that touches it. Higher up, the air is cooler. Warm air **rises** through cooler air, and it carries pollution away.

### Upside down
In a **thermal inversion**, the pattern is reversed.

| | Near the ground | Above |
|---|---|---|
| **Normal** | Warm | Cool |
| **Inversion** | **Cool** | **Warm** |

Cool, dense air stays low. Smoke from the ground rises only until it reaches air that is **as warm as itself**. The warm layer works like a **lid**.

### When it happens
- On a **clear, calm night**, the ground loses heat quickly and cools the air above it. In the morning, the Sun warms the ground, and the lid often breaks.
- In a **valley**, cold air slides down the slopes and collects at the bottom, and the hills block the wind.

### The trap
**An inversion doesn't make pollution.** It keeps pollution where people breathe, especially **smog** and **particulates**. A valley with no cars or chimneys can have an inversion and perfectly clean air.

### Reading a graph
Exam graphs often put **altitude on the vertical axis** and temperature on the horizontal axis. Start at the bottom. If the line moves toward **warmer** as you go up, that part is the inversion.`,
      blocks: [
        sim('inversion-lab'),
        sort('Does it make an inversion likely, or does it help pollution to escape?', ['Inversion likely', 'Pollution escapes'],
          ['A clear, calm winter night', 'Inversion likely', 'The ground cools quickly, and nothing mixes the air.'],
          ['Strong wind across flat land', 'Pollution escapes', 'Wind mixes the air and carries smoke away.'],
          ['A city at the bottom of a deep valley', 'Inversion likely', 'Cold air collects there, and hills block the wind.'],
          ['Bright sun on hot pavement at noon', 'Pollution escapes', 'The hot ground sends warm air upward.'],
          ['A warm layer moves in over cool air', 'Inversion likely', 'Warm air above cool air is the definition.'],
          ['Air that gets steadily cooler with height', 'Pollution escapes', 'This is the normal pattern.']),
      ],
      precheck: ask('What is different during a thermal inversion?',
        ['Air at the surface is cooler than the air above it', 'The normal pattern is reversed.'],
        ['Air at the surface is much hotter than the air above it', 'This is the normal pattern, only stronger.'],
        ['Air stops cooling at night', 'Cooling at night often causes an inversion.'],
        ['The city produces more smoke', 'The amount of smoke doesn’t have to change.']),
      checkpoints: [
        ask('A valley city has the same traffic on Monday and Tuesday, but particulates are four times higher on Tuesday. What is the best explanation?',
          ['An inversion on Tuesday trapped the pollution in a thin layer near the ground', 'The same smoke in less space is more concentrated.'],
          ['An inversion on Tuesday produced particulates', 'Inversions trap pollution. They don’t make it.'],
          ['Tuesday was windier', 'Wind would lower the concentration.'],
          ['Warm ground on Tuesday made the smoke rise higher', 'Smoke that rises spreads out.']),
        ask('On a graph, air is 4 °C at the ground, 9 °C at 300 m and 6 °C at 800 m. Where is the inversion?',
          ['Between the ground and 300 m', 'Temperature rises with height there.'],
          ['Between 300 m and 800 m', 'Air cools with height there, which is normal.'],
          ['Above 800 m', 'There are no data above 800 m.'],
          ['Nowhere, because 6 °C is higher than 4 °C', 'You compare each layer with the one below it.']),
      ],
      revisit:
        'Inversion: cool air at the surface, warm air above. The warm layer is a lid that traps smog and particulates. It traps pollution but doesn’t make it. Calm nights and valleys make it likely.',
    },
    {
      id: '7.4',
      ced: 'STB-2.D',
      title: 'Natural Sources of CO₂ and Particulates',
      minutes: 4,
      summary:
        'Not everything in the air comes from people. Respiration, decomposition and volcanoes release carbon dioxide. Dust, pollen, sea salt and wildfire smoke are natural particulates.',
      body: String.raw`### Carbon dioxide without people
- **Respiration:** living things break down food and release $\mathrm{CO_2}$. **Plants do this too**, day and night.
- **Decomposition:** bacteria and fungi break down dead matter.
- **Volcanic eruptions:** gas escapes from inside Earth.

For thousands of years, photosynthesis and the oceans took in about as much as these sources released. Burning fossil fuels **adds** carbon that had been underground for millions of years, so the total rises. That is the start of Unit 9.

### Particulates without people
**Particulate matter** is any tiny solid or liquid in the air.

| Natural | Human |
|---|---|
| Desert dust | Diesel soot |
| Pollen and spores | Dust from construction |
| Sea salt | Ash from coal |
| Smoke from wildfires started by lightning | Smoke from cooking fires |
| Volcanic ash | Tire and brake dust |

### Size matters
| Name | Size | Where it goes |
|---|---|---|
| $\mathrm{PM_{10}}$ | 10 micrometers or less | Nose, throat, upper lungs |
| $\mathrm{PM_{2.5}}$ | 2.5 micrometers or less | Deep into the lungs |

The **smaller** the particle, the deeper it travels, and the longer it stays in the air. A human hair is about 70 micrometers wide.`,
      blocks: [
        sort('Natural source or human source?', ['Natural', 'Human'],
          ['A volcano releases ash', 'Natural', 'No people are involved.'],
          ['Bacteria decompose fallen leaves', 'Natural', 'Decomposition releases carbon dioxide.'],
          ['A bus burns diesel', 'Human', 'It releases carbon dioxide and soot.'],
          ['Pine trees release pollen in spring', 'Natural', 'Pollen is a particulate.'],
          ['Workers cut concrete', 'Human', 'Construction dust is a particulate.'],
          ['Wind lifts sand from a desert', 'Natural', 'Desert dust can cross oceans.']),
      ],
      precheck: ask('Which list contains only natural sources of carbon dioxide?',
        ['Respiration, decomposition, volcanic eruptions', 'All three happen without people.'],
        ['Respiration, cement making, volcanoes', 'Cement making is a human activity.'],
        ['Photosynthesis, decomposition, coal', 'Photosynthesis removes it, and burning coal is human.'],
        ['Cars, volcanoes, pollen', 'Cars are human, and pollen is a particulate.']),
      checkpoints: [
        ask('Why is fine particulate matter more dangerous to health than coarse dust?',
          ['It is small enough to travel deep into the lungs', 'Larger particles are often caught in the nose and throat.'],
          ['It is always made of metal', 'It can be made of many things.'],
          ['It falls to the ground faster', 'Small particles stay in the air longer.'],
          ['It comes only from factories', 'Wildfires make it too.']),
        ask('A student says, “Plants release only oxygen.” What is the best correction?',
          ['Plants also respire, so they release carbon dioxide', 'They respire day and night.'],
          ['Plants release only carbon dioxide', 'They also release oxygen in photosynthesis.'],
          ['Plants release sulfur dioxide', 'Sulfur dioxide comes mostly from burning coal.'],
          ['The student is right', 'All living cells need energy from respiration.']),
      ],
      revisit:
        'Natural carbon dioxide: respiration, decomposition, volcanoes. Natural particulates: dust, pollen, sea salt, ash, wildfire smoke. Smaller particles go deeper into the lungs.',
    },
    {
      id: '7.5',
      ced: 'STB-2.E, STB-2.F',
      title: 'Indoor Air Pollutants',
      minutes: 8,
      summary:
        'Indoor pollutants come from nature, from materials, and from burning. Carbon monoxide is an asphyxiant. Radon seeps in from the ground and is the second leading cause of lung cancer in America.',
      body: String.raw`### Three kinds of source
| Natural | Human-made | Combustion |
|---|---|---|
| Radon | VOCs from furniture, paneling and carpets | Carbon monoxide |
| Mold | Formaldehyde from building materials | Nitrogen oxides |
| Dust | Lead from old paint | Smoke and particulates |

Indoor air can be **dirtier** than the air outside, because walls keep pollutants in. In many homes without electricity, people cook over wood or charcoal, and the smoke is a serious danger.

### Carbon monoxide: an asphyxiant
An **asphyxiant** stops the body from getting oxygen. Carbon monoxide sticks to **hemoglobin** in the blood, in the place where oxygen should go. You can't see it or smell it.

**Sources:** a blocked chimney, a gas heater that isn't working properly, a car or generator running in a garage. **Protection:** a detector and fresh air.

### Particulates indoors
**Asbestos, dust and smoke** are particulates. Asbestos was used as insulation in older buildings. Its fibers can cause lung cancer when someone breathes them in. Undisturbed asbestos is less dangerous than asbestos that is being torn out.

### Radon, step by step
**Radon-222** is a radioactive gas. It forms when **uranium** in rocks and soil decays.

1. Uranium in the ground decays and forms radon.
2. The gas moves up through the soil.
3. It enters through **cracks** in the foundation or the basement walls. It can also arrive dissolved in **well water**.
4. It collects in the lowest rooms.

Breathing it for years can cause lung cancer. It is the **second leading cause** in America, after smoking.

**What to do:** test the house, seal the cracks, and add a fan that pulls the gas out from under the floor.`,
      blocks: [
        sort('Which kind of indoor source is it?', ['Natural', 'Human-made material', 'Combustion'],
          ['Radon in a basement', 'Natural', 'It comes from uranium in rocks and soil.'],
          ['Formaldehyde from new cabinets', 'Human-made material', 'It leaves the glue in pressed wood.'],
          ['Carbon monoxide from a faulty heater', 'Combustion', 'It forms when fuel burns with too little oxygen.'],
          ['Mold behind a wet wall', 'Natural', 'Mold is a living fungus.'],
          ['Lead in old paint', 'Human-made material', 'Lead was added to paint.'],
          ['Tobacco smoke', 'Combustion', 'Something has to burn.']),
        order('How radon reaches the lungs', 'put the steps in order',
          'Uranium in rock decays.',
          'Radon gas moves up through the soil.',
          'The gas enters through a crack in the basement.',
          'It collects in rooms with little fresh air.',
          'People breathe it in for many years.'),
      ],
      precheck: ask('Why is carbon monoxide called an asphyxiant?',
        ['It keeps the blood from carrying enough oxygen', 'It takes oxygen’s place on hemoglobin.'],
        ['It is a radioactive gas', 'This describes radon.'],
        ['It scratches the lungs with sharp fibers', 'This describes asbestos.'],
        ['It has a strong smell', 'It has no smell.']),
      checkpoints: [
        ask('Two houses stand on the same soil. Radon is high in one basement and low in the other. What is the most likely reason?',
          ['One has cracks in its foundation and little fresh air', 'Radon enters through cracks and collects where the air doesn’t move.'],
          ['One has newer carpets', 'New carpets release VOCs, not radon.'],
          ['One uses a gas stove', 'A stove can release carbon monoxide, not radon.'],
          ['One was painted with lead paint', 'Lead paint doesn’t produce radon.']),
        ask('Which plan best protects a family from carbon monoxide?',
          ['Check the heater every year and install a detector', 'This deals with the source and gives a warning.'],
          ['Open a window if they smell it', 'It has no smell.'],
          ['Seal every crack in the basement', 'This helps against radon.'],
          ['Remove the old insulation themselves', 'This could release asbestos.']),
      ],
      revisit:
        'Natural: radon, mold, dust. Human-made: VOCs, formaldehyde, lead. Combustion: carbon monoxide, nitrogen oxides, smoke. Carbon monoxide is an asphyxiant. Radon comes from uranium, enters through cracks, and causes lung cancer.',
    },
    {
      id: '7.6',
      ced: 'STB-2.G',
      title: 'Reducing Air Pollutants',
      minutes: 8,
      summary:
        'We can reduce pollution with rules, with conservation, with alternative fuels, and with devices that clean the exhaust. Each device removes certain pollutants and lets others through.',
      body: String.raw`### Three broad methods
| Method | Example |
|---|---|
| **Regulation** | The Clean Air Act limits what a plant may release |
| **Conservation** | Walk, share rides, use less electricity |
| **Alternative fuels** | Electric buses, wind instead of coal |

### Four devices to know
| Device | Where | What it removes |
|---|---|---|
| **Vapor recovery nozzle** | Gas pump | Fuel vapor (VOCs) |
| **Catalytic converter** | Car exhaust | CO, $\mathrm{NO_x}$, hydrocarbons |
| **Scrubber** (wet or dry) | Smokestack | $\mathrm{SO_2}$ and other gases, some particulates |
| **Electrostatic precipitator** | Smokestack | Particulates |

### The catalytic converter
It changes harmful gases into less harmful ones:

$$2\,\mathrm{CO} + \mathrm{O_2} \rightarrow 2\,\mathrm{CO_2}$$

$$2\,\mathrm{NO} + 2\,\mathrm{CO} \rightarrow \mathrm{N_2} + 2\,\mathrm{CO_2}$$

Look at the right side. **Carbon dioxide still comes out**, so a converter helps with smog but not with climate change.

### Scrubber or precipitator?
- **Precipitator:** gives particles an **electric** charge and pulls them onto plates. Think *static, dust*.
- **Wet scrubber:** sprays the gas with liquid. Think *shower, sulfur*.

### Pollution moves
A precipitator collects ash, and a wet scrubber leaves a sludge. Both must be stored safely. This is a good **drawback** to name in a free-response answer.

### Answering "propose a solution"
Name the **source**, the **action**, and the **result**: *"The city could replace its diesel buses with electric ones. This would release less nitrogen oxide, so less ozone would form."* "Pollute less" earns nothing.`,
      blocks: [
        sim('clean-up-lab'),
        sort('Which device would you choose?', ['Catalytic converter', 'Vapor recovery nozzle', 'Scrubber', 'Electrostatic precipitator'],
          ['Fuel fumes escape as drivers fill their tanks', 'Vapor recovery nozzle', 'It captures vapor at the pump.'],
          ['A coal plant causes acid rain downwind', 'Scrubber', 'It removes sulfur dioxide.'],
          ['Fine ash falls on homes near a power plant', 'Electrostatic precipitator', 'It removes particulates.'],
          ['Car exhaust contains carbon monoxide', 'Catalytic converter', 'It turns carbon monoxide into carbon dioxide.'],
          ['Unburned hydrocarbons leave a truck’s engine', 'Catalytic converter', 'It turns them into carbon dioxide and water.'],
          ['A chimney needs a spray that reacts with acid gas', 'Scrubber', 'A wet scrubber sprays the exhaust.']),
      ],
      precheck: ask('What does a catalytic converter do?',
        ['It turns CO, nitrogen oxides and hydrocarbons into less harmful gases', 'They become carbon dioxide, nitrogen, oxygen and water.'],
        ['It removes carbon dioxide from exhaust', 'Carbon dioxide is one of its products.'],
        ['It traps fuel vapor at the gas pump', 'This is a vapor recovery nozzle.'],
        ['It charges ash particles with electricity', 'This is an electrostatic precipitator.']),
      checkpoints: [
        ask('A coal plant adds an electrostatic precipitator, but lakes downwind keep getting more acidic. Why?',
          ['The precipitator removes particulates, not sulfur dioxide', 'A scrubber would target the sulfur dioxide.'],
          ['The precipitator turns ash into acid', 'It only collects ash.'],
          ['Lakes can’t be affected by power plants', 'Sulfur dioxide can travel far on the wind.'],
          ['The precipitator releases ozone, which is an acid', 'Ozone isn’t what makes acid rain.']),
        ask('Which action would reduce both smog and carbon dioxide from cars?',
          ['Improving buses and trains so that people drive less', 'Less fuel is burned, so every pollutant falls.'],
          ['Adding catalytic converters', 'They reduce smog but not carbon dioxide.'],
          ['Adding vapor recovery nozzles', 'They catch fuel vapor only.'],
          ['Removing lead from gasoline', 'This reduces lead only.']),
      ],
      revisit:
        'Nozzle: fuel vapor. Catalytic converter: CO, nitrogen oxides, hydrocarbons. Scrubber: sulfur dioxide. Precipitator: particulates. Only burning less fuel cuts carbon dioxide too.',
    },
    {
      id: '7.7',
      ced: 'STB-2.H, STB-2.I',
      title: 'Acid Rain',
      minutes: 9,
      summary:
        'Sulfur dioxide and nitrogen oxides become acids in the air and fall downwind. The damage depends on the rock: limestone neutralizes acid, and granite can’t.',
      body: String.raw`### From chimney to cloud
| Gas | Main human source | Becomes |
|---|---|---|
| **Sulfur dioxide** | Coal-burning power plants | Sulfuric acid, $\mathrm{H_2SO_4}$ |
| **Nitrogen oxides** | Motor vehicles, coal plants | Nitric acid, $\mathrm{HNO_3}$ |

There are natural sources too, such as volcanoes. The acids can fall as rain, snow or fog (**wet** deposition), or as gas and dust (**dry** deposition). That is why scientists say **acid deposition**.

### How acidic?
Clean rain is already slightly acidic, about **pH 5.6**, because carbon dioxide dissolves in it. Acid rain is usually between **pH 4.2 and 4.4**.

Each step of 1 on the pH scale means **10 times** more acid. From pH 5.6 to pH 4.6, rain becomes 10 times more acidic.

### Downwind
Tall smokestacks keep the air near the plant cleaner, but they send the gases far away. The places that suffer most are **downwind** of coal plants, sometimes in another state or country. So one town gets the electricity, and another gets the acid.

### Effects
- **Lakes and streams** become acidic. Mayflies disappear below about pH 5.5. At pH 5, most fish eggs can't hatch.
- **Soils** lose nutrients, and aluminum washes out of them into the water. Trees grow weak.
- **Buildings and statues** made of limestone or marble slowly dissolve, and metal corrodes.

### The rock decides
**Limestone** is calcium carbonate. It neutralizes acid:

$$\begin{aligned} &\mathrm{CaCO_3} + \mathrm{H_2SO_4} \\ &\rightarrow \mathrm{CaSO_4} + \mathrm{H_2O} + \mathrm{CO_2} \end{aligned}$$

A lake on limestone can receive acid rain for years and hardly change. A lake on **granite** has no such protection. The same reaction that saves the lake **destroys** the limestone statue.

### What helps
Scrubbers on coal plants, low-sulfur coal, catalytic converters, and less coal. Adding crushed limestone to a lake (**liming**) helps for a while, but it treats the effect, not the cause.`,
      blocks: [
        sim('acid-lake-lab'),
        sort('Is this place likely to suffer from acid rain?', ['Likely to suffer', 'Better protected'],
          ['A granite lake downwind of coal plants', 'Likely to suffer', 'It receives acid and can’t neutralize it.'],
          ['A limestone lake downwind of coal plants', 'Better protected', 'The rock neutralizes the acid.'],
          ['A granite lake far upwind of any plant', 'Better protected', 'The acid is carried the other way.'],
          ['A marble statue in a coal-burning city', 'Likely to suffer', 'Marble is calcium carbonate and reacts with acid.'],
          ['A mountain forest on thin soil, downwind of a city', 'Likely to suffer', 'Thin soil can neutralize little acid.'],
          ['Thick soil rich in calcium carbonate', 'Better protected', 'The carbonate neutralizes acid.']),
      ],
      precheck: ask('Which two groups of gases cause most acid rain?',
        ['Sulfur oxides and nitrogen oxides', 'They form sulfuric acid and nitric acid.'],
        ['Carbon monoxide and ozone', 'Neither forms the strong acids in acid rain.'],
        ['Radon and methane', 'Radon is radioactive, and methane is a greenhouse gas.'],
        ['Oxygen and nitrogen gas', 'They are the normal parts of clean air.']),
      checkpoints: [
        ask('Two lakes receive the same acid rain. Lake A stays at pH 7.6, and Lake B falls to pH 5.0. What best explains the difference?',
          ['Lake A lies on limestone, and Lake B lies on granite', 'Limestone neutralizes acid.'],
          ['Lake A lies on granite, and Lake B lies on limestone', 'It is the other way round.'],
          ['Lake A is closer to the ocean', 'Distance from the ocean isn’t the main factor.'],
          ['Lake B has more mayflies', 'Mayflies are harmed by acid. They don’t cause it.']),
        ask('Rain in one region changes from pH 4.0 to pH 5.0. How did its acidity change?',
          ['It became 10 times less acidic', 'A higher pH means less acid, by a factor of 10 for each step.'],
          ['It became 10 times more acidic', 'A higher pH means less acid.'],
          ['It became 20% less acidic', 'The pH scale goes in steps of 10 times.'],
          ['It became neutral', 'Neutral is pH 7.']),
      ],
      revisit:
        'Sulfur dioxide (coal) and nitrogen oxides (vehicles, coal) form acids that fall downwind. Effects: acidic lakes and soils, corroded buildings. Limestone neutralizes acid; granite doesn’t. One pH step = 10 times.',
    },
    {
      id: '7.8',
      ced: 'STB-2.J',
      title: 'Noise Pollution',
      minutes: 5,
      summary:
        'Noise pollution is sound loud enough to cause stress and hearing loss. In cities it comes from transportation, construction, and homes and industry. It also harms wild animals.',
      body: String.raw`### Noise is pollution
Noise pollution is sound at levels high enough to cause **physiological stress** and **hearing loss**. "Physiological" means that the body reacts: the heart beats faster, and sleep gets worse.

### Sources in cities
- **Transportation:** traffic, trains, aircraft
- **Construction:** drills, trucks
- **Domestic and industrial activity:** lawn mowers, air conditioners, factories

### Effects on animals
| Effect | Example |
|---|---|
| **Stress** | Animals near a busy road rest and feed less |
| **Masking** | An owl can't hear a mouse; a bird's call is lost in traffic |
| **Damaged hearing** | Very loud sound underwater can injure whales |
| **Changed migration** | Whales swim around a noisy shipping route |

**Masking** is the word to remember. The animal can still hear, but the noise **covers** the sound that it needs in order to find food, a mate or danger.

### Ways to reduce it
Build walls and plant trees along highways, limit night flights, slow ships down, and use quieter machines. Turn the source off, and noise pollution stops at once. It leaves nothing behind in the air or soil, unlike the other pollutants in this unit.

### Reading an author's argument
Questions on this topic may give you a short text. Look for the **claim**, and then for the **evidence**.

> *Birds nested 40% less often within 200 meters of the new highway. Nests farther away did not change. Traffic noise is keeping birds from breeding.*

(An invented example.) The claim is the last sentence. The evidence is the difference between near and far. What is **missing**? The highway also brought lights, exhaust and fewer trees, so noise might not be the only cause.`,
      blocks: [
        sort('Which effect of noise is it?', ['Stress', 'Masking', 'Changed migration'],
          ['Frogs near a highway can’t hear the calls of possible mates', 'Masking', 'Traffic covers the call.'],
          ['Caribou take a longer route to avoid a drilling site', 'Changed migration', 'They change their path.'],
          ['Deer near an airport have a faster heartbeat', 'Stress', 'The body reacts to the noise.'],
          ['A bat misses insects because of noise from a compressor', 'Masking', 'The noise covers the sounds that it uses to hunt.'],
          ['Birds beside a building site sleep and eat less', 'Stress', 'Constant noise keeps the body alert.'],
          ['Whales leave their usual path when ships pass', 'Changed migration', 'The noise changes where they go.']),
      ],
      precheck: ask('What does it mean when noise “masks” a sound?',
        ['The noise covers a sound that an animal needs to hear', 'It may miss a mate, prey or danger.'],
        ['The noise permanently destroys hearing', 'This is hearing damage, a different effect.'],
        ['The animal makes no sound', 'The sound is made, but it can’t be heard.'],
        ['The noise becomes quieter with distance', 'This is true, but it isn’t masking.']),
      checkpoints: [
        ask('Owls hunt less successfully near a gas compressor station, although there are plenty of mice. What is the best explanation?',
          ['The noise masks the small sounds that owls use to find mice', 'Owls hunt largely by hearing.'],
          ['The station attracts more owls', 'More owls wouldn’t explain why each one hunts worse.'],
          ['The mice have become deaf', 'This would make them easier to catch.'],
          ['The noise makes mice invisible', 'Noise affects hearing, not sight.']),
        ask('In the invented text about the highway, which extra evidence would best support the claim about noise?',
          ['Birds also nested less near speakers that played traffic noise in a forest with no road', 'This separates noise from lights, exhaust and lost trees.'],
          ['The highway has four lanes', 'It says nothing about the birds.'],
          ['Many people dislike traffic noise', 'This is about people, not nesting birds.'],
          ['Birds nested less often near a silent, brightly lit road', 'This would suggest that light is the cause.']),
      ],
      revisit:
        'Noise pollution causes stress and hearing loss. City sources: transportation, construction, homes and industry. For animals: stress, masking, damaged hearing, changed migration.',
    },
  ],
};

export default pack;
