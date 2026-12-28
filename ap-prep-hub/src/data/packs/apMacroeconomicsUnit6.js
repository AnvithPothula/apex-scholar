/**
 * AP Macroeconomics Unit 6: Open Economy: International Trade and Finance —
 * study pack.
 *
 * Written against the AP Macroeconomics CED (topics 6.1–6.6: MEA-4, MKT-5; 6.4
 * is split into trade and policy). All rates, trade flows and economies are
 * invented, and every number was recomputed. Fixed exchange rates, central bank
 * intervention and purchasing power parity aren't in the CED, so they are left
 * out. Comparative advantage is in Unit 1.
 *
 * The textbook map marks Dan McCreary's Economics chapter 12 as strong. Its
 * trade policy debates go past this unit; currency-lab is based on its Exchange
 * Rate Explorer MicroSim (CC BY-NC-SA 4.0; see `credits`). payments-lab,
 * forex-lab and interest-lab are our own.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const plot = (title, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, hideYears: true, instruction: 'tap the events in the order they happen', events: events.map((label, i) => ({ year: i + 1, label })) } });
const sim = (id, props = {}) => ({ type: 'sim', sim: id, props });

const pack = {
  slug: 'ap-macroeconomics/unit-6',
  subject: 'AP Macroeconomics',
  unit: 'Unit 6: Open Economy: International Trade and Finance',
  examWeight: '10–13% of the exam',
  intro:
    'So far the economy has mostly been closed. Now money crosses borders. This unit counts those payments, adds the last graph of the course (the foreign ' +
    'exchange market), and links interest rates, currencies and net exports.',
  license: 'CC BY-NC-SA 4.0',
  credits: [{
    title: 'Economics', author: 'Dan McCreary', url: 'https://dmccreary.github.io/economics-course/',
    license: 'CC BY-NC-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
    note: 'The stronger dollar simulation is based on its Exchange Rate Explorer MicroSim.',
  }],
  sections: [
    {
      id: '6.1', ced: 'MEA-4.A', title: 'Balance of Payments Accounts', minutes: 8,
      summary: 'The current account counts trade, income and transfers. The capital and financial account counts sales of assets. Together they add up to zero.',
      body: String.raw`### Two accounts
The **balance of payments** (BOP) records all of a country's transactions with the rest of the world in a period, such as a year. It has two parts.

| Account | What it counts |
|---|---|
| **Current account** (CA) | **net exports** of goods and services, **net income** from abroad (such as interest, dividends and wages), and **net transfers** (such as gifts, aid and money sent to family) |
| **Capital and financial account** (CFA) | purchases and sales of **assets**: stocks, bonds, property, factories and loans |

The **balance of trade** is net exports: exports minus imports. It is only one part of the current account.

### Credits and debits
- Money flows **in**: a **credit** (+).
- Money flows **out**: a **debit** (−).

Follow the **money**, not the goods. When you import a car, the car comes in but the money goes out. It is a debit.

### Why they add up to zero
$$CA + CFA = 0$$

If a country buys more from others than it sells to them, it has a CA **deficit**. It must pay for the difference by selling assets or borrowing, and that is a CFA **surplus**.

| Current account | Capital and financial account |
|---|---|
| deficit | **surplus**: financial capital flows **in** |
| surplus | **deficit**: financial capital flows **out** |

### A trap
Buying a foreign **bond** goes in the CFA. The **interest** it pays later goes in the CA, because that is income.`
        + '\n\n' + steps({
          title: 'In \\$ billions: exports 500, imports 620, net income +30, net transfers −40. Find the CA and CFA.',
          steps: [
            { title: 'Balance of trade', body: '$500 - 620 = -120$, a deficit of \\$120 billion' },
            { title: 'Current account', body: '$-120 + 30 - 40 = -130$, a deficit of \\$130 billion' },
            { title: 'Capital and financial account', body: '$CA + CFA = 0$, so $CFA = 130$, a surplus of \\$130 billion' },
          ],
          answer: 'CA = −\\$130 billion and CFA = +\\$130 billion. Foreigners bought \\$130 billion more of this country’s assets than it bought of theirs.',
        })
        + String.raw`

### Try it
Raise imports, and watch which account pays for them. Then find a country with a trade deficit but a CA surplus.`,
      blocks: [
        sim('payments-lab'),
        sort('Current account, or capital and financial account?', ['Current account', 'Capital and financial account'],
          ['A French airline buys planes from a US company.', 'Current account', 'This is a US export.'],
          ['A Japanese pension fund buys US government bonds.', 'Capital and financial account', 'A bond is an asset.'],
          ['A US investor receives dividends from a German company.', 'Current account', 'Dividends are income from abroad.'],
          ['A worker in Texas sends money to family in Mexico.', 'Current account', 'This is a transfer. Nothing is bought.'],
          ['A Canadian company buys a factory in Ohio.', 'Capital and financial account', 'The factory is an asset.'],
          ['Students from the US pay for a hotel in Rome.', 'Current account', 'They import a service.']),
        sort('For the United States, is it a credit or a debit?', ['Credit (+)', 'Debit (−)'],
          ['Brazil buys US software.', 'Credit (+)', 'Money flows into the US.'],
          ['Americans buy cars made in Korea.', 'Debit (−)', 'The cars come in, but the money flows out.'],
          ['A British bank buys an office building in New York.', 'Credit (+)', 'Money flows in to pay for the asset.'],
          ['The US government sends aid to another country.', 'Debit (−)', 'Money flows out.'],
          ['An American buys shares on the Tokyo stock market.', 'Debit (−)', 'The investor gets an asset, and the money flows out.']),
      ],
      precheck: ask('A country has a current account deficit of \\$50 billion. What is its capital and financial account?',
        ['A surplus of \\$50 billion', 'The two accounts must add up to zero.'],
        ['A deficit of \\$50 billion', 'Then the total would be −\\$100 billion, not zero.'],
        ['Zero', 'Then nothing would pay for the deficit.'],
        ['It can’t be known', 'It is the opposite of the current account.']),
      checkpoints: [
        ask('Exports are \\$200 billion, imports are \\$260 billion, net income from abroad is \\$45 billion, and net transfers are −\\$5 billion. What is the current account balance?',
          ['−\\$20 billion', '200 − 260 + 45 − 5 = −20.'],
          ['−\\$60 billion', 'That is only the balance of trade.'],
          ['+\\$20 billion', 'That is the capital and financial account.'],
          ['−\\$10 billion', 'The transfers are negative, so subtract 5.']),
        ask('Foreign savers buy more US stocks than before. What happens in the US accounts?',
          ['The CFA moves toward surplus, and the CA moves toward deficit', 'Money flows in for assets, and the two accounts must still balance.'],
          ['The CA moves toward surplus, and the CFA moves toward deficit', 'A stock is an asset, so its sale is a credit in the CFA.'],
          ['Both accounts move toward surplus', 'They must add up to zero.'],
          ['Only net transfers change', 'Buying a stock isn’t a gift.']),
      ],
      revisit: 'CA: net exports + net income + net transfers. CFA: sales and purchases of assets. Money in is a credit, and money out is a debit. CA + CFA = 0, so a CA deficit comes with a CFA surplus. Buying a bond is CFA, but its interest is CA.',
    },
    {
      id: '6.2', ced: 'MKT-5.A', title: 'Exchange Rates', minutes: 8,
      summary: 'An exchange rate is the price of one currency in another. When one of the two currencies appreciates, the other depreciates.',
      body: String.raw`### A price with two sides
An **exchange rate** is the price of one currency **in terms of another**. You can always write it both ways.

If 1 dollar buys 0.80 euros, then 1 euro costs

$$\frac{1}{0.80} = 1.25 \text{ dollars}$$

Flip the fraction to switch sides.

### Appreciate and depreciate
| Word | Meaning |
|---|---|
| **Appreciate** | the currency becomes **more** valuable. It buys **more** of the other one |
| **Depreciate** | the currency becomes **less** valuable. It buys **less** of the other one |

The two currencies always move in **opposite** directions. If the dollar appreciates against the euro, the euro has depreciated against the dollar.

### A trap
Read the units first. Suppose the rate goes from 20 pesos per dollar to **18 pesos per dollar**. The number fell, so the **dollar** depreciated. The **peso** appreciated, because it now takes fewer pesos to buy a dollar.

### Converting prices
- From **dollars to euros**: multiply by **euros per dollar**.
- From **euros to dollars**: divide by euros per dollar, or multiply by dollars per euro.

Check that the units cancel.`
        + '\n\n' + steps({
          title: 'One dollar buys 0.80 euros. Price a \\$60 jacket in euros and a 40-euro book in dollars. Then the rate rises to 0.90.',
          steps: [
            { title: 'The jacket', body: '$60 \\cdot 0.80 = 48$ euros' },
            { title: 'The book', body: '$40 \\div 0.80 = 50$ dollars' },
            { title: 'How much did the dollar appreciate?', body: '$(0.90 - 0.80) \\div 0.80 = 0.125$, or 12.5%' },
            { title: 'The jacket at the new rate', body: '$60 \\cdot 0.90 = 54$ euros' },
          ],
          answer: 'The price in dollars didn’t change, but Europeans now pay 54 euros instead of 48. A stronger dollar makes US goods more expensive abroad.',
        })
        + String.raw`

### Try it
Make the dollar stronger. Which price goes up, and for whom?`,
      blocks: [
        sim('currency-lab'),
        sort('What happened to the US dollar?', ['Appreciated', 'Depreciated'],
          ['1 dollar bought 100 yen, and now it buys 110.', 'Appreciated', 'It buys more yen.'],
          ['1 euro cost 1.10 dollars, and now it costs 1.20.', 'Depreciated', 'It takes more dollars to buy the same euro.'],
          ['1 dollar bought 20 pesos, and now it buys 18.', 'Depreciated', 'It buys fewer pesos.'],
          ['1 pound cost 1.40 dollars, and now it costs 1.30.', 'Appreciated', 'It takes fewer dollars to buy a pound.'],
          ['The Canadian dollar depreciated against the US dollar.', 'Appreciated', 'The two currencies move in opposite directions.']),
      ],
      precheck: ask('One dollar buys 4 shekels. How many dollars does one shekel cost?',
        ['0.25', '1 ÷ 4 = 0.25.'],
        ['4', 'That is how many shekels a dollar buys.'],
        ['0.40', 'Divide 1 by 4. Don’t move the decimal point.'],
        ['1', 'Then a dollar would buy only one shekel.']),
      checkpoints: [
        ask('The rate changes from 1.00 to 1.25 Canadian dollars per US dollar. Which statement is correct?',
          ['The US dollar appreciated, and 1 Canadian dollar now buys 0.80 US dollars', 'A US dollar buys more, and 1 ÷ 1.25 = 0.80.'],
          ['The Canadian dollar appreciated, and it now buys 1.25 US dollars', '1.25 is how many Canadian dollars one US dollar buys.'],
          ['Both currencies appreciated', 'They always move in opposite directions.'],
          ['The US dollar depreciated, because the number rose', 'The number says how much a US dollar buys. It rose, so the dollar appreciated.']),
        ask('A hotel in Paris costs 180 euros. One euro costs 1.20 dollars. What is the price in dollars?',
          ['216 dollars', '180 · 1.20 = 216.'],
          ['150 dollars', 'That divides, but the rate is already in dollars per euro.'],
          ['181.20 dollars', 'Multiply by the rate. Don’t add it.'],
          ['180 dollars', 'That is true only if the rate is 1.']),
      ],
      revisit: 'An exchange rate is the price of one currency in another. Flip it to switch sides: 0.80 euros per dollar is 1.25 dollars per euro. More valuable: appreciates. Less valuable: depreciates. The two always move in opposite directions. Read the units before you decide.',
    },
    {
      id: '6.3', ced: 'MKT-5.B–D', title: 'The Foreign Exchange Market', minutes: 9,
      summary: 'Foreigners who want a country’s goods and assets demand its currency. People who want to buy abroad supply it. The two set the exchange rate.',
      body: String.raw`### Who is in the market for dollars?
| Side | Who | Why |
|---|---|---|
| **Demand** for dollars | **foreigners** | to buy US goods, services and assets |
| **Supply** of dollars | **Americans** | to get other currencies, so they can buy goods, services and assets abroad |

You supply your own currency whenever you buy a foreign one.

### Draw it
| Part | Label |
|---|---|
| **Vertical axis** | the price of a dollar in the **other** currency, such as **euros per dollar** |
| **Horizontal axis** | **quantity of dollars** |
| **Demand** | slopes **down** |
| **Supply** | slopes **up** |

The axis label is worth a point. "Price" alone isn't enough. For the market for **euros**, the vertical axis is **dollars per euro**.

### Why do the curves slope?
- **Demand slopes down.** When a dollar costs more euros, US goods are more expensive for Europeans, so they want fewer dollars.
- **Supply slopes up.** When a dollar buys more euros, European goods are cheaper for Americans. They buy more and supply more dollars.

### Reaching equilibrium
The **equilibrium exchange rate** is where the quantity demanded equals the quantity supplied.

| At a rate that is | There is a | So the currency |
|---|---|---|
| **below** equilibrium | **shortage** | **appreciates** |
| **above** equilibrium | **surplus** | **depreciates** |`
        + '\n\n' + steps({
          title: 'At 0.90 euros per dollar, buyers want \\$80 billion and sellers offer \\$60 billion. At 1.00, both are \\$70 billion.',
          steps: [
            { title: 'Is 0.90 the equilibrium?', body: 'No. $80 - 60 = 20$, a shortage of \\$20 billion.' },
            { title: 'What happens to the rate?', body: 'Buyers compete for dollars, so the price of a dollar rises.' },
            { title: 'What happens to the quantities?', body: 'The quantity demanded falls to 70, and the quantity supplied rises to 70.' },
            { title: 'Where does it stop?', body: 'At 1.00 euros per dollar, where the two are equal.' },
          ],
          answer: 'The dollar appreciates from 0.90 to 1.00 euros. The euro depreciates from about 1.11 to 1.00 dollars.',
        })
        + String.raw`

### Two graphs, one event
Every trade of dollars for euros is in **both** markets. A European who **demands dollars** also **supplies euros**. So if demand shifts in one market, supply shifts in the other.

### Try it
Choose a change and read the shortage or surplus first. Then show the new equilibrium, and compare the two graphs.`,
      blocks: [
        sim('forex-lab', { preset: 'trade' }),
        sort('In the market for dollars, who is it?', ['Demands dollars', 'Supplies dollars'],
          ['A German buys a ticket to a show in New York.', 'Demands dollars', 'The show is paid for in dollars.'],
          ['An American rents a house in Spain.', 'Supplies dollars', 'They trade dollars for euros.'],
          ['An Indian company buys US software.', 'Demands dollars', 'It needs dollars to pay.'],
          ['A US pension fund buys Japanese stocks.', 'Supplies dollars', 'It trades dollars for yen.'],
          ['A Chinese investor buys US government bonds.', 'Demands dollars', 'US assets are paid for in dollars.']),
      ],
      precheck: ask('Which label belongs on the vertical axis of the market for British pounds?',
        ['US dollars per pound', 'It is the price of one pound in another currency.'],
        ['Pounds per US dollar', 'That is the price of a dollar.'],
        ['Quantity of pounds', 'That goes on the horizontal axis.'],
        ['Interest rate', 'That belongs on the money market or loanable funds graph.']),
      checkpoints: [
        ask('Why does the demand curve for dollars slope down?',
          ['When a dollar costs more foreign currency, US goods cost foreigners more', 'So they buy less and need fewer dollars.'],
          ['When a dollar costs more, Americans travel abroad more', 'That explains the supply of dollars.'],
          ['When interest rates rise, people hold less money', 'That is the money market.'],
          ['Foreigners always spend the same number of dollars', 'Then the curve would be vertical.']),
        ask('The exchange rate is above equilibrium in the market for dollars. What happens?',
          ['A surplus of dollars makes the dollar depreciate', 'More dollars are offered than people want.'],
          ['A shortage of dollars makes the dollar appreciate', 'That happens below equilibrium.'],
          ['A surplus of dollars makes the dollar appreciate', 'A surplus pushes a price down.'],
          ['Nothing, since the rate is set by law', 'In a flexible market, supply and demand set it.']),
      ],
      revisit: 'Demand for a currency: foreigners who want the country’s goods, services and assets. Supply: its own people, who want to buy abroad. Axes: other currency per unit, and quantity of the currency. Shortage: appreciates. Surplus: depreciates. Demand for dollars is also supply of euros.',
    },
    {
      id: '6.4a', ced: 'MKT-5.E.1', title: 'What Shifts Currency Demand and Supply', minutes: 9,
      summary: 'Tastes, incomes, prices and trade barriers change who buys from whom. That shifts the demand for a currency, its supply, or both.',
      body: String.raw`### Ask two questions
1. Do **foreigners** want more or fewer of our goods and assets? That shifts **demand** for our currency.
2. Do **we** want more or fewer of theirs? That shifts the **supply** of our currency.

### Shifters in the market for dollars
| Change | What shifts | The dollar |
|---|---|---|
| Foreigners like US goods more | demand **right** | appreciates |
| Foreign incomes **rise** | demand **right** | appreciates |
| Americans like foreign goods more | supply **right** | depreciates |
| US incomes **rise** | supply **right** | depreciates |
| The US price level **rises** faster than others | demand **left**, supply **right** | depreciates |
| The US puts a **tariff or quota** on foreign goods | supply **left** | appreciates |

### The two that surprise people
**Higher US incomes weaken the dollar.** Richer Americans buy more of everything, including imports. To pay for them, they supply more dollars.

**A US tariff strengthens the dollar.** Americans buy fewer imports, so they supply fewer dollars. A stronger dollar then makes US exports more expensive, which takes back part of the gain in net exports.

### When both curves shift
If US prices rise, demand falls **and** supply rises. Both push the exchange rate **down**, so the dollar surely depreciates. But the **quantity** of dollars traded can't be known without the sizes.`
        + '\n\n' + steps({
          title: 'Free response style: incomes in Mexico rise. Show the effect in the market for US dollars.',
          steps: [
            { title: 'Who buys more?', body: 'Mexicans buy more goods, and some of them are US exports.' },
            { title: 'Which curve?', body: 'They need more dollars, so the **demand** for dollars shifts **right**.' },
            { title: 'Label the graph', body: 'Vertical axis: pesos per dollar. Horizontal axis: quantity of dollars. Draw $D_1$, $D_2$ and $S$.' },
            { title: 'Read the result', body: 'The rate rises, so the dollar **appreciates** and the peso **depreciates**.' },
          ],
          answer: 'Demand for the dollar increases, and the dollar appreciates against the peso. In the market for pesos, the supply of pesos increases.',
        })
        + String.raw`

### Try it
Test the tariff, and check that the euro market agrees.`,
      blocks: [
        sim('forex-lab', { preset: 'trade', event: 'tariff' }),
        sort('In the market for dollars, which curve shifts?', ['Demand right', 'Demand left', 'Supply right', 'Supply left'],
          ['US movies become popular in Europe.', 'Demand right', 'Europeans need more dollars.'],
          ['Americans start to travel abroad more.', 'Supply right', 'They trade more dollars for other currencies.'],
          ['A recession begins in Europe.', 'Demand left', 'Lower incomes mean fewer US goods bought.'],
          ['The US sets a quota on imported steel.', 'Supply left', 'Americans buy fewer imports, so they supply fewer dollars.'],
          ['US incomes grow quickly.', 'Supply right', 'Americans buy more imports.'],
          ['Europe puts a tariff on US cars.', 'Demand left', 'Europeans buy fewer US cars.']),
      ],
      precheck: ask('Incomes in the US rise. What happens to the dollar?',
        ['It depreciates, because Americans buy more imports', 'The supply of dollars shifts right.'],
        ['It appreciates, because the country is richer', 'Being richer means buying more imports, which takes more foreign currency.'],
        ['It appreciates, because the demand for dollars rises', 'Foreigners’ incomes didn’t change, so demand doesn’t shift.'],
        ['Nothing happens', 'Imports depend on income.']),
      checkpoints: [
        ask('The US puts a tariff on goods from Europe. What happens in the market for euros?',
          ['The demand for euros falls, and the euro depreciates', 'Americans need fewer euros.'],
          ['The supply of euros falls, and the euro appreciates', 'Europeans supply euros, and their purchases didn’t change.'],
          ['The demand for euros rises, and the euro appreciates', 'A tariff lowers imports, so fewer euros are needed.'],
          ['The supply of euros rises, and the euro depreciates', 'The direction is right, but the wrong curve shifts.']),
        ask('Prices in Japan rise much faster than prices in the US. What happens to the yen?',
          ['It depreciates, because Japanese goods become relatively expensive', 'Demand for yen falls, and the supply of yen rises.'],
          ['It appreciates, because prices are higher', 'Higher prices make foreigners buy less.'],
          ['It appreciates, because the supply of yen falls', 'Japanese shoppers buy more abroad, so the supply of yen rises.'],
          ['It can’t be determined', 'Both shifts push the yen down. Only the quantity is uncertain.']),
      ],
      revisit: 'Foreigners want more from us: demand right, appreciates. We want more from them: supply right, depreciates. Higher US income weakens the dollar. A US tariff or quota lowers the supply of dollars, so the dollar appreciates. Higher US prices shift both curves, and the dollar depreciates.',
    },
    {
      id: '6.4b', ced: 'MKT-5.E.2–3', title: 'Policy and the Exchange Rate', minutes: 8,
      summary: 'Fiscal and monetary policy change interest rates, incomes and prices. Higher real interest rates attract savers and make the currency appreciate.',
      body: String.raw`### Interest rates move currencies
Savers look for the best return. If the **US real interest rate rises** compared with other countries:
- foreigners want more US bonds: **demand** for dollars shifts **right**;
- Americans buy fewer foreign bonds: **supply** of dollars shifts **left**.

Both make the dollar **appreciate**.

### Monetary policy
| Policy | Interest rate | Currency |
|---|---|---|
| **Expansionary**: buy bonds, or cut the policy rate | falls | **depreciates** |
| **Contractionary**: sell bonds, or raise the policy rate | rises | **appreciates** |

This **helps** the policy work. Expansionary policy weakens the currency, so net exports rise and add to AD.

### Fiscal policy
| Policy | Real interest rate | Currency, through interest rates |
|---|---|---|
| **Expansionary**: deficit spending or tax cuts | rises | **appreciates** |
| **Contractionary** | falls | **depreciates** |

This works **against** the policy. A stronger currency lowers net exports, so part of the increase in AD is lost.

### Be careful with fiscal policy
Expansionary fiscal policy also raises **income** and the **price level**. Both raise imports, which pushes the currency **down**. So read the question. If it mentions **interest rates or capital flows**, use the interest rate. If it mentions **income or prices**, use imports.

### Write the whole chain
A free response question gives points for the steps, not only for the end.`
        + '\n\n' + steps({
          title: 'Free response style: the US central bank sells bonds. What happens to the dollar against the yen?',
          steps: [
            { title: 'Money market', body: 'The money supply falls, so the nominal interest rate **rises**.' },
            { title: 'Real interest rate', body: 'With expected inflation unchanged, the **real** interest rate rises too.' },
            { title: 'Savers react', body: 'Japanese savers want more US bonds, so the demand for dollars **rises**. Americans buy fewer Japanese bonds, so the supply of dollars **falls**.' },
            { title: 'Exchange rate', body: 'The dollar **appreciates**, and the yen **depreciates**.' },
          ],
          answer: 'Sell bonds → higher interest rate → financial capital flows in → more demand for dollars → the dollar appreciates.',
        })
        + String.raw`

### Try it
Compare "buys bonds" with "borrows more." Which one weakens the dollar, and why?`,
      blocks: [
        sim('forex-lab', { preset: 'policy', event: 'rateUp' }),
        plot('The US central bank cuts its policy rate',
          'US interest rates fall',
          'Savers look for higher returns abroad',
          'The supply of dollars rises, and the demand for them falls',
          'The dollar depreciates',
          'US net exports rise'),
        sort('Through interest rates, what happens to the dollar?', ['Appreciates', 'Depreciates'],
          ['The US central bank raises its policy rate.', 'Appreciates', 'US bonds pay more, so savers want dollars.'],
          ['The US government borrows much more.', 'Appreciates', 'Borrowing raises the real interest rate.'],
          ['The US central bank buys bonds.', 'Depreciates', 'Interest rates fall.'],
          ['The European central bank raises its rates.', 'Depreciates', 'Savers move to euro bonds, so they supply dollars.'],
          ['The US government cuts its deficit.', 'Depreciates', 'Less borrowing lowers the real interest rate.']),
      ],
      precheck: ask('The central bank raises interest rates. What happens to the country’s currency?',
        ['It appreciates, because foreign savers want its bonds', 'Demand for the currency rises.'],
        ['It depreciates, because borrowing costs more', 'Savers care about the return, and it went up.'],
        ['It depreciates, because the money supply rises', 'Raising rates is contractionary.'],
        ['It doesn’t change', 'Interest rates move financial capital.']),
      checkpoints: [
        ask('Expansionary monetary policy is used in a recession. How does the exchange rate affect the result?',
          ['The currency depreciates, net exports rise, and AD rises more', 'The exchange rate helps the policy.'],
          ['The currency appreciates, net exports fall, and AD rises less', 'That happens with expansionary fiscal policy, through interest rates.'],
          ['The currency depreciates, net exports fall, and AD rises less', 'A weaker currency raises net exports.'],
          ['The currency appreciates, net exports rise, and AD rises more', 'Lower interest rates make the currency depreciate.']),
        ask('A government raises spending and borrows to pay for it. Considering only interest rates, what happens?',
          ['The real interest rate rises, and the currency appreciates', 'More borrowing raises the demand for loanable funds.'],
          ['The real interest rate falls, and the currency depreciates', 'Borrowing raises the rate.'],
          ['The real interest rate rises, and the currency depreciates', 'Higher rates attract foreign savers.'],
          ['The real interest rate falls, and the currency appreciates', 'Both parts are the wrong way around.']),
      ],
      revisit: 'Higher real interest rate: demand for the currency rises, supply falls, and it appreciates. Monetary expansion: rates fall, and the currency depreciates, which helps AD. Fiscal expansion: rates rise, and the currency appreciates, which takes away part of AD. Write every step of the chain.',
    },
    {
      id: '6.5', ced: 'MKT-5.F', title: 'Exchange Rates and Net Exports', minutes: 7,
      summary: 'A stronger currency makes exports expensive and imports cheap, so net exports and aggregate demand fall. A weaker one does the opposite.',
      body: String.raw`### Follow the prices
| The currency | Exports | Imports | Net exports | AD |
|---|---|---|---|---|
| **appreciates** | cost foreigners **more**: fall | cost us **less**: rise | **fall** | shifts **left** |
| **depreciates** | cost foreigners **less**: rise | cost us **more**: fall | **rise** | shifts **right** |

"Strong" sounds good, but a strong dollar **hurts** US exporters. It helps travelers and people who buy imports.

### On to the AD–AS graph
Net exports are part of AD: $C + I + G + NX$. In the short run:
- **Appreciation:** AD shifts left. Real output, employment and the price level **fall**.
- **Depreciation:** AD shifts right. Real output, employment and the price level **rise**.

### Cause or result?
These two sentences are both true, so watch the order:
- Foreigners want more US goods, **so** the dollar appreciates.
- The dollar appreciates, **so** foreigners buy fewer US goods.

The first is a **shift** that changes the rate. The second is the **effect** of the new rate. The exam often asks about one after the other.`
        + '\n\n' + steps({
          title: 'US net exports fall by \\$30 billion, and the MPC is 0.75. Find the largest possible change in real GDP.',
          steps: [
            { title: 'Direction', body: 'Lower net exports shift AD **left**, so real GDP falls.' },
            { title: 'Multiplier', body: '$1 \\div (1 - 0.75) = 4$' },
            { title: 'Total change', body: '$4 \\cdot (-30) = -120$ billion dollars' },
          ],
          answer: 'Real GDP falls by at most \\$120 billion. Net exports use the same multiplier as investment and government spending.',
        })
        + String.raw`

### Try it
Find the rate where US net exports are +\$120 billion. Is the dollar strong or weak there?`,
      blocks: [
        sim('currency-lab'),
        sort('The euro appreciates against the dollar. Who is better off?', ['Better off', 'Worse off'],
          ['A US farmer who sells to Europe', 'Better off', 'US goods are now cheaper for Europeans.'],
          ['A French family on vacation in Florida', 'Better off', 'Their euros buy more dollars.'],
          ['A German car company that sells in the US', 'Worse off', 'Its cars now cost Americans more.'],
          ['An American student who pays rent in Madrid', 'Worse off', 'Each euro of rent costs more dollars.'],
          ['A US store that buys Italian shoes', 'Worse off', 'Imports from Europe cost more dollars.']),
      ],
      precheck: ask('The dollar depreciates. What happens to US net exports?',
        ['They rise, because US goods are cheaper abroad and imports cost more', 'Exports rise, and imports fall.'],
        ['They fall, because the dollar is weak', 'A weak dollar makes US goods a bargain for foreigners.'],
        ['They fall, because imports get cheaper', 'Imports get more expensive.'],
        ['They don’t change', 'Exchange rates change the prices that buyers pay.']),
      checkpoints: [
        ask('A country’s currency appreciates. What happens in the short run to its real output and price level?',
          ['Both fall', 'Net exports fall, so AD shifts left.'],
          ['Both rise', 'That happens when the currency depreciates.'],
          ['Output falls, and the price level rises', 'That is a shift of SRAS to the left.'],
          ['Output rises, and the price level falls', 'That is a shift of SRAS to the right.']),
        ask('Which policy could raise a country’s net exports by changing its exchange rate?',
          ['The central bank lowers interest rates', 'The currency depreciates, so exports become cheaper.'],
          ['The central bank raises interest rates', 'The currency would appreciate.'],
          ['The government borrows more', 'Higher interest rates would make the currency appreciate.'],
          ['Foreign central banks lower their rates', 'Savers would move here, and the currency would appreciate.']),
      ],
      revisit: 'Appreciates: exports fall, imports rise, net exports fall, AD shifts left. Depreciates: exports rise, imports fall, net exports rise, AD shifts right. Strong currency: good for travelers and importers, bad for exporters. A change in net exports uses the spending multiplier.',
    },
    {
      id: '6.6', ced: 'MKT-5.G', title: 'Real Interest Rates and Capital Flows', minutes: 9,
      summary: 'Financial capital flows to the country with the higher real interest rate. It adds to loanable funds there and makes the currency appreciate.',
      body: String.raw`### Money goes where it earns more
In an open economy, savers can lend at home or abroad. **Financial capital flows toward the country with the higher real interest rate.**

Use the **real** rate, not the nominal one:

$$\text{real} = \text{nominal} - \text{expected inflation}$$

### Three markets, one flow
Suppose country A has a higher real interest rate than country B. Capital flows from B to A.

| Market | Country A | Country B |
|---|---|---|
| **Loanable funds** | supply shifts **right**, so the real rate falls | supply shifts **left**, so the real rate rises |
| **Foreign exchange** | the currency **appreciates** | the currency **depreciates** |
| **Net exports** | **fall** | **rise** |
| **CFA** | toward **surplus** | toward **deficit** |

The two interest rates move **closer together**. The flow slows down as the difference shrinks.

### It all fits together
Country A gets an inflow of financial capital, so its CFA moves toward **surplus**. Its stronger currency lowers net exports, so its CA moves toward **deficit**. And CA + CFA is still **zero**, as in Topic 6.1.

### The central bank's part
In the short run, a central bank can change the interest rate. So it can also change **net capital inflows**: higher rates bring capital in, and lower rates send it out.`
        + '\n\n' + steps({
          title: 'Country A pays 6% with 4% expected inflation. Country B pays 4% with 1% expected inflation. Where does capital flow?',
          steps: [
            { title: 'Real rate in A', body: '$6\\% - 4\\% = 2\\%$' },
            { title: 'Real rate in B', body: '$4\\% - 1\\% = 3\\%$' },
            { title: 'Direction', body: 'B has the higher **real** rate, so capital flows from A to **B**, even though A’s nominal rate is higher.' },
            { title: 'Effects in B', body: 'More loanable funds, a lower real rate than before, a stronger currency and lower net exports.' },
          ],
          answer: 'Capital flows to B. Compare real rates, because inflation takes away part of the return.',
        })
        + String.raw`

### Try it
Show the inflow, then the outflow. For each one, say what happens to investment.`,
      blocks: [
        sim('interest-lab', { market: 'funds', event: 'inflow' }),
        plot('Real interest rates rise in Canada',
          'Savers in other countries want Canadian bonds',
          'The demand for Canadian dollars rises',
          'The Canadian dollar appreciates',
          'Canadian goods cost foreigners more',
          'Canada’s net exports fall'),
        sort('Capital flows from country B to country A. Where does it happen?', ['Country A', 'Country B'],
          ['The supply of loanable funds rises.', 'Country A', 'Foreign savers now lend there.'],
          ['The currency depreciates.', 'Country B', 'Its savers sell the currency to buy A’s.'],
          ['Net exports rise.', 'Country B', 'Its weaker currency makes its goods cheaper.'],
          ['The capital and financial account moves toward surplus.', 'Country A', 'Financial capital flows in.'],
          ['The real interest rate rises.', 'Country B', 'Fewer funds are left to lend at home.'],
          ['Private investment rises.', 'Country A', 'More loanable funds lower the real interest rate.']),
      ],
      precheck: ask('The real interest rate is 4% in Chile and 2% in Peru. Where does financial capital flow?',
        ['From Peru to Chile', 'Savers want the higher real return.'],
        ['From Chile to Peru', 'Savers don’t look for the lower return.'],
        ['Nowhere, since both rates are positive', 'The difference is what matters.'],
        ['It depends only on the exchange rate', 'The difference in real rates moves the capital, and the exchange rate follows.']),
      checkpoints: [
        ask('Foreign capital flows into a country. What happens in its loanable funds market?',
          ['Supply shifts right, and the real interest rate falls', 'There are more funds to lend.'],
          ['Supply shifts left, and the real interest rate rises', 'That happens in the country that the capital leaves.'],
          ['Demand shifts right, and the real interest rate rises', 'Foreign savers are lenders, not borrowers.'],
          ['Demand shifts left, and the real interest rate falls', 'The rate falls, but because supply rises.']),
        ask('The central bank of country X raises interest rates. What happens to X’s accounts?',
          ['The CFA moves toward surplus, and the CA moves toward deficit', 'Capital flows in, and the stronger currency lowers net exports.'],
          ['The CFA moves toward deficit, and the CA moves toward surplus', 'That happens when rates fall.'],
          ['Both move toward surplus', 'They must add up to zero.'],
          ['Neither changes', 'Interest rates move financial capital.']),
        ask('Country M has a 9% nominal rate and 7% expected inflation. Country N has a 5% nominal rate and 2% expected inflation. Which is true?',
          ['Capital flows to N, and N’s currency appreciates', 'N’s real rate is 3%, and M’s is 2%.'],
          ['Capital flows to M, and M’s currency appreciates', 'That compares nominal rates.'],
          ['Capital flows to N, and N’s currency depreciates', 'More people want N’s currency, so it appreciates.'],
          ['Capital flows to M, and N’s net exports fall', 'M’s real rate is lower.']),
      ],
      revisit: 'Capital flows to the higher real interest rate. There: loanable funds supply shifts right, the real rate falls, the currency appreciates, net exports fall, and the CFA moves toward surplus. The other country sees the opposite. Compare real rates: nominal minus expected inflation.',
    },
  ],
};

export default pack;
