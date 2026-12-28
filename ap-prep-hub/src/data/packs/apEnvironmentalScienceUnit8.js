/**
 * AP Environmental Science Unit 8: Aquatic and Terrestrial Pollution — study pack.
 *
 * Written against the AP Environmental Science CED (topics 8.1–8.15, enduring
 * understandings STB-3 and EIN-3). Short related topics share a section.
 *
 * Simulations: oxygen-sag-lab (8.2, 8.6) is original. lake-bloom-lab (8.5),
 * magnify-lab (8.7–8.8) and dose-lab (8.12–8.13) start from three simulations in
 * Dan McCreary's ecology book, so the pack carries his license and a credit.
 * pump-lab (8.15) is John Snow's cholera map, shared with AP European History.
 * US waste figures are the EPA's for 2018, the latest full year it has published.
 * Rivers, towns, lakes and chemicals in the examples are invented.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const order = (title, instruction, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, hideYears: true, instruction, events: events.map((label, i) => ({ year: i + 1, label })) } });
const sim = (id) => ({ type: 'sim', sim: id, props: {} });

const pack = {
  slug: 'ap-environmental-science/unit-8',
  subject: 'AP Environmental Science',
  unit: 'Unit 8: Aquatic and Terrestrial Pollution',
  examWeight: '7–10% of the exam',
  intro:
    'What happens to water, soil, animals and people when waste gets into them, and what we do with the waste. The unit has many short topics, so learn the chains: nutrients to algae to bacteria to low oxygen, and chemical to fat to food chain to top predator. ' +
    'Watch for the traps: algae don’t use up the oxygen, bacteria do. And a low LD50 means more toxic, not less.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Ecology: Systems Thinking for a Changing Planet',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/ecology/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The lake, food chain and dose simulations start from its Eutrophication Cascade, Biomagnification Through a Food Web and Dose-Response Curve Explorer.',
    },
  ],
  sections: [
    {
      id: '8.1',
      ced: 'STB-3.A',
      title: 'Point and Nonpoint Sources',
      minutes: 4,
      summary:
        'A point source is one place that you can point to, such as a pipe. A nonpoint source is spread out, such as runoff from many streets, so it is harder to find and control.',
      body: String.raw`### Two kinds of source
| | Point source | Nonpoint source |
|---|---|---|
| **Where** | One place you can identify | Spread over a wide area |
| **Examples** | Waste pipe, smokestack | City runoff, pesticide spraying |
| **Control** | Easier: treat it at the pipe | Harder: many small sources |

**Test yourself:** can you put your finger on **one spot** on a map where the pollution comes out? If yes, it is a point source.

### Why it matters
A law can give one factory a limit and measure what leaves its pipe. Nobody can measure what leaves every lawn. So for nonpoint pollution, good solutions **change the land**: strips of plants beside a river, less fertilizer, or pavement that lets rain through.

### On the exam
Don't stop at the label. Say **why**: *"Runoff from farms is a nonpoint source, because it comes from many fields and not from one identifiable place."*`,
      blocks: [
        sort('Point or nonpoint source?', ['Point source', 'Nonpoint source'],
          ['A pipe from a paper mill empties into a river', 'Point source', 'You can point to the pipe.'],
          ['Oil washes off every street in a city when it rains', 'Nonpoint source', 'It comes from thousands of places.'],
          ['Smoke leaves a power plant’s smokestack', 'Point source', 'It is one identifiable source, in the air this time.'],
          ['Pesticide spray drifts from many farms', 'Nonpoint source', 'It is spread over a wide area.'],
          ['An oil tanker leaks at one place', 'Point source', 'The spill spreads, but its source is one ship.'],
          ['Fertilizer runs off the lawns of a town', 'Nonpoint source', 'No single lawn is the source.']),
      ],
      precheck: ask('What makes runoff from city streets a nonpoint source?',
        ['It comes from many places over a wide area', 'You can’t name one single source.'],
        ['It contains more than one pollutant', 'A pipe can carry many pollutants and still be a point source.'],
        ['It reaches a river', 'Both kinds can reach a river.'],
        ['It is not dangerous', 'It can be very harmful.']),
      checkpoints: [
        ask('Scientists find high nitrate levels in a river. Which result would point to a point source?',
          ['Nitrate is low above a treatment plant’s pipe and high just below it', 'The change happens at one identifiable place.'],
          ['Nitrate rises slowly along 50 km of farmland', 'A slow rise suggests many small sources.'],
          ['Nitrate is higher after every storm in the whole river', 'Storm runoff is a nonpoint source.'],
          ['Nitrate is the same everywhere', 'This doesn’t show any one source.']),
        ask('Which action would best reduce nonpoint pollution from farms?',
          ['Planting strips of grass and trees between the fields and the river', 'The plants slow the runoff and take up nutrients.'],
          ['Putting a filter on a factory’s waste pipe', 'This treats a point source.'],
          ['Building a taller smokestack', 'This moves air pollution somewhere else.'],
          ['Measuring the river more often', 'Measuring doesn’t reduce pollution.']),
      ],
      revisit:
        'Point source: one identifiable place, such as a pipe or smokestack. Nonpoint source: spread out, such as urban runoff or pesticide spraying, and harder to control.',
    },
    {
      id: '8.2',
      ced: 'STB-3.B',
      title: 'Human Impacts on Aquatic Ecosystems',
      minutes: 10,
      summary:
        'Every organism has a range of conditions it can tolerate. Waste, oil, sediment, litter and heavy metals push water outside that range. An oxygen sag curve shows what happens below a source of waste.',
      body: String.raw`### Range of tolerance
Each organism does best in an **optimum range**. Outside it, the effects get worse step by step: **stress → slower growth → fewer young → death**.

### What we put in the water
| Pollutant | Effect |
|---|---|
| **Oil** | Its hydrocarbons are toxic. It coats feathers and fur. Some sinks and kills animals on the bottom |
| **Sediment** | Blocks light, so plants make less food and hunters can't see. It settles and buries habitats |
| **Litter** | Animals choke on it, or it blocks their intestines |
| **Heavy metals** | From mining and burning fossil fuels. They can reach groundwater, and so drinking water |

Oil on a beach also costs money: **fishing and tourism** suffer.

### Mercury changes form
Coal burning releases mercury. In water, **bacteria** turn it into **methylmercury**, which is far more toxic and builds up in fish.

### Coral reefs
Three causes of damage to remember: **warmer ocean water**, **sediment** from land, and **destructive fishing**.

### The oxygen sag curve
Animals in water breathe **dissolved oxygen**. When sewage or other waste enters a river, bacteria break it down and use oxygen.

| Zone | Oxygen | Life |
|---|---|---|
| **Clean** (above the pipe) | High | Trout, mayflies |
| **Decline** | Falling | Carp and other tough fish |
| **Dead zone** | Lowest | Worms, few others |
| **Recovery** | Rising | Fish return |

Two processes compete. **Bacteria** take oxygen out, and the **air** puts it back. The curve falls while the bacteria are winning and rises when the waste is nearly gone.

### Ocean dead zones
A **dead zone** is an area of very low oxygen caused by **too many nutrients**. A well-known one forms each summer in the Gulf where the Mississippi River brings in fertilizer.`,
      blocks: [
        sim('oxygen-sag-lab'),
        sort('Which pollutant does this?', ['Oil', 'Sediment', 'Litter', 'Mercury'],
          ['A seabird’s feathers stick together, and it gets cold', 'Oil', 'Oil coats feathers and fur.'],
          ['A sea turtle’s intestines are blocked by a plastic bag', 'Litter', 'Animals mistake plastic for food.'],
          ['Mud from a building site makes a stream cloudy', 'Sediment', 'Less light reaches the plants.'],
          ['Bacteria change it into a form that builds up in fish', 'Mercury', 'The toxic form is methylmercury.'],
          ['Fine soil settles and covers fish eggs', 'Sediment', 'It buries habitats on the bottom.'],
          ['Beach hotels lose visitors after a tanker spill', 'Oil', 'Spills hurt tourism and fishing.']),
      ],
      precheck: ask('Why does oxygen fall in a river just below a sewage pipe?',
        ['Bacteria use oxygen as they break down the waste', 'More waste feeds more bacteria.'],
        ['Sewage pushes the oxygen out of the water', 'The oxygen is used, not pushed out.'],
        ['Fish breathe faster near the pipe', 'Fish use little compared with the bacteria.'],
        ['Sewage makes the water flow faster', 'Faster water usually takes in more oxygen.']),
      checkpoints: [
        ask('On an oxygen sag curve, why does oxygen rise again far below the pipe?',
          ['Most of the waste is broken down, and oxygen keeps entering from the air', 'The bacteria now use less than the air supplies.'],
          ['The bacteria begin to make oxygen', 'These bacteria use oxygen.'],
          ['Fish bring oxygen with them', 'Fish use oxygen.'],
          ['The waste turns into oxygen', 'Bacteria turn it mostly into carbon dioxide and water.']),
        ask('A hillside is cleared for houses, and the stream below becomes cloudy. Which effect is most likely first?',
          ['Water plants make less food because less light reaches them', 'Sediment blocks light.'],
          ['Water plants grow faster because of more light', 'Cloudy water lets in less light.'],
          ['Mercury levels rise because of the clean soil', 'Mercury comes mostly from burning coal and from mining.'],
          ['Predators that hunt by sight catch more prey', 'They see less in cloudy water.']),
      ],
      revisit:
        'Outside the range of tolerance: stress, slow growth, few young, death. Oxygen sag: waste → bacteria use oxygen → lowest point → recovery. Bacteria turn mercury into toxic methylmercury.',
    },
    {
      id: '8.3',
      ced: 'STB-3.C, STB-3.D',
      title: 'Endocrine Disruptors',
      minutes: 4,
      summary:
        'Endocrine disruptors are chemicals that interfere with an animal’s hormones. They can cause birth defects, developmental disorders, and gender imbalances in fish and other species.',
      body: String.raw`### Hormones are messages
The **endocrine system** sends messages through the body with **hormones**. They control growth, development and reproduction.

An **endocrine disruptor** interferes with those messages. Some have a shape **like a hormone**, so the body reacts to a message that nobody sent. Others **block** the real one.

### The three effects to know
- **Birth defects**
- **Developmental disorders**
- **Gender imbalances** in fish and other species. For example, male fish may begin to make eggs.

If too few males can reproduce, the **whole population** shrinks, even though no adult was poisoned.

### Where they come from
| Source | Example |
|---|---|
| Pesticides | DDT, atrazine |
| Plastics | Phthalates |
| Medicine in sewage | Birth control hormones |

Most sewage plants weren't built to remove medicines, so small amounts pass through into rivers.

### Tiny doses matter
Hormones work in tiny amounts. So a disruptor can cause harm at a level that would be far too low to **kill** anything. A test that only counts dead animals would miss it.`,
      blocks: [
        sort('Is this evidence of endocrine disruption?', ['Endocrine disruption', 'A different problem'],
          ['Male fish below a sewage plant start to make eggs', 'Endocrine disruption', 'Hormones in the water changed their development.'],
          ['Ducks freeze after oil coats their feathers', 'A different problem', 'Oil removes their protection from cold.'],
          ['Nearly all the young fish in a lake are female', 'Endocrine disruption', 'This is a gender imbalance.'],
          ['Fish die on a hot night because oxygen is low', 'A different problem', 'This is hypoxia.'],
          ['Alligators near a pesticide spill have deformed sex organs', 'Endocrine disruption', 'The pesticide interfered with development.'],
          ['A turtle chokes on a balloon', 'A different problem', 'This is harm from litter.']),
      ],
      precheck: ask('What do endocrine disruptors interfere with?',
        ['Hormones', 'The endocrine system works through hormones.'],
        ['Blood’s ability to carry oxygen', 'This describes carbon monoxide.'],
        ['Light in the water', 'This describes sediment.'],
        ['The pH of lakes', 'This describes acid rain.']),
      checkpoints: [
        ask('Fish below a sewage plant look healthy, but the population falls every year. Many males produce eggs. What is the best explanation?',
          ['Hormones or similar chemicals in the water reduce reproduction', 'The adults survive, but fewer young are born.'],
          ['The chlorine kills all the adults', 'The adults look healthy.'],
          ['The water is too clear', 'Clear water doesn’t make males produce eggs.'],
          ['The fish have too much food', 'This wouldn’t change males in this way.']),
        ask('Why might a test that counts only dead animals miss an endocrine disruptor?',
          ['It can harm reproduction and development at doses that don’t kill', 'The harm appears in the next generation.'],
          ['Endocrine disruptors kill too quickly to be counted', 'They often don’t kill at all.'],
          ['Endocrine disruptors affect only plants', 'They affect animals.'],
          ['Dead animals can’t be tested', 'They can, but this isn’t the reason.']),
      ],
      revisit:
        'Endocrine disruptors interfere with hormones. Effects: birth defects, developmental disorders, gender imbalances. They work at doses far too low to kill.',
    },
    {
      id: '8.4',
      ced: 'STB-3.E',
      title: 'Wetlands and Mangroves',
      minutes: 5,
      summary:
        'Wetlands are areas where water covers the soil for part or all of the time. They clean water, hold floods and shelter animals. Development, dams, overfishing and pollution threaten them.',
      body: String.raw`### What counts as a wetland
Water covers the soil **part or all of the time**. Marshes, swamps and bogs are wetlands. **Mangroves** are trees that grow in salty water along warm coasts, with roots that stand above the mud.

### What wetlands do for us
| Service | How |
|---|---|
| **Clean water** | Plants and soil trap sediment and take up nutrients |
| **Flood protection** | They soak up water like a sponge and release it slowly |
| **Habitat** | Young fish, crabs and birds find food and shelter |

Mangrove roots also slow waves, so a coast with mangroves loses less land in a storm.

### Four threats
- **Commercial development:** drained and filled for buildings
- **Dams:** less water and sediment arrive
- **Overfishing:** the food web loses its balance
- **Pollutants** from farms and industry

### Write a complete solution
A question may ask for **one realistic action** and **why it works**.

> *Weak:* "People should protect wetlands."
>
> *Strong:* "The city could require builders to leave a 100-meter strip of wetland undisturbed. The plants would still trap sediment and nutrients before they reach the bay."

Name **who** does **what**, and then the **result**.`,
      blocks: [
        sort('Service or threat?', ['Service to people', 'Threat to wetlands'],
          ['Roots hold the shore in place during a storm', 'Service to people', 'Mangroves slow the waves.'],
          ['A marsh is filled to build a shopping center', 'Threat to wetlands', 'This is commercial development.'],
          ['Marsh plants take nitrate out of farm runoff', 'Service to people', 'The wetland cleans the water.'],
          ['A dam upstream holds back water and sediment', 'Threat to wetlands', 'The wetland dries out and sinks.'],
          ['Soil soaks up rain and releases it slowly', 'Service to people', 'This lowers floods.'],
          ['Factory waste enters a mangrove forest', 'Threat to wetlands', 'Industrial pollutants harm it.']),
      ],
      precheck: ask('Which list contains only services of wetlands?',
        ['Water purification, flood protection, habitat', 'All three are in the course guide.'],
        ['Flood protection, dam construction, habitat', 'Dam construction is a threat.'],
        ['Water purification, overfishing, habitat', 'Overfishing is a threat.'],
        ['Commercial development, habitat, farming', 'Development is a threat.']),
      checkpoints: [
        ask('A town drains its marsh for houses. Which change is most likely in the next heavy rain?',
          ['Higher floods, because less rain is soaked up', 'The marsh used to hold water.'],
          ['Lower floods, because houses block the water', 'Roofs and roads send water away faster.'],
          ['Cleaner water in the river', 'The marsh used to remove sediment and nutrients.'],
          ['No change, because marshes hold no water', 'Marshes hold a lot of water.']),
        ask('Which proposal both names a realistic action and explains how it protects mangroves?',
          ['Limit shrimp farms in mangrove areas, so the roots keep holding sediment and sheltering young fish', 'It names an action and its result.'],
          ['Everyone should care more about mangroves', 'It names no action.'],
          ['Mangroves are important because they are trees', 'It proposes nothing.'],
          ['Build a dam to give mangroves more water', 'A dam holds back water and sediment.']),
      ],
      revisit:
        'Wetland: water covers the soil part or all of the time. Services: clean water, flood protection, habitat. Threats: development, dams, overfishing, pollutants.',
    },
    {
      id: '8.5',
      ced: 'STB-3.F',
      title: 'Eutrophication',
      minutes: 9,
      summary:
        'Too many nutrients cause an algal bloom. When the algae die, bacteria digest them and use up the oxygen, and fish die. The main human causes are farm runoff and wastewater.',
      body: String.raw`### The chain
**Eutrophication** happens when a body of water receives **too many nutrients**, mostly nitrogen and phosphorus.

1. **Nutrients** wash in from fertilizer, detergent or sewage.
2. **Algae** grow quickly and cover the surface: an **algal bloom**.
3. The algae block light, so plants below them die.
4. The nutrients run out, and the **algae die**.
5. **Bacteria** digest the dead algae and use up the **oxygen**.
6. Water low in oxygen is **hypoxic**. Fish and other animals die.

### The step that is easy to skip
*"The algae use up the oxygen, so the fish die"* loses the point. **Bacteria** use the oxygen when they **digest** the dead algae. Always write step 5.

### Two kinds of water
| | Oligotrophic | Eutrophic |
|---|---|---|
| **Nutrients** | Very low | High |
| **Algae** | Few, stable | Many, with blooms |
| **Oxygen** | High | Low after a bloom |
| **Water** | Clear | Green and cloudy |

*Memory help:* "oligo-" means *few*, and "eu-" here means *well fed*.

### Causes and solutions
| Cause | Solution |
|---|---|
| Farm runoff | Use less fertilizer, and plant strips beside the water |
| Wastewater | Tertiary treatment that removes nutrients |
| Detergents | Detergents without phosphate |`,
      blocks: [
        sim('lake-bloom-lab'),
        order('How fertilizer kills fish', 'put the steps in order',
          'Rain washes fertilizer into a lake.',
          'Algae grow quickly and cover the surface.',
          'The nutrients run out, and the algae die.',
          'Bacteria digest the dead algae and use up oxygen.',
          'Fish die because the water holds too little oxygen.'),
      ],
      precheck: ask('In eutrophication, what uses up most of the oxygen?',
        ['Bacteria that digest dead algae', 'This step is easy to leave out.'],
        ['Living algae in the sunlight', 'They make oxygen in the light.'],
        ['Fertilizer', 'It feeds the algae, but it doesn’t use much oxygen itself.'],
        ['Fish that breathe faster', 'Fish are the victims, not the main cause.']),
      checkpoints: [
        ask('Oxygen in a lake is lowest about a week after the algae reach their peak. Why is there a delay?',
          ['The algae must die first, and then bacteria need time to digest them', 'Oxygen falls during the digestion.'],
          ['Fish hold their breath for a week', 'Fish can’t do this.'],
          ['Fertilizer takes a week to dissolve', 'It has already fed the bloom.'],
          ['Algae store oxygen and release it later', 'They release it as they make it.']),
        ask('Which lake is oligotrophic?',
          ['A clear mountain lake with few nutrients, few algae and high oxygen', 'All three signs fit.'],
          ['A green farm pond with a thick layer of algae', 'This is eutrophic.'],
          ['A cloudy lake where fish die each August', 'This suggests low oxygen after blooms.'],
          ['A city lake that receives untreated sewage', 'It receives many nutrients.']),
      ],
      revisit:
        'Nutrients → algal bloom → algae die → bacteria digest them and use oxygen → hypoxia → fish die. Oligotrophic: few nutrients, high oxygen. Causes: farm runoff and wastewater.',
    },
    {
      id: '8.6',
      ced: 'STB-3.G',
      title: 'Thermal Pollution',
      minutes: 4,
      summary:
        'Thermal pollution is heat released into water that harms the organisms there. Warm water holds less oxygen than cold water.',
      body: String.raw`### Heat is a pollutant
Power plants and factories take in river water to cool their machines, and they return it **warmer**. Nothing chemical is added, but the heat alone can harm the ecosystem.

### Warm water holds less oxygen
| Water temperature | Most oxygen it can hold |
|---|---|
| 10 °C | 11.3 mg/L |
| 20 °C | 9.1 mg/L |
| 30 °C | 7.6 mg/L |

(Fresh water at sea level.)

### Hit twice
Warm water causes two problems at the same time:

- There is **less oxygen** in the water.
- Fish and insects are cold-blooded, so their bodies work faster and **need more oxygen**.

A sudden change can also kill by itself. This is **thermal shock**, for example when a power plant shuts down in winter and the warm water disappears.

### Solutions
- **Cooling towers** let the water lose heat to the air first.
- **Cooling ponds** hold the water until it is cool.
- **Shade trees** along streams help too. Cutting them down also warms the water.

### Try it
Go back to the river simulation in 8.2. Leave the waste as it is, and raise the temperature from 10 °C to 30 °C. The curve starts lower **and** dips deeper.`,
      blocks: [
        sort('Does it warm the water or help to keep it cool?', ['Warms the water', 'Keeps it cool'],
          ['A nuclear plant returns its cooling water to a river', 'Warms the water', 'The water took heat from the plant.'],
          ['Water passes through a cooling tower first', 'Keeps it cool', 'It loses heat to the air.'],
          ['Trees along a stream are cut down', 'Warms the water', 'More sunlight reaches the stream.'],
          ['Summer rain runs off hot pavement into a creek', 'Warms the water', 'Pavement heats the rain.'],
          ['A factory holds its water in a pond for two days', 'Keeps it cool', 'The heat escapes before the water is released.'],
          ['A town plants trees beside its river', 'Keeps it cool', 'Shade lowers the temperature.']),
      ],
      precheck: ask('Why can warm water be dangerous for fish?',
        ['It holds less dissolved oxygen than cold water', 'Fish also need more oxygen when they are warm.'],
        ['It holds more dissolved oxygen than cold water', 'It is the other way round.'],
        ['It always contains toxic chemicals', 'Heat alone can be the pollutant.'],
        ['It turns into salt water', 'Temperature doesn’t change the salt.']),
      checkpoints: [
        ask('Trout live above a power plant but not below it. Tests find no chemicals. What is the best explanation?',
          ['The plant’s warm water holds too little oxygen for trout', 'Trout need cold water with a lot of oxygen.'],
          ['The plant’s water contains too much oxygen', 'Warm water holds less.'],
          ['Trout avoid all power plants', 'The question asks for a cause in the water.'],
          ['The plant removes nutrients from the river', 'Cooling doesn’t remove nutrients.']),
        ask('Which change would best reduce the harm and still let the plant work?',
          ['Sending the water through a cooling tower before returning it', 'The heat goes into the air.'],
          ['Adding fertilizer to the river', 'This would start eutrophication.'],
          ['Returning the water through a longer hot pipe', 'The heat still reaches the river.'],
          ['Cutting down the trees beside the river', 'The water would become warmer.']),
      ],
      revisit:
        'Thermal pollution: heat released into water. Warm water holds less oxygen, and warm fish need more. Solutions: cooling towers, cooling ponds, shade.',
    },
    {
      id: '8.7–8.8',
      ced: 'STB-3.H, STB-3.I, STB-3.J',
      title: 'POPs, Bioaccumulation and Biomagnification',
      minutes: 10,
      summary:
        'Persistent organic pollutants last a long time and dissolve in fat. They build up in one animal (bioaccumulation) and reach higher levels at each step up the food chain (biomagnification).',
      body: String.raw`### Persistent organic pollutants (POPs)
**DDT** and **PCBs** are POPs. Three facts explain the danger:

- **They last.** They are synthetic, carbon-based molecules that don't break down easily.
- **They dissolve in fat.** An animal can't get rid of them in its urine, so they stay in its body.
- **They travel.** Wind and water carry them far from where they were used, even to the Arctic.

"Organic" here means *carbon-based*. It doesn't mean *natural*.

### Two words that are easy to mix up
| | Bioaccumulation | Biomagnification |
|---|---|---|
| **Where** | In **one** organism | Up a **food chain** |
| **What** | It takes in more than it gets rid of | Each level has more than the level below |
| **Example** | An old tuna has more mercury than a young one | A tuna has more mercury than a sardine |

*Memory help:* accumulation is in **a** body. Magnification is in **many** levels.

### Why the top gets the most
A large fish eats many small fish. It uses their energy, but it keeps their DDT. Then an osprey eats many large fish.

${steps({
  title: 'Plankton contain 0.04 ppm of DDT, and ospreys contain 24 ppm. How many times more is this?',
  steps: [
    { title: 'Choose the operation', body: '"How many times more" means **divide**.' },
    { title: 'Put the higher level on top', body: '$\\dfrac{24 \\text{ ppm}}{0.04 \\text{ ppm}}$' },
    { title: 'Calculate', body: '$24 \\div 0.04 = 600$. The unit ppm cancels.' },
  ],
  answer: 'Ospreys contain 600 times as much DDT for each unit of body tissue. The amount in the water didn’t change: the food chain did this.',
})}

### Effects
- **Birds of prey:** thin **eggshells** that break in the nest, and deformed young.
- **Humans:** problems with the **reproductive, nervous and circulatory** systems.

In 1972 the United States banned most uses of DDT. Ospreys and bald eagles slowly recovered.

### Three substances to name
**DDT, mercury and PCBs** all bioaccumulate. Any of them works as an example.`,
      blocks: [
        sim('magnify-lab'),
        sort('Bioaccumulation or biomagnification?', ['Bioaccumulation', 'Biomagnification'],
          ['A clam’s body stores more PCBs every year', 'Bioaccumulation', 'It happens in one organism over time.'],
          ['Seals contain more PCBs than the fish they eat', 'Biomagnification', 'The level rises from one trophic level to the next.'],
          ['An old lake trout has more mercury than a young one', 'Bioaccumulation', 'It is the same species at the same level, only older.'],
          ['Hawks contain 50 times more DDT than mice', 'Biomagnification', 'The comparison is between trophic levels.'],
          ['A polar bear’s fat holds DDT for years', 'Bioaccumulation', 'The chemical stays in one body.'],
          ['Orcas have the highest PCB levels in the ocean food web', 'Biomagnification', 'They are at the top.']),
      ],
      precheck: ask('Which animal would you expect to contain the most mercury for each kilogram of its body?',
        ['A shark that eats large fish', 'It is at the top of the food chain.'],
        ['A sardine that eats plankton', 'It is near the bottom.'],
        ['Zooplankton', 'They are close to the start of the chain.'],
        ['All the same, because they share the same water', 'The food chain concentrates mercury.']),
      checkpoints: [
        ask('Which properties make a chemical most likely to biomagnify?',
          ['It breaks down slowly and dissolves in fat', 'It stays in each body and is passed on.'],
          ['It breaks down quickly and dissolves in fat', 'It disappears before it can build up.'],
          ['It breaks down slowly and dissolves in water', 'Animals get rid of it in their urine.'],
          ['It breaks down quickly and dissolves in water', 'It neither lasts nor stays.']),
        ask('Which question could be tested in an investigation of biomagnification?',
          ['Is the PCB concentration in lake trout higher than in the minnows they eat?', 'It names something to measure and a comparison.'],
          ['Are PCBs bad?', 'It is too vague to test.'],
          ['Should companies pay for PCB pollution?', 'This is a question of values.'],
          ['Why do people like trout?', 'This isn’t about biomagnification.']),
      ],
      revisit:
        'POPs last, dissolve in fat and travel. Bioaccumulation: in one organism. Biomagnification: up the food chain. Effects: thin eggshells; reproductive, nervous and circulatory problems. Examples: DDT, PCBs, mercury.',
    },
    {
      id: '8.9–8.10',
      ced: 'STB-3.K, STB-3.L, STB-3.M',
      title: 'Solid Waste: Disposal and Reduction',
      minutes: 11,
      summary:
        'Most solid waste goes to landfills, which can leak and release gas. Burning reduces its volume but pollutes the air. Reducing, reusing, recycling and composting send less to both.',
      body: String.raw`### Where it goes
**Solid waste** is anything thrown away that isn't a liquid or a gas. In 2018 each American threw away about **4.9 pounds a day**.

| What happened to it | Share |
|---|---|
| Landfill | 50% |
| Recycled or composted | 32% |
| Burned for energy | 12% |

Source: EPA. The rest was food waste handled in other ways.

### Parts of a sanitary landfill
| Part | Job |
|---|---|
| **Bottom liner** (clay or plastic) | Keeps liquid out of groundwater |
| **Leachate collection** | Pumps out the dirty liquid for treatment |
| **Storm water collection** | Leads rain away from the trash |
| **Methane collection** | Catches the gas |
| **Cap** | Covers a full landfill |

**Leachate** is water that has trickled through trash and picked up chemicals.

### Why trash lasts so long
Microbes need **oxygen and water**. A packed, dry landfill has little of either, so even newspaper can last for decades. Without oxygen, microbes make **methane**, a strong greenhouse gas.

### Other ways to get rid of it
| Method | Good | Bad |
|---|---|---|
| **Incineration** | Greatly reduces volume; can make electricity | Releases air pollutants; leaves toxic ash |
| **Ocean dumping** | Cheap | Floating trash; animals swallow it or get tangled |
| **Illegal dumping** | None | Piles of tires hold water, where **mosquitoes** breed |

### Send less there
| Method | Benefit | Drawback |
|---|---|---|
| **Recycling** | Less mining | Uses energy and can be costly |
| **Composting** | Makes fertilizer | Smell and rodents |
| **Landfill gas** | Burned to turn turbines | Works only while gas forms |

The best order is **reduce, reuse, recycle**. An object that is never made needs no energy and no landfill.

### E-waste
Old phones, computers and televisions can contain **lead** and **mercury**, which can leach into groundwater. Reuse and recycling keep these metals out of landfills.

### A new life for landfills
A closed landfill can be capped, planted and turned into a **park** or habitat.

### The math
${steps({
  title: 'A town of 20,000 people makes 4.9 lb of waste per person per day. How many tons is this in a year?',
  steps: [
    { title: 'Find the pounds per day', body: '$20{,}000 \\text{ people} \\times 4.9 \\text{ lb} = 98{,}000 \\text{ lb}$' },
    { title: 'Find the pounds per year', body: '$98{,}000 \\times 365 = 35{,}770{,}000 \\text{ lb}$' },
    { title: 'Change pounds to tons', body: 'One ton is 2,000 lb, so $\\dfrac{35{,}770{,}000}{2{,}000} = 17{,}885$ tons.' },
  ],
  answer: 'About 17,900 tons a year. If the town recycles 32% of it, about 5,700 tons stay out of the landfill (0.32 × 17,885).',
})}`,
      blocks: [
        sort('Which part of the landfill does this job?', ['Liner', 'Leachate collection', 'Methane collection', 'Cap'],
          ['A sheet of plastic lies between the trash and the soil', 'Liner', 'It protects groundwater.'],
          ['Pipes carry gas to a small power plant', 'Methane collection', 'The gas can turn turbines.'],
          ['Dirty liquid is pumped out and treated', 'Leachate collection', 'Leachate has trickled through trash.'],
          ['Clay and grass cover the landfill when it is full', 'Cap', 'It keeps rain out.'],
          ['It stops a greenhouse gas from escaping', 'Methane collection', 'Methane is a strong greenhouse gas.'],
          ['It is under the trash and is made of clay or plastic', 'Liner', 'It lies at the very bottom.']),
        sort('Benefit or drawback?', ['Benefit', 'Drawback'],
          ['Recycling aluminum means less mining', 'Benefit', 'Recycling lowers the demand for minerals.'],
          ['A compost pile smells and attracts rats', 'Drawback', 'The course guide names both.'],
          ['Burning trash makes its volume much smaller', 'Benefit', 'Less landfill space is needed.'],
          ['An incinerator releases air pollutants', 'Drawback', 'Filters can catch some of them.'],
          ['Recycling trucks and factories use energy', 'Drawback', 'Recycling is energy-intensive.'],
          ['Compost feeds a garden', 'Benefit', 'It can replace some fertilizer.']),
      ],
      precheck: ask('What does the liner of a sanitary landfill do?',
        ['It keeps contaminated liquid from reaching groundwater', 'It is a layer of clay or plastic at the bottom.'],
        ['It collects methane for electricity', 'A gas collection system does this.'],
        ['It adds oxygen, so trash breaks down faster', 'Landfills have little oxygen.'],
        ['It covers the landfill when it is full', 'This is the cap.']),
      checkpoints: [
        ask('Scientists dig up a 40-year-old newspaper from a landfill, and it can still be read. Why?',
          ['There was too little oxygen and water for microbes to break it down', 'Tightly packed trash is dry and has little air.'],
          ['Newspaper never decomposes', 'It decomposes well in a compost pile.'],
          ['The liner stopped the microbes from entering', 'Microbes are already in the trash.'],
          ['Methane protects paper', 'Methane is a product of decomposition without oxygen.']),
        ask('A city makes 60,000 tons of waste a year and recycles 25%. It wants to recycle 40%. How many more tons must it recycle each year?',
          ['9,000 tons', '40% − 25% = 15%, and 0.15 × 60,000 = 9,000.'],
          ['24,000 tons', 'This is the new total, 0.40 × 60,000.'],
          ['15,000 tons', 'This is what it recycles now, 0.25 × 60,000.'],
          ['36,000 tons', 'This is what would still not be recycled.']),
      ],
      revisit:
        'Landfill parts: liner, leachate, storm water and methane collection, cap. Little oxygen or water means slow decay and methane. Incineration: less volume, more air pollution. E-waste: lead and mercury. Reduce, reuse, recycle.',
    },
    {
      id: '8.11',
      ced: 'STB-3.N',
      title: 'Sewage Treatment',
      minutes: 6,
      summary:
        'Primary treatment is physical: screens and settling. Secondary is biological: bacteria and air. Tertiary removes what is left, such as nutrients. Then the water is disinfected.',
      body: String.raw`### Four steps in order
| Step | Type | What happens |
|---|---|---|
| **1. Primary** | Physical | Screens catch large objects. Solids settle in a tank |
| **2. Secondary** | Biological | Bacteria digest organic matter in a tank with air |
| **3. Tertiary** | Chemical or ecological | Removes what is left, such as nitrogen and phosphorus |
| **4. Disinfection** | Chlorine, ozone or UV light | Kills bacteria before release |

*Memory help:* **P**rimary is **p**hysical. Se**c**ondary uses **c**reatures.

### Why pump in air?
The bacteria in step 2 need **oxygen**. With more air, they work faster. They turn organic matter into **carbon dioxide** and **sludge**, which settles to the bottom.

This is the same process as in the river in 8.2. The plant does it **in a tank**, so the river doesn't have to pay with its own oxygen.

### Why add a third step?
After two steps, the water looks clean, but it can still contain **nutrients**. If it flows into a lake, it can start **eutrophication**. Tertiary treatment prevents this, but it costs more, so not every plant does it.

### When it goes wrong
In some old cities, rainwater and sewage share the same pipes. A heavy storm can fill them, and **untreated sewage** flows into the river.`,
      blocks: [
        order('From toilet to river', 'put the steps in order',
          'Screens catch sticks, rags and plastic.',
          'Solids settle to the bottom of a tank.',
          'Bacteria digest organic matter in a tank with air.',
          'Nitrogen and phosphorus are removed.',
          'UV light or chlorine kills bacteria.',
          'Clean water flows into the river.'),
        sort('Which treatment step?', ['Primary', 'Secondary', 'Tertiary', 'Disinfection'],
          ['A metal grate stops large objects', 'Primary', 'It is a physical step.'],
          ['Air is bubbled through a tank full of bacteria', 'Secondary', 'Bacteria need oxygen.'],
          ['A wetland takes up the last of the phosphorus', 'Tertiary', 'This is an ecological way to remove nutrients.'],
          ['Water passes under ultraviolet lamps', 'Disinfection', 'UV light kills bacteria.'],
          ['Heavy solids sink in a still tank', 'Primary', 'Settling is physical.'],
          ['Organic matter becomes carbon dioxide and sludge', 'Secondary', 'Bacteria do this.']),
      ],
      precheck: ask('Which step of sewage treatment is biological?',
        ['Secondary treatment', 'Bacteria break down organic matter.'],
        ['Primary treatment', 'It is physical: screens and settling.'],
        ['Disinfection', 'It uses chlorine, ozone or UV light.'],
        ['Screening', 'It is part of primary treatment.']),
      checkpoints: [
        ask('The air pumps in a plant’s secondary tank stop. What happens first?',
          ['The bacteria break down organic matter more slowly', 'They need oxygen.'],
          ['Large objects pass through the screens', 'Screens belong to primary treatment.'],
          ['The water contains too much chlorine', 'Chlorine is added at the end.'],
          ['More nutrients are removed', 'This is tertiary treatment.']),
        ask('A lake receives water from a plant with primary treatment, secondary treatment and disinfection. The lake still has algal blooms. What should the plant add?',
          ['Tertiary treatment, to remove nitrogen and phosphorus', 'These nutrients feed the algae.'],
          ['A second set of screens', 'Nutrients are dissolved, so they pass through.'],
          ['More chlorine', 'It kills bacteria but doesn’t remove nutrients.'],
          ['Warmer water', 'This would add thermal pollution.']),
      ],
      revisit:
        'Primary: physical (screens, settling). Secondary: biological (bacteria, air). Tertiary: removes nutrients and other leftovers. Disinfection: chlorine, ozone or UV light.',
    },
    {
      id: '8.12–8.13',
      ced: 'EIN-3.A, EIN-3.B',
      title: 'LD50 and Dose Response Curves',
      minutes: 7,
      summary:
        'LD50 is the dose that kills half of a population of one species. The lower it is, the more toxic the chemical. A dose response curve shows the effect at every dose.',
      body: String.raw`### LD50
**Lethal dose 50%** is the dose of a chemical that kills **50% of a population** of a particular species. It is usually given in milligrams of chemical for each kilogram of body mass (**mg/kg**).

| Chemical | LD50 | Toxicity |
|---|---|---|
| X | 5 mg/kg | Very toxic |
| Y | 500 mg/kg | Less toxic |

**Lower LD50 = more toxic.** Less of it is needed to kill half. It is easy to get this backwards.

### Read the curve
A **dose response curve** has the dose on the horizontal axis and the effect (often % killed) on the vertical axis. It is usually shaped like an **S**.

To find LD50:
1. Go up to **50%** on the vertical axis.
2. Move across to the **curve**.
3. Go **down** to the dose, and give the unit.

### The start of the curve
If the curve stays at zero for a while, there is a **threshold**: below this dose, no effect is seen.

### What LD50 doesn't tell you
- It is for **one species**. A dose that kills half of the rats may be different for dogs or people.
- It counts **deaths** only. Cancer, birth defects and hormone problems can appear at much lower doses.

### From mg/kg to a real dose
${steps({
  title: 'The LD50 of a pesticide for rats is 40 mg/kg. What dose would you expect to kill half of a group of 0.25 kg rats?',
  steps: [
    { title: 'Read the unit', body: '40 mg/kg means 40 mg for **each kilogram** of body mass.' },
    { title: 'Multiply by the mass', body: '$40 \\dfrac{\\text{mg}}{\\text{kg}} \\times 0.25 \\text{ kg}$' },
    { title: 'Cancel kg', body: '$40 \\times 0.25 = 10 \\text{ mg}$' },
  ],
  answer: '10 mg for each rat. You can’t use this number for people, because LD50 depends on the species.',
})}`,
      blocks: [
        sim('dose-lab'),
        sort('True or false?', ['True', 'False'],
          ['A chemical with an LD50 of 2 mg/kg is more toxic than one with 200 mg/kg', 'True', 'Less of it kills half.'],
          ['LD50 is the dose that kills every animal', 'False', 'It kills half of them.'],
          ['An LD50 for mice may not be right for people', 'True', 'It belongs to one species.'],
          ['A dose below the LD50 is always safe', 'False', 'It can still kill some, or cause other harm.'],
          ['LD50 is often given in mg/kg', 'True', 'It is the dose for each kilogram of body mass.'],
          ['A dose response curve can show only deaths', 'False', 'It can show any effect, such as slower growth.']),
      ],
      precheck: ask('Chemical P has an LD50 of 10 mg/kg. Chemical Q has an LD50 of 1,000 mg/kg. Which is more toxic?',
        ['P, because a smaller dose kills half', 'A lower LD50 means more toxic.'],
        ['Q, because its number is larger', 'A larger LD50 means that more is needed.'],
        ['Both the same, because each kills 50%', 'The dose that is needed is very different.'],
        ['Neither, because 50% survive', 'Both can kill.']),
      checkpoints: [
        ask('A dose response curve is flat at 0% up to 30 mg/kg and then rises. What does the flat part show?',
          ['A threshold: no effect is seen below about 30 mg/kg', 'The effect begins after the threshold.'],
          ['The LD50 is 30 mg/kg', 'LD50 is where the curve reaches 50%.'],
          ['The chemical is harmless at any dose', 'The curve rises after 30 mg/kg.'],
          ['All the animals died at 30 mg/kg', '0% were affected.']),
        ask('What would you do to find the LD50 of a new pesticide for one species of fish?',
          ['Give groups of the fish different doses, and find the dose at which half die', 'This matches the definition.'],
          ['Give one fish a large dose, and see whether it dies', 'One fish can’t show 50% of a population.'],
          ['Give all fish the same dose, and wait until half die', 'You must compare different doses.'],
          ['Ask how much pesticide farmers use', 'This tells you about use, not toxicity.']),
      ],
      revisit:
        'LD50: the dose that kills 50% of a population of one species. Lower LD50 = more toxic. On the curve, go from 50% across to the line and down to the dose. A flat start shows a threshold.',
    },
    {
      id: '8.14–8.15',
      ced: 'EIN-3.C, EIN-3.D',
      title: 'Pollution, Pathogens and Human Health',
      minutes: 10,
      summary:
        'It is hard to prove that one pollutant caused one illness, because people meet many chemicals. Pathogens spread through water, insects and air, and a warmer climate lets some move to new places.',
      body: String.raw`### Why cause is hard to prove
People meet **many** chemicals every day, for many years. Scientists also can't give people a poison on purpose to see what happens. So they compare groups, and must rule out other causes such as smoking, age and income.

### Three links to know
| Source | Health problem |
|---|---|
| Untreated sewage in rivers | **Dysentery** |
| Asbestos | **Mesothelioma**, a cancer |
| Ozone near the ground | **Breathing problems**, weaker lungs |

### Pathogens
A **pathogen** is an organism or virus that causes disease. Learn **how each one spreads**, because that tells you how to stop it.

| How it spreads | Diseases |
|---|---|
| **Mosquito bites** | Malaria (a parasite), West Nile virus, Zika |
| **Dirty water** | Cholera (bacteria), dysentery |
| **The air or infected fluids** | Tuberculosis (bacteria), SARS |
| **Animals to people** | Plague, MERS |

Three details that questions use:
- **Zika** can also spread through sexual contact.
- **Plague** is carried by infected organisms, such as fleas. It can also spread through infected fluids or tissue.
- **Malaria** is most common in sub-Saharan Africa.

A mosquito is a **vector**: it carries the disease from one host to another.

### Why diseases move
- **Climate:** as warm zones spread north and south, mosquitoes survive in new places, and they bring disease with them.
- **Poverty:** where there is no safe waste disposal or clean water, disease spreads easily.
- **Adaptation:** pathogens change, and they find new ways to infect people.

A place can look clean and still have pathogens.

### Break the path
| Path | Action |
|---|---|
| Mosquitoes | Drain standing water, use bed nets |
| Water | Treat sewage, disinfect drinking water |
| Air | Fresh air, masks, early treatment |`,
      blocks: [
        sort('How does it spread?', ['Mosquito bites', 'Dirty water', 'Air or infected fluids'],
          ['Malaria', 'Mosquito bites', 'It is a parasite carried by mosquitoes.'],
          ['Cholera', 'Dirty water', 'Its bacteria live in infected water.'],
          ['Tuberculosis', 'Air or infected fluids', 'People breathe in the bacteria.'],
          ['West Nile virus', 'Mosquito bites', 'Mosquitoes carry it to humans.'],
          ['Dysentery', 'Dirty water', 'Untreated sewage in rivers causes it.'],
          ['SARS', 'Air or infected fluids', 'It is a form of pneumonia.']),
        sim('pump-lab'),
      ],
      precheck: ask('Why is it hard to prove that one pollutant caused a person’s illness?',
        ['People are exposed to many chemicals over many years', 'Other causes are hard to rule out.'],
        ['Pollutants never cause illness', 'Asbestos clearly causes mesothelioma.'],
        ['Doctors don’t study pollution', 'Many scientists do.'],
        ['Pollutants affect only animals', 'They affect people too.']),
      checkpoints: [
        ask('Cases of a mosquito-borne disease appear in a city that never had them before. Winters there have become milder. What is the best explanation?',
          ['Mosquitoes that carry the disease can now survive there', 'Warmer zones let vectors spread.'],
          ['Cold weather causes the disease', 'Winters have become milder.'],
          ['The disease now spreads without mosquitoes', 'Nothing in the question shows this.'],
          ['Warm air creates new pathogens from nothing', 'The pathogens arrive with their vectors.']),
        ask('Researchers find more asthma in children who live near a highway. Which step would best support pollution as the cause?',
          ['Comparing them with children who have similar incomes and homes but live far from the highway', 'This helps to rule out other causes.'],
          ['Asking only the children near the highway about their asthma', 'There is no group to compare with.'],
          ['Counting the cars on the highway once', 'This says nothing about health.'],
          ['Including only children whose parents smoke', 'Smoke would be another possible cause.']),
      ],
      revisit:
        'Dysentery: sewage. Mesothelioma: asbestos. Lungs: ozone. Mosquitoes: malaria, West Nile, Zika. Water: cholera. Air or fluids: tuberculosis, SARS. Animals: plague, MERS. Climate and poverty spread disease.',
    },
  ],
};

export default pack;
