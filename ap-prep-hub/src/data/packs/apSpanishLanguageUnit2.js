/**
 * AP Spanish Language and Culture Unit 2: Language and Culture — study pack.
 *
 * Written against the AP Spanish Language and Culture CED effective Fall 2026 (Unit 2: 1.B.2–1.B.3 and the 2.A–2.D objectives it lists).
 * Essential questions and contexts follow the CED's Spanish wording. The literary text is in the public domain
 * (Gustavo Adolfo Bécquer, Rima XXI, 1871). The article and chart are original practice material, labeled as made up.
 * Generated with the other five world-language Unit 2 packs from one template, so the shared parts stay the same.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const pack = {
  "slug": "ap-spanish-language-and-culture/unit-2",
  "subject": "AP Spanish Language and Culture",
  "unit": "Unit 2: Language and Culture",
  "examWeight": "no unit weighting (the course project counts for 35% of the score)",
  "intro": "How language and culture shape each other in Spanish-speaking societies, and the skills for this unit: finding the audience and attitude of a source, reading a literary text, connecting an article to a chart, and writing an argumentative essay.",
  "sections": [
    {
      "id": "Theme",
      "ced": "Unit 2 overview",
      "title": "Language and Culture: The Theme",
      "minutes": 7,
      "summary": "Unit 2 asks how language and culture shape each other, how both change over time, and what technology does to them. Spanish is a good example: Arabic, Nahuatl, Quechua and English words all live in it, and people in different countries say “you” and “bus” in different ways.",
      "body": "### Essential questions\n- **¿Cómo se influyen la lengua y la cultura entre sí?** (How do language and culture influence each other?)\n- **¿Cómo evolucionan la lengua y la cultura a través del tiempo?** (How do language and culture evolve over time?)\n- **¿Cómo influye la tecnología en la lengua y la cultura?** (How does technology influence language and culture?)\n\n### Recommended contexts\n| Context | Spanish |\n| --- | --- |\n| Customs and Celebrations | Costumbres y celebraciones |\n| Linguistics | Lingüística |\n| Spanish in the World | El español en el mundo |\n\n### How Spanish shows its history\n- **Contact leaves words behind.** Arabic was spoken in the Iberian Peninsula for centuries and gave Spanish *azúcar*, *almohada* and *ojalá*. Nahuatl gave *chocolate* and *tomate*. Quechua gave *papa* and *cóndor*. English gave *fútbol* and *champú*.\n- **Regions differ.** A bus is *el autobús* in Spain, *el camión* in Mexico, *la guagua* in Cuba and Puerto Rico, and *el colectivo* in Argentina.\n- **“You” differs too.** Argentina and Uruguay use **vos** (*vos tenés*). Spain uses **vosotros** with a group of friends. Latin America uses **ustedes** for any group.\n- **Technology adds words.** Spanish speakers say *tuitear*, *hacer clic* and *descargar*. Voice notes and messages also change how people greet each other and how much they write.\n\n### Why it is culture and not only grammar\nChoosing *tú*, *vos* or *usted* shows closeness or respect. Keeping an Indigenous language alive, or mixing Spanish and English at home, says something about **identity**. Those values are the *perspectives* behind the words.",
      "blocks": [
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "¿De qué lengua viene la palabra?",
            "buckets": [
              "Arabic",
              "Nahuatl",
              "Quechua",
              "English"
            ],
            "items": [
              {
                "label": "la almohada",
                "bucket": 0,
                "why": "Many words from Arabic begin with al-, the Arabic word for “the.”"
              },
              {
                "label": "el tomate",
                "bucket": 1,
                "why": "It comes from the Nahuatl word tomatl."
              },
              {
                "label": "la papa",
                "bucket": 2,
                "why": "The potato comes from the Andes, and so does its name in Latin America."
              },
              {
                "label": "el fútbol",
                "bucket": 3,
                "why": "It comes from the English word football."
              },
              {
                "label": "ojalá",
                "bucket": 0,
                "why": "It comes from an Arabic phrase that means “if God wills.”"
              },
              {
                "label": "el aguacate",
                "bucket": 1,
                "why": "It comes from the Nahuatl word ahuacatl."
              },
              {
                "label": "el cóndor",
                "bucket": 2,
                "why": "The bird of the Andes has a Quechua name."
              },
              {
                "label": "el champú",
                "bucket": 3,
                "why": "Spanish took it from the English word shampoo."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "Una persona de Buenos Aires dice: «¿Vos tenés tiempo?». ¿Qué muestra esta frase?",
        "choices": [
          "Una variación regional del español",
          "Un error de gramática",
          "Una forma de hablar a un grupo",
          "Un préstamo del inglés"
        ],
        "answer": 0,
        "explanations": [
          "Correct. Vos is the everyday form for one person in Argentina and Uruguay. It is standard there.",
          "Incorrect. Vos tenés is correct in Argentina.",
          "Incorrect. Vos is singular. A group would be ustedes.",
          "Incorrect. Vos comes from older Spanish, not from English."
        ]
      },
      "checkpoints": [
        {
          "question": "¿Qué ejemplo muestra mejor que la historia influye en la lengua?",
          "choices": [
            "Muchas palabras del español, como «azúcar», vienen del árabe",
            "El español tiene sustantivos y verbos",
            "Algunas personas hablan más rápido que otras",
            "Hay diccionarios en las bibliotecas"
          ],
          "answer": 0,
          "explanations": [
            "Correct. Centuries of contact with Arabic speakers left words in Spanish.",
            "Incorrect. All languages have words like these, so this says nothing about history.",
            "Incorrect. Speed varies from person to person and isn’t evidence of history.",
            "Incorrect. This doesn’t show a historical influence on the language."
          ]
        },
        {
          "question": "¿Qué perspectiva cultural hay detrás del uso de «usted»?",
          "choices": [
            "El respeto hacia otra persona",
            "El deseo de hablar inglés",
            "La confianza entre amigos",
            "La falta de educación"
          ],
          "answer": 0,
          "explanations": [
            "Correct. Usted marks respect or distance. The word is the practice, and respect is the value behind it.",
            "Incorrect. Usted has nothing to do with English.",
            "Incorrect. In many places friends use tú or vos to show closeness.",
            "Incorrect. It is the opposite: usted is polite."
          ]
        }
      ],
      "revisit": "Language and culture shape each other and change over time. Loanwords: Arabic (azúcar), Nahuatl (tomate), Quechua (papa), English (fútbol). Regions differ (vos, ustedes, guagua). Forms of “you” show values such as respect."
    },
    {
      "id": "Vocabulary",
      "ced": "2.A.2, 2.A.3, 2.B.1",
      "title": "Words for Language and Customs",
      "minutes": 7,
      "summary": "Words for talking about language and customs, a few set phrases that fit an essay or a conversation, and how to keep going when a word is missing: describe it or say it another way.",
      "body": "### Language and customs\n| Spanish | English |\n| --- | --- |\n| el idioma / la lengua | language |\n| la lengua materna | native language |\n| el préstamo | loanword; loan |\n| el dialecto | dialect |\n| la jerga | slang, jargon |\n| el refrán | saying, proverb |\n| el significado | meaning |\n| la costumbre | custom, habit |\n| bilingüe | bilingual |\n| traducir | to translate |\n| evolucionar | to evolve |\n| perder / conservar | to lose / to keep, preserve |\n\n### Set phrases\nScorers look for expressions that fit the culture (2.A.3). Learn a few well and use them where they fit.\n- **tener en cuenta**: to take into account\n- **a fin de cuentas**: in the end, after all\n- **meter la pata**: to put your foot in it, make a mistake\n- **ser pan comido**: to be very easy (a piece of cake)\n- **Más vale tarde que nunca**: better late than never\n\n### When you don’t know a word\n- **Circumlocution**: describe the thing. *Es una cosa que se pone en la cama para apoyar la cabeza* (la almohada).\n- **Paraphrase**: say the idea again with other words. *O sea, quiero decir que …*\n\nBoth count as good communication (2.B.1). Switching to English does not.\n\n### Customs carry language\nOn December 31 many people in Spain eat **las doce uvas de la suerte**, one grape for each stroke of midnight. The grapes are a *product*, eating them together is a *practice*, and hope for a lucky year is the *perspective*. Naming all three is the skill the course project tests.",
      "blocks": [
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "el idioma / la lengua",
              "back": "language"
            },
            {
              "front": "la lengua materna",
              "back": "native language"
            },
            {
              "front": "el préstamo",
              "back": "loanword; loan"
            },
            {
              "front": "el dialecto",
              "back": "dialect"
            },
            {
              "front": "la jerga",
              "back": "slang, jargon"
            },
            {
              "front": "el refrán",
              "back": "saying, proverb"
            },
            {
              "front": "el significado",
              "back": "meaning"
            },
            {
              "front": "la costumbre",
              "back": "custom, habit"
            },
            {
              "front": "bilingüe",
              "back": "bilingual"
            },
            {
              "front": "traducir",
              "back": "to translate"
            },
            {
              "front": "evolucionar",
              "back": "to evolve"
            },
            {
              "front": "perder / conservar",
              "back": "to lose / to keep, preserve"
            }
          ]
        }
      ],
      "precheck": {
        "question": "No recuerdas la palabra «paraguas». ¿Qué frase usa la circunlocución?",
        "choices": [
          "Es un objeto que usamos cuando llueve",
          "¿Cómo se dice «umbrella»?",
          "No sé nada",
          "El paraguas es útil"
        ],
        "answer": 0,
        "explanations": [
          "Correct. It describes the thing by its use, so the listener understands.",
          "Incorrect. This switches to English and asks for help. It doesn’t describe the object.",
          "Incorrect. This ends the communication.",
          "Incorrect. If you remember the word, you don’t need circumlocution."
        ]
      },
      "checkpoints": [
        {
          "question": "Completa la frase: «Mis abuelos hablan quechua. Es su ___».",
          "choices": [
            "lengua materna",
            "refrán",
            "préstamo",
            "costumbre"
          ],
          "answer": 0,
          "explanations": [
            "Correct. It is the first language they learned.",
            "Incorrect. A refrán is a saying.",
            "Incorrect. A préstamo is a word taken from another language.",
            "Incorrect. A costumbre is a custom or habit."
          ]
        },
        {
          "question": "¿Qué significa «meter la pata»?",
          "choices": [
            "Cometer un error",
            "Hacer deporte",
            "Llegar tarde",
            "Tener suerte"
          ],
          "answer": 0,
          "explanations": [
            "Correct. It is an informal way to say that somebody made a mistake.",
            "Incorrect. Pata means an animal’s leg, but the phrase isn’t about sport.",
            "Incorrect. That is llegar tarde. You could answer it with más vale tarde que nunca.",
            "Incorrect. That is tener suerte. This phrase is about a mistake."
          ]
        }
      ],
      "revisit": "Idioma, lengua materna, préstamo, jerga, refrán, costumbre. Use tener en cuenta and a fin de cuentas in an essay. Missing word: describe it (es una cosa que …) or say it another way (o sea …)."
    },
    {
      "id": "Audience",
      "ced": "1.B.2, 1.B.3",
      "title": "Who Is It For? How Does the Writer Feel?",
      "minutes": 8,
      "summary": "Two questions come with almost every source. The intended audience shows in the greeting, the forms of “you” and what the writer explains. The writer’s attitude shows in chosen words: words that praise, words that blame, or plain facts with a source.",
      "body": "### Find the audience (1.B.2)\nAsk who would need or want this text.\n- **Form of address.** *Tú* suggests a friend or a young reader. *Usted* and *Estimados lectores* suggest the public. *Compañeros* suggests classmates or coworkers.\n- **What gets explained.** A text for experts doesn’t define basic terms. A text for newcomers does.\n- **What it asks for.** Sign up, buy, vote, write back: the request points to the reader.\n\n### Find the attitude (1.B.3)\n| Attitude | Clue words |\n| --- | --- |\n| Critical | *por desgracia, lamentablemente, abusar, empeorar, un peligro* |\n| Neutral | *según, la encuesta indica, por un lado … por otro* |\n| Favorable | *por suerte, afortunadamente, enriquecer, un éxito* |\n| Doubtful | *quizás, no está claro, habrá que ver* |\n\nCareful: a writer can **quote** an opinion without sharing it. Look at what the writer says before and after the quotation.\n\n### In an audio report\nYou can’t reread a recording, so prepare for it.\n1. **Before**: read the introduction and the questions. Predict the topic and the words you may hear.\n2. **While you listen**: write down who speaks, the main idea and any numbers. Use symbols (↑ ↓ =) and short forms.\n3. **After**: decide who the report is for, and whether the speaker sounds worried, pleased or neutral.\n\n### Try it\nIn the simulation, change one thing at a time. The words in one color depend on the audience. The words in the other color depend on the attitude.",
      "blocks": [
        {
          "type": "sim",
          "sim": "tone-lab",
          "props": {
            "preset": "es"
          }
        }
      ],
      "precheck": {
        "question": "«Vecinos del barrio: les invitamos a la fiesta de la lengua. Traigan un plato y un refrán de su familia.» ¿A quién se dirige?",
        "choices": [
          "A las personas que viven en el barrio",
          "A expertos en lingüística",
          "A los turistas de otro país",
          "A un solo amigo del autor"
        ],
        "answer": 0,
        "explanations": [
          "Correct. It names them: Vecinos del barrio. It also asks them to bring something.",
          "Incorrect. It is a friendly invitation with no technical terms.",
          "Incorrect. It speaks to neighbors, not visitors.",
          "Incorrect. Les and traigan are plural."
        ]
      },
      "checkpoints": [
        {
          "question": "«Lamentablemente, cada año mueren varias lenguas y casi nadie hace nada.» ¿Qué actitud expresa el autor?",
          "choices": [
            "Preocupación",
            "Entusiasmo",
            "Indiferencia",
            "Humor"
          ],
          "answer": 0,
          "explanations": [
            "Correct. Lamentablemente and casi nadie hace nada show worry and criticism.",
            "Incorrect. Nothing here is praised.",
            "Incorrect. A writer who didn’t care would not write lamentablemente.",
            "Incorrect. The words are serious."
          ]
        },
        {
          "question": "«Algunos dicen que las redes destruyen el idioma. Los datos, sin embargo, cuentan otra historia.» ¿Cuál es el punto de vista del autor?",
          "choices": [
            "No está de acuerdo con quienes critican las redes",
            "Cree que las redes destruyen el idioma",
            "No le interesan los datos",
            "Piensa que nadie usa las redes"
          ],
          "answer": 0,
          "explanations": [
            "Correct. Sin embargo turns against the opinion that was just reported.",
            "Incorrect. That is what algunos say. The writer goes on to disagree.",
            "Incorrect. The writer uses data to answer the critics.",
            "Incorrect. The text doesn’t say this."
          ]
        }
      ],
      "revisit": "Audience: greeting, tú or usted, what is explained, what is requested. Attitude: por desgracia vs. por suerte; según for facts. A quoted opinion isn’t always the writer’s: look for sin embargo."
    },
    {
      "id": "Literature",
      "ced": "1.B.2, 1.B.3",
      "title": "Literary Text: Bécquer, Rima XXI",
      "minutes": 8,
      "summary": "Literary texts on the exam ask about audience, point of view and tone. This four-line poem by Bécquer is a conversation: one person asks what poetry is, and the speaker answers with a surprise.",
      "body": "### The text\nGustavo Adolfo Bécquer (Spain, 1836–1870), *Rima XXI*.\n\n> —¿Qué es poesía? —dices mientras clavas  \n> en mi pupila tu pupila azul—.  \n> ¿Qué es poesía? ¿Y tú me lo preguntas?  \n> Poesía… eres tú.\n\n(*clavar*, to fix, to nail; *la pupila*, pupil of the eye)\n\n### SOAPSTone\nThe CED suggests six questions for a literary text.\n| Ask | Answer here |\n| --- | --- |\n| **Speaker** | A poet in love (*yo*, seen in *mi* and *me*) |\n| **Occasion** | Someone looks at him and asks a question |\n| **Audience** | That person, called *tú* |\n| **Purpose** | To declare love by answering the question |\n| **Subject** | What poetry is |\n| **Tone** | Tender, intimate, playful |\n\n### How the language makes the tone\n- **Tú** makes the poem private. We overhear it.\n- *Clavas* is a strong verb, so the look feels intense.\n- The question comes **twice**, which delays the answer.\n- The pause in *Poesía… eres tú* makes the last words a surprise. He defines a big idea with a person.",
      "blocks": [],
      "precheck": {
        "question": "¿A quién habla la voz poética?",
        "choices": [
          "A la persona que le hizo la pregunta",
          "A los lectores de un periódico",
          "A un profesor de literatura",
          "A sí misma"
        ],
        "answer": 0,
        "explanations": [
          "Correct. The poem says dices and eres tú: it speaks to the person who asked.",
          "Incorrect. The poem uses tú and describes a private moment.",
          "Incorrect. Nothing suggests a class. The answer is a declaration of love.",
          "Incorrect. The poem has two people: mi pupila and tu pupila."
        ]
      },
      "checkpoints": [
        {
          "question": "¿Qué tono tiene el último verso?",
          "choices": [
            "Tierno y amoroso",
            "Irónico y cruel",
            "Científico",
            "Triste y desesperado"
          ],
          "answer": 0,
          "explanations": [
            "Correct. Eres tú tells the person that they are poetry.",
            "Incorrect. He may be playful, but he isn’t making fun of the person.",
            "Incorrect. He doesn’t give a dictionary definition.",
            "Incorrect. There is no loss here. The person is present."
          ]
        },
        {
          "question": "¿Qué efecto tiene repetir la pregunta «¿Qué es poesía?»",
          "choices": [
            "Crea expectativa antes de la respuesta",
            "Muestra que el poeta no oyó bien",
            "Explica una regla de gramática",
            "Cambia el tema del poema"
          ],
          "answer": 0,
          "explanations": [
            "Correct. The delay makes the short answer stronger.",
            "Incorrect. He goes on to say ¿Y tú me lo preguntas?, so he heard and is surprised.",
            "Incorrect. The poem has no grammar lesson.",
            "Incorrect. The topic stays the same from start to end."
          ]
        }
      ],
      "revisit": "Bécquer, Rima XXI: a lover answers “What is poetry?” with “eres tú.” SOAPSTone: speaker, occasion, audience, purpose, subject, tone. Tú is intimate; repetition and a pause build up the surprise."
    },
    {
      "id": "Sources",
      "ced": "1.B.3, 2.C.4",
      "title": "Article and Chart: Two Sources, One Topic",
      "minutes": 9,
      "summary": "An Article and Chart set asks about each source and about the two together. Read the chart first, then the article. Then decide whether the chart supports the writer, adds something new, or disagrees.",
      "body": "### Before you read\nThe CED says that students find paired sources hard. A plan helps.\n1. **Chart first.** Read the title, the groups and the units.\n2. **Article next.** Underline the writer’s main claim.\n3. **Connect them.** Finish one sentence: “The chart **supports / adds to / disagrees with** the article because …”\n\n### Source 1: the article\n**Dos formas de escribir**\n\n> Cada generación cree que la siguiente habla peor. Hoy la culpa la tienen los mensajes del móvil: sin tildes, con abreviaturas y con palabras inglesas. Sin embargo, la lingüista Elena Prado no está preocupada. «Mis alumnos escriben de una forma a sus amigos y de otra en un examen. Saben cambiar de registro, y eso es una habilidad», explica. Su equipo comparó los mensajes y los trabajos escolares de doscientos estudiantes. En los mensajes faltaban muchas tildes, pero en los trabajos casi todas estaban en su sitio. Para Prado, el verdadero problema no es el móvil, sino que algunos jóvenes leen muy poco.\n\n### Source 2: the chart\n**Estudiantes que siempre escriben las tildes**\n\n| Edad | En mensajes | En trabajos escolares |\n| --- | --- | --- |\n| 13–14 años | 12% | 61% |\n| 15–16 años | 18% | 74% |\n| 17–18 años | 25% | 86% |\n\n(The article and the numbers were made up for practice.)\n\n### Words that connect sources\n- **Ambas fuentes indican que …**: both sources show that …\n- **El gráfico confirma lo que dice el artículo**: the chart confirms what the article says\n- **A diferencia del artículo, el gráfico …**: unlike the article, the chart …\n- **El artículo no menciona …**: the article doesn’t mention …",
      "blocks": [],
      "precheck": {
        "question": "¿Qué opina Elena Prado de los mensajes del móvil?",
        "choices": [
          "No son el verdadero problema",
          "Destruyen la ortografía de todos los jóvenes",
          "Deberían prohibirse en la escuela",
          "Son mejores que los trabajos escolares"
        ],
        "answer": 0,
        "explanations": [
          "Correct. She isn’t worried. She says that the real problem is reading too little.",
          "Incorrect. That is the complaint she answers. Her students write correctly at school.",
          "Incorrect. The article never suggests a ban.",
          "Incorrect. She says they are different, not better."
        ]
      },
      "checkpoints": [
        {
          "question": "¿Cómo se relaciona el gráfico con el artículo?",
          "choices": [
            "Lo apoya: en cada edad se escriben más tildes en los trabajos que en los mensajes",
            "Lo contradice: los jóvenes nunca escriben tildes",
            "No tiene relación con el artículo",
            "Lo apoya: los jóvenes leen poco"
          ],
          "answer": 0,
          "explanations": [
            "Correct. That matches Prado’s point that students change the way they write.",
            "Incorrect. At school between 61% and 86% always write them.",
            "Incorrect. Both compare messages and schoolwork.",
            "Incorrect. The chart has no numbers about reading."
          ]
        },
        {
          "question": "¿Qué información aparece en el gráfico, pero no en el artículo?",
          "choices": [
            "La diferencia entre las edades",
            "La diferencia entre mensajes y trabajos",
            "La opinión de una lingüista",
            "El problema de la lectura"
          ],
          "answer": 0,
          "explanations": [
            "Correct. The article treats the two hundred students as one group. The chart splits them by age.",
            "Incorrect. Both sources give this.",
            "Incorrect. That is only in the article.",
            "Incorrect. That is only in the article."
          ]
        }
      ],
      "revisit": "Chart first, then the claim, then the link: supports, adds or disagrees. Here the chart supports Prado (more accents at school) and adds ages. Use ambas fuentes, a diferencia de, el gráfico confirma."
    },
    {
      "id": "Essay",
      "ced": "2.A.1–2.A.3, 2.B.5, 2.C.1, 2.C.4, 2.D.1",
      "title": "The Argumentative Essay with Two Sources",
      "minutes": 11,
      "summary": "In Unit 2 you practice the essay with two sources. The exam uses three: print sources you have six minutes to read, and an audio you hear twice. State a position, support it with evidence from every source, name the sources, and explain how the evidence helps your case.",
      "body": "### What the exam asks for\nThe Argumentative Essay counts for **15%** of the score. You need to:\n- answer the prompt with a **clear position**\n- use **evidence from all three sources** and say which source it comes from\n- **explain** how the evidence supports your claim\n- organize the essay in **paragraphs** with connecting words\n- use **varied** grammar and vocabulary\n\nA summary of the sources is not an argument. Your opinion with no sources isn’t enough either.\n\n### A plan that works\n1. **Introduction**: the topic in one sentence, then your position.\n2. **Body paragraphs**: one claim each, with evidence and an explanation.\n3. **The other side**: name a different view, then answer it.\n4. **Conclusion**: your position again, in new words.\n\n### Useful phrases\n| Spanish | Job |\n| --- | --- |\n| En mi opinión, … / Sostengo que … | State a position |\n| Según la Fuente 1, … / El gráfico muestra que … | Name a source |\n| Esto demuestra que … / Por lo tanto, … | Explain |\n| Es cierto que …, pero … | Answer another view |\n| En resumen, … / A fin de cuentas, … | Conclude |\n\n```apex-steps\n{\"title\":\"Prompt: ¿Perjudica el móvil la forma de escribir de los jóvenes? Build one paragraph from the two sources above.\",\"steps\":[{\"title\":\"Claim\",\"body\":\"Sostengo que el móvil no perjudica la escritura, porque los jóvenes saben adaptarse.\"},{\"title\":\"Evidence from both sources\",\"body\":\"Según la Fuente 1, los alumnos de Elena Prado «saben cambiar de registro». Además, el gráfico de la Fuente 2 muestra que el 86% de los mayores siempre escribe las tildes en la escuela.\"},{\"title\":\"Explanation\",\"body\":\"Esto demuestra que conocen las reglas y que deciden cuándo usarlas.\"},{\"title\":\"The other side\",\"body\":\"Es cierto que solo el 25% las escribe en sus mensajes, pero un mensaje a un amigo no es un examen.\"}],\"answer\":\"The paragraph has a claim, evidence from both sources with their names, an explanation and an answer to the other side.\"}\n```\n\n### Grammar that shows range\n- **Subjunctive after doubt or denial**: *No creo que el móvil **sea** el problema.*\n- **Si clauses**: *Si los jóvenes **leyeran** más, **escribirían** mejor.*\n- **Relative clauses**: *los mensajes **que** escriben, el problema **del que** habla Prado*\n\n### Writing conventions (2.B.5)\n- **Accents can change the meaning**: *tú* (you) and *tu* (your); *él* (he) and *el* (the); *sí* (yes) and *si* (if); *más* (more) and *mas* (but, rare).\n- **Lowercase** for languages, nationalities, days and months: *español, mexicana, lunes, enero*.\n- **Opening marks**: *¿…?* and *¡…!*\n- *Y* becomes **e** before an i sound: *español **e** inglés*. *O* becomes **u** before an o sound: *siete **u** ocho*.",
      "blocks": [
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "¿Qué función tiene la frase?",
            "buckets": [
              "State a position",
              "Give evidence",
              "Explain the evidence",
              "Answer another view"
            ],
            "items": [
              {
                "label": "Sostengo que los préstamos enriquecen el idioma.",
                "bucket": 0,
                "why": "Sostengo que introduces the writer’s position."
              },
              {
                "label": "Según la Fuente 1, los alumnos cambian de registro.",
                "bucket": 1,
                "why": "Según la Fuente 1 names where the information comes from."
              },
              {
                "label": "Esto demuestra que conocen las reglas.",
                "bucket": 2,
                "why": "It says what the evidence means."
              },
              {
                "label": "Es cierto que algunos cometen errores, pero son pocos.",
                "bucket": 3,
                "why": "It accepts a point from the other side and then answers it."
              },
              {
                "label": "El gráfico muestra un aumento del 61% al 86%.",
                "bucket": 1,
                "why": "It gives numbers from the chart."
              },
              {
                "label": "Aunque muchos padres se preocupan, los datos indican otra cosa.",
                "bucket": 3,
                "why": "Aunque introduces a different view before the answer."
              },
              {
                "label": "En mi opinión, la escuela debe enseñar los dos registros.",
                "bucket": 0,
                "why": "En mi opinión introduces the writer’s position."
              },
              {
                "label": "Por lo tanto, el móvil no es la causa del problema.",
                "bucket": 2,
                "why": "Por lo tanto draws a conclusion from the evidence."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "¿Qué frase es la mejor tesis para el ensayo?",
        "choices": [
          "El móvil no perjudica la escritura, porque los jóvenes saben cambiar de registro",
          "En este ensayo voy a hablar del móvil",
          "El móvil es un aparato electrónico",
          "Hay opiniones a favor y en contra"
        ],
        "answer": 0,
        "explanations": [
          "Correct. It takes a clear position and gives a reason to prove.",
          "Incorrect. It names the topic but takes no position.",
          "Incorrect. This is a fact that nobody would argue about.",
          "Incorrect. It avoids taking a position."
        ]
      },
      "checkpoints": [
        {
          "question": "¿Qué opción integra mejor una fuente?",
          "choices": [
            "Según el gráfico, el 86% de los mayores escribe siempre las tildes en la escuela, lo que demuestra que conocen las reglas",
            "El gráfico es muy interesante y tiene muchos números",
            "El 86% escribe las tildes",
            "Creo que todos los jóvenes escriben bien"
          ],
          "answer": 0,
          "explanations": [
            "Correct. It names the source, gives exact evidence and explains it.",
            "Incorrect. It gives no evidence.",
            "Incorrect. It doesn’t name the source or explain why the number matters.",
            "Incorrect. It is an opinion with no source."
          ]
        },
        {
          "question": "¿Qué oración está escrita correctamente?",
          "choices": [
            "Tú hablas español e inglés.",
            "Tu hablas español e inglés.",
            "Los Lunes hablamos español en clase.",
            "Tú hablas español y inglés."
          ],
          "answer": 0,
          "explanations": [
            "Correct. Tú (you) has an accent, languages are lowercase, and y becomes e before inglés.",
            "Incorrect. Without the accent, tu means “your.”",
            "Incorrect. Spanish doesn’t capitalize days: los lunes.",
            "Incorrect. Y becomes e before an i sound."
          ]
        }
      ],
      "revisit": "Position, evidence from every source (según la Fuente 1), explanation, other side, conclusion. Exam: three sources, 15%. Range: no creo que + subjunctive, si clauses. Check tú/tu, lowercase español, e before i."
    }
  ]
};

export default pack;
