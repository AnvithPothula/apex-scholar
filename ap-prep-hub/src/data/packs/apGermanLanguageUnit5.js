/**
 * AP German Language and Culture Unit 5: Contemporary Life — study pack.
 *
 * Written against the AP German Language and Culture CED effective Fall 2026 (Unit 5: 1.C.2, 1.C.3 and the 2.A–3.A objectives it lists,
 * and the Project Presentation and Project Q&A scoring guidelines). Essential questions and contexts follow the CED's
 * German wording. The interview, the chart and the recipe are original practice material, and all their numbers are made up.
 * The quotations are from Johann Peter Hebel, „Kannitverstan“ (1808, public domain), in modern spelling.
 * The textbook map lists no McCreary book for this course.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const pack = {
  "slug": "ap-german-language-and-culture/unit-5",
  "subject": "AP German Language and Culture",
  "unit": "Unit 5: Contemporary Life",
  "examWeight": "no unit weighting (the course project counts for 35% of the score)",
  "intro": "Daily life in German-speaking communities: work, food, free time and travel. The skills for this unit are drawing conclusions, understanding what an interview, a chart, a recipe and a literary text suggest without saying it, and speaking about your own project.",
  "sections": [
    {
      "id": "Theme",
      "ced": "Unit 5 overview, 3.A.2, 3.A.3",
      "title": "Contemporary Life: The Theme",
      "minutes": 8,
      "summary": "Unit 5 is about ordinary days: how people work, eat, rest and travel, and what these habits say about their values. Good examples are apprenticeships, sports clubs, the Viennese coffeehouse and the quiet Sunday.",
      "body": "### Essential questions\n- **Wie hat sich das alltägliche Leben in den letzten 20 Jahren verändert?** (How has daily life changed?)\n- **Welchen Einfluss haben kulturelle Werte und Traditionen auf das alltägliche Leben?** (What do values and traditions do to it?)\n- **Was beeinflusst, was uns im heutigen Leben wichtig ist?** (What shapes our idea of what matters?)\n\n### Recommended contexts\n| Context | German |\n| --- | --- |\n| Education and career | Bildung und Karriere |\n| Entertainment and media | Unterhaltung und Medien |\n| Food and health | Ernährung und Gesundheit |\n| Pop culture | Popkultur |\n| Sports and leisure | Sport und Freizeit |\n| Travel and tourism | Reisen und Tourismus |\n\n### Everyday life, four examples\n- **Die duale Ausbildung.** Young people learn a job in a company **and** at a vocational school at the same time. In 2026, Germany had 324 recognized training occupations. A university degree isn’t the only respected way.\n- **Der Verein.** Germany has about 86,000 sports clubs. Most of the work is done by members, without pay (*ehrenamtlich*).\n- **Das Wiener Kaffeehaus.** It has been on Austria’s national list of intangible heritage since 2011. You can sit for hours over one cup, read the newspaper and meet friends.\n- **Die Sonntagsruhe.** On Sundays most shops in Germany and Austria are closed, and loud work is not allowed. The day belongs to rest and family.\n\n### Compare and reflect\nIn this unit you go one step further than *product, practice, perspective*. You **compare** two communities, and you say **why it matters** to the people there.\n\n```apex-steps\n{\"title\":\"Vergleich: Sport im Verein und Sport an deiner Schule\",\"steps\":[{\"title\":\"Name the practice\",\"body\":\"*In Deutschland treiben viele Jugendliche in einem Verein Sport.*\"},{\"title\":\"Compare with an example\",\"body\":\"*Bei uns gehört die Mannschaft dagegen zur Schule, und nach dem Abschluss ist oft Schluss.*\"},{\"title\":\"Name the values\",\"body\":\"*Im Verein zählt die Gemeinschaft aller Altersgruppen. Bei uns zählt vor allem der Stolz auf die eigene Schule.*\"},{\"title\":\"Say why it matters\",\"body\":\"*Das ist wichtig, weil im Verein Zwölfjährige und Siebzigjährige einander kennen.*\"}],\"answer\":\"Two communities, one example from each, the value behind each one, and a reason why it matters.\"}\n```",
      "blocks": [
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "Beschreibt, vergleicht oder reflektiert der Satz?",
            "buckets": [
              "Describes",
              "Compares",
              "Reflects"
            ],
            "items": [
              {
                "label": "Am Sonntag sind die meisten Geschäfte zu.",
                "bucket": 0,
                "why": "It tells how things are."
              },
              {
                "label": "In Deutschland beginnt die Schule früher als bei uns.",
                "bucket": 1,
                "why": "It puts two communities side by side."
              },
              {
                "label": "Der ruhige Sonntag zeigt, dass Zeit mehr wert ist als Einkaufen.",
                "bucket": 2,
                "why": "It explains what the practice means."
              },
              {
                "label": "Im Kaffeehaus liegen Zeitungen auf dem Tisch.",
                "bucket": 0,
                "why": "It describes a place."
              },
              {
                "label": "Im Gegensatz zu meiner Stadt gibt es dort keine offenen Supermärkte.",
                "bucket": 1,
                "why": "*Im Gegensatz zu* opens a comparison."
              },
              {
                "label": "Das Ehrenamt ist wichtig, weil es Menschen das Gefühl gibt, gebraucht zu werden.",
                "bucket": 2,
                "why": "It says why it matters to people."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "Welcher Wert steckt hinter der Sonntagsruhe?",
        "choices": [
          "Zeit für Erholung und Familie",
          "Lust auf Einkaufen",
          "Freude am Lärm",
          "Angst vor der Arbeit"
        ],
        "answer": 0,
        "explanations": [
          "Correct. Shops are closed and it is quiet, so people can rest.",
          "Incorrect. The shops are closed.",
          "Incorrect. It is the opposite.",
          "Incorrect. People work on the other days."
        ]
      },
      "checkpoints": [
        {
          "question": "Welcher Satz vergleicht zwei Gemeinschaften?",
          "choices": [
            "In Deutschland spielt man im Verein, bei uns in der Schulmannschaft.",
            "Der Verein hat 300 Mitglieder.",
            "Der Verein ist toll.",
            "Viele Jugendliche spielen Handball."
          ],
          "answer": 0,
          "explanations": [
            "Correct. It gives an example from each place.",
            "Incorrect. This is a fact about one club.",
            "Incorrect. This is an opinion about one club.",
            "Incorrect. This describes one habit."
          ]
        },
        {
          "question": "Welcher Satz reflektiert die Bedeutung einer Praxis?",
          "choices": [
            "Der Verein verbindet Menschen, die sich sonst nie treffen würden.",
            "Das Training beginnt um 18 Uhr.",
            "Man muss Sportschuhe mitbringen.",
            "Man trainiert zweimal pro Woche."
          ],
          "answer": 0,
          "explanations": [
            "Correct. It says what the practice does for people.",
            "Incorrect. This is a detail.",
            "Incorrect. This is an instruction.",
            "Incorrect. This describes the training."
          ]
        }
      ],
      "revisit": "Describe, then compare (*dagegen*, *im Gegensatz zu*), then reflect (*das ist wichtig, weil…*). Verein: unpaid work and all ages together. Sonntagsruhe: rest has value. Ausbildung: company and school at once."
    },
    {
      "id": "Vocabulary",
      "ced": "2.A.2, 2.A.3",
      "title": "Words and Idioms for Daily Life",
      "minutes": 8,
      "summary": "Variety earns points: the top score for language asks for a wide range of words and expressions that fit the culture. Learn words in groups, and learn a few idioms that you can use in almost any conversation about daily life.",
      "body": "### Daily life\n| German | English |\n| --- | --- |\n| die Freizeit | free time |\n| der Alltag | daily life |\n| der Stundenplan | class schedule |\n| das Gehalt | salary |\n| die Ausbildung | apprenticeship; training |\n| das Praktikum | internship |\n| das Wohlbefinden | well-being |\n| selbst gemacht | homemade |\n| der Feierabend | the time after work |\n| die Serie | TV series |\n| die Unterkunft | place to stay |\n| sich erholen | to rest, recover |\n\n### Four idioms\n- **zwei Fliegen mit einer Klappe schlagen**: to get two things done at once. *Ich fahre mit dem Rad zur Arbeit und schlage zwei Fliegen mit einer Klappe.*\n- **alle Hände voll zu tun haben**: to be very busy. *Vor dem Fest haben wir alle Hände voll zu tun.*\n- **auf den Punkt kommen**: to get to the point. *Ich komme auf den Punkt: Wir brauchen mehr Pausen.*\n- **mit anpacken**: to lend a hand. *Beim Vereinsfest packen alle mit an.*\n\nUse an idiom **once**, where it fits. Three in one answer sound memorized.\n\n### False friends\n- ***bekommen***: to get. “To become” is *werden*\n- ***das Gymnasium***: a school that prepares for university. A gym is *das Fitnessstudio*\n- ***der Chef***: the boss. A chef is *der Koch*\n- ***eventuell***: possibly. “Eventually” is *schließlich*\n\n### Say it better\n```apex-steps\n{\"title\":\"Besser gesagt: „Die Leute arbeiten viel und haben keine Zeit.“\",\"steps\":[{\"title\":\"A more exact word\",\"body\":\"*Die Leute* → *viele junge Menschen, die gerade ihre Ausbildung beendet haben*\"},{\"title\":\"A richer structure\",\"body\":\"*arbeiten viel und…* → *arbeiten so viel, dass…*, with the verb at the end\"},{\"title\":\"An expression that fits\",\"body\":\"*haben keine Zeit* → *kaum noch Zeit finden, sich zu erholen*\"}],\"answer\":\"Viele junge Menschen, die gerade ihre Ausbildung beendet haben, arbeiten so viel, dass sie kaum noch Zeit finden, sich zu erholen.\"}\n```",
      "blocks": [
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "die Freizeit",
              "back": "free time"
            },
            {
              "front": "der Alltag",
              "back": "daily life"
            },
            {
              "front": "der Stundenplan",
              "back": "class schedule"
            },
            {
              "front": "das Gehalt",
              "back": "salary"
            },
            {
              "front": "die Ausbildung",
              "back": "apprenticeship; training"
            },
            {
              "front": "das Praktikum",
              "back": "internship"
            },
            {
              "front": "das Wohlbefinden",
              "back": "well-being"
            },
            {
              "front": "selbst gemacht",
              "back": "homemade"
            },
            {
              "front": "der Feierabend",
              "back": "the time after work"
            },
            {
              "front": "die Serie",
              "back": "TV series"
            },
            {
              "front": "die Unterkunft",
              "back": "place to stay"
            },
            {
              "front": "sich erholen",
              "back": "to rest, recover"
            },
            {
              "front": "zwei Fliegen mit einer Klappe schlagen",
              "back": "to get two things done at once"
            },
            {
              "front": "alle Hände voll zu tun haben",
              "back": "to be very busy"
            },
            {
              "front": "auf den Punkt kommen",
              "back": "to get to the point"
            },
            {
              "front": "mit anpacken",
              "back": "to lend a hand"
            }
          ]
        },
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "Zu welcher Gruppe gehört das Wort?",
            "buckets": [
              "Arbeit und Schule",
              "Freizeit und Reisen",
              "Gesundheit"
            ],
            "items": [
              {
                "label": "das Gehalt",
                "bucket": 0,
                "why": "The money you earn."
              },
              {
                "label": "die Unterkunft",
                "bucket": 1,
                "why": "A place to stay on a trip."
              },
              {
                "label": "das Wohlbefinden",
                "bucket": 2,
                "why": "Feeling well."
              },
              {
                "label": "das Praktikum",
                "bucket": 0,
                "why": "An internship."
              },
              {
                "label": "die gesunde Ernährung",
                "bucket": 2,
                "why": "Eating well."
              },
              {
                "label": "die Serie",
                "bucket": 1,
                "why": "Something you watch in your free time."
              },
              {
                "label": "die Ausbildung",
                "bucket": 0,
                "why": "Training for a job."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "Was bedeutet „Sie bekommt ein gutes Gehalt“?",
        "choices": [
          "Sie verdient gut.",
          "Sie wird eine gute Chefin.",
          "Sie arbeitet in einem Fitnessstudio.",
          "Sie sucht eine Unterkunft."
        ],
        "answer": 0,
        "explanations": [
          "Correct. *Bekommen* means “to get.”",
          "Incorrect. “To become” is *werden*. It is a false friend.",
          "Incorrect. The sentence is about money.",
          "Incorrect. That is a place to stay."
        ]
      },
      "checkpoints": [
        {
          "question": "In welchem Satz passt die Redewendung?",
          "choices": [
            "Ich gehe zu Fuß zur Arbeit und schlage zwei Fliegen mit einer Klappe: Ich spare Geld und bleibe fit.",
            "Ich schlage zwei Fliegen mit einer Klappe, weil ich Hunger habe.",
            "Ich komme auf den Punkt, um Brot zu kaufen.",
            "Im Urlaub habe ich alle Hände voll zu tun und schlafe den ganzen Tag."
          ],
          "answer": 0,
          "explanations": [
            "Correct. It names the two things that are done at once.",
            "Incorrect. There is only one thing, so the idiom doesn’t fit.",
            "Incorrect. *Auf den Punkt kommen* means to get to the point.",
            "Incorrect. It means to be very busy, so it doesn’t go with sleeping."
          ]
        },
        {
          "question": "Was ist genauer als „Junge Leute haben Probleme mit Geld“?",
          "choices": [
            "Viele Auszubildende können sich von ihrem Gehalt keine eigene Wohnung leisten.",
            "Junge Leute haben schlechte Sachen.",
            "Die Leute haben Probleme und Probleme.",
            "Geld ist ein großes Problem für Leute."
          ],
          "answer": 0,
          "explanations": [
            "Correct. It says who, what problem and with what result.",
            "Incorrect. *Sachen* is vague.",
            "Incorrect. It repeats the same word.",
            "Incorrect. It is no more exact than the first sentence."
          ]
        }
      ],
      "revisit": "Swap vague words (*Leute*, *Sachen*, *gut*) for exact ones (*Auszubildende*, *der Stundenplan*, *gesund*). One idiom, in the right place. *Bekommen* = get, *Gymnasium* = a school, *Chef* = boss."
    },
    {
      "id": "Interview",
      "ced": "1.C.2, 1.C.3",
      "title": "Interview: What Isn’t Said",
      "minutes": 9,
      "summary": "People often don’t say the important thing. They make a joke, change the subject or give an example, and expect you to understand. An inference is a conclusion that the text supports but doesn’t state. If you can’t point to the words behind it, it is a guess.",
      "body": "### Three kinds of statement\n- **Said**: the words are there.\n- **Implied**: the words lead you to it. You can show which ones.\n- **Not supported**: it may be true, but nothing in the text shows it. Many wrong answers are of this kind.\n\n### Signals\n| German | What it may mean |\n| --- | --- |\n| Sagen wir es so: … | A polite way to say something unpleasant |\n| Das kommt darauf an. | Not a full yes |\n| Nicht schlecht. | Often real praise |\n| Mal sehen. | Probably not |\n| Another question as an answer | The person avoids the topic |\n\n### Who is speaking?\nRead the short introduction **before** you listen. It tells you who the speakers are. Then listen for who **asks** and who **answers**: the opinion is almost always in the answers. In this interview, a journalist talks with the owner of a restaurant.\n\n### From words to conclusion\n```apex-steps\n{\"title\":\"„Wenn Sie an einem Samstag einen Tisch möchten, rufen Sie mich drei Wochen vorher an.“\",\"steps\":[{\"title\":\"What is said?\",\"body\":\"You have to call three weeks before a Saturday.\"},{\"title\":\"When is this necessary?\",\"body\":\"Only if the tables are always taken.\"},{\"title\":\"Conclusion\",\"body\":\"The restaurant is full on Saturdays, so business is good.\"},{\"title\":\"Check\",\"body\":\"Which words show it? *Drei Wochen vorher*. Does anything in the text go against it? No.\"}],\"answer\":\"The owner never says “we are successful,” but the words support it.\"}\n```",
      "blocks": [
        {
          "type": "sim",
          "sim": "listen-lab",
          "props": {
            "preset": "de-life"
          }
        },
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "Steht es im Text, folgt es daraus, oder weiß man es nicht?",
            "buckets": [
              "Said",
              "Implied",
              "Not supported"
            ],
            "items": [
              {
                "label": "Die Idee kam von der Großmutter.",
                "bucket": 0,
                "why": "It is said directly."
              },
              {
                "label": "In der ersten Woche kamen nur wenige Gäste.",
                "bucket": 1,
                "why": "Time to clean the kitchen means that there was little to cook."
              },
              {
                "label": "Das Essen schmeckt jetzt besser als früher.",
                "bucket": 2,
                "why": "Nobody talks about the food."
              },
              {
                "label": "Das Restaurant ist jetzt sehr beliebt.",
                "bucket": 1,
                "why": "People have to call three weeks ahead."
              },
              {
                "label": "Die Gäste legen ihr Handy in eine Kiste.",
                "bucket": 0,
                "why": "It is said at the start."
              },
              {
                "label": "Lena benutzt ihr Handy bei der Arbeit immer noch.",
                "bucket": 1,
                "why": "A simple question gets no clear answer."
              },
              {
                "label": "Die Großmutter wollte das Restaurant schließen.",
                "bucket": 2,
                "why": "The grandmother complained about silence, not about business."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "Was meint Lena mit „Ich hatte viel Zeit, die Küche zu putzen“?",
        "choices": [
          "Es kamen nur wenige Gäste",
          "Die Küche war sehr schmutzig",
          "Das Restaurant war geschlossen",
          "Ihre Großmutter kochte allein"
        ],
        "answer": 0,
        "explanations": [
          "Correct. A cook with nothing to cook has time to clean. It is a joking way to say that business was slow.",
          "Incorrect. The answer is about time, not about dirt.",
          "Incorrect. The restaurant was open. The new rule was for the guests.",
          "Incorrect. Nobody says who was cooking."
        ]
      },
      "checkpoints": [
        {
          "question": "Warum wollte die Großmutter eine Kiste?",
          "choices": [
            "Weil die Gäste auf ihr Handy schauten, statt zu reden",
            "Weil Handys gestohlen wurden",
            "Weil zu viele Tische besetzt waren",
            "Weil die Gäste ihr Essen fotografierten"
          ],
          "answer": 0,
          "explanations": [
            "Correct. The tables were full, but nobody was talking. The box is for phones, so phones were the reason for the silence.",
            "Incorrect. Nobody mentions thieves.",
            "Incorrect. Full tables weren’t the problem.",
            "Incorrect. Photos aren’t mentioned."
          ]
        },
        {
          "question": "Was kann man aus Lenas letzter Antwort schließen?",
          "choices": [
            "Sie legt ihr Handy nicht immer in die Kiste",
            "Sie hat kein Handy",
            "Sie versteht sich nicht mit ihrer Großmutter",
            "Die Großmutter kommt nicht mehr ins Restaurant"
          ],
          "answer": 0,
          "explanations": [
            "Correct. A clear “yes” would be easy. The answer avoids the question, and the grandmother has to ask every day.",
            "Incorrect. Then there would be nothing to ask about.",
            "Incorrect. A joke about a daily question isn’t a quarrel.",
            "Incorrect. The story doesn’t say this."
          ]
        }
      ],
      "revisit": "Said, implied or not supported? Point to the words. *Viel Zeit, die Küche zu putzen* = few guests. *Drei Wochen vorher* = always full. A question instead of an answer often hides a *nein*."
    },
    {
      "id": "Data",
      "ced": "1.C.2",
      "title": "Audio and Chart: How Far Can You Go?",
      "minutes": 9,
      "summary": "A speaker says “three out of four” and the chart shows 75%. First match the words to the numbers. Then ask what you may conclude. A chart shows how many, but it almost never shows why, and it speaks only about the people who were asked.",
      "body": "### Number words\n| German | Meaning |\n| --- | --- |\n| drei von vier | three out of four |\n| ein Viertel | a quarter |\n| doppelt so viele | twice as many (as the group before) |\n| zehn Prozentpunkte hinter | ten points behind |\n| jeder Zehnte | one in ten |\n| zwei von fünf | two out of five |\n| fast ein Drittel | almost a third |\n| halb so viele wie | half as many as |\n| die Übrigen | everyone else, so the bars add up to 100 |\n\n### One or two words per point\nWhile you listen, don’t write sentences. Write **one or two words** and a number for each main point.\n\n### Three steps up, and one too many\nThe chart says that 10% read a printed newspaper.\n\n1. **Read**: one in ten reads a printed newspaper.\n2. **Compare**: that is far fewer than the 75% who see their friends.\n3. **Conclude**: on a free Saturday, being with friends matters more to these young people than news on paper.\n4. **Too far**: “Young people don’t read.” The chart didn’t ask about books or phones.\n\n### Say it carefully\n| German | Use it for |\n| --- | --- |\n| Die meisten der Befragten… | only the people who were asked |\n| Es scheint, dass… / vermutlich | a conclusion that isn’t certain |\n| Die Zahlen deuten darauf hin, dass… | an inference from numbers |\n| Die Grafik erklärt nicht, warum… | a limit of the source |\n| während | a comparison, verb at the end |\n\n(The numbers in this lesson were made up for practice.)",
      "blocks": [
        {
          "type": "sim",
          "sim": "chart-match-lab",
          "props": {
            "preset": "de"
          }
        }
      ],
      "precheck": {
        "question": "Welcher Ausdruck passt zu 40 Prozent?",
        "choices": [
          "Zwei von fünf",
          "Jeder Vierte",
          "Fast ein Drittel",
          "Die Hälfte"
        ],
        "answer": 0,
        "explanations": [
          "Correct. 2 ÷ 5 = 0.4.",
          "Incorrect. That is 25%.",
          "Incorrect. That is a little under 33%.",
          "Incorrect. That is 50%."
        ]
      },
      "checkpoints": [
        {
          "question": "30 Prozent spielen ein Instrument, doppelt so viele machen Sport. Wie viele machen Sport?",
          "choices": [
            "60 Prozent",
            "15 Prozent",
            "32 Prozent",
            "90 Prozent"
          ],
          "answer": 0,
          "explanations": [
            "Correct. Twice as many: 2 × 30 = 60.",
            "Incorrect. That is half as many.",
            "Incorrect. That adds two points. “Twice” means times two.",
            "Incorrect. That is three times as many."
          ]
        },
        {
          "question": "Nur 10 Prozent lesen eine gedruckte Zeitung. Welcher Schluss ist erlaubt?",
          "choices": [
            "Wenige dieser Jugendlichen lesen die Zeitung auf Papier.",
            "Jugendliche lesen nicht.",
            "Jugendliche interessieren sich nicht für Nachrichten.",
            "Zeitungen sind zu teuer."
          ],
          "answer": 0,
          "explanations": [
            "Correct. It says what the number says: these young people, and printed newspapers.",
            "Incorrect. They may read books, or read on a screen.",
            "Incorrect. They may follow the news online.",
            "Incorrect. The chart shows what people do. It doesn’t say why."
          ]
        }
      ],
      "revisit": "*Drei von vier* = 75%, *doppelt so viele* = ×2, *halb so viele* = ÷2, *die Übrigen* = the rest. Read, compare, conclude, and stop there. The chart doesn’t say why: *Es scheint, dass…*, *Die Zahlen deuten darauf hin, dass…*"
    },
    {
      "id": "Recipe",
      "ced": "1.C.2, 1.C.3",
      "title": "Instructional Guidance: More Than a Recipe",
      "minutes": 8,
      "summary": "In the weeks before Christmas, many families bake cookies together. The recipe is easy. Listen for *bevor* and *erst, wenn*, and smile at the last sentence: it says a lot about cookies and people.",
      "body": "### Listen for the order\n| German | What comes first? |\n| --- | --- |\n| Bevor Sie den Teig ausrollen, stellen Sie ihn… | Cool first, then roll out |\n| in dieser Zeit | At the same time: the dough is in the fridge |\n| erst, wenn sie kalt sind | Not before they are cold |\n\n### New words\nYou will hear words that you don’t know. Use what is around them: what does the cook have in their hands, and what comes next?\n- ***kneten***: you do it with flour, butter and an egg until you have dough, so it means “to knead”\n- ***ausstechen***: children make stars out of flat dough, so it means “to cut out”\n- ***verzieren***: it comes at the very end, so it means “to decorate”\n\n### What the recipe tells you about people\nInstructions also carry values. Ask who the food is for, when it is made and who helps.\n\nThe children cut out the stars, so baking is something that the family does **together**. And the tin has to be **hidden**, or it will be empty by Sunday. In the four weeks of *Advent*, many families sit together on Sundays, light a candle and eat *Plätzchen*. Waiting is part of the *tradition*.",
      "blocks": [
        {
          "type": "sim",
          "sim": "listen-lab",
          "props": {
            "preset": "de-recipe"
          }
        },
        {
          "type": "sim",
          "sim": "timeline-order",
          "props": {
            "title": "In welcher Reihenfolge macht man das?",
            "hideYears": true,
            "instruction": "tap the steps in the order the baker does them",
            "events": [
              {
                "year": 1,
                "label": "Den Teig kneten"
              },
              {
                "year": 2,
                "label": "Den Teig kalt stellen"
              },
              {
                "year": 3,
                "label": "Die Ausstechformen suchen"
              },
              {
                "year": 4,
                "label": "Den Teig ausrollen"
              },
              {
                "year": 5,
                "label": "Sterne ausstechen"
              },
              {
                "year": 6,
                "label": "Die Sterne backen"
              },
              {
                "year": 7,
                "label": "Die Plätzchen verzieren"
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "Was macht man, bevor man den Teig ausrollt?",
        "choices": [
          "Man stellt ihn in den Kühlschrank.",
          "Man backt ihn.",
          "Man verziert ihn.",
          "Man versteckt ihn."
        ],
        "answer": 0,
        "explanations": [
          "Correct. *Bevor Sie den Teig ausrollen, stellen Sie ihn eine Stunde in den Kühlschrank.*",
          "Incorrect. Baking comes after rolling and cutting.",
          "Incorrect. That is the last step.",
          "Incorrect. Only the tin with the cookies is hidden."
        ]
      },
      "checkpoints": [
        {
          "question": "Wann verziert man die Plätzchen?",
          "choices": [
            "Wenn sie kalt sind",
            "Während sie im Ofen sind",
            "Bevor man sie backt",
            "Am Sonntag nach dem Essen"
          ],
          "answer": 0,
          "explanations": [
            "Correct. *Erst, wenn sie kalt sind*: not before.",
            "Incorrect. They are hot then.",
            "Incorrect. The text says something else.",
            "Incorrect. Sunday is only named for the empty tin."
          ]
        },
        {
          "question": "Was kann man aus dem letzten Satz schließen?",
          "choices": [
            "Die Plätzchen schmecken allen so gut, dass sie schnell weg sind.",
            "Die Plätzchen sind schon alt.",
            "Man darf am Sonntag nicht backen.",
            "Die Dose ist kaputt."
          ],
          "answer": 0,
          "explanations": [
            "Correct. The tin would be empty if it weren’t hidden.",
            "Incorrect. They have just been baked.",
            "Incorrect. The text doesn’t say this.",
            "Incorrect. It is empty because people eat."
          ]
        }
      ],
      "revisit": "Knead, cool, find the cutters meanwhile, roll out, cut, bake, decorate. *Bevor A, B* means that B comes first. *Erst, wenn* = not before. Hidden tin = everybody loves them."
    },
    {
      "id": "Literature",
      "ced": "1.C.2, 1.C.3",
      "title": "Literary Text: Hebel, Kannitverstan",
      "minutes": 9,
      "summary": "A young German worker in Amsterdam asks three questions and always gets the same answer: “Kannitverstan.” He thinks that it is a man’s name. The reader understands more than he does, and that is why the story works.",
      "body": "### The situation\n**Johann Peter Hebel** (1760–1826) wrote short stories for a popular calendar that many families read. In this one, a young craftsman from Tuttlingen walks all the way to **Amsterdam**. He speaks no Dutch.\n\n### Three questions, one answer\n1. He sees a beautiful **house** with tulips and asks who owns it. A man in a hurry answers *„Kannitverstan!“*\n2. He sees a big **ship** with sugar, coffee, rice and pepper, and asks who owns the goods. *„Kannitverstan!“*\n3. He sees a **funeral** and asks who has died. *„Kannitverstan!“*\n\n*Kannitverstan* is Dutch for *Ich kann Sie nicht verstehen*, “I can’t understand you.” But our young man thinks that it is the name of **one rich man**.\n\n### What he learns\nAt first he is sad because he is so poor. Then he sees the funeral, and tears come to his eyes:\n\n> *„Armer Kannitverstan“, rief er aus, „was hast du nun von allem deinem Reichtum?“*\n\n“Poor Kannitverstan, what do you have now from all your riches?” He goes with the others to the grave. Afterward he feels lighter and eats a piece of cheese with a good appetite. Whenever he feels poor, he thinks of Mr. Kannitverstan’s big house, rich ship and **narrow grave**.\n\n### Error and truth\nHebel says at the start that the young man comes *durch den Irrtum zur Wahrheit*, through an **error** to the **truth**. The man doesn’t exist. The lesson does: money doesn’t help you in the end.\n\n### Infer like this\n```apex-steps\n{\"title\":\"Woher weiß der Leser mehr als der Handwerksbursche?\",\"steps\":[{\"title\":\"The same word\",\"body\":\"Three different people give exactly the same answer to three different questions.\"},{\"title\":\"The situation\",\"body\":\"He asks in German, in a city where people speak Dutch.\"},{\"title\":\"The sound\",\"body\":\"*Kannitverstan* sounds like *kann nicht verstehen*.\"}],\"answer\":\"It can’t be a name. The people simply don’t understand him. The reader puts the clues together, but the young man doesn’t.\"}\n```\n\n### Link to the unit\nThe third essential question asks what shapes our idea of what is important. First the young man believes that it is a house and a ship. In the end, it is a good meal and a light heart.",
      "blocks": [
        {
          "type": "sim",
          "sim": "timeline-order",
          "props": {
            "title": "Was passiert zuerst?",
            "hideYears": true,
            "instruction": "tap the events in the order of the story",
            "events": [
              {
                "year": 1,
                "label": "Er kommt nach Amsterdam."
              },
              {
                "year": 2,
                "label": "Er bewundert ein großes Haus."
              },
              {
                "year": 3,
                "label": "Er sieht ein Schiff voller Waren."
              },
              {
                "year": 4,
                "label": "Er ist traurig, weil er arm ist."
              },
              {
                "year": 5,
                "label": "Er geht mit einem Leichenzug zum Grab."
              },
              {
                "year": 6,
                "label": "Er isst mit gutem Appetit ein Stück Käse."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "Was bedeutet „Kannitverstan“ wirklich?",
        "choices": [
          "Ich kann Sie nicht verstehen.",
          "Es ist der Name eines reichen Mannes.",
          "Willkommen in Amsterdam!",
          "Das Haus ist zu verkaufen."
        ],
        "answer": 0,
        "explanations": [
          "Correct. It is Dutch. People don’t understand his question.",
          "Incorrect. That is what the young man believes.",
          "Incorrect. The first man is in a hurry and rude.",
          "Incorrect. Nobody says this."
        ]
      },
      "checkpoints": [
        {
          "question": "Warum wird der junge Mann am Ende wieder fröhlich?",
          "choices": [
            "Er versteht, dass Reichtum im Tod nicht hilft.",
            "Er bekommt das Haus.",
            "Er lernt Niederländisch.",
            "Er findet Arbeit auf dem Schiff."
          ],
          "answer": 0,
          "explanations": [
            "Correct. Even the rich man gets only a narrow grave.",
            "Incorrect. He gets nothing.",
            "Incorrect. He doesn’t understand a word of the sermon.",
            "Incorrect. He only looks at it."
          ]
        },
        {
          "question": "Was will Hebel mit der Geschichte wohl sagen?",
          "choices": [
            "Auch ein Missverständnis kann zu einer wahren Einsicht führen.",
            "Man soll nie reisen.",
            "Niederländer sind unhöflich.",
            "Reiche Menschen sind böse."
          ],
          "answer": 0,
          "explanations": [
            "Correct. Through an error to the truth: the man is invented, but the lesson is right.",
            "Incorrect. The journey teaches him something.",
            "Incorrect. One man is in a hurry. That isn’t the message.",
            "Incorrect. He even cries for the rich man."
          ]
        }
      ],
      "revisit": "Hebel, 1808. House, ship, funeral, and always *Kannitverstan*. The young man hears a name, and the reader hears “I can’t understand you.” Through an error to the truth: riches end in a narrow grave."
    },
    {
      "id": "Presentation",
      "ced": "2.B.2, 2.B.3, 2.C.4, 2.C.5, 3.A.3",
      "title": "Project Presentation: Sources and Meaning",
      "minutes": 11,
      "summary": "In Unit 3 you built one factor. Now raise the score: join information from several sources, name each source while you speak, explain why the practice matters to people, and correct yourself calmly when something goes wrong.",
      "body": "### What separates 1 point from 2\n| Row | 1 point | 2 points |\n| --- | --- | --- |\n| Task | One or two factors with details, or a list of three | **Three factors**, each explained with research |\n| Culture | Describes a product or practice | Explains the **value or belief** behind it |\n| Organization | The same few connectors | Introduction, conclusion, **varied** connectors |\n| Delivery | Uneven pace, some long pauses | Even pace, clear, little hesitation |\n\nLanguage has 3 points, so the whole presentation has 11. You don’t have to fill all three minutes if your answer is complete.\n\n### Name your sources aloud (2.C.5)\n| German | Job |\n| --- | --- |\n| Laut einem Bericht des/der… | Name an organization |\n| In einem Artikel der Süddeutschen Zeitung habe ich gelesen, dass… | Name a newspaper |\n| Wie … in einem Interview erklärt,… | Name a person |\n| Nach Angaben des/der… | Introduce a number |\n| Beide Quellen zeigen, dass… | Join two sources |\n\n### Join two sources (2.C.4)\n```apex-steps\n{\"title\":\"Topic: Wie stärkt der Verein die Gemeinschaft?\",\"steps\":[{\"title\":\"Source 1: the fact\",\"body\":\"*Laut dem Deutschen Olympischen Sportbund gibt es in Deutschland rund 86 000 Sportvereine.*\"},{\"title\":\"Source 2: the people\",\"body\":\"*In einem Interview erzählt eine Trainerin, dass sie seit zwanzig Jahren ohne Bezahlung arbeitet.* (This interview is an invented example. Use a real one.)\"},{\"title\":\"Join them\",\"body\":\"*Beide Quellen zeigen, dass Vereine nicht vom Geld leben, sondern von Menschen, die mit anpacken.*\"},{\"title\":\"Say why it matters\",\"body\":\"*Das spiegelt die Überzeugung wider, dass jeder etwas für die Gemeinschaft tun kann.*\"}],\"answer\":\"A fact, a voice, a conclusion that needs both sources, and the belief behind the practice.\"}\n```\n\n### Correct yourself (2.B.2)\nIf you notice a mistake that changes the meaning, correct it in a few words and go on. This is **not** penalized. Say *Entschuldigung, ich meine…* or *besser gesagt…*, and go on.\n\n### Sounds that change the meaning (2.B.3)\n- **Long or short**: *Staat* (state) and *Stadt* (city), *Beet* (flower bed) and *Bett* (bed)\n- **Umlauts**: *schon* (already) and *schön* (beautiful), *Mutter* and *Mütter*\n- ***ie* and *ei***: *Wien* (Vienna) and *Wein* (wine)\n- ***ch***: soft in *ich*, rough in *acht*. *Kirche* (church) isn’t *Kirsche* (cherry)\n\nAn accent is fine. The guidelines ask whether a listener can understand you without effort.",
      "blocks": [
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "Was fehlt in diesem Satz?",
            "buckets": [
              "Needs a source",
              "Needs the belief",
              "Complete"
            ],
            "items": [
              {
                "label": "Mehr als 29 Millionen Mitgliedschaften gibt es im Sport.",
                "bucket": 0,
                "why": "It is a number without a source."
              },
              {
                "label": "Am Wochenende helfen viele Eltern beim Vereinsfest.",
                "bucket": 1,
                "why": "It describes a practice. Why do people do it?"
              },
              {
                "label": "Laut dem DOSB arbeiten viele Trainer ehrenamtlich, was zeigt, wie wichtig ihnen die Gemeinschaft ist.",
                "bucket": 2,
                "why": "It has a source, a practice and a value."
              },
              {
                "label": "Viele Studien sagen, dass Sport gesund ist.",
                "bucket": 0,
                "why": "“Many studies” isn’t a source. Name one."
              },
              {
                "label": "Nach Angaben des DOSB gibt es rund 86 000 Sportvereine.",
                "bucket": 1,
                "why": "It names a source and a fact, but not what it means to people."
              },
              {
                "label": "Wie eine Trainerin in einem Interview erklärt, hilft man, weil man auch selbst Hilfe bekommen hat.",
                "bucket": 2,
                "why": "It explains the practice with a belief and names the source."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "Welcher Satz nennt eine Quelle richtig?",
        "choices": [
          "Laut dem DOSB gibt es rund 86 000 Sportvereine.",
          "Ich habe im Internet gelesen, dass es viele Vereine gibt.",
          "Es gibt rund 86 000 Sportvereine.",
          "Meine Quellen sind sehr gut."
        ],
        "answer": 0,
        "explanations": [
          "Correct. It names the source and gives a fact from it.",
          "Incorrect. “The internet” isn’t a source. Say which organization or newspaper.",
          "Incorrect. The listener can’t tell where the fact comes from.",
          "Incorrect. It gives no information."
        ]
      },
      "checkpoints": [
        {
          "question": "Welcher Satz verbindet zwei Quellen?",
          "choices": [
            "Sowohl der Bericht als auch das Interview zeigen, dass der Verein Menschen verbindet.",
            "Der Bericht nennt Zahlen. Das Interview nennt eine Trainerin.",
            "Ich finde Vereine schön.",
            "Der Bericht sagt, dass es viele Vereine gibt."
          ],
          "answer": 0,
          "explanations": [
            "Correct. It joins two sources in one idea and says what they show together.",
            "Incorrect. Two facts stand side by side, but nothing connects them.",
            "Incorrect. It is an opinion without a source.",
            "Incorrect. It uses only one source."
          ]
        },
        {
          "question": "Sie merken, dass Sie ein falsches Wort benutzt haben. Was tun Sie?",
          "choices": [
            "Ich korrigiere mich kurz und spreche weiter",
            "Ich fange noch einmal von vorne an",
            "Ich entschuldige mich ganz lange",
            "Ich sage nichts, auch wenn der Satz unklar ist"
          ],
          "answer": 0,
          "explanations": [
            "Correct. A short correction isn’t penalized, and it makes your meaning clear.",
            "Incorrect. The three minutes keep running.",
            "Incorrect. A long apology uses time and breaks the flow.",
            "Incorrect. If the mistake changes the meaning, the listener stays confused."
          ]
        }
      ],
      "revisit": "Name the source aloud: *Laut…*, *Nach Angaben…* Join two sources: *Beide Quellen zeigen, dass…* Add the belief: *Das spiegelt… wider.* Mistake? *Entschuldigung, ich meine…* and go on."
    },
    {
      "id": "Q&A",
      "ced": "2.A.1, 2.A.4, 2.B.1, 2.B.4, 2.C.1, 3.A.2",
      "title": "Project Q&A: Answer the Whole Question",
      "minutes": 10,
      "summary": "Many answers lose points because they answer only half of the question, or a different one. Listen for the question word and count the parts. Then use the 40 seconds: answer, example, meaning. Keep the same polite form from the first question to the last.",
      "body": "### Listen for the task\n| German | What it asks for |\n| --- | --- |\n| Was haben Sie entdeckt…? | a fact from your research |\n| Was würden Sie … raten? | advice, with *ich würde ihm raten, … zu …* |\n| Was ist ähnlich, was ist anders? | a comparison with examples |\n| Warum ist das Ihrer Meinung nach…? | a reason, with a value |\n| Was gefällt Ihnen…? Was halten Sie von…? | your opinion, and why |\n\n### Count the parts\n*Was haben Sie entdeckt, und warum hat Sie das überrascht?* has **two** parts. Write a **1** and a **2** on your paper, and cross them out while you speak.\n\n```apex-steps\n{\"title\":\"Was haben Sie entdeckt, und warum hat Sie das überrascht?\",\"steps\":[{\"title\":\"Part 1: answer\",\"body\":\"*Ich habe entdeckt, dass die meisten Trainer im Verein kein Geld bekommen.*\"},{\"title\":\"Part 2: the reason\",\"body\":\"*Das hat mich überrascht, weil Trainer an meiner Schule bezahlt werden.*\"},{\"title\":\"Example\",\"body\":\"*Eine Trainerin in Köln steht zum Beispiel dreimal pro Woche in der Halle, und das nach der Arbeit.*\"},{\"title\":\"Meaning\",\"body\":\"*Das zeigt, dass viele Menschen es für selbstverständlich halten, etwas zurückzugeben.*\"}],\"answer\":\"Both parts are answered in the first two sentences. The rest adds an example and a cultural reflection.\"}\n```\n\n### Stock phrases: once, not four times\n*Das ist eine gute Frage*, *lassen Sie mich kurz überlegen*: one of them can help **once**. If all four answers begin this way, you lose about ten seconds, and it sounds memorized. A better way to win time is to use the words of the question: *Am meisten überrascht hat mich…*\n\n### Stay formal\nThe person who asks is someone you don’t know: *Sie, Ihnen, Ihr*. Mistakes often slip in with short words: *weißt du*, *deine Stadt*. Say *wissen Sie*, *Ihre Stadt*.\n\n### If a word is missing (2.B.1)\nYou don’t know “referee”? Say *die Person, die beim Spiel auf die Regeln achtet*. Start with *das ist ein Ding, mit dem man…* or *das ist ein Ort, an dem…*\n\n### Your turn\nPrepare your own project topic, or use this one: **Wie stärkt eine alltägliche Gewohnheit eine Gemeinschaft?** The four questions in the simulation fit any topic.",
      "blocks": [
        {
          "type": "sim",
          "sim": "qa-lab",
          "props": {
            "preset": "de"
          }
        },
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "Was haben Sie entdeckt, und warum hat Sie das überrascht?",
            "buckets": [
              "Answers fully",
              "Answers half",
              "Answers something else"
            ],
            "items": [
              {
                "label": "Ich habe entdeckt, dass Trainer oft kein Geld bekommen, und das hat mich überrascht, weil sie bei uns bezahlt werden.",
                "bucket": 0,
                "why": "It gives the discovery and the reason."
              },
              {
                "label": "Ich habe entdeckt, dass Trainer oft kein Geld bekommen.",
                "bucket": 1,
                "why": "It gives the discovery, but not why it was surprising."
              },
              {
                "label": "Ich habe in mehreren Zeitungen gesucht und Notizen gemacht.",
                "bucket": 2,
                "why": "It explains how you worked. Nobody asked that."
              },
              {
                "label": "Ich war wirklich sehr überrascht.",
                "bucket": 1,
                "why": "It says that you were surprised, but not by what."
              },
              {
                "label": "Mit 86 000 Vereinen hatte ich nicht gerechnet, denn in meiner Stadt kenne ich nur zwei.",
                "bucket": 0,
                "why": "Both parts are there: what, and why."
              },
              {
                "label": "In meiner Stadt spielen die meisten Football.",
                "bucket": 2,
                "why": "It is a comparison. That is a different question."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "Was würden Sie jemandem raten, der neu in eine deutsche Stadt zieht? Welcher erste Satz ist am besten?",
        "choices": [
          "Ich würde ihm raten, in einen Verein einzutreten.",
          "Sie fragen mich, was ich jemandem raten würde, der neu ist.",
          "Das ist eine gute Frage, lassen Sie mich eine Minute überlegen.",
          "Ich habe meine Informationen in drei Zeitungen gefunden."
        ],
        "answer": 0,
        "explanations": [
          "Correct. It gives advice in the first sentence.",
          "Incorrect. It only repeats the question and uses up seconds.",
          "Incorrect. A stock phrase wins a moment, but it isn’t an answer.",
          "Incorrect. It is about your own research, not about advice."
        ]
      },
      "checkpoints": [
        {
          "question": "Welcher Satz passt nicht in ein formelles Gespräch?",
          "choices": [
            "Weißt du, deine Stadt sollte das auch machen.",
            "Ich empfehle Ihnen, einmal ein Training zu besuchen.",
            "Wie Sie wissen, helfen dort viele Eltern.",
            "Das finde ich wichtig, weil es Menschen verbindet."
          ],
          "answer": 0,
          "explanations": [
            "Correct. It changes to the informal form in the middle of a formal conversation.",
            "Incorrect. It is polite and gives advice.",
            "Incorrect. It is polite and gives an example.",
            "Incorrect. It is polite and gives a reason."
          ]
        },
        {
          "question": "Welche Antwort bekommt beide Punkte für Kultur?",
          "choices": [
            "In Deutschland trainieren Jung und Alt im selben Verein, bei uns nur Schüler. Dort zählt die Gemeinschaft mehr als der Name der Schule.",
            "Bei uns ist es in vielen Dingen ganz anders als in Deutschland.",
            "In Deutschland gehen viele Leute abends in den Verein.",
            "Alle Deutschen lieben Regeln und Pünktlichkeit."
          ],
          "answer": 0,
          "explanations": [
            "Correct. It compares two places with an example of each and explains a belief.",
            "Incorrect. It says that there is a difference, but not which one.",
            "Incorrect. It describes only one place.",
            "Incorrect. It is a stereotype, not a researched comparison."
          ]
        }
      ],
      "revisit": "Count the parts of the question. Answer in the first sentence, then give an example, then a meaning. *Ich würde ihm raten, … zu …* for advice. Stay with *Sie*. A stock phrase once, not four times."
    }
  ]
};

export default pack;
