/**
 * AP Chinese Language and Culture Unit 2: Language and Culture — study pack.
 *
 * Written against the AP Chinese Language and Culture CED effective Fall 2026 (Unit 2: 1.B.2–1.B.3 and the 2.A–2.D objectives it lists).
 * Essential questions and contexts follow the CED's Chinese wording. The poster, article,
 * pictures and email are original practice material.
 * Generated with the other five world-language Unit 2 packs from one template, so the shared parts stay the same.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const pack = {
  "slug": "ap-chinese-language-and-culture/unit-2",
  "subject": "AP Chinese Language and Culture",
  "unit": "Unit 2: Language and Culture",
  "examWeight": "no unit weighting (the course project counts for 35% of the score)",
  "intro": "How language and culture shape each other in Chinese-speaking societies, and the skills for this unit: finding the audience and attitude of a source, reading a poster and an article, telling a story from four pictures, and answering an email.",
  "sections": [
    {
      "id": "Theme",
      "ced": "Unit 2 overview",
      "title": "Language and Culture: The Theme",
      "minutes": 7,
      "summary": "Unit 2 asks how language and culture shape each other, how both change over time, and what technology does to them. Chinese is a good example: words that sound alike shape New Year customs, foreign words enter by sound or by meaning, and different places use different words and characters.",
      "body": "### Essential questions\n- **语言和文化是怎样互相影响的？** (How do language and culture influence each other?)\n- **语言和文化是怎样随着时间变化的？** (How do language and culture evolve over time?)\n- **科技是怎样影响语言和文化的？** (How does technology influence language and culture?)\n\n### Recommended contexts\n| Context | Chinese |\n| --- | --- |\n| Customs and Celebrations | 风俗与庆典 / 風俗與慶典 |\n| Linguistics | 语言学 / 語言學 |\n| Chinese in the World | 世界里的中文 / 世界裡的中文 |\n\n### Sounds shape customs\n- **鱼**（yú, fish）sounds like **余**（yú, surplus）. Many families serve fish at New Year and leave some of it: **年年有余**, may there be a surplus every year.\n- **倒**（dào, upside down）sounds like **到**（dào, arrive）. Some people hang **福** upside down so that good fortune “arrives.”\n- **四**（sì, four）sounds like **死**（sǐ, death）, so some buildings skip the fourth floor.\n\nThe fish is a *product*, leaving some is a *practice*, and the hope for plenty is the *perspective*.\n\n### New words come in three ways\n- **By sound**: 沙发（shāfā, sofa）\n- **By meaning**: 热狗（règǒu, hot dog）\n- **By both**: 可口可乐（Kěkǒu Kělè）sounds like Coca-Cola and means tasty and enjoyable\n\n### One language, many places\n- A taxi is **出租车** in mainland China, **计程车** in Taiwan and **的士** in Hong Kong.\n- Mainland China and Singapore write **simplified** characters. Taiwan, Hong Kong and Macao write **traditional** ones. The exam lets you choose.\n- **Technology** adds words such as **点赞**（diǎnzàn, to like a post）, and number codes such as **520**, which sounds a little like 我爱你.",
      "blocks": [
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "这个外来词是怎么来的？ Is it built on sound, meaning or both?",
            "buckets": [
              "Sound",
              "Meaning",
              "Both"
            ],
            "items": [
              {
                "label": "沙发 shāfā (sofa)",
                "bucket": 0,
                "why": "Sand + send has nothing to do with furniture. Only the sound matters."
              },
              {
                "label": "热狗 règǒu (hot dog)",
                "bucket": 1,
                "why": "Hot + dog translates the English word by word."
              },
              {
                "label": "可口可乐 Kěkǒu Kělè (Coca-Cola)",
                "bucket": 2,
                "why": "It sounds like the name and means tasty and enjoyable."
              },
              {
                "label": "巧克力 qiǎokèlì (chocolate)",
                "bucket": 0,
                "why": "The characters copy the sound of chocolate."
              },
              {
                "label": "蓝牙 lányá (Bluetooth)",
                "bucket": 1,
                "why": "Blue + tooth translates the name."
              },
              {
                "label": "黑客 hēikè (hacker)",
                "bucket": 2,
                "why": "It sounds like hacker, and black + guest suggests a secret visitor."
              },
              {
                "label": "咖啡 kāfēi (coffee)",
                "bucket": 0,
                "why": "The characters were made to copy the sound."
              },
              {
                "label": "电脑 diànnǎo (computer)",
                "bucket": 1,
                "why": "Electric + brain describes the machine. It doesn’t sound like computer."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "春节吃鱼的时候，为什么有些家庭不把鱼吃完？",
        "choices": [
          "因为“鱼”和“余”听起来一样，表示年年有余",
          "因为鱼不好吃",
          "因为“鱼”和“死”听起来一样",
          "因为鱼是外国来的"
        ],
        "answer": 0,
        "explanations": [
          "Correct. Leaving some fish stands for having more than enough in the new year.",
          "Incorrect. Families choose fish because of what it stands for.",
          "Incorrect. It is 四 (four) that sounds like 死.",
          "Incorrect. The custom comes from the sound of the word, not from abroad."
        ]
      },
      "checkpoints": [
        {
          "question": "台湾人说“计程车”，北京人说“出租车”。这说明什么？",
          "choices": [
            "不同地区的中文用词不一样",
            "其中一个词是错的",
            "这两个词意思不同",
            "中文没有外来词"
          ],
          "answer": 0,
          "explanations": [
            "Correct. Both words mean taxi. The choice depends on the place.",
            "Incorrect. Both are standard where they are used.",
            "Incorrect. They name the same thing.",
            "Incorrect. Chinese has many loanwords, and this example isn’t about them."
          ]
        },
        {
          "question": "哪个词是按照意思翻译的？",
          "choices": [
            "热狗",
            "沙发",
            "咖啡",
            "巧克力"
          ],
          "answer": 0,
          "explanations": [
            "Correct. Hot + dog translates the meaning.",
            "Incorrect. It copies the sound of sofa.",
            "Incorrect. It copies the sound of coffee.",
            "Incorrect. It copies the sound of chocolate."
          ]
        }
      ],
      "revisit": "Sound shapes custom: 鱼/余, 倒/到, 四/死. Loanwords enter by sound (沙发), by meaning (热狗) or by both (可口可乐). Places differ: 出租车, 计程车, 的士; simplified and traditional characters."
    },
    {
      "id": "Vocabulary",
      "ced": "2.A.2, 2.A.3, 2.B.1",
      "title": "Words for Language and Customs",
      "minutes": 7,
      "summary": "Words for talking about language and customs, a few set phrases that fit an essay or a conversation, and how to keep going when a word is missing: describe it or say it another way.",
      "body": "### Language and customs\n| Chinese | English |\n| --- | --- |\n| 语言（yǔyán） | language |\n| 母语（mǔyǔ） | native language |\n| 普通话（pǔtōnghuà） | Standard Chinese, Mandarin |\n| 方言（fāngyán） | dialect, regional speech |\n| 外来词（wàiláicí） | loanword |\n| 成语（chéngyǔ） | set phrase, usually four characters |\n| 意思（yìsi） | meaning |\n| 风俗（fēngsú） | custom |\n| 传统（chuántǒng） | tradition; traditional |\n| 翻译（fānyì） | to translate; translation |\n| 影响（yǐngxiǎng） | to influence; influence |\n| 保护（bǎohù） | to protect |\n| 变化（biànhuà） | to change; change |\n\n### Set phrases\nScorers look for expressions that fit the culture (2.A.3). Learn a few well and use them where they fit.\n- **入乡随俗（rù xiāng suí sú）**: follow local customs (when in Rome …)\n- **一举两得（yì jǔ liǎng dé）**: to gain two things with one action\n- **画蛇添足（huà shé tiān zú）**: to spoil something by adding too much (draw a snake and add feet)\n- **熟能生巧（shú néng shēng qiǎo）**: practice makes perfect\n- **总的来说（zǒng de lái shuō）**: all in all\n\n### When you don’t know a word\n- **Circumlocution**: describe the thing. 这是一种睡觉的时候放在头下面的东西（枕头）。\n- **Paraphrase**: say the idea again with other words. 换句话说，我的意思是……\n\nBoth count as good communication (2.B.1). Switching to English does not.\n\n### Four characters, one story\nMany 成语 come from old stories. In **画蛇添足**, men race to draw a snake. The fastest one has time left, adds feet to his snake and loses. Today it describes anybody who adds what isn’t needed. Using a 成语 that fits shows cultural knowledge, not only vocabulary.",
      "blocks": [
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "语言（yǔyán）",
              "back": "language"
            },
            {
              "front": "母语（mǔyǔ）",
              "back": "native language"
            },
            {
              "front": "普通话（pǔtōnghuà）",
              "back": "Standard Chinese, Mandarin"
            },
            {
              "front": "方言（fāngyán）",
              "back": "dialect, regional speech"
            },
            {
              "front": "外来词（wàiláicí）",
              "back": "loanword"
            },
            {
              "front": "成语（chéngyǔ）",
              "back": "set phrase, usually four characters"
            },
            {
              "front": "意思（yìsi）",
              "back": "meaning"
            },
            {
              "front": "风俗（fēngsú）",
              "back": "custom"
            },
            {
              "front": "传统（chuántǒng）",
              "back": "tradition; traditional"
            },
            {
              "front": "翻译（fānyì）",
              "back": "to translate; translation"
            },
            {
              "front": "影响（yǐngxiǎng）",
              "back": "to influence; influence"
            },
            {
              "front": "保护（bǎohù）",
              "back": "to protect"
            },
            {
              "front": "变化（biànhuà）",
              "back": "to change; change"
            }
          ]
        }
      ],
      "precheck": {
        "question": "你忘了“雨伞”怎么说。哪句话能让对方明白？",
        "choices": [
          "是下雨的时候用的东西",
          "“Umbrella”怎么说？",
          "我什么都不知道",
          "雨伞很有用"
        ],
        "answer": 0,
        "explanations": [
          "Correct. It describes the thing by its use, so the listener understands.",
          "Incorrect. This switches to English and asks for help. It doesn’t describe the object.",
          "Incorrect. This ends the communication.",
          "Incorrect. If you remember the word, you don’t need to describe it."
        ]
      },
      "checkpoints": [
        {
          "question": "到了别的国家，应该尊重当地的习惯。哪个成语最合适？",
          "choices": [
            "入乡随俗",
            "画蛇添足",
            "一举两得",
            "熟能生巧"
          ],
          "answer": 0,
          "explanations": [
            "Correct. It means to follow the customs of the place you are in.",
            "Incorrect. This is about adding something unnecessary.",
            "Incorrect. This is about gaining two things at once.",
            "Incorrect. This is about getting better with practice."
          ]
        },
        {
          "question": "“我奶奶从小说广东话，广东话是她的___。”",
          "choices": [
            "母语",
            "成语",
            "风俗",
            "外来词"
          ],
          "answer": 0,
          "explanations": [
            "Correct. It is the language she learned first.",
            "Incorrect. A 成语 is a set phrase.",
            "Incorrect. 风俗 means custom.",
            "Incorrect. A 外来词 is a word from another language."
          ]
        }
      ],
      "revisit": "母语, 方言, 外来词, 成语, 风俗, 传统, 影响, 保护. 入乡随俗 follow local customs; 一举两得 gain two things at once; 画蛇添足 add too much. Missing word: 是……的时候用的东西, or 换句话说."
    },
    {
      "id": "Audience",
      "ced": "1.B.2, 1.B.3",
      "title": "Who Is It For? How Does the Writer Feel?",
      "minutes": 8,
      "summary": "Two questions come with almost every source. The intended audience shows in the greeting, the forms of “you” and what the writer explains. The writer’s attitude shows in chosen words: words that praise, words that blame, or plain facts with a source.",
      "body": "### Find the audience (1.B.2)\nAsk who would need or want this text.\n- **Form of address.** *你* suggests a friend. *您* shows respect to one person. *各位* and *大家* speak to a group. Names tell you more: *王老师*, *小美*, *亲爱的顾客*.\n- **What gets explained.** A text for experts doesn’t define basic terms. A text for newcomers does.\n- **What it asks for.** Sign up, buy, vote, write back: the request points to the reader.\n\n### Find the attitude (1.B.3)\n| Attitude | Clue words |\n| --- | --- |\n| Critical | 可惜、遗憾的是、过分、破坏、越来越差 |\n| Neutral | 据调查、调查显示、一方面……另一方面…… |\n| Favorable | 幸好、令人高兴的是、丰富、成功 |\n| Doubtful | 也许、不一定、还不清楚 |\n\nCareful: a writer can **quote** an opinion without sharing it. Look at what the writer says before and after the quotation.\n\n### In an audio report\nYou can’t reread a recording, so prepare for it.\n1. **Before**: read the introduction and the questions. Predict the topic and the words you may hear.\n2. **While you listen**: write down who speaks, the main idea and any numbers. Use symbols (↑ ↓ =) and short forms.\n3. **After**: decide who the report is for, and whether the speaker sounds worried, pleased or neutral.\n\n### In a conversation\nWork out how the two people know each other, and what each one thinks. They may not agree.\n- **Relationship**: 您 and titles suggest distance, and nicknames suggest closeness.\n- **Soft disagreement**: 恐怕……, 不过……, 我不太确定. Few speakers say 你错了.\n- **Feelings in small words**: 吧 suggests or guesses, 啊 warms the sentence, 居然 shows surprise.\n\n### Try it\nIn the simulation, change one thing at a time. The words in one color depend on the audience. The words in the other color depend on the attitude.",
      "blocks": [
        {
          "type": "sim",
          "sim": "tone-lab",
          "props": {
            "preset": "zh"
          }
        }
      ],
      "precheck": {
        "question": "“各位邻居：欢迎参加语言文化节！请带一道菜和一句家乡话。”这段话是写给谁的？",
        "choices": [
          "住在附近的人",
          "语言学专家",
          "外国游客",
          "作者的一个好朋友"
        ],
        "answer": 0,
        "explanations": [
          "Correct. It names them: 各位邻居, dear neighbors.",
          "Incorrect. It is a friendly invitation with no technical terms.",
          "Incorrect. It speaks to neighbors and asks for 家乡话, the speech of their hometown.",
          "Incorrect. 各位 speaks to a group."
        ]
      },
      "checkpoints": [
        {
          "question": "“遗憾的是，每年都有语言消失，却很少有人关心。”作者的态度是什么？",
          "choices": [
            "担心",
            "兴奋",
            "无所谓",
            "开玩笑"
          ],
          "answer": 0,
          "explanations": [
            "Correct. 遗憾的是 and 很少有人关心 show worry and criticism.",
            "Incorrect. Nothing here is praised.",
            "Incorrect. A writer who didn’t care would not write 遗憾的是.",
            "Incorrect. The words are serious."
          ]
        },
        {
          "question": "“有人说网络正在破坏我们的语言。可是，调查的结果并不是这样。”作者怎么想？",
          "choices": [
            "不同意有些人对网络的批评",
            "同意网络破坏了语言",
            "觉得调查没有用",
            "认为没有人上网"
          ],
          "answer": 0,
          "explanations": [
            "Correct. 可是 turns against the opinion that was just reported.",
            "Incorrect. That is what 有人 say. The writer goes on to disagree.",
            "Incorrect. The writer uses the survey to answer the critics.",
            "Incorrect. The text doesn’t say this."
          ]
        }
      ],
      "revisit": "Audience: 你, 您, 各位, what is explained, what is requested. Attitude: 可惜 and 遗憾的是 vs. 令人高兴的是; 据调查 for facts. A reported opinion (有人说) isn’t always the writer’s: look for 可是."
    },
    {
      "id": "Promotion",
      "ced": "1.B.2, 1.B.3",
      "title": "Promotional Material: Who Wants You to Do What?",
      "minutes": 7,
      "summary": "Posters, ads and invitations all want something from the reader. Find who they speak to, what they ask for and which cultural value they use to persuade.",
      "body": "### Three questions\n1. **Who is it for?** Look for the people it names, the age, the price and the place.\n2. **What does it want?** Come, buy, sign up, vote: look for a request and a deadline.\n3. **Which value does it use?** Family, tradition, health, saving time. The CED notes that students sometimes struggle with this one.\n\nRead the questions first. Then look for the answers in the text and mark them.\n\n### Practice poster\n> **第五届“说家乡话”文化节**\n>\n> 你会说上海话、广东话还是闽南话？快来和大家分享！\n>\n> **时间**：五月的第三个星期六，上午十点到下午四点  \n> **地点**：友谊公园  \n> **活动**：方言歌曲比赛、书法体验、各地小吃\n>\n> 带爷爷奶奶一起来，每个家庭都可以免费领取一份小礼物！\n>\n> **报名**：请扫描二维码，五月十日截止。\n\n(An original poster written for practice.)\n\n### What it tells us\n| Question | Answer |\n| --- | --- |\n| For whom? | Families, above all with grandparents who speak a dialect |\n| It wants | Sign up by May 10 and come on the third Saturday |\n| Value | Family, and keeping the speech of one’s hometown alive |\n\n### Words that promote\n- **快来**: come quickly. It creates energy.\n- **免费**: free\n- **领取**: to pick up (a gift, a ticket)\n- **截止**: to end, close. Look for it when a question asks about a deadline.\n- **体验**: to try something yourself",
      "blocks": [],
      "precheck": {
        "question": "这张海报主要是给谁看的？",
        "choices": [
          "会说方言的家庭",
          "语言学专家",
          "只想买礼物的人",
          "不会说中文的游客"
        ],
        "answer": 0,
        "explanations": [
          "Correct. It asks which dialect you speak and invites you to bring your grandparents.",
          "Incorrect. It offers songs, snacks and small gifts, not lectures.",
          "Incorrect. The gift is free, and it isn’t the purpose of the day.",
          "Incorrect. The event is about sharing the dialect you speak."
        ]
      },
      "checkpoints": [
        {
          "question": "海报希望读者在五月十日以前做什么？",
          "choices": [
            "扫描二维码报名",
            "去友谊公园",
            "花钱买一份礼物",
            "写一首英文歌"
          ],
          "answer": 0,
          "explanations": [
            "Correct. 报名 means to sign up, and 截止 marks the deadline.",
            "Incorrect. That is on the third Saturday of May.",
            "Incorrect. The gift is free: 免费.",
            "Incorrect. The contest is for songs in dialects."
          ]
        },
        {
          "question": "这个活动反映了什么价值观？",
          "choices": [
            "重视家庭和家乡的文化",
            "比赛第一，参加第二",
            "年轻人应该只说普通话",
            "传统文化已经过时了"
          ],
          "answer": 0,
          "explanations": [
            "Correct. It brings generations together around the speech of their hometowns.",
            "Incorrect. The poster stresses sharing, not winning.",
            "Incorrect. The event celebrates dialects.",
            "Incorrect. It treats tradition as something to enjoy."
          ]
        }
      ],
      "revisit": "Promotional material: who is it for, what does it want, which value does it use? Key words: 免费 free, 报名 sign up, 截止 deadline, 领取 pick up, 体验 try. Read the questions first, then mark the answers."
    },
    {
      "id": "Article",
      "ced": "1.B.2, 1.B.3",
      "title": "Article: Whose Opinion Is It?",
      "minutes": 8,
      "summary": "An article often contains more than one opinion. Follow who says what, notice the word where the writer turns, and check which evidence supports which side.",
      "body": "### Before you read\n1. **Preview** the title and predict the topic.\n2. **Look for turning words**: **可是**, **不过**, **却** (but, yet) and **不是……而是……** (not this, but that).\n3. **Attach each opinion to a person.** Critics, an expert and the writer may all think different things.\n\n### Practice article\n**两种写法**\n\n> 每一代人都觉得下一代的语言越来越差。现在，人们常常批评手机短信：错别字多，网络用语也多。可是，语言学家陈静并不担心。她说：“我的学生给朋友发短信是一种写法，考试的时候是另一种写法。他们知道什么时候应该用什么样的语言，这是一种能力。”她的团队比较了两百个学生的短信和作文。短信里有很多网络用语，作文里却几乎没有。陈静认为，真正的问题不是手机，而是有些年轻人读书太少。\n\n(An original article written for practice.)\n\n### Who thinks what\n| Who | Opinion or fact | Clue |\n| --- | --- | --- |\n| 人们 | Messages make the language worse | 批评 |\n| 陈静 | Students can switch styles | 并不担心 |\n| Her team | Slang in messages, almost none in essays | 比较，却 |\n| 陈静 | The real problem is too little reading | 不是……而是…… |\n\n### Read the turn\n**可是** in the third sentence ends the complaint and starts the answer. The article gives Chen Jing the quotation, the evidence and the last word. That tells you which side it supports.",
      "blocks": [],
      "precheck": {
        "question": "陈静对手机短信有什么看法？",
        "choices": [
          "短信不是真正的问题",
          "短信让所有学生都写错字",
          "学校应该禁止短信",
          "短信比作文写得好"
        ],
        "answer": 0,
        "explanations": [
          "Correct. She isn’t worried. She says that some young people read too little.",
          "Incorrect. That is close to the complaint she answers.",
          "Incorrect. The article never suggests a ban.",
          "Incorrect. She says they are different, not that messages are better."
        ]
      },
      "checkpoints": [
        {
          "question": "“短信里有很多网络用语，作文里却几乎没有。”这个结果说明什么？",
          "choices": [
            "学生知道在什么地方用什么语言",
            "学生不会写作文",
            "学生不喜欢发短信",
            "网络用语已经消失了"
          ],
          "answer": 0,
          "explanations": [
            "Correct. They use slang with friends and leave it out at school.",
            "Incorrect. Their essays have almost no slang.",
            "Incorrect. The sentence doesn’t say what they like.",
            "Incorrect. There is a lot of it in the messages."
          ]
        },
        {
          "question": "陈静认为真正的问题是什么？",
          "choices": [
            "有些年轻人读书太少",
            "手机太贵",
            "老师不发短信",
            "考试太难"
          ],
          "answer": 0,
          "explanations": [
            "Correct. After 而是 comes what she really means.",
            "Incorrect. The price of phones isn’t mentioned.",
            "Incorrect. The article doesn’t say this.",
            "Incorrect. She mentions tests only as an example of another style."
          ]
        }
      ],
      "revisit": "Attach each opinion to a person. 可是, 却 and 不是……而是…… mark the turn. Here critics blame messages, but Chen Jing shows that students switch styles, and she says the real problem is too little reading."
    },
    {
      "id": "Story",
      "ced": "2.A.1–2.A.3, 2.B.5, 2.D.1",
      "title": "Story Narration: Four Pictures, One Story",
      "minutes": 10,
      "summary": "You see four pictures and write one complete story that uses all of them in order. Give it a beginning, a middle and an end, add details or dialogue, and join the parts with connecting words.",
      "body": "### What the exam asks for\nStory Narration counts for **7.5%** of the score and has **8 points**: the story (3), organization (2) and language (3). You need to:\n- use **all four pictures**, in order\n- tell a **complete** story with details or dialogue\n- show a clear **beginning, middle and end**\n\nA list of what you see is not a story. A good test: would a reader understand it **without** the pictures?\n\n### Connecting words\n| Chinese | Use |\n| --- | --- |\n| 一开始 | at first |\n| 这时候 / 突然 | just then / suddenly |\n| 于是 | so, as a result |\n| 接着 / 然后 | next / then |\n| 终于 / 最后 | at last / in the end |\n| 从那以后 | from then on |\n\n### Practice\n| Picture | What it shows |\n| --- | --- |\n| 1 | The day before New Year, a boy puts 福 on the door upside down |\n| 2 | A friend arrives and turns it the right way up |\n| 3 | Grandmother laughs and explains |\n| 4 | The friend hangs his own 福 upside down |\n\n```apex-steps\n{\"title\":\"看图写故事：倒着的“福”字. Write one or two sentences for each picture.\",\"steps\":[{\"title\":\"Picture 1: time, person, place\",\"body\":\"春节前一天，小明在家门口贴了一个“福”字。他故意把“福”字倒着贴。\"},{\"title\":\"Picture 2: the problem\",\"body\":\"这时候，他的朋友大卫来了。大卫以为小明贴错了，于是赶快把“福”字正了过来。\"},{\"title\":\"Picture 3: dialogue\",\"body\":\"奶奶看见了，笑着说：“别着急！‘倒’和‘到’听起来一样。‘福’倒了，就是‘福’到了！”\"},{\"title\":\"Picture 4: the end\",\"body\":\"大卫终于明白了。回家以后，他也写了一个“福”字，倒着贴在门上。从那以后，他更喜欢学汉字了。\"}],\"answer\":\"The story uses all four pictures in order, has names, dialogue and connecting words, and ends with a change: David understands the custom.\"}\n```\n\n### Grammar that moves a story\n- **把** shows what happens to a thing: 大卫**把**“福”字正了过来。\n- **了** marks a completed action: 奶奶笑**了**。\n- **一……就……** joins two quick events: 他**一**看见奶奶**就**问。\n- **一边……一边……** joins two actions at the same time: 他们**一边**吃饺子**一边**聊天。\n\n### Typing conventions (2.B.5)\nOn the exam you type, so the usual mistake is a wrong character with the right sound.\n- **在**（zài, at; doing）and **再**（zài, again）\n- **的**（一本有意思**的**书）, **得**（说**得**很好）and **地**（高兴**地**说）\n- **他** and **她**\n- Use Chinese punctuation: 。，：“”",
      "blocks": [
        {
          "type": "sim",
          "sim": "timeline-order",
          "props": {
            "title": "小美学上海话",
            "hideYears": true,
            "instruction": "tap the sentences in the order of the story",
            "events": [
              {
                "year": 1,
                "label": "上个星期六，小美去外婆家吃饭。"
              },
              {
                "year": 2,
                "label": "一开始，外婆说上海话，小美听不懂。"
              },
              {
                "year": 3,
                "label": "于是，小美请外婆教她几句。"
              },
              {
                "year": 4,
                "label": "接着，她们一边包馄饨，一边练习。"
              },
              {
                "year": 5,
                "label": "最后，小美用上海话对外婆说了“谢谢”。"
              },
              {
                "year": 6,
                "label": "从那以后，小美每个周末都去学。"
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "看图写故事的时候，最重要的是什么？",
        "choices": [
          "用四幅图写一个完整的故事",
          "只写最有意思的一幅图",
          "列出图里的东西",
          "先用英文写一遍"
        ],
        "answer": 0,
        "explanations": [
          "Correct. The rubric rewards a complete story that includes all four pictures.",
          "Incorrect. A story with one or two pictures earns at most 1 of the 3 story points.",
          "Incorrect. A list of words is not a story.",
          "Incorrect. Only Chinese is scored."
        ]
      },
      "checkpoints": [
        {
          "question": "“小明走在路上，天气很好。___，下起了大雨。”哪个词最合适？",
          "choices": [
            "突然",
            "从那以后",
            "总的来说",
            "换句话说"
          ],
          "answer": 0,
          "explanations": [
            "Correct. The weather changes without warning, so suddenly fits.",
            "Incorrect. This introduces a lasting result at the end of a story.",
            "Incorrect. This sums up an opinion.",
            "Incorrect. This says the same idea again."
          ]
        },
        {
          "question": "哪句话没有错别字？",
          "choices": [
            "我们明天再去图书馆吧。",
            "我们明天在去图书馆吧。",
            "他中文说的很好。",
            "她高兴的笑了起来。"
          ],
          "answer": 0,
          "explanations": [
            "Correct. 再 means again or later, so it is right here.",
            "Incorrect. 在 means at. Here you need 再.",
            "Incorrect. After a verb and before a description, use 得: 说得很好.",
            "Incorrect. Before a verb, use 地: 高兴地笑."
          ]
        }
      ],
      "revisit": "Story Narration: four pictures, one story, 7.5%, 8 points. Beginning, middle, end, with details or dialogue. Links: 一开始, 这时候, 于是, 终于, 从那以后. Check 在/再 and 的/得/地 when you type."
    },
    {
      "id": "Email",
      "ced": "2.A.3, 2.A.4, 2.B.1, 2.C.1, 2.D.1",
      "title": "Email Response: Answer Everything, Politely",
      "minutes": 9,
      "summary": "You reply to an email that asks you for information. Answer every request with details, choose polite or casual language to fit the person, and open and close the way a real email does.",
      "body": "### What the exam asks for\nThe Email Response counts for **7.5%** of the score and has **8 points**. You need to:\n- answer **both requests**, each with details or examples\n- keep the right **register** from the first line to the last\n- **organize** the reply and join its parts\n\nThe CED warns that some students answer too little because they didn’t fully understand the email. So read it twice, and number the requests before you type.\n\n### Openings and closings\n| Chinese | Use |\n| --- | --- |\n| 李老师，您好！ | polite opening |\n| 谢谢您的来信。 | thank you for writing |\n| 关于您的问题，…… | about your question … |\n| 另外，…… | in addition (second request) |\n| 如果有问题，请随时跟我联系。 | please contact me any time |\n| 祝您工作顺利！ | polite closing wish |\n\n### Practice\n> **发件人**：李老师  \n> **邮件主题**：中国文化节\n>\n> 各位同学：\n>\n> 我们学校下个月要举办中国文化节，想请同学们介绍一个传统节日。请告诉我，你想介绍哪个节日？为什么？另外，你觉得文化节还应该有什么活动？谢谢！\n\n(An original email written for practice.)\n\n```apex-steps\n{\"title\":\"Two requests: (1) which festival and why, (2) another activity. Build the reply.\",\"steps\":[{\"title\":\"Open politely\",\"body\":\"李老师，您好！谢谢您的来信。我很高兴能参加文化节。\"},{\"title\":\"Request 1, with a reason and details\",\"body\":\"我想介绍中秋节，因为这个节日对我们家很重要。每年中秋节，全家人都一起吃月饼、看月亮。圆圆的月亮代表家人团圆。\"},{\"title\":\"Request 2, with an example\",\"body\":\"另外，我觉得文化节应该有书法活动。如果每个人都能学写自己的中文名字，一定很有意思。\"},{\"title\":\"Close politely\",\"body\":\"如果您需要帮忙，请随时跟我联系。祝您工作顺利！学生 王明\"}],\"answer\":\"Both requests are answered with a reason or an example, 您 is used throughout, and the email has an opening and a closing.\"}\n```\n\n### Register\nDecide who you are writing to before the first word, and don’t change halfway.\n- To a teacher or an official: **您**, titles, **请**, a closing wish\n- To a friend: **你**, first names, short sentences\n- A reply that starts with 您好 and ends with 拜拜 mixes the two.",
      "blocks": [
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "写给朋友还是写给老师？",
            "buckets": [
              "To a friend",
              "To a teacher"
            ],
            "items": [
              {
                "label": "嗨，在吗？",
                "bucket": 0,
                "why": "It is a chat opening with no name or title."
              },
              {
                "label": "李老师，您好！",
                "bucket": 1,
                "why": "It has a title and 您."
              },
              {
                "label": "祝您工作顺利！",
                "bucket": 1,
                "why": "A closing wish with 您 is polite."
              },
              {
                "label": "回头聊！",
                "bucket": 0,
                "why": "Talk later is casual."
              },
              {
                "label": "请问，您什么时候方便？",
                "bucket": 1,
                "why": "请问, 您 and 方便 make the question polite."
              },
              {
                "label": "你啥时候有空？",
                "bucket": 0,
                "why": "啥 is an informal way to say 什么."
              },
              {
                "label": "非常感谢您的帮助。",
                "bucket": 1,
                "why": "It is a full, formal thank-you."
              },
              {
                "label": "谢啦！",
                "bucket": 0,
                "why": "It is short and casual."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "回复邮件以前，应该先做什么？",
        "choices": [
          "找出对方问了哪些问题",
          "先写结尾",
          "数一数邮件有多少字",
          "把邮件翻译成英文"
        ],
        "answer": 0,
        "explanations": [
          "Correct. You can only answer both requests if you have found them.",
          "Incorrect. The closing comes last.",
          "Incorrect. The length of the email you received isn’t scored.",
          "Incorrect. You reply in Chinese, and a translation costs time."
        ]
      },
      "checkpoints": [
        {
          "question": "给校长写邮件，哪个结尾最合适？",
          "choices": [
            "祝您工作顺利！",
            "拜拜，回头聊！",
            "快点儿回我！",
            "谢啦！"
          ],
          "answer": 0,
          "explanations": [
            "Correct. It uses 您 and a polite wish.",
            "Incorrect. This fits a friend.",
            "Incorrect. This is an order. It is too direct for a principal.",
            "Incorrect. This is too casual here."
          ]
        },
        {
          "question": "李老师问了两个问题。哪种回复最好？",
          "choices": [
            "两个问题都回答，还写了原因和例子",
            "只回答第一个问题，但是写得很长",
            "只写“都可以”",
            "把老师的邮件再抄一遍"
          ],
          "answer": 0,
          "explanations": [
            "Correct. The task asks you to respond to both requests with relevant details.",
            "Incorrect. The second request is still missing.",
            "Incorrect. This gives no information.",
            "Incorrect. Copying the email doesn’t answer it."
          ]
        }
      ],
      "revisit": "Email Response: 7.5%, 8 points. Number the requests, answer each with details, keep one register. To a teacher: 您好, 请, 祝您工作顺利. Second request: 另外. Don’t mix 您好 with 拜拜."
    }
  ]
};

export default pack;
