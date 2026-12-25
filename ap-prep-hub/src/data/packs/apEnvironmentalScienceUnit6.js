/**
 * AP Environmental Science Unit 6: Energy Resources and Consumption — study pack.
 *
 * Written against the AP Environmental Science CED (topics 6.1–6.13, enduring
 * understanding ENG-3). The effects of each source follow the wording of its
 * essential knowledge.
 *
 * Simulations: power-plant-lab (6.3, 6.5) and half-life-lab (6.6) are original.
 * power-day-lab (6.8) starts from the Global Energy Mix Scenario Explorer in
 * Dan McCreary's ecology book, so the pack carries his license and a credit.
 * Its emission factors are the IPCC's 2014 medians. Plant efficiencies are US
 * averages (EIA), rounded.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const order = (title, instruction, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, hideYears: true, instruction, events: events.map((label, i) => ({ year: i + 1, label })) } });
const sim = (id, preset) => ({ type: 'sim', sim: id, props: preset ? { preset } : {} });

const pack = {
  slug: 'ap-environmental-science/unit-6',
  subject: 'AP Environmental Science',
  unit: 'Unit 6: Energy Resources and Consumption',
  examWeight: '10–15% of the exam',
  intro:
    'Where energy comes from, how it becomes electricity, and what each source costs the environment. For every source, learn three things: how it works, one advantage and one drawback. ' +
    'You will also practice the energy math that the exam asks for: kilowatt-hours, percent change and half-life.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Ecology: Systems Thinking for a Changing Planet',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/ecology/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The day-of-electricity simulation starts from its Global Energy Mix Scenario Explorer.',
    },
  ],
  sections: [
    {
      id: '6.1–6.2',
      ced: 'ENG-3.A, ENG-3.B',
      title: 'Energy Resources and Who Uses Them',
      minutes: 7,
      summary:
        'Nonrenewable sources exist in a fixed amount. Renewable sources are replaced naturally about as fast as we use them. Most of the world’s energy still comes from fossil fuels, and use is very uneven.',
      body: String.raw`### Two kinds of source
- **Nonrenewable:** a fixed amount that can't easily be replaced. *Coal, oil, natural gas, uranium.*
- **Renewable:** replaced naturally **at or near the rate we use it**. *Sunlight, wind, moving water, heat from inside Earth, biomass.*

Two traps:
- **Nuclear is nonrenewable.** Uranium is mined, and there is only so much.
- **Biomass is renewable only if it grows back** as fast as it is cut.

### Who uses it
Energy use isn't spread evenly. A person in the United States uses roughly **ten times** as much energy as a person in India.

Fossil fuels supply **more than 80%** of the world's energy.

### What happens as countries develop
| Change | Effect on energy |
|---|---|
| A country industrializes | Total demand **rises** |
| A developing country gets richer | It relies **more** on fossil fuels |

### What decides which source people use
- **Availability:** what is nearby
- **Price:** what is cheapest
- **Government rules:** taxes, bans and payments that push people toward one source`
        + '\n\n' + steps({
          title: 'A country’s energy use rises from 120 to 150 units in ten years. Find the percent change.',
          steps: [
            { title: 'Find the change', body: '$150 - 120 = 30$ units' },
            { title: 'Divide by the starting value', body: '$\\dfrac{30}{120} = 0.25$' },
            { title: 'Turn it into a percent', body: '$0.25 \\times 100 = 25\\%$' },
          ],
          answer: 'Energy use rose by 25%. Always divide by the old value, not the new one.',
        }),
      blocks: [
        sort('Renewable or nonrenewable?', ['Renewable', 'Nonrenewable'],
          ['Uranium-235', 'Nonrenewable', 'It is mined, and the supply is fixed.'],
          ['Wind', 'Renewable', 'The Sun keeps the air moving.'],
          ['Natural gas', 'Nonrenewable', 'It took millions of years to form.'],
          ['Heat from inside Earth', 'Renewable', 'It is replaced naturally.'],
          ['Peat', 'Nonrenewable', 'It takes thousands of years to form.'],
          ['Falling water', 'Renewable', 'The water cycle refills rivers.']),
      ],
      precheck: ask('Which of these is a nonrenewable source that isn’t a fossil fuel?',
        ['Uranium', 'It is a mined metal with a fixed supply.'],
        ['Coal', 'It is nonrenewable, but it is a fossil fuel.'],
        ['Wood', 'It can grow back.'],
        ['Tides', 'They are renewable.']),
      checkpoints: [
        ask('What usually happens to a developing country’s energy use as it becomes more developed?',
          ['It rises, and the country relies more on fossil fuels', 'Industry, cars and homes all need more energy.'],
          ['It falls, because machines are more efficient', 'Total demand grows much faster than efficiency.'],
          ['It stays the same, but the source changes to wood', 'Wood is used more before development.'],
          ['It switches to renewables at once', 'Fossil fuels are often cheap and available first.']),
        ask('A city’s use falls from 200 GWh to 170 GWh. What is the percent change?',
          ['A 15% decrease', '30 divided by the starting 200 is 0.15.'],
          ['An 18% decrease', 'That divides by the new value, 170.'],
          ['A 30% decrease', '30 is the change in GWh, not the percent.'],
          ['An 85% decrease', '85% is what remains.']),
      ],
      revisit:
        'Nonrenewable = fixed amount (fossil fuels and uranium). Renewable = replaced about as fast as it is used. Fossil fuels lead worldwide, and demand rises with development. Availability, price and rules decide what people use.',
    },
    {
      id: '6.3',
      ced: 'ENG-3.C',
      title: 'Fuel Types and Uses',
      minutes: 7,
      summary:
        'Wood, peat, three kinds of coal, natural gas and oil are all fuels. More heat, pressure and depth make better coal. Cogeneration uses one fuel for both electricity and useful heat.',
      body: String.raw`### The fuels
| Fuel | What to know |
|---|---|
| **Wood and charcoal** | Common in developing countries because it is **easy to get** |
| **Peat** | Partly decomposed plants, wet and smoky |
| **Coal** | Three types, below |
| **Natural gas** | Mostly **methane**, the **cleanest** fossil fuel |
| **Crude oil** | Made into gasoline, diesel, jet fuel and more |

**Tar sands** are a mix of clay, sand, water and **bitumen**, a thick oil. Getting oil out of them takes a lot of energy and water.

### Coal: deeper is better
Dead plants are buried, then squeezed and heated. More **heat, pressure and depth** make coal that holds more energy.

| Type | Energy | Depth |
|---|---|---|
| **Lignite** | Lowest | Shallow |
| **Bituminous** | Middle | Deeper |
| **Anthracite** | Highest | Deepest |

### Cogeneration
Most power plants throw away more energy than they sell, as **waste heat**. **Cogeneration** pipes that heat to buildings nearby, so one fuel makes **electricity and useful heat**.

In the simulation, keep coal selected and turn cogeneration on. The electricity doesn't change. The waste does.`,
      blocks: [
        sim('power-plant-lab', 'coal'),
        order('From swamp to hard coal', 'Put these in order, from the least energy to the most.', 'Peat', 'Lignite', 'Bituminous coal', 'Anthracite'),
      ],
      precheck: ask('Which type of coal holds the most energy?',
        ['Anthracite', 'It formed under the most heat and pressure.'],
        ['Lignite', 'It is the softest and holds the least.'],
        ['Bituminous', 'It is in the middle.'],
        ['Peat', 'It isn’t coal yet.']),
      checkpoints: [
        ask('Why is wood a common fuel in many developing countries?',
          ['It is easy to get', 'People can gather it nearby at little cost.'],
          ['It releases no pollution', 'Burning wood releases particulates and carbon monoxide.'],
          ['It holds more energy than coal', 'It holds less.'],
          ['It must be imported', 'It is used because it is local.']),
        ask('A university burns natural gas to make electricity and pipes the leftover steam to heat its dorms. What is this called?',
          ['Cogeneration', 'One fuel gives both electricity and useful heat.'],
          ['Fracking', 'That is a way to extract gas.'],
          ['Passive solar heating', 'No sunlight is involved.'],
          ['Nuclear fission', 'No atoms are split.']),
      ],
      revisit:
        'Peat, lignite, bituminous, anthracite: energy rises with heat, pressure and depth. Natural gas is mostly methane and the cleanest fossil fuel. Tar sands hold bitumen. Cogeneration = electricity plus useful heat from one fuel.',
    },
    {
      id: '6.4',
      ced: 'ENG-3.D',
      title: 'Where Energy Resources Are Found',
      minutes: 4,
      summary:
        'Coal, oil, gas and ores aren’t spread evenly. Where they are depends on each region’s geologic history.',
      body: String.raw`### Why it is uneven
Fossil fuels formed only where the **right things lived, died and were buried**.

| Resource | Formed from | Look for |
|---|---|---|
| **Coal** | Swamp plants | Ancient swamps on land |
| **Oil and gas** | Tiny sea life | Ancient seas, under a layer of rock that traps them |
| **Ores** | Hot fluids and magma | Old mountains and plate boundaries |

So a desert can sit on top of oil. It was once the floor of a **shallow sea**.

### Large reserves
| Resource | Some of the largest |
|---|---|
| Coal | United States, Russia, Australia, China |
| Oil | Venezuela, Saudi Arabia, Iran, Canada |
| Natural gas | Russia, Iran, Qatar |

You don't need to memorize a list. The exam gives you a **map or table** and asks what it shows and why.

### Say why
**Weak:** "Saudi Arabia has a lot of oil because of its location."

**Strong:** "Saudi Arabia has a lot of oil because a shallow sea once covered the region, and buried sea life turned into oil under heat and pressure."`,
      blocks: [
        sort('What does this place’s history suggest?', ['Coal', 'Oil and gas', 'Geothermal heat'],
          ['A warm swamp was buried 300 million years ago.', 'Coal', 'Swamp plants became coal.'],
          ['A shallow sea full of plankton was covered by layers of mud.', 'Oil and gas', 'Buried sea life became oil and gas.'],
          ['Two plates are pulling apart, and magma is close to the surface.', 'Geothermal heat', 'Hot rock is easy to reach.'],
          ['Thick forests of giant ferns sank into wet ground.', 'Coal', 'Plants on land became coal.']),
      ],
      precheck: ask('Why are fossil fuels found in some regions and not in others?',
        ['Regions have different geologic histories', 'The right life and burial happened only in some places.'],
        ['Some countries use more energy', 'Use doesn’t create deposits.'],
        ['Deserts produce oil today', 'The oil formed long ago under seas.'],
        ['Rain washes them toward the equator', 'They are trapped in rock.']),
      checkpoints: [
        ask('Which history best explains a large oil deposit under a desert?',
          ['A shallow sea once covered the area, and its tiny organisms were buried', 'Heat and pressure turned them into oil.'],
          ['Sand slowly turns into oil in hot weather', 'Oil comes from living things.'],
          ['Cactus plants store oil in their roots', 'Desert plants aren’t the source.'],
          ['Oil flows downhill from wet regions', 'It is held in place by rock.']),
        ask('Iceland gets much of its heat from inside Earth. Why there?',
          ['It sits on a plate boundary, where magma is close to the surface', 'Its geology makes the heat easy to reach.'],
          ['It is cold, so the ground stores heat', 'A cold climate doesn’t heat rock.'],
          ['It has the largest coal reserves', 'Geothermal heat doesn’t come from coal.'],
          ['It gets more sunlight than other places', 'Geothermal heat comes from inside Earth.']),
      ],
      revisit:
        'Geologic history decides who has what. Coal came from ancient swamps, and oil and gas came from ancient seas. In an answer, name the history.',
    },
    {
      id: '6.5',
      ced: 'ENG-3.E, ENG-3.F',
      title: 'Fossil Fuels',
      minutes: 8,
      summary:
        'Burning a fossil fuel makes carbon dioxide, water and heat. The heat makes steam, the steam spins a turbine, and the turbine spins a generator.',
      body: String.raw`### Combustion
$$\text{fuel} + \mathrm{O_2} \rightarrow \mathrm{CO_2} + \mathrm{H_2O} + \text{energy}$$

For natural gas:

$$\mathrm{CH_4} + 2\,\mathrm{O_2} \rightarrow \mathrm{CO_2} + 2\,\mathrm{H_2O}$$

### From fuel to electricity
Learn this chain. The exam asks for it often.

1. The fuel **burns** and gives off heat.
2. The heat turns water into **steam**.
3. The steam turns a **turbine**.
4. The turbine spins a **generator**.
5. The generator makes **electricity**.

Nuclear, biomass and geothermal plants use the **same steps** after the heat. Only the source of heat changes.

### Getting the fuel out
| Method | Used for |
|---|---|
| Surface and underground mining | Coal |
| Drilling wells | Oil and gas |
| **Hydraulic fracturing (fracking)** | Gas and oil locked in tight rock |

**Fracking** pumps water, sand and chemicals underground at high pressure. The rock cracks and lets the gas out.

It can cause:
- **groundwater contamination**
- the release of **volatile organic compounds** into the air`
        + '\n\n' + steps({
          title: 'A town uses 14,000,000 kWh. Coal holds 8,000 kWh a tonne, and the plant is 35% efficient. How much coal?',
          steps: [
            { title: 'Electricity from one tonne', body: '$8{,}000 \\text{ kWh} \\times 0.35 = 2{,}800 \\text{ kWh}$' },
            { title: 'Set up so that kWh cancels', body: '$14{,}000{,}000 \\text{ kWh} \\times \\dfrac{1 \\text{ tonne}}{2{,}800 \\text{ kWh}}$' },
            { title: 'Divide', body: '$= 5{,}000$ tonnes' },
          ],
          answer: '5,000 tonnes of coal. On the exam, show the setup with units. Graders give points for it.',
        }),
      blocks: [
        order('Inside a coal plant', 'Put the steps in order, from fuel to electricity.', 'Coal burns and gives off heat', 'Water turns into steam', 'Steam turns a turbine', 'The turbine spins a generator', 'Electricity goes to homes'),
      ],
      precheck: ask('In a coal plant, what pushes the turbine?',
        ['Steam', 'The burning coal only heats the water.'],
        ['Smoke', 'The smoke goes up the stack.'],
        ['Electricity', 'Electricity is the product.'],
        ['Falling coal', 'The coal is burned for heat.']),
      checkpoints: [
        ask('What are the products when a fossil fuel burns completely?',
          ['Carbon dioxide, water and energy', 'Oxygen combines with the carbon and hydrogen in the fuel.'],
          ['Oxygen and glucose', 'Those are made in photosynthesis.'],
          ['Methane and oxygen', 'Those are the reactants for natural gas.'],
          ['Only heat', 'The atoms in the fuel have to go somewhere.']),
        ask('Which is a likely environmental effect of fracking?',
          ['Chemicals reach the groundwater', 'It is the effect named in the course.'],
          ['Uranium fuel rods must be stored', 'That belongs to nuclear power.'],
          ['Bats fly into turning blades', 'That belongs to wind power.'],
          ['A reservoir floods a valley', 'That belongs to dams.']),
      ],
      revisit:
        'Fuel plus oxygen gives carbon dioxide, water and energy. Chain: heat, steam, turbine, generator, electricity. Fracking can contaminate groundwater and release volatile organic compounds.',
    },
    {
      id: '6.6',
      ced: 'ENG-3.G, ENG-3.H',
      title: 'Nuclear Power',
      minutes: 9,
      summary:
        'Splitting uranium-235 gives off heat that makes steam. Nuclear power makes no air pollutants, but its waste stays radioactive for a very long time. Half-life tells you how long.',
      body: String.raw`### How it works
1. A **neutron** hits an atom of **uranium-235** in a fuel rod.
2. The atom splits. This is **fission**, and it gives off a lot of heat.
3. The heat makes steam, and the rest is the usual chain: turbine, generator, electricity.

### For and against
| Advantage | Drawback |
|---|---|
| No air pollutants while running | **Hazardous solid waste** |
| A lot of energy from little fuel | **Thermal pollution** from warm cooling water |
| Runs day and night | Nonrenewable, and accidents are serious |

### Three accidents to know
| Place | What happened |
|---|---|
| **Three Mile Island**, USA, 1979 | Part of the core melted, and little radiation got out |
| **Chernobyl**, Ukraine, 1986 | The reactor exploded, and radiation spread over Europe |
| **Fukushima**, Japan, 2011 | A tsunami knocked out the cooling system |

### Half-life
The **half-life** is the time for **half** of a radioactive substance to decay. After each half-life, half of what is left is gone.

$$\text{amount left} = \text{start} \times \left(\tfrac{1}{2}\right)^{n}$$

Here *n* is the number of half-lives: the total time divided by one half-life.

In the simulation, find how much is left after three half-lives. Then switch isotopes. The curve keeps its shape, and only the **time** changes.`
        + '\n\n' + steps({
          title: 'Soil has 400 Bq of cesium-137, which has a half-life of 30 years. How much is left after 90 years?',
          steps: [
            { title: 'Count the half-lives', body: '$90 \\div 30 = 3$' },
            { title: 'Halve three times', body: '$400 \\rightarrow 200 \\rightarrow 100 \\rightarrow 50$' },
            { title: 'Check with the formula', body: '$400 \\times \\left(\\tfrac{1}{2}\\right)^{3} = 400 \\times \\tfrac{1}{8} = 50$' },
          ],
          answer: '50 Bq is left after 90 years.',
        }),
      blocks: [
        sim('half-life-lab', 'cs137'),
        sort('Which accident?', ['Three Mile Island', 'Chernobyl', 'Fukushima'],
          ['An earthquake and a tsunami cut the power to the cooling pumps.', 'Fukushima', 'A natural disaster started it.'],
          ['A reactor exploded in 1986 and radiation crossed borders.', 'Chernobyl', 'It is the worst nuclear accident so far.'],
          ['It happened in Pennsylvania, and little radiation was released.', 'Three Mile Island', 'It is the main American case.'],
          ['A nearby city in Ukraine was emptied and is still closed.', 'Chernobyl', 'The city is Pripyat.']),
      ],
      precheck: ask('Why is nuclear power called a cleaner source than coal?',
        ['It releases no air pollutants while it runs', 'Nothing is burned.'],
        ['It is renewable', 'Uranium is a fixed resource.'],
        ['It makes no waste', 'Its waste is hazardous for a very long time.'],
        ['It uses no water', 'It needs water for steam and for cooling.']),
      checkpoints: [
        ask('A sample has a half-life of 8 days. What fraction is left after 32 days?',
          ['One sixteenth', '32 divided by 8 is 4 half-lives, and halving 4 times gives 1/16.'],
          ['One fourth', 'That divides by the number of half-lives.'],
          ['One eighth', 'That is only 3 half-lives, or 24 days.'],
          ['None', 'Halving never reaches zero.']),
        ask('A power plant returns warm water to a river. Which effect is most likely?',
          ['The water holds less dissolved oxygen, and fish are stressed', 'Warm water holds less oxygen. This is thermal pollution.'],
          ['The river becomes acidic', 'Heat alone doesn’t add acid.'],
          ['The river becomes radioactive', 'Cooling water is kept apart from the fuel.'],
          ['More oxygen dissolves in the water', 'Cold water holds more oxygen, not warm.']),
      ],
      revisit:
        'Fission of uranium-235 makes heat, then steam. No air pollutants, but thermal pollution and long-lived waste. Know Three Mile Island, Chernobyl and Fukushima. Half-life: divide the time by the half-life, then halve that many times.',
    },
    {
      id: '6.7',
      ced: 'ENG-3.I',
      title: 'Energy from Biomass',
      minutes: 5,
      summary:
        'Biomass is cheap to burn but pollutes the air, and cutting too much wood causes deforestation. Ethanol can replace gasoline, but it takes a lot of energy to make.',
      body: String.raw`### What it is
**Biomass** is material from living things: wood, charcoal, crop waste and animal dung.

### Why people use it, and what it costs
| Good | Bad |
|---|---|
| Low cost | Releases carbon dioxide, **carbon monoxide**, nitrogen oxides, **particulates** and volatile organic compounds |
| Can grow back | Cutting too much causes **deforestation** |

When people burn wood inside a home, the particulates and carbon monoxide stay in the room. This is a major health problem.

### Is it carbon neutral?
A tree takes carbon dioxide **out of the air** as it grows. Burning it puts the **same carbon** back.

Fossil fuels are different. Their carbon was underground for millions of years, so burning them **adds** carbon to the air.

Biomass only balances if **new plants replace the old ones**.

### Ethanol
**Ethanol** is alcohol made from crops such as corn or sugarcane. It can take the place of gasoline.

- **For:** burning it doesn't add extra carbon to the atmosphere.
- **Against:** its **energy return on energy investment is low**. Tractors, fertilizer and distilling use up much of the energy you get.

$$\text{EROI} = \frac{\text{energy you get out}}{\text{energy you put in}}$$

If you spend 10 units to get 13, the EROI is only 1.3.`,
      blocks: [
        sort('Advantage or drawback of biomass?', ['Advantage', 'Drawback'],
          ['Wood costs little.', 'Advantage', 'Many people can gather it.'],
          ['Smoke fills homes with fine particles.', 'Drawback', 'Particulates harm the lungs.'],
          ['New plants can replace the ones that were burned.', 'Advantage', 'That makes it renewable.'],
          ['Hillsides lose their trees.', 'Drawback', 'Overharvesting causes deforestation.'],
          ['Ethanol takes almost as much energy to make as it gives.', 'Drawback', 'Its energy return is low.']),
      ],
      precheck: ask('How is the carbon from burning wood different from the carbon from burning coal?',
        ['The tree took it from the air recently', 'Coal’s carbon had been underground for millions of years.'],
        ['Wood contains no carbon', 'All living things contain carbon.'],
        ['Coal’s carbon stays in the ash', 'Most of it leaves as carbon dioxide.'],
        ['There is no difference if the trees are not replaced', 'The source still differs, though the balance is lost.']),
      checkpoints: [
        ask('A farm spends 40 units of energy to make ethanol that holds 52 units. What is the EROI?',
          ['1.3', '52 divided by 40 is 1.3.'],
          ['0.77', 'That is energy in divided by energy out.'],
          ['12', 'That is the net gain, not the ratio.'],
          ['92', 'That adds the two numbers.']),
        ask('Which solution best reduces deforestation from the use of firewood?',
          ['Giving families stoves that need less wood', 'The same meals are cooked with fewer trees.'],
          ['Burning wood indoors', 'It uses the same amount of wood and harms health.'],
          ['Switching from wood to charcoal', 'Charcoal is made from wood and wastes some of it.'],
          ['Cutting only the oldest trees every day', 'The loss continues.']),
      ],
      revisit:
        'Biomass: cheap, but it releases carbon monoxide, particulates and more, and can cause deforestation. Its carbon came from the air recently. Ethanol adds no extra carbon when burned but has a low energy return.',
    },
    {
      id: '6.8',
      ced: 'ENG-3.J, ENG-3.K',
      title: 'Solar Energy',
      minutes: 8,
      summary:
        'Solar cells turn light straight into electricity. Active systems use pumps to collect and store heat. Passive systems just let the Sun in. All of them depend on sunlight.',
      body: String.raw`### Three ways to use the Sun
| Type | How it works | Can it store energy? |
|---|---|---|
| **Photovoltaic cells** | Light becomes **electricity** directly | Only with a battery |
| **Active solar** | Pumps move a liquid that the Sun heats | **Yes**, as hot liquid |
| **Passive solar** | Windows, walls and position. **No machines** | **No** |

A big south-facing window in the United States is passive solar. A roof tank with a pump is active.

### For and against
- **For:** low environmental impact and clean energy
- **Against:** it can be **expensive**, and it stops when the Sun does
- Large solar farms can **harm desert ecosystems**. They take habitat and shade the ground.

### Why sunlight is the limit
A city needs the most electricity in the **early evening**. Solar panels make the most at **noon**.

Try it below:
1. Set solar to 400 MW with no battery. How much is wasted?
2. Now add a battery. Where does the wasted energy go?
3. Go back to no battery, and add wind. Wind blows at night too.`,
      blocks: [
        sim('power-day-lab'),
        sort('Photovoltaic, active or passive?', ['Photovoltaic', 'Active solar', 'Passive solar'],
          ['Rooftop panels run a refrigerator.', 'Photovoltaic', 'Light becomes electricity.'],
          ['A thick stone wall warms by day and heats the room at dusk.', 'Passive solar', 'There are no machines.'],
          ['A pump sends water through black tubes on the roof to a tank.', 'Active solar', 'Equipment collects and stores the heat.'],
          ['A calculator works under a lamp.', 'Photovoltaic', 'Its small cell turns light into electricity.'],
          ['A house is built with its windows facing the winter Sun.', 'Passive solar', 'Its position does the work.']),
      ],
      precheck: ask('What makes a solar heating system “active”?',
        ['It uses pumps or other equipment to collect and store heat', 'Passive systems have no machines.'],
        ['It works at night without storage', 'No solar system can do that.'],
        ['It makes electricity from light', 'That is a photovoltaic cell.'],
        ['It faces the Sun', 'Passive systems do that as well.']),
      checkpoints: [
        ask('Why can’t a city run on solar panels alone, without storage?',
          ['Demand continues after sunset, when panels make nothing', 'Their use is limited by the availability of sunlight.'],
          ['Panels make air pollution while they run', 'They release none while running.'],
          ['Panels need steam', 'They turn light into electricity directly.'],
          ['Sunlight is nonrenewable', 'It is renewable.']),
        ask('Which is an environmental drawback of a very large solar farm in a desert?',
          ['It can damage the desert ecosystem', 'It takes up and shades habitat.'],
          ['It releases hydrogen sulfide', 'That is linked to geothermal energy.'],
          ['It makes radioactive waste', 'That is linked to nuclear power.'],
          ['It warms rivers with cooling water', 'That is linked to steam plants.']),
      ],
      revisit:
        'Photovoltaic = light to electricity. Active = equipment, can store heat. Passive = no equipment, no storage. Clean, but limited by sunlight and cost, and large farms can harm deserts.',
    },
    {
      id: '6.9',
      ced: 'ENG-3.L, ENG-3.M',
      title: 'Hydroelectric Power',
      minutes: 5,
      summary:
        'Moving water spins a turbine, from a dam, a small river or the tides. There is no air pollution, but dams are expensive and change habitats.',
      body: String.raw`### Three ways to use moving water
| Method | How it works |
|---|---|
| **Dam** | A reservoir stores water, which falls through a turbine |
| **Small river** | The flowing water turns a turbine without a large reservoir |
| **Tidal** | The tide moves in and out through turbines |

There is **no heat and no steam**. The water pushes the turbine itself.

### For and against
| Advantage | Drawback |
|---|---|
| **No air pollution** or waste | Construction is **expensive** |
| Can run at any hour | **Habitat is lost or changed** |
| The reservoir can supply water | People may have to move |

### What a dam does to a river
- **Upstream:** the valley floods, and land animals lose habitat.
- **At the dam:** fish such as salmon can't swim up to **spawn**.
- **In the reservoir:** **sediment** settles and slowly fills it.
- **Downstream:** less sediment arrives, so beaches and deltas shrink. The water may also be colder.

A **fish ladder** is a set of small pools that lets fish climb past a dam. It is a good answer when the exam asks for a solution.`,
      blocks: [
        sort('Where does this effect of a dam happen?', ['Upstream', 'Downstream'],
          ['A forest is covered by the new reservoir.', 'Upstream', 'Water backs up behind the dam.'],
          ['A delta loses land because less mud arrives.', 'Downstream', 'The dam holds the sediment back.'],
          ['Sediment piles up year after year.', 'Upstream', 'Slow water drops what it carries.'],
          ['Farm fields no longer get rich silt in spring.', 'Downstream', 'The floods and the silt have stopped.'],
          ['A village has to be moved to higher ground.', 'Upstream', 'The valley floods.']),
      ],
      precheck: ask('What turns the turbine in a hydroelectric dam?',
        ['Moving water', 'It falls from the reservoir through the turbine.'],
        ['Steam', 'No water is boiled.'],
        ['Wind over the lake', 'The energy comes from falling water.'],
        ['Heat from the riverbed', 'That would be geothermal.']),
      checkpoints: [
        ask('Which change would help salmon return to spawn above a dam?',
          ['Building a fish ladder', 'It gives them a way around the dam.'],
          ['Making the reservoir deeper', 'The dam would still block them.'],
          ['Adding more turbines', 'Turbines can injure fish.'],
          ['Removing sediment from the delta', 'That is downstream and doesn’t open the river.']),
        ask('What is one advantage of a hydroelectric dam over a coal plant?',
          ['It generates electricity without air pollution', 'Nothing is burned.'],
          ['It has no effect on habitats', 'It floods land and blocks fish.'],
          ['It is always cheaper to build', 'Dams can be very expensive.'],
          ['It can be built anywhere', 'It needs a suitable river.']),
      ],
      revisit:
        'Water spins the turbine: dams, small rivers, tides. No air pollution or waste, but high cost and habitat change. Upstream floods and fills with sediment, downstream gets less sediment, and fish are blocked.',
    },
    {
      id: '6.10–6.11',
      ced: 'ENG-3.N–ENG-3.Q',
      title: 'Geothermal Energy and Hydrogen Fuel Cells',
      minutes: 7,
      summary:
        'Geothermal plants use heat from inside Earth to make steam. Fuel cells combine hydrogen and oxygen to make electricity and water. Both are clean at the plant, and both have a catch.',
      body: String.raw`### Geothermal
1. Water is sent down to **hot rock**.
2. It comes back up as **steam**.
3. The steam drives a **generator**.

| Advantage | Drawback |
|---|---|
| Runs day and night | Reaching the heat can be **too expensive** |
| No fuel to burn | Only some places have it close to the surface |
| | Can release **hydrogen sulfide**, a toxic gas that smells like rotten eggs |

### Hydrogen fuel cell
A fuel cell joins hydrogen with oxygen from the air. Nothing burns.

$$2\,\mathrm{H_2} + \mathrm{O_2} \rightarrow 2\,\mathrm{H_2O} + \text{energy}$$

The only product is **water**.

| Advantage | Drawback |
|---|---|
| Low environmental impact | The technology is **expensive** |
| No carbon dioxide from the cell | It takes **energy to make the hydrogen** |

### The catch with hydrogen
Pure hydrogen isn't lying around. You have to make it.

- **From water**, with electricity from wind or solar: no carbon dioxide.
- **From natural gas:** carbon dioxide is released when the hydrogen is made.

So a hydrogen car is only as clean as the **source of its hydrogen**. This makes a strong exam answer.`,
      blocks: [
        sort('Geothermal or fuel cell?', ['Geothermal', 'Hydrogen fuel cell'],
          ['It can release hydrogen sulfide.', 'Geothermal', 'The gas comes up from underground.'],
          ['Its only emission is water.', 'Hydrogen fuel cell', 'Hydrogen and oxygen make water.'],
          ['It works best near plate boundaries.', 'Geothermal', 'Hot rock is close to the surface there.'],
          ['Energy must be spent to make its fuel.', 'Hydrogen fuel cell', 'Hydrogen has to be separated first.'],
          ['Steam turns a turbine.', 'Geothermal', 'A fuel cell has no turbine.']),
      ],
      precheck: ask('What does a hydrogen fuel cell give off?',
        ['Water', 'Hydrogen and oxygen combine to form it.'],
        ['Carbon dioxide', 'The cell itself contains no carbon.'],
        ['Hydrogen sulfide', 'That can come from geothermal wells.'],
        ['Methane', 'Methane is a fuel, not a product here.']),
      checkpoints: [
        ask('When is hydrogen fuel truly free of carbon dioxide?',
          ['When it is split from water with renewable electricity', 'Neither the making nor the using releases carbon dioxide.'],
          ['When it is made from natural gas', 'That releases carbon dioxide.'],
          ['Always, because the cell gives off only water', 'You have to count how the hydrogen was made.'],
          ['When coal power splits the water', 'Burning the coal releases carbon dioxide.']),
        ask('Why isn’t geothermal power used everywhere?',
          ['Drilling to hot rock is too expensive in many places', 'The heat isn’t easy to reach.'],
          ['It works only in the daytime', 'Earth’s heat is steady.'],
          ['It needs large amounts of coal', 'No fuel is burned.'],
          ['It uses up all of Earth’s heat in a year', 'It is a renewable source.']),
      ],
      revisit:
        'Geothermal: Earth’s heat makes steam. Steady, but costly to reach, and it can release hydrogen sulfide. Fuel cell: hydrogen plus oxygen makes water and electricity. Clean if the hydrogen was made cleanly, but expensive.',
    },
    {
      id: '6.12',
      ced: 'ENG-3.R, ENG-3.S',
      title: 'Wind Energy',
      minutes: 4,
      summary:
        'Moving air spins a turbine, which spins a generator. Wind is renewable and clean, but it doesn’t always blow, and the blades can kill birds and bats.',
      body: String.raw`### How it works
Moving air has **kinetic energy**. It pushes the blades, the blades turn a shaft, and the shaft spins a **generator**.

No heat, no steam and no fuel.

### For and against
| Advantage | Drawback |
|---|---|
| Renewable and clean | **Birds and bats** can be killed by the blades |
| Farms can keep using the land below | Works only when the wind blows |
| Low cost once it is built | Some people object to the noise and the view |

### Solutions you can propose
- Keep turbines **away from migration routes**.
- **Slow or stop the blades** on low-wind nights, when bats are most active.
- Build **offshore**, where wind is stronger and steadier.

### Compare the starts
Use the picker to compare wind with nuclear. Which boxes go dark? Now try the solar cell, which needs **no turbine at all**.`,
      blocks: [
        sim('power-plant-lab', 'wind'),
      ],
      precheck: ask('What kind of energy does a wind turbine collect?',
        ['The kinetic energy of moving air', 'The air pushes the blades.'],
        ['The heat in the air', 'No heat is collected.'],
        ['The light energy of the Sun', 'That is what solar cells use.'],
        ['The chemical energy of a fuel', 'Nothing is burned.']),
      checkpoints: [
        ask('A company wants to build a wind farm on a bird migration route. Which change best reduces harm to birds?',
          ['Moving the turbines to a site away from the route', 'It keeps the birds and the blades apart.'],
          ['Painting the towers green', 'The birds would still meet the blades.'],
          ['Burning natural gas on calm days', 'It deals with supply, not with birds.'],
          ['Making the blades spin faster', 'That makes it more dangerous.']),
        ask('Which pair of sources makes electricity without heat or steam?',
          ['Wind and hydroelectric', 'Moving air and moving water push the turbine directly.'],
          ['Coal and nuclear', 'Both boil water.'],
          ['Biomass and geothermal', 'Both use steam.'],
          ['Natural gas and wind', 'Gas is burned for its heat.']),
      ],
      revisit:
        'Moving air spins the turbine, which spins the generator. Clean and renewable, but it kills some birds and bats and depends on the weather. Choose sites away from migration routes.',
    },
    {
      id: '6.13',
      ced: 'ENG-3.T',
      title: 'Energy Conservation',
      minutes: 9,
      summary:
        'The cleanest energy is the energy you don’t use. Know what homes and whole cities can do, and be able to work out the savings in kilowatt-hours and dollars.',
      body: String.raw`### Two scales
| At home | Across a city or country |
|---|---|
| Adjust the **thermostat** | Better **fuel economy** in cars |
| **Conserve water**, since it takes energy to heat and pump | **Battery electric** and hybrid vehicles |
| Use **energy-efficient appliances** | **Public transportation** |
| Plant trees for shade (**conservation landscaping**) | **Green building** design |

### The math
**Power** is how fast you use energy, in watts. **Energy** is power times time.

$$\text{energy} = \text{power} \times \text{time}$$

1. Change watts to **kilowatts**: divide by 1,000.
2. Multiply by the **hours**.
3. Multiply by the **price** per kilowatt-hour.

A kilowatt-hour (kWh) is energy, not power. A 1,000-watt heater uses 1 kWh every hour.

### On the exam
The last free-response question includes calculations. Write each step **with units**, even when it looks easy. A correct setup earns points on its own.`
        + '\n\n' + steps({
          title: 'A 1,500 W heater runs 4 hours a day for 30 days. Electricity costs \\$0.15 per kWh. What does it cost?',
          steps: [
            { title: 'Watts to kilowatts', body: '$1{,}500 \\text{ W} \\div 1{,}000 = 1.5 \\text{ kW}$' },
            { title: 'Hours', body: '$4 \\times 30 = 120 \\text{ h}$' },
            { title: 'Energy', body: '$1.5 \\text{ kW} \\times 120 \\text{ h} = 180 \\text{ kWh}$' },
            { title: 'Cost', body: '180 kWh times \\$0.15 is \\$27.' },
          ],
          answer: 'The heater uses 180 kWh and costs \\$27 a month.',
        })
        + '\n\n' + steps({
          title: 'A new refrigerator costs \\$900 and saves 600 kWh a year at \\$0.15 per kWh. When does it pay for itself?',
          steps: [
            { title: 'Money saved each year', body: '600 kWh times \\$0.15 is \\$90 a year.' },
            { title: 'Divide the cost by the yearly saving', body: '\\$900 divided by \\$90 a year is 10 years.' },
          ],
          answer: 'It pays for itself in 10 years. This is called the payback time.',
        }),
      blocks: [
        sort('Home scale or large scale?', ['At home', 'Large scale'],
          ['Turning the thermostat down at night', 'At home', 'One family can do it.'],
          ['Opening a new subway line', 'Large scale', 'It serves a whole city.'],
          ['Raising the fuel economy rules for new cars', 'Large scale', 'It changes every new car.'],
          ['Replacing an old washing machine', 'At home', 'It is an efficient appliance.'],
          ['Planting shade trees beside the house', 'At home', 'It is conservation landscaping.']),
      ],
      precheck: ask('How much energy does a 100 W bulb use in 10 hours?',
        ['1 kWh', '0.1 kW times 10 hours is 1 kWh.'],
        ['1,000 kWh', 'That is 1,000 watt-hours, not kilowatt-hours.'],
        ['10 kWh', '100 W is 0.1 kW, not 1 kW.'],
        ['0.1 kWh', 'That is the energy for one hour.']),
      checkpoints: [
        ask('A family replaces a 60 W bulb with a 10 W bulb that runs 1,000 hours a year. How much energy is saved in a year?',
          ['50 kWh', '50 W is 0.05 kW, and 0.05 times 1,000 is 50.'],
          ['10 kWh', 'That is what the new bulb uses.'],
          ['60 kWh', 'That is what the old bulb used.'],
          ['50,000 kWh', 'That is the number of watt-hours.']),
        ask('Why does saving hot water also save energy?',
          ['Energy is used to heat and pump the water', 'Less water means less heating and pumping.'],
          ['Water contains stored fuel', 'Water isn’t a fuel.'],
          ['Hot water makes electricity in the pipes', 'Home pipes don’t generate power.'],
          ['It doesn’t, because water is renewable', 'Heating it still takes energy.']),
      ],
      revisit:
        'Homes: thermostat, water, efficient appliances, shade trees. Large scale: fuel economy, electric vehicles, transit, green buildings. Energy = power times time. Use kilowatts and hours, and show units.',
    },
  ],
};

export default pack;
