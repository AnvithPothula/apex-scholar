/**
 * AP English Literature and Composition Unit 9: Longer Fiction or Drama III —
 * study pack. The course's last unit.
 *
 * Written against the AP English Literature and Composition CED effective Fall
 * 2024 (Unit 9, printed pages 103–110). The CED doesn't number topics, so
 * sections follow the unit's essential knowledge codes: characters who change
 * or don't (CHR-1.AE–AF), responses to the resolution (CHR-1.AG),
 * inconsistencies and what they affect (CHR-1.AH), events and competing values
 * (STR-1.AI), suspense and catharsis (STR-1.AJ–AK), what isn't shown
 * (STR-1.AL), unresolved endings (STR-1.AM), several perspectives (NAR-1.X),
 * a narrator who changes (NAR-1.Y–Z) and literary argument about a whole work
 * (LAN-1.D–K, U). Unit 6 taught Question 3 itself, so this pack only builds on
 * it.
 *
 * The CED requires no particular work; its sample activities use Hamlet. Two
 * public-domain works carry the unit: Hamlet (Project Gutenberg #1524) and
 * Charles Dickens's Great Expectations (#1400; chapter numbers follow that
 * text). Dickens's first ending is quoted from John Forster's Life of Charles
 * Dickens (#25851), which also reports why he changed it.
 *
 * One new simulation, secrets-lab, written for this unit. Nothing was adapted
 * from the textbooks in the textbook map.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const order = (title, instruction, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, hideYears: true, instruction, events: events.map((label, i) => ({ year: i + 1, label })) } });

const pack = {
  slug: 'ap-english-literature-and-composition/unit-9',
  subject: 'AP English Literature and Composition',
  unit: 'Unit 9: Longer Fiction or Drama III',
  examWeight: '15–18% of the multiple-choice section, together with Units 3 and 6',
  intro:
    'This unit is about whole works: how a long story builds, breaks and ends, and what its ending makes you rethink. ' +
    'The examples come from “Hamlet” and “Great Expectations,” and they give away both endings. You don’t need to have read either one. Each section ends with questions for the book or play that you plan to write about.',
  sections: [
    {
      id: 'CHR-1.AE–AF',
      ced: 'CHR-1.AE–AF (skill 1.B)',
      title: 'Who Changes, and Who Doesn’t',
      minutes: 9,
      summary:
        'Minor characters often stay the same because the story isn’t about them. When an important character changes, or refuses to, that choice shapes what the whole work means.',
      body: String.raw`### The two stories in a minute
**Hamlet** (Shakespeare, around 1600): A ghost tells Prince Hamlet that his uncle Claudius, now the King, murdered Hamlet's father. Hamlet promises revenge, pretends to be mad, and delays. By the end, both of them are dead, along with Hamlet's mother, Queen Gertrude, and the young nobleman Laertes.

**Great Expectations** (Dickens, 1860–61): Pip, an orphan raised by his sister and her kind husband, the blacksmith **Joe**, helps an escaped convict. Later he visits the rich and bitter **Miss Havisham** and falls in love with **Estella**, the girl she has raised. When a secret giver makes him a gentleman, he becomes ashamed of Joe. Then he learns that his money came from the convict, **Magwitch**.

### Why minor characters stay the same
Rosencrantz and Guildenstern are school friends who spy on Hamlet for the King. They never learn or change. The play doesn't follow their inner lives. They have a **job**: to move the plot, and to show Hamlet that old friends can be bought.

So "this character is flat" isn't a complaint. Ask what the character is **for**.

### Why staying the same can matter
Joe hardly changes in more than twenty years. He is an important character, so this means something. He is the fixed point that shows how far **Pip** has moved:

- When Pip is a boy, Joe is his best friend.
- When Pip is a gentleman, he admits that he would pay to keep Joe away.
- When Pip falls ill and into debt, Joe nurses him, pays the debt, and leaves quietly.

Joe is the same man each time. **Pip's view of him** is what changes.

### Three questions
| Pattern | Ask |
|---|---|
| **Changes** | What causes it, and what does it cost? |
| **Stays the same, minor** | What job does this character do? |
| **Stays the same, major** | Is this strength, blindness, or a measure for others? |

### In a sentence
*Because Joe never changes, Dickens can use him as a measure: the reader sees Pip's pride by how small Joe begins to look to him.*

### For your own book
Who changes most? Who refuses to change? Put them side by side.`,
      blocks: [
        sort('What is the character’s part in the story?', ['Changes in an important way', 'Stays the same, and it matters', 'Stays the same to do a job'],
          ['Pip learns to value the people he was ashamed of', 'Changes in an important way', 'His view of worth turns around.'],
          ['Joe is as gentle at the end as he was at the start', 'Stays the same, and it matters', 'He is the measure of Pip’s change.'],
          ['Osric, a courtier, carries the invitation to the fencing match', 'Stays the same to do a job', 'He moves the plot to its last scene.'],
          ['Rosencrantz obeys the King from first to last', 'Stays the same to do a job', 'He serves the plot and shows what loyalty is worth at this court.'],
          ['Miss Havisham, bitter for decades, begs for forgiveness', 'Changes in an important way', 'Her change makes you rethink her revenge.']),
      ],
      precheck: ask('Why do minor characters often stay the same?',
        ['The narrative isn’t focused on their development', 'They may exist to move the plot or to meet the main characters.'],
        ['Authors forget about them', 'Their role is usually deliberate.'],
        ['Only heroes are allowed to change', 'Villains and others can change as well.'],
        ['They always die early', 'Many live to the end without changing.']),
      checkpoints: [
        ask('How does Joe’s lack of change contribute to “Great Expectations”?',
          ['It gives the reader a steady point against which Pip’s changes can be seen', 'The same man looks different to Pip as Pip changes.'],
          ['It shows that Dickens didn’t develop him enough', 'His steadiness has a purpose.'],
          ['It proves that Joe isn’t important', 'He matters because he is steady.'],
          ['It shows that nobody in the novel can change', 'Pip and Miss Havisham both change.']),
        ask('Which claim about a character who doesn’t change is strongest?',
          ['By keeping the servant loyal in every scene, the author makes the master’s betrayals look worse each time.', 'It explains what the sameness does to our view of someone else.'],
          ['The servant is a static character.', 'It gives a label and stops.'],
          ['The servant doesn’t change because he is boring.', 'It judges and doesn’t analyze.'],
          ['The servant appears in most chapters.', 'It is a fact without an interpretation.']),
      ],
      revisit:
        'A minor character may stay the same just to serve the plot. A major one who changes, or won’t, affects the meaning of the work. Name the pattern, its cause or job, and what it makes you see.',
    },
    {
      id: 'CHR-1.AG',
      ced: 'CHR-1.AG (skill 1.E)',
      title: 'How Characters Meet the Ending',
      minutes: 8,
      summary:
        'What characters say and do when the story resolves shows what they value. Watch for a response that doesn’t match the person they have been.',
      body: String.raw`### The last test
A resolution puts pressure on everyone at once. Nobody has time to pretend. So compare the **last response** with the **earlier pattern**.

### Hamlet
**Before.** Hamlet blames himself for not acting. In Act 4 he watches an army march to war over a small piece of land and wonders why he can't move:

> Now whether it be  
> Bestial oblivion, or some craven scruple  
> Of thinking too precisely on th'event

(*craven scruple* = cowardly doubt; *event* = outcome)

**At the end.** Horatio offers to cancel the fencing match. Hamlet answers:

> If it be now, 'tis not to come; if it be not to come, it will be now; if it be not now, yet it will come. The readiness is all.

The man who had to think everything through now accepts that he can't control the outcome. Is this **wisdom**, or is he **giving up**? The play supports both, so a good essay deals with both.

### Laertes
He cheats with a poisoned sword. Then, dying, he tells the truth and says, "Exchange forgiveness with me, noble Hamlet." In a few lines he goes from revenge to mercy.

### The King
Gertrude reaches for the poisoned cup. He says, "Gertrude, do not drink," and then does nothing more. As she dies, he explains, "She swoons to see them bleed." In his last speech he asks his friends to defend him.

He claimed to love her. At the end he protects **his secret** and **himself**.

### Use a small table
| Character | Earlier, then at the end | What it reveals |
|---|---|---|
| **Hamlet** | Must be certain, then says "The readiness is all" | He can accept what he can't know |
| **Laertes** | Would do anything for revenge, then asks for forgiveness | His honor comes back when revenge has failed |
| **The King** | Speaks lovingly to the Queen, then lets her drink | Power came first |

### For your own book
Find the last thing your main character **says** and **does**. Would the character from chapter 1 have done it?`,
      blocks: [
        sort('Does the response fit the character’s earlier pattern?', ['Fits the pattern', 'Breaks the pattern'],
          ['Laertes, who planned a secret murder, confesses everything', 'Breaks the pattern', 'Honesty replaces the plot.'],
          ['The King lies about why the Queen has fallen', 'Fits the pattern', 'He has hidden his crimes from the start.'],
          ['Hamlet goes to the match without trying to be certain of the outcome', 'Breaks the pattern', 'Earlier he needed proof.'],
          ['Joe pays Pip’s debt and doesn’t mention it to him in person', 'Fits the pattern', 'His kindness has always been quiet.'],
          ['Miss Havisham, who trained Estella to break hearts, weeps for Pip', 'Breaks the pattern', 'She finally sees what she has done.']),
      ],
      precheck: ask('What can a character’s response to the resolution show?',
        ['The values that matter most to that character', 'Pressure brings them out.'],
        ['The number of chapters in the book', 'This has no connection with the response.'],
        ['The author’s real opinion, stated directly', 'A character isn’t the author.'],
        ['That the plot has no conflict', 'A resolution comes out of conflict.']),
      checkpoints: [
        ask('The King says “Gertrude, do not drink” but doesn’t stop her. What does this suggest?',
          ['He would rather lose her than reveal his plan', 'Words come, but no action that would expose him.'],
          ['He doesn’t know that the cup is poisoned', 'He prepared it.'],
          ['He wants her to win the match', 'She isn’t fencing.'],
          ['He has decided to confess', 'He lies as she falls.']),
        ask('Which sentence uses Hamlet’s “The readiness is all” best?',
          ['After demanding certainty for so long, Hamlet finds peace in admitting that he can’t have it, though the calm comes too late to save him.', 'It sets the response against the earlier pattern and keeps a complexity.'],
          ['Hamlet says “The readiness is all” in Act 5.', 'It only locates the line.'],
          ['Hamlet is ready for the match because he has practiced.', 'It misses the wider meaning.'],
          ['The line shows that Hamlet is a good person.', 'It is too general to be useful.']),
      ],
      revisit:
        'Compare the last words and actions with the earlier pattern. If they match, say what stayed true. If they don’t, say what the pressure of the ending brought out.',
    },
    {
      id: 'CHR-1.AH',
      ced: 'CHR-1.AH (skill 1.E)',
      title: 'One Inconsistency, Many Effects',
      minutes: 8,
      summary:
        'When a character does something unexpected, it changes how you read more than that character. It can change other characters, events, conflicts, settings and the narrator’s view.',
      body: String.raw`### Two Miss Havishams
She was left on her wedding day. Decades later she still wears the dress, with every clock stopped at twenty minutes to nine. She raises Estella to break men's hearts.

**Chapter 29.** She pushes Pip toward pain:

> If she favours you, love her. If she wounds you, love her.

**Chapter 49.** Estella has married someone else, and Miss Havisham sees Pip suffer. She falls to the ground:

> "What have I done! What have I done!"

The woman who planned the wound is horrified by it.

### Follow the effects outward
Unit 6 asked what an inconsistency shows about the character. Now ask what **else** it changes.

| It affects... | How |
|---|---|
| **Her** | She isn't only a villain. She repeated her own injury on someone else. |
| **Estella** | Her coldness looks less like cruelty and more like damage. "I am what you have made me," she once said. |
| **An earlier event** | "Love her!" now sounds desperate as well as cruel. |
| **The conflict** | Pip's enemy is no longer a person. It is what pain does when it is passed on. |
| **The setting** | The stopped clocks looked like loyalty to grief. Now they look like a waste. |
| **The narrator** | Pip forgives her, and adds that his own life has been "a blind and thankless one." |

You won't use every row. Choose the **two or three** that support your interpretation.

### In "Hamlet"
Hamlet delays for most of the play, but in Act 3 he kills Polonius in a second, through a curtain, without looking. If he can act that fast, his delay isn't simple slowness. So what is it? That single event changes how you read every speech before it.

${steps({
  title: 'From an unexpected act to a claim about the whole work',
  steps: [
    { title: 'Name the surprise', body: 'Miss Havisham begs Pip to forgive her.' },
    { title: 'Name what you had believed', body: 'She enjoys her revenge and has no pity.' },
    { title: 'Look back', body: 'She has kept her own wound open for decades. She has never been free.' },
    { title: 'Look sideways', body: 'Estella and Pip were both shaped by that wound.' },
    { title: 'Make the claim', body: 'Say what the novel suggests about pain that is never put down.' },
  ],
  answer: 'Miss Havisham’s collapse turns her from a villain into a warning: the novel suggests that a grief kept alive for revenge finally injures everyone except the person who caused it.',
})}

### For your own book
Find one moment that surprised you. List everything it made you reread.`,
      blocks: [
        sort('What does the unexpected act mainly make you reread?', ['Another character', 'An earlier event', 'The conflict itself'],
          ['The strict father cries at his daughter’s wedding. Now the letter he burned in chapter 2 looks like fear.', 'An earlier event', 'The burning gets a new cause.'],
          ['The loyal friend admits that he was paid. Now you wonder what the hero’s other friends want.', 'Another character', 'Suspicion spreads to other people.'],
          ['The two enemies help each other. Now the real opponent seems to be the war.', 'The conflict itself', 'The sides have changed.'],
          ['Miss Havisham weeps, and Estella’s coldness begins to look like an injury.', 'Another character', 'Estella changes in your eyes without doing anything.'],
          ['The king gives up his crown. Now his first speech about duty sounds like a complaint.', 'An earlier event', 'You hear the speech in a new way.']),
      ],
      precheck: ask('A character acts in a way you didn’t expect. What should you do in an essay?',
        ['Ask what the surprise makes you see differently', 'It can affect characters, events, conflicts and settings.'],
        ['Ignore it, because it spoils your thesis', 'Evidence that resists your thesis is often the best evidence.'],
        ['Call it a mistake by the author', 'Assume a purpose first and test it.'],
        ['Retell the whole scene', 'Summary doesn’t explain the effect.']),
      checkpoints: [
        ask('How does Miss Havisham’s “What have I done!” affect a reader’s view of Estella?',
          ['It suggests that Estella was harmed by her upbringing and isn’t simply cruel', 'The guilt points back to the person who trained her.'],
          ['It proves that Estella never existed', 'Estella is a central character.'],
          ['It shows that Estella forgives Miss Havisham', 'Estella isn’t present and says nothing here.'],
          ['It makes Estella responsible for the stopped clocks', 'Miss Havisham stopped them long before.']),
        ask('Hamlet kills Polonius without hesitating. Why is this useful evidence?',
          ['It complicates the idea that he is simply unable to act', 'You need a better explanation for his delay.'],
          ['It shows that he hated Polonius most of all', 'He hoped it was the King.'],
          ['It proves that he is no longer thinking about revenge', 'He strikes because he hopes that it is the King.'],
          ['It has nothing to do with the main conflict', 'It gives Laertes his own reason for revenge.']),
      ],
      revisit:
        'Name the surprise and what you had believed. Then follow it outward: other characters, earlier events, the conflict, the setting, the narrator. Keep the effects that support one claim.',
    },
    {
      id: 'STR-1.AI',
      ced: 'STR-1.AI (skill 3.E)',
      title: 'Events Where Values Collide',
      minutes: 8,
      summary:
        'A significant event often forces two systems of value against each other. Name both, and explain what the event shows about each.',
      body: String.raw`### What makes an event significant?
It isn't the noise. A quiet scene can matter more than a battle. An event is **significant** when something is **decided** by it, especially a question about what people should value.

### The prayer (Act 3, scene 3)
The King is on his knees, alone. Hamlet comes in behind him with a sword.

> Now might I do it pat, now he is praying.

(*pat* = easily, at the right moment)

He stops. A man killed while he prays might go to heaven, and Hamlet's father had no chance to pray.

| Value system | What it asks |
|---|---|
| **Revenge** | Kill the murderer now |
| **Religion** | A soul's fate depends on its state at death |

Hamlet uses his **religion** to plan a worse **revenge**. The two systems don't cancel each other. They mix, and the mixture is disturbing.

Then the King stands up and says:

> My words fly up, my thoughts remain below.

He wasn't able to pray at all. Hamlet waited for nothing.

### The convict's return (chapter 39)
A rough old man climbs the stairs to Pip's rooms. He is Magwitch, and he is proud: he has worked for years to make Pip a gentleman. Pip feels "abhorrence."

| Value system | What it says |
|---|---|
| **Class** | A gentleman's money should have a clean history |
| **Gratitude** | Someone who has given you everything deserves love |

Until this night, Pip thought that class and goodness went together. This event pulls them apart.

### Related events make a line
Single events matter more when you connect them. Three sons in "Hamlet" lose their fathers: **Hamlet** thinks, **Laertes** storms the palace, and **Fortinbras** gathers an army and, in the end, gets the crown. Each one answers the same question: what does a son owe a dead father?

### Write it
*In sparing the King, Hamlet chooses damnation over simple death, and the play asks whether a revenge that careful is still justice.*

### For your own book
Choose one event. Finish the sentence: "Here, ___ has to choose between ___ and ___."`,
      blocks: [
        sort('Which value does each detail from “Great Expectations” belong to?', ['Class and appearance', 'Loyalty and gratitude'],
          ['Pip hopes that no one important will see Joe in London', 'Class and appearance', 'He is afraid of being judged.'],
          ['Magwitch lives roughly so that Pip can live smoothly', 'Loyalty and gratitude', 'He never forgot a boy who helped him.'],
          ['Pip holds Magwitch’s hand in court and until his death', 'Loyalty and gratitude', 'He no longer cares who sees him.'],
          ['Estella mocks Pip’s coarse hands and thick boots', 'Class and appearance', 'This is where his shame begins.'],
          ['Joe pays Pip’s debt', 'Loyalty and gratitude', 'He asks for nothing.']),
      ],
      precheck: ask('What makes an event in a plot significant?',
        ['It decides or reveals something about a conflict of values', 'Its meaning matters more than its size.'],
        ['It is loud or violent', 'A quiet conversation can matter more.'],
        ['It takes up many pages', 'Length isn’t the test.'],
        ['It happens at the end', 'Significant events can come anywhere.']),
      checkpoints: [
        ask('What two value systems meet when Hamlet finds the King praying?',
          ['The duty to take revenge and religious belief about the soul', 'Hamlet uses the second to shape the first.'],
          ['Love and money', 'Neither is the issue in this scene.'],
          ['Class and education', 'These belong to Pip’s story.'],
          ['Friendship and war', 'The scene is about a murderer’s soul.']),
        ask('Why is the convict’s return in chapter 39 significant?',
          ['It breaks Pip’s belief that being a gentleman makes a person good', 'His fine life was paid for by a man he despises.'],
          ['It is the first time that Pip has visitors', 'Visitors aren’t the point.'],
          ['It shows that Pip never liked his money', 'He enjoyed it and spent too much of it.'],
          ['It proves that Miss Havisham was his benefactor', 'It proves that she wasn’t.']),
      ],
      revisit:
        'A significant event decides something. Name the two values that meet there, say what each asks for, and connect the event with others that raise the same question.',
    },
    {
      id: 'STR-1.AJ–AK',
      ced: 'STR-1.AJ–AK (skills 3.E, 3.F)',
      title: 'Suspense and Release',
      minutes: 9,
      summary:
        'Events pile up and run into each other, and you begin to wait for something. When the tension finally breaks, the emotional release is called catharsis.',
      body: String.raw`### Surprise or suspense?
- **Surprise:** something happens that you didn't see coming.
- **Suspense:** you see it coming and can't stop it.

Suspense lasts longer, because it uses what you **know**. A writer builds it by letting events **collide** and **accumulate**: each one narrows the way out.

### How "Hamlet" builds it
By the end of Act 4:
- Hamlet has killed Polonius, so **Laertes** wants revenge.
- The King's letter has failed, so he needs a **new plan**.
- Laertes has a poisoned sword. The King adds a poisoned cup.

Three separate lines have run into one another. All of them lead to a fencing match, which looks like a **game**. Almost everyone on the stage thinks so. You don't.

### Try it
Move through the play and compare what **you** know with what one character knows. Watch where the gap is widest.

### Catharsis
The Queen drinks. Hamlet is cut, then Laertes. Laertes tells the truth. Within a few lines, every secret comes out, and Hamlet kills the King.

The **catharsis** is the moment when this built-up feeling is released. It doesn't have to be happy. An audience can feel pity, horror and relief together.

Look for it at the point where the central conflict **resolves**. Then ask what is released:

| In the work | What was held back |
|---|---|
| **Hamlet, Act 5** | Secrets, revenge, grief |
| **Great Expectations, chapter 57** | Pip's shame. "O God bless this gentle Christian man!" he whispers to Joe. |

### What to write
Don't stop at "this creates suspense." Say **what** we are made to fear or hope for, and what that fear teaches.

*Because we know that the cup is poisoned, the Queen's cheerful toast becomes unbearable, and we feel how ordinary the last moment before a disaster can be.*

### For your own book
What did you know before the main character did? How long did you have to wait?`,
      blocks: [
        { type: 'sim', sim: 'secrets-lab', props: {} },
        order('How the end of “Hamlet” comes together', 'put the events in the order that they happen',
          'Hamlet kills Polonius behind the curtain',
          'The King sends Hamlet to England with a deadly letter',
          'The King and Laertes plan the fencing match',
          'The Queen drinks from the poisoned cup',
          'Laertes tells Hamlet the truth',
          'Hamlet kills the King'),
        sort('Surprise or suspense?', ['Surprise', 'Suspense'],
          ['The reader has seen the thief hide in the closet. The owner comes home humming.', 'Suspense', 'You know something that the owner doesn’t.'],
          ['A door opens, and it is the brother everyone thought was dead.', 'Surprise', 'Nothing prepared you.'],
          ['The bridge is cracked. Chapter by chapter, the train gets nearer.', 'Suspense', 'Each chapter narrows the way out.'],
          ['On the last page, the narrator turns out to be a dog.', 'Surprise', 'The fact was hidden until then.'],
          ['We have read the letter that she hasn’t opened.', 'Suspense', 'We wait for her to find out.']),
      ],
      precheck: ask('What is catharsis?',
        ['The emotional release when built-up tension or conflict resolves', 'It can include pity, fear and relief.'],
        ['The first event of the plot', 'That comes before tension has built up.'],
        ['A happy ending', 'A tragic ending can bring release too.'],
        ['A character’s hidden motive', 'It is something the audience feels when tension breaks.']),
      checkpoints: [
        ask('Why is the fencing match in “Hamlet” so tense for the audience?',
          ['The audience knows about the sword and the cup, and Hamlet doesn’t', 'The gap in knowledge makes a game look deadly.'],
          ['The audience doesn’t know who planned it', 'The audience watched the plan being made.'],
          ['Fencing is always tense', 'The knowledge, not the sport, makes the tension.'],
          ['Hamlet has said that he will lose', 'He says that he expects to do well at the odds.']),
        ask('Which sentence best explains the function of suspense?',
          ['By letting us see every trap before Hamlet does, Shakespeare makes his calm look both noble and terribly exposed.', 'It says what we know, and what the feeling adds to our view of him.'],
          ['Shakespeare uses suspense to keep the audience interested.', 'This could be said of almost any play.'],
          ['There is a lot of suspense in Act 5.', 'It only points to it.'],
          ['The suspense ends when the play ends.', 'It describes the timing and not the function.']),
      ],
      revisit:
        'Events collide and accumulate, and each narrows the way out. Suspense comes from knowing more than a character does. Catharsis is the release when the conflict resolves. Say what is feared and what is released.',
    },
    {
      id: 'STR-1.AL',
      ced: 'STR-1.AL (skill 3.F)',
      title: 'What You Never See',
      minutes: 6,
      summary:
        'An unseen person or an event from before the story can cause conflict. Because it isn’t shown, everyone has to guess, remember or argue about it.',
      body: String.raw`### Before the curtain rises
The most important event in "Hamlet" isn't in the play: the **murder** of the old king. It happened before Act 1. We hear of it from a ghost, and Hamlet has to ask whether a ghost can be trusted. He wants better proof:

> I'll have grounds  
> More relative than this.

If the murder opened the play, there would be nothing to doubt. Its **absence** creates the conflict inside Hamlet.

### Two kinds
| Not shown | Example | Conflict it causes |
|---|---|---|
| **An earlier action** | Miss Havisham is abandoned on her wedding day | She raises Estella as her revenge |
| **An unseen or distant person** | For most of the novel, Pip doesn't know who his benefactor is | He builds his life on a wrong guess |

Both of these meet in one man. **Compeyson** is the swindler who left Miss Havisham. He is also Magwitch's old enemy. The reader knows the damage he did long before learning his name.

### Why a writer leaves it out
- **Doubt.** Characters can disagree about it.
- **Size.** An imagined thing can seem larger than a shown one.
- **Focus.** The story becomes about living **afterward**.

### Reported events
Some things happen during the story, but offstage. Ophelia, whom Hamlet once loved, drowns, and we hear about it from the Queen in a long and beautiful speech. Ask: **who** tells it, and what does the telling hide?

### In a sentence
*Because no one in the court ever saw the murder, Hamlet's real opponent in the first three acts is uncertainty.*

### For your own book
What happened before page 1 that nobody can escape?`,
      blocks: [
        sort('What is missing from the stage or page?', ['An earlier action', 'An unseen person', 'An event reported by someone'],
          ['The old king was murdered before Act 1', 'An earlier action', 'The play begins after it.'],
          ['The Queen describes how Ophelia drowned', 'An event reported by someone', 'It happens during the play, but offstage.'],
          ['A family obeys the rules of a grandmother who is never in any scene', 'An unseen person', 'Her power is felt without her.'],
          ['Hamlet tells Horatio how he found the King’s letter on the ship', 'An event reported by someone', 'We hear about the voyage only afterward.'],
          ['Two brothers stopped speaking ten years before the novel opens', 'An earlier action', 'The quarrel shapes everything that follows.']),
      ],
      precheck: ask('Can something that is never shown cause conflict in a story?',
        ['Yes. An earlier event or an absent person can shape what characters do', 'They react to it even though we don’t see it.'],
        ['No. Conflict needs two people in the same scene', 'Many conflicts are with the past or with someone absent.'],
        ['Only in films', 'Novels and plays do it often.'],
        ['Only if the narrator lies', 'An honest narrator can also leave things out.']),
      checkpoints: [
        ask('How would “Hamlet” change if the play showed the murder in its first scene?',
          ['The audience would lose the doubt that it shares with Hamlet', 'His need for proof would look like simple delay.'],
          ['Hamlet would have no father', 'His father is dead in both versions.'],
          ['The play would become a comedy', 'A murder doesn’t make a comedy.'],
          ['Nothing important would change', 'The first three acts depend on uncertainty.']),
        ask('What does the event that Miss Havisham can’t leave behind do in the novel?',
          ['It drives the way she raises Estella, and so it helps to cause Pip’s suffering', 'An action from decades ago creates the present conflict.'],
          ['It gives Pip his fortune', 'His money comes from Magwitch.'],
          ['It is shown in the first chapter', 'We learn about it later, from Herbert.'],
          ['It makes her generous to everyone', 'For most of the novel it makes her bitter.']),
      ],
      revisit:
        'Look for earlier actions, absent people and reported events. Ask how not seeing them creates doubt or conflict, and who controls the story about them.',
    },
    {
      id: 'STR-1.AM',
      ced: 'STR-1.AM (skill 3.F)',
      title: 'Endings That Stay Open',
      minutes: 9,
      summary:
        'Most plots resolve their central conflicts. Some don’t, and the open question becomes part of the meaning. Don’t fix the ending. Explain what its openness does.',
      body: String.raw`### Two endings by the same author
Dickens wrote an ending for "Great Expectations" and then replaced it before it was published. According to his friend John Forster, another novelist, Edward Bulwer-Lytton, objected to leaving Pip alone.

**First version.** Years later, Pip meets Estella by chance on a London street. She has remarried. They shake hands, and Pip is glad of the meeting:

> suffering had been stronger than Miss Havisham's teaching, and had given her a heart to understand what my heart used to be

That is all. They part.

**Published version.** Pip and Estella meet in the ruined garden of Miss Havisham's house. She is a widow. She says that they "will continue friends apart." The novel ends:

> I took her hand in mine, and we went out of the ruined place; and, as the morning mists had risen long ago when I first left the forge, so the evening mists were rising now, and in all the broad expanse of tranquil light they showed to me, I saw no shadow of another parting from her.

### Do they stay together?
| Yes | Not certain |
|---|---|
| He takes her hand | She has just said "friends apart" |
| The light is "tranquil" | It is **evening**, and there are mists |
| "no shadow of another parting" | "**I saw** no shadow": Pip has misread his future before |

The central conflict **inside** Pip is resolved. He knows what is worth loving. The question of **marriage** stays open.

### Resolved and unresolved at once
"Hamlet" ends its revenge plot completely. But it leaves other questions: Did the Queen know about the murder? Will Fortinbras be a good king? Was any of it worth the cost?

So don't ask only, "Is the ending open?" Ask **which** conflicts close and which don't.

### What an open ending can do
- Leave the reader with the character's own **uncertainty**
- Suggest that the problem is **larger** than one story
- Refuse a comfort that would be **false**

### Turn it into a claim
- **Weak:** "The ending is left to the reader's imagination."
- **Better:** "By letting Pip see 'no shadow' where the reader can see mist, Dickens suggests that hope and self-deception may look the same from the inside."

### For your own book
Which question does your book refuse to answer? What would be lost if it did?`,
      blocks: [
        sort('Is this question closed or left open?', ['Closed', 'Left open'],
          ['Who killed Hamlet’s father?', 'Closed', 'The King admits it when he is alone.'],
          ['Did the Queen know about the murder?', 'Left open', 'She sounds surprised, but the play never settles it.'],
          ['Who gave Pip his fortune?', 'Closed', 'Magwitch did.'],
          ['Do Pip and Estella marry?', 'Left open', 'The last sentence allows hope and doubt.'],
          ['Does Pip learn to value Joe?', 'Closed', 'He says so clearly and asks to be forgiven.']),
      ],
      precheck: ask('How should you treat an unresolved ending in an essay?',
        ['Explain what the lack of resolution adds to the meaning', 'The openness is a choice to interpret.'],
        ['Invent what happens next', 'Your evidence has to come from the text.'],
        ['Say that the author ran out of time', 'That avoids the interpretation.'],
        ['Avoid writing about the ending', 'Endings are often the strongest evidence.']),
      checkpoints: [
        ask('Which detail most supports a doubtful reading of the published ending of “Great Expectations”?',
          ['Estella says that they “will continue friends apart”', 'Her words point to a parting, even as he takes her hand.'],
          ['Pip takes her hand', 'This supports the hopeful reading.'],
          ['The light is “tranquil”', 'This is peaceful and leans toward hope.'],
          ['They meet in the garden of the old house', 'The place alone supports either reading.']),
        ask('What conflict does the end of “Great Expectations” clearly resolve?',
          ['Pip’s confusion about what makes a person worthy', 'He sees the worth of Joe, Biddy and Magwitch.'],
          ['Whether Pip and Estella will marry', 'This stays uncertain.'],
          ['Whether Compeyson loved Miss Havisham', 'This isn’t the question at the end. He was after her money.'],
          ['Whether Magwitch will escape', 'That was settled earlier, when he was caught.']),
      ],
      revisit:
        'Separate the conflicts that close from those that stay open. Give evidence for both readings of the open one. Then say what the uncertainty itself suggests.',
    },
    {
      id: 'NAR-1.X',
      ced: 'NAR-1.X (skill 4.C)',
      title: 'More Than One Point of View',
      minutes: 7,
      summary:
        'One text can hold several perspectives, and they may contradict each other. The disagreement adds complexity, even in a novel with one narrator or a play with none.',
      body: String.raw`### A play has no narrator
Nobody tells you what is true in "Hamlet." You have to compare what people say. Is Hamlet mad?

| Speaker | View |
|---|---|
| **Hamlet** | He will "put an antic disposition on": he is acting |
| **The King** | What Hamlet said "Was not like madness" |
| **The Queen** | Tells the King that her son is mad, after promising Hamlet to keep his secret |
| **Ophelia** | Mourns a "noble mind" that is broken |

(*antic disposition* = strange behavior)

The **King**, his enemy, sees most clearly. **Ophelia**, who loves him, is deceived. That pattern tells you something: at this court, it is dangerous to be understood.

### A novel with one narrator still has many voices
Pip tells all of "Great Expectations." But other people **speak** in it, and their words can correct him.

When Joe visits London, Pip is embarrassed by his clothes and his manners. Joe understands, and says as he leaves:

> I'm wrong in these clothes. I'm wrong out of the forge, the kitchen, or off th' meshes.

(*meshes* = marshes)

Pip has shown us a clumsy visitor. Joe's words show a man with a clear view of both of them. The reader now has **two** perspectives, although there is still one narrator.

### Whose version wins?
At the end of "Hamlet," the dying prince asks Horatio "To tell my story." Horatio promises to explain it to "th' yet unknowing world." A few lines later, Fortinbras gives Hamlet a **soldier's** funeral.

Does that fit the Hamlet you've watched? Different people are already making different versions of him.

### Find the evidence
Look at three things:
1. **Details:** what does each person notice?
2. **Diction:** which words does each choose?
3. **Syntax:** are the sentences sure, broken, careful?

### For your own book
Who would tell this story differently? Find one line where that person's view breaks through.`,
      blocks: [
        sort('Whose perspective does the line show?', ['The narrator’s', 'Another character’s, inside the narrator’s story'],
          ['“If I could have kept him away by paying money, I certainly would have paid money.”', 'The narrator’s', 'Pip is confessing how he felt about Joe’s visit.'],
          ['“You and me is not two figures to be together in London,” said by Joe', 'Another character’s, inside the narrator’s story', 'Joe’s own voice and grammar come through.'],
          ['“I am what you have made me,” said by Estella', 'Another character’s, inside the narrator’s story', 'She explains herself in a way that Pip hasn’t.'],
          ['“It is a most miserable thing to feel ashamed of home.”', 'The narrator’s', 'The older Pip is reflecting.'],
          ['“You’re my son,—more to me nor any son,” said by Magwitch', 'Another character’s, inside the narrator’s story', 'His love is set against Pip’s horror.']),
      ],
      precheck: ask('Can a novel with a single narrator hold more than one perspective?',
        ['Yes. Other characters’ words and actions can show different views', 'The narrator reports them, and the reader can judge.'],
        ['No. One narrator means one perspective', 'Dialogue lets other views in.'],
        ['Only if the narrator lies', 'An honest narrator can report views that differ.'],
        ['Only if the chapters change narrators', 'That is one way, but not the only one.']),
      checkpoints: [
        ask('What do Joe’s words “I’m wrong in these clothes” add to the scene in London?',
          ['They show that Joe understands the situation better than Pip has given him credit for', 'His view corrects the narrator’s picture of him.'],
          ['They show that Joe wants new clothes', 'He is speaking about where he belongs.'],
          ['They prove that Pip was right to be ashamed', 'They make Pip’s shame look small.'],
          ['They show that Joe has become a gentleman', 'He says that he belongs at the forge.']),
        ask('Fortinbras honors Hamlet as a soldier. Why might a reader find this interesting?',
          ['It doesn’t quite match the thoughtful and troubled person the play has shown', 'The gap reminds us that people see what they value.'],
          ['Hamlet has fought in many wars during the play', 'We never see him in a war.'],
          ['Fortinbras was Hamlet’s closest friend', 'Horatio was.'],
          ['It proves that Horatio is lying', 'Horatio has hardly begun to tell the story.']),
      ],
      revisit:
        'Compare what different people notice, the words they choose and the shape of their sentences. In a play, weigh the speakers. In a novel with one narrator, listen for the voices inside the narration.',
    },
    {
      id: 'NAR-1.Y–Z',
      ced: 'NAR-1.Y–Z (skill 4.C)',
      title: 'When the Narrator Changes',
      minutes: 8,
      summary:
        'A narrator can be changed by the events of the story. The distance between the early view and the later one creates irony and complexity.',
      body: String.raw`### Two Pips
Pip tells his story as a grown man looking back. So there are two of him on every page:

- **Pip who lives it:** a boy, then a young snob
- **Pip who tells it:** older, and sorry

Listen to the older one break in:

> O dear good Joe, whom I was so ready to leave and so unthankful to

The young man felt pride that evening. The narrator feels shame **about** that pride. Both are in the same scene.

### Track one relationship
Follow Pip and Magwitch through the novel:

| Chapter | Pip's view | His words |
|---|---|---|
| **39** | Disgust | "The abhorrence in which I held the man" |
| **54** | Love and respect | "my repugnance to him had all melted away" |

Magwitch is the same man. What changed was Pip, through **actions** (hiding him, trying to save him) and **interactions** (hearing his story).

In chapter 54 Pip adds the most important part: "I only saw in him a much better man than I had been to Joe." His change with **one** person lets him judge himself with **another**.

### Irony
For most of the novel, young Pip believes that Miss Havisham is paying for his education, because he wants to believe it. He explains away every sign that she isn't. When you read those pages again, his confidence is **ironic**. His perspective is wrong, and it is wrong in a way that tells you what he **wishes**.

### Is a changed narrator reliable?
Not automatically. Older Pip is honest about his faults, but he may still be in love with Estella. His last sentence says "I saw." Ask what he may **still** not see.

${steps({
  title: 'Write about a change in the narrator',
  steps: [
    { title: 'Quote the early view', body: 'Pip feels “abhorrence” for Magwitch, as if he were “some terrible beast.”' },
    { title: 'Quote the later view', body: 'He sees “a man who had meant to be my benefactor.”' },
    { title: 'Name what came between', body: 'Pip has hidden him, listened to him and risked his own life for him.' },
    { title: 'Look at the diction', body: '“Beast” has become “man.”' },
    { title: 'Say what the change means for the whole', body: 'Pip’s idea of a gentleman has moved from money and manners to faithfulness.' },
  ],
  answer: 'As “beast” turns into “man,” Dickens shows that Pip’s education was never in London. It began when he learned to look closely at someone he despised.',
})}

### For your own book
Quote your narrator's first and last views of one person. Which **words** have changed?`,
      blocks: [
        sort('Which Pip is speaking?', ['Young Pip, in the moment', 'Older Pip, looking back'],
          ['“I had never thought of being ashamed of my hands before”', 'Young Pip, in the moment', 'This is what he felt on that day with Estella.'],
          ['“That was a memorable day to me, for it made great changes in me.”', 'Older Pip, looking back', 'Only later could he know what the day had changed.'],
          ['“Heaven knows we need never be ashamed of our tears”', 'Older Pip, looking back', 'He draws a lesson from the memory.'],
          ['Pip tells Biddy that Joe is “rather backward in some things”', 'Young Pip, in the moment', 'He is already full of his new position.'],
          ['“O dear good Joe, whom I was so ready to leave and so unthankful to”', 'Older Pip, looking back', 'The regret belongs to the man who writes.']),
      ],
      precheck: ask('How can a narrator’s perspective change during a story?',
        ['Through what the narrator does and the people the narrator meets', 'Events and relationships can alter a view.'],
        ['Only when the author replaces the narrator', 'The same narrator can change.'],
        ['It can’t, because a narrator only reports', 'Many narrators are part of the events.'],
        ['Only in the last chapter', 'Change can be gradual.']),
      checkpoints: [
        ask('Pip first sees Magwitch as “some terrible beast” and later as “a man.” What is the best reading of this change?',
          ['Pip has learned to judge people by their loyalty and not by their class', 'The new word shows a new measure of worth.'],
          ['Magwitch has become more polite', 'The change is in Pip’s perspective.'],
          ['Pip has forgotten that Magwitch was a convict', 'He knows it well and stays with him in court.'],
          ['The two words mean the same thing', 'They are far apart, and that is the evidence.']),
        ask('Why is young Pip’s certainty about Miss Havisham’s plans ironic?',
          ['He is sure of something false because he wants it to be true', 'The reader can later see what he explained away.'],
          ['Miss Havisham secretly is his benefactor', 'Magwitch is.'],
          ['He never thinks about where the money comes from', 'He thinks about it and guesses wrongly.'],
          ['He tells everyone that he is poor', 'He lives as a gentleman.']),
      ],
      revisit:
        'Separate the person who lives the story from the person who tells it. Quote an early view and a later one, compare the words, name what came between, and ask what the narrator may still miss.',
    },
    {
      id: 'LAN-1.D–K, U',
      ced: 'LAN-1.D–K, LAN-1.U (skills 7.B–7.D)',
      title: 'Arguing About a Whole Work',
      minutes: 10,
      summary:
        'Question 3 asks how one element shapes the meaning of an entire work. Know a few books well, connect every part with the whole, and show why your reading matters beyond the page.',
      body: String.raw`### What Question 3 wants
You get a prompt about a literary idea, such as a sacrifice, a secret or a homecoming. You choose a work, and you explain how that idea **contributes to an interpretation of the work as a whole**. You don't have the book with you.

It is worth **6 points**: 1 for the thesis, 4 for evidence and commentary, 1 for sophistication. (Unit 6 covers the scoring in detail.)

### Prepare three works, not ten
For each one, be able to write from memory:

- The central **conflict**, and how it ends
- Two characters who **change**, or refuse to
- Three **events** where values collide
- One **setting** and one **object** that carry meaning
- One thing left **unresolved**
- Three or four **short** quotations, or exact details

Exact details count as evidence. "The clocks are all stopped at twenty minutes to nine" is as useful as a quotation.

### Part, link, whole
Upper-half essays keep returning to the whole work. After each piece of evidence, ask: **so what does that make the book say?**

| | Sentence |
|---|---|
| **Part** | Pip pays to dress and live like a gentleman. |
| **Link** | The money comes from a convict he once feared. |
| **Whole** | So the novel undoes the idea that worth can be bought, or seen from the outside. |

### Earn the sophistication point
Try one of these, and carry it **through** the essay:

- **Broader context:** connect the reading with a larger question. *A society that measures people by manners teaches children to be ashamed of love.*
- **Another reading:** take it seriously, and answer it. *One could see Joe as weak. But...*
- **An analogy:** use it to make the idea clearer. *Pip treats his past like a debt that he can pay and forget.*

One grand sentence at the end won't do it.

${steps({
  title: 'Plan: a character who keeps a secret, and the meaning of the work as a whole',
  steps: [
    { title: 'Choose a work that fits easily', body: '“Hamlet.” Almost everyone in it is hiding something.' },
    { title: 'Find the complexity', body: 'Hamlet’s secret protects him. It also cuts him off from almost everyone who loves him.' },
    { title: 'Write the thesis', body: 'Hamlet hides behind madness to find the truth, but a court full of secrets leaves no one able to trust the truth when it comes.' },
    { title: 'Order the claims', body: 'First, the secret gives him freedom. Next, it costs him Ophelia and leaves him almost alone. Last, the truth comes out only when everyone is dying.' },
    { title: 'Choose exact evidence', body: 'The “antic disposition.” The play that tests the King. The poisoned cup that nobody names in time.' },
    { title: 'Return to the whole', body: 'Horatio is told to “tell my story.” The truth survives, but only as a report.' },
  ],
  answer: 'Each claim moves from the secret (the part) to what secrecy does to the whole court (the whole).',
})}

### Check your essay in two minutes
1. Does the thesis answer **this** prompt?
2. Does every paragraph name something **exact**?
3. Does every paragraph return to the **whole**?
4. Did you slip into **retelling**? Cut it to a phrase.

### After the exam
You have now worked through short fiction, poetry and longer works three times each. The habit that connects them is simple: notice something, ask why it is there, and stay with the question a little longer than is comfortable.`,
      blocks: [
        sort('Part, link or whole?', ['Part: evidence', 'Link: explains it', 'Whole: the work’s meaning'],
          ['Hamlet stages a play in front of the King.', 'Part: evidence', 'This is an exact event.'],
          ['He needs a fiction to uncover a fact that no one will say aloud.', 'Link: explains it', 'It says why the event matters.'],
          ['The play suggests that in a dishonest world, the truth can be told only in disguise.', 'Whole: the work’s meaning', 'It is a claim about the entire work.'],
          ['Miss Havisham’s clocks are stopped at twenty minutes to nine.', 'Part: evidence', 'This is an exact detail.'],
          ['She has turned one bad hour into her whole life.', 'Link: explains it', 'It interprets the clocks.'],
          ['The novel warns that people who live inside an old injury pass it on.', 'Whole: the work’s meaning', 'It reaches beyond one character.']),
        sort('Would this help to earn the sophistication point?', ['Yes, if it runs through the essay', 'No'],
          ['Answering a reading that disagrees with yours', 'Yes, if it runs through the essay', 'It deepens the argument.'],
          ['Ending with “Dickens is a genius”', 'No', 'Praise isn’t analysis.'],
          ['Placing the novel’s idea of a gentleman in a wider view of class', 'Yes, if it runs through the essay', 'It gives the reading a broader context.'],
          ['Using long words in every sentence', 'No', 'Difficult words don’t make an argument more complex.'],
          ['Listing five more devices in the conclusion', 'No', 'A list explains nothing.']),
      ],
      precheck: ask('What must every body paragraph in a Question 3 essay do?',
        ['Connect its evidence with an interpretation of the whole work', 'The prompt asks about the work as a whole.'],
        ['Retell one chapter', 'Summary earns little.'],
        ['Include a quotation of at least three lines', 'Short quotations and exact details both work.'],
        ['Mention the author’s life', 'Biography isn’t required.']),
      checkpoints: [
        ask('You can’t remember any exact quotations from your novel. What should you do?',
          ['Use exact details: names, objects, actions and places', 'Specific details are evidence too.'],
          ['Invent a quotation that sounds right', 'Made-up evidence weakens the essay.'],
          ['Write only about your feelings', 'The essay needs evidence from the work.'],
          ['Leave the question blank', 'Exact details can support a full essay.']),
        ask('Which thesis best answers a prompt about a character’s return home and the work as a whole?',
          ['Pip’s return to the forge, where he finds that he is too late to belong there, shows that he can regret the past but can’t buy it back.', 'It ties the return to a meaning for the whole novel.'],
          ['In “Great Expectations,” Pip returns home several times.', 'It is a fact, not an interpretation.'],
          ['Returning home is an important theme in many books.', 'It isn’t about the chosen work.'],
          ['Dickens uses symbolism, irony and imagery to show Pip’s return.', 'It lists devices and makes no claim.']),
      ],
      revisit:
        'Know three works well. Part, link, whole in every paragraph. Exact details are evidence. For sophistication, carry a broader context, another reading or a helpful analogy through the whole essay.',
    },
  ],
};

export default pack;
