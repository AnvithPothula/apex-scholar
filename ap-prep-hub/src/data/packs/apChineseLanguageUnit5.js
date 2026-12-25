/**
 * AP Chinese Language and Culture Unit 5: Contemporary Life — study pack.
 *
 * Written against the AP Chinese Language and Culture CED effective Fall 2026 (Unit 5: 1.C.2, 1.C.3 and the 2.A–3.A objectives it lists,
 * and the Project Presentation and Project Q&A scoring guidelines). Essential questions and contexts follow the CED's
 * Chinese wording. The letter, the chart and the recipe are original practice material, and all their numbers are made up.
 * The fable 塞翁失马 (from the Huainanzi, 2nd century BC) is retold in new words.
 * The textbook map lists no McCreary book for this course.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const pack = {
  "slug": "ap-chinese-language-and-culture/unit-5",
  "subject": "AP Chinese Language and Culture",
  "unit": "Unit 5: Contemporary Life",
  "examWeight": "no unit weighting (the course project counts for 35% of the score)",
  "intro": "Daily life in Chinese-speaking communities: work, food, free time and travel. The skills for this unit are drawing conclusions, understanding what a letter, a chart, a recipe and a story suggest without saying it, and speaking about your own project.",
  "sections": [
    {
      "id": "Theme",
      "ced": "Unit 5 overview, 3.A.2, 3.A.3",
      "title": "Contemporary Life: The Theme",
      "minutes": 8,
      "summary": "Unit 5 is about ordinary days: how people study, eat, rest and travel, and what these habits say about their values. Good examples are the New Year’s Eve dinner, the gaokao, square dancing and Taiwan’s night markets.",
      "body": "### Essential questions\n- **现代生活在过去二十年中有什么变化？** (How has daily life changed?)\n- **文化价值以及传统对现在的生活有什么影响？** (What do values and traditions do to it?)\n- **是什么影响了人们对现代生活中重要事物的看法？** (What shapes our idea of what matters?)\n\n### Recommended contexts\n| Context | Chinese |\n| --- | --- |\n| Education and career | 教育与职业 |\n| Entertainment and media | 娱乐与媒体 |\n| Food and health | 饮食与健康 |\n| Pop culture | 流行文化 |\n| Sports and leisure | 体育与休闲 |\n| Travel and tourism | 旅游与观光 |\n\n### Everyday life, four examples\n- **年夜饭（niányèfàn）.** The big family dinner on the last evening of the lunar year. Millions of people travel home for it. Spring Festival joined UNESCO’s list of intangible heritage in 2024.\n- **高考（gāokǎo）.** The national exam for university. About 12.9 million students registered in 2026. Many cities keep the streets quiet on exam days.\n- **广场舞（guǎngchǎngwǔ）.** In the evening, neighbors, many of them retired, dance together in squares and parks. It is exercise and company at the same time.\n- **台湾的夜市（yèshì）.** People eat small dishes, play games and walk around with friends until late. Food is a reason to go out together.\n\n### Compare and reflect\nIn this unit you go one step further than *product, practice, perspective*. You **compare** two communities, and you say **why it matters** to the people there.\n\n```apex-steps\n{\"title\":\"比较：年夜饭和你家的节日晚餐\",\"steps\":[{\"title\":\"Name the practice\",\"body\":\"*除夕晚上，很多中国人从外地赶回家，跟家人一起吃年夜饭。*\"},{\"title\":\"Compare with an example\",\"body\":\"*我们家感恩节也一起吃饭，不过谁离得太远，不回来也没关系。*\"},{\"title\":\"Name the values\",\"body\":\"*对很多中国人来说，“团圆”最重要。我们家更看重每个人自己的安排。*\"},{\"title\":\"Say why it matters\",\"body\":\"*这很重要，因为一顿饭能让全家人觉得自己没有离开过。*\"}],\"answer\":\"Two communities, one example from each, the value behind each one, and a reason why it matters.\"}\n```",
      "blocks": [
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "描述、比较还是思考意义？",
            "buckets": [
              "Describes",
              "Compares",
              "Reflects"
            ],
            "items": [
              {
                "label": "晚上很多人在公园里跳舞。",
                "bucket": 0,
                "why": "It tells what people do."
              },
              {
                "label": "跟我的城市比起来，台湾的夜市关得晚得多。",
                "bucket": 1,
                "why": "It puts two places side by side."
              },
              {
                "label": "年夜饭说明，一家人在一起比吃什么更重要。",
                "bucket": 2,
                "why": "It explains what the practice means."
              },
              {
                "label": "高考一般在六月举行。",
                "bucket": 0,
                "why": "It is a fact about an exam."
              },
              {
                "label": "中国学生参加高考，而我们学校看平时的成绩。",
                "bucket": 1,
                "why": "*而* sets two things against each other."
              },
              {
                "label": "广场舞很重要，因为它让退休的人不觉得孤单。",
                "bucket": 2,
                "why": "It says why it matters to people."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "年夜饭最能体现什么观念？",
        "choices": [
          "家人团圆很重要",
          "吃饭应该越快越好",
          "一个人过节最舒服",
          "贵的菜才好吃"
        ],
        "answer": 0,
        "explanations": [
          "Correct. People travel far to sit at the same table.",
          "Incorrect. The dinner is long and slow.",
          "Incorrect. It is the opposite.",
          "Incorrect. The price isn’t the point."
        ]
      },
      "checkpoints": [
        {
          "question": "哪句话比较了两个地方？",
          "choices": [
            "中国人除夕赶回家吃饭，而我们家过节时不一定都回来。",
            "年夜饭很好吃。",
            "春节2024年列入了联合国教科文组织的名录。",
            "很多人喜欢吃饺子。"
          ],
          "answer": 0,
          "explanations": [
            "Correct. It gives an example from each place.",
            "Incorrect. This is an opinion about one custom.",
            "Incorrect. This is a fact about one festival.",
            "Incorrect. This describes one habit."
          ]
        },
        {
          "question": "哪句话说明了一种习惯的意义？",
          "choices": [
            "广场舞让邻居们互相认识、互相照顾。",
            "广场舞晚上七点开始。",
            "跳舞要穿舒服的鞋。",
            "广场上有很多人。"
          ],
          "answer": 0,
          "explanations": [
            "Correct. It says what the practice does for people.",
            "Incorrect. This is a detail.",
            "Incorrect. This is advice.",
            "Incorrect. This describes the place."
          ]
        }
      ],
      "revisit": "Describe, then compare (跟…比起来, 而), then reflect (这很重要，因为…). 年夜饭: people travel far for 团圆. 广场舞: exercise and company. 高考: education is highly valued."
    },
    {
      "id": "Vocabulary",
      "ced": "2.A.2, 2.A.3",
      "title": "Words and Idioms for Daily Life",
      "minutes": 8,
      "summary": "Variety earns points: the top score for language asks for a wide range of words and expressions that fit the culture. Learn words in groups, and learn a few idioms that you can use in almost any conversation about daily life.",
      "body": "### Daily life\n| Chinese | English |\n| --- | --- |\n| 休闲（xiūxián） | leisure |\n| 日常生活（rìcháng shēnghuó） | daily life |\n| 安排（ānpái） | plan; to arrange |\n| 工资（gōngzī） | salary |\n| 毕业（bìyè） | to graduate |\n| 实习（shíxí） | internship |\n| 健康（jiànkāng） | health, healthy |\n| 家常菜（jiāchángcài） | home cooking |\n| 生活节奏（shēnghuó jiézòu） | pace of life |\n| 电视剧（diànshìjù） | TV series |\n| 住宿（zhùsù） | place to stay |\n| 放松（fàngsōng） | to relax |\n\n### Four expressions\n- **忙得不可开交（máng de bù kě kāi jiāo）**: to be extremely busy. *过年以前，妈妈忙得不可开交。*\n- **开门见山（kāi mén jiàn shān）**: to get straight to the point. *我就开门见山地说吧：我们需要休息。*\n- **入乡随俗（rù xiāng suí sú）**: when in Rome, do as the Romans do. *到了别的国家，我愿意入乡随俗。*\n- **民以食为天（mín yǐ shí wéi tiān）**: food is what matters most to people. *俗话说“民以食为天”，所以我们先谈谈吃的。*\n\nUse an idiom **once**, where it fits. Three in one answer sound memorized.\n\n### Pairs that are easy to mix up\n- **放假** and **请假**: in 放假 everybody has a holiday, in 请假 you ask for time off\n- **经历** and **经验**: 经历 is something you lived through, 经验 is what you learned from it\n- **习惯** and **风俗**: 习惯 can belong to one person, 风俗 belongs to a community\n- **旅游** has no object: say **去**上海**旅游**, not 旅游上海\n\n### Say it better\n```apex-steps\n{\"title\":\"怎么说得更好：“很多人工作很多，没有时间。”\",\"steps\":[{\"title\":\"A more exact word\",\"body\":\"很多人 → 很多刚毕业的年轻人\"},{\"title\":\"A richer structure\",\"body\":\"工作很多 → 每天忙得不可开交 (verb + 得 + result)\"},{\"title\":\"An expression that fits\",\"body\":\"没有时间 → 连放松一下的时间都没有 (连…都, “not even”)\"}],\"answer\":\"很多刚毕业的年轻人每天忙得不可开交，连放松一下的时间都没有。\"}\n```",
      "blocks": [
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "休闲（xiūxián）",
              "back": "leisure"
            },
            {
              "front": "日常生活（rìcháng shēnghuó）",
              "back": "daily life"
            },
            {
              "front": "安排（ānpái）",
              "back": "plan; to arrange"
            },
            {
              "front": "工资（gōngzī）",
              "back": "salary"
            },
            {
              "front": "毕业（bìyè）",
              "back": "to graduate"
            },
            {
              "front": "实习（shíxí）",
              "back": "internship"
            },
            {
              "front": "健康（jiànkāng）",
              "back": "health, healthy"
            },
            {
              "front": "家常菜（jiāchángcài）",
              "back": "home cooking"
            },
            {
              "front": "生活节奏（shēnghuó jiézòu）",
              "back": "pace of life"
            },
            {
              "front": "电视剧（diànshìjù）",
              "back": "TV series"
            },
            {
              "front": "住宿（zhùsù）",
              "back": "place to stay"
            },
            {
              "front": "放松（fàngsōng）",
              "back": "to relax"
            },
            {
              "front": "忙得不可开交（máng de bù kě kāi jiāo）",
              "back": "to be extremely busy"
            },
            {
              "front": "开门见山（kāi mén jiàn shān）",
              "back": "to get straight to the point"
            },
            {
              "front": "入乡随俗（rù xiāng suí sú）",
              "back": "when in Rome, do as the Romans do"
            },
            {
              "front": "民以食为天（mín yǐ shí wéi tiān）",
              "back": "food is what matters most to people"
            }
          ]
        },
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "这个词属于哪一类？",
            "buckets": [
              "学习和工作",
              "休闲和旅游",
              "健康"
            ],
            "items": [
              {
                "label": "工资",
                "bucket": 0,
                "why": "The money you earn."
              },
              {
                "label": "住宿",
                "bucket": 1,
                "why": "A place to stay on a trip."
              },
              {
                "label": "早睡早起",
                "bucket": 2,
                "why": "Going to bed and getting up early."
              },
              {
                "label": "实习",
                "bucket": 0,
                "why": "An internship."
              },
              {
                "label": "少吃油的东西",
                "bucket": 2,
                "why": "It is about eating well."
              },
              {
                "label": "电视剧",
                "bucket": 1,
                "why": "Something you watch in your free time."
              },
              {
                "label": "毕业",
                "bucket": 0,
                "why": "To finish school."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "“我明天要去看医生，所以得跟老师___。”哪个词最合适？",
        "choices": [
          "请假",
          "放假",
          "放松",
          "毕业"
        ],
        "answer": 0,
        "explanations": [
          "Correct. You ask for time off because you have a reason.",
          "Incorrect. That is a holiday for everybody.",
          "Incorrect. That means to relax.",
          "Incorrect. That means to graduate."
        ]
      },
      "checkpoints": [
        {
          "question": "哪句话用对了“入乡随俗”？",
          "choices": [
            "我在日本朋友家先脱鞋再进门，这就叫入乡随俗。",
            "我很饿，所以入乡随俗。",
            "他每天入乡随俗去上班。",
            "妈妈做的菜很入乡随俗。"
          ],
          "answer": 0,
          "explanations": [
            "Correct. It means that you follow the local customs.",
            "Incorrect. Hunger has nothing to do with customs.",
            "Incorrect. It isn’t a way to travel.",
            "Incorrect. It describes how a visitor behaves, not a dish."
          ]
        },
        {
          "question": "哪句话比“年轻人没有钱”说得更清楚？",
          "choices": [
            "很多刚工作的年轻人，工资的一半都用来付房租。",
            "年轻人有不好的东西。",
            "人们有问题，有很多问题。",
            "钱对人来说是个大问题。"
          ],
          "answer": 0,
          "explanations": [
            "Correct. It says who, what problem and how big it is.",
            "Incorrect. 东西 is vague.",
            "Incorrect. It repeats the same word.",
            "Incorrect. It is no more exact than the first sentence."
          ]
        }
      ],
      "revisit": "Swap vague words (人, 东西, 好) for exact ones (中学生, 生活节奏, 健康). One set expression, in the right place. 请假 = ask for time off, 放假 = holiday. 去上海旅游, not 旅游上海."
    },
    {
      "id": "Letter",
      "ced": "1.C.2, 1.C.3",
      "title": "Correspondence: What Isn’t Said",
      "minutes": 9,
      "summary": "People often don’t say the important thing. They make a joke, change the subject or give an example, and expect you to understand. An inference is a conclusion that the text supports but doesn’t state. If you can’t point to the words behind it, it is a guess.",
      "body": "### Three kinds of statement\n- **Said**: the words are there.\n- **Implied**: the words lead you to it. You can show which ones.\n- **Not supported**: it may be true, but nothing in the text shows it. Many wrong answers are of this kind.\n\n### Signals\n| Chinese | What it may mean |\n| --- | --- |\n| 有很多时间打扫厨房 | Few guests came |\n| 看情况吧 | Not a full yes |\n| 以后再说吧 | Probably not |\n| 还可以 | Not bad, but not great |\n| Another topic as an answer | The person avoids the question |\n\n### The letter\n> 小文：  \n> 你好！好久没给你写信了。从今年一月开始，我的面馆有一个新规定：客人进门以后，先把手机放进一个盒子里。这是我奶奶的主意。有一个周六晚上，她看了看店里，对我说：“每张桌子都坐满了，可是谁也不说话。”  \n> 第一个星期，我有很多时间打扫厨房。现在呢？如果你想周六来，请提前三个星期告诉我，我给你留一张桌子。  \n> 你上次问我，上班的时候我自己看不看手机。奶奶也天天问我这个问题。好了，水开了，我要去下面条了。  \n> 祝  \n> 学习进步！  \n> 李月\n\n(An original letter written for practice.)\n\n### Read in small pieces\nLetters are hard because everything comes at once. Cut the text into pieces, and write a few words of summary next to each one: *who, what, why*. Read the greeting and the closing too, because they show how close the two people are.\n\n### From words to conclusion\n```apex-steps\n{\"title\":\"“如果你想周六来，请提前三个星期告诉我。”\",\"steps\":[{\"title\":\"What is said?\",\"body\":\"You have to tell her three weeks before a Saturday.\"},{\"title\":\"When is this necessary?\",\"body\":\"Only if the tables are always taken.\"},{\"title\":\"Conclusion\",\"body\":\"The noodle shop is full on Saturdays, so business is good.\"},{\"title\":\"Check\",\"body\":\"Which words show it? 提前三个星期. Does anything in the letter go against it? No.\"}],\"answer\":\"李月 never says “we are successful,” but her words support it.\"}\n```",
      "blocks": [
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "信里说了、可以推断，还是不知道？",
            "buckets": [
              "Said",
              "Implied",
              "Not supported"
            ],
            "items": [
              {
                "label": "这个主意是奶奶想出来的。",
                "bucket": 0,
                "why": "It is said directly."
              },
              {
                "label": "第一个星期来的客人很少。",
                "bucket": 1,
                "why": "Time to clean the kitchen means that there was little to cook."
              },
              {
                "label": "现在的面条比以前好吃。",
                "bucket": 2,
                "why": "Nobody talks about the food."
              },
              {
                "label": "这家面馆现在很受欢迎。",
                "bucket": 1,
                "why": "People have to call three weeks ahead."
              },
              {
                "label": "客人要把手机放进盒子里。",
                "bucket": 0,
                "why": "It is said at the start."
              },
              {
                "label": "李月上班的时候还看手机。",
                "bucket": 1,
                "why": "A simple question gets no clear answer."
              },
              {
                "label": "奶奶想把面馆关了。",
                "bucket": 2,
                "why": "The grandmother complained about silence, not about business."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "“第一个星期，我有很多时间打扫厨房”是什么意思？",
        "choices": [
          "来的客人很少",
          "厨房非常脏",
          "面馆那个星期关门",
          "奶奶一个人做饭"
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
          "question": "奶奶为什么想出盒子这个主意？",
          "choices": [
            "因为客人只看手机，不聊天",
            "因为有人偷手机",
            "因为店里太满了",
            "因为客人喜欢拍面条的照片"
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
          "question": "从信的最后可以推断出什么？",
          "choices": [
            "李月自己有时候也看手机",
            "李月没有手机",
            "李月跟奶奶的关系不好",
            "奶奶不去面馆了"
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
      "revisit": "Said, implied or not supported? Point to the words. 有很多时间打扫厨房 = few guests. 提前三个星期 = always full. A change of topic often hides a yes or no that is hard to say."
    },
    {
      "id": "Data",
      "ced": "1.C.2",
      "title": "Audio and Chart: How Far Can You Go?",
      "minutes": 9,
      "summary": "A speaker says “three out of four” and the chart shows 75%. First match the words to the numbers. Then ask what you may conclude. A chart shows how many, but it almost never shows why, and it speaks only about the people who were asked.",
      "body": "### Number words\n| Chinese | Meaning |\n| --- | --- |\n| 四分之三 | three quarters: the bottom number comes first |\n| 四分之一 | a quarter |\n| 是……的两倍 | twice as many as |\n| 比……少十个百分点 | ten points fewer than |\n| 十分之一 | one tenth |\n| 五分之二 | two fifths |\n| 差不多三分之一 | almost a third |\n| 是……的一半 | half as many as |\n| 其他人 | everyone else, so the bars add up to 100 |\n\n### One or two words per point\nWhile you listen, don’t write sentences. Write **one or two words** and a number for each main point.\n\n### Three steps up, and one too many\nThe chart says that 10% read a printed newspaper.\n\n1. **Read**: one in ten reads a printed newspaper.\n2. **Compare**: that is far fewer than the 75% who see their friends.\n3. **Conclude**: on a free Saturday, being with friends matters more to these young people than news on paper.\n4. **Too far**: “Young people don’t read.” The chart didn’t ask about books or phones.\n\n### Say it carefully\n| Chinese | Use it for |\n| --- | --- |\n| 大部分被调查的人…… | only the people who were asked |\n| 看起来……、可能…… | a conclusion that isn’t certain |\n| 这些数字说明…… | an inference from numbers |\n| 图表没有解释为什么…… | a limit of the source |\n| 而 | a comparison |\n\n(The numbers in this lesson were made up for practice.)",
      "blocks": [
        {
          "type": "sim",
          "sim": "chart-match-lab",
          "props": {
            "preset": "zh"
          }
        }
      ],
      "precheck": {
        "question": "哪个说法是百分之四十？",
        "choices": [
          "五分之二",
          "四分之一",
          "差不多三分之一",
          "一半"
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
          "question": "百分之三十的人演奏乐器，做运动的人数是他们的两倍。多少人做运动？",
          "choices": [
            "百分之六十",
            "百分之十五",
            "百分之三十二",
            "百分之九十"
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
          "question": "只有百分之十的人看报纸。哪个结论有根据？",
          "choices": [
            "这些年轻人里，看报纸的很少。",
            "年轻人不看书。",
            "年轻人不关心新闻。",
            "报纸太贵了。"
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
      "revisit": "Say the bottom number first: 四分之三 = three quarters. 是……的两倍 = ×2, 是……的一半 = ÷2, 其他人 = the rest. Read, compare, conclude, and stop there: 看起来……, 这些数字说明……"
    },
    {
      "id": "Recipe",
      "ced": "1.C.2, 1.C.3",
      "title": "Instructional Guidance: More Than a Recipe",
      "minutes": 8,
      "summary": "In northern China, many families make dumplings together on New Year’s Eve. Listen for 先, 然后 and 以前, and ask yourself why there is a coin in the food.",
      "body": "### Listen for the order\n| Chinese | What comes first? |\n| --- | --- |\n| 先……，放半个小时。 | This step first, then wait |\n| 擀皮以前，先把面团切成小块。 | Cut first, then roll |\n| 水开了以后再下饺子。 | First the water boils, then the dumplings go in |\n\n### New words\nYou will hear words that you don’t know. Use what is around them: what does the cook have in their hands, and what comes next?\n- **和面**（huó miàn）: it needs flour and water, so it means “to make dough.” Here 和 isn’t *hé*, “and”\n- **擀皮**（gǎn pí）: small pieces of dough turn into wrappers, so it means “to roll out the wrappers”\n- **馅儿**（xiànr）: cabbage and pork go into the middle, so it is the filling\n- **浮起来**（fú qǐlái）: it happens to dumplings in boiling water, so it means “to float up”\n\n### What the recipe tells you about people\nInstructions also carry values. Ask who the food is for, when it is made and who helps.\n\nOne dumpling hides **a clean coin**. Whoever finds it will be lucky next year. The coin adds nothing to the taste. It shows that this dinner is about **wishes for the new year** and about laughing together. Dumplings also look like old gold and silver ingots (元宝), so they stand for wealth.",
      "blocks": [
        {
          "type": "sim",
          "sim": "listen-lab",
          "props": {
            "preset": "zh-recipe"
          }
        },
        {
          "type": "sim",
          "sim": "timeline-order",
          "props": {
            "title": "先做什么，后做什么？",
            "hideYears": true,
            "instruction": "tap the steps in the order the cook does them",
            "events": [
              {
                "year": 1,
                "label": "和面"
              },
              {
                "year": 2,
                "label": "把白菜和猪肉切碎"
              },
              {
                "year": 3,
                "label": "把面团切成小块"
              },
              {
                "year": 4,
                "label": "擀皮"
              },
              {
                "year": 5,
                "label": "把馅儿放在皮的中间"
              },
              {
                "year": 6,
                "label": "下饺子"
              },
              {
                "year": 7,
                "label": "饺子浮起来就可以吃了"
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "擀皮以前要做什么？",
        "choices": [
          "把面团切成小块",
          "把饺子放进水里",
          "把皮捏紧",
          "找硬币"
        ],
        "answer": 0,
        "explanations": [
          "Correct. 擀皮以前，先把面团切成小块。",
          "Incorrect. That comes much later.",
          "Incorrect. You need the wrapper first.",
          "Incorrect. The recipe names it only at the end."
        ]
      },
      "checkpoints": [
        {
          "question": "什么时候做馅儿？",
          "choices": [
            "面团放着的那半个小时里",
            "和面以前",
            "饺子浮起来以后",
            "吃完饺子以后"
          ],
          "answer": 0,
          "explanations": [
            "Correct. 这时候 refers to the half hour of waiting.",
            "Incorrect. Making the dough is the first step.",
            "Incorrect. By then, the filling is inside.",
            "Incorrect. That is too late."
          ]
        },
        {
          "question": "为什么要在一个饺子里放硬币？",
          "choices": [
            "希望吃到的人明年有好运",
            "让饺子更好吃",
            "告诉大家饺子多少钱",
            "让饺子浮起来"
          ],
          "answer": 0,
          "explanations": [
            "Correct. 谁吃到它，谁明年就有好运。",
            "Incorrect. A coin has no taste.",
            "Incorrect. Nobody pays.",
            "Incorrect. Dumplings float when they are done."
          ]
        }
      ],
      "revisit": "Dough, filling while it rests, cut, roll, fill, boil, float. X以前，先Y means that Y comes first. X以后再Y means that X comes first. The coin is a wish for luck, not an ingredient."
    },
    {
      "id": "Literature",
      "ced": "1.C.2, 1.C.3",
      "title": "Literary Text: 塞翁失马",
      "minutes": 9,
      "summary": "An old man loses his horse, and he isn’t sad. The horse brings back another one, and he isn’t happy. The neighbors look at today, and he thinks of tomorrow. The story became an idiom that people still use.",
      "body": "### The story\n(Retold in modern Chinese. The original is more than two thousand years old.)\n\n> 从前，边境附近住着一位老人。有一天，他家的马跑到别的国家去了。邻居们都来安慰他，老人却说：“谁知道这是不是一件好事呢？”\n\n> 过了几个月，那匹马自己回来了，还带回来一匹好马。邻居们都来祝贺他，老人却说：“谁知道这是不是一件坏事呢？”\n\n> 老人的儿子很喜欢骑那匹好马。有一天，他从马上摔下来，摔断了腿。邻居们又来安慰老人，他还是说：“谁知道这是不是一件好事呢？”\n\n> 一年以后，打仗了。村里的年轻人都得去当兵，很多人没有回来。老人的儿子因为腿不好，留在了家里。\n\n### The pattern\nEvery time, the same three things happen: an **event**, the neighbors’ **reaction**, and the old man’s **question**. When a sentence comes back again and again, it carries the message.\n\n### What nobody says\nThe story never explains its lesson. You have to infer it: good luck and bad luck **turn into each other**, so don’t judge too early.\n\n### Infer like this\n```apex-steps\n{\"title\":\"老人是一个什么样的人？\",\"steps\":[{\"title\":\"His words\",\"body\":\"He always answers with a question: 谁知道这是不是…？\"},{\"title\":\"The contrast\",\"body\":\"却 shows that he does the opposite of what the neighbors expect.\"},{\"title\":\"What follows\",\"body\":\"Each time, the events prove that he was right to wait.\"}],\"answer\":\"He is calm and thinks far ahead. The text never uses these words, but his questions, the word 却 and the events all show it.\"}\n```\n\n### The idiom today\nPeople say **塞翁失马，焉知非福**（sài wēng shī mǎ, yān zhī fēi fú）to comfort somebody: “The old man lost his horse, but who knows if it isn’t good luck?” For example: *他没考上那所大学，却在另一个城市找到了自己最喜欢的专业，真是塞翁失马。*",
      "blocks": [
        {
          "type": "sim",
          "sim": "timeline-order",
          "props": {
            "title": "故事的顺序是什么？",
            "hideYears": true,
            "instruction": "tap the events in the order of the story",
            "events": [
              {
                "year": 1,
                "label": "马跑了。"
              },
              {
                "year": 2,
                "label": "马带回来一匹好马。"
              },
              {
                "year": 3,
                "label": "儿子开始骑那匹好马。"
              },
              {
                "year": 4,
                "label": "儿子摔断了腿。"
              },
              {
                "year": 5,
                "label": "年轻人都去当兵。"
              },
              {
                "year": 6,
                "label": "儿子留在家里。"
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "邻居们和老人有什么不同？",
        "choices": [
          "邻居们只看眼前，老人想得更远",
          "邻居们不喜欢老人",
          "老人不喜欢马",
          "老人比邻居们有钱"
        ],
        "answer": 0,
        "explanations": [
          "Correct. They react to today’s event. He asks what may come out of it.",
          "Incorrect. They come to comfort him and to congratulate him.",
          "Incorrect. The text doesn’t say this.",
          "Incorrect. Money isn’t mentioned."
        ]
      },
      "checkpoints": [
        {
          "question": "儿子摔断了腿，后来为什么变成了好事？",
          "choices": [
            "因为他不用去打仗",
            "因为他得到了一匹新马",
            "因为他当上了医生",
            "因为邻居们给他钱"
          ],
          "answer": 0,
          "explanations": [
            "Correct. Many young men didn’t come back. He stayed at home.",
            "Incorrect. The horse came before the fall.",
            "Incorrect. The story doesn’t mention it.",
            "Incorrect. They only comfort the family."
          ]
        },
        {
          "question": "今天什么时候可以说“塞翁失马”？",
          "choices": [
            "坏事后来带来了好结果的时候",
            "丢了东西、非常生气的时候",
            "学骑马的时候",
            "请朋友吃饭的时候"
          ],
          "answer": 0,
          "explanations": [
            "Correct. He misses one chance and finds a better one.",
            "Incorrect. The idiom is meant to calm people down.",
            "Incorrect. It isn’t about riding.",
            "Incorrect. There is no bad luck here."
          ]
        }
      ],
      "revisit": "马跑了 → 带回好马 → 儿子摔断腿 → 不用去打仗. The old man’s question 谁知道这是不是…？ comes back every time. 却 marks the contrast with the neighbors. 塞翁失马，焉知非福: bad luck may turn out well."
    },
    {
      "id": "Presentation",
      "ced": "2.B.2, 2.B.3, 2.C.4, 2.C.5, 3.A.3",
      "title": "Project Presentation: Sources and Meaning",
      "minutes": 11,
      "summary": "In Unit 3 you built one factor. Now raise the score: join information from several sources, name each source while you speak, explain why the practice matters to people, and correct yourself calmly when something goes wrong.",
      "body": "### What separates 1 point from 2\n| Row | 1 point | 2 points |\n| --- | --- | --- |\n| Task | One or two factors with details, or a list of three | **Three factors**, each explained with research |\n| Culture | Describes a product or practice | Explains the **value or belief** behind it |\n| Organization | The same few connectors | Introduction, conclusion, **varied** connectors |\n| Delivery | Uneven pace, some long pauses | Even pace, clear, little hesitation |\n\nLanguage has 3 points, so the whole presentation has 11. You don’t have to fill all three minutes if your answer is complete.\n\n### Name your sources aloud (2.C.5)\n| Chinese | Job |\n| --- | --- |\n| 根据……的报告 | Name an organization |\n| 我在《人民日报》的一篇文章里读到…… | Name a newspaper |\n| 就像……在采访中说的 | Name a person |\n| ……的数据显示 | Introduce a number |\n| 这两个来源都说明…… | Join two sources |\n\n### Join two sources (2.C.4)\n```apex-steps\n{\"title\":\"Topic: 年夜饭怎么让一家人更亲近？\",\"steps\":[{\"title\":\"Source 1: the fact\",\"body\":\"*根据联合国教科文组织的介绍，春节在2024年列入了非物质文化遗产名录。*\"},{\"title\":\"Source 2: the people\",\"body\":\"*在一次采访中，一位在深圳工作的司机说，他每年坐十几个小时的火车回家吃年夜饭。* (This interview is an invented example. Use a real one.)\"},{\"title\":\"Join them\",\"body\":\"*这两个来源都说明，春节最重要的不是吃什么，而是跟谁一起吃。*\"},{\"title\":\"Say why it matters\",\"body\":\"*这体现了“团圆”的观念：不管走多远，家都是要回去的地方。*\"}],\"answer\":\"A fact, a voice, a conclusion that needs both sources, and the belief behind the practice.\"}\n```\n\n### Correct yourself (2.B.2)\nIf you notice a mistake that changes the meaning, correct it in a few words and go on. This is **not** penalized. Say 对不起，我是说…… or 应该说……, and go on.\n\n### Sounds that change the meaning (2.B.3)\n- **Tones change the word**: 买（mǎi, buy）and 卖（mài, sell）, 问（wèn, ask）and 吻（wěn, kiss）\n- **zh, ch, sh and z, c, s**: 吃（chī, eat）and 词（cí, word）, 十（shí, ten）and 四（sì, four）\n- **-n and -ng**: 船（chuán, boat）and 床（chuáng, bed）\n- **Third tone + third tone**: 你好 is said *ní hǎo*, 很好 *hén hǎo*\n\nAn accent is fine. The guidelines ask whether a listener can understand you without effort.",
      "blocks": [
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "这句话还缺什么？",
            "buckets": [
              "Needs a source",
              "Needs the belief",
              "Complete"
            ],
            "items": [
              {
                "label": "每年有几亿人回家过年。",
                "bucket": 0,
                "why": "It is a number without a source."
              },
              {
                "label": "除夕晚上，全家人坐在一起吃饭。",
                "bucket": 1,
                "why": "It describes a practice. Why do people do it?"
              },
              {
                "label": "根据联合国教科文组织的介绍，人们在春节团聚，这体现了家庭和睦的观念。",
                "bucket": 2,
                "why": "It has a source, a practice and a value."
              },
              {
                "label": "很多研究说，跟家人吃饭对身体好。",
                "bucket": 0,
                "why": "“Many studies” isn’t a source. Name one."
              },
              {
                "label": "联合国教科文组织的网站显示，春节2024年列入了名录。",
                "bucket": 1,
                "why": "It names a source and a fact, but not what it means to people."
              },
              {
                "label": "就像一位老师在采访中说的，大家赶回家，是因为觉得“团圆”比什么都重要。",
                "bucket": 2,
                "why": "It explains the practice with a belief and names the source."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "哪句话正确地说出了来源？",
        "choices": [
          "根据联合国教科文组织的介绍，春节2024年列入了名录。",
          "我在网上看到，春节很重要。",
          "春节2024年列入了名录。",
          "我的资料非常好。"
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
          "question": "哪句话把两个来源连在了一起？",
          "choices": [
            "报告和采访都说明，年夜饭让家人更亲近。",
            "报告说的是名录，采访说的是司机。",
            "我觉得年夜饭很好。",
            "报告说春节列入了名录。"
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
          "question": "你发现自己说错了一个词，应该怎么办？",
          "choices": [
            "很快改过来，继续说",
            "从头再说一遍",
            "道歉很长时间",
            "什么也不说，虽然别人听不懂"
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
      "revisit": "Name the source aloud: 根据……, ……的数据显示. Join two sources: 这两个来源都说明…… Add the belief: 这体现了……的观念. Mistake? 对不起，我是说……, and go on."
    },
    {
      "id": "Q&A",
      "ced": "2.A.1, 2.A.4, 2.B.1, 2.B.4, 2.C.1, 3.A.2",
      "title": "Project Q&A: Answer the Whole Question",
      "minutes": 10,
      "summary": "Many answers lose points because they answer only half of the question, or a different one. Listen for the question word and count the parts. Then use the 40 seconds: answer, example, meaning. Keep the same polite form from the first question to the last.",
      "body": "### Listen for the task\n| Chinese | What it asks for |\n| --- | --- |\n| 您有什么发现？ | a fact from your research |\n| 您会给……什么建议？ | advice, with 我建议…… |\n| 有什么相同或者不同的地方？ | a comparison with examples |\n| 您觉得为什么……？ | a reason, with a value |\n| 您更喜欢……？您怎么看……？ | your opinion, and why |\n\n### Count the parts\n*您有什么没想到的发现？为什么没想到？* has **two** parts. Write a **1** and a **2** on your paper, and cross them out while you speak.\n\n```apex-steps\n{\"title\":\"您有什么没想到的发现？为什么没想到？\",\"steps\":[{\"title\":\"Part 1: answer\",\"body\":\"*我没想到，有些饭馆的年夜饭几个月以前就订满了。*\"},{\"title\":\"Part 2: the reason\",\"body\":\"*我一直以为大家都在家里做年夜饭，所以觉得很意外。*\"},{\"title\":\"Example\",\"body\":\"*比如，有的家庭人多，厨房小，就去饭馆订一张大圆桌。*\"},{\"title\":\"Meaning\",\"body\":\"*这说明，在哪儿吃可以变，但是一家人坐在一起不能变。*\"}],\"answer\":\"Both parts are answered in the first two sentences. The rest adds an example and a cultural reflection.\"}\n```\n\n### Stock phrases: once, not four times\n这个问题很好 and 让我想一想: one of them can help **once**. If all four answers begin this way, you lose about ten seconds, and it sounds memorized. A better way to win time is to use the words of the question: 我最没想到的是……\n\n### Stay formal\nThe person who asks is someone you don’t know: 您. Mistakes often slip in with short words: 你知道吗, 你们那儿, 呗. Say 您知道, 您的城市.\n\n### If a word is missing (2.B.1)\nYou don’t know “chopsticks”? Say 吃饭的时候用的两根小棍子. Start with 是一种用来……的东西 or 是一个……的地方.\n\n### Your turn\nPrepare your own project topic, or use this one: **一种日常习惯怎么让人们更亲近？** The four questions in the simulation fit any topic.",
      "blocks": [
        {
          "type": "sim",
          "sim": "qa-lab",
          "props": {
            "preset": "zh"
          }
        },
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "您有什么没想到的发现？为什么没想到？",
            "buckets": [
              "Answers fully",
              "Answers half",
              "Answers something else"
            ],
            "items": [
              {
                "label": "我没想到很多人在饭馆吃年夜饭，因为我以为大家都在家里做。",
                "bucket": 0,
                "why": "It gives the discovery and the reason."
              },
              {
                "label": "我发现很多人在饭馆吃年夜饭。",
                "bucket": 1,
                "why": "It gives the discovery, but not why it was surprising."
              },
              {
                "label": "我看了好几份报纸，还记了笔记。",
                "bucket": 2,
                "why": "It explains how you worked. Nobody asked that."
              },
              {
                "label": "我真的觉得非常意外。",
                "bucket": 1,
                "why": "It says that you were surprised, but not by what."
              },
              {
                "label": "我没想到有人坐十几个小时的火车回家，因为在我们家，太远就不回去了。",
                "bucket": 0,
                "why": "Both parts are there: what, and why."
              },
              {
                "label": "在我的城市，大家常常一边看电视一边吃饭。",
                "bucket": 2,
                "why": "It is a comparison. That is a different question."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "“有朋友要去中国人家里过年，您会给他什么建议？”哪个开头最好？",
        "choices": [
          "我建议他带一点儿水果，进门先跟老人问好。",
          "您问我会给要去过年的朋友什么建议。",
          "这个问题很好，让我想一分钟。",
          "我的资料是从三份报纸上找到的。"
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
          "question": "在正式的谈话中，哪句话不合适？",
          "choices": [
            "你知道吗，你们那儿也该这么干！",
            "我建议您除夕去看看。",
            "您知道，年夜饭要吃很长时间。",
            "我觉得这很重要，因为全家人能见面。"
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
          "question": "哪个回答能得到文化部分的两分？",
          "choices": [
            "中国人除夕赶回家吃饭，我们家过节时不一定都回来，因为中国人更看重“团圆”。",
            "我的国家和中国有很多不同的地方。",
            "中国人除夕吃年夜饭。",
            "所有的中国人都喜欢吃饺子、喝茶。"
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
      "revisit": "Count the parts of the question. Answer in the first sentence, then give an example, then a meaning. 我建议…… for advice. Stay with 您. A stock phrase once, not four times."
    }
  ]
};

export default pack;
