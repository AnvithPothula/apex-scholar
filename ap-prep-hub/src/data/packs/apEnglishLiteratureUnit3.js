/**
 * AP English Literature and Composition Unit 3: Longer Fiction or Drama I —
 * study pack.
 *
 * Written against the AP English Literature and Composition CED effective
 * Fall 2024 (Unit 3, printed pages 46–52; weighting p. 134; Question 3
 * wording p. 137 and scoring guidelines pp. 160–163). The CED doesn't number
 * topics, so sections follow the unit's essential knowledge codes: character
 * (CHR-1.F–N), setting (SET-1.B), events and conflict (STR-1.K–Q) and
 * literary argument (LAN-1.D–L; LAN-1.A–C were taught in Units 1 and 2).
 *
 * The CED requires no particular novel or play, so one play carries the unit:
 * Henrik Ibsen's A Doll's House (1879), quoted from R. Farquharson Sharp's
 * public-domain translation (Project Gutenberg #2542). Mary Shelley's
 * Frankenstein and Shakespeare's Hamlet give shorter examples. Every section
 * ends with questions to ask of whatever book the class is reading.
 *
 * One new simulation, argument-lab (plan a Question 3 essay and see the
 * rubric rows move), a timeline and two sorts. The textbook map lists Dan
 * McCreary's English Language Arts book for this course; nothing was adapted
 * from it, so it isn't credited.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';

const pack = {
  slug: 'ap-english-literature-and-composition/unit-3',
  subject: 'AP English Literature and Composition',
  unit: 'Unit 3: Longer Fiction or Drama I',
  examWeight: '15–18% of the multiple-choice section, together with Units 6 and 9',
  intro:
    'How to read a whole novel or play and write about it: what details lead you to expect from a character, how perspectives ' +
    'shift, why some characters change and others don\'t, how society is part of the setting, how events and conflicts connect, ' +
    'and how to build a full essay from a thesis and a line of reasoning. The examples come from Henrik Ibsen\'s play ' +
    '"A Doll\'s House"; each section ends with questions to ask about the book your class is reading.',
  sections: [
    {
      id: 'CHR-1.F–H',
      ced: 'CHR-1.F–H (skill 1.A)',
      title: 'Expectations and Who Is Describing',
      minutes: 7,
      summary:
        'Describing a character sets up expectations, and how the character meets or breaks them shapes your interpretation. ' +
        'Details add to that picture. What you understand about a character can depend on the perspective of whoever is telling you.',
      body: String.raw`### The play in one minute
Nora Helmer seems like a carefree wife. Her husband, Torvald, is about to become manager of a bank. Years ago she saved his life by secretly borrowing money for a trip south, and she forged her father's signature to get it. The lender, Krogstad, works at the bank. When he learns that Torvald means to dismiss him, he threatens to reveal everything.

### Descriptions create expectations
Torvald's first lines to Nora call her "my little lark" and "my little squirrel." She hides a bag of macaroons, wipes her mouth, and tells him she hasn't been eating sweets. So we expect someone childish and dependent.

Then the play breaks that expectation. Nora tells her friend Mrs. Linde: "It was I who saved Torvald's life." She has been paying off the loan by copying papers at night, work that was "like being a man."

| Step | Nora |
|---|---|
| **Description** | A spoiled, playful wife |
| **Expectation** | She'll be helpless in trouble |
| **What she does** | Borrows, forges, works in secret, pays |
| **Interpretation** | The helplessness is partly an act |

The gap between what you were led to expect and what the character does is a good place to look for meaning.

### Consider the source
What you know about a character often comes through someone with a perspective of their own. "Little squirrel" is Torvald's view, not a fact about Nora.

It works the same way in novels. In *Frankenstein*, Victor calls his creature a "wretch" and a "daemon." When the creature tells his own story, readers meet someone who says, "I was benevolent and good; misery made me a fiend." The events are the same. The person telling them has changed.

### Ask this about your book
1. What was I led to expect when this character first appeared?
2. Where does the character break that expectation?
3. Who gave me each description, and what do they want me (or another character) to believe?`,
      blocks: [
        {
          type: 'flashcards',
          cards: [
            { front: 'What does describing a character create?', back: 'Expectations for how that character will behave. Meeting or breaking them affects the reader\'s interpretation.' },
            { front: 'Why does it matter who is describing a character?', back: 'Your understanding of the character may depend on the perspective of that narrator, speaker or other character.' },
            { front: 'The macaroons in Act I of "A Doll\'s House"', back: 'A tiny lie about sweets. It fits the "childish" picture, and it also shows that Nora already hides things from Torvald.' },
          ],
        },
      ],
      precheck: {
        question: 'A novel introduces a mayor as "a man who had never broken a promise." In chapter 10 he breaks one. What does this do for a careful reader?',
        choices: [
          'It invites the reader to ask why the expectation was set up and then broken',
          'It proves the author made a mistake in chapter 1',
          'It means the earlier description can be ignored',
          'It shows that the mayor is not an important character',
        ],
        answer: 0,
        explanations: [
          'Correct. How a character fails to meet an expectation affects how you interpret that character.',
          'Incorrect. Authors break expectations on purpose; look for the reason first.',
          'Incorrect. The break only means something because of the earlier description.',
          'Incorrect. A broken expectation usually signals that the character matters.',
        ],
      },
      checkpoints: [
        {
          question: 'Torvald calls Nora "my little squirrel." What does the phrase tell a careful reader most directly?',
          choices: [
            'How Torvald sees Nora: small, amusing and his',
            'That Nora really is thoughtless with money',
            'That the playwright thinks Nora is childish',
            'How Nora thinks of herself in private',
          ],
          answer: 0,
          explanations: [
            'Correct. A description reveals the perspective of the character who gives it.',
            'Incorrect. That takes his view as fact. Nora has been saving to repay a loan.',
            'Incorrect. The line belongs to Torvald. The playwright later shows a very different Nora.',
            'Incorrect. In private she is proud of having earned money, which was "like being a man."',
          ],
        },
        {
          question: 'Early in the play Nora hides macaroons and lies about them. Later we learn she forged a signature and repaid a debt in secret. Which reading makes best use of both details?',
          choices: [
            'The small lie prepares us for a marriage in which Nora hides whatever Torvald would not accept',
            'The macaroons are comic relief and have nothing to do with the loan',
            'Both details show that Nora cares only about buying things',
            'The forgery cancels the first scene, so only the later detail counts',
          ],
          answer: 0,
          explanations: [
            'Correct. Details about a character add up, and this reading explains the pattern they make.',
            'Incorrect. Both show her hiding something from the same person, so they are connected.',
            'Incorrect. The loan paid for a trip to save her husband\'s life.',
            'Incorrect. The later detail changes how we read the first one; it doesn\'t erase it.',
          ],
        },
      ],
      revisit:
        'Description creates expectations; meeting or breaking them shapes interpretation. Details accumulate. Ask who is describing the ' +
        'character: "little squirrel" is Torvald\'s perspective, not a fact about Nora.',
    },
    {
      id: 'CHR-1.I–K',
      ced: 'CHR-1.I–K (skill 1.A)',
      title: 'Shifting Perspectives, Comparisons and Motives',
      minutes: 7,
      summary:
        'A character\'s perspective can shift during a story. Comparing a character to something reveals the perspective of whoever makes ' +
        'the comparison, and maybe something true about the character. Motives can be inferred from what characters do and don\'t do.',
      body: String.raw`### Perspective can shift
In Act I, Nora says her eight years of marriage "have been a happy time." In Act III, she says she has been "merry," not happy, and that "our home has been nothing but a playroom." The marriage she is describing hasn't changed. Her understanding of it has.

To write about a shift, find three things: the view **before**, the view **after**, and the **event** between them that caused it. Here the event is Torvald's reaction to the letter.

### Comparisons work in two directions
When one character compares another to something, the comparison tells you about:
1. **the person speaking**, always, and
2. **the person described**, sometimes.

Torvald compares Nora to a lark, a squirrel and a "frightened little singing-bird." That shows he sees a pet to be kept and protected. It also catches something real, because Nora does perform for him.

In Act III Nora makes a comparison of her own: "I have been your doll-wife, just as at home I was papa's doll-child." Now she is the one choosing the image, and hers accuses the men who chose the others.

### Motives: watch what they do, and what they don't
You rarely get told a motive. You infer it.

| Character | Action or inaction | Motive you could infer |
|---|---|---|
| Krogstad | Threatens Nora when his post is in danger | He wants respect back, for his sons' sake |
| Torvald | Forgives Nora only after the bond is returned | He was afraid for his reputation |
| Mrs. Linde | **Doesn't** stop Torvald from reading the letter | She thinks the couple needs the truth |

Inaction counts as evidence. In *Hamlet*, the prince finds Claudius alone at prayer and does not kill him. Readers have argued about his motive ever since.

### Ask this about your book
1. What does this character believe at the start, and at the end? What changed it?
2. What comparisons do characters make about each other? What does each say about the speaker?
3. When could this character have acted and didn't? Why not?`,
      blocks: [
        {
          type: 'flashcards',
          cards: [
            { front: 'What do comparisons between characters reveal?', back: 'The perspective of whoever makes the comparison, and possibly something innate about the character being compared.' },
            { front: 'How can you infer a motive?', back: 'From the character\'s actions or inactions.' },
            { front: 'Three parts of a perspective shift', back: 'The view before, the view after, and the event that caused the change.' },
          ],
        },
      ],
      precheck: {
        question: 'A character has the chance to correct a lie that helps her brother, and she stays silent. What can a reader do with this?',
        choices: [
          'Use her silence as evidence of a motive, such as loyalty',
          'Ignore it, because only actions reveal motives',
          'Wait for the narrator to state the motive, since readers can\'t infer one',
          'Conclude that she did not hear the lie',
        ],
        answer: 0,
        explanations: [
          'Correct. Readers can infer motives from inactions as well as actions.',
          'Incorrect. Not acting when you could is also a choice.',
          'Incorrect. Most motives in literature are inferred, not stated.',
          'Incorrect. Nothing suggests that, and she had the chance to correct it.',
        ],
      },
      checkpoints: [
        {
          question: 'Nora says, "I have been your doll-wife, just as at home I was papa\'s doll-child." What does this comparison show most clearly?',
          choices: [
            'She now sees that both men treated her as something to play with',
            'She misses the simple happiness of her childhood',
            'She thinks Torvald and her father were cruel to her in public',
            'She still sees her marriage as she did in Act I',
          ],
          answer: 0,
          explanations: [
            'Correct. The comparison reveals her new perspective on both relationships.',
            'Incorrect. She says "doll-child" as an accusation, not with longing.',
            'Incorrect. She says he has "always been so kind"; her complaint is about being a plaything.',
            'Incorrect. In Act I she called these years "a happy time."',
          ],
        },
        {
          question: 'Torvald says he forgives Nora only after Krogstad returns the bond. Which inference about his motives does the timing best support?',
          choices: [
            'His anger was about the danger to his reputation, so it ends when the danger does',
            'He forgave her at once and only waited to tell her',
            'He has decided that Nora was right to sign the paper',
            'He wants Krogstad to work at the bank again',
          ],
          answer: 0,
          explanations: [
            'Correct. When he acts is evidence for why he acts.',
            'Incorrect. Before the bond came back he said she could not bring up the children.',
            'Incorrect. He never says that; he says he is saved.',
            'Incorrect. Nothing in the scene suggests it.',
          ],
        },
      ],
      revisit:
        'Shift = before, event, after. A comparison reveals the speaker\'s perspective and maybe something true of the character compared. ' +
        'Infer motives from actions and inactions; timing is evidence.',
    },
    {
      id: 'CHR-1.L–N',
      ced: 'CHR-1.L–N (skill 1.B)',
      title: 'Characters Who Change and Characters Who Don\'t',
      minutes: 6,
      summary:
        'Dynamic characters develop, and their choices often affect the climax or resolution. Change can be external (health, wealth) or ' +
        'internal (psychological, emotional), and each can cause the other. Some characters stay the same, and that means something too.',
      body: String.raw`### Dynamic characters drive endings
A **dynamic character** develops over the narrative. The choices they make because of that development often **affect the climax or the resolution**, directly or indirectly.

Nora's change produces the resolution. The Nora of Act I would have accepted Torvald's forgiveness. The Nora of Act III gives back her ring and walks out.

### External and internal change
- **External** change is visible: health, wealth, job, home, marriage.
- **Internal** change is psychological or emotional: beliefs, values, feelings.

Each can lead to the other.

| Character | External change | Internal change |
|---|---|---|
| Nora | Leaves her home | Sees herself as "a reasonable human being," not a doll |
| Krogstad | Loses his post | Turns desperate, then softens when Mrs. Linde returns to him |
| Torvald | Is promoted to manager | Very little |

With Nora, internal change causes the external one: she understands, and then she goes. With Krogstad it starts the other way around: losing his job hardens him.

### Characters who stay the same
Some characters are **unchanged or largely unaffected** by events. Don't write this off as weak writing. Ask what their sameness does.

After everything, Torvald tells Nora that "before all else, you are a wife and a mother." He is offering the same marriage as in Act I. Because he hasn't moved, we can measure how far she has. His sameness is also the reason she can't stay.

### Explain the function
Naming the change isn't analysis. Finish the sentence: *This character changes (or doesn't), **which**...*
- ...causes the climax or resolution.
- ...reveals what the work values or criticizes.
- ...makes another character's change visible.

### Ask this about your book
1. Which change came first, the outside or the inside one?
2. Which choice near the end could this character not have made at the beginning?
3. Who doesn't change, and what does that show by contrast?`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Is it an external change, an internal change, or no change?',
            buckets: ['External', 'Internal', 'No change'],
            items: [
              { label: 'Krogstad is dismissed from the bank', bucket: 0, why: 'A job is a visible circumstance.' },
              { label: 'Nora stops believing that Torvald would sacrifice himself for her', bucket: 1, why: 'A belief changes. It leads to an external change when she leaves.' },
              { label: 'After the crisis, Torvald offers Nora the same protected life as before', bucket: 2, why: 'His view of marriage is the one he had in Act I.' },
              { label: 'Mrs. Linde lost her husband and has had to support herself', bucket: 0, why: 'Widowhood and money are visible circumstances, though they shape how she feels.' },
              { label: 'Krogstad gives up his plan for revenge after Mrs. Linde says she will join him', bucket: 1, why: 'His feelings change first; sending back the bond follows from that.' },
              { label: 'Nora moves out of the house', bucket: 0, why: 'Where she lives is visible. The internal change came before it.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'What usually makes a character "dynamic"?',
        choices: [
          'The character develops over the course of the narrative',
          'The character is lively and talks a great deal',
          'The character appears in every chapter',
          'The character is the hero of the story',
        ],
        answer: 0,
        explanations: [
          'Correct. Dynamic describes development, not personality.',
          'Incorrect. A lively character can stay exactly the same.',
          'Incorrect. How often a character appears doesn\'t show change.',
          'Incorrect. Minor characters and villains can be dynamic, and heroes can be unchanged.',
        ],
      },
      checkpoints: [
        {
          question: 'Which statement best explains the function of Torvald remaining largely unchanged?',
          choices: [
            'He offers Nora the same marriage at the end, which shows how much she has changed and why she leaves',
            'He is a flat character, so he does not affect the meaning of the play',
            'He changes his job, so he is really a dynamic character',
            'He stays the same because the play covers only a few days',
          ],
          answer: 0,
          explanations: [
            'Correct. It links his sameness to the resolution and to Nora\'s development.',
            'Incorrect. Labeling him isn\'t explaining him, and his sameness matters a lot.',
            'Incorrect. The new job is external; his perspective does not develop.',
            'Incorrect. Nora changes in the same few days.',
          ],
        },
        {
          question: 'In a novel, a rich man loses his fortune, and living among poor neighbors slowly makes him generous. How do the two changes relate?',
          choices: [
            'An external change leads to an internal change',
            'An internal change leads to an external change',
            'Both changes are external',
            'Only the loss of money counts as a change',
          ],
          answer: 0,
          explanations: [
            'Correct. Wealth is external; generosity is internal and comes afterward.',
            'Incorrect. The order is reversed: the money goes first.',
            'Incorrect. Becoming generous is a change in values.',
            'Incorrect. Internal changes count, and they often matter more.',
          ],
        },
      ],
      revisit:
        'Dynamic characters develop and their choices often shape the climax or resolution. External change (health, wealth) and internal ' +
        'change (beliefs, feelings) can cause each other. Unchanged characters have a function too. Finish "which..." to explain it.',
    },
    {
      id: 'SET-1.B',
      ced: 'SET-1.B (skill 2.A)',
      title: 'Setting as Society and History',
      minutes: 5,
      summary:
        'Setting is more than time and place. It includes the social, cultural and historical situation in which events happen: the laws, ' +
        'customs and beliefs that decide what characters can do.',
      body: String.raw`### Three layers beyond the room
"A Doll's House" takes place in one room at Christmas, "furnished comfortably and tastefully, but not extravagantly." The setting also has:

| Layer | In the play | How we learn it |
|---|---|---|
| **Social** | A bank manager's name must be spotless | Torvald won't borrow and fears gossip |
| **Cultural** | A wife's duty is to husband and children | "Before all else, you are a wife and a mother" |
| **Historical** | In 1879 a wife needs her husband's consent to borrow | Mrs. Linde: "a wife cannot borrow without her husband's consent" |

Take away any of these and the plot falls apart. Nora forges a signature **because** the law won't let her sign for herself.

### Find it in the text
You don't need to know the period already. Look for:
- **Rules** characters state as if they were obvious.
- **Objects** that show class or custom.
- **Punishments**: what happens to people who break the rules?

### Watch the setting change
In Act I the Christmas tree is brought in to be decorated. When Act II opens, it stands in the corner "stripped of its ornaments and with burnt-down candle-ends." It's the same room and the same holiday, but the happy surface of the home is wearing away.

### Don't let history replace the text
Background helps you read, but it isn't evidence by itself. "Women had few rights in 1879" is context. "Nora is told that a wife cannot borrow without her husband's consent" is evidence from the text.

### Ask this about your book
1. What does everyone in this world take for granted?
2. Who can't do what they want, and what stops them?
3. Would this plot work somewhere else, or fifty years later?`,
      blocks: [],
      precheck: {
        question: 'In Unit 1, setting meant time and place. What does this unit add?',
        choices: [
          'The social, cultural and historical situation of the events',
          'The weather in each scene',
          'The year the author was born',
          'The number of scenes or chapters',
        ],
        answer: 0,
        explanations: [
          'Correct. Customs, laws and beliefs are part of the setting.',
          'Incorrect. Weather is a detail of time and place, which Unit 1 already covered.',
          'Incorrect. The setting is about when the events occur, not the author\'s life.',
          'Incorrect. That is structure.',
        ],
      },
      checkpoints: [
        {
          question: 'Which detail most directly reveals the historical and legal setting of "A Doll\'s House"?',
          choices: [
            'Mrs. Linde tells Nora that a wife cannot borrow without her husband\'s consent',
            'Nora hides a bag of macaroons in her pocket',
            'The Helmers\' home has a door leading to the study',
            'Doctor Rank visits the Helmers often',
          ],
          answer: 0,
          explanations: [
            'Correct. It states a rule of that society that shapes what Nora can do.',
            'Incorrect. That reveals character and the marriage.',
            'Incorrect. That is physical setting only.',
            'Incorrect. That tells us about a friendship.',
          ],
        },
        {
          question: 'A student wants to argue that the setting traps Nora. Which sentence uses setting best?',
          choices: [
            'Because the law would not let Nora borrow in her own name, the act that saved her husband was also a crime',
            'The play is set in the 1800s, which was a long time ago',
            'The room has a piano, a stove and a table',
            'Norway is cold in winter, so Nora stays indoors',
          ],
          answer: 0,
          explanations: [
            'Correct. It explains how the social and legal situation creates her problem.',
            'Incorrect. It names a time without explaining what it does.',
            'Incorrect. It lists objects with no link to being trapped.',
            'Incorrect. The play doesn\'t suggest that weather is what holds her.',
          ],
        },
      ],
      revisit:
        'Setting includes the social, cultural and historical situation. Look for rules people state as obvious, objects and punishments. ' +
        'Nora forges because a wife can\'t borrow without consent. Context helps, but evidence comes from the text.',
    },
    {
      id: 'STR-1.K–M',
      ced: 'STR-1.K–M (skill 3.E)',
      title: 'Significant Events',
      minutes: 6,
      summary:
        'A story is told through events that relate to a conflict. Events include episodes, encounters and scenes that introduce or develop ' +
        'the plot. An event matters because of how it relates to the narrative, the conflict and the characters\' development.',
      body: String.raw`### What counts as an event
A narrative is delivered through a **series of events that relate to a conflict**. An event can be an episode, an encounter or a whole scene. It can be quiet: a letter dropping into a box is an event if it changes things.

### What makes an event significant
Size doesn't decide it. **Relationships** do. Test an event against three things:

| Relates to | Question | Krogstad's letter in the box |
|---|---|---|
| **The narrative** | What does it make happen? | It makes discovery only a matter of time |
| **The conflict** | Does it start, raise or resolve one? | It raises Nora's conflict with Krogstad |
| **Characters** | What does it show or change in someone? | It drives Nora to desperate measures |

### Same event, two descriptions
- **Summary**: "Nora dances the tarantella."
- **Function**: "Nora dances wildly to keep Torvald from the letter-box, so the performance he enjoys is also the thing hiding the truth from him."

The second one uses the event. Readers of your essay already know the plot.

### Sets of related events
Sometimes meaning comes from a pattern. Nora hides macaroons, hides the loan, then tries to hide the letter. Each secret is bigger than the last. When you find a pattern like that, write about the **set**: "Through a series of growing concealments, Ibsen..."

### Ask this about your book
1. If I removed this event, what later event couldn't happen?
2. Which conflict does it start, raise or settle?
3. Which other events does it echo?`,
      blocks: [
        {
          type: 'sim',
          sim: 'timeline-order',
          props: {
            title: 'Put the plot of "A Doll\'s House" in order',
            events: [
              { year: 1, label: 'Nora tells Mrs. Linde that she secretly borrowed money to save Torvald' },
              { year: 2, label: 'Krogstad tells Nora he knows that she forged the signature' },
              { year: 3, label: 'Torvald sends the letter dismissing Krogstad' },
              { year: 4, label: 'Krogstad leaves a letter for Torvald in the letter-box' },
              { year: 5, label: 'Nora dances to keep Torvald away from his mail' },
              { year: 6, label: 'Mrs. Linde decides the Helmers must face the truth' },
              { year: 7, label: 'Torvald reads the letter and turns on Nora' },
              { year: 8, label: 'Krogstad sends back the bond' },
              { year: 9, label: 'Nora leaves, and a door is heard shutting' },
            ],
            hideYears: true,
          },
        },
      ],
      precheck: {
        question: 'What makes an event in a novel significant?',
        choices: [
          'How it relates to the narrative, the conflict and the characters\' development',
          'How many pages it takes up',
          'Whether it involves danger or violence',
          'Whether it comes at the end of a chapter',
        ],
        answer: 0,
        explanations: [
          'Correct. Significance comes from those relationships.',
          'Incorrect. A one-line event can change everything.',
          'Incorrect. Quiet events, like a letter arriving, can matter more.',
          'Incorrect. Position can add emphasis but doesn\'t create significance alone.',
        ],
      },
      checkpoints: [
        {
          question: 'Which sentence explains the function of an event instead of summarizing it?',
          choices: [
            'Mrs. Linde\'s decision to let the letter be read forces the truth into a marriage that depends on silence',
            'Mrs. Linde talks with Krogstad while the Helmers are upstairs at a party',
            'Krogstad\'s letter is in the letter-box, and Torvald reads it after the party',
            'Mrs. Linde and Krogstad knew each other years ago',
          ],
          answer: 0,
          explanations: [
            'Correct. It says what the event does to the conflict and the marriage.',
            'Incorrect. It reports what happens and where.',
            'Incorrect. It gives the order of events without explaining their effect.',
            'Incorrect. That is background information.',
          ],
        },
        {
          question: 'Nora hides sweets, then a debt, then a letter. Why might a writer discuss these three events together?',
          choices: [
            'As a related set they show concealment growing until it can\'t be kept up',
            'Because an essay must always discuss exactly three events',
            'Because they all happen in the same scene',
            'Because each one is caused by Krogstad',
          ],
          answer: 0,
          explanations: [
            'Correct. You can explain the function of a set of related events, not just one.',
            'Incorrect. There is no required number.',
            'Incorrect. They are spread across the play.',
            'Incorrect. The sweets and the original secret have nothing to do with his threats.',
          ],
        },
      ],
      revisit:
        'Stories are events related to a conflict. An event\'s significance = its relationship to the narrative, the conflict and character ' +
        'development. State what it does, not just what happens. Look for sets of related events.',
    },
    {
      id: 'STR-1.N–Q',
      ced: 'STR-1.N–Q (skill 3.F)',
      title: 'Conflict',
      minutes: 7,
      summary:
        'Conflict is tension between competing values, either inside a character (internal) or with outside forces that obstruct them ' +
        '(external). Conflicts often intersect, and extra conflicts can heighten the main one. Inconsistencies in a text can point to conflicts of values.',
      body: String.raw`### Competing values
**Conflict** is tension between **competing values**. That's more useful than "a fight," because it tells you to name what is at stake on each side.

- **Internal** (psychological): both values are inside one character.
- **External**: an outside force obstructs the character. It can be a person, a law, a society or nature.

| Conflict | Type | Value against value |
|---|---|---|
| Nora and Krogstad | External | Her secret against his good name |
| Nora and the law | External | Love as a reason against rules that ignore reasons |
| Nora hopes for and dreads the "wonderful thing" | Internal | Proof of love against Torvald's safety |
| Nora and Torvald | External | "Duties to myself" against "a wife and a mother" |

### Conflicts intersect
Longer works have several conflicts, and two or more often **intersect**. Krogstad only blackmails Nora because Torvald means to dismiss him. Torvald's concern for his reputation, Krogstad's need for respect and Nora's secret all meet in one letter.

Extra conflicts can also **heighten the primary conflict**. If the primary conflict is between Nora and the role she plays in her marriage, then Krogstad's threat raises the pressure until the role breaks.

### Look for inconsistencies
When things in a text don't match, there may be a conflict of values or perspectives underneath.
- Torvald tells Nora he has often wished for "some great danger" so that he could risk everything for her sake. Then the danger comes, and he calls her "a hypocrite, a liar."
- He says, "no man would sacrifice his honour for the one he loves." Nora answers, "It is a thing hundreds of thousands of women have done."

The first contrast sets his words against his actions. The second sets two views of honor side by side.

### Ask this about your book
1. What does each side of this conflict value?
2. Where do two conflicts meet in one scene?
3. Where does the text seem to contradict itself, and whose values clash there?`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Internal or external conflict?',
            buckets: ['Internal', 'External'],
            items: [
              { label: 'Krogstad threatens to show Torvald the forged bond', bucket: 1, why: 'Another person obstructs Nora.' },
              { label: 'Nora longs for Torvald to take the blame and is terrified that he will', bucket: 0, why: 'Two values pull against each other inside one character.' },
              { label: 'The law treats Nora\'s signature as a crime, whatever her reason', bucket: 1, why: 'A society\'s rules are an outside force.' },
              { label: 'Hamlet wants revenge but doubts whether he should act', bucket: 0, why: 'The struggle is in his own mind, even though it is about Claudius.' },
              { label: 'Frankenstein\'s creature is driven out of the De Laceys\' cottage', bucket: 1, why: 'Other people\'s fear stands between him and what he wants.' },
              { label: 'A soldier must choose between obeying orders and his conscience', bucket: 0, why: 'Duty and conscience compete within him. The orders come from outside, but the conflict described is his choice.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'Which is the best definition of conflict in literature?',
        choices: [
          'Tension between competing values',
          'A physical fight between two characters',
          'A disagreement that is settled by the end',
          'Any scene in which someone is angry',
        ],
        answer: 0,
        explanations: [
          'Correct. The values can compete inside a character or between a character and an outside force.',
          'Incorrect. A fight can show a conflict, but most conflicts are never physical.',
          'Incorrect. Many conflicts are left unresolved.',
          'Incorrect. Anger is a feeling; a conflict needs something competing.',
        ],
      },
      checkpoints: [
        {
          question: 'Torvald dismisses Krogstad, who then uses Nora\'s secret to try to keep his post. What does this show about conflict in the play?',
          choices: [
            'Separate conflicts intersect, and Krogstad\'s heightens Nora\'s',
            'The play has only one conflict, between Torvald and Krogstad',
            'Krogstad\'s conflict is internal, so it does not affect Nora',
            'Conflicts must be resolved one at a time',
          ],
          answer: 0,
          explanations: [
            'Correct. His struggle over his job collides with hers over the loan and raises the pressure on her marriage.',
            'Incorrect. Nora has conflicts of her own.',
            'Incorrect. He threatens her directly, so it clearly affects her.',
            'Incorrect. Here they come to a head together.',
          ],
        },
        {
          question: 'Torvald says he wishes some danger would let him risk everything for Nora, then turns on her when he reads the letter. How could a writer best use this inconsistency?',
          choices: [
            'As a contrast showing that he values his reputation above the sacrifice he imagines',
            'As a sign that the playwright forgot the earlier line',
            'As proof that Torvald never spoke kindly to Nora',
            'As a reason to leave the scene out of the essay',
          ],
          answer: 0,
          explanations: [
            'Correct. Inconsistencies can create contrasts that represent conflicts of values.',
            'Incorrect. The lines come close together, which makes the contrast sharper.',
            'Incorrect. He often speaks kindly; that is what makes the contrast work.',
            'Incorrect. Tension like this is some of the best evidence you can find.',
          ],
        },
      ],
      revisit:
        'Conflict = tension between competing values. Internal: within a character. External: an outside force. Conflicts intersect, and ' +
        'extra ones can heighten the primary one. Inconsistencies may show conflicts of values.',
    },
    {
      id: 'LAN-1.D–E',
      ced: 'LAN-1.D–E (skills 7.A, 7.B)',
      title: 'Writing a Thesis',
      minutes: 7,
      summary:
        'A thesis states an interpretation of the work that needs defending with evidence and a line of reasoning. It may preview how the ' +
        'argument will develop, but it doesn\'t have to list your points, literary elements or evidence.',
      body: String.raw`### From paragraph to essay
In Units 1 and 2 you wrote paragraphs: a **claim** that needs defending, plus **evidence**. An essay needs one claim above all the others. That's the **thesis**: your **interpretation of the work**, which the whole essay defends.

### Four sentences, one thesis
Prompt: *analyze how a character's secret contributes to an interpretation of the work as a whole.*

| Attempt | Verdict |
|---|---|
| "Nora's secret contributes to the meaning of the play." | **Restates** the prompt |
| "Nora borrows money and hides it from Torvald." | **Plot**: no one could disagree |
| "Everyone has secrets, and secrets hurt people." | **General**: not about this play |
| "Nora's secret holds her marriage together by hiding who she is, so the truth has to end it." | **Thesis**: an interpretation you can defend |

On the exam, the thesis is worth **1 of the 6 points**. It can go anywhere in the essay and can be more than one sentence if the sentences are close together.

${steps({
  title: 'Build a thesis from a prompt',
  steps: [
    { title: 'Name the part the prompt asks about', body: 'The prompt asks about a secret. In this play: the forged loan Nora hides from Torvald.' },
    { title: 'Ask what it does', body: 'It lets Torvald go on believing in a helpless wife. It lets Nora go on believing in a heroic husband.' },
    { title: 'Ask what that says about the whole work', body: 'Both beliefs are false. The marriage is a performance that only works while nobody tells the truth.' },
    { title: 'Join the two', body: '**What it does**, then **what it shows about the work**. Use "by," "because" or "so" to connect them.' },
    { title: 'Test it', body: 'Could a careful reader disagree? Someone could say Torvald truly loves her and simply panics. So it needs defending. Is there evidence in the play? Yes.' },
  ],
  answer: 'Nora\'s secret holds her marriage together by hiding who she is, so the truth, once it comes out, has to end it.',
})}

### You don't have to list three things
A thesis **may preview** your line of reasoning. It **doesn't have to** list your points, the literary elements or the evidence. "Ibsen uses symbolism, conflict and dialogue to show Nora's change" lists tools and never says what the change means.

### Ask this about your book
Finish this sentence for your class's novel: *By (what the author does with the prompt's topic), (title) suggests that (an idea about people or society).* Then remove anything a reader couldn't dispute.`,
      blocks: [],
      precheck: {
        question: 'What does a thesis in a literary essay have to do?',
        choices: [
          'State an interpretation that needs defending with evidence and reasoning',
          'List the three literary devices the essay will cover',
          'Summarize the plot in one sentence',
          'Repeat the prompt in the writer\'s own words',
        ],
        answer: 0,
        explanations: [
          'Correct. Without an interpretation there is nothing to defend.',
          'Incorrect. A thesis may preview the argument, but no list is required.',
          'Incorrect. A summary can\'t be disputed.',
          'Incorrect. Restating the prompt doesn\'t earn the thesis point.',
        ],
      },
      checkpoints: [
        {
          question: 'Prompt: analyze how a character\'s response to an unjust rule contributes to an interpretation of the work. Which sentence would earn the thesis point?',
          choices: [
            'By having Nora break a law she calls foolish out of love, Ibsen questions a society that judges women by rules they had no part in making',
            'In A Doll\'s House, Nora responds to an unjust rule in a way that affects the whole work',
            'Nora forges her father\'s signature because she is not allowed to borrow money by herself',
            'Unjust rules have existed in every society throughout history',
          ],
          answer: 0,
          explanations: [
            'Correct. It interprets what her response says about the society in the play.',
            'Incorrect. It restates the prompt with the title added.',
            'Incorrect. It is accurate, but it is a plot fact that needs no defense.',
            'Incorrect. It is a generalization that isn\'t about the work.',
          ],
        },
        {
          question: 'A student is told, "Your thesis is weak because it doesn\'t list three points." What is the best response?',
          choices: [
            'A thesis may preview the line of reasoning, but it isn\'t required to list points, elements or evidence',
            'The advice is right: a thesis needs exactly three points',
            'A thesis should never give any hint of how the argument will develop',
            'The thesis should list quotations instead of points',
          ],
          answer: 0,
          explanations: [
            'Correct. What it must have is a defensible interpretation.',
            'Incorrect. There is no required number of points.',
            'Incorrect. Previewing the reasoning is allowed and can help.',
            'Incorrect. Specific evidence belongs in the body paragraphs.',
          ],
        },
      ],
      revisit:
        'Thesis = an interpretation of the work that needs defending. Not a restated prompt, plot fact or generalization. It may preview ' +
        'the reasoning but needn\'t list points. Test: could a careful reader disagree, and is there evidence?',
    },
    {
      id: 'LAN-1.F–L',
      ced: 'LAN-1.F–L (skills 7.C–7.E)',
      title: 'Line of Reasoning, Evidence and Commentary',
      minutes: 9,
      summary:
        'A line of reasoning is the logical sequence of claims that defends the thesis. Commentary explains how evidence supports a claim ' +
        'and how claims support the thesis. Evidence should be chosen on purpose and be sufficient in quantity and quality.',
      body: String.raw`### The parts of a full essay
- **Thesis**: the interpretation.
- **Line of reasoning**: the **logical sequence of claims** that together defend it.
- **Evidence**: details from the text for each claim.
- **Commentary**: your explanation of how the evidence supports the claim, and how the claim supports the thesis.

A line of reasoning isn't a list. Each claim should need the one before it. Try joining your topic sentences with "so," "but then" or "which means." If they only join with "also," you have a list.

> Nora must act helpless to keep the secret. **So** the secret becomes a test of whether Torvald would protect the real Nora. **But then** the truth comes out and he protects himself, **which means** the marriage was a performance on both sides.

### Evidence with a job
Writers use evidence to **illustrate, clarify, exemplify, associate, amplify or qualify** a point. If you can't say which job a quotation is doing, cut it.

Evidence is **sufficient** when both its **quantity and quality** support the line of reasoning. One exact moment beats three vague ones, but one moment can't carry a whole essay.

You won't have the book with you for Question 3, so exact quotations aren't required. Precise paraphrase works: the bag of macaroons, the stripped tree, the returned ring.

${steps({
  title: 'Turn summary into commentary',
  steps: [
    { title: 'Start with the evidence', body: 'When the bond comes back, Torvald shouts, "I am saved!" Nora asks, "And I?"' },
    { title: 'Avoid retelling it', body: '"This shows that Torvald is happy and Nora asks a question." The reader already knows that.' },
    { title: 'Say what the detail means', body: 'He thinks of himself first. She has to ask to be included.' },
    { title: 'Tie it to the claim', body: 'So his anger was never about right and wrong. It was about the danger to his own name.' },
    { title: 'Tie the claim to the thesis', body: 'That ends the belief Nora\'s secret was protecting: that behind the performance was a man who would sacrifice himself for her.' },
  ],
  answer: 'Two or three sentences of commentary for each piece of evidence is a good habit. "This shows" is only a start; say what, and why it matters.',
})}

### You can start from either end
Working out an interpretation is **recursive**. Sometimes you notice details, and a line of reasoning forms. Sometimes you have an idea, then go looking for evidence and find you need to change it. Changing your thesis after planning is normal.

### Clear sentences
Grammar and mechanics matter because they let a reader follow you. On the rubric, errors that **interfere with communication** can cost the fourth evidence-and-commentary point. A few slips won't.

### How Question 3 is scored
| Row | Points | For full credit |
|---|---|---|
| Thesis | 1 | A defensible interpretation |
| Evidence and commentary | 4 | Specific evidence for every claim, consistently explained |
| Sophistication | 1 | A complex argument, not one fancy phrase |

Use the planner to see what moves each row.`,
      blocks: [{ type: 'sim', sim: 'argument-lab' }],
      precheck: {
        question: 'What is a line of reasoning?',
        choices: [
          'The logical sequence of claims that work together to defend the thesis',
          'A summary of the plot in the order it happens',
          'The first sentence of each paragraph copied into the introduction',
          'A list of quotations arranged by page number',
        ],
        answer: 0,
        explanations: [
          'Correct. Commentary is what makes the connections between those claims clear.',
          'Incorrect. Plot order isn\'t an argument.',
          'Incorrect. Topic sentences can show the line of reasoning, but copying them doesn\'t create one.',
          'Incorrect. Quotations are evidence; they need claims and commentary.',
        ],
      },
      checkpoints: [
        {
          question: 'Evidence: Nora copied papers late into the night to repay the loan and says it was "like being a man." Which sentence is commentary rather than summary?',
          choices: [
            'Her pleasure in the work suggests she wants the independence that her role as Torvald\'s "little squirrel" denies her',
            'This shows that Nora copied papers at night and it felt like being a man',
            'Nora had to do the copying the winter before the play begins',
            'Nora also earned money from needlework and embroidery',
          ],
          answer: 0,
          explanations: [
            'Correct. It interprets the detail and connects it to an idea about her role.',
            'Incorrect. It repeats the evidence after "this shows."',
            'Incorrect. It adds a fact about when, not an explanation.',
            'Incorrect. That is more evidence, not commentary.',
          ],
        },
        {
          question: 'An essay on "A Doll\'s House" has a strong thesis and a specific quotation in every paragraph, but it explains only the first one. According to the rubric, what holds back its evidence-and-commentary score?',
          choices: [
            'It doesn\'t consistently explain how the evidence supports the line of reasoning',
            'It needs more quotations in each paragraph',
            'It should summarize the plot more fully first',
            'It should use a different book from the suggested list',
          ],
          answer: 0,
          explanations: [
            'Correct. The top score needs consistent explanation, not only specific evidence.',
            'Incorrect. The evidence is already specific for every claim; explanation is missing.',
            'Incorrect. The prompt says not to merely summarize the plot.',
            'Incorrect. Any suitable work of fiction is allowed, on or off the list.',
          ],
        },
      ],
      revisit:
        'Line of reasoning = logical sequence of claims ("so," "but then," not "also"). Commentary connects evidence to claim and claim to ' +
        'thesis. Evidence: right job, enough quantity and quality. Interpretation is recursive. Question 3 = 1 + 4 + 1 points.',
    },
  ],
};

export default pack;
