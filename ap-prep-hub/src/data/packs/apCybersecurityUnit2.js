/**
 * AP Cybersecurity Unit 2: Securing Spaces — study pack.
 *
 * Written against the AP Cybersecurity CED effective Fall 2026 (topics 2.1–2.4).
 * The exam is weighted by skill, not by unit. Defensive content only: how to
 * recognize physical attacks, rate risks, and choose controls. The risk-lab sim
 * follows the likelihood-and-impact idea of a MicroSim in Dan McCreary's
 * Cybersecurity textbook (credited below). Its chapters 7 and 12 cover hardware
 * trust and identity, not physical spaces, so nothing else is taken from them.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) } });
const plot = (title, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, hideYears: true, instruction: 'tap the events in the order they happen', events: events.map((label, i) => ({ year: i + 1, label })) } });
const cards = (...list) => ({ type: 'flashcards', cards: list.map(([front, back]) => ({ front, back })) });
const sim = (id, props = {}) => ({ type: 'sim', sim: id, props });

const pack = {
  slug: 'ap-cybersecurity/unit-2',
  subject: 'AP Cybersecurity',
  unit: 'Unit 2: Securing Spaces',
  examWeight: 'no unit weighting (the exam is weighted by skill: analyze risk, mitigate risk, detect attacks)',
  license: 'CC BY-NC-SA 4.0',
  credits: [{
    title: 'Cybersecurity: Foundations, Practice, and Professional Responsibility', author: 'Dan McCreary', url: 'https://dmccreary.github.io/cybersecurity/',
    license: 'CC BY-NC-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
    note: 'The risk simulation follows the likelihood-and-impact idea of the “Risk Heat Map” MicroSim, rebuilt with yearly costs.',
  }],
  intro:
    'A locked computer doesn’t help much if a stranger can carry it out of the building. This unit covers who attacks and how an attack unfolds, ' +
    'how to rate a risk and decide what to do about it, and how to protect a physical space so that attacks are stopped or at least seen.',
  sections: [
    {
      id: '2.1a', ced: '2.1.A–B', title: 'Tactics and Adversaries', minutes: 7,
      summary: 'Social engineers push people into an action with tactics such as pretexting, authority, consensus, scarcity, familiarity and urgency. Adversaries differ in skill, access and motive, and the motive helps you predict the target.',
      body: String.raw`### Seven tactics
A **social engineer** uses psychology to get a target to do something.

| Tactic | How it works |
|---|---|
| **Pretexting** | Invents a believable reason to contact you |
| **Authority** | Pretends to be, or to speak for, someone with power over you |
| **Intimidation** | Threatens bad consequences |
| **Consensus** | Says that everyone else is already doing it |
| **Scarcity** | Says that only a few are left |
| **Familiarity** | Pretends to be, or to know, someone close to you |
| **Urgency** | Sets a deadline so you act without thinking |

One message can use several at once. On the exam, point to the **words** that show each tactic.

### Five kinds of adversary
| Adversary | What sets them apart |
|---|---|
| **Script kiddie** | Low skill. Uses tools made by others. Wants money or recognition. |
| **Hacktivist** | Acts for a social, political or personal cause |
| **Insider** | Already has real credentials and access. Greed or revenge. |
| **Cyberterrorist** | Wants to disrupt whole communities, for example a power grid |
| **Transnational criminal organization** | Wants money: ransomware, stolen company secrets |

To tell them apart, ask **what they want** and **what access they already have**.`,
      blocks: [sort('Which adversary is it?', ['Script kiddie', 'Hacktivist', 'Insider', 'Cyberterrorist', 'Criminal organization'],
        ['A fired worker uses a login that was never shut off to delete files', 2, 'The login is real. Revenge is a common insider motive.'],
        ['A group defaces a company’s website to protest illegal fishing', 1, 'The goal is to support a cause, not to earn money.'],
        ['A student runs a downloaded attack tool to impress friends', 0, 'Low skill, a tool made by others, and a wish for recognition.'],
        ['A group shuts down a region’s water treatment plant for political reasons', 3, 'It disrupts a whole community through its infrastructure.'],
        ['A group in several countries locks hospital files and demands payment', 4, 'Ransomware for profit is typical of these organizations.'],
        ['An employee is paid by a rival to copy design files', 2, 'The employee already has access. A third party recruited them.'])],
      precheck: ask('An email says, “Your whole department has already signed up. You are the last one.” Which tactic does it use?',
        ['Consensus', 'It creates social pressure by saying that everyone else has done it.'],
        ['Scarcity', 'Scarcity says that something is running out.'],
        ['Authority', 'Nobody with power over the target is named.'],
        ['Familiarity', 'The sender doesn’t claim to know someone close to the target.']),
      checkpoints: [
        ask('A caller says, “I work for the superintendent, and she needs the visitor list.” Which tactic is clearest?',
          ['Authority', 'The caller claims to relay instructions from someone with power over the target.'],
          ['Scarcity', 'Nothing is said to be limited.'],
          ['Consensus', 'The caller doesn’t say that others are doing it.'],
          ['Intimidation', 'No bad consequence is stated.']),
        ask('Why are insider adversaries a special threat?',
          ['They already have legitimate credentials and access', 'Many defenses are built to keep outsiders out, and insiders start inside.'],
          ['They always have the most technical skill', 'Insiders may have little skill. Their access is what matters.'],
          ['They only attack for political reasons', 'Greed and revenge are the motives that the course names.'],
          ['They can’t be noticed by coworkers', 'Coworkers and access logs can reveal them.']),
      ],
      revisit: 'Tactics: pretexting, authority, intimidation, consensus, scarcity, familiarity, urgency. Adversaries: script kiddie (low skill), hacktivist (cause), insider (real access), cyberterrorist (disrupt a region), criminal organization (money).',
    },
    {
      id: '2.1b', ced: '2.1.C', title: 'The Phases of a Cyberattack', minutes: 5,
      summary: 'Attacks tend to follow six phases: reconnaissance, initial access, persistence, lateral movement, taking action and evading detection. Not every attack uses all of them. Knowing the phase tells a defender what is likely to come next.',
      body: String.raw`### Six phases
1. **Reconnaissance**: gather information about the target. Much of it is **open source intelligence (OSINT)**, which anyone can find for free.
2. **Initial access**: get a foothold, often through social engineering or a weak or stolen password.
3. **Persistence**: keep the access. Malware such as a **remote access trojan (RAT)** or a **rootkit** can receive orders through a **command and control (C2)** channel.
4. **Lateral movement**: reach other computers and accounts that have higher privileges.
5. **Taking action**: do what they came for. Collect data, **exfiltrate** it (copy it out), disrupt services or destroy data.
6. **Evading detection**: edit or delete log files and remove planted files.

Not every attack uses every phase.

### How to name the phase
Ask what the adversary **gains** from the step.

| Clue | Phase |
|---|---|
| Learns something, touches nothing | Reconnaissance |
| Gets in for the first time | Initial access |
| Makes sure of getting back in | Persistence |
| Moves to another machine or account | Lateral movement |
| Steals, breaks or locks something | Taking action |
| Hides the evidence | Evading detection |`,
      blocks: [plot('Put the attack in order',
        'The adversary reads the company’s job ads to learn which software it uses',
        'An employee types a password into a fake login page, and the adversary logs in',
        'The adversary installs a remote access trojan to keep the connection',
        'From that computer, the adversary reaches an administrator’s account',
        'Customer records are copied to an outside server',
        'The adversary deletes the log files')],
      precheck: ask('An adversary collects names and job titles from public web pages. Which phase is this?',
        ['Reconnaissance', 'The adversary is gathering freely available information (OSINT).'],
        ['Initial access', 'The adversary hasn’t entered any system yet.'],
        ['Persistence', 'There is no access to keep yet.'],
        ['Lateral movement', 'That happens after a first computer is compromised.']),
      checkpoints: [
        ask('Malware on a laptop contacts an outside server every hour to receive orders. Which phase does this support?',
          ['Persistence', 'The command and control channel lets the adversary keep access without breaking in again.'],
          ['Reconnaissance', 'That comes before the adversary has any access.'],
          ['Evading detection', 'Regular traffic can actually help defenders notice the malware.'],
          ['Initial access', 'The laptop is already compromised.']),
        ask('An adversary logs in as a receptionist and then uses that computer to reach the payroll server. What is the second step called?',
          ['Lateral movement', 'The adversary moves from one system to another with more valuable access.'],
          ['Reconnaissance', 'The adversary is using access, not only gathering information.'],
          ['Evading detection', 'No evidence is being hidden.'],
          ['Pretexting', 'Pretexting is a social engineering tactic, not a phase.']),
      ],
      revisit: 'Reconnaissance (OSINT), initial access, persistence (RAT, rootkit, C2), lateral movement (higher privileges), taking action (exfiltrate, disrupt, destroy), evading detection (delete logs). Not all are used every time.',
    },
    {
      id: '2.1c', ced: '2.1.D–E', title: 'Assessing and Managing Risk', minutes: 9,
      summary: 'A risk exists when a threat can exploit a vulnerability to harm an asset. Rate it by likelihood and severity, in words or in numbers. Then choose: avoid, transfer, mitigate or accept. A control should cost less than the loss it prevents.',
      body: String.raw`### Four words to keep apart
- **Asset**: anything valuable, such as money, data, equipment or reputation
- **Vulnerability**: a weakness, such as a door with no lock
- **Threat**: what could exploit it, such as a thief or a flood
- **Risk**: the threat could use the vulnerability to harm the asset

### Two factors
**Likelihood** goes up when the target is valuable, the attack takes little skill, or likely adversaries are motivated and capable. **Severity** is often measured in money, and it includes damage to operations and reputation.

- A **quantitative** rating uses numbers: 7 out of 10, or \$10,000 a year.
- A **qualitative** rating uses words: low, medium, high, severe; or “unlikely, high impact.”

### Four ways to manage a risk
| Choice | Meaning | Example |
|---|---|---|
| **Avoid** | Stop the activity | Stop storing card numbers |
| **Transfer** | Put the burden on someone else | Buy insurance |
| **Mitigate** | Add controls that lower likelihood or impact | Lock the server room |
| **Accept** | Live with it | Keep a cheap, unlocked supply shelf |

You can’t **avoid** a risk by stopping something the organization exists to do. The risk left at the end is the **residual risk**. Absolute security is impossible, so some risk is always accepted.

${steps({ title: 'A lock costs \\$3,000 a year. The chance of a \\$150,000 theft is 10% a year, and the lock cuts it by 90%. Is it worth it?', steps: [
        { title: 'Yearly risk now', body: '$0.10 \\times 150{,}000 = 15{,}000$, so \\$15,000 a year.' },
        { title: 'Yearly risk with the lock', body: 'The chance falls to 1%. $0.01 \\times 150{,}000 = 1{,}500$, so \\$1,500 a year.' },
        { title: 'Compare the saving with the cost', body: 'The lock saves \\$15,000 − \\$1,500 = \\$13,500 a year and costs \\$3,000.' }],
        answer: 'Yes. It saves more than it costs, so it is cost effective. The \\$1,500 that is left is residual risk.' })}

### What the documentation includes
The assets and their value, likely threats, each vulnerability and how it would be exploited, how severe and how likely the damage is, and a **final rating** for each risk.`,
      blocks: [sim('risk-lab', { preset: 'server' }), sort('Avoid, transfer, mitigate or accept?', ['Avoid', 'Transfer', 'Mitigate', 'Accept'],
        ['Buy insurance against data theft', 1, 'The insurance company takes on the cost.'],
        ['Close an online store that keeps getting attacked and earns nothing', 0, 'The activity that causes the risk stops.'],
        ['Install a card reader on the lab door', 2, 'A control lowers the likelihood.'],
        ['Leave old, empty monitors in an open hallway', 3, 'The loss would be tiny, so no control is added.'],
        ['Require two people to approve large payments', 2, 'A managerial control lowers the likelihood of fraud.'],
        ['Stop collecting customers’ birthdays', 0, 'Data you don’t collect can’t be stolen from you.'])],
      precheck: ask('A server room has no lock. What is the missing lock?',
        ['A vulnerability', 'It is a weakness that a threat could exploit.'],
        ['An asset', 'The asset is what you protect: the servers and their data.'],
        ['A threat', 'The threat is the person or event that could use the weakness.'],
        ['A residual risk', 'Residual risk is what remains after you have acted on a risk.']),
      checkpoints: [
        ask('A theft would cost \\$40,000 and has a 5% chance each year. A guard costs \\$30,000 a year and would remove the risk completely. What should the company conclude?',
          ['The guard isn’t cost effective, because the yearly risk is only \\$2,000', '5% of \\$40,000 is \\$2,000 a year, far less than \\$30,000.'],
          ['The guard is cost effective, because \\$30,000 is less than \\$40,000', 'This compares a yearly cost with a loss that happens only 5% of the time.'],
          ['The guard isn’t cost effective, because guards never prevent theft', 'The question says that the guard would remove the risk.'],
          ['The guard is cost effective, because any risk has to be removed', 'Absolute security is unattainable. Organizations accept some risk.']),
        ask('A hospital can’t stop keeping patient records, so it encrypts them and accepts the small risk that is left. What is the risk that is left called?',
          ['Residual risk', 'It is the risk that remains after the controls, and the hospital accepts it.'],
          ['Transferred risk', 'No other organization has taken on the burden.'],
          ['Avoided risk', 'Avoiding would mean no longer keeping the records.'],
          ['Quantitative risk', 'Quantitative describes a rating in numbers, not what is left over.']),
      ],
      revisit: 'Risk = a threat exploits a vulnerability and harms an asset. Rate likelihood and severity, in numbers (quantitative) or words (qualitative). Avoid, transfer, mitigate, accept. A control should cost less than the loss it prevents. What remains is residual risk.',
    },
    {
      id: '2.1d', ced: '2.1.F–G', title: 'Security Controls and Defense in Depth', minutes: 7,
      summary: 'Controls protect confidentiality, integrity or availability. Classify them by type (physical, technical, managerial) and by function (preventative, detective, corrective). Defense in depth layers different controls, so one failure doesn’t open everything.',
      body: String.raw`### What controls protect: the CIA triad
- **Confidentiality**: only authorized people can see the data.
- **Integrity**: the data are accurate and haven’t been changed improperly.
- **Availability**: authorized people can use the data and services when they need them.

### Two ways to classify a control
Every control has a **type** and a **function**. The exam can ask for either one.

| Type | Where it works | Examples |
|---|---|---|
| **Physical** | In the space | Locks, fences, cameras, bollards, guards |
| **Technical** | In the digital system | Firewalls, anti-malware, encryption |
| **Managerial** | In rules and procedures | Password policy, access reviews, incident response plan |

| Function | Job | Examples |
|---|---|---|
| **Preventative** | Stop an attack | Locks, encryption |
| **Detective** | Notice an attack | Cameras, intrusion detection systems (IDS), SIEM |
| **Corrective** | Fix and restore | Patching, repairing a card reader, intrusion prevention systems (IPS) |

So a camera is **physical** and **detective**. Encryption is **technical** and **preventative**.

### Defense in depth
**Defense in depth** uses layers: human, physical, network, device, application and data. It helps in two ways:
1. Different threats need different controls.
2. If an adversary gets past one control, another can still stop the attack or limit the damage.

Two locks from the same maker on the same door are not much of a second layer. A lock, a camera and encrypted files are three different ones.`,
      blocks: [sort('What is the function of each control?', ['Preventative', 'Detective', 'Corrective'],
        ['Door lock', 0, 'It keeps people out.'], ['Security camera', 1, 'It records and shows what happens.'], ['Installing a patch for a known flaw', 2, 'It fixes a vulnerability.'], ['Encrypting a laptop’s drive', 0, 'It stops a thief from reading the data.'],
        ['Intrusion detection system (IDS)', 1, 'It raises an alert.'], ['Repairing a broken card reader', 2, 'It restores a control to working order.'], ['SIEM system', 1, 'It gathers events so that attacks can be noticed.']),
      sort('What type of control is it?', ['Physical', 'Technical', 'Managerial'],
        ['Firewall', 1, 'It works in the digital space.'], ['Bollards in front of an entrance', 0, 'These posts stop vehicles.'], ['Password policy', 2, 'It is a rule about what people must do.'], ['Security guard', 0, 'A guard protects the physical space.'],
        ['Incident response plan', 2, 'It is a procedure written in advance.'], ['Anti-malware software', 1, 'It protects a digital system.'])],
      precheck: ask('A storm cuts the power, and nobody can use the hospital’s scheduling system. Which principle is harmed?',
        ['Availability', 'Authorized people can’t use the service when they need it.'],
        ['Confidentiality', 'Nobody has seen data they shouldn’t see.'],
        ['Integrity', 'The data haven’t been changed.'],
        ['Authority', 'Authority is a social engineering tactic, not a security principle.']),
      checkpoints: [
        ask('How should a security camera be classified?',
          ['Physical and detective', 'It works in the physical space and helps identify an attack.'],
          ['Technical and preventative', 'That describes encryption. A camera protects a space and records events.'],
          ['Managerial and detective', 'A camera is a device, not a rule or procedure.'],
          ['Physical and corrective', 'A camera doesn’t repair or restore anything.']),
        ask('Which plan is the best example of defense in depth?',
          ['A badge door, a watched camera and encrypted files', 'Three different layers. If one fails, another still protects the data.'],
          ['Three identical locks on the front door', 'They protect one entrance in one way. An open window defeats all three.'],
          ['One very expensive firewall', 'It is a single layer, and it does nothing about a thief in the building.'],
          ['A policy that tells staff to be careful', 'One managerial control is a single layer.']),
      ],
      revisit: 'CIA: confidentiality, integrity, availability. Type: physical, technical, managerial. Function: preventative, detective, corrective. Camera = physical, detective. Defense in depth = different layers, so one failure isn’t the end.',
    },
    {
      id: '2.2', ced: '2.2.A–C', title: 'Physical Vulnerabilities and Attacks', minutes: 8,
      summary: 'Physical attacks include piggybacking, tailgating, shoulder surfing, dumpster diving and card cloning. Someone with physical access can get past many technical controls. Rate a physical risk by how sensitive the asset is and how easy it is to reach.',
      body: String.raw`### Attacks to recognize
| Attack | What happens |
|---|---|
| **Piggybacking** | An employee is **tricked into letting** the adversary in |
| **Tailgating** | The adversary follows an employee who **doesn’t notice** |
| **Shoulder surfing** | Watching, or filming, someone use sensitive information |
| **Dumpster diving** | Searching the trash for useful information |
| **Card cloning** | Copying an access card |

**Piggybacking or tailgating?** Ask whether the employee **knew**. Holding the door for a person with a big box is piggybacking.

### What an adversary can do inside
- **Cut the power**, so devices and services go down
- **Steal or copy** sensitive papers and files
- **Use a port**: plug in a keylogger or a drive with malware
- **Destroy** a device and the data on it

Threats aren’t only people. **Floods, fires and storms** can destroy equipment too.

### Rating a physical risk
| Rating | When | Example |
|---|---|---|
| **High** | Sensitive systems or data can be reached easily | A customer database server in an unlocked room off an unwatched hallway |
| **Moderate** | A less sensitive spot could be a **foothold** | A reception computer on the internal network with open USB ports |
| **Low** | Low value **and** unlikely to be exploited | Laptops with no sensitive data, left on desks behind a badge door |

Name the asset, the vulnerability, the threat and the harm. Then give the rating.`,
      blocks: [sim('break-in-lab'), sort('Which physical attack is it?', ['Piggybacking', 'Tailgating', 'Shoulder surfing', 'Dumpster diving', 'Card cloning'],
        ['“I forgot my badge. Could you let me in?” An employee opens the door.', 0, 'The employee knowingly lets the person in.'],
        ['A person slips in before the door closes. The employee ahead doesn’t see it.', 1, 'The employee doesn’t know.'],
        ['A phone records someone typing a PIN at a door', 2, 'A camera counts too. The recording can be studied later.'],
        ['A person takes printed customer lists from a recycling bin', 3, 'The trash gave up sensitive information.'],
        ['Someone copies the data from a worker’s access card and opens the lab', 4, 'The copy opens every door that the real card opens.'],
        ['A “repair worker” with no work order is shown into the server area', 0, 'Pretending to be maintenance is a common piggybacking trick.'])],
      precheck: ask('A person carrying two large boxes smiles, and an employee holds the badge door open. What attack is this?',
        ['Piggybacking', 'The employee was persuaded to let the person in.'],
        ['Tailgating', 'In tailgating the employee doesn’t know that someone followed.'],
        ['Shoulder surfing', 'Nobody is watching sensitive information.'],
        ['Card cloning', 'No access card was copied.']),
      checkpoints: [
        ask('A reception computer holds no sensitive data. It is on the internal network, and its USB ports are open. Why is the risk moderate and not low?',
          ['It could be a foothold for reaching other systems', 'The computer isn’t valuable itself, but it connects to things that are.'],
          ['Reception computers always hold customer records', 'The question says that it holds no sensitive data.'],
          ['USB ports can’t be used by an adversary', 'Open ports can load malware.'],
          ['Every risk in a lobby is rated moderate', 'The rating depends on the asset and on how it could be exploited.']),
        ask('A company encrypts its network traffic but leaves its server room unlocked. Why is there still a serious risk?',
          ['Physical access can bypass many technical controls', 'Someone in the room could steal, damage or plug a device into a server.'],
          ['Encryption makes servers easier to steal', 'Encryption doesn’t change how easy it is to carry a server away.'],
          ['Encrypted traffic can’t be used inside a building', 'It works in any location.'],
          ['An unlocked room only matters during a storm', 'Human adversaries can use the unlocked room at any time.']),
      ],
      revisit: 'Piggybacking = the employee lets them in. Tailgating = the employee doesn’t notice. Shoulder surfing, dumpster diving, card cloning. High risk: sensitive and easy to reach. Moderate: a foothold. Low: low value and unlikely.',
    },
    {
      id: '2.3', ced: '2.3.A–B', title: 'Protecting Physical Spaces', minutes: 7,
      summary: 'Managerial controls are training and a workstation security policy. Physical controls include fences, locks, card readers, vestibules and backup power. Match each control to the way an adversary would use the vulnerability, and fix severe risks first.',
      body: String.raw`### Managerial controls
**Security awareness training** teaches staff to spot phishing, not to badge other people in, and to prevent theft.

A **workstation security policy** often says:
- **Lock** the device before you walk away
- **Clear** sensitive papers from the desk (a **clean desk policy**)
- Use a **privacy screen** so others can’t read the display
- Plug into a **surge protector** or a **UPS**

### Match the control to the problem
| Problem | Control |
|---|---|
| Strangers or vehicles reach the building | **Fence, gate, bollards** |
| Devices could be opened or stolen | **Locks** on doors, server cabinets and computers |
| Nobody knows who entered, or when | **Card readers** |
| People follow others through a door | **Access control vestibule** or **turnstile** |
| Drives could load malware | **Disabled USB ports** |
| The power could fail | **UPS** for a device, **generator** for a building |

An **access control vestibule** is a small space between two doors. The second door opens only after the first one closes, so people come in one at a time.

### Which problem comes first?
Weigh the **severity** of the risk against the **cost** of the fix. A cheap fix for a severe risk goes to the top of the list.

### How to write a recommendation
“Put a card reader on the server room door (**control**). It denies unauthorized badges and records each entry (**how it works**), so a visitor from the lobby can’t reach the customer database (**risk it lowers**).”`,
      blocks: [sort('Which control fits the problem best?', ['Access control vestibule', 'UPS', 'Privacy screen', 'Disabled USB ports', 'Bollards'],
        ['People slip in behind employees at the lab door', 0, 'It lets one person through at a time.'],
        ['Short power cuts shut down the servers', 1, 'Its battery takes over when the power fails.'],
        ['Visitors at the counter can read patient records on the display', 2, 'It blocks the view from the side.'],
        ['A visitor could load malware from a flash drive', 3, 'The port won’t accept the drive.'],
        ['A car could be driven through the glass entrance', 4, 'These strong posts stop vehicles.'])],
      precheck: ask('What does a clean desk policy protect against?',
        ['Someone reading or taking sensitive papers from an empty desk', 'Papers are cleared before the worker leaves.'],
        ['Malware on a flash drive', 'Disabling USB ports would help with that.'],
        ['A power cut', 'A UPS or generator helps with that.'],
        ['Dust damage to computers', 'The policy is about sensitive documents, not cleaning.']),
      checkpoints: [
        ask('Employees are careful, but people still follow them in unnoticed. Which control addresses this most directly?',
          ['A turnstile that admits one person per badge', 'It works even when the employee doesn’t notice anyone.'],
          ['More training about phishing emails', 'Phishing is a different attack.'],
          ['A generator', 'It keeps the power on and doesn’t control who enters.'],
          ['Privacy screens', 'They hide displays and don’t stop people at a door.']),
        ask('A team can fix one problem this month. Which one should come first?',
          ['A \\$200 lock for an open room that holds the customer database server', 'The risk is severe and the fix is cheap.'],
          ['A \\$50,000 vestibule for a supply closet', 'The cost is far higher than any likely loss.'],
          ['A \\$5,000 camera for a storage room full of empty boxes', 'The asset has almost no value.'],
          ['A \\$300 lock for a cabinet of blank paper', 'It is cheap, but the risk is very low.']),
      ],
      revisit: 'Managerial: awareness training, workstation policy (lock, clean desk, privacy screen, UPS). Physical: fences, bollards, locks, card readers (record and deny), vestibules and turnstiles (one at a time), USB ports off, UPS and generators. Severe and cheap to fix comes first.',
    },
    {
      id: '2.4', ced: '2.4.A–C', title: 'Detecting Physical Attacks', minutes: 7,
      summary: 'Cameras, guards, motion sensors and alert employees detect physical attacks. Placement matters: cameras at entrances and exits, motion sensors where nobody should be. Door logs can reveal piggybacking when a door stays open too long.',
      body: String.raw`### Where each control works best
| Control | Good place | Why |
|---|---|---|
| **Camera** | Entrances and exits, out of reach | Captures faces and paths. An adversary can’t easily tamper with it. |
| **Motion sensor** | Server rooms, storage of sensitive items | Movement there is unexpected. |
| **Stationary guard** | Gates, lobbies, doors to secure areas | Everyone has to pass this point. |
| **Patrolling guard** | Perimeter, outside areas | Hard for an adversary to plan around. |
| **Employees** | Everywhere they work | Often the first to notice a stranger. |

A motion sensor in a busy hallway creates **false alarms**. Soon people ignore it, even in a real emergency.

Record **and** watch the camera feed. Recordings help an investigation, but only a live view helps you respond in time.

### Put the evidence together
- A **motion alert** says that something moved. A **camera** shows what it was.
- **Facial recognition** can send an alert when an unauthorized person enters.
- A **door sensor** records how long a door was open. A door that stays open longer than normal may mean **piggybacking or tailgating**.

### Read a door log
Normal opening: 4 to 6 seconds.

| Time | Badge | Door open |
|---|---|---|
| 8:02 | Lee | 5 s |
| 8:05 | Ortiz | 14 s |
| 2:47 a.m. | Shah | 5 s |

**8:05** was open far too long: two people may have entered on one badge. **2:47 a.m.** has a normal length but a strange time: the card may be stolen or cloned. The log shows that something is **suspicious**, not what happened. Check the camera next.`,
      blocks: [sort('Good placement or poor placement?', ['Good', 'Poor'],
        ['A motion sensor in a server room that few people enter', 0, 'Movement there is unexpected, so an alert means something.'],
        ['A motion sensor in the school’s main hallway at noon', 1, 'It would go off all day, and people would ignore it.'],
        ['A camera high above the main entrance', 0, 'It sees everyone who enters and is hard to reach.'],
        ['A camera at shoulder height, next to the door it watches', 1, 'An adversary could cover or turn it.'],
        ['A stationary guard at the only gate', 0, 'All traffic passes this point.'],
        ['One stationary guard for a long outside fence', 1, 'A patrolling guard covers a perimeter better.']),
      cards(['Pretexting', 'Inventing a believable reason to contact a target'], ['OSINT', 'Open source intelligence: information that is freely available'], ['C2', 'Command and control: how an adversary sends orders to a compromised device'], ['Residual risk', 'The risk left after avoiding, transferring and mitigating'], ['CIA triad', 'Confidentiality, integrity, availability'], ['Piggybacking', 'An employee is tricked into letting an adversary in'], ['Tailgating', 'An adversary follows an employee who doesn’t notice'], ['Access control vestibule', 'A space between two doors that admits one person at a time'], ['UPS', 'Uninterruptible power supply: a battery that takes over when the power fails'], ['Defense in depth', 'Layers of different controls, so that one failure doesn’t open everything'])],
      precheck: ask('Why is a motion sensor a poor choice for a busy hallway?',
        ['It creates so many false alarms that people stop taking it seriously', 'A real alarm would then be ignored.'],
        ['It can’t sense people who walk quickly', 'Fast movement is still movement.'],
        ['It would lock the doors', 'A motion sensor sends an alert. It doesn’t lock doors.'],
        ['It records people’s faces', 'A camera does that.']),
      checkpoints: [
        ask('A badge door is usually open for 5 seconds. One entry shows 16 seconds. What is the best next step?',
          ['Check the camera footage from that time', 'The long opening is a sign of piggybacking or tailgating. The camera can confirm it.'],
          ['Fire the employee whose badge was used', 'The log is suspicious, but it doesn’t prove what happened.'],
          ['Ignore it, because the badge was valid', 'A valid badge can let in a second person.'],
          ['Remove the door sensor', 'The sensor did its job.']),
        ask('A warehouse has a long outside fence and one entry gate. How should two guards be used?',
          ['One stands at the gate and one patrols the fence', 'A fixed post suits a point where traffic funnels. A patrol suits a perimeter.'],
          ['Both stand at the gate', 'Nobody would watch the fence.'],
          ['Both stay in the break room and wait for alarms', 'Guards are most useful when they can see activity.'],
          ['Both patrol at the same fixed time each night', 'A predictable patrol is easy to plan around, and the gate is empty.']),
      ],
      revisit: 'Cameras at entrances and exits, out of reach, recorded and watched. Motion sensors where movement is unexpected. Stationary guards where traffic funnels, patrols for perimeters. Door open too long may mean piggybacking or tailgating. Confirm with the camera.',
    },
  ],
};

export default pack;
