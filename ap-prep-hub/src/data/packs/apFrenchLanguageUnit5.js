/**
 * AP French Language and Culture Unit 5: Contemporary Life — study pack.
 *
 * Written against the AP French Language and Culture CED effective Fall 2026 (Unit 5: 1.C.2, 1.C.3 and the 2.A–3.A objectives it lists,
 * and the Project Presentation and Project Q&A scoring guidelines). Essential questions and contexts follow the CED's
 * French wording. The interview, the chart and the recipe are original practice material, and all their numbers are made up.
 * The quotations are from Montesquieu, Lettres persanes, letter 30 (1721, public domain), in modern spelling.
 * The textbook map lists no McCreary book for this course.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const pack = {
  "slug": "ap-french-language-and-culture/unit-5",
  "subject": "AP French Language and Culture",
  "unit": "Unit 5: Contemporary Life",
  "examWeight": "no unit weighting (the course project counts for 35% of the score)",
  "intro": "Daily life in French-speaking communities: work, food, free time and travel. The skills for this unit are drawing conclusions, understanding what an interview, a chart, a recipe and a literary text suggest without saying it, and speaking about your own project.",
  "sections": [
    {
      "id": "Theme",
      "ced": "Unit 5 overview, 3.A.2, 3.A.3",
      "title": "Contemporary Life: The Theme",
      "minutes": 8,
      "summary": "Unit 5 is about ordinary days: how people work, eat, rest and travel, and what these habits say about their values. Good examples are the French meal, Senegal’s téranga, the 35-hour week and the Youth Olympic Games in Dakar.",
      "body": "### Essential questions\n- **Comment la vie contemporaine a-t-elle changé au cours des vingt dernières années ?** (How has daily life changed?)\n- **Quel impact les valeurs et les traditions culturelles ont-elles sur la vie contemporaine ?** (What do values and traditions do to it?)\n- **Qu’est-ce qui influence l’interprétation et la perception de ce qui est valorisé dans la vie contemporaine ?** (What shapes our idea of what matters?)\n\n### Recommended contexts\n| Context | French |\n| --- | --- |\n| Education and career | L’éducation et le monde du travail |\n| Entertainment and media | Le divertissement et les médias |\n| Food and health | La nourriture et la santé |\n| Pop culture | La culture populaire |\n| Sports and leisure | Le sport et les loisirs |\n| Travel and tourism | Les voyages et le tourisme |\n\n### Everyday life, four examples\n- **Le repas gastronomique des Français.** It has been on UNESCO’s list of intangible heritage since 2010. The list doesn’t protect a dish. It protects the custom of celebrating important moments around a table.\n- **La téranga (Sénégal).** A Wolof word for hospitality, sharing and respect. You see it when people eat *thiéboudienne*, rice and fish, from one big dish, and a guest is always welcome.\n- **Les 35 heures (France).** Since the year 2000, the legal working week has been 35 hours. People still argue about it, but the idea is clear: time away from work has value.\n- **Dakar 2026.** In the fall of 2026, Senegal hosted the Youth Olympic Games. It was the first Olympic event ever held in Africa.\n\n### Compare and reflect\nIn this unit you go one step further than *product, practice, perspective*. You **compare** two communities, and you say **why it matters** to the people there.\n\n```apex-steps\n{\"title\":\"Comparez : le plat partagé au Sénégal et un repas chez vous\",\"steps\":[{\"title\":\"Name the practice\",\"body\":\"*Au Sénégal, on mange souvent le thiéboudienne tous ensemble, dans un seul grand plat.*\"},{\"title\":\"Compare with an example\",\"body\":\"*Chez moi, en revanche, chacun a son assiette, et nous mangeons rarement à la même heure.*\"},{\"title\":\"Name the values\",\"body\":\"*Pour les Sénégalais, partager le plat montre le respect. Chez nous, on tient surtout à l’indépendance.*\"},{\"title\":\"Say why it matters\",\"body\":\"*C’est important, car même un visiteur inattendu trouve sa place autour du plat.*\"}],\"answer\":\"Two communities, one example from each, the value behind each one, and a reason why it matters.\"}\n```",
      "blocks": [
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "La phrase décrit, compare ou réfléchit ?",
            "buckets": [
              "Describes",
              "Compares",
              "Reflects"
            ],
            "items": [
              {
                "label": "Le dimanche, beaucoup de familles déjeunent ensemble.",
                "bucket": 0,
                "why": "It tells what people do."
              },
              {
                "label": "En France, on dîne plus tard que dans mon pays.",
                "bucket": 1,
                "why": "It puts two communities side by side."
              },
              {
                "label": "Un long repas montre que le temps passé ensemble compte plus que la rapidité.",
                "bucket": 2,
                "why": "It explains what the practice means."
              },
              {
                "label": "Le thiéboudienne se prépare avec du riz et du poisson.",
                "bucket": 0,
                "why": "It describes a product."
              },
              {
                "label": "Contrairement à ma famille, on mange dans un seul grand plat.",
                "bucket": 1,
                "why": "*Contrairement à* opens a comparison."
              },
              {
                "label": "Ces Jeux sont importants parce qu’ils ont donné de la fierté à tout un continent.",
                "bucket": 2,
                "why": "It says why it matters to people."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "Quelle valeur la téranga exprime-t-elle ?",
        "choices": [
          "L’accueil et le partage",
          "Le goût du travail rapide",
          "L’amour du luxe",
          "Le besoin d’être seul"
        ],
        "answer": 0,
        "explanations": [
          "Correct. A guest is always welcome at the common dish.",
          "Incorrect. It has nothing to do with speed.",
          "Incorrect. A shared dish of rice isn’t a luxury.",
          "Incorrect. It is the opposite."
        ]
      },
      "checkpoints": [
        {
          "question": "Quelle phrase compare deux communautés ?",
          "choices": [
            "Au Sénégal, on partage un seul plat ; chez moi, chacun a son assiette.",
            "Le thiéboudienne est très bon.",
            "Le repas français est inscrit à l’UNESCO depuis 2010.",
            "Beaucoup de gens mangent du riz."
          ],
          "answer": 0,
          "explanations": [
            "Correct. It gives an example from each place.",
            "Incorrect. This is an opinion about one dish.",
            "Incorrect. This is a fact about one place.",
            "Incorrect. This describes one habit."
          ]
        },
        {
          "question": "Quelle phrase réfléchit à l’importance d’une pratique ?",
          "choices": [
            "Le repas du dimanche garde le lien entre les générations.",
            "Le repas commence à midi et demi.",
            "Il faut mettre la table.",
            "On mange une entrée, un plat et un dessert."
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
      "revisit": "Describe, then compare (*en revanche*, *contrairement à*), then reflect (*c’est important, car…*). Téranga: one dish, and a place for every guest. The French meal is on UNESCO’s list as a custom, not as a recipe."
    },
    {
      "id": "Vocabulary",
      "ced": "2.A.2, 2.A.3",
      "title": "Words and Idioms for Daily Life",
      "minutes": 8,
      "summary": "Variety earns points: the top score for language asks for a wide range of words and expressions that fit the culture. Learn words in groups, and learn a few idioms that you can use in almost any conversation about daily life.",
      "body": "### Daily life\n| French | English |\n| --- | --- |\n| les loisirs | leisure |\n| le temps libre | free time |\n| l’emploi du temps | schedule |\n| le salaire | salary |\n| les études supérieures | higher education |\n| un stage | internship |\n| le bien-être | well-being |\n| fait maison | homemade |\n| le rythme de vie | pace of life |\n| une série | TV series |\n| l’hébergement | place to stay |\n| profiter de | to make the most of |\n\n### Four idioms\n- **faire d’une pierre deux coups**: to get two things done at once. *Je vais au travail à vélo : je fais d’une pierre deux coups.*\n- **métro, boulot, dodo**: the daily routine of commute, work, sleep. *Il veut sortir du « métro, boulot, dodo ».*\n- **aller droit au but**: to get to the point. *Je vais droit au but : nous avons besoin de repos.*\n- **mettre la main à la pâte**: to join in and help. *Le dimanche, toute la famille met la main à la pâte.*\n\nUse an idiom **once**, where it fits. Three in one answer sound memorized.\n\n### False friends\n- ***assister à***: to attend. “To assist” is *aider*\n- ***une journée***: a day. “A journey” is *un voyage*\n- ***passer un examen***: to take an exam. “To pass” is *réussir*\n- ***la location***: a rental. “Location” is *un endroit*\n\n### Say it better\n```apex-steps\n{\"title\":\"Améliorez : « Les gens travaillent beaucoup et n’ont pas de temps. »\",\"steps\":[{\"title\":\"A more exact word\",\"body\":\"*Les gens* → *les jeunes qui viennent de finir leurs études*\"},{\"title\":\"A richer structure\",\"body\":\"*travaillent beaucoup* → *à force de travailler*, “from working so much”\"},{\"title\":\"An expression that fits\",\"body\":\"*n’ont pas de temps* → *ils ont du mal à profiter de leur temps libre*\"}],\"answer\":\"À force de travailler, les jeunes qui viennent de finir leurs études ont du mal à profiter de leur temps libre.\"}\n```",
      "blocks": [
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "les loisirs",
              "back": "leisure"
            },
            {
              "front": "le temps libre",
              "back": "free time"
            },
            {
              "front": "l’emploi du temps",
              "back": "schedule"
            },
            {
              "front": "le salaire",
              "back": "salary"
            },
            {
              "front": "les études supérieures",
              "back": "higher education"
            },
            {
              "front": "un stage",
              "back": "internship"
            },
            {
              "front": "le bien-être",
              "back": "well-being"
            },
            {
              "front": "fait maison",
              "back": "homemade"
            },
            {
              "front": "le rythme de vie",
              "back": "pace of life"
            },
            {
              "front": "une série",
              "back": "TV series"
            },
            {
              "front": "l’hébergement",
              "back": "place to stay"
            },
            {
              "front": "profiter de",
              "back": "to make the most of"
            },
            {
              "front": "faire d’une pierre deux coups",
              "back": "to get two things done at once"
            },
            {
              "front": "métro, boulot, dodo",
              "back": "the daily routine of commute, work, sleep"
            },
            {
              "front": "aller droit au but",
              "back": "to get to the point"
            },
            {
              "front": "mettre la main à la pâte",
              "back": "to join in and help"
            }
          ]
        },
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "À quel groupe appartient le mot ?",
            "buckets": [
              "Travail et études",
              "Loisirs et voyages",
              "Santé"
            ],
            "items": [
              {
                "label": "le salaire",
                "bucket": 0,
                "why": "The money you earn."
              },
              {
                "label": "l’hébergement",
                "bucket": 1,
                "why": "A place to stay on a trip."
              },
              {
                "label": "le bien-être",
                "bucket": 2,
                "why": "Feeling well."
              },
              {
                "label": "un stage",
                "bucket": 0,
                "why": "An internship."
              },
              {
                "label": "un repas équilibré",
                "bucket": 2,
                "why": "It is part of eating well."
              },
              {
                "label": "une série",
                "bucket": 1,
                "why": "Something you watch in your free time."
              },
              {
                "label": "les horaires de bureau",
                "bucket": 0,
                "why": "Working hours."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "Que veut dire « assister à un concert » ?",
        "choices": [
          "Être présent à un concert",
          "Aider pendant un concert",
          "Organiser un concert",
          "Écouter un concert à la maison"
        ],
        "answer": 0,
        "explanations": [
          "Correct. *Assister à* means “to attend.”",
          "Incorrect. That is *aider*. It is a false friend.",
          "Incorrect. The word says nothing about organizing.",
          "Incorrect. You have to be there."
        ]
      },
      "checkpoints": [
        {
          "question": "Quelle phrase emploie bien une expression ?",
          "choices": [
            "Je vais au travail à pied et je fais d’une pierre deux coups : je bouge et j’économise.",
            "Je fais d’une pierre deux coups parce que j’ai faim.",
            "Je vais droit au but pour acheter du pain.",
            "Je mets la main à la pâte pour dormir."
          ],
          "answer": 0,
          "explanations": [
            "Correct. It names the two things that are done at once.",
            "Incorrect. There is only one thing, so the idiom doesn’t fit.",
            "Incorrect. *Aller droit au but* means to get to the point.",
            "Incorrect. The idiom means that you help with some work."
          ]
        },
        {
          "question": "Quelle phrase est plus précise que « les jeunes ont des problèmes d’argent » ?",
          "choices": [
            "Avec leur premier salaire, beaucoup de jeunes n’arrivent pas à louer un studio.",
            "Les jeunes ont des choses difficiles.",
            "Les gens ont des problèmes et des problèmes.",
            "L’argent est un gros problème pour les gens."
          ],
          "answer": 0,
          "explanations": [
            "Correct. It says who, what problem and with what result.",
            "Incorrect. *Choses* is vague.",
            "Incorrect. It repeats the same word.",
            "Incorrect. It is no more exact than the first sentence."
          ]
        }
      ],
      "revisit": "Swap vague words (*les gens*, *des choses*, *bien*) for exact ones (*les lycéens*, *l’emploi du temps*, *bénéfique*). One idiom, in the right place. *Assister à* = attend, *passer un examen* = take an exam."
    },
    {
      "id": "Interview",
      "ced": "1.C.2, 1.C.3",
      "title": "Interview: What Isn’t Said",
      "minutes": 9,
      "summary": "People often don’t say the important thing. They make a joke, change the subject or give an example, and expect you to understand. An inference is a conclusion that the text supports but doesn’t state. If you can’t point to the words behind it, it is a guess.",
      "body": "### Three kinds of statement\n- **Said**: the words are there.\n- **Implied**: the words lead you to it. You can show which ones.\n- **Not supported**: it may be true, but nothing in the text shows it. Many wrong answers are of this kind.\n\n### Signals\n| French | What it may mean |\n| --- | --- |\n| Disons que… | A polite way to say something unpleasant |\n| Ça dépend… | Not a full yes |\n| Ce n’est pas mal. | Often real praise |\n| On verra. | Probably not |\n| Another question as an answer | The person avoids the topic |\n\n### Who is speaking?\nRead the short introduction **before** you listen. It tells you who the speakers are. Then listen for who **asks** and who **answers**: the opinion is almost always in the answers. In this interview, a journalist talks with the owner of a restaurant.\n\n### From words to conclusion\n```apex-steps\n{\"title\":\"« Si vous voulez une table un samedi, appelez-moi trois semaines avant. »\",\"steps\":[{\"title\":\"What is said?\",\"body\":\"You have to call three weeks before a Saturday.\"},{\"title\":\"When is this necessary?\",\"body\":\"Only if the tables are always taken.\"},{\"title\":\"Conclusion\",\"body\":\"The restaurant is full on Saturdays, so business is good.\"},{\"title\":\"Check\",\"body\":\"Which words show it? *Trois semaines avant*. Does anything in the text go against it? No.\"}],\"answer\":\"The owner never says “we are successful,” but the words support it.\"}\n```",
      "blocks": [
        {
          "type": "sim",
          "sim": "listen-lab",
          "props": {
            "preset": "fr-life"
          }
        },
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "C’est dit, suggéré, ou on ne sait pas ?",
            "buckets": [
              "Said",
              "Implied",
              "Not supported"
            ],
            "items": [
              {
                "label": "L’idée vient de la grand-mère.",
                "bucket": 0,
                "why": "It is said directly."
              },
              {
                "label": "La première semaine, peu de clients sont venus.",
                "bucket": 1,
                "why": "Time to clean the kitchen means that there was little to cook."
              },
              {
                "label": "La cuisine est meilleure qu’avant.",
                "bucket": 2,
                "why": "Nobody talks about the food."
              },
              {
                "label": "Le restaurant a beaucoup de succès maintenant.",
                "bucket": 1,
                "why": "People have to call three weeks ahead."
              },
              {
                "label": "Les clients laissent leur téléphone dans une boîte.",
                "bucket": 0,
                "why": "It is said at the start."
              },
              {
                "label": "Lucie utilise encore son téléphone au travail.",
                "bucket": 1,
                "why": "A simple question gets no clear answer."
              },
              {
                "label": "La grand-mère voulait fermer le restaurant.",
                "bucket": 2,
                "why": "The grandmother complained about silence, not about business."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "Que veut dire Lucie par « j’ai eu beaucoup de temps pour nettoyer la cuisine » ?",
        "choices": [
          "Que peu de clients sont venus",
          "Que la cuisine était très sale",
          "Que le restaurant était fermé",
          "Que sa grand-mère cuisinait seule"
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
          "question": "Pourquoi la grand-mère voulait-elle une boîte ?",
          "choices": [
            "Parce que les clients regardaient leur téléphone au lieu de parler",
            "Parce qu’on volait des téléphones",
            "Parce qu’il y avait trop de tables prises",
            "Parce que les clients photographiaient leurs plats"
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
          "question": "Que peut-on déduire de la dernière réponse de Lucie ?",
          "choices": [
            "Elle ne laisse pas toujours son téléphone dans la boîte",
            "Elle n’a pas de téléphone",
            "Elle s’entend mal avec sa grand-mère",
            "La grand-mère ne vient plus au restaurant"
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
      "revisit": "Said, implied or not supported? Point to the words. *Beaucoup de temps pour nettoyer* = few guests. *Trois semaines avant* = always full. A question instead of an answer often hides a *non*."
    },
    {
      "id": "Data",
      "ced": "1.C.2",
      "title": "Audio and Chart: How Far Can You Go?",
      "minutes": 9,
      "summary": "A speaker says “three out of four” and the chart shows 75%. First match the words to the numbers. Then ask what you may conclude. A chart shows how many, but it almost never shows why, and it speaks only about the people who were asked.",
      "body": "### Number words\n| French | Meaning |\n| --- | --- |\n| trois sur quatre | three out of four |\n| un quart | a quarter |\n| deux fois plus | twice as many (as the group before) |\n| dix points derrière | ten points behind |\n| un sur dix | one in ten |\n| deux sur cinq | two out of five |\n| près d’un tiers | almost a third |\n| deux fois moins | half as many |\n| les autres | everyone else, so the bars add up to 100 |\n\n### One or two words per point\nWhile you listen, don’t write sentences. Write **one or two words** and a number for each main point.\n\n### Three steps up, and one too many\nThe chart says that 10% read a printed newspaper.\n\n1. **Read**: one in ten reads a printed newspaper.\n2. **Compare**: that is far fewer than the 75% who see their friends.\n3. **Conclude**: on a free Saturday, being with friends matters more to these young people than news on paper.\n4. **Too far**: “Young people don’t read.” The chart didn’t ask about books or phones.\n\n### Say it carefully\n| French | Use it for |\n| --- | --- |\n| La plupart des jeunes interrogés… | only the people who were asked |\n| Il semble que + subjunctive | a conclusion that isn’t certain |\n| Ces chiffres suggèrent que… | an inference from numbers |\n| Le graphique n’explique pas pourquoi… | a limit of the source |\n| tandis que | a comparison |\n\n(The numbers in this lesson were made up for practice.)",
      "blocks": [
        {
          "type": "sim",
          "sim": "chart-match-lab",
          "props": {
            "preset": "fr"
          }
        }
      ],
      "precheck": {
        "question": "Quelle expression correspond à 40 % ?",
        "choices": [
          "Deux jeunes sur cinq",
          "Un jeune sur quatre",
          "Près d’un tiers",
          "La moitié"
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
          "question": "30 % jouent d’un instrument, et deux fois plus font du sport. Combien font du sport ?",
          "choices": [
            "60 %",
            "15 %",
            "32 %",
            "90 %"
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
          "question": "Seulement 10 % lisent un journal papier. Quelle conclusion est justifiée ?",
          "choices": [
            "Peu de ces jeunes lisent le journal sur papier.",
            "Les jeunes ne lisent pas.",
            "Les jeunes ne s’intéressent pas à l’actualité.",
            "Les journaux sont trop chers."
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
      "revisit": "*Trois sur quatre* = 75%, *deux fois plus* = ×2, *deux fois moins* = ÷2, *les autres* = the rest. Read, compare, conclude, and stop there. The chart doesn’t say why: *Il semble que…*, *Ces chiffres suggèrent que…*"
    },
    {
      "id": "Recipe",
      "ced": "1.C.2, 1.C.3",
      "title": "Instructional Guidance: More Than a Recipe",
      "minutes": 8,
      "summary": "On February 2, many families in France make crêpes for the Chandeleur. The recipe is simple, but the last step is about luck, not about cooking. Listen for the order, and then for the tradition.",
      "body": "### Listen for the order\n| French | What comes first? |\n| --- | --- |\n| Versez ensuite le lait… | Flour and eggs first, then milk |\n| Avant de faire chauffer la poêle, laissez reposer… | Rest first, then heat the pan |\n| Pendant ce temps… | At the same time: the batter is resting |\n\n### New words\nYou will hear words that you don’t know. Use what is around them: what does the cook have in their hands, and what comes next?\n- ***remuer***: you pour milk little by little and don’t stop doing it, so it means “to stir”\n- ***une louche***: you use it to pour batter into the pan, so it is a ladle\n- ***la pâte***: flour, eggs and milk make it. Here it is the batter, not pasta (*les pâtes*)\n\n### What the recipe tells you about people\nInstructions also carry values. Ask who the food is for, when it is made and who helps.\n\nYou hold **a coin in the other hand** while you flip the crêpe. If the crêpe lands in the pan, the year will be good. Nobody needs the coin to cook. It shows that this evening is a *tradition*: people make crêpes to laugh together and to wish for luck in winter.",
      "blocks": [
        {
          "type": "sim",
          "sim": "listen-lab",
          "props": {
            "preset": "fr-recipe"
          }
        },
        {
          "type": "sim",
          "sim": "timeline-order",
          "props": {
            "title": "Dans quel ordre faut-il le faire ?",
            "hideYears": true,
            "instruction": "tap the steps in the order the cook does them",
            "events": [
              {
                "year": 1,
                "label": "Mettre la farine et les œufs"
              },
              {
                "year": 2,
                "label": "Verser le lait"
              },
              {
                "year": 3,
                "label": "Laisser reposer la pâte"
              },
              {
                "year": 4,
                "label": "Préparer le sucre et la confiture"
              },
              {
                "year": 5,
                "label": "Faire chauffer la poêle"
              },
              {
                "year": 6,
                "label": "Verser la pâte dans la poêle"
              },
              {
                "year": 7,
                "label": "Faire sauter la crêpe"
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "Que faut-il faire avant de chauffer la poêle ?",
        "choices": [
          "Laisser reposer la pâte",
          "Faire sauter la crêpe",
          "Manger la confiture",
          "Verser la pâte dans la poêle"
        ],
        "answer": 0,
        "explanations": [
          "Correct. *Avant de faire chauffer la poêle, laissez reposer la pâte une heure.*",
          "Incorrect. That is the last step.",
          "Incorrect. You only prepare it.",
          "Incorrect. The pan has to be hot first."
        ]
      },
      "checkpoints": [
        {
          "question": "Quand prépare-t-on le sucre et la confiture ?",
          "choices": [
            "Pendant que la pâte repose",
            "Avant de mettre la farine",
            "Quand la crêpe saute",
            "Le lendemain"
          ],
          "answer": 0,
          "explanations": [
            "Correct. *Pendant ce temps* refers to the hour of rest.",
            "Incorrect. Flour and eggs come first.",
            "Incorrect. Your hands are busy then.",
            "Incorrect. Nothing in the text says this."
          ]
        },
        {
          "question": "Que suggère la pièce dans la main ?",
          "choices": [
            "C’est un jeu qui porte bonheur",
            "Les crêpes coûtent cher",
            "Il faut payer le cuisinier",
            "La poêle est trop petite"
          ],
          "answer": 0,
          "explanations": [
            "Correct. If the crêpe lands well, the year will be good.",
            "Incorrect. The coin isn’t for paying.",
            "Incorrect. Nobody is paid.",
            "Incorrect. The coin has nothing to do with the pan."
          ]
        }
      ],
      "revisit": "Flour and eggs, milk, rest, sugar meanwhile, hot pan, pour, flip. *Avant de X, faites Y* means that Y comes first. The coin brings luck: a recipe can hide a tradition."
    },
    {
      "id": "Literature",
      "ced": "1.C.2, 1.C.3",
      "title": "Literary Text: Montesquieu, Lettres persanes",
      "minutes": 9,
      "summary": "In 1721, Montesquieu lets a Persian visitor describe Paris. In his exotic clothes, Rica is a star. In European clothes, nobody sees him. He never says “Parisians are shallow,” but the reader understands.",
      "body": "### The situation\n**Montesquieu** (1689–1755) invents two Persian travelers who write letters home about France. In **letter 30**, Rica tells a friend about his first days in Paris. A foreigner sees what the locals no longer notice, so the author can criticize his own society **through someone else’s eyes**.\n\n### In Persian clothes\n> *« Les habitants de Paris sont d’une curiosité qui va jusqu’à l’extravagance. »*\n\nWhen Rica goes out, everybody runs to the window. At the theater, a hundred opera glasses point at him. People who have almost never left their room say that he looks *bien persan*, “really Persian.” How would they know? That is the joke. He even finds **his own portrait in every shop**.\n\n### In European clothes\nRica wants to know what he is really worth, so he changes his clothes. At once he falls into\n\n> *« un néant affreux »*\n\n“a terrible nothingness.” He can sit for an hour in company, and nobody looks at him or lets him speak. The man is the same. Only the **coat** is different.\n\n### The famous question\nThen somebody learns by chance that he is Persian:\n\n> *« Ah ! ah ! monsieur est Persan ? C’est une chose bien extraordinaire ! Comment peut-on être Persan ? »*\n\n“How can anyone be Persian?” It isn’t a real question. It shows that these people think their own way of life is the only normal one. The laugh is on **them**.\n\n### Infer like this\n```apex-steps\n{\"title\":\"Que pense Montesquieu des Parisiens de la lettre ?\",\"steps\":[{\"title\":\"What they do\",\"body\":\"They stare at the clothes and buy portraits, but nobody talks **with** Rica.\"},{\"title\":\"What changes\",\"body\":\"The interest ends when the clothes change. The person stays the same.\"},{\"title\":\"What they say\",\"body\":\"*Comment peut-on être Persan ?* They can’t imagine another way to live.\"}],\"answer\":\"He finds them curious but shallow, and closed to other cultures. Rica never says it. His experiment proves it.\"}\n```\n\n### Link to the unit\nThe third essential question asks what shapes our idea of what is **valued**. Montesquieu’s answer is clothes, fashion and novelty. Would it be different with a famous person today, with and without a well-known face?",
      "blocks": [
        {
          "type": "sim",
          "sim": "timeline-order",
          "props": {
            "title": "Dans quel ordre l’histoire avance-t-elle ?",
            "hideYears": true,
            "instruction": "tap the events in the order of the letter",
            "events": [
              {
                "year": 1,
                "label": "Rica arrive à Paris en habit persan."
              },
              {
                "year": 2,
                "label": "Tout le monde veut le voir."
              },
              {
                "year": 3,
                "label": "Il trouve son portrait dans les boutiques."
              },
              {
                "year": 4,
                "label": "Il met un habit européen."
              },
              {
                "year": 5,
                "label": "Plus personne ne le regarde."
              },
              {
                "year": 6,
                "label": "On apprend qu’il est Persan et on s’étonne."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "Pourquoi Rica change-t-il de vêtements ?",
        "choices": [
          "Pour savoir ce qu’il vaut sans son habit persan",
          "Parce qu’il a froid",
          "Parce que son tailleur le lui demande",
          "Pour aller au théâtre"
        ],
        "answer": 0,
        "explanations": [
          "Correct. It is an experiment: is the interest for him or for his clothes?",
          "Incorrect. The weather isn’t mentioned.",
          "Incorrect. He complains about the tailor afterward, as a joke.",
          "Incorrect. He had already been there in Persian clothes."
        ]
      },
      "checkpoints": [
        {
          "question": "Que montre la réaction des Parisiens au nouvel habit ?",
          "choices": [
            "Ils s’intéressaient au vêtement, pas à la personne",
            "Ils n’aiment pas les vêtements européens",
            "Ils respectent beaucoup Rica",
            "Ils ont peur de lui"
          ],
          "answer": 0,
          "explanations": [
            "Correct. Rica is the same, but nobody looks at him now.",
            "Incorrect. They wear them themselves.",
            "Incorrect. They don’t even let him speak.",
            "Incorrect. They ignore him."
          ]
        },
        {
          "question": "Que sous-entend la question « Comment peut-on être Persan ? » ?",
          "choices": [
            "Ces gens croient que leur façon de vivre est la seule normale",
            "Ils veulent apprendre le persan",
            "Rica a menti sur son pays",
            "Ils connaissent bien la Perse"
          ],
          "answer": 0,
          "explanations": [
            "Correct. The question is absurd, so the author is laughing at those who ask it.",
            "Incorrect. They ask nothing about the language.",
            "Incorrect. He is really Persian.",
            "Incorrect. It shows the opposite."
          ]
        }
      ],
      "revisit": "Montesquieu, 1721. Persian clothes: everybody stares. European clothes: *un néant affreux*. *Comment peut-on être Persan ?* isn’t a question but a mirror. A foreigner’s eyes let the author criticize his own country."
    },
    {
      "id": "Presentation",
      "ced": "2.B.2, 2.B.3, 2.C.4, 2.C.5, 3.A.3",
      "title": "Project Presentation: Sources and Meaning",
      "minutes": 11,
      "summary": "In Unit 3 you built one factor. Now raise the score: join information from several sources, name each source while you speak, explain why the practice matters to people, and correct yourself calmly when something goes wrong.",
      "body": "### What separates 1 point from 2\n| Row | 1 point | 2 points |\n| --- | --- | --- |\n| Task | One or two factors with details, or a list of three | **Three factors**, each explained with research |\n| Culture | Describes a product or practice | Explains the **value or belief** behind it |\n| Organization | The same few connectors | Introduction, conclusion, **varied** connectors |\n| Delivery | Uneven pace, some long pauses | Even pace, clear, little hesitation |\n\nLanguage has 3 points, so the whole presentation has 11. You don’t have to fill all three minutes if your answer is complete.\n\n### Name your sources aloud (2.C.5)\n| French | Job |\n| --- | --- |\n| D’après un rapport de… | Name an organization |\n| Dans un article du Monde, j’ai lu que… | Name a newspaper |\n| Comme l’explique… dans un entretien | Name a person |\n| Selon les chiffres de… | Introduce a number |\n| Les deux sources montrent que… | Join two sources |\n\n### Join two sources (2.C.4)\n```apex-steps\n{\"title\":\"Topic: Comment le repas renforce-t-il la communauté ?\",\"steps\":[{\"title\":\"Source 1: the fact\",\"body\":\"*Selon l’UNESCO, le repas gastronomique des Français fait partie du patrimoine immatériel depuis 2010.*\"},{\"title\":\"Source 2: the people\",\"body\":\"*Dans un entretien, une grand-mère raconte que ses petits-enfants apprennent à cuisiner chez elle.* (This interview is an invented example. Use a real one.)\"},{\"title\":\"Join them\",\"body\":\"*Les deux sources montrent que l’essentiel n’est pas le plat, mais ce qui se transmet autour de la table.*\"},{\"title\":\"Say why it matters\",\"body\":\"*Cela reflète l’idée que prendre son temps ensemble est une forme de respect.*\"}],\"answer\":\"A fact, a voice, a conclusion that needs both sources, and the belief behind the practice.\"}\n```\n\n### Correct yourself (2.B.2)\nIf you notice a mistake that changes the meaning, correct it in a few words and go on. This is **not** penalized. Say *pardon, je veux dire…* or *plutôt…*, and go on.\n\n### Sounds that change the meaning (2.B.3)\n- **Nasal vowels**: *vent* (wind), *vont* (they go) and *vin* (wine) are three different words\n- ***u* and *ou***: *tu* and *tout*, *dessus* (above) and *dessous* (below)\n- **Silent endings**: *ils parlent* sounds like *il parle*\n- **Liaisons**: *les‿habitants*, *ils‿ont* (they have) and *ils sont* (they are)\n\nAn accent is fine. The guidelines ask whether a listener can understand you without effort.",
      "blocks": [
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "Que manque-t-il à cette phrase ?",
            "buckets": [
              "Needs a source",
              "Needs the belief",
              "Complete"
            ],
            "items": [
              {
                "label": "Le repas de fête dure souvent plus de trois heures.",
                "bucket": 0,
                "why": "It is a number without a source."
              },
              {
                "label": "Le dimanche, beaucoup de familles se retrouvent pour déjeuner.",
                "bucket": 1,
                "why": "It describes a practice. Why do people do it?"
              },
              {
                "label": "Selon l’UNESCO, ce repas met l’accent sur le fait d’être bien ensemble, ce qui reflète la valeur du temps partagé.",
                "bucket": 2,
                "why": "It has a source, a practice and a value."
              },
              {
                "label": "Beaucoup d’études disent que les gens mangent mieux ensemble.",
                "bucket": 0,
                "why": "“Many studies” isn’t a source. Name one."
              },
              {
                "label": "D’après l’UNESCO, ce repas figure sur la liste depuis 2010.",
                "bucket": 1,
                "why": "It names a source and a fact, but not what it means to people."
              },
              {
                "label": "Comme l’explique une historienne dans un entretien, on reste longtemps à table parce qu’on accorde de la valeur à la conversation.",
                "bucket": 2,
                "why": "It explains the practice with a belief and names the source."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "Quelle phrase cite bien une source ?",
        "choices": [
          "Selon l’UNESCO, ce repas fait partie du patrimoine immatériel depuis 2010.",
          "J’ai lu sur internet que ce repas est important.",
          "Ce repas est sur une liste depuis 2010.",
          "Mes sources sont très bonnes."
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
          "question": "Quelle phrase relie deux sources ?",
          "choices": [
            "Le rapport et l’entretien montrent tous les deux que le repas crée des liens.",
            "Le rapport parle d’une liste. L’entretien parle d’une grand-mère.",
            "Je pense que manger ensemble est agréable.",
            "Le rapport dit que ce repas est sur une liste."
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
          "question": "Vous remarquez que vous avez employé un mauvais mot. Que faites-vous ?",
          "choices": [
            "Je me corrige en quelques mots et je continue",
            "Je recommence depuis le début",
            "Je m’excuse pendant un long moment",
            "Je ne dis rien, même si la phrase n’est pas claire"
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
      "revisit": "Name the source aloud: *Selon…*, *D’après…* Join two sources: *Les deux sources montrent que…* Add the belief: *Cela reflète…* Mistake? *Pardon, je veux dire…* and go on."
    },
    {
      "id": "Q&A",
      "ced": "2.A.1, 2.A.4, 2.B.1, 2.B.4, 2.C.1, 3.A.2",
      "title": "Project Q&A: Answer the Whole Question",
      "minutes": 10,
      "summary": "Many answers lose points because they answer only half of the question, or a different one. Listen for the question word and count the parts. Then use the 40 seconds: answer, example, meaning. Keep the same polite form from the first question to the last.",
      "body": "### Listen for the task\n| French | What it asks for |\n| --- | --- |\n| Qu’avez-vous découvert… ? | a fact from your research |\n| Que conseilleriez-vous à… ? | advice, with *je lui conseillerais de…* |\n| En quoi est-ce semblable ou différent… ? | a comparison with examples |\n| Pourquoi, à votre avis… ? | a reason, with a value |\n| Que préférez-vous… ? Que pensez-vous de… ? | your opinion, and why |\n\n### Count the parts\n*Qu’avez-vous découvert d’inattendu, et pourquoi cela vous a-t-il surpris ?* has **two** parts. Write a **1** and a **2** on your paper, and cross them out while you speak.\n\n```apex-steps\n{\"title\":\"Qu’avez-vous découvert d’inattendu, et pourquoi cela vous a-t-il surpris ?\",\"steps\":[{\"title\":\"Part 1: answer\",\"body\":\"*J’ai découvert que l’UNESCO protège le repas français, et non un plat précis.*\"},{\"title\":\"Part 2: the reason\",\"body\":\"*Cela m’a surpris, car je pensais que la liste contenait des recettes.*\"},{\"title\":\"Example\",\"body\":\"*En fait, ce qui compte, c’est de mettre une belle table et de se réunir pour un anniversaire ou un mariage.*\"},{\"title\":\"Meaning\",\"body\":\"*Cela montre que, pour beaucoup de Français, être ensemble est aussi important que bien manger.*\"}],\"answer\":\"Both parts are answered in the first two sentences. The rest adds an example and a cultural reflection.\"}\n```\n\n### Stock phrases: once, not four times\n*C’est une bonne question*, *laissez-moi réfléchir*: one of them can help **once**. If all four answers begin this way, you lose about ten seconds, and it sounds memorized. A better way to win time is to use the words of the question: *Ce qui m’a le plus surpris, c’est…*\n\n### Stay formal\nThe person who asks is someone you don’t know: *vous, votre*. Mistakes often slip in with short words: *tu sais*, *ta ville*, *ouais*. Say *vous savez*, *votre ville*, *oui*.\n\n### If a word is missing (2.B.1)\nYou don’t know “tablecloth”? Say *le grand tissu qu’on met sur la table*. Start with *c’est une chose qui sert à…* or *c’est l’endroit où…*\n\n### Your turn\nPrepare your own project topic, or use this one: **Comment une habitude quotidienne renforce-t-elle une communauté ?** The four questions in the simulation fit any topic.",
      "blocks": [
        {
          "type": "sim",
          "sim": "qa-lab",
          "props": {
            "preset": "fr"
          }
        },
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "Qu’avez-vous découvert d’inattendu, et pourquoi cela vous a-t-il surpris ?",
            "buckets": [
              "Answers fully",
              "Answers half",
              "Answers something else"
            ],
            "items": [
              {
                "label": "J’ai découvert que la liste protège une coutume, et cela m’a surpris, car je pensais à une recette.",
                "bucket": 0,
                "why": "It gives the discovery and the reason."
              },
              {
                "label": "J’ai découvert que la liste protège une coutume.",
                "bucket": 1,
                "why": "It gives the discovery, but not why it was surprising."
              },
              {
                "label": "J’ai cherché dans plusieurs journaux et j’ai pris des notes.",
                "bucket": 2,
                "why": "It explains how you worked. Nobody asked that."
              },
              {
                "label": "J’ai été vraiment très surpris.",
                "bucket": 1,
                "why": "It says that you were surprised, but not by what."
              },
              {
                "label": "Je ne m’attendais pas à des repas de trois heures, parce que chez moi on mange en vingt minutes.",
                "bucket": 0,
                "why": "Both parts are there: what, and why."
              },
              {
                "label": "Dans ma ville, on mange souvent devant la télé.",
                "bucket": 2,
                "why": "It is a comparison. That is a different question."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "Que conseilleriez-vous à quelqu’un qui est invité à dîner en France ? Quelle est la meilleure première phrase ?",
        "choices": [
          "Je lui conseillerais d’apporter des fleurs et de prendre son temps.",
          "Vous me demandez ce que je conseillerais à quelqu’un qui est invité.",
          "C’est une bonne question, laissez-moi réfléchir une minute.",
          "J’ai trouvé mes informations dans trois journaux."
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
          "question": "Dans une conversation formelle, quelle phrase ne convient pas ?",
          "choices": [
            "Tu sais, ta ville devrait faire pareil.",
            "Je vous recommande d’y aller un dimanche.",
            "Comme vous le savez, le repas dure longtemps.",
            "Cela me paraît important, car cela réunit les gens."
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
          "question": "Quelle réponse gagne les deux points de culture ?",
          "choices": [
            "En France, un repas de fête peut durer trois heures ; chez moi, on mange vite, car on accorde plus de valeur à l’activité qui suit.",
            "Chez moi, c’est très différent de la France sur beaucoup de points.",
            "En France, on mange une entrée, un plat et un dessert.",
            "Tous les Français adorent le fromage et le vin."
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
      "revisit": "Count the parts of the question. Answer in the first sentence, then give an example, then a meaning. *Je lui conseillerais de…* for advice. Stay with *vous*. A stock phrase once, not four times."
    }
  ]
};

export default pack;
