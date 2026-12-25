/**
 * AP Japanese Language and Culture Unit 5: Contemporary Life — study pack.
 *
 * Written against the AP Japanese Language and Culture CED effective Fall 2026 (Unit 5: 1.C.2, 1.C.3 and the 2.A–3.A objectives it lists,
 * and the Project Presentation and Project Q&A scoring guidelines). Essential questions and contexts follow the CED's
 * Japanese wording. The letter, the chart and the recipe are original practice material, and all their numbers are made up.
 * The tale of Ikkyu and the bridge is a traditional story, retold in new words.
 * The textbook map lists no McCreary book for this course.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const pack = {
  "slug": "ap-japanese-language-and-culture/unit-5",
  "subject": "AP Japanese Language and Culture",
  "unit": "Unit 5: Contemporary Life",
  "examWeight": "no unit weighting (the course project counts for 35% of the score)",
  "intro": "Daily life in Japanese-speaking communities: work, food, free time and travel. The skills for this unit are drawing conclusions, understanding what a letter, a chart, a recipe and a story suggest without saying it, and speaking about your own project.",
  "sections": [
    {
      "id": "Theme",
      "ced": "Unit 5 overview, 3.A.2, 3.A.3",
      "title": "Contemporary Life: The Theme",
      "minutes": 8,
      "summary": "Unit 5 is about ordinary days: how people study, eat, rest and travel, and what these habits say about their values. Good examples are washoku, radio exercises, school clubs and the convenience store.",
      "body": "### Essential questions\n- **過去20年間で現代生活はどのように変化してきましたか。** (How has daily life changed?)\n- **文化的な価値観や伝統は、現代生活にどのような影響を与えていますか。** (What do values and traditions do to it?)\n- **現代生活で、「何が重要か」という考え方に影響するのは何ですか。** (What shapes our idea of what matters?)\n\n### Recommended contexts\n| Context | Japanese |\n| --- | --- |\n| Education and career | 教育とキャリア |\n| Entertainment and media | エンターテインメントとメディア |\n| Food and health | 食と健康 |\n| Pop culture | ポップカルチャー |\n| Sports and leisure | スポーツとレジャー |\n| Travel and tourism | 旅行と観光 |\n\n### Everyday life, four examples\n- **和食（わしょく）.** Traditional Japanese food culture has been on UNESCO’s list of intangible heritage since 2013. The list names respect for nature and the seasons, not one dish.\n- **ラジオ体操（たいそう）.** A short set of exercises to music on the radio. It started in 1928. In summer, children and older people do it together in parks early in the morning.\n- **部活（ぶかつ）.** After class, many students practice in a school club almost every day. Younger members (後輩) learn from older ones (先輩), and everybody cleans up together.\n- **コンビニ.** Japan has about 56,000 convenience stores. You can buy a fresh rice ball, pay a bill and send a package, often in the middle of the night.\n\n### Compare and reflect\nIn this unit you go one step further than *product, practice, perspective*. You **compare** two communities, and you say **why it matters** to the people there.\n\n```apex-steps\n{\"title\":\"比べる：ラジオ体操と自分の町の朝\",\"steps\":[{\"title\":\"Name the practice\",\"body\":\"*日本では、夏休みの朝、子どもとお年寄りが公園に集まってラジオ体操をします。*\"},{\"title\":\"Compare with an example\",\"body\":\"*一方、私の町では、運動したい人は一人で走ったり、ジムに行ったりします。*\"},{\"title\":\"Name the values\",\"body\":\"*日本では「みんなで一緒に」が大切です。私の町では、自分のペースが大切です。*\"},{\"title\":\"Say why it matters\",\"body\":\"*これは大切なことです。毎朝会うことで、近所の人が知り合いになるからです。*\"}],\"answer\":\"Two communities, one example from each, the value behind each one, and a reason why it matters.\"}\n```",
      "blocks": [
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "説明、比較、それとも意味？",
            "buckets": [
              "Describes",
              "Compares",
              "Reflects"
            ],
            "items": [
              {
                "label": "夏の朝、公園でラジオ体操をします。",
                "bucket": 0,
                "why": "It tells what people do."
              },
              {
                "label": "日本の部活は、私の学校のクラブより練習が多いです。",
                "bucket": 1,
                "why": "*〜より* puts two schools side by side."
              },
              {
                "label": "部活は、協力することの大切さを教えてくれます。",
                "bucket": 2,
                "why": "It explains what the practice means."
              },
              {
                "label": "コンビニでは荷物も送れます。",
                "bucket": 0,
                "why": "It describes a service."
              },
              {
                "label": "一方、私の町の店は夜九時に閉まります。",
                "bucket": 1,
                "why": "*一方* sets two places against each other."
              },
              {
                "label": "旬の食べ物を大切にするのは、自然に感謝しているからです。",
                "bucket": 2,
                "why": "It gives the belief behind the habit."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "ラジオ体操には、どんな考え方が表れていますか。",
        "choices": [
          "みんなで一緒にすることは大切だ",
          "一人でいるほうがいい",
          "運動にはお金が必要だ",
          "朝は寝ていたほうがいい"
        ],
        "answer": 0,
        "explanations": [
          "Correct. Children and older people meet and do the same exercises.",
          "Incorrect. It is the opposite.",
          "Incorrect. You only need a radio.",
          "Incorrect. It takes place early in the morning."
        ]
      },
      "checkpoints": [
        {
          "question": "二つの場所を比べている文はどれですか。",
          "choices": [
            "日本では公園に集まって体操をしますが、私の町では一人で走る人が多いです。",
            "ラジオ体操は楽しいです。",
            "ラジオ体操は1928年に始まりました。",
            "体操をする人がたくさんいます。"
          ],
          "answer": 0,
          "explanations": [
            "Correct. It gives an example from each place.",
            "Incorrect. This is an opinion about one custom.",
            "Incorrect. This is a fact about one custom.",
            "Incorrect. This describes one habit."
          ]
        },
        {
          "question": "習慣の意味を説明している文はどれですか。",
          "choices": [
            "部活は、先輩と後輩のつながりを作ります。",
            "部活は四時に始まります。",
            "水を持って行ってください。",
            "部活にはテニス部や音楽部があります。"
          ],
          "answer": 0,
          "explanations": [
            "Correct. It says what the practice does for people.",
            "Incorrect. This is a detail.",
            "Incorrect. This is an instruction.",
            "Incorrect. This lists examples."
          ]
        }
      ],
      "revisit": "Describe, then compare (一方, 〜より), then reflect (大切なのは、〜からです). ラジオ体操: everybody together. 部活: 先輩 and 後輩. 和食: respect for nature and the seasons."
    },
    {
      "id": "Vocabulary",
      "ced": "2.A.2, 2.A.3",
      "title": "Words and Idioms for Daily Life",
      "minutes": 8,
      "summary": "Variety earns points: the top score for language asks for a wide range of words and expressions that fit the culture. Learn words in groups, and learn a few idioms that you can use in almost any conversation about daily life.",
      "body": "### Daily life\n| Japanese | English |\n| --- | --- |\n| 余暇（よか） | leisure |\n| 日常生活（にちじょうせいかつ） | daily life |\n| 予定（よてい） | plan, schedule |\n| 給料（きゅうりょう） | salary |\n| 卒業（そつぎょう） | graduation |\n| 就職（しゅうしょく） | finding a job |\n| 健康（けんこう） | health |\n| 手作り（てづくり） | homemade |\n| 生活のリズム | rhythm of daily life |\n| 番組（ばんぐみ） | TV or radio program |\n| 宿泊（しゅくはく） | staying overnight |\n| 気分転換（きぶんてんかん） | a change of pace |\n\n### Four expressions\n- **一石二鳥（いっせきにちょう）**: two birds with one stone. *自転車で通えば、運動もできてお金もかからないので、一石二鳥です。*\n- **目が回るほど忙しい**: so busy that your head spins. *試験の前は、目が回るほど忙しいです。*\n- **息抜きをする（いきぬき）**: to take a breather. *散歩をして息抜きをします。*\n- **手を貸す（てをかす）**: to lend a hand. *近所の人が手を貸してくれました。*\n\nUse an idiom **once**, where it fits. Three in one answer sound memorized.\n\n### Katakana words that don’t mean what you think\n- **マンション**: an apartment in a larger building, not a mansion\n- **サービス**: often something extra for free\n- **スマート**: usually slim or stylish. “Smart” is 頭がいい\n- **アルバイト**: a part-time job, from German *Arbeit*\n\n### Say it better\n```apex-steps\n{\"title\":\"もっとよくする：「人はたくさん働いて、時間がありません。」\",\"steps\":[{\"title\":\"A more exact word\",\"body\":\"人 → 就職したばかりの若者\"},{\"title\":\"A richer structure\",\"body\":\"たくさん働いて → 目が回るほど忙しくて (〜ほど, “to the point that”)\"},{\"title\":\"An expression that fits\",\"body\":\"時間がありません → 息抜きをする時間もありません (も, “not even”)\"}],\"answer\":\"就職したばかりの若者は、目が回るほど忙しくて、息抜きをする時間もありません。\"}\n```",
      "blocks": [
        {
          "type": "flashcards",
          "cards": [
            {
              "front": "余暇（よか）",
              "back": "leisure"
            },
            {
              "front": "日常生活（にちじょうせいかつ）",
              "back": "daily life"
            },
            {
              "front": "予定（よてい）",
              "back": "plan, schedule"
            },
            {
              "front": "給料（きゅうりょう）",
              "back": "salary"
            },
            {
              "front": "卒業（そつぎょう）",
              "back": "graduation"
            },
            {
              "front": "就職（しゅうしょく）",
              "back": "finding a job"
            },
            {
              "front": "健康（けんこう）",
              "back": "health"
            },
            {
              "front": "手作り（てづくり）",
              "back": "homemade"
            },
            {
              "front": "生活のリズム",
              "back": "rhythm of daily life"
            },
            {
              "front": "番組（ばんぐみ）",
              "back": "TV or radio program"
            },
            {
              "front": "宿泊（しゅくはく）",
              "back": "staying overnight"
            },
            {
              "front": "気分転換（きぶんてんかん）",
              "back": "a change of pace"
            },
            {
              "front": "一石二鳥（いっせきにちょう）",
              "back": "two birds with one stone"
            },
            {
              "front": "目が回るほど忙しい",
              "back": "so busy that your head spins"
            },
            {
              "front": "息抜きをする（いきぬき）",
              "back": "to take a breather"
            },
            {
              "front": "手を貸す（てをかす）",
              "back": "to lend a hand"
            }
          ]
        },
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "どのグループの言葉ですか。",
            "buckets": [
              "勉強と仕事",
              "余暇と旅行",
              "健康"
            ],
            "items": [
              {
                "label": "給料",
                "bucket": 0,
                "why": "The money you earn."
              },
              {
                "label": "宿泊",
                "bucket": 1,
                "why": "Staying overnight on a trip."
              },
              {
                "label": "早寝早起き",
                "bucket": 2,
                "why": "Going to bed and getting up early."
              },
              {
                "label": "就職",
                "bucket": 0,
                "why": "Finding a job."
              },
              {
                "label": "野菜をたくさん食べること",
                "bucket": 2,
                "why": "Eating many vegetables."
              },
              {
                "label": "観光",
                "bucket": 1,
                "why": "Sightseeing."
              },
              {
                "label": "卒業",
                "bucket": 0,
                "why": "To finish school."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "「駅の近くのマンションに住んでいます。」どんな所に住んでいますか。",
        "choices": [
          "大きい建物の中の部屋",
          "とても大きい家",
          "ホテル",
          "駅の中"
        ],
        "answer": 0,
        "explanations": [
          "Correct. マンション is an apartment in a larger building.",
          "Incorrect. That is the English word “mansion.”",
          "Incorrect. You live in a マンション. You don’t stay there for one night.",
          "Incorrect. 近く means “near.”"
        ]
      },
      "checkpoints": [
        {
          "question": "「一石二鳥」を正しく使っている文はどれですか。",
          "choices": [
            "歩いて学校に行けば、運動もできてバス代もいらないので、一石二鳥です。",
            "おなかがすいたので、一石二鳥です。",
            "公園に鳥が二羽いて、一石二鳥です。",
            "毎日一石二鳥を食べます。"
          ],
          "answer": 0,
          "explanations": [
            "Correct. It names the two things that you get at once.",
            "Incorrect. There is only one thing, so the expression doesn’t fit.",
            "Incorrect. It isn’t about real birds.",
            "Incorrect. It isn’t food."
          ]
        },
        {
          "question": "「若い人はお金の問題があります」より分かりやすい文はどれですか。",
          "choices": [
            "就職したばかりの若者は、給料の半分を家賃に使っています。",
            "若い人は悪いことがあります。",
            "人は問題があって、問題が多いです。",
            "お金は人の大きい問題です。"
          ],
          "answer": 0,
          "explanations": [
            "Correct. It says who, what problem and how big it is.",
            "Incorrect. こと is vague.",
            "Incorrect. It repeats the same word.",
            "Incorrect. It is no more exact than the first sentence."
          ]
        }
      ],
      "revisit": "Swap vague words (人, こと, いい) for exact ones (高校生, 生活のリズム, 健康的). One expression, in the right place. マンション = apartment, スマート = slim, サービス = often free."
    },
    {
      "id": "Letter",
      "ced": "1.C.2, 1.C.3",
      "title": "Correspondence: What Isn’t Said",
      "minutes": 9,
      "summary": "People often don’t say the important thing. They make a joke, change the subject or give an example, and expect you to understand. An inference is a conclusion that the text supports but doesn’t state. If you can’t point to the words behind it, it is a guess.",
      "body": "### Three kinds of statement\n- **Said**: the words are there.\n- **Implied**: the words lead you to it. You can show which ones.\n- **Not supported**: it may be true, but nothing in the text shows it. Many wrong answers are of this kind.\n\n### Signals\n| Japanese | What it may mean |\n| --- | --- |\n| ちょっと…… | A polite no |\n| 考えておきます。 | Probably not |\n| まあまあですね。 | Not bad, but not great |\n| 台所をそうじする時間がたくさんありました。 | Few guests came |\n| Another topic as an answer | The person avoids the question |\n\n### The letter\n> 健さん  \n> お元気ですか。久しぶりに手紙を書きます。今年の一月から、私の店では、お客さんに入り口でスマホを箱に入れてもらっています。これは祖母の考えです。ある土曜日の夜、祖母は店の中を見て、「席は全部うまっているのに、だれの声も聞こえないね」と言いました。  \n> 最初の週は、台所をそうじする時間がたくさんありました。今ですか。もし土曜日に来たいなら、三週間前に知らせてください。席を一つ取っておきます。  \n> この前の手紙に「仕事中、自分のスマホは見ないの？」と書いてありましたね。祖母にも毎日同じことを聞かれます。あ、お湯がわきました。では、また。  \n> 美咲\n\n(An original letter written for practice.)\n\n### Read in small pieces\nLetters are hard because everything comes at once. Cut the text into pieces, and write a few words of summary next to each one: *who, what, why*. Read the greeting and the closing too, because they show how close the two people are.\n\n### From words to conclusion\n```apex-steps\n{\"title\":\"「土曜日に来たいなら、三週間前に知らせてください。」\",\"steps\":[{\"title\":\"What is said?\",\"body\":\"You have to tell her three weeks before a Saturday.\"},{\"title\":\"When is this necessary?\",\"body\":\"Only if the seats are always taken.\"},{\"title\":\"Conclusion\",\"body\":\"The restaurant is full on Saturdays, so business is good.\"},{\"title\":\"Check\",\"body\":\"Which words show it? 三週間前. Does anything in the letter go against it? No.\"}],\"answer\":\"美咲 never says “we are successful,” but her words support it.\"}\n```",
      "blocks": [
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "書いてある、推測できる、それとも分からない？",
            "buckets": [
              "Said",
              "Implied",
              "Not supported"
            ],
            "items": [
              {
                "label": "箱を置くのは祖母の考えだった。",
                "bucket": 0,
                "why": "It is said directly."
              },
              {
                "label": "最初の週は、お客さんが少なかった。",
                "bucket": 1,
                "why": "Time to clean the kitchen means that there was little to cook."
              },
              {
                "label": "料理は前よりおいしくなった。",
                "bucket": 2,
                "why": "Nobody talks about the food."
              },
              {
                "label": "店は今、とても人気がある。",
                "bucket": 1,
                "why": "People have to call three weeks ahead."
              },
              {
                "label": "お客さんはスマホを箱に入れる。",
                "bucket": 0,
                "why": "It is said at the start."
              },
              {
                "label": "美咲は仕事中にスマホを見ることがある。",
                "bucket": 1,
                "why": "A simple question gets no clear answer."
              },
              {
                "label": "祖母は店を閉めたかった。",
                "bucket": 2,
                "why": "The grandmother complained about silence, not about business."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "「台所をそうじする時間がたくさんありました」とは、どういう意味ですか。",
        "choices": [
          "お客さんが少なかった",
          "台所がとても汚かった",
          "店が休みだった",
          "祖母が一人で料理をした"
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
          "question": "祖母はどうして箱を置こうと思いましたか。",
          "choices": [
            "お客さんがスマホばかり見て、話さなかったから",
            "スマホが盗まれたから",
            "席が全部うまっていたから",
            "お客さんが料理の写真をとったから"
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
          "question": "手紙の最後から、何が推測できますか。",
          "choices": [
            "美咲もときどき仕事中にスマホを見る",
            "美咲はスマホを持っていない",
            "美咲と祖母は仲が悪い",
            "祖母はもう店に来ない"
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
      "revisit": "Said, implied or not supported? Point to the words. 台所をそうじする時間 = few guests. 三週間前に = always full. A sudden change of topic, or ちょっと……, often hides a no."
    },
    {
      "id": "Data",
      "ced": "1.C.2",
      "title": "Audio and Chart: How Far Can You Go?",
      "minutes": 9,
      "summary": "A speaker says “three out of four” and the chart shows 75%. First match the words to the numbers. Then ask what you may conclude. A chart shows how many, but it almost never shows why, and it speaks only about the people who were asked.",
      "body": "### Number words\n| Japanese | Meaning |\n| --- | --- |\n| 四人に三人 | three out of four |\n| 四分の一 | a quarter |\n| その二倍 | twice that |\n| 〜より十ポイント少ない | ten points fewer than |\n| 十人に一人しか〜ない | only one in ten |\n| 五人に二人 | two out of five |\n| 三分の一近く | almost a third |\n| バスの半分 | half as many as the bus |\n| 残りの人 | everyone else, so the bars add up to 100 |\n\n### One or two words per point\nWhile you listen, don’t write sentences. Write **one or two words** and a number for each main point.\n\n### Three steps up, and one too many\nThe chart says that 10% read a printed newspaper.\n\n1. **Read**: one in ten reads a printed newspaper.\n2. **Compare**: that is far fewer than the 75% who see their friends.\n3. **Conclude**: on a free Saturday, being with friends matters more to these young people than news on paper.\n4. **Too far**: “Young people don’t read.” The chart didn’t ask about books or phones.\n\n### Say it carefully\n| Japanese | Use it for |\n| --- | --- |\n| 調査に答えた人の多くは…… | only the people who were asked |\n| 〜ようです、〜かもしれません | a conclusion that isn’t certain |\n| この数字から、〜ことが分かります | an inference from numbers |\n| グラフには、理由は書いてありません | a limit of the source |\n| 一方 | a comparison |\n\n(The numbers in this lesson were made up for practice.)",
      "blocks": [
        {
          "type": "sim",
          "sim": "chart-match-lab",
          "props": {
            "preset": "ja"
          }
        }
      ],
      "precheck": {
        "question": "四十パーセントと同じ意味の言い方はどれですか。",
        "choices": [
          "五人に二人",
          "四分の一",
          "三分の一近く",
          "半分"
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
          "question": "楽器をひく人は三十パーセントで、スポーツをする人はその二倍です。スポーツをする人は何パーセントですか。",
          "choices": [
            "六十パーセント",
            "十五パーセント",
            "三十二パーセント",
            "九十パーセント"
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
          "question": "紙の新聞を読む人は十パーセントです。正しい結論はどれですか。",
          "choices": [
            "この若者たちの中で、紙の新聞を読む人は少ない。",
            "若者は本を読まない。",
            "若者はニュースに興味がない。",
            "新聞は高すぎる。"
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
      "revisit": "四人に三人 = 75%, その二倍 = ×2, 〜の半分 = ÷2, 残りの人 = the rest. 〜しかいません means “only.” Read, compare, conclude, and stop there: 〜ようです, この数字から〜ことが分かります."
    },
    {
      "id": "Recipe",
      "ced": "1.C.2, 1.C.3",
      "title": "Instructional Guidance: More Than a Recipe",
      "minutes": 8,
      "summary": "Rice balls are the classic food for a school trip. Listen for 〜てから, 〜間に and 〜前に. The last sentence tells you something about how to treat other people.",
      "body": "### Listen for the order\n| Japanese | What comes first? |\n| --- | --- |\n| 水につけてから炊いてください。 | Soak first, then cook |\n| 炊いている間に、鮭を焼きます。 | Both at once: the rice is cooking |\n| にぎる前に、手をぬらして…… | Wet your hands first, then shape |\n| 食べる直前に | Right before you eat |\n\n### New words\nYou will hear words that you don’t know. Use what is around them: what does the cook have in their hands, and what comes next?\n- **炊く**（たく）: it is used only for rice and a few other foods, so it means “to cook rice”\n- **にぎる**: you do it with your hands until you have a triangle, so it means “to press, to shape.” おにぎり comes from this verb\n- **のりを巻く**（まく）: のり is a sheet of seaweed, so 巻く means “to wrap around”\n\n### What the recipe tells you about people\nInstructions also carry values. Ask who the food is for, when it is made and who helps.\n\nMake **one more than you need**: a friend may have forgotten their lunch. Nobody asked for it. Thinking about what others may need before they say so is called **思いやり** or **気配り**. It is a small instruction with a big idea behind it.",
      "blocks": [
        {
          "type": "sim",
          "sim": "listen-lab",
          "props": {
            "preset": "ja-recipe"
          }
        },
        {
          "type": "sim",
          "sim": "timeline-order",
          "props": {
            "title": "どの順番でしますか。",
            "hideYears": true,
            "instruction": "tap the steps in the order the cook does them",
            "events": [
              {
                "year": 1,
                "label": "お米を洗う"
              },
              {
                "year": 2,
                "label": "お米を水につける"
              },
              {
                "year": 3,
                "label": "ご飯を炊きながら、鮭を焼く"
              },
              {
                "year": 4,
                "label": "手をぬらして、塩をつける"
              },
              {
                "year": 5,
                "label": "ご飯の真ん中に鮭を入れる"
              },
              {
                "year": 6,
                "label": "三角形ににぎる"
              },
              {
                "year": 7,
                "label": "食べる直前に、のりを巻く"
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "ご飯をにぎる前に、何をしますか。",
        "choices": [
          "手をぬらして、塩をつける",
          "のりを巻く",
          "お米を洗う",
          "お弁当を食べる"
        ],
        "answer": 0,
        "explanations": [
          "Correct. にぎる前に、手をぬらして、塩を少しつけてください。",
          "Incorrect. That comes right before you eat.",
          "Incorrect. That is the first step, long before.",
          "Incorrect. That is the end."
        ]
      },
      "checkpoints": [
        {
          "question": "鮭はいつ焼きますか。",
          "choices": [
            "ご飯を炊いている間",
            "お米を洗う前",
            "のりを巻いた後",
            "遠足から帰った後"
          ],
          "answer": 0,
          "explanations": [
            "Correct. 〜間に means that both happen at the same time.",
            "Incorrect. Washing the rice is the first step.",
            "Incorrect. By then, the salmon is inside.",
            "Incorrect. That is too late."
          ]
        },
        {
          "question": "どうして一つ多く作りますか。",
          "choices": [
            "お弁当を忘れた友だちがいるかもしれないから",
            "おにぎりは小さいから",
            "先生が買ってくれるから",
            "鮭がたくさんあるから"
          ],
          "answer": 0,
          "explanations": [
            "Correct. The last sentence says so. It shows 思いやり.",
            "Incorrect. The size isn’t mentioned.",
            "Incorrect. Nobody buys anything.",
            "Incorrect. The recipe doesn’t say this."
          ]
        }
      ],
      "revisit": "Wash, soak, cook and grill at the same time, wet hands, fill, shape, のり at the last minute. AてからB = A first. Aの前にB = B first. One extra rice ball = 思いやり."
    },
    {
      "id": "Literature",
      "ced": "1.C.2, 1.C.3",
      "title": "Literary Text: 一休さんと橋",
      "minutes": 9,
      "summary": "A sign says “Don’t cross this はし.” Young Ikkyu walks across the bridge anyway, and he hasn’t broken the rule. To enjoy the story, you have to notice that one word has two meanings.",
      "body": "### The story\n(A traditional tale, retold in simple Japanese.)\n\n> 昔、一休さんという、とても頭のいい小さいお坊さんがいました。ある日、一人の商人が、一休さんを困らせようと思って、家に招待しました。\n\n> 一休さんが商人の家の前まで来ると、橋のそばに立て札がありました。「このはしわたるべからず」と書いてあります。\n\n> 一緒に来た人は「これでは家に入れません。帰りましょう」と言いました。しかし、一休さんはにっこり笑って、橋の真ん中を歩いて渡りました。\n\n> 商人は「立て札を読まなかったのですか」と聞きました。一休さんは答えました。「読みました。だから、端は通らないで、真ん中を渡って来ました。」\n\n### One sound, two words\n- **橋**（はし）: bridge\n- **端**（はし）: edge\n\nThe sign was written in **hiragana**, so both meanings are possible. The merchant meant 橋. Ikkyu chose 端. **〜べからず** is an old form for “you must not.” You still see it on signs.\n\n### What nobody says\nThe merchant wrote the word in hiragana **on purpose**: he wanted to see what Ikkyu would do. The text only says 困らせようと思って, “he wanted to put him in a difficult spot.” You infer the rest.\n\n### Infer like this\n```apex-steps\n{\"title\":\"一休さんは、どんな子どもですか。\",\"steps\":[{\"title\":\"His action\",\"body\":\"The other person wants to go home. He walks on.\"},{\"title\":\"His face\",\"body\":\"にっこり笑って: he smiles, so he already has an idea.\"},{\"title\":\"His words\",\"body\":\"He says 読みました. He didn’t ignore the sign. He read it in another way.\"}],\"answer\":\"He is quick, calm and not afraid of adults. The text only calls him 頭のいい, but what he does and says shows the rest.\"}\n```\n\n### Link to the unit\nWord games like this one (とんち, a quick and clever answer) are still popular in Japanese children’s books and quiz shows. They show that **cleverness** and **humor** are valued, even in a small child who meets a rich adult.",
      "blocks": [
        {
          "type": "sim",
          "sim": "timeline-order",
          "props": {
            "title": "どの順番で起こりましたか。",
            "hideYears": true,
            "instruction": "tap the events in the order of the story",
            "events": [
              {
                "year": 1,
                "label": "商人が一休さんを招待する。"
              },
              {
                "year": 2,
                "label": "一休さんが立て札を見る。"
              },
              {
                "year": 3,
                "label": "一緒に来た人が帰ろうと言う。"
              },
              {
                "year": 4,
                "label": "一休さんが橋の真ん中を渡る。"
              },
              {
                "year": 5,
                "label": "商人が「読まなかったのですか」と聞く。"
              },
              {
                "year": 6,
                "label": "一休さんが答える。"
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "一休さんは「はし」をどんな意味で読みましたか。",
        "choices": [
          "端（edge）",
          "橋（bridge）",
          "箸（chopsticks）",
          "走る（to run）"
        ],
        "answer": 0,
        "explanations": [
          "Correct. He says that he didn’t walk on the edge.",
          "Incorrect. This is what the merchant meant.",
          "Incorrect. This is a third はし, but it isn’t in the story.",
          "Incorrect. That is はしる, a different word."
        ]
      },
      "checkpoints": [
        {
          "question": "商人はどうして「はし」をひらがなで書いたと考えられますか。",
          "choices": [
            "一休さんを試したかったから",
            "漢字が大きすぎるから",
            "一休さんが外国人だから",
            "橋がこわれていたから"
          ],
          "answer": 0,
          "explanations": [
            "Correct. He wanted to put him in a difficult spot, and hiragana hides the meaning.",
            "Incorrect. Size isn’t the point.",
            "Incorrect. The story doesn’t say this.",
            "Incorrect. Ikkyu crosses it without a problem."
          ]
        },
        {
          "question": "この話から、何が分かりますか。",
          "choices": [
            "言葉をよく考えると、別の答えが見つかる",
            "子どもは橋を渡ってはいけない",
            "商人は字が書けない",
            "招待は断ったほうがいい"
          ],
          "answer": 0,
          "explanations": [
            "Correct. A new reading of one word solves the problem.",
            "Incorrect. He crosses it and gets there safely.",
            "Incorrect. He wrote the sign.",
            "Incorrect. He goes, and he wins."
          ]
        }
      ],
      "revisit": "このはしわたるべからず: 橋 (bridge) or 端 (edge)? In hiragana, both are possible. Ikkyu walks in the middle. 〜べからず = you must not. Look at action, face and words to describe a character."
    },
    {
      "id": "Presentation",
      "ced": "2.B.2, 2.B.3, 2.C.4, 2.C.5, 3.A.3",
      "title": "Project Presentation: Sources and Meaning",
      "minutes": 11,
      "summary": "In Unit 3 you built one factor. Now raise the score: join information from several sources, name each source while you speak, explain why the practice matters to people, and correct yourself calmly when something goes wrong.",
      "body": "### What separates 1 point from 2\n| Row | 1 point | 2 points |\n| --- | --- | --- |\n| Task | One or two factors with details, or a list of three | **Three factors**, each explained with research |\n| Culture | Describes a product or practice | Explains the **value or belief** behind it |\n| Organization | The same few connectors | Introduction, conclusion, **varied** connectors |\n| Delivery | Uneven pace, some long pauses | Even pace, clear, little hesitation |\n\nLanguage has 3 points, so the whole presentation has 11. You don’t have to fill all three minutes if your answer is complete.\n\n### Name your sources aloud (2.C.5)\n| Japanese | Job |\n| --- | --- |\n| 〜の報告によると | Name an organization |\n| 朝日新聞の記事によると | Name a newspaper |\n| インタビューで〜さんが話しているように | Name a person |\n| 〜のデータでは | Introduce a number |\n| 二つの資料から、〜ことが分かります | Join two sources |\n\n### Join two sources (2.C.4)\n```apex-steps\n{\"title\":\"Topic: ラジオ体操は、どのように地域の人をつなぎますか。\",\"steps\":[{\"title\":\"Source 1: the fact\",\"body\":\"*かんぽ生命のサイトによると、ラジオ体操は1928年に始まりました。*\"},{\"title\":\"Source 2: the people\",\"body\":\"*あるインタビューで、七十歳の女性は「毎朝、みんなの顔を見ると安心する」と話しています。* (This interview is an invented example. Use a real one.)\"},{\"title\":\"Join them\",\"body\":\"*二つの資料から、ラジオ体操が長く続いているのは、運動のためだけではないことが分かります。*\"},{\"title\":\"Say why it matters\",\"body\":\"*そこには、近所の人を大切にするという考え方が表れています。*\"}],\"answer\":\"A fact, a voice, a conclusion that needs both sources, and the belief behind the practice.\"}\n```\n\n### Correct yourself (2.B.2)\nIf you notice a mistake that changes the meaning, correct it in a few words and go on. This is **not** penalized. Say すみません、〜ではなくて、〜です or 言い直します, and go on.\n\n### Sounds that change the meaning (2.B.3)\n- **Long vowels**: おばさん (aunt) and おば**あ**さん (grandmother), ビル (building) and ビ**ー**ル (beer)\n- **Small っ**: きて (come) and き**っ**て (stamp). Hold it for one beat\n- **Pitch**: in Tokyo, 箸 (chopsticks) starts high and 橋 (bridge) starts low. The context usually helps\n- **Particles**: は is said *wa*, へ is said *e*, を is said *o*\n\nAn accent is fine. The guidelines ask whether a listener can understand you without effort.",
      "blocks": [
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "この文に、何が足りませんか。",
            "buckets": [
              "Needs a source",
              "Needs the belief",
              "Complete"
            ],
            "items": [
              {
                "label": "約五万六千のコンビニがあります。",
                "bucket": 0,
                "why": "It is a number without a source."
              },
              {
                "label": "夏の朝、子どもたちは公園に集まります。",
                "bucket": 1,
                "why": "It describes a practice. Why do people do it?"
              },
              {
                "label": "かんぽ生命のサイトによると、ラジオ体操は長く続いています。ここには、健康と地域のつながりを大切にする考え方が表れています。",
                "bucket": 2,
                "why": "It has a source, a practice and a value."
              },
              {
                "label": "多くの研究によると、朝の運動は体にいいです。",
                "bucket": 0,
                "why": "“Many studies” isn’t a source. Name one."
              },
              {
                "label": "かんぽ生命のサイトによると、ラジオ体操は1928年に始まりました。",
                "bucket": 1,
                "why": "It names a source and a fact, but not what it means to people."
              },
              {
                "label": "インタビューで田中さんが話しているように、人々が集まるのは、近所の人とのつながりを大切に思うからです。",
                "bucket": 2,
                "why": "It explains the practice with a belief and names the source."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "資料を正しく紹介している文はどれですか。",
        "choices": [
          "かんぽ生命のサイトによると、ラジオ体操は1928年に始まりました。",
          "インターネットで、ラジオ体操は大切だと読みました。",
          "ラジオ体操は1928年に始まりました。",
          "私の資料はとてもいいです。"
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
          "question": "二つの資料をつないでいる文はどれですか。",
          "choices": [
            "記事とインタビューの両方から、ラジオ体操が人をつなぐことが分かります。",
            "記事は歴史の話です。インタビューは女性の話です。",
            "私はラジオ体操が好きです。",
            "記事によると、ラジオ体操は長く続いています。"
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
          "question": "言葉をまちがえたことに気がつきました。どうしますか。",
          "choices": [
            "短く言い直して、続ける",
            "初めからもう一度話す",
            "長い間あやまる",
            "意味が分からなくても、何も言わない"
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
      "revisit": "Name the source aloud: 〜によると, 〜のデータでは. Join two sources: 二つの資料から、〜ことが分かります. Add the belief: 〜という考え方が表れています. Mistake? すみません、言い直します, and go on."
    },
    {
      "id": "Q&A",
      "ced": "2.A.1, 2.A.4, 2.B.1, 2.B.4, 2.C.1, 3.A.2",
      "title": "Project Q&A: Answer the Whole Question",
      "minutes": 10,
      "summary": "Many answers lose points because they answer only half of the question, or a different one. Listen for the question word and count the parts. Then use the 40 seconds: answer, example, meaning. Keep the same polite form from the first question to the last.",
      "body": "### Listen for the task\n| Japanese | What it asks for |\n| --- | --- |\n| 何を発見しましたか。 | a fact from your research |\n| どんなアドバイスをしますか。 | advice, with 〜たほうがいいと思います |\n| 似ているところ、違うところはどこですか。 | a comparison with examples |\n| どうしてだと思いますか。 | a reason, with a value |\n| どちらが好きですか。どう思いますか。 | your opinion, and why |\n\n### Count the parts\n*思っていたのと違ったことは何ですか。それは、どうしてですか。* has **two** parts. Write a **1** and a **2** on your paper, and cross them out while you speak.\n\n```apex-steps\n{\"title\":\"思っていたのと違ったことは何ですか。それは、どうしてですか。\",\"steps\":[{\"title\":\"Part 1: answer\",\"body\":\"*ラジオ体操を、会社でもしていることに驚きました。*\"},{\"title\":\"Part 2: the reason\",\"body\":\"*子どもの夏休みの習慣だと思っていたからです。*\"},{\"title\":\"Example\",\"body\":\"*たとえば、工場や工事の現場では、仕事の前にみんなで体操をすることがあります。*\"},{\"title\":\"Meaning\",\"body\":\"*けがを防ぐためだけでなく、一緒に一日を始めるという気持ちが大切なのだと思います。*\"}],\"answer\":\"Both parts are answered in the first two sentences. The rest adds an example and a cultural reflection.\"}\n```\n\n### Stock phrases: once, not four times\nいい質問ですね and そうですね: one of them can help **once**. If all four answers begin this way, you lose about ten seconds, and it sounds memorized. A better way to win time is to use the words of the question: 一番驚いたのは、〜ことです.\n\n### Stay formal\nThe person who asks is someone you don’t know, so keep です・ます to the last sentence. Mistakes often slip in at the end: 〜だよ, 〜じゃん, うん. Say 〜ですよ, 〜ではないでしょうか, はい. Avoid あなた and 君: use the name with さん, or leave it out.\n\n### If a word is missing (2.B.1)\nYou don’t know “umbrella”? Say 雨の時に使う物. Start with 〜する時に使う物です or 〜する所です.\n\n### Your turn\nPrepare your own project topic, or use this one: **毎日の習慣は、どのように人と人をつなぎますか。** The four questions in the simulation fit any topic.",
      "blocks": [
        {
          "type": "sim",
          "sim": "qa-lab",
          "props": {
            "preset": "ja"
          }
        },
        {
          "type": "sim",
          "sim": "sort-buckets",
          "props": {
            "title": "思っていたのと違ったことは何ですか。それは、どうしてですか。",
            "buckets": [
              "Answers fully",
              "Answers half",
              "Answers something else"
            ],
            "items": [
              {
                "label": "会社でもラジオ体操をすることに驚きました。子どもの習慣だと思っていたからです。",
                "bucket": 0,
                "why": "It gives the discovery and the reason."
              },
              {
                "label": "会社でもラジオ体操をすることが分かりました。",
                "bucket": 1,
                "why": "It gives the discovery, but not why it was surprising."
              },
              {
                "label": "新聞をいくつか読んで、メモを取りました。",
                "bucket": 2,
                "why": "It explains how you worked. Nobody asked that."
              },
              {
                "label": "本当にとても驚きました。",
                "bucket": 1,
                "why": "It says that you were surprised, but not by what."
              },
              {
                "label": "お年寄りが多いことが意外でした。若い人の運動だと思っていたからです。",
                "bucket": 0,
                "why": "Both parts are there: what, and why."
              },
              {
                "label": "私の町では、一人で走る人が多いです。",
                "bucket": 2,
                "why": "It is a comparison. That is a different question."
              }
            ]
          }
        }
      ],
      "precheck": {
        "question": "「初めてラジオ体操に行く人に、どんなアドバイスをしますか。」一番いい始め方はどれですか。",
        "choices": [
          "少し早く行って、近所の人にあいさつをしたほうがいいと思います。",
          "初めて行く人にどんなアドバイスをするか、という質問ですね。",
          "いい質問ですね。ちょっと一分ぐらい考えさせてください。",
          "私は三つの新聞で調べました。"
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
          "question": "丁寧な会話に合わない文はどれですか。",
          "choices": [
            "知ってる？ 君の町でもやったほうがいいよ。",
            "一度、公園に行ってみることをおすすめします。",
            "ご存じのように、朝早く始まります。",
            "人と人をつなぐので、大切だと思います。"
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
          "question": "文化の点が二点もらえる答えはどれですか。",
          "choices": [
            "日本では公園でみんなと体操をしますが、私の町では一人で走ります。日本では、近所のつながりがより大切にされているからだと思います。",
            "私の国と日本は、いろいろなところが違います。",
            "日本では、夏の朝に公園で体操をします。",
            "日本人はみんなまじめで、早起きが好きです。"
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
      "revisit": "Count the parts of the question. Answer in the first sentence, then give an example, then a meaning. 〜たほうがいいと思います for advice. Keep です・ます to the end. A stock phrase once, not four times."
    }
  ]
};

export default pack;
