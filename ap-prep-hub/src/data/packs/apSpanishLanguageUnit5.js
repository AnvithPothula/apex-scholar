/**
 * AP Spanish Language and Culture Unit 5: Contemporary Life — study pack.
 *
 * Written against the AP Spanish Language and Culture CED effective Fall 2026 (Unit 5: 1.C.2, 1.C.3 and the 2.A–3.A objectives it lists,
 * and the Project Presentation and Project Q&A scoring guidelines). Essential questions and contexts follow the CED's
 * Spanish wording. The interview, the chart and the recipe are original practice material, and all their numbers are made up.
 * The quotations are from Mariano José de Larra, “Vuelva usted mañana” (1833, public domain).
 * The textbook map lists no McCreary book for this course.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const pack = {
  "slug": "ap-spanish-language-and-culture/unit-5",
  "subject": "AP Spanish Language and Culture",
  "unit": "Unit 5: Contemporary Life",
  "examWeight": "no unit weighting (the course project counts for 35% of the score)",
  "intro": "Daily life in Spanish-speaking communities: work, food, free time and travel. The skills for this unit are drawing conclusions, understanding what an interview, a chart, a recipe and a literary text suggest without saying it, and speaking about your own project.",
  "sections": [
    {
      "id": "Theme",
      "ced": "Unit 5 overview, 3.A.2, 3.A.3",
      "title": "Contemporary Life: The Theme",
      "minutes": 8,
      "summary": "Unit 5 is about ordinary days: how people work, eat, rest and travel, and what these habits say about their values. Good examples are Bogotá’s Ciclovía, the sobremesa, traditional Mexican cooking and the rise of women’s soccer in Spain.",
      "body": "### Essential questions\n- **¿Cómo ha cambiado la vida contemporánea en los últimos 20 años?** (How has daily life changed?)\n- **¿Qué impacto tienen los valores culturales y las tradiciones en la vida contemporánea?** (What do values and traditions do to it?)\n- **¿Qué factores influyen en la percepción de lo que se considera importante?** (What shapes our idea of what matters?)\n\n### Recommended contexts\n| Context | Spanish |\n| --- | --- |\n| Education and career | Educación y carreras |\n| Entertainment and media | Entretenimiento y medios de comunicación |\n| Food and health | Alimentación y salud |\n| Pop culture | Cultura pop |\n| Sports and leisure | Deportes y tiempo libre |\n| Travel and tourism | Viajes y turismo |\n\n### Everyday life, four examples\n- **La Ciclovía (Bogotá, Colombia).** Every Sunday and holiday, from 7 a.m. to 2 p.m., more than 120 kilometers of streets close to cars. Families walk, run, cycle and dance there. It began in 1974.\n- **La sobremesa.** After a meal, people stay at the table and talk, sometimes for longer than they ate. The food is an excuse to be together.\n- **La cocina tradicional mexicana.** It has been on UNESCO’s list of intangible heritage since 2010. The list protects the whole tradition, from the corn field to the shared meal.\n- **El fútbol femenino en España.** Spain won the Women’s World Cup in 2023. Many girls now see a sport as a possible career.\n\n### Compare and reflect\nIn this unit you go one step further than *product, practice, perspective*. You **compare** two communities, and you say **why it matters** to the people there.\n\n```apex-steps\n{\"title\":\"Compare: la Ciclovía de Bogotá y una calle de tu ciudad\",\"steps\":[{\"title\":\"Name the practice\",\"body\":\"*En Bogotá, los domingos se cierran las calles a los coches.*\"},{\"title\":\"Compare with an example\",\"body\":\"*En mi ciudad, en cambio, la calle principal solo se cierra una vez al año, para un desfile.*\"},{\"title\":\"Name the values\",\"body\":\"*Los bogotanos ven la calle como un lugar de encuentro. En mi ciudad, la vemos como un lugar de paso.*\"},{\"title\":\"Say why it matters\",\"body\":\"*Por eso, la Ciclovía es importante: ese día, ricos y pobres comparten el mismo espacio.*\"}],\"answer\":\"Two communities, one example from each, the value behind each one, and a reason why it matters.\"}\n```",
      "blocks": [
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "¿Describe, compara o reflexiona?",
            "buckets": [
              "Describes",
              "Compares",
              "Reflects"
            ],
            "items": [
              {
                "label": "Los domingos, la gente monta en bicicleta por la avenida.",
                "bucket": 0,
                "why": "It tells what people do."
              },
              {
                "label": "En España se cena más tarde que en mi país.",
                "bucket": 1,
                "why": "It puts two communities side by side."
              },
              {
                "label": "La sobremesa muestra que la conversación vale tanto como la comida.",
                "bucket": 2,
                "why": "It explains what the practice means."
              },
              {
                "label": "La cocina mexicana usa mucho maíz.",
                "bucket": 0,
                "why": "It describes a product."
              },
              {
                "label": "A diferencia de mi familia, muchas familias comen juntas a mediodía.",
                "bucket": 1,
                "why": "*A diferencia de* opens a comparison."
              },
              {
                "label": "Este deporte es importante porque ha cambiado lo que las niñas creen posible.",
                "bucket": 2,
                "why": "It says why it matters to people."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "¿Qué valor muestra mejor la sobremesa?",
        "choices": [
          "La importancia de estar juntos y conversar",
          "El deseo de comer rápido",
          "El gusto por la comida cara",
          "La obligación de lavar los platos"
        ],
        "answer": 0,
        "explanations": [
          "Correct. People stay although the meal is over, so the talk is the point.",
          "Incorrect. It is the opposite.",
          "Incorrect. It has nothing to do with price.",
          "Incorrect. That is a task, not a value."
        ]
      },
      "checkpoints": [
        {
          "question": "¿Qué frase compara dos comunidades?",
          "choices": [
            "En Bogotá las calles se cierran cada domingo; en mi ciudad, solo una vez al año.",
            "La Ciclovía empezó en 1974.",
            "La Ciclovía es divertida.",
            "Muchas personas van en bicicleta."
          ],
          "answer": 0,
          "explanations": [
            "Correct. It gives an example from each place.",
            "Incorrect. This is a fact about one place.",
            "Incorrect. This is an opinion about one place.",
            "Incorrect. This describes one practice."
          ]
        },
        {
          "question": "¿Qué frase reflexiona sobre la importancia de una práctica?",
          "choices": [
            "La Ciclovía une a vecinos que normalmente no se encuentran.",
            "La Ciclovía va de las siete a las dos.",
            "Hay que llevar agua y casco.",
            "Participan ciclistas y corredores."
          ],
          "answer": 0,
          "explanations": [
            "Correct. It says what the practice does for people.",
            "Incorrect. This is a detail.",
            "Incorrect. This is advice.",
            "Incorrect. This describes who takes part."
          ]
        }
      ],
      "revisit": "Describe, then compare (*en cambio*, *a diferencia de*), then reflect (*esto es importante porque…*). The Ciclovía: more than 120 km of streets without cars, every Sunday. Value: public space belongs to everyone."
    },
    {
      "id": "Vocabulary",
      "ced": "2.A.2, 2.A.3",
      "title": "Words and Idioms for Daily Life",
      "minutes": 8,
      "summary": "Variety earns points: the top score for language asks for a wide range of words and expressions that fit the culture. Learn words in groups, and learn a few idioms that you can use in almost any conversation about daily life.",
      "body": "### Daily life\n| Spanish | English |\n| --- | --- |\n| el ocio | leisure |\n| el tiempo libre | free time |\n| el horario | schedule |\n| el sueldo | salary |\n| la carrera | degree; career |\n| las prácticas | internship |\n| el bienestar | well-being |\n| la comida casera | homemade food |\n| el ritmo de vida | pace of life |\n| la serie | TV series |\n| el alojamiento | place to stay |\n| aprovechar | to make the most of |\n\n### Four idioms\n- **matar dos pájaros de un tiro**: to get two things done at once. *Voy al trabajo en bici y mato dos pájaros de un tiro.*\n- **no tener ni un minuto**: to be very busy. *Entre semana no tengo ni un minuto.*\n- **ir al grano**: to get to the point. *Voy al grano: necesitamos descansar más.*\n- **poner su granito de arena**: to do your small part. *Cada vecino pone su granito de arena.*\n\nUse an idiom **once**, where it fits. Three in one answer sound memorized.\n\n### False friends\n- ***la carrera***: a degree or a race, and only sometimes a career\n- ***asistir a***: to attend. “To assist” is *ayudar*\n- ***el éxito***: success. “Exit” is *la salida*\n- ***sano***: healthy. “Sane” is *cuerdo*\n\n### Say it better\n```apex-steps\n{\"title\":\"Improve: «La gente trabaja mucho y no tiene tiempo.»\",\"steps\":[{\"title\":\"A more exact word\",\"body\":\"*La gente* → *muchos jóvenes que acaban de terminar la carrera*\"},{\"title\":\"A richer structure\",\"body\":\"*trabaja mucho y…* → *trabajan tanto que…*, “they work so much that…”\"},{\"title\":\"An expression that fits\",\"body\":\"*no tiene tiempo* → *apenas les queda tiempo para el ocio*\"}],\"answer\":\"Muchos jóvenes que acaban de terminar la carrera trabajan tanto que apenas les queda tiempo para el ocio.\"}\n```",
      "blocks": [
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "el ocio",
              "back": "leisure"
            },
            {
              "front": "el tiempo libre",
              "back": "free time"
            },
            {
              "front": "el horario",
              "back": "schedule"
            },
            {
              "front": "el sueldo",
              "back": "salary"
            },
            {
              "front": "la carrera",
              "back": "degree; career"
            },
            {
              "front": "las prácticas",
              "back": "internship"
            },
            {
              "front": "el bienestar",
              "back": "well-being"
            },
            {
              "front": "la comida casera",
              "back": "homemade food"
            },
            {
              "front": "el ritmo de vida",
              "back": "pace of life"
            },
            {
              "front": "la serie",
              "back": "TV series"
            },
            {
              "front": "el alojamiento",
              "back": "place to stay"
            },
            {
              "front": "aprovechar",
              "back": "to make the most of"
            },
            {
              "front": "matar dos pájaros de un tiro",
              "back": "to get two things done at once"
            },
            {
              "front": "no tener ni un minuto",
              "back": "to be very busy"
            },
            {
              "front": "ir al grano",
              "back": "to get to the point"
            },
            {
              "front": "poner su granito de arena",
              "back": "to do your small part"
            }
          ]
        },
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "¿A qué grupo pertenece?",
            "buckets": [
              "Trabajo y estudios",
              "Ocio y viajes",
              "Salud"
            ],
            "items": [
              {
                "label": "el sueldo",
                "bucket": 0,
                "why": "The money you earn."
              },
              {
                "label": "el alojamiento",
                "bucket": 1,
                "why": "A place to stay on a trip."
              },
              {
                "label": "el bienestar",
                "bucket": 2,
                "why": "Feeling well."
              },
              {
                "label": "las prácticas",
                "bucket": 0,
                "why": "An internship."
              },
              {
                "label": "la comida casera",
                "bucket": 2,
                "why": "It is part of eating well."
              },
              {
                "label": "la serie",
                "bucket": 1,
                "why": "Something you watch in your free time."
              },
              {
                "label": "el horario laboral",
                "bucket": 0,
                "why": "Working hours."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "¿Qué significa «asistir a un concierto»?",
        "choices": [
          "Ir a un concierto",
          "Ayudar en un concierto",
          "Organizar un concierto",
          "Escuchar un concierto en casa"
        ],
        "answer": 0,
        "explanations": [
          "Correct. *Asistir a* means “to attend.”",
          "Incorrect. That is *ayudar*. It is a false friend.",
          "Incorrect. The word says nothing about organizing.",
          "Incorrect. You have to be there."
        ]
      },
      "checkpoints": [
        {
          "question": "¿Qué frase usa bien un modismo?",
          "choices": [
            "Voy andando al trabajo y así mato dos pájaros de un tiro: hago ejercicio y ahorro.",
            "Mato dos pájaros de un tiro porque tengo hambre.",
            "Voy al grano para comprar pan.",
            "Pongo mi granito de arena en la playa."
          ],
          "answer": 0,
          "explanations": [
            "Correct. It names the two things that are done at once.",
            "Incorrect. There is only one thing, so the idiom doesn’t fit.",
            "Incorrect. *Ir al grano* means to get to the point.",
            "Incorrect. The idiom isn’t about real sand."
          ]
        },
        {
          "question": "¿Qué opción es más precisa que «la gente joven tiene problemas con el dinero»?",
          "choices": [
            "A muchos jóvenes, el sueldo no les alcanza para alquilar un piso.",
            "Los jóvenes tienen cosas malas.",
            "La gente tiene muchos problemas y muchos problemas.",
            "El dinero es un problema grande para la gente."
          ],
          "answer": 0,
          "explanations": [
            "Correct. It says who, what problem and with what result.",
            "Incorrect. *Cosas* is vague.",
            "Incorrect. It repeats the same words.",
            "Incorrect. It is no more exact than the first sentence."
          ]
        }
      ],
      "revisit": "Swap vague words (*gente*, *cosas*, *bueno*) for exact ones (*los estudiantes*, *el horario*, *saludable*). One idiom, in the right place. *Asistir a* = attend, *éxito* = success, *carrera* = degree."
    },
    {
      "id": "Interview",
      "ced": "1.C.2, 1.C.3",
      "title": "Interview: What Isn’t Said",
      "minutes": 9,
      "summary": "People often don’t say the important thing. They make a joke, change the subject or give an example, and expect you to understand. An inference is a conclusion that the text supports but doesn’t state. If you can’t point to the words behind it, it is a guess.",
      "body": "### Three kinds of statement\n- **Said**: the words are there.\n- **Implied**: the words lead you to it. You can show which ones.\n- **Not supported**: it may be true, but nothing in the text shows it. Many wrong answers are of this kind.\n\n### Signals\n| Spanish | What it may mean |\n| --- | --- |\n| Digamos que… | A polite way to say something unpleasant |\n| Bueno, depende… | Not a full yes |\n| No está mal. | Often praise, sometimes doubt |\n| Ya veremos. | Probably not |\n| Another question as an answer | The person avoids the topic |\n\n### Who is speaking?\nRead the short introduction **before** you listen. It tells you who the speakers are. Then listen for who **asks** and who **answers**: the opinion is almost always in the answers. In this interview, a journalist talks with the owner of a restaurant.\n\n### From words to conclusion\n```apex-steps\n{\"title\":\"«Si quiere una mesa para un sábado, llámeme tres semanas antes.»\",\"steps\":[{\"title\":\"What is said?\",\"body\":\"You have to call three weeks before a Saturday.\"},{\"title\":\"When is this necessary?\",\"body\":\"Only if the tables are always taken.\"},{\"title\":\"Conclusion\",\"body\":\"The restaurant is full on Saturdays, so business is good.\"},{\"title\":\"Check\",\"body\":\"Which words show it? *Tres semanas antes*. Does anything in the text go against it? No.\"}],\"answer\":\"The owner never says “we are successful,” but the words support it.\"}\n```",
      "blocks": [
        {
          "type": "sim",
          "sim": "listen-lab",
          "props": {
            "preset": "es-life"
          }
        },
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "¿Está dicho, sugerido o no se sabe?",
            "buckets": [
              "Said",
              "Implied",
              "Not supported"
            ],
            "items": [
              {
                "label": "La idea fue de la abuela.",
                "bucket": 0,
                "why": "It is said directly."
              },
              {
                "label": "La primera semana vinieron pocos clientes.",
                "bucket": 1,
                "why": "Time to clean the kitchen means that there was little to cook."
              },
              {
                "label": "La comida es ahora mejor que antes.",
                "bucket": 2,
                "why": "Nobody talks about the food."
              },
              {
                "label": "El restaurante tiene mucho éxito ahora.",
                "bucket": 1,
                "why": "People have to call three weeks ahead."
              },
              {
                "label": "Los clientes dejan el teléfono en una caja.",
                "bucket": 0,
                "why": "It is said at the start."
              },
              {
                "label": "Lucía sigue usando el teléfono en el trabajo.",
                "bucket": 1,
                "why": "A simple question gets no clear answer."
              },
              {
                "label": "La abuela quería cerrar el restaurante.",
                "bucket": 2,
                "why": "The grandmother complained about silence, not about business."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "¿Qué quiere decir Lucía con «tuve mucho tiempo para limpiar la cocina»?",
        "choices": [
          "Que vinieron pocos clientes",
          "Que la cocina estaba muy sucia",
          "Que el restaurante estaba cerrado",
          "Que su abuela cocinaba sola"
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
          "question": "¿Por qué quería la abuela que hubiera una caja?",
          "choices": [
            "Porque los clientes miraban el teléfono y no hablaban",
            "Porque alguien robaba teléfonos",
            "Porque había demasiadas mesas llenas",
            "Porque los clientes hacían fotos de la comida"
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
          "question": "¿Qué se puede deducir de la última respuesta de Lucía?",
          "choices": [
            "Ella no siempre deja su teléfono en la caja",
            "Ella no tiene teléfono",
            "Se lleva mal con su abuela",
            "La abuela ya no va al restaurante"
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
      "revisit": "Said, implied or not supported? Point to the words. *Mucho tiempo para limpiar* = few guests. *Llámeme tres semanas antes* = always full. A question instead of an answer often hides a *no*."
    },
    {
      "id": "Data",
      "ced": "1.C.2",
      "title": "Audio and Chart: How Far Can You Go?",
      "minutes": 9,
      "summary": "A speaker says “three out of four” and the chart shows 75%. First match the words to the numbers. Then ask what you may conclude. A chart shows how many, but it almost never shows why, and it speaks only about the people who were asked.",
      "body": "### Number words\n| Spanish | Meaning |\n| --- | --- |\n| tres de cada cuatro | three out of four |\n| un cuarto | a quarter |\n| el doble | twice as many (as the group before) |\n| diez puntos por debajo de | ten points below |\n| uno de cada diez | one in ten |\n| dos de cada cinco | two out of five |\n| casi un tercio | almost a third |\n| la mitad de los que… | half as many as those who… |\n| los demás | everyone else, so the bars add up to 100 |\n\n### One or two words per point\nWhile you listen, don’t write sentences. Write **one or two words** and a number for each main point.\n\n### Three steps up, and one too many\nThe chart says that 10% read a printed newspaper.\n\n1. **Read**: one in ten reads a printed newspaper.\n2. **Compare**: that is far fewer than the 75% who see their friends.\n3. **Conclude**: on a free Saturday, being with friends matters more to these young people than news on paper.\n4. **Too far**: “Young people don’t read.” The chart didn’t ask about books or phones.\n\n### Say it carefully\n| Spanish | Use it for |\n| --- | --- |\n| La mayoría de los encuestados… | only the people who were asked |\n| Parece que… / Es probable que + subjunctive | a conclusion that isn’t certain |\n| Los datos sugieren que… | an inference from numbers |\n| La gráfica no explica por qué… | a limit of the source |\n| mientras que | a comparison |\n\n(The numbers in this lesson were made up for practice.)",
      "blocks": [
        {
          "type": "sim",
          "sim": "chart-match-lab",
          "props": {
            "preset": "es"
          }
        }
      ],
      "precheck": {
        "question": "¿Qué expresión corresponde al 40%?",
        "choices": [
          "Dos de cada cinco",
          "Uno de cada cuatro",
          "Casi un tercio",
          "La mitad"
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
          "question": "El 30% toca un instrumento y el doble hace deporte. ¿Cuántos hacen deporte?",
          "choices": [
            "El 60%",
            "El 15%",
            "El 32%",
            "El 90%"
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
          "question": "Solo el 10% lee un periódico en papel. ¿Qué conclusión está justificada?",
          "choices": [
            "Pocos de estos jóvenes leen el periódico en papel.",
            "Los jóvenes no leen.",
            "A los jóvenes no les interesan las noticias.",
            "Los periódicos son demasiado caros."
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
      "revisit": "*Tres de cada cuatro* = 75%, *el doble* = ×2, *la mitad* = ÷2, *los demás* = the rest. Read, compare, conclude, and stop there. The chart doesn’t say why: *Parece que…*, *Los datos sugieren que…*"
    },
    {
      "id": "Recipe",
      "ced": "1.C.2, 1.C.3",
      "title": "Instructional Guidance: More Than a Recipe",
      "minutes": 8,
      "summary": "A tortilla de patatas is simple food, and every family has its own version. Listen for what to do first, and notice what the last sentence says about how people eat it.",
      "body": "### Listen for the order\n| Spanish | What comes first? |\n| --- | --- |\n| Mientras se hacen… | Both at once: the potatoes are frying |\n| Antes de mezclarlo todo, escurra… | Drain first, then mix |\n| No la corte enseguida: déjela reposar. | Rest first, then cut |\n\n### New words\nYou will hear words that you don’t know. Use what is around them: what does the cook have in their hands, and what comes next?\n- ***escurra*** *el aceite*: the oil has to come out before the eggs go in, so it means “drain”\n- ***cuaje*** *la mezcla*: liquid egg in a hot pan becomes solid, so it means “let it set”\n- ***a fuego lento***: *lento* is slow, so it means “on low heat”\n\n### What the recipe tells you about people\nInstructions also carry values. Ask who the food is for, when it is made and who helps.\n\nHere, the tortilla goes **in the center of the table with a fork for each person**. Nobody says “share it,” but the instruction shows it: one dish for everybody. Four people, one plate, and you have a *practice* and its *perspective*.",
      "blocks": [
        {
          "type": "sim",
          "sim": "listen-lab",
          "props": {
            "preset": "es-recipe"
          }
        },
        {
          "type": "sim",
          "sim": "timeline-order",
          "props": {
            "title": "¿En qué orden se hace?",
            "hideYears": true,
            "instruction": "tap the steps in the order the cook does them",
            "events": [
              {
                "year": 1,
                "label": "Pelar y cortar las patatas"
              },
              {
                "year": 2,
                "label": "Freírlas a fuego lento"
              },
              {
                "year": 3,
                "label": "Batir los huevos"
              },
              {
                "year": 4,
                "label": "Escurrir el aceite"
              },
              {
                "year": 5,
                "label": "Mezclarlo todo"
              },
              {
                "year": 6,
                "label": "Darle la vuelta con un plato"
              },
              {
                "year": 7,
                "label": "Dejarla reposar"
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "¿Qué hay que hacer justo antes de mezclarlo todo?",
        "choices": [
          "Escurrir el aceite",
          "Cortar la tortilla",
          "Pelar las patatas",
          "Darle la vuelta"
        ],
        "answer": 0,
        "explanations": [
          "Correct. *Antes de mezclarlo todo, escurra bien el aceite.*",
          "Incorrect. That is the last step.",
          "Incorrect. That is the first step.",
          "Incorrect. You turn it after you have mixed everything."
        ]
      },
      "checkpoints": [
        {
          "question": "¿Cuándo se baten los huevos?",
          "choices": [
            "Mientras se fríen las patatas",
            "Antes de pelar las patatas",
            "Después de darle la vuelta",
            "Cuando la tortilla está en la mesa"
          ],
          "answer": 0,
          "explanations": [
            "Correct. *Mientras se hacen* refers to the potatoes in the pan.",
            "Incorrect. Peeling comes first.",
            "Incorrect. By then, the eggs are in the tortilla.",
            "Incorrect. They are needed much earlier."
          ]
        },
        {
          "question": "¿Qué sugiere la última instrucción sobre esta comida?",
          "choices": [
            "Que es un plato para compartir",
            "Que hay que comerla muy caliente",
            "Que cada persona cocina su tortilla",
            "Que se come de pie"
          ],
          "answer": 0,
          "explanations": [
            "Correct. One tortilla in the center, and a fork for each person.",
            "Incorrect. It has to rest for five minutes.",
            "Incorrect. There is one for four people.",
            "Incorrect. It goes on the table."
          ]
        }
      ],
      "revisit": "Peel, fry, beat the eggs meanwhile, drain, mix, turn, rest. *Antes de X, haga Y* means that Y comes first. In the center of the table, a fork for each one: it is food to share."
    },
    {
      "id": "Literature",
      "ced": "1.C.2, 1.C.3",
      "title": "Literary Text: Larra, Vuelva usted mañana",
      "minutes": 9,
      "summary": "In 1833, Larra makes fun of slow offices and lazy habits in Madrid. A French visitor plans to finish his business in fifteen days. The narrator only smiles. Larra never says “this is a joke,” so you have to notice it.",
      "body": "### The situation\n**Mariano José de Larra** (1809–1837) wrote short, funny articles about the customs of his time. In this one, a Frenchman arrives in Madrid with a list: find his family’s papers, win a legal case, invest his money and see the city, all **in fifteen days**. His name is **monsieur Sans-délai**, which is French for “without delay.”\n\n### The narrator’s answer\n> *«permitidme que os convide a comer para el día en que llevéis quince meses de estancia en Madrid.»*\n\n“Allow me to invite you to eat on the day when you have spent fifteen **months** in Madrid.” He doesn’t say “you are wrong.” He changes *días* into *meses*. This is **irony**: he says one thing and means another.\n\n### The answers they get\nThey look for a man who studies family histories. Each time, someone says *Vuelva usted mañana*, “come back tomorrow”:\n- *«porque el señor no se ha levantado todavía»*: he isn’t up yet\n- *«porque el amo acaba de salir»*: he has just gone out\n- *«porque el amo está durmiendo la siesta»*: he is taking a nap\n- *«porque hoy ha ido a los toros»*: he has gone to the bullfight\n\nThe repeated sentence is the joke. Every excuse sounds possible alone. **Together** they show that the man doesn’t want to work.\n\n### The last laugh\nAfter six months, the visitor goes home with nothing done. Then the narrator admits that he has had the title of this article for **more than three months**, and that every night he was too lazy to write it. So who is Larra laughing at? At everybody, and at **himself** too.\n\n### Infer like this\n```apex-steps\n{\"title\":\"¿Qué piensa el narrador del plan de los quince días?\",\"steps\":[{\"title\":\"His words\",\"body\":\"He invites the visitor to a meal in fifteen **months**.\"},{\"title\":\"His face\",\"body\":\"The text says that he smiles *de asombro y de lástima*, with surprise and pity.\"},{\"title\":\"What follows\",\"body\":\"The first visit alone takes several days, and it ends without a result.\"}],\"answer\":\"He thinks that the plan is impossible. He never says it directly, but his words, his smile and the events all point to it.\"}\n```\n\n### Old forms\n*Vos venís, permitidme, os convide*: in 1833, *vos* with these forms was very formal. Today you would say *usted viene, permítame, le invite*. Don’t confuse it with the *vos* of Argentina, which is informal.",
      "blocks": [
        {
          "type": "sim",
          "sim": "timeline-order",
          "props": {
            "title": "¿Qué pasa primero?",
            "hideYears": true,
            "instruction": "tap the events in the order of the text",
            "events": [
              {
                "year": 1,
                "label": "El visitante quiere quedarse quince días."
              },
              {
                "year": 2,
                "label": "El narrador lo invita a comer dentro de quince meses."
              },
              {
                "year": 3,
                "label": "La criada dice que el señor no se ha levantado."
              },
              {
                "year": 4,
                "label": "El señor ha ido a los toros."
              },
              {
                "year": 5,
                "label": "El visitante se marcha sin resolver nada."
              },
              {
                "year": 6,
                "label": "El narrador confiesa que él también es perezoso."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "¿Qué sugiere el nombre «Sans-délai»?",
        "choices": [
          "Que el personaje quiere hacerlo todo rápido",
          "Que el personaje llega siempre tarde",
          "Que es un amigo antiguo del narrador",
          "Que nació en Madrid"
        ],
        "answer": 0,
        "explanations": [
          "Correct. It is French for “without delay,” and it fits his plan of fifteen days.",
          "Incorrect. It is the opposite.",
          "Incorrect. They have just met.",
          "Incorrect. He is French."
        ]
      },
      "checkpoints": [
        {
          "question": "¿Qué efecto tiene repetir «Vuelva usted mañana»?",
          "choices": [
            "Muestra con humor que nadie quiere trabajar",
            "Demuestra que los criados son amables",
            "Explica cómo llegar a la casa",
            "Indica que el visitante ha perdido la memoria"
          ],
          "answer": 0,
          "explanations": [
            "Correct. One excuse is normal. Many in a row become funny, and they make a criticism.",
            "Incorrect. Politeness isn’t the point.",
            "Incorrect. It gives no directions.",
            "Incorrect. He remembers very well."
          ]
        },
        {
          "question": "¿Qué se puede deducir del final?",
          "choices": [
            "Larra se incluye en su propia crítica",
            "Larra odia a los extranjeros",
            "El visitante se queda a vivir en Madrid",
            "El artículo se escribió en un solo día"
          ],
          "answer": 0,
          "explanations": [
            "Correct. He admits that he was too lazy to write the article for three months.",
            "Incorrect. He treats the visitor with sympathy.",
            "Incorrect. He goes home.",
            "Incorrect. He waited for months."
          ]
        }
      ],
      "revisit": "Larra, 1833. Monsieur Sans-délai wants fifteen days, and the narrator answers with fifteen months: irony. *Vuelva usted mañana*, one excuse after another. At the end he laughs at himself. Look for words, face and events that point the same way."
    },
    {
      "id": "Presentation",
      "ced": "2.B.2, 2.B.3, 2.C.4, 2.C.5, 3.A.3",
      "title": "Project Presentation: Sources and Meaning",
      "minutes": 11,
      "summary": "In Unit 3 you built one factor. Now raise the score: join information from several sources, name each source while you speak, explain why the practice matters to people, and correct yourself calmly when something goes wrong.",
      "body": "### What separates 1 point from 2\n| Row | 1 point | 2 points |\n| --- | --- | --- |\n| Task | One or two factors with details, or a list of three | **Three factors**, each explained with research |\n| Culture | Describes a product or practice | Explains the **value or belief** behind it |\n| Organization | The same few connectors | Introduction, conclusion, **varied** connectors |\n| Delivery | Uneven pace, some long pauses | Even pace, clear, little hesitation |\n\nLanguage has 3 points, so the whole presentation has 11. You don’t have to fill all three minutes if your answer is complete.\n\n### Name your sources aloud (2.C.5)\n| Spanish | Job |\n| --- | --- |\n| Según un informe de… | Name an organization |\n| En un artículo de El País leí que… | Name a newspaper |\n| Como explica… en una entrevista | Name a person |\n| De acuerdo con los datos de… | Introduce a number |\n| Ambas fuentes coinciden en que… | Join two sources |\n\n### Join two sources (2.C.4)\n```apex-steps\n{\"title\":\"Topic: ¿Cómo refuerza la Ciclovía a la comunidad?\",\"steps\":[{\"title\":\"Source 1: the fact\",\"body\":\"*Según el Instituto de Recursos Mundiales, cada domingo se cierran más de 120 kilómetros de calles en Bogotá.*\"},{\"title\":\"Source 2: the people\",\"body\":\"*En una entrevista, una vecina cuenta que allí conoció a sus mejores amigos.* (This interview is an invented example. Use a real one.)\"},{\"title\":\"Join them\",\"body\":\"*Las dos fuentes muestran que no se trata solo de deporte: la calle se convierte en un punto de encuentro.*\"},{\"title\":\"Say why it matters\",\"body\":\"*Esto refleja la idea de que el espacio público es de todos, sin importar el barrio ni el dinero.*\"}],\"answer\":\"A fact, a voice, a conclusion that needs both sources, and the belief behind the practice.\"}\n```\n\n### Correct yourself (2.B.2)\nIf you notice a mistake that changes the meaning, correct it in a few words and go on. This is **not** penalized. Say *perdón, quiero decir…* or *mejor dicho…*, and go on.\n\n### Sounds that change the meaning (2.B.3)\n- **The accent changes the word**: *trabajo* (I work) and *trabajó* (he or she worked), *papa* and *papá*\n- ***r* and *rr***: *pero* (but) and *perro* (dog), *caro* (expensive) and *carro* (car)\n- **Clear vowels**: a, e, i, o, u stay short and never become “uh.” *Peso* isn’t *piso*\n- **Link the words**: *los‿amigos*, *va‿a‿hablar*\n\nAn accent is fine. The guidelines ask whether a listener can understand you without effort.",
      "blocks": [
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "¿Qué le falta a esta frase?",
            "buckets": [
              "Needs a source",
              "Needs the belief",
              "Complete"
            ],
            "items": [
              {
                "label": "Más de un millón de personas participan cada domingo.",
                "bucket": 0,
                "why": "It is a number without a source."
              },
              {
                "label": "Los domingos, muchas familias pasean juntas por la avenida.",
                "bucket": 1,
                "why": "It describes a practice. Why do people do it?"
              },
              {
                "label": "Según el Instituto de Recursos Mundiales, las calles se cierran cada domingo, lo cual refleja que el espacio público es de todos.",
                "bucket": 2,
                "why": "It has a source, a practice and a value."
              },
              {
                "label": "Muchos estudios dicen que la gente está más sana.",
                "bucket": 0,
                "why": "“Many studies” isn’t a source. Name one."
              },
              {
                "label": "De acuerdo con el Instituto de Recursos Mundiales, se cierran más de 120 kilómetros de calles.",
                "bucket": 1,
                "why": "It names a source and a fact, but not what it means to people."
              },
              {
                "label": "Como explica una nota de la alcaldía, la gente sale a la calle porque valora la convivencia.",
                "bucket": 2,
                "why": "It explains the practice with a belief and names the source."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "¿Qué frase cita bien una fuente?",
        "choices": [
          "Según el Instituto de Recursos Mundiales, se cierran más de 120 kilómetros de calles.",
          "Leí en internet que se cierran muchas calles.",
          "Se cierran más de 120 kilómetros de calles.",
          "Mis fuentes son muy buenas."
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
          "question": "¿Qué frase integra dos fuentes?",
          "choices": [
            "Tanto el informe como la entrevista muestran que la calle une a los vecinos.",
            "El informe habla de kilómetros. La entrevista habla de amigos.",
            "Yo creo que la calle es de todos.",
            "El informe dice que se cierran muchas calles."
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
          "question": "Te das cuenta de que has dicho una palabra equivocada. ¿Qué haces?",
          "choices": [
            "Me corrijo en pocas palabras y sigo",
            "Empiezo otra vez desde el principio",
            "Pido perdón durante un buen rato",
            "No digo nada, aunque la frase no se entienda"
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
      "revisit": "Name the source aloud: *Según…*, *De acuerdo con…* Join two sources: *Ambas fuentes coinciden en que…* Add the belief: *Esto refleja…* Mistake? *Perdón, quiero decir…* and go on."
    },
    {
      "id": "Q&A",
      "ced": "2.A.1, 2.A.4, 2.B.1, 2.B.4, 2.C.1, 3.A.2",
      "title": "Project Q&A: Answer the Whole Question",
      "minutes": 10,
      "summary": "Many answers lose points because they answer only half of the question, or a different one. Listen for the question word and count the parts. Then use the 40 seconds: answer, example, meaning. Keep the same polite form from the first question to the last.",
      "body": "### Listen for the task\n| Spanish | What it asks for |\n| --- | --- |\n| ¿Qué descubrió…? | a fact from your research |\n| ¿Qué consejo le daría a…? | advice, with *le aconsejaría que…* |\n| ¿En qué se parece o se diferencia…? | a comparison with examples |\n| ¿Por qué cree que…? | a reason, with a value |\n| ¿Qué prefiere…? ¿Qué opina…? | your opinion, and why |\n\n### Count the parts\n*¿Qué descubrió que no esperaba, y por qué le sorprendió?* has **two** parts. Write a **1** and a **2** on your paper, and cross them out while you speak.\n\n```apex-steps\n{\"title\":\"¿Qué descubrió que no esperaba, y por qué le sorprendió?\",\"steps\":[{\"title\":\"Part 1: answer\",\"body\":\"*Descubrí que la Ciclovía existe desde 1974.*\"},{\"title\":\"Part 2: the reason\",\"body\":\"*Me sorprendió porque pensaba que era una idea reciente, de los últimos diez años.*\"},{\"title\":\"Example\",\"body\":\"*De hecho, hoy se cierran más de 120 kilómetros de calles, y en muchas ciudades del mundo han copiado la idea.*\"},{\"title\":\"Meaning\",\"body\":\"*Eso muestra que, para los bogotanos, es ya una tradición familiar: los abuelos la comparten con los nietos.*\"}],\"answer\":\"Both parts are answered in the first two sentences. The rest adds an example and a cultural reflection.\"}\n```\n\n### Stock phrases: once, not four times\n*Qué buena pregunta*, *déjeme pensar un momento*: one of them can help **once**. If all four answers begin this way, you lose about ten seconds, and it sounds memorized. A better way to win time is to use the words of the question: *Lo que más me sorprendió fue…*\n\n### Stay formal\nThe person who asks is someone you don’t know: *usted, le, su*. Mistakes often slip in with short words: *¿Sabes?*, *mira*, *tu ciudad*. Say *¿Sabe?*, *mire*, *su ciudad*.\n\n### If a word is missing (2.B.1)\nYou don’t know “lane”? Say *la parte de la calle por donde van las bicicletas*. Start with *es una cosa que sirve para…* or *es el lugar donde…*\n\n### Your turn\nPrepare your own project topic, or use this one: **¿Cómo refuerza una costumbre diaria a una comunidad?** The four questions in the simulation fit any topic.",
      "blocks": [
        {
          "type": "sim",
          "sim": "qa-lab",
          "props": {
            "preset": "es"
          }
        },
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "¿Qué descubrió que no esperaba, y por qué le sorprendió?",
            "buckets": [
              "Answers fully",
              "Answers half",
              "Answers something else"
            ],
            "items": [
              {
                "label": "Descubrí que empezó en 1974, y me sorprendió porque creía que era algo nuevo.",
                "bucket": 0,
                "why": "It gives the discovery and the reason."
              },
              {
                "label": "Descubrí que empezó en 1974.",
                "bucket": 1,
                "why": "It gives the discovery, but not why it was surprising."
              },
              {
                "label": "Busqué información en varios periódicos y tomé notas.",
                "bucket": 2,
                "why": "It explains how you worked. Nobody asked that."
              },
              {
                "label": "Me sorprendió muchísimo, la verdad.",
                "bucket": 1,
                "why": "It says that you were surprised, but not by what."
              },
              {
                "label": "Me extrañó que cerraran 120 kilómetros, porque en mi ciudad eso sería imposible.",
                "bucket": 0,
                "why": "Both parts are there: what, and why."
              },
              {
                "label": "En mi ciudad, la gente prefiere el coche.",
                "bucket": 2,
                "why": "It is a comparison. That is a different question."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "¿Qué consejo le daría a alguien que quiere conocer la Ciclovía? ¿Cuál es la mejor primera frase?",
        "choices": [
          "Le aconsejaría que fuera temprano y alquilara una bicicleta.",
          "Me pregunta qué consejo le daría a alguien que quiere conocer la Ciclovía.",
          "Qué buena pregunta, déjeme pensar un minuto, por favor.",
          "Encontré la información en tres periódicos."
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
          "question": "En una conversación formal, ¿qué frase está fuera de lugar?",
          "choices": [
            "¿Sabes?, tu ciudad debería hacer lo mismo.",
            "Le recomiendo que vaya un domingo.",
            "Como usted sabe, muchas calles se cierran.",
            "Me parece importante porque une a la gente."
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
          "question": "¿Qué respuesta gana los dos puntos de cultura?",
          "choices": [
            "En Bogotá la calle se comparte cada domingo; en mi ciudad solo hay un desfile al año, porque allí valoran más el espacio común.",
            "Mi ciudad es muy diferente de Bogotá en muchas cosas.",
            "En Bogotá la gente pasea en bicicleta los domingos.",
            "A todos los colombianos les encanta bailar y hacer deporte."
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
      "revisit": "Count the parts of the question. Answer in the first sentence, then give an example, then a meaning. *Le aconsejaría que fuera…* for advice. Stay with *usted*. A stock phrase once, not four times."
    }
  ]
};

export default pack;
