/**
 * AP Italian Language and Culture Unit 5: Contemporary Life — study pack.
 *
 * Written against the AP Italian Language and Culture CED effective Fall 2026 (Unit 5: 1.C.2, 1.C.3 and the 2.A–3.A objectives it lists,
 * and the Project Presentation and Project Q&A scoring guidelines). Essential questions and contexts follow the CED's
 * Italian wording. The interview, the chart and the recipe are original practice material, and all their numbers are made up.
 * The quotations are from Giacomo Leopardi, “Dialogo di un venditore d’almanacchi e di un passeggere” (1832, public domain).
 * The textbook map lists no McCreary book for this course.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const pack = {
  "slug": "ap-italian-language-and-culture/unit-5",
  "subject": "AP Italian Language and Culture",
  "unit": "Unit 5: Contemporary Life",
  "examWeight": "no unit weighting (the course project counts for 35% of the score)",
  "intro": "Daily life in Italian-speaking communities: work, food, free time and travel. The skills for this unit are drawing conclusions, understanding what an interview, a chart, a recipe and a literary text suggest without saying it, and speaking about your own project.",
  "sections": [
    {
      "id": "Theme",
      "ced": "Unit 5 overview, 3.A.2, 3.A.3",
      "title": "Contemporary Life: The Theme",
      "minutes": 8,
      "summary": "Unit 5 is about ordinary days: how people work, eat, rest and travel, and what these habits say about their values. Good examples are Italian home cooking, Slow Food, the evening passeggiata and the 2026 Winter Olympics.",
      "body": "### Essential questions\n- **Com’è cambiata la vita contemporanea negli ultimi 20 anni?** (How has daily life changed?)\n- **Quale impatto hanno i valori e le tradizioni sulla vita contemporanea?** (What do values and traditions do to it?)\n- **Quali fattori influiscono sulla percezione di ciò che viene considerato importante?** (What shapes our idea of what matters?)\n\n### Recommended contexts\n| Context | Italian |\n| --- | --- |\n| Education and career | Istruzione e carriera |\n| Entertainment and media | Intrattenimento e media |\n| Food and health | Alimentazione e salute |\n| Pop culture | Cultura pop |\n| Sports and leisure | Sport e tempo libero |\n| Travel and tourism | Viaggi e turismo |\n\n### Everyday life, four examples\n- **La cucina italiana.** It joined UNESCO’s list of intangible heritage in December 2025. The list isn’t about one dish. It is about cooking and eating together, and about recipes that pass from one generation to the next.\n- **Slow Food.** Carlo Petrini and his friends started the movement in the 1980s in Bra, a small town in Piedmont, when a fast-food restaurant opened in the center of Rome. The idea is food that is good, local and eaten with time.\n- **La passeggiata.** Before dinner, people of all ages walk along the main street, greet friends and stop to talk. Nobody is going anywhere.\n- **Milano Cortina 2026.** In February 2026, Italy hosted the Winter Olympics, with events spread between a big city and mountain towns.\n\n### Compare and reflect\nIn this unit you go one step further than *product, practice, perspective*. You **compare** two communities, and you say **why it matters** to the people there.\n\n```apex-steps\n{\"title\":\"Confronto: la passeggiata e una sera nella tua città\",\"steps\":[{\"title\":\"Name the practice\",\"body\":\"*In molte città italiane, prima di cena la gente fa una passeggiata in centro.*\"},{\"title\":\"Compare with an example\",\"body\":\"*Da noi, invece, la sera si esce in macchina e si va in un posto preciso.*\"},{\"title\":\"Name the values\",\"body\":\"*Per gli italiani conta incontrarsi. Da noi conta soprattutto arrivare.*\"},{\"title\":\"Say why it matters\",\"body\":\"*È importante perché anche chi vive da solo parla ogni giorno con qualcuno.*\"}],\"answer\":\"Two communities, one example from each, the value behind each one, and a reason why it matters.\"}\n```",
      "blocks": [
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "La frase descrive, confronta o riflette?",
            "buckets": [
              "Describes",
              "Compares",
              "Reflects"
            ],
            "items": [
              {
                "label": "La domenica molte famiglie pranzano insieme.",
                "bucket": 0,
                "why": "It tells what people do."
              },
              {
                "label": "In Italia si cena più tardi che nel mio Paese.",
                "bucket": 1,
                "why": "It puts two communities side by side."
              },
              {
                "label": "La passeggiata dimostra che incontrarsi vale più della fretta.",
                "bucket": 2,
                "why": "It explains what the practice means."
              },
              {
                "label": "Il pesto si prepara con il basilico.",
                "bucket": 0,
                "why": "It describes a product."
              },
              {
                "label": "A differenza della mia famiglia, molti italiani tornano a casa per pranzo.",
                "bucket": 1,
                "why": "*A differenza di* opens a comparison."
              },
              {
                "label": "Cucinare con la nonna è importante perché tiene viva la memoria della famiglia.",
                "bucket": 2,
                "why": "It says why it matters to people."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "Quale valore esprime la passeggiata?",
        "choices": [
          "Il piacere di incontrare gli altri",
          "Il bisogno di arrivare in fretta",
          "La voglia di stare da soli",
          "L’amore per le macchine"
        ],
        "answer": 0,
        "explanations": [
          "Correct. People stop, greet and talk. The walk has no other goal.",
          "Incorrect. Nobody is in a hurry.",
          "Incorrect. It is the opposite.",
          "Incorrect. People walk."
        ]
      },
      "checkpoints": [
        {
          "question": "Quale frase confronta due comunità?",
          "choices": [
            "In Italia si passeggia in centro; da noi si esce in macchina.",
            "La passeggiata è piacevole.",
            "Slow Food è nato in Piemonte.",
            "Molte persone camminano la sera."
          ],
          "answer": 0,
          "explanations": [
            "Correct. It gives an example from each place.",
            "Incorrect. This is an opinion about one habit.",
            "Incorrect. This is a fact about one place.",
            "Incorrect. This describes one habit."
          ]
        },
        {
          "question": "Quale frase riflette sull’importanza di una pratica?",
          "choices": [
            "Il pranzo della domenica tiene unite le generazioni.",
            "Il pranzo comincia all’una.",
            "Bisogna apparecchiare la tavola.",
            "Si mangiano un primo e un secondo."
          ],
          "answer": 0,
          "explanations": [
            "Correct. It says what the practice does for people.",
            "Incorrect. This is a detail.",
            "Incorrect. This is an instruction.",
            "Incorrect. This describes the meal."
          ]
        }
      ],
      "revisit": "Describe, then compare (*invece*, *a differenza di*), then reflect (*è importante perché…*). Italian cooking is on UNESCO’s list as a way of being together. The passeggiata: a walk whose goal is to meet people."
    },
    {
      "id": "Vocabulary",
      "ced": "2.A.2, 2.A.3",
      "title": "Words and Idioms for Daily Life",
      "minutes": 8,
      "summary": "Variety earns points: the top score for language asks for a wide range of words and expressions that fit the culture. Learn words in groups, and learn a few idioms that you can use in almost any conversation about daily life.",
      "body": "### Daily life\n| Italian | English |\n| --- | --- |\n| il tempo libero | free time |\n| la vita quotidiana | daily life |\n| l’orario | schedule |\n| lo stipendio | salary |\n| la laurea | university degree |\n| il tirocinio | internship |\n| il benessere | well-being |\n| fatto in casa | homemade |\n| il ritmo di vita | pace of life |\n| la serie TV | TV series |\n| l’alloggio | place to stay |\n| approfittare di | to make the most of |\n\n### Four idioms\n- **prendere due piccioni con una fava**: to get two things done at once. *Vado al lavoro in bici e prendo due piccioni con una fava.*\n- **non avere un attimo di respiro**: to be very busy. *Questa settimana non ho un attimo di respiro.*\n- **venire al dunque**: to get to the point. *Vengo al dunque: abbiamo bisogno di riposo.*\n- **dare una mano**: to lend a hand. *La domenica tutti danno una mano in cucina.*\n\nUse an idiom **once**, where it fits. Three in one answer sound memorized.\n\n### False friends\n- ***assistere a***: to attend, to watch. “To help” is *aiutare*\n- ***la camera***: a room. A camera is *la macchina fotografica*\n- ***i parenti***: relatives. Parents are *i genitori*\n- ***la fattoria***: a farm. A factory is *la fabbrica*\n\n### Say it better\n```apex-steps\n{\"title\":\"Migliora: «La gente lavora molto e non ha tempo.»\",\"steps\":[{\"title\":\"A more exact word\",\"body\":\"*La gente* → *molti giovani che si sono appena laureati*\"},{\"title\":\"A richer structure\",\"body\":\"*lavora molto e…* → *lavorano così tanto che…*, “they work so much that…”\"},{\"title\":\"An expression that fits\",\"body\":\"*non ha tempo* → *non hanno un attimo di respiro*\"}],\"answer\":\"Molti giovani che si sono appena laureati lavorano così tanto che non hanno un attimo di respiro.\"}\n```",
      "blocks": [
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "il tempo libero",
              "back": "free time"
            },
            {
              "front": "la vita quotidiana",
              "back": "daily life"
            },
            {
              "front": "l’orario",
              "back": "schedule"
            },
            {
              "front": "lo stipendio",
              "back": "salary"
            },
            {
              "front": "la laurea",
              "back": "university degree"
            },
            {
              "front": "il tirocinio",
              "back": "internship"
            },
            {
              "front": "il benessere",
              "back": "well-being"
            },
            {
              "front": "fatto in casa",
              "back": "homemade"
            },
            {
              "front": "il ritmo di vita",
              "back": "pace of life"
            },
            {
              "front": "la serie TV",
              "back": "TV series"
            },
            {
              "front": "l’alloggio",
              "back": "place to stay"
            },
            {
              "front": "approfittare di",
              "back": "to make the most of"
            },
            {
              "front": "prendere due piccioni con una fava",
              "back": "to get two things done at once"
            },
            {
              "front": "non avere un attimo di respiro",
              "back": "to be very busy"
            },
            {
              "front": "venire al dunque",
              "back": "to get to the point"
            },
            {
              "front": "dare una mano",
              "back": "to lend a hand"
            }
          ]
        },
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "A quale gruppo appartiene la parola?",
            "buckets": [
              "Lavoro e studio",
              "Tempo libero e viaggi",
              "Salute"
            ],
            "items": [
              {
                "label": "lo stipendio",
                "bucket": 0,
                "why": "The money you earn."
              },
              {
                "label": "l’alloggio",
                "bucket": 1,
                "why": "A place to stay on a trip."
              },
              {
                "label": "il benessere",
                "bucket": 2,
                "why": "Feeling well."
              },
              {
                "label": "il tirocinio",
                "bucket": 0,
                "why": "An internship."
              },
              {
                "label": "un’alimentazione sana",
                "bucket": 2,
                "why": "Eating well."
              },
              {
                "label": "la serie TV",
                "bucket": 1,
                "why": "Something you watch in your free time."
              },
              {
                "label": "la laurea",
                "bucket": 0,
                "why": "A university degree."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "Che cosa significa «assistere a un concerto»?",
        "choices": [
          "Essere presenti a un concerto",
          "Aiutare durante un concerto",
          "Organizzare un concerto",
          "Ascoltare un concerto a casa"
        ],
        "answer": 0,
        "explanations": [
          "Correct. *Assistere a* means “to attend.”",
          "Incorrect. That is *aiutare*. It is a false friend.",
          "Incorrect. The word says nothing about organizing.",
          "Incorrect. You have to be there."
        ]
      },
      "checkpoints": [
        {
          "question": "Quale frase usa bene un modo di dire?",
          "choices": [
            "Vado al lavoro a piedi e prendo due piccioni con una fava: mi muovo e risparmio.",
            "Prendo due piccioni con una fava perché ho fame.",
            "Vengo al dunque per comprare il pane.",
            "In vacanza non ho un attimo di respiro e dormo tutto il giorno."
          ],
          "answer": 0,
          "explanations": [
            "Correct. It names the two things that are done at once.",
            "Incorrect. There is only one thing, so the idiom doesn’t fit.",
            "Incorrect. *Venire al dunque* means to get to the point.",
            "Incorrect. It means to be very busy, so it doesn’t go with sleeping."
          ]
        },
        {
          "question": "Quale frase è più precisa di «i giovani hanno problemi di soldi»?",
          "choices": [
            "Con il primo stipendio molti giovani non riescono a pagare un affitto.",
            "I giovani hanno cose brutte.",
            "La gente ha problemi e problemi.",
            "I soldi sono un grande problema per la gente."
          ],
          "answer": 0,
          "explanations": [
            "Correct. It says who, what problem and with what result.",
            "Incorrect. *Cose* is vague.",
            "Incorrect. It repeats the same word.",
            "Incorrect. It is no more exact than the first sentence."
          ]
        }
      ],
      "revisit": "Swap vague words (*la gente*, *le cose*, *bello*) for exact ones (*gli studenti*, *l’orario*, *accogliente*). One idiom, in the right place. *Assistere a* = attend, *parenti* = relatives, *camera* = room."
    },
    {
      "id": "Interview",
      "ced": "1.C.2, 1.C.3",
      "title": "Interview: What Isn’t Said",
      "minutes": 9,
      "summary": "People often don’t say the important thing. They make a joke, change the subject or give an example, and expect you to understand. An inference is a conclusion that the text supports but doesn’t state. If you can’t point to the words behind it, it is a guess.",
      "body": "### Three kinds of statement\n- **Said**: the words are there.\n- **Implied**: the words lead you to it. You can show which ones.\n- **Not supported**: it may be true, but nothing in the text shows it. Many wrong answers are of this kind.\n\n### Signals\n| Italian | What it may mean |\n| --- | --- |\n| Diciamo che… | A polite way to say something unpleasant |\n| Dipende… | Not a full yes |\n| Non è male. | Often real praise |\n| Vedremo. | Probably not |\n| Another question as an answer | The person avoids the topic |\n\n### Who is speaking?\nRead the short introduction **before** you listen. It tells you who the speakers are. Then listen for who **asks** and who **answers**: the opinion is almost always in the answers. In this interview, a journalist talks with the owner of a restaurant.\n\n### From words to conclusion\n```apex-steps\n{\"title\":\"«Se vuole un tavolo per un sabato, mi chiami tre settimane prima.»\",\"steps\":[{\"title\":\"What is said?\",\"body\":\"You have to call three weeks before a Saturday.\"},{\"title\":\"When is this necessary?\",\"body\":\"Only if the tables are always taken.\"},{\"title\":\"Conclusion\",\"body\":\"The restaurant is full on Saturdays, so business is good.\"},{\"title\":\"Check\",\"body\":\"Which words show it? *Tre settimane prima*. Does anything in the text go against it? No.\"}],\"answer\":\"The owner never says “we are successful,” but the words support it.\"}\n```",
      "blocks": [
        {
          "type": "sim",
          "sim": "listen-lab",
          "props": {
            "preset": "it-life"
          }
        },
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "È detto, è suggerito o non si sa?",
            "buckets": [
              "Said",
              "Implied",
              "Not supported"
            ],
            "items": [
              {
                "label": "L’idea è stata della nonna.",
                "bucket": 0,
                "why": "It is said directly."
              },
              {
                "label": "La prima settimana sono venuti pochi clienti.",
                "bucket": 1,
                "why": "Time to clean the kitchen means that there was little to cook."
              },
              {
                "label": "Il cibo è più buono di prima.",
                "bucket": 2,
                "why": "Nobody talks about the food."
              },
              {
                "label": "Adesso il ristorante ha molto successo.",
                "bucket": 1,
                "why": "People have to call three weeks ahead."
              },
              {
                "label": "I clienti lasciano il telefono in una scatola.",
                "bucket": 0,
                "why": "It is said at the start."
              },
              {
                "label": "Lucia usa ancora il telefono al lavoro.",
                "bucket": 1,
                "why": "A simple question gets no clear answer."
              },
              {
                "label": "La nonna voleva chiudere il ristorante.",
                "bucket": 2,
                "why": "The grandmother complained about silence, not about business."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "Che cosa vuole dire Lucia con «ho avuto molto tempo per pulire la cucina»?",
        "choices": [
          "Che sono venuti pochi clienti",
          "Che la cucina era molto sporca",
          "Che il ristorante era chiuso",
          "Che la nonna cucinava da sola"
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
          "question": "Perché la nonna voleva una scatola?",
          "choices": [
            "Perché i clienti guardavano il telefono invece di parlare",
            "Perché qualcuno rubava i telefoni",
            "Perché c’erano troppi tavoli occupati",
            "Perché i clienti fotografavano il cibo"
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
          "question": "Che cosa si può dedurre dall’ultima risposta di Lucia?",
          "choices": [
            "Non lascia sempre il suo telefono nella scatola",
            "Non ha un telefono",
            "Non va d’accordo con la nonna",
            "La nonna non viene più al ristorante"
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
      "revisit": "Said, implied or not supported? Point to the words. *Molto tempo per pulire* = few guests. *Tre settimane prima* = always full. A question instead of an answer often hides a *no*."
    },
    {
      "id": "Data",
      "ced": "1.C.2",
      "title": "Audio and Chart: How Far Can You Go?",
      "minutes": 9,
      "summary": "A speaker says “three out of four” and the chart shows 75%. First match the words to the numbers. Then ask what you may conclude. A chart shows how many, but it almost never shows why, and it speaks only about the people who were asked.",
      "body": "### Number words\n| Italian | Meaning |\n| --- | --- |\n| tre su quattro | three out of four |\n| un quarto | a quarter |\n| il doppio | twice as many (as the group before) |\n| dieci punti sotto | ten points below |\n| uno su dieci | one in ten |\n| due su cinque | two out of five |\n| quasi un terzo | almost a third |\n| la metà di quelli che… | half as many as those who… |\n| gli altri | everyone else, so the bars add up to 100 |\n\n### One or two words per point\nWhile you listen, don’t write sentences. Write **one or two words** and a number for each main point.\n\n### Three steps up, and one too many\nThe chart says that 10% read a printed newspaper.\n\n1. **Read**: one in ten reads a printed newspaper.\n2. **Compare**: that is far fewer than the 75% who see their friends.\n3. **Conclude**: on a free Saturday, being with friends matters more to these young people than news on paper.\n4. **Too far**: “Young people don’t read.” The chart didn’t ask about books or phones.\n\n### Say it carefully\n| Italian | Use it for |\n| --- | --- |\n| La maggior parte degli intervistati… | only the people who were asked |\n| Sembra che + subjunctive | a conclusion that isn’t certain |\n| I dati suggeriscono che… | an inference from numbers |\n| Il grafico non spiega perché… | a limit of the source |\n| mentre | a comparison |\n\n(The numbers in this lesson were made up for practice.)",
      "blocks": [
        {
          "type": "sim",
          "sim": "chart-match-lab",
          "props": {
            "preset": "it"
          }
        }
      ],
      "precheck": {
        "question": "Quale espressione corrisponde al 40%?",
        "choices": [
          "Due su cinque",
          "Uno su quattro",
          "Quasi un terzo",
          "La metà"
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
          "question": "Il 30% suona uno strumento e il doppio fa sport. Quanti fanno sport?",
          "choices": [
            "Il 60%",
            "Il 15%",
            "Il 32%",
            "Il 90%"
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
          "question": "Solo il 10% legge un giornale di carta. Quale conclusione è giustificata?",
          "choices": [
            "Pochi di questi giovani leggono il giornale di carta.",
            "I giovani non leggono.",
            "Ai giovani non interessano le notizie.",
            "I giornali costano troppo."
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
      "revisit": "*Tre su quattro* = 75%, *il doppio* = ×2, *la metà* = ÷2, *gli altri* = the rest. Read, compare, conclude, and stop there. The chart doesn’t say why: *Sembra che…*, *I dati suggeriscono che…*"
    },
    {
      "id": "Recipe",
      "ced": "1.C.2, 1.C.3",
      "title": "Instructional Guidance: More Than a Recipe",
      "minutes": 8,
      "summary": "Pesto comes from Genoa, and it is made without heat. Listen for the order of the ingredients, and for what the last sentence says about pasta and about people who come to the table late.",
      "body": "### Listen for the order\n| Italian | What comes first? |\n| --- | --- |\n| Prima di aggiungere il formaggio, unisca il basilico. | Basil first, then cheese |\n| Alla fine versi l’olio. | Oil is the last ingredient |\n| Solo quando il pesto è pronto, butti la pasta. | Pesto first, then cook the pasta |\n\n### New words\nYou will hear words that you don’t know. Use what is around them: what does the cook have in their hands, and what comes next?\n- ***pesti*** *nel mortaio*: it gave *pesto* its name, so it means “crush”\n- ***a filo***: *filo* is a thread, so you pour the oil in a thin stream\n- ***scolare***: you do it with pasta when it is cooked, so it means “to drain”\n- ***butti*** *la pasta*: literally “throw,” here “put it in the water”\n\n### What the recipe tells you about people\nInstructions also carry values. Ask who the food is for, when it is made and who helps.\n\nCall everybody to the table **before** you drain the pasta, not after. Pasta doesn’t wait: people wait for the pasta. So the cook decides the time, and everybody eats **at the same moment**. It is one small rule, and it explains a lot about an Italian family lunch.",
      "blocks": [
        {
          "type": "sim",
          "sim": "listen-lab",
          "props": {
            "preset": "it-recipe"
          }
        },
        {
          "type": "sim",
          "sim": "timeline-order",
          "props": {
            "title": "In che ordine si fa?",
            "hideYears": true,
            "instruction": "tap the steps in the order the cook does them",
            "events": [
              {
                "year": 1,
                "label": "Lavare il basilico"
              },
              {
                "year": 2,
                "label": "Pestare aglio, pinoli e sale"
              },
              {
                "year": 3,
                "label": "Unire il basilico"
              },
              {
                "year": 4,
                "label": "Aggiungere il formaggio"
              },
              {
                "year": 5,
                "label": "Versare l’olio"
              },
              {
                "year": 6,
                "label": "Cuocere la pasta"
              },
              {
                "year": 7,
                "label": "Mescolare la pasta con il pesto"
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "Che cosa si aggiunge prima del formaggio?",
        "choices": [
          "Il basilico",
          "L’olio",
          "La pasta",
          "L’acqua"
        ],
        "answer": 0,
        "explanations": [
          "Correct. *Prima di aggiungere il formaggio, unisca il basilico.*",
          "Incorrect. It comes at the end.",
          "Incorrect. You cook it when the pesto is ready.",
          "Incorrect. It isn’t an ingredient here."
        ]
      },
      "checkpoints": [
        {
          "question": "Quando si butta la pasta?",
          "choices": [
            "Quando il pesto è pronto",
            "Mentre si lava il basilico",
            "Prima di pestare l’aglio",
            "Quando tutti hanno finito di mangiare"
          ],
          "answer": 0,
          "explanations": [
            "Correct. *Solo quando il pesto è pronto.*",
            "Incorrect. That is the first step.",
            "Incorrect. The garlic comes much earlier.",
            "Incorrect. They eat the pasta."
          ]
        },
        {
          "question": "Che cosa suggerisce l’ultima frase?",
          "choices": [
            "La pasta va mangiata subito, tutti insieme",
            "La pasta è buona anche fredda",
            "Ognuno mangia quando vuole",
            "Il pesto si deve scaldare molto"
          ],
          "answer": 0,
          "explanations": [
            "Correct. Everybody has to be at the table before the pasta is drained.",
            "Incorrect. Then nobody would have to hurry.",
            "Incorrect. It is the opposite.",
            "Incorrect. You must never heat it."
          ]
        }
      ],
      "revisit": "Wash, crush, basil, cheese, oil, pasta, mix. *Prima di X, faccia Y* means that Y comes first. No heat for the pesto. Everybody at the table before the pasta is drained: people wait for pasta."
    },
    {
      "id": "Literature",
      "ced": "1.C.2, 1.C.3",
      "title": "Literary Text: Leopardi, Il venditore d’almanacchi",
      "minutes": 9,
      "summary": "On New Year’s Eve, a man asks a street seller if the new year will be happy. The seller says yes. A few simple questions later, we understand that he has never had a happy year. He never says so.",
      "body": "### The situation\n**Giacomo Leopardi** (1798–1837) is one of Italy’s great poets. This short dialogue from 1832 has only two characters: a poor man who sells **almanacs** (calendars with advice for the year) and a **passeggere**, a man who is walking by.\n\n### The happy answer\n> *«Credete che sarà felice quest’anno nuovo?»*  \n> *«Oh illustrissimo sì, certo.»*\n\n“Do you think that this new year will be happy?” “Oh yes, sir, certainly.” But what else can he say? He is **selling** calendars.\n\n### The questions get harder\nThe man asks: happy like which year? Like last year? Like one of the last **twenty**? The seller can’t name a single one.\n\n> *«Non vi ricordate di nessun anno in particolare, che vi paresse felice?»*  \n> *«No in verità, illustrissimo.»*\n\n“You don’t remember any year in particular that seemed happy to you?” “No, in truth, sir.” Then: would he live his life again, exactly as it was? *«Cotesto non vorrei»*: that, no.\n\n### The conclusion\nThe man says that life is beautiful, but not the life that we know:\n\n> *«non la vita passata, ma la futura»*\n\n“not the past life, but the future one.” We call the future happy **because we don’t know it**. Then he says, politely, that next year everything will be fine, and buys the most beautiful almanac. Does he believe it? Look at the seller’s last answer: *«Speriamo»*, “let’s hope so.”\n\n### Infer like this\n```apex-steps\n{\"title\":\"Il passeggere crede davvero nell’anno nuovo?\",\"steps\":[{\"title\":\"What he says\",\"body\":\"He says that next year chance will treat everyone well.\"},{\"title\":\"What he has shown\",\"body\":\"His questions have just proved that no year was happy, for the seller or for anyone else.\"},{\"title\":\"What he does\",\"body\":\"He asks *Non è vero?*, buys an almanac and leaves. He doesn’t want to take the man’s hope away.\"}],\"answer\":\"Probably not. His words are kind and a little ironic: he understands that people need hope, even without a reason.\"}\n```\n\n### Old forms\n*Vorreste, ricordate, voi*: in 1832, *voi* was the polite form for one person. Today you would say *Lei*. *Cotesto* means “that,” and you still hear it in Tuscany.",
      "blocks": [
        {
          "type": "sim",
          "sim": "timeline-order",
          "props": {
            "title": "In che ordine va avanti il dialogo?",
            "hideYears": true,
            "instruction": "tap the moments in the order of the text",
            "events": [
              {
                "year": 1,
                "label": "Il venditore offre gli almanacchi."
              },
              {
                "year": 2,
                "label": "Dice che l’anno nuovo sarà felice."
              },
              {
                "year": 3,
                "label": "Non ricorda nessun anno felice."
              },
              {
                "year": 4,
                "label": "Non vuole rifare la stessa vita."
              },
              {
                "year": 5,
                "label": "Il passeggere parla della vita futura."
              },
              {
                "year": 6,
                "label": "Il passeggere compra un almanacco."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "Perché il venditore dice subito di sì?",
        "choices": [
          "Vende almanacchi e vuole essere gentile",
          "Ha letto il futuro",
          "Ha avuto vent’anni felici",
          "Non ha capito la domanda"
        ],
        "answer": 0,
        "explanations": [
          "Correct. A happy new year is good for his business, and it is what people say.",
          "Incorrect. Later he can’t give any reason.",
          "Incorrect. He can’t remember one.",
          "Incorrect. He answers clearly."
        ]
      },
      "checkpoints": [
        {
          "question": "Che cosa si capisce quando il venditore non ricorda un anno felice?",
          "choices": [
            "La sua vita è stata difficile, anche se non lo dice",
            "Ha una pessima memoria",
            "È molto giovane",
            "Non gli piace il passeggere"
          ],
          "answer": 0,
          "explanations": [
            "Correct. Twenty years and not one happy one: the reader draws the conclusion.",
            "Incorrect. He remembers how long he has sold almanacs.",
            "Incorrect. He has worked for twenty years.",
            "Incorrect. He is polite to the end."
          ]
        },
        {
          "question": "Secondo il dialogo, perché speriamo nel futuro?",
          "choices": [
            "Perché non lo conosciamo ancora",
            "Perché il passato è stato perfetto",
            "Perché gli almanacchi dicono la verità",
            "Perché i ricchi sono felici"
          ],
          "answer": 0,
          "explanations": [
            "Correct. The beautiful life is the one we don’t know.",
            "Incorrect. Nobody wants to live it again.",
            "Incorrect. They are only the reason for the conversation.",
            "Incorrect. Even the prince wouldn’t start again."
          ]
        }
      ],
      "revisit": "Leopardi, 1832. *Sarà felice quest’anno nuovo?* The seller says yes, but he can’t name one happy year. The reader understands what he doesn’t say. Hope lives in *la vita futura*, because we don’t know it. *Speriamo.*"
    },
    {
      "id": "Presentation",
      "ced": "2.B.2, 2.B.3, 2.C.4, 2.C.5, 3.A.3",
      "title": "Project Presentation: Sources and Meaning",
      "minutes": 11,
      "summary": "In Unit 3 you built one factor. Now raise the score: join information from several sources, name each source while you speak, explain why the practice matters to people, and correct yourself calmly when something goes wrong.",
      "body": "### What separates 1 point from 2\n| Row | 1 point | 2 points |\n| --- | --- | --- |\n| Task | One or two factors with details, or a list of three | **Three factors**, each explained with research |\n| Culture | Describes a product or practice | Explains the **value or belief** behind it |\n| Organization | The same few connectors | Introduction, conclusion, **varied** connectors |\n| Delivery | Uneven pace, some long pauses | Even pace, clear, little hesitation |\n\nLanguage has 3 points, so the whole presentation has 11. You don’t have to fill all three minutes if your answer is complete.\n\n### Name your sources aloud (2.C.5)\n| Italian | Job |\n| --- | --- |\n| Secondo un rapporto di… | Name an organization |\n| In un articolo del Corriere della Sera ho letto che… | Name a newspaper |\n| Come spiega … in un’intervista | Name a person |\n| In base ai dati di… | Introduce a number |\n| Entrambe le fonti mostrano che… | Join two sources |\n\n### Join two sources (2.C.4)\n```apex-steps\n{\"title\":\"Topic: In che modo la cucina rafforza la comunità?\",\"steps\":[{\"title\":\"Source 1: the fact\",\"body\":\"*Secondo l’UNESCO, la cucina italiana fa parte del patrimonio immateriale dal 2025.*\"},{\"title\":\"Source 2: the people\",\"body\":\"*In un’intervista, una signora di Bologna racconta che insegna ai nipoti a fare i tortellini.* (This interview is an invented example. Use a real one.)\"},{\"title\":\"Join them\",\"body\":\"*Entrambe le fonti mostrano che cucinare non serve solo a mangiare: serve a trasmettere una storia.*\"},{\"title\":\"Say why it matters\",\"body\":\"*Questo riflette l’idea che la famiglia si costruisce anche intorno a un tavolo.*\"}],\"answer\":\"A fact, a voice, a conclusion that needs both sources, and the belief behind the practice.\"}\n```\n\n### Correct yourself (2.B.2)\nIf you notice a mistake that changes the meaning, correct it in a few words and go on. This is **not** penalized. Say *scusi, volevo dire…* or *anzi…*, and go on.\n\n### Sounds that change the meaning (2.B.3)\n- **Double consonants**: *nono* (ninth) and *nonno* (grandfather), *casa* (house) and *cassa* (cash desk)\n- **The accent**: *papa* (pope) and *papà* (dad), *pero* (pear tree) and *però* (but)\n- ***ce, ci* and *che, chi***: *cena* (dinner) starts like “ch” in “chair,” *che* like “k”\n- ***gli* and *gn***: *famiglia*, *ogni*. Keep them soft and short\n\nAn accent is fine. The guidelines ask whether a listener can understand you without effort.",
      "blocks": [
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "Che cosa manca a questa frase?",
            "buckets": [
              "Needs a source",
              "Needs the belief",
              "Complete"
            ],
            "items": [
              {
                "label": "Milioni di italiani pranzano insieme la domenica.",
                "bucket": 0,
                "why": "It is a number without a source."
              },
              {
                "label": "La domenica molte nonne preparano la pasta con i nipoti.",
                "bucket": 1,
                "why": "It describes a practice. Why do people do it?"
              },
              {
                "label": "Secondo l’UNESCO, cucinare insieme unisce le generazioni, il che riflette il valore della famiglia.",
                "bucket": 2,
                "why": "It has a source, a practice and a value."
              },
              {
                "label": "Molti studi dicono che la dieta mediterranea fa bene.",
                "bucket": 0,
                "why": "“Many studies” isn’t a source. Name one."
              },
              {
                "label": "In base ai dati dell’UNESCO, la cucina italiana è nella lista dal 2025.",
                "bucket": 1,
                "why": "It names a source and a fact, but not what it means to people."
              },
              {
                "label": "Come spiega una cuoca in un’intervista, si cucina per gli altri perché è un modo di voler bene.",
                "bucket": 2,
                "why": "It explains the practice with a belief and names the source."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "Quale frase cita bene una fonte?",
        "choices": [
          "Secondo l’UNESCO, la cucina italiana è patrimonio immateriale dal 2025.",
          "Ho letto su internet che la cucina è importante.",
          "La cucina italiana è in una lista dal 2025.",
          "Le mie fonti sono molto buone."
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
          "question": "Quale frase collega due fonti?",
          "choices": [
            "Sia il rapporto sia l’intervista mostrano che la cucina unisce le famiglie.",
            "Il rapporto parla di una lista. L’intervista parla di una nonna.",
            "Io penso che mangiare insieme sia bello.",
            "Il rapporto dice che la cucina è in una lista."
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
          "question": "Ti accorgi di aver usato una parola sbagliata. Che cosa fai?",
          "choices": [
            "Mi correggo in poche parole e vado avanti",
            "Ricomincio dall’inizio",
            "Chiedo scusa per molto tempo",
            "Non dico niente, anche se la frase non è chiara"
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
      "revisit": "Name the source aloud: *Secondo…*, *In base ai dati di…* Join two sources: *Entrambe le fonti mostrano che…* Add the belief: *Questo riflette…* Mistake? *Scusi, volevo dire…* and go on."
    },
    {
      "id": "Q&A",
      "ced": "2.A.1, 2.A.4, 2.B.1, 2.B.4, 2.C.1, 3.A.2",
      "title": "Project Q&A: Answer the Whole Question",
      "minutes": 10,
      "summary": "Many answers lose points because they answer only half of the question, or a different one. Listen for the question word and count the parts. Then use the 40 seconds: answer, example, meaning. Keep the same polite form from the first question to the last.",
      "body": "### Listen for the task\n| Italian | What it asks for |\n| --- | --- |\n| Che cosa ha scoperto…? | a fact from your research |\n| Che cosa consiglierebbe a…? | advice, with *gli consiglierei di…* |\n| In che cosa è simile o diverso…? | a comparison with examples |\n| Secondo Lei, perché…? | a reason, with a value |\n| Che cosa preferisce…? Che cosa pensa di…? | your opinion, and why |\n\n### Count the parts\n*Che cosa ha scoperto di inaspettato, e perché l’ha sorpresa?* has **two** parts. Write a **1** and a **2** on your paper, and cross them out while you speak.\n\n```apex-steps\n{\"title\":\"Che cosa ha scoperto di inaspettato, e perché l’ha sorpresa?\",\"steps\":[{\"title\":\"Part 1: answer\",\"body\":\"*Ho scoperto che l’UNESCO non protegge una ricetta, ma il modo di cucinare insieme.*\"},{\"title\":\"Part 2: the reason\",\"body\":\"*Mi ha sorpreso perché pensavo a piatti famosi come la pizza.*\"},{\"title\":\"Example\",\"body\":\"*In molte famiglie, per esempio, i bambini imparano a fare la pasta con i nonni la domenica.*\"},{\"title\":\"Meaning\",\"body\":\"*Questo dimostra che per molti italiani il tempo passato insieme conta quanto il cibo.*\"}],\"answer\":\"Both parts are answered in the first two sentences. The rest adds an example and a cultural reflection.\"}\n```\n\n### Stock phrases: once, not four times\n*È una bella domanda*, *mi faccia pensare un attimo*: one of them can help **once**. If all four answers begin this way, you lose about ten seconds, and it sounds memorized. A better way to win time is to use the words of the question: *La cosa che mi ha sorpreso di più è…*\n\n### Stay formal\nThe person who asks is someone you don’t know: *Lei, Le, Suo*. Mistakes often slip in with short words: *sai*, *guarda*, *la tua città*. Say *sa*, *guardi*, *la Sua città*.\n\n### If a word is missing (2.B.1)\nYou don’t know “rolling pin”? Say *l’oggetto di legno che si usa per stendere la pasta*. Start with *è una cosa che serve per…* or *è il posto dove…*\n\n### Your turn\nPrepare your own project topic, or use this one: **In che modo un’abitudine quotidiana rafforza una comunità?** The four questions in the simulation fit any topic.",
      "blocks": [
        {
          "type": "sim",
          "sim": "qa-lab",
          "props": {
            "preset": "it"
          }
        },
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "Che cosa ha scoperto di inaspettato, e perché l’ha sorpresa?",
            "buckets": [
              "Answers fully",
              "Answers half",
              "Answers something else"
            ],
            "items": [
              {
                "label": "Ho scoperto che la lista protegge un’abitudine, e mi ha sorpreso perché pensavo a una ricetta.",
                "bucket": 0,
                "why": "It gives the discovery and the reason."
              },
              {
                "label": "Ho scoperto che la lista protegge un’abitudine.",
                "bucket": 1,
                "why": "It gives the discovery, but not why it was surprising."
              },
              {
                "label": "Ho cercato in diversi giornali e ho preso appunti.",
                "bucket": 2,
                "why": "It explains how you worked. Nobody asked that."
              },
              {
                "label": "Sono rimasto davvero molto sorpreso.",
                "bucket": 1,
                "why": "It says that you were surprised, but not by what."
              },
              {
                "label": "Non mi aspettavo pranzi di tre ore, perché a casa mia si mangia in venti minuti.",
                "bucket": 0,
                "why": "Both parts are there: what, and why."
              },
              {
                "label": "Nella mia città si mangia spesso davanti alla TV.",
                "bucket": 2,
                "why": "It is a comparison. That is a different question."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "Che cosa consiglierebbe a chi è invitato a pranzo in Italia? Qual è la migliore prima frase?",
        "choices": [
          "Gli consiglierei di arrivare con un dolce e di non avere fretta.",
          "Lei mi chiede che cosa consiglierei a chi è invitato a pranzo.",
          "È una bella domanda, mi faccia pensare un minuto.",
          "Ho trovato le informazioni in tre giornali."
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
          "question": "In una conversazione formale, quale frase è fuori posto?",
          "choices": [
            "Sai, la tua città dovrebbe fare lo stesso.",
            "Le consiglio di andarci la domenica.",
            "Come Lei sa, il pranzo dura a lungo.",
            "Mi sembra importante perché unisce le persone."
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
          "question": "Quale risposta ottiene i due punti di cultura?",
          "choices": [
            "In Italia il pranzo della domenica dura ore; da noi si mangia in fretta, perché si dà più valore a quello che si fa dopo.",
            "Da noi è molto diverso dall’Italia in tante cose.",
            "In Italia la domenica si mangia la pasta.",
            "Tutti gli italiani amano la pizza e parlano con le mani."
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
      "revisit": "Count the parts of the question. Answer in the first sentence, then give an example, then a meaning. *Gli consiglierei di…* for advice. Stay with *Lei*. A stock phrase once, not four times."
    }
  ]
};

export default pack;
