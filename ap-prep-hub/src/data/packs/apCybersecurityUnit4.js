/**
 * AP Cybersecurity Unit 4: Securing Devices — study pack.
 *
 * Written against the AP Cybersecurity CED effective Fall 2026 (topics 4.1–4.4).
 * The exam is weighted by skill, not by unit. Defensive content only: how to
 * recognize malware and password attacks, rate risks, configure controls and
 * read logs. McCreary's Cybersecurity chapters 7 and 10 (trust anchors, kernel
 * protection, containers) go well past the exam, so nothing here is adapted.
 * The CED files default logins under credential stuffing; the pack says so and
 * notes the usual meaning. All users, hashes and addresses are made up.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const cards = (...list) => ({ type: 'flashcards', cards: list.map(([front, back]) => ({ front, back })) });
const sim = (id, props = {}) => ({ type: 'sim', sim: id, props });

const pack = {
  slug: 'ap-cybersecurity/unit-4',
  subject: 'AP Cybersecurity',
  unit: 'Unit 4: Securing Devices',
  examWeight: 'no unit weighting (the exam is weighted by skill: analyze risk, mitigate risk, detect attacks)',
  intro:
    'Laptops, phones, medical pumps and coffee makers are all computers, and each one can be attacked. This unit covers malware, passwords and logins, ' +
    'the controls that protect a single device, and how its logs show that someone got in.',
  sections: [
    {
      id: '4.1a', ced: '4.1.A–B', title: 'Devices and Malware', minutes: 8,
      summary: 'Computers range from servers to tiny chips inside machines. Malware types differ in how they spread and what they do once they are in.',
      body: String.raw`### Four types of device
| Type | What it is |
|---|---|
| **Server** | Provides a service to other computers, such as DNS, DHCP or FTP. Often powerful |
| **Personal computer** | One person’s desktop or laptop |
| **Handheld** | Phones, tablets and smart watches. Small, and run on a battery |
| **Embedded** | Part of a machine. Slow, cheap and with little storage |

Everyday things with embedded computers are called **Internet of Things (IoT)** devices. Embedded computers also run cars, insulin pumps and water plants. So an attack on one can do **physical** harm.

Any computer can act as a server. The word describes the **job**, not the size.

### Types of malware
**Malware** is software made to do harm. Ask two questions: how does it **get in or spread**, and what does it **do**?

| Malware | The clue |
|---|---|
| **Virus** | Needs a **user to open** or run a file |
| **Worm** | Spreads **by itself**, with no person involved |
| **Trojan** | Hides inside software that **looks harmless** |
| **Remote access trojan (RAT)** | A trojan that lets the adversary **control** the device |
| **Ransomware** | **Encrypts** files and demands payment |
| **Spyware** | **Tracks** what the user does |
| **Keylogger** | Records **keystrokes**, so it can catch passwords. It can be software or hardware |
| **Logic bomb** | Waits for a **condition**, such as a date |
| **Rootkit** | Gets into the **operating system** and can **hide itself** |

### Fileless malware
Most malware is a file. **Fileless malware** lives in **RAM** and uses programs that are already on the device. A scan of the files may find nothing.

### One attack can use several
An employee installs a free game (**trojan**). It gives the adversary control (**RAT**), who then starts **ransomware**. Name the type that fits the behavior you are asked about.`,
      blocks: [
        sort('Which type of malware is it?', ['Virus', 'Worm', 'Trojan', 'Ransomware', 'Logic bomb', 'Rootkit'],
          ['It spreads to every computer on the network overnight while nobody is there.', 'Worm', 'It needs no human action.'],
          ['A free photo editor works well but also gives an adversary access.', 'Trojan', 'It hides in software that looks harmless.'],
          ['It starts deleting files on the first day of the next month.', 'Logic bomb', 'It waits for a condition.'],
          ['Files are locked, and a timer demands payment.', 'Ransomware', 'It encrypts files for money.'],
          ['It runs only when someone opens an attached spreadsheet.', 'Virus', 'A user must open the file.'],
          ['It is inside the operating system and removes itself from the list of running programs.', 'Rootkit', 'It controls the system and hides.']),
        sort('Which type of device is it?', ['Server', 'Personal computer', 'Handheld', 'Embedded'],
          ['A machine that answers DNS requests for a school', 'Server', 'It provides a service to other computers.'],
          ['The chip that runs an insulin pump', 'Embedded', 'It is part of a machine.'],
          ['A smart watch', 'Handheld', 'Wearables count as handheld computers.'],
          ['A student’s laptop', 'Personal computer', 'One person uses it for work and play.'],
          ['The controller in a washing machine', 'Embedded', 'This is a common IoT device.']),
      ],
      precheck: ask('What makes a worm different from a virus?',
        ['A worm spreads without a person doing anything', 'A virus needs a user to open or run a file.'],
        ['A worm always asks for money', 'That is ransomware.'],
        ['A worm can infect only phones', 'Worms can spread among many kinds of computers.'],
        ['A worm lives only in RAM', 'That describes fileless malware.']),
      checkpoints: [
        ask('A file scan finds nothing, but trusted programs on a laptop are running harmful commands from memory. What is likely?',
          ['Fileless malware', 'It lives in RAM and uses programs already on the device.'],
          ['A hardware keylogger', 'That records keys and doesn’t run commands.'],
          ['A virus in an email attachment', 'It would be a file.'],
          ['Ransomware', 'Nothing is being encrypted for payment.']),
        ask('Why are embedded computers in a water plant a serious target?',
          ['An attack on them can affect physical equipment and people', 'They control pumps and other critical systems.'],
          ['They store more data than servers', 'They have very little storage.'],
          ['They are faster than personal computers', 'They are usually slower.'],
          ['They can’t connect to a network', 'Many of them can, which is the problem.']),
      ],
      revisit: 'Devices: servers, personal computers, handhelds and embedded (IoT). Virus: a user opens it. Worm: spreads alone. Trojan: hidden in good software. RAT: remote control. Rootkit: hides in the operating system. Logic bomb: waits. Fileless: lives in RAM.',
    },
    {
      id: '4.1b', ced: '4.1.C', title: 'How Device Weaknesses Are Exploited', minutes: 7,
      summary: 'Most device attacks use a known weakness: old software, weak passwords, an unprotected startup, autorun, open ports, or no firewall or anti-malware.',
      body: String.raw`### Seven weaknesses
| Weakness | What an adversary can do |
|---|---|
| **Unpatched software** | Use an exploit for a **known** flaw to crash the device, watch the user or take control |
| **Weak authentication** | Guess the password, or trick the user into telling it |
| **No BIOS/UEFI password** | Start the computer in a special mode or from their own drive, and then change user accounts |
| **Autorun turned on** | Leave a USB drive whose malware runs **as soon as** it is plugged in |
| **Open ports** | Connect to a service that nobody needs |
| **No firewall, or a bad one** | Send malicious data that nothing filters out |
| **No anti-malware** | Install malware that nothing catches |

### Two that students mix up
- The **BIOS or UEFI** runs **before** the operating system. If it has no password, a strong Windows password doesn’t help. The adversary simply starts a **different** operating system. This attack needs the device **in hand**.
- **Autorun** is a setting. Turn it off, and a USB drive can’t start anything by itself. A user could still open a file on it.

### Write it as a chain
Exam answers should connect **weakness → action → harm**.

*The front-desk computer has autorun turned on. A visitor could plug in a USB drive that installs a keylogger. The adversary would then get the staff’s passwords and could read patient records.*

The harm can be **loss** (stolen data), **damage** (changed files), **disruption** (a service stops) or **destruction** (a wiped drive).`,
      blocks: [
        sort('Which weakness made this possible?', ['Unpatched software', 'No BIOS/UEFI password', 'Autorun', 'Open port'],
          ['A thief starts a stolen laptop from their own drive and resets the owner’s password.', 'No BIOS/UEFI password', 'They went around the operating system.'],
          ['An exploit published last year still works on a server.', 'Unpatched software', 'An update had already fixed the flaw.'],
          ['Malware starts the moment a found USB drive is plugged in.', 'Autorun', 'The device ran it without asking.'],
          ['An adversary connects to a Telnet service that nobody uses.', 'Open port', 'An unneeded port should be closed.'],
          ['A visitor turns on “recovery mode” to get higher privileges.', 'No BIOS/UEFI password', 'A startup password would block that mode.']),
      ],
      precheck: ask('Why is a known vulnerability often more dangerous than an unknown one?',
        ['Adversaries can already have a working exploit for it', 'Devices without the patch are easy targets.'],
        ['It can never be fixed', 'A known flaw usually has a patch.'],
        ['It affects only new devices', 'It affects any device without the update.'],
        ['Anti-malware software causes it', 'The flaw is in the software itself.']),
      checkpoints: [
        ask('A stolen laptop has a strong user password but no UEFI password. What can the thief still do?',
          ['Start another operating system from an external drive and change accounts', 'The user password protects only the installed system.'],
          ['Nothing, because the password is strong', 'The thief doesn’t need to use that system.'],
          ['Only guess the password online', 'They have the device in hand.'],
          ['Poison the company’s DNS server', 'That is a network attack.']),
        ask('Which is the best chain of weakness, action and harm?',
          ['The email server is unpatched, so an adversary could use a known exploit to take control and steal messages', 'All three links are there.'],
          ['The email server is unsafe', 'There is no action or harm.'],
          ['Adversaries like email servers, so data could be lost', 'It names no weakness.'],
          ['The email server is unpatched, and updates are important', 'It gives no attack and no harm.']),
      ],
      revisit: 'Weaknesses: no patches, weak logins, no BIOS or UEFI password, autorun, open ports, no firewall, no anti-malware. Explain each as weakness, then action, then harm. A startup password matters when the adversary has the device.',
    },
    {
      id: '4.1c', ced: '4.1.D', title: 'Rating Device Risks', minutes: 6,
      summary: 'The rating depends on how critical the device is, what data it holds and how likely an attack is. Always give the reason, not only the label.',
      body: String.raw`### High, moderate or low
| Rating | When | Course example |
|---|---|---|
| **High** | Sensitive data or critical operations could be compromised | An email server without a patch for a **critical, known** flaw |
| **Moderate** | Weak authentication, or a flaw that is **less likely** to be used | Water pumps with remote login but **no MFA** |
| **Low** | Little impact even if it is used | An employee’s laptop with Telnet port 23 open |

### What moves a rating
- **How critical is the device?** A pump that delivers medicine matters more than a lobby screen.
- **What data does it hold?**
- **How likely is an attack?** Look for a known exploit, and for a connection to the internet.
- **What controls exist already?**

The same weakness can get different ratings. An open Telnet port on a laptop is low. On a controller at a power station, it could be high.

### The course's pump example
Students often say high, because water is critical. The course says **moderate**, because a username and password are still required. You can argue for another rating if you give good reasons. Points come from the **reasoning**.`
        + '\n\n' + steps({
          title: 'A hospital’s infusion pumps use the factory password and are on the main network. Rate the risk.',
          steps: [
            { title: 'Weakness', body: 'The password is a published default, and any device on the network can reach the pumps.' },
            { title: 'Likelihood', body: 'High. Trying default logins takes seconds and no special skill.' },
            { title: 'Impact', body: 'High. A changed dose could hurt a patient, and that is a critical operation.' },
            { title: 'Rating and first step', body: 'High risk. Change the default logins now. Then put the pumps on their own network segment.' },
          ],
          answer: 'High: an easy attack on a critical device. The answer names the weakness, the likelihood, the impact and a control.',
        }),
      blocks: [
        sort('How would you rate it?', ['High', 'Moderate', 'Low'],
          ['A payroll server is missing a patch for a flaw that adversaries are using now.', 'High', 'The data is sensitive and an attack is likely.'],
          ['A remote login to a storage room’s thermostat has a password but no MFA.', 'Moderate', 'Authentication is weak but present.'],
          ['An old kiosk that shows only a map runs with one unneeded port open.', 'Low', 'Little would be lost.'],
          ['A database of patient records accepts a default password.', 'High', 'It is easy to attack and very sensitive.'],
          ['A practice laptop with no data on it has an outdated game.', 'Low', 'There is little impact.']),
      ],
      precheck: ask('Two devices have the same weakness. Why might their risk ratings differ?',
        ['One device is more critical or holds more sensitive data', 'Impact is part of risk.'],
        ['One device is newer', 'Age alone doesn’t set the risk.'],
        ['Ratings are random', 'They should follow from reasons.'],
        ['Risk depends only on the weakness', 'It also depends on likelihood and impact.']),
      checkpoints: [
        ask('Which fact would raise the risk rating of an unpatched server the most?',
          ['A working exploit is public, and the server stores health records', 'Likelihood and impact are both high.'],
          ['The server is painted black', 'That has no effect on risk.'],
          ['The server is turned off and unplugged', 'That lowers the likelihood.'],
          ['Two people know the admin password', 'This matters less than a public exploit.']),
        ask('Why does the course rate the water pumps without MFA as moderate?',
          ['The login is weak, but an adversary still needs a username and password', 'That makes an attack less likely.'],
          ['Water isn’t important', 'Water treatment is critical.'],
          ['The pumps can’t be reached remotely', 'They can.'],
          ['MFA is never useful for devices', 'Adding MFA would lower this risk.']),
      ],
      revisit: 'High: sensitive data or critical operations at stake. Moderate: weak login or a less likely exploit. Low: little impact. The same weakness can rate differently on another device. Give the weakness, the likelihood, the impact and a control.',
    },
    {
      id: '4.2a', ced: '4.2.A', title: 'Hashes and Salt', minutes: 9,
      summary: 'Systems store a hash of your password, not the password. A salt makes equal passwords look different and makes ready-made tables useless.',
      body: String.raw`### What a hash function does
A **cryptographic hash function** takes input of **any length** and gives an output of a **fixed length**. The output is called a **hash**, **digest**, **message digest** or **checksum**.

| Property | Meaning |
|---|---|
| **Repeatable** | The same input always gives the same hash |
| **Fixed length** | SHA-256 always gives 256 bits |
| **Pre-image resistant** | You can’t work back from the hash to the input |
| **Collision resistant** | It is very hard to **find** two inputs with the same hash |

Hashing **isn’t encryption**. There is no key, and no way to turn the hash back.

### Collisions
An n-bit hash has $2^n$ possible outputs, but the number of inputs has no limit. So two inputs **must** share a hash somewhere. That is a **collision**.

If someone finds a **fast way** to make collisions, the function is **deprecated**: it is no longer used for security. **MD5** and **SHA-1** are deprecated. SHA-256 and SHA-512 are still in use.

### Logging in without storing the password
1. You create a password. The system stores its **hash**.
2. You log in. The system hashes **what you type**.
3. If the two hashes match, you are in.

If the file is stolen, the thief gets hashes, not passwords.

### Why add salt?
If two users choose the same password, their hashes are **identical**. A thief can see that at once.

A **salt** is a few random bits, different for **each user**. The system hashes the salt **together with** the password. Now equal passwords have different hashes. The salt doesn’t need to be secret; it is stored next to the hash.

### Try it
First, change one character and count the bits that differ. Then open the stolen file. Try all the common words without salt, and again with salt. What does salt stop, and what can’t it stop?`,
      blocks: [
        sim('hash-lab', { preset: 'compare' }),
        cards(['Pre-image resistance', 'Given a hash, you can’t find the input that made it.'],
          ['Collision', 'Two different inputs with the same hash.'],
          ['Salt', 'Random bits, unique to each user, hashed together with the password.'],
          ['Deprecated', 'No longer used where security matters. MD5 and SHA-1 are examples.']),
      ],
      precheck: ask('Why should a website store hashes instead of passwords?',
        ['A thief who steals the file doesn’t see the passwords', 'The hash can’t be turned back.'],
        ['Hashes can be decrypted when a user forgets a password', 'A hash can’t be reversed. The user must set a new password.'],
        ['Hashes take no storage', 'They take some.'],
        ['Hashes stop people from choosing weak passwords', 'A weak password can be hashed too.']),
      checkpoints: [
        ask('Two users have the same password, but their stored hashes differ. Why?',
          ['Each password was hashed with a different salt', 'That is the purpose of salt.'],
          ['The hash function is random', 'The same input always gives the same hash.'],
          ['One of the hashes is a collision', 'A collision is two inputs with the same hash.'],
          ['The hash length depends on the username', 'The length is fixed.']),
        ask('Researchers find a fast way to make two files with the same hash. What should happen?',
          ['The hash function should be deprecated for security uses', 'It is no longer collision resistant.'],
          ['Nothing, because every hash function has collisions', 'They exist, but they must be too hard to find.'],
          ['The function should use a secret key', 'Hash functions like SHA-256 have no key.'],
          ['Users should pick shorter passwords', 'That makes things worse.']),
      ],
      revisit: 'A hash is repeatable, fixed in length, one-way and collision resistant. Systems compare hashes at login. Salt is random and unique per user, so equal passwords get different hashes. MD5 and SHA-1 are deprecated.',
    },
    {
      id: '4.2b', ced: '4.2.B', title: 'Password Attacks', minutes: 9,
      summary: 'Online attacks try logins on the real system, so lockouts and logs can stop them. Offline attacks work on a stolen hash file, where only strong, salted passwords help.',
      body: String.raw`### Online or offline?
| | Online | Offline |
|---|---|---|
| **Where** | on the real login page | on the adversary's **own computer** |
| **Needs** | a login page | a **stolen** password file |
| **Lockout helps?** | **yes** | **no** |
| **Seen in your logs?** | **yes** | **no** |

### Online attacks
- **Password spraying:** one **common password** against **many users**. Each account sees only one wrong try, so no lockout starts.
- **Credential stuffing:** known usernames and passwords, tried on a service or device. They may be **stolen** from another site or be factory **defaults**.

Outside this course, credential stuffing usually means stolen logins only. On the exam, default logins on a router or camera count too.

Credential stuffing works because people **reuse** passwords.

### Offline attacks
A hash can’t be reversed, but it can be **guessed**. A tool hashes a guess and compares it with the stolen hash. A match reveals the password.

| Attack | What it tries |
|---|---|
| **Brute force** | **every** possible password |
| **Dictionary** | a list of **common** passwords |
| **Rainbow table** | a **ready-made** table of passwords and their hashes |

A rainbow table saves time, because the hashes are computed **before** the attack. **Salt defeats it**: the table would have to be rebuilt for every salt.

### What stops what?
| Control | Works against |
|---|---|
| Account lockout | online guessing of **one** account |
| Salt | rainbow tables |
| Long, random password | brute force and dictionary attacks |
| **MFA** | most uses of a stolen password |`,
      blocks: [
        sim('hash-lab', { preset: 'stolen' }),
        sort('Which password attack is it?', ['Password spraying', 'Credential stuffing', 'Dictionary', 'Brute force', 'Rainbow table'],
          ['“Spring2028!” is tried once on each of 900 accounts.', 'Password spraying', 'One common password, many users.'],
          ['A new camera is opened with admin / admin.', 'Credential stuffing', 'In this course, default logins belong here.'],
          ['A tool hashes every combination from aaaaaa to zzzzzz.', 'Brute force', 'It tries all of them.'],
          ['A stolen hash is looked up in a table made last year.', 'Rainbow table', 'The hashes were computed in advance.'],
          ['A tool hashes a list of 10,000 popular passwords.', 'Dictionary', 'It uses a list of common choices.'],
          ['Logins leaked from a game site are tried at a bank.', 'Credential stuffing', 'It depends on reused passwords.']),
      ],
      precheck: ask('Why doesn’t an account lockout stop an offline attack?',
        ['The guesses never reach the real login system', 'They run on the adversary’s own computer.'],
        ['Offline attacks need no guesses', 'They make many guesses.'],
        ['Lockouts work only on phones', 'They work on many systems.'],
        ['The adversary knows the salt', 'Salt isn’t what a lockout depends on.']),
      checkpoints: [
        ask('Why does password spraying avoid account lockouts?',
          ['Each account gets only one or two wrong tries', 'The limit is counted for each account.'],
          ['It uses a rainbow table', 'Spraying is an online attack.'],
          ['It tries every possible password on one account', 'That would cause a lockout quickly.'],
          ['It never uses a wrong password', 'Most tries fail.']),
        ask('A stolen file has salted hashes. Which attack is no longer practical?',
          ['A rainbow table attack', 'A ready-made table doesn’t include the salts.'],
          ['A dictionary attack', 'The adversary can hash each word with each salt.'],
          ['A brute force attack', 'It is slower for many users, but still possible for a short password.'],
          ['Any attack at all', 'Weak passwords can still be found.']),
      ],
      revisit: 'Online attacks hit the real login: spraying is one password on many users, stuffing is known logins, including defaults. Offline attacks use a stolen file: brute force, dictionary, rainbow table. Lockout stops online guessing. Salt stops rainbow tables. MFA protects a stolen password.',
    },
    {
      id: '4.2c', ced: '4.2.C–D', title: 'Login Factors and Settings', minutes: 8,
      summary: 'A factor is a type of proof: something you know, have or are, or where you are. MFA needs two different types. Login settings make passwords harder to guess and reuse.',
      body: String.raw`### Four factors
| Factor | Examples | Weak point |
|---|---|---|
| **Knowledge** (know) | password, PIN, challenge question | can be guessed or forgotten |
| **Possession** (have) | access card, phone, token | can be stolen |
| **Biometric** (are) | fingerprint, face, voice, iris | hard to change if copied |
| **Location** (where) | GPS, Wi-Fi, IP address | can be wrong or faked |

**Multifactor authentication (MFA)** uses **two or more different factors**.

A password **and** a PIN isn’t MFA. Both are things you **know**. A password and a code from your phone is MFA.

### Login settings
| Setting | Typical value | What it does |
|---|---|---|
| **Complexity** | a character from each set | makes brute force harder |
| **Minimum length** | set by policy | each extra character multiplies the work |
| **Maximum age** | 90 or 120 days | a stolen password stops working |
| **History** | last 5–10 passwords | stops reuse |
| **Lockout** | after 3–5 wrong tries | stops online guessing |

The four character sets are uppercase, lowercase, digits and special characters.

### The debate about password age
Some national standards say **not** to force regular changes. People respond with patterns, such as PasswordFall2028 and then PasswordSpring2029. If a question asks you to **evaluate** this setting, give both sides.

### The cost of a lockout
A strict lockout stops guessing, but it also locks out real users who mistype. An adversary could even lock accounts on purpose. That trades some **availability** for security.`
        + '\n\n' + steps({
          title: 'A shared computer is for visiting engineers. Choose its login settings and justify them.',
          steps: [
            { title: 'Think about the risk', body: 'Many people walk past it, and it connects to the company network. Guessing at the keyboard is likely.' },
            { title: 'Stop guessing', body: 'Lock the account for 15 minutes after 5 wrong tries. A mistake or two won’t lock out a real user.' },
            { title: 'Make passwords strong', body: 'Require at least 12 characters and all four character sets, and remember the last 10 passwords.' },
            { title: 'Add a second factor', body: 'Require an access card as well. A password seen over a shoulder is then not enough.' },
          ],
          answer: 'Lockout, length, complexity, history and a card. Each setting is matched to a risk, and that match is the justification.',
        }),
      blocks: [
        sim('password-space'),
        sort('Which factor is it?', ['Knowledge', 'Possession', 'Biometric', 'Location'],
          ['The name of your first pet', 'Knowledge', 'It is an answer you know.'],
          ['A code from a token on your key ring', 'Possession', 'It proves that you have the token.'],
          ['A palm print', 'Biometric', 'It is a feature of your body.'],
          ['The system allows logins only from the office Wi-Fi', 'Location', 'It checks where you are.'],
          ['A bank card', 'Possession', 'You must have the object.'],
          ['A PIN', 'Knowledge', 'You remember it.']),
      ],
      precheck: ask('Which login is multifactor?',
        ['A password and a fingerprint', 'Something you know and something you are.'],
        ['A password and a PIN', 'Both are knowledge factors.'],
        ['Two security questions', 'Both are knowledge factors.'],
        ['A fingerprint and a face scan', 'Both are biometric factors.']),
      checkpoints: [
        ask('Which setting best stops someone from guessing one account’s password again and again online?',
          ['Account lockout', 'It blocks further tries after a few failures.'],
          ['Password history', 'It stops reuse of old passwords.'],
          ['Maximum password age', 'It limits how long a password works.'],
          ['Salting the hashes', 'That helps against offline attacks.']),
        ask('Why do some standards advise against forced password changes every 90 days?',
          ['Users make predictable patterns that are easy to guess', 'They change only a season or a number.'],
          ['Changing a password makes its hash longer', 'The hash length is fixed.'],
          ['A changed password can’t be salted', 'Any password can be salted.'],
          ['It stops MFA from working', 'The two settings are independent.']),
      ],
      revisit: 'Factors: know, have, are, where. MFA needs two different types. Settings: complexity, minimum length, maximum age, history and lockout. Forced changes can cause patterns. A strict lockout can hurt availability.',
    },
    {
      id: '4.3a', ced: '4.3.A–C', title: 'Policies, Anti-Malware and Updates', minutes: 7,
      summary: 'Three policies tell people what to do. Anti-malware software compares files with known signatures. Updates close flaws that adversaries already know about.',
      body: String.raw`### Three policies (managerial controls)
| Policy | It covers |
|---|---|
| **Acceptable use** | what users may do on company devices: websites, external drives, updates |
| **Password** | length, age, reuse, construction rules, password managers |
| **Software installation** | what users may install, an approved list, and how to **request** more |

A policy is a **managerial** control. It tells people what to do, but it can’t block anything by itself. A **technical** control, such as a setting, enforces it. Good answers often pair them:

*The acceptable use policy bans external drives, and the devices’ USB ports are turned off.*

### Anti-malware software
1. Malware has features that identify it, called **signatures**.
2. The software keeps a **database** of known signatures.
3. It scans files from time to time and compares them.
4. If there is a match, it **quarantines** the file (locks it away) and removes it.

**Its limit:** new malware has no signature yet. Fileless malware may have no file to scan. So the database must be kept **up to date**, and this control must not be the only one.

### Updates
A vendor learns about a flaw, fixes it and sends an **update**. A small update is a **patch**.

When a patch comes out, the flaw becomes **public**. Adversaries can study it and build an exploit. So the time between the release and **your** installation is risky.

### Why do some devices stay unpatched?
Embedded devices may be hard to update, or the vendor may have stopped making updates. A hospital can’t restart a machine during surgery. When you can’t patch a device, use **other** controls: put it on its own network segment, close ports and watch it closely.`,
      blocks: [
        sort('Which policy covers it?', ['Acceptable use', 'Password', 'Software installation'],
          ['Staff may not visit gambling sites on work laptops.', 'Acceptable use', 'It limits what users do on the device.'],
          ['Users must ask IT before they add a drawing program.', 'Software installation', 'It sets a request process.'],
          ['The last eight choices may not be used again.', 'Password', 'It bans password reuse.'],
          ['No personal USB drives may be connected.', 'Acceptable use', 'It covers external media.'],
          ['No dictionary words are allowed.', 'Password', 'It is a construction rule.'],
          ['A list shows the approved apps.', 'Software installation', 'Only approved software may be installed.']),
        cards(['Signature', 'A feature that identifies known malware.'],
          ['Quarantine', 'To lock a suspicious file away so that it can’t run.'],
          ['Patch', 'A small update that fixes a flaw.']),
      ],
      precheck: ask('Why might up-to-date anti-malware software miss an attack?',
        ['The malware is new, so its signature isn’t in the database', 'Signature matching finds only what is known.'],
        ['It checks files only for spelling', 'It compares them with signatures.'],
        ['It deletes its database every day', 'The database is kept and updated.'],
        ['It can’t scan files', 'Scanning files is its main job.']),
      checkpoints: [
        ask('Why does the risk often rise right after a patch is released?',
          ['The flaw is now public, and devices without the patch are targets', 'Adversaries can build an exploit from the details.'],
          ['Patches usually contain malware', 'Patches from the vendor fix flaws.'],
          ['The patch turns off the firewall', 'It doesn’t do that.'],
          ['Vendors stop supporting the software', 'A patch shows that it is still supported.']),
        ask('A factory machine can’t be updated. What is the best plan?',
          ['Isolate it on its own network segment and monitor it', 'Other controls can lower the risk.'],
          ['Ignore it, because it can’t be fixed', 'The risk is still there.'],
          ['Connect it directly to the internet', 'That raises the risk.'],
          ['Write a policy that it must be updated', 'A policy can’t make an update exist.']),
      ],
      revisit: 'Managerial controls: acceptable use, password and software installation policies. Technical controls enforce them. Anti-malware matches files with signatures and quarantines them, but misses new malware. Patch quickly, and isolate what you can’t patch.',
    },
    {
      id: '4.3b', ced: '4.3.D', title: 'Host-Based Firewalls', minutes: 7,
      summary: 'A host-based firewall runs on one device and still protects it when the network around it is compromised. Rules are checked in order, and the first match wins.',
      body: String.raw`### Network-based or host-based?
| | Network-based | Host-based |
|---|---|---|
| **Protects** | everything behind it | **one device** |
| **Runs on** | the network's edge | the device itself |
| **Helps when** | the attack comes from outside | the attack comes from **another device inside**, or the laptop is on café Wi-Fi |

Use both. That is **defense in depth**.

### The rules
A host-based firewall follows an **ACL** (access control list), just like in Unit 3. A rule can use the source or destination **IP address** or **port**, the **service**, the **protocol** or the **application**.

**The first rule that matches decides.** Put specific rules above general ones.

### Block traffic going out, too
Inbound rules keep adversaries out. **Outbound** rules limit the damage if one gets in.

The course's example: the firewall blocks outbound **FTP** (port 21). Then an adversary with remote access can’t use FTP to send files to their own server. Sending stolen data out is called **exfiltration**.

### The basic habit
**Block every port and service that the device doesn’t need.** An employee's laptop rarely needs to accept Telnet (port 23). Telnet also sends everything, including passwords, without encryption.

### Try it
The laptop's rules are all there, but two are in the wrong place. Follow each piece of traffic down the list, and then fix the order.`,
      blocks: [
        sim('firewall-lab', { preset: 'host' }),
        sort('Which firewall stops it?', ['Network-based', 'Host-based'],
          ['A stranger on the internet scans the whole company.', 'Network-based', 'It stands between the company and the internet.'],
          ['An infected laptop attacks the laptop at the next desk.', 'Host-based', 'The traffic never crosses the network’s edge.'],
          ['Someone on hotel Wi-Fi tries to connect to an employee’s laptop.', 'Host-based', 'The company’s firewall isn’t there.'],
          ['One filter must cover 300 devices at the same time.', 'Network-based', 'It protects everything behind it.']),
      ],
      precheck: ask('When is a host-based firewall most useful?',
        ['When another device on the same network is compromised', 'It filters traffic at the device itself.'],
        ['When a device has no operating system', 'A host-based firewall is software that runs on the device.'],
        ['When the user forgets a password', 'It doesn’t handle logins.'],
        ['When the network has no devices', 'There is nothing to protect.']),
      checkpoints: [
        ask('Rule 1 allows all outbound TCP. Rule 2 denies outbound FTP. What happens to FTP traffic?',
          ['It is allowed, because rule 1 matches first', 'The rules need to be swapped.'],
          ['It is denied, because rule 2 is more specific', 'The order decides, not how specific a rule is.'],
          ['It is denied, because a deny rule always wins', 'The first match wins.'],
          ['The firewall asks the user', 'It follows the list.']),
        ask('Why block outbound FTP on a laptop that never needs it?',
          ['Malware on the laptop could use it to send files out', 'This limits exfiltration.'],
          ['It speeds up web browsing', 'Speed isn’t the reason.'],
          ['It stops adversaries from guessing the password', 'That is a login control.'],
          ['It hides the laptop’s MAC address', 'A firewall rule doesn’t do that.']),
      ],
      revisit: 'A host-based firewall protects one device, even on a compromised network. Rules run in order and the first match decides. Block unneeded ports, and block outbound traffic such as FTP to limit exfiltration.',
    },
    {
      id: '4.4a', ced: '4.4.A–C', title: 'Signs of an Attack and Detection Tools', minutes: 9,
      summary: 'An indicator of compromise is evidence that someone got in. Choose a detection tool by looking at the device’s power, the cost, how critical it is and how easily the tool can be bypassed.',
      body: String.raw`### Indicators of compromise (IoCs)
An **IoC** is evidence that an adversary has compromised a device or network. The course has three types.

| Type | Where you look | Examples |
|---|---|---|
| **Host-based** | logs and settings | unexpected processes, new software, changed settings, strange files |
| **File-based** | the files themselves | a **hash** that matches known malware, a known bad name or path |
| **Behavior-based** | what users do, in the logs | many failed logins, odd times or places, attempts to gain **higher privileges** |

**A quick test:** if the clue is the file's hash, name or path, it is file-based. If the clue is what someone **did**, it is behavior-based. If the clue is a change to the **system**, it is host-based.

### Choosing a detection tool
| Criterion | What to think about |
|---|---|
| **Performance** | Anomaly-based tools use more memory and power. Many embedded devices can’t run **any** tool |
| **Cost** | Licenses are bought for each device |
| **Criticality** | Important devices deserve **hybrid** detection when possible |

**Endpoint detection and response (EDR)** is a service from another company. It watches all of an organization's devices from **one central place**. It is thorough and **expensive**.

### Evaluating the choice
- **Signature-based:** fast and light, with few false positives. But it is **easier to bypass**, because new malware has no signature.
- **Anomaly-based:** can catch new attacks, but it is slower, and it is a poor fit for weak devices.

**When the attack is found matters too.** An adversary who has reached the device is already past the physical and network controls. The device may be the **last** chance to stop them before they reach the data.`
        + '\n\n' + steps({
          title: 'Choose detection for 200 cheap warehouse sensors and one payroll server',
          steps: [
            { title: 'Sensors: performance', body: 'They have very little memory. They probably can’t run any detection tool.' },
            { title: 'Sensors: the alternative', body: 'Watch their traffic on the network instead, and keep them on their own segment.' },
            { title: 'Server: criticality', body: 'It holds sensitive data, and it has plenty of power. Hybrid detection fits.' },
            { title: 'Server: the cost', body: 'It is only one license. Expect some false positives, so assign someone to review the alerts.' },
          ],
          answer: 'Network monitoring for the sensors, hybrid detection for the server. The same tool isn’t right for every device.',
        }),
      blocks: [
        sort('Which type of IoC is it?', ['Host-based', 'File-based', 'Behavior-based'],
          ['A program’s hash is on a list of known malware.', 'File-based', 'The file itself is the evidence.'],
          ['A new service is running that nobody installed.', 'Host-based', 'The system has changed.'],
          ['A user logs in at 3 a.m. from another country.', 'Behavior-based', 'The time and place are unusual.'],
          ['The setting for automatic updates was turned off.', 'Host-based', 'It is an unauthorized change to a setting.'],
          ['An intern’s account tries to become an administrator.', 'Behavior-based', 'It is an attempt to gain privileges.'],
          ['A file sits in a folder that one kind of malware always uses.', 'File-based', 'The path is the clue.']),
      ],
      precheck: ask('What is an indicator of compromise?',
        ['Evidence that an adversary has gotten into a device or network', 'It is what an analyst looks for in logs and files.'],
        ['A list of approved software', 'That belongs to a policy.'],
        ['A weakness that could be exploited', 'That is a vulnerability.'],
        ['A tool that blocks ports', 'That is a firewall.']),
      checkpoints: [
        ask('Why is signature-based detection a better fit for a device with little memory?',
          ['It uses fewer system resources than anomaly-based detection', 'It only compares with known patterns.'],
          ['It catches attacks that nobody has seen before', 'That is a strength of anomaly-based detection.'],
          ['It can’t be bypassed', 'New malware can get past it.'],
          ['It needs no updates', 'Its signatures must be updated.']),
        ask('What does an EDR service offer that separate tools don’t?',
          ['One central view of threats on all the organization’s devices', 'That unified view is its main advantage.'],
          ['The lowest possible cost', 'It is expensive.'],
          ['Protection for doors and windows', 'It is for devices.'],
          ['Freedom from all false positives', 'No tool can promise that.']),
      ],
      revisit: 'IoCs: host-based (changes to the system), file-based (hash, name, path) and behavior-based (what someone did). Choose tools by performance, cost and criticality. Signature: fast, few false positives, easy to bypass. EDR: central and expensive.',
    },
    {
      id: '4.4b', ced: '4.4.D', title: 'Reading Login Logs', minutes: 8,
      summary: 'Count the users, count the addresses and look at the times. Those three facts tell you which password attack you are looking at.',
      body: String.raw`### Three questions for every login log
1. How many **usernames**?
2. How many **addresses**?
3. How **fast**, and at what time?

### The patterns
| Pattern | Likely attack |
|---|---|
| **One user**, many wrong passwords | **Online password guessing** |
| **Many users**, seconds apart, from one or a few odd addresses | **Password spraying** |
| **Default logins** on one device, in quick succession | **Credential stuffing** |
| **No failures**, but a strange time, place or address | A **stolen password** |
| Nothing at all | Perhaps an **offline** attack |

**Offline attacks can’t be detected.** They happen on the adversary's computer. If you learn that a password file was stolen, treat **every** password in it as unsafe and make **all** users reset.

### Don't stop at the failures
A successful login after a spray is the **most important line** in the log. It means that the adversary is **in**.

### False positives
People mistype. A few slow failures from the usual address, followed by a success, are normal. A worker who travels will log in from a new address. Before you act, look for a second clue or ask the user.

### Write it like an analyst
Say what the log **shows**, what it **suggests** and what to **do**.

*Six users failed to log in within six seconds, all from 198.51.100.23. This suggests password spraying. The fourth login worked, so that account should be reset now.*

### Try it
Solve all five logs. One of them is not an attack.`,
      blocks: [
        sim('login-log-lab'),
        sort('What should the team do first?', ['Reset all passwords', 'Reset one account', 'No action'],
          ['A file with every user’s password hash was posted online.', 'Reset all passwords', 'Every password in the file is unsafe.'],
          ['One login succeeded during a spray.', 'Reset one account', 'That account is compromised.'],
          ['A user failed twice at 9 a.m. and then got in from the usual desk.', 'No action', 'This looks like a typing mistake.'],
          ['A manager confirms that a login from abroad wasn’t theirs.', 'Reset one account', 'That password was stolen.']),
      ],
      precheck: ask('Forty different users fail to log in within ten seconds, all from one address. What is most likely?',
        ['Password spraying', 'Many users and one address, very fast.'],
        ['Forty people mistyped at the same moment', 'They wouldn’t share one odd address.'],
        ['An offline dictionary attack', 'That leaves nothing in your logs.'],
        ['A lost access card', 'That isn’t a login pattern like this.']),
      checkpoints: [
        ask('A log shows no failed logins, but one user logged in at 4 a.m. from a new address. What does this suggest?',
          ['The user’s password may have been stolen', 'The adversary knew it, so nothing failed.'],
          ['A brute force attack on the login page', 'That causes many failures.'],
          ['Nothing, because there were no failures', 'The time and address are both unusual.'],
          ['The server’s hashes were salted', 'A login log doesn’t show that.']),
        ask('A company learns that its password hash file was stolen. What should it do?',
          ['Require every user to reset their password', 'All passwords in the file are unsafe.'],
          ['Watch the login log for the cracking attempts', 'Offline attacks can’t be seen there.'],
          ['Reset only the passwords of users who failed to log in', 'Failures don’t show whose hash was cracked.'],
          ['Do nothing, because hashes can’t be reversed', 'They can still be guessed.']),
      ],
      revisit: 'Count users, addresses and time. One user, many failures: guessing. Many users, one address: spraying. Default logins: stuffing. No failures but odd: a stolen password. Offline attacks leave no trace, so after a stolen hash file everyone resets.',
    },
  ],
};

export default pack;
