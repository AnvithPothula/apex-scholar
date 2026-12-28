/**
 * AP Cybersecurity Unit 5: Securing Applications and Data — study pack.
 *
 * Written against the AP Cybersecurity CED effective Fall 2026 (topics 5.1–5.6;
 * 5.1, 5.2 and 5.6 are split). The exam is weighted by skill, not by unit.
 * Defensive content only, at the CED's level: the attack strings are the CED's
 * own examples, and the simulations act on a made-up app that runs nothing.
 * McCreary's Cybersecurity chapters 3–6 and 11 (cipher modes, key exchange,
 * formal models) go well past the exam; only the encryption simulation, first
 * made for AP CSP Unit 5, is adapted from that book. Where real practice goes
 * further than the CED (parameterized queries), the pack says so in one line.
 * All names, files and addresses are made up. In lesson text, ~ stands for a backtick.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const code = (text) => text.replace(/~/g, '`'); // ~x~ is inline code and ~~~ opens a block
const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const order = (title, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, hideYears: true, instruction: 'tap the steps in the order they happen.', events: events.map((label, i) => ({ year: i + 1, label })) } });
const cards = (...list) => ({ type: 'flashcards', cards: list.map(([front, back]) => ({ front, back })) });
const sim = (id, props = {}) => ({ type: 'sim', sim: id, props });

const pack = {
  slug: 'ap-cybersecurity/unit-5',
  subject: 'AP Cybersecurity',
  unit: 'Unit 5: Securing Applications and Data',
  examWeight: 'no unit weighting (the exam is weighted by skill: analyze risk, mitigate risk, detect attacks)',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Cybersecurity: Foundations, Practice, and Professional Responsibility',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/cybersecurity/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The encryption simulation follows the steps of its Symmetric Encryption and Decryption Flow MicroSim, rebuilt so you choose the keys, with public key encryption added.',
    },
  ],
  intro:
    'Data is what most adversaries are after. This unit covers how they reach it through files and applications, and how access controls, encryption, ' +
    'careful input checks and good logs keep it safe.',
  sections: [
    {
      id: '5.1a', ced: '5.1.A, 5.1.C', title: 'Exposed Files and Data Risk', minutes: 6,
      summary: 'Unencrypted files, too many administrators and loose permissions all expose data. Rate the risk by how sensitive the data is and how easy it is to reach.',
      body: code(String.raw`### Three ways that files are exposed
| Weakness | What an adversary can do |
|---|---|
| **Files aren't encrypted** | Read them, once they have the device or the drive |
| **Regular users have administrator rights** | Take over one account and get **elevated privileges** on the whole system |
| **Permissions are too loose** | View, change or destroy files, or disrupt an application |

An **administrator** can change system settings and open almost any file. A **standard user** can't. So give people standard accounts for everyday work.

### What is harmed?
- **Confidentiality:** someone **reads** data they shouldn't see.
- **Integrity:** data is **changed**.
- **Availability:** data is **destroyed**, or encrypted so that others can't use it.

### High, moderate or low?
| Risk | Typical case |
|---|---|
| **High** | Highly sensitive data and a **very likely** exploit. Plans for a military engine on an unencrypted drive |
| **Moderate** | Sensitive data with protection that is **too weak**. Customer records encrypted with a short key |
| **Low** | **Less sensitive** data with weak protection. Office memos on an open shared drive |

### How to write a risk
Name the **data**, the **weakness** and the **harm**: "Patient records are on an unencrypted laptop, so a thief could read them. That is a loss of confidentiality."`),
      blocks: [
        sort('What is harmed?', ['Confidentiality', 'Integrity', 'Availability'],
          ['A stranger reads the salary file.', 'Confidentiality', 'The data was seen by the wrong person.'],
          ['A student changes a grade in the database.', 'Integrity', 'The data no longer has its true value.'],
          ['Ransomware encrypts the only copy of the designs.', 'Availability', 'The owners can’t use the data.'],
          ['Someone deletes last year’s orders.', 'Availability', 'The data is gone.'],
          ['An open folder shows customers’ addresses to everyone.', 'Confidentiality', 'Private data can be read.'],
          ['An account number on a bill is swapped for another.', 'Integrity', 'The data was changed.']),
        sort('How high is the risk?', ['High', 'Moderate', 'Low'],
          ['Social security numbers in a public folder with no encryption', 'High', 'Very sensitive data, and anyone can reach it.'],
          ['Customer addresses encrypted with a short key', 'Moderate', 'Sensitive data with protection that is too weak.'],
          ['The picnic sign-up sheet on an open drive', 'Low', 'The data isn’t very sensitive.'],
          ['Secret aircraft plans on an unencrypted drive', 'High', 'This is like the course’s own example.']),
      ],
      precheck: ask('Why shouldn’t every employee have administrator rights?',
        ['An adversary who takes over any account would control the whole system', 'The stolen account comes with elevated privileges.'],
        ['Administrators can’t open files', 'They can open almost any file.'],
        ['Administrator accounts can’t have passwords', 'They can, and they should have strong ones.'],
        ['It would encrypt all of the files', 'Rights and encryption are separate.']),
      checkpoints: [
        ask('Which risk is highest?',
          ['Medical records on an unencrypted server that anyone on the network can open', 'The data is regulated, and it is easy to reach.'],
          ['Medical records encrypted with a long key', 'Strong protection lowers the risk.'],
          ['A cafeteria menu on an open drive', 'The data isn’t sensitive.'],
          ['Old office memos encrypted with a short key', 'The data is less sensitive, so the risk is low.']),
        ask('An adversary changes the dose in a hospital’s records. What was compromised?',
          ['Integrity', 'The data was changed from its true value.'],
          ['Confidentiality only', 'The bigger problem is that the data changed.'],
          ['Availability', 'The record is still there.'],
          ['Authentication', 'That is how users prove who they are.']),
      ],
      revisit: 'Weak points: unencrypted files, administrator rights for regular users, loose permissions. Read = confidentiality, change = integrity, destroy or lock = availability. High risk = very sensitive data and a likely exploit. A risk statement names the data, the weakness and the harm.',
    },
    {
      id: '5.1b', ced: '5.1.B.1–6', title: 'Injection: SQL and Cross Site Scripting', minutes: 9,
      summary: 'An injection attack works when an application treats what a user typed as a command. SQL injection hits the database. Cross site scripting hits other visitors.',
      body: code(String.raw`### Input that the app doesn't expect
An **application** is a program that runs instructions. A **web application** runs on a **server**, and people use it over a network.

Many applications take input from users. **Data validation** checks that the input is what the app expects **before** it is used, such as a number in a quantity box. An app that skips this check is open to **injection attacks**: the adversary types characters that **change what the program does**.

### SQL injection
**SQL** is the language that asks a database for information or changes it. An app often builds an SQL command from what you type.

In a normal search for **lamp**, the app sends a command with ~'lamp'~ in it. The quotes mark where the text begins and ends. If the input itself contains a quote, the text **ends early**, and the rest is read as **SQL**.

An SQL injection can break
- **confidentiality**, when the app returns more than it should;
- **integrity**, when it changes or deletes data.

### Cross site scripting (XSS)
Websites use **HTML**, and **JavaScript** makes them interactive. JavaScript runs in the **visitor's browser**, where it can reach data stored for that site, such as usernames and keys.

In an **XSS** attack, malicious code is put into a website, and a user's browser runs it.

| Type | Where the code is | Who is hit |
|---|---|---|
| **Reflected (Type I)** | In a **link** the user clicks | The person who clicks |
| **Stored (Type II)** | Saved **on the site**, in a comment or forum post | **Everyone** who visits the page |

### The difference
SQL injection attacks the **database on the server**. XSS attacks the **browser of another user**.

### Try it
Send the normal input first, then the attack. Then add a check and send it again. You can also type your own.`),
      blocks: [
        sim('input-lab', { preset: 'inject' }),
        sort('Which attack is it?', ['SQL injection', 'Reflected XSS', 'Stored XSS'],
          ['A forum post contains code that runs for everyone who reads it.', 'Stored XSS', 'The code is saved on the site.'],
          ['A login box is tricked into returning every row of a table.', 'SQL injection', 'The input changed a database command.'],
          ['A link in an email carries code that runs when the user clicks it.', 'Reflected XSS', 'The code is in the link.'],
          ['A search box is used to delete a table of orders.', 'SQL injection', 'This breaks integrity.'],
          ['Code in a visitor log runs in the browser of the next visitor.', 'Stored XSS', 'It stays on the site for others.']),
      ],
      precheck: ask('What lets an injection attack work?',
        ['The app uses input without checking it', 'The input can then change what the program does.'],
        ['The user has a weak password', 'That leads to password attacks.'],
        ['The network has no firewall', 'The input can arrive as normal web traffic.'],
        ['The computer has too little memory', 'That isn’t the cause of an injection.']),
      checkpoints: [
        ask('Whose computer runs the malicious code in a stored XSS attack?',
          ['The computer of each person who visits the page', 'Their browser runs the JavaScript.'],
          ['Only the database server', 'That is the target of SQL injection.'],
          ['Only the adversary’s', 'The code runs in other people’s browsers.'],
          ['No computer runs it', 'The browser does.']),
        ask('A text box asks for the number of tickets. Which check is data validation?',
          ['Accept only whole numbers from 1 to 10', 'It tests that the input is what the app expects.'],
          ['Encrypt the number', 'Encryption hides the input but doesn’t check it.'],
          ['Make a backup every night', 'Backups help after an attack.'],
          ['Show the box in a larger size', 'That doesn’t check anything.']),
      ],
      revisit: 'Injection works when input isn’t validated. SQL injection: a quote ends the text early, and the rest runs as a database command. XSS: malicious JavaScript runs in a visitor’s browser. Reflected is in a link, and stored is saved on the site and hits everyone who visits.',
    },
    {
      id: '5.1c', ced: '5.1.B.7–10', title: 'Buffer Overflow and Directory Traversal', minutes: 7,
      summary: 'A buffer overflow writes past the end of a block of memory. A directory traversal climbs out of the web folder to reach private files.',
      body: code(String.raw`### Buffer overflow
When an application takes input, it writes it to a **buffer**, a section of memory with a **fixed size**. If the input is **longer** than the buffer and nothing checks the length, the extra data **overflows** into the memory next to it and overwrites what was there.

The result can be
- a **crash**;
- or **code that runs** when it shouldn't, so the adversary can view, change or delete files.

### Directory traversal
The files of a web application are in **directories** (folders) on a server. A browser asks for one with an HTTP **GET request**.

In a **directory traversal** attack, the adversary changes the URL or GET request to reach files **outside** the web folder. The clue is ~../~, which means "go **up** one directory."`
        + '\n\n' + steps({
          title: 'A server keeps its pictures in /var/www/images. Where does ../../../etc/passwd lead?',
          steps: [
            { title: 'Start in the pictures folder', body: 'The path begins at ~/var/www/images~.' },
            { title: 'Go up once', body: 'The first ../ leads to ~/var/www~.' },
            { title: 'Go up twice more', body: 'The second leads to ~/var~, and the third to ~/~, the root of the file system.' },
            { title: 'Follow the rest', body: 'From the root, ~etc/passwd~ is ~/etc/passwd~. On Linux, it lists the usernames on the device.' },
          ],
          answer: 'Each ../ removes one folder from the path. Three of them take you from /var/www/images to the root.',
        })
        + String.raw`

### Telling the four attacks apart
| Attack | Look for |
|---|---|
| **SQL injection** | quotes, ~OR 1=1~, two dashes, SQL words |
| **XSS** | a **script** tag |
| **Buffer overflow** | input that is **far too long** |
| **Directory traversal** | ~../~ in a path |

### Try it
In the picture field, watch the path change. In the name field, type a name with more than eight letters and see where the extra ones go.`),
      blocks: [
        sim('input-lab', { preset: 'server' }),
        sort('Which attack does this input suggest?', ['SQL injection', 'XSS', 'Buffer overflow', 'Directory traversal'],
          ['A phone number that is 5,000 digits long', 'Buffer overflow', 'It is far longer than any real phone number.'],
          ['photos/../../../etc/shadow', 'Directory traversal', 'The ../ parts climb out of the folder.'],
          ['<script>...</script>', 'XSS', 'A script tag has no place in normal text.'],
          ['x\' OR 1=1 --', 'SQL injection', 'A quote, a condition that is always true, and a comment.'],
          ['../../config/settings', 'Directory traversal', 'It tries to reach a settings file above the web folder.']),
      ],
      precheck: ask('What is a buffer?',
        ['A section of memory with a fixed size', 'Input is written there before the app uses it.'],
        ['A copy of a file on another drive', 'That is a backup.'],
        ['A device that filters network traffic', 'That is a firewall.'],
        ['A list of allowed users', 'That is an access control list.']),
      checkpoints: [
        ask('A server’s files are in /srv/web/files. Which directory does ../../ lead to from there?',
          ['/srv', 'One step up is /srv/web, and the second is /srv.'],
          ['/srv/web', 'That is only one step up.'],
          ['/', 'That takes three steps.'],
          ['/srv/web/files', 'That is the starting point.']),
        ask('Which defense stops a buffer overflow most directly?',
          ['Checking the length of the input before storing it', 'Input that is too long never reaches the buffer.'],
          ['Removing quotes from the input', 'That helps against SQL injection.'],
          ['Using a longer password', 'The attack doesn’t use a password.'],
          ['Encrypting the drive', 'The overflow happens in memory.']),
      ],
      revisit: 'Buffer overflow: too much input spills into the memory next door, and the app crashes or runs code. Directory traversal: ../ in a URL or GET request climbs out of the web folder. Clues: quotes and OR 1=1 (SQL), script tags (XSS), huge input (overflow), ../ (traversal).',
    },
    {
      id: '5.2a', ced: '5.2.A–B', title: 'States and Types of Data', minutes: 7,
      summary: 'Data can be at rest, in transit or in use, and each state needs its own protection. Laws add rules for personal, health and card data.',
      body: code(String.raw`### Three states of data
| State | Where it is | How to protect it |
|---|---|---|
| **At rest** | Stored on a drive | Guard the drive, and **encrypt** the data |
| **In transit** | Moving from one device to another | Guard the cables, and **encrypt** the data |
| **In use** | Being processed by software or a person | **Access controls.** Data must be **unencrypted** to be used |

The last row is a favorite on tests. Encryption can't protect data while someone is working with it.

### Regulated data
| Type | Examples | Rule |
|---|---|---|
| **PII**, personally identifiable information | name, address, fingerprints, social security number | **Privacy Act** of 1974. **COPPA** (1998) for children under 13 |
| **PHI**, protected health information | test results, doctor's notes, health bills | **HIPAA** (1996) |
| **PCI**, payment card information | card number, expiration date, CVV | **PCI-DSS** |

PCI-DSS is an industry **standard**. The others are laws.

Organizations **label** regulated data and write policies for how to store, send and handle it. The more **sensitive** the data, the stronger the security.

### Two managerial controls
- A **cryptography policy** lists the approved algorithms, the **key lengths**, and how keys are made and stored.
- A **web application security policy** says **when** an application is tested, **how** it is tested, and how fast a flaw must be fixed for each level of risk.

Both are documents, so they are **managerial** controls. The encryption itself is a **technical** control.`),
      blocks: [
        sort('Which state is the data in?', ['At rest', 'In transit', 'In use'],
          ['A backup on a hard drive in a closet', 'At rest', 'It is stored on a drive.'],
          ['An email on its way to a customer', 'In transit', 'It is moving between devices.'],
          ['A spreadsheet that an accountant is editing', 'In use', 'It must be unencrypted while it is being edited.'],
          ['A form being sent from a browser to a server', 'In transit', 'It is crossing the network.'],
          ['Last year’s records on a USB drive', 'At rest', 'The data isn’t moving or being processed.']),
        sort('Which type of data is it?', ['PII', 'PHI', 'PCI'],
          ['The CVV code on a credit card', 'PCI', 'It is used to process card payments.'],
          ['An X-ray report', 'PHI', 'It is about a patient’s health.'],
          ['A fingerprint used at a door', 'PII', 'Biometric data can identify a person.'],
          ['A bill for a visit to the doctor', 'PHI', 'Payment for health care counts.'],
          ['A home address and date of birth', 'PII', 'Together or alone, they help identify someone.']),
      ],
      precheck: ask('Which state of data can’t be protected by encryption?',
        ['In use', 'It must be unencrypted to be processed.'],
        ['At rest', 'Stored files can be encrypted.'],
        ['In transit', 'Data can be encrypted before it is sent.'],
        ['Backed up', 'A backup is data at rest.']),
      checkpoints: [
        ask('A clinic sends test results to a hospital over the internet. Which protection fits best?',
          ['Encrypt the results before sending them', 'They are in transit, and health data is regulated.'],
          ['Lock the clinic’s server room', 'That protects data at rest in the clinic.'],
          ['Remove access controls so that the hospital can open the file', 'That would expose the data.'],
          ['Nothing, since test results aren’t regulated', 'HIPAA covers them.']),
        ask('Which item belongs in a cryptography policy?',
          ['The shortest key length that may be used', 'It sets the encryption rules.'],
          ['The number of days a user may take off', 'That is an employment rule.'],
          ['The list of blocked ports', 'That is a firewall setting.'],
          ['The map of the server room', 'That is about physical security.']),
      ],
      revisit: 'At rest: on a drive. In transit: moving. In use: being processed, so it can’t be encrypted and needs access controls. PII (Privacy Act, COPPA), PHI (HIPAA), PCI (PCI-DSS). A cryptography policy sets algorithms and key rules. A web application security policy sets testing and repair times.',
    },
    {
      id: '5.2b', ced: '5.2.C', title: 'Access Control Models', minutes: 8,
      summary: 'Access control decides which subjects can do what to which objects. RBAC uses roles, RuBAC uses rules, DAC lets owners decide, and MAC uses fixed levels.',
      body: code(String.raw`### Three words first
- A **subject** is a user or an application that wants access.
- An **object** is a file or an application.
- An **operation** is what the subject wants to do: view, change, add or remove.

### Four models
| Model | Who or what decides | Example |
|---|---|---|
| **Role-based** (RBAC) | Your **role** | Only accountants can open the payroll software |
| **Rule-based** (RuBAC) | A **rule** that is checked each time | Nobody can open the database after hours |
| **Discretionary** (DAC) | The **owner** of the file | Bob lets Alice edit his file and lets Frank only view it |
| **Mandatory** (MAC) | Fixed **levels** set by an administrator | Only people with secret clearance can read secret files |

RuBAC usually sits **on top of** another model. You may have the right role and still be stopped by a rule.

In DAC, **administrators** can override the choices of an owner.

### Bell-LaPadula
**Bell-LaPadula** is a MAC model that governments and militaries use. It protects **confidentiality** with two rules:
1. **Simple Security Property:** you may **not read up**, above your level.
2. **\* (Star) Security Property:** you may **not write down**, below your level.

Remember **WURD**: **w**rite **u**p, **r**ead **d**own.

The second rule surprises people. It is there so that nobody can copy a secret into a file that anyone can read.

### Least privilege
The **principle of least privilege** says to give each user or application **exactly the access it needs, and no more**. It applies in all four models.

### Try it
Choose the secret level and turn the star property off. What could leak?`),
      blocks: [
        sim('level-lab'),
        sort('Which access control model is it?', ['RBAC', 'RuBAC', 'DAC', 'MAC'],
          ['Nurses can open patient charts, and cashiers can’t.', 'RBAC', 'The job decides.'],
          ['A student shares her own document with two friends.', 'DAC', 'The owner decides.'],
          ['No one can log in from outside the country.', 'RuBAC', 'A rule applies to everyone.'],
          ['Every file and every person has a clearance level.', 'MAC', 'An administrator sets the levels.'],
          ['The lab’s files are locked from 6 p.m. to 6 a.m., even for lab staff.', 'RuBAC', 'The rule works on top of the staff’s normal access.'],
          ['All new coaches get the same access as other coaches.', 'RBAC', 'Access comes with the role.']),
      ],
      precheck: ask('In Bell-LaPadula, what may a user with secret clearance do?',
        ['Read confidential files and write to top secret files', 'Read down, write up.'],
        ['Read top secret files', 'That would be reading up.'],
        ['Write to public files', 'That would be writing down, which could leak secrets.'],
        ['Read and write everything', 'Both rules set limits.']),
      checkpoints: [
        ask('An accountant has the right role for the payroll system, but she is refused at 11 p.m. What stopped her?',
          ['A rule in rule-based access control', 'The time of day is checked on top of her role.'],
          ['The owner’s choice in discretionary control', 'Nothing here says that an owner refused her.'],
          ['The Simple Security Property', 'That is about clearance levels.'],
          ['Least privilege always blocks night work', 'It says to give the access that is needed. It has no set hours.']),
        ask('A summer worker needs to view the schedule. What does least privilege suggest?',
          ['Give read access to the schedule only', 'That is all the job needs.'],
          ['Give administrator rights for the summer', 'That is far more than needed.'],
          ['Give read and write access to all shared files', 'The worker only has to view one file.'],
          ['Give no access at all', 'Then the worker can’t do the job.']),
      ],
      revisit: 'Subjects do operations on objects. RBAC: role. RuBAC: a rule on top, such as hours. DAC: the owner chooses. MAC: levels set by an administrator. Bell-LaPadula: no read up, no write down (WURD), so secrets can’t leak. Least privilege: exactly the access that is needed.',
    },
    {
      id: '5.2c', ced: '5.2.D', title: 'Linux Permissions and chmod', minutes: 10,
      summary: 'Linux sets read, write and execute for the owner, the group and everyone else. You can read them with ls -l and change them with chmod.',
      body: code(String.raw`### Reading the permissions
**Authorization** means that someone is allowed a certain type of access. On Linux, the command ~ls -l~ shows it for each file:

~~~
-rwxr-x---  ana  team  backup.sh
~~~

Skip the first character, which only says that this is a file. The other nine are **three sets of three**, always in this order:

| Set | Who | Here |
|---|---|---|
| 1 | **owner** (ana) | ~rwx~: read, write, execute |
| 2 | **group** (team) | ~r-x~: read and execute |
| 3 | **others** | ~---~: nothing |

- ~r~ read: view the file
- ~w~ write: change the file
- ~x~ execute: run the file as a program
- ~-~ that permission is missing

A ~+~ at the end means that extra permissions are set. See them with ~getfacl~.

### chmod with numbers
Add the values: **read 4, write 2, execute 1**. Then write one digit each for the owner, the group and others.

| Digit | Meaning |
|---|---|
| **7** | read, write, execute |
| **6** | read, write |
| **5** | read, execute |
| **4** | read |
| **0** | nothing |

So ~chmod 750 backup.sh~ gives the permissions above.

### chmod with letters
Say **who**, then ~+~ or ~-~, then **what**. Who can be ~u~ (owner), ~g~ (group), ~o~ (others) or ~a~ (all).

- ~chmod g-w notes.txt~ takes write access from the group.
- ~chmod ug+rx test.sh~ gives read and execute to the owner and the group.

Numbers **replace** all of the permissions. Letters **change** only what you name.

**A trap:** ~o~ means **others**, not owner. The owner is ~u~, for user.`
        + '\n\n' + steps({
          title: 'Free response style: write a chmod command so only the owner can edit notes.txt and the group can read it.',
          steps: [
            { title: 'Owner', body: 'Editing takes read and write: $4 + 2 = 6$.' },
            { title: 'Group', body: 'Reading is $4$.' },
            { title: 'Others', body: 'Nobody else is mentioned, so least privilege gives $0$.' },
            { title: 'Write the command', body: '~chmod 640 notes.txt~. The listing then starts with ~-rw-r-----~.' },
          ],
          answer: 'chmod 640 notes.txt. On the exam, include the file name and explain what each digit does.',
        })
        + String.raw`

### Try it
Fix all four files. Watch how the letters and the digits change together.`),
      blocks: [
        sim('permission-lab'),
        cards(['chmod 600', 'rw-------  The owner reads and writes. Nobody else has access.'],
          ['chmod 644', 'rw-r--r--  The owner reads and writes. Everyone else reads.'],
          ['chmod 755', 'rwxr-xr-x  The owner has everything. Everyone else reads and runs.'],
          ['chmod 777', 'rwxrwxrwx  Everyone can do everything. This is almost never a good idea.'],
          ['chmod o-r report.txt', 'Takes read access away from others.']),
      ],
      precheck: ask('What does chmod 640 report.txt allow?',
        ['The owner can read and write, the group can read, and others can do nothing', '6 is 4 + 2, 4 is read, and 0 is nothing.'],
        ['Everyone can read and write', 'That would be 666.'],
        ['The owner can run the file as a program', 'Execute is 1, and 6 doesn’t include it.'],
        ['The group can write, and others can read', 'The second digit, 4, is read only.']),
      checkpoints: [
        ask('A listing shows -rw-rw-r--. Which command takes away only the group’s write access?',
          ['chmod g-w file', 'g is the group, and -w removes write.'],
          ['chmod o-w file', 'o means others, and they don’t have write access.'],
          ['chmod 444 file', 'That takes write access from the owner too.'],
          ['chmod g+w file', 'That adds what the group already has.']),
        ask('Which digit gives read and execute but not write?',
          ['5', 'Read is 4 and execute is 1.'],
          ['6', 'That is read and write.'],
          ['3', 'That is write and execute.'],
          ['7', 'That includes write.']),
        ask('A listing shows -rwxrwxrwx for a file of passwords. What is the problem?',
          ['Every user on the system can read, change and run it', 'It breaks least privilege.'],
          ['Only the owner can open it', 'The last six letters give access to the group and others.'],
          ['The file is encrypted', 'Permissions don’t show encryption.'],
          ['The file is empty', 'The permissions don’t show the size.']),
      ],
      revisit: 'Nine letters: owner, group, others, each with r, w and x. Read 4, write 2, execute 1: 750 is rwxr-x---. Numbers replace everything, and letters change one thing: g-w, o-r, ug+rx. u is the owner, and o is others. ls -l shows permissions, and getfacl shows the extra ones.',
    },
    {
      id: '5.3', ced: '5.3.A–B', title: 'Protecting Stored Data with Encryption', minutes: 8,
      summary: 'Encryption combines plaintext with a key to make ciphertext. Symmetric encryption, such as AES, uses the same key to lock and unlock.',
      body: code(String.raw`### The words
- **Cryptography** hides information.
- **Plaintext** is the information before it is hidden.
- **Ciphertext** is the scrambled result.
- An **algorithm** is the process, and a **key** is the secret value that goes into it.
- **Encryption** turns plaintext into ciphertext. **Decryption** turns it back.

The algorithm can be public. The **key** is what must stay secret.

### Keyspace
The **keyspace** is the number of possible keys. The larger it is, the longer it takes to find the right key by chance.

### Two ways to classify an algorithm
| By keys | |
|---|---|
| **Symmetric** | the **same** key encrypts and decrypts |
| **Asymmetric** | **two** keys: one encrypts, and the other decrypts |

| By how it takes in data | |
|---|---|
| **Block** | fixed-size **chunks** |
| **Stream** | **continuous**, one element at a time |

### AES
The **Advanced Encryption Standard** (AES) is the most common symmetric algorithm. It is a **block** cipher with blocks of **128 bits** (16 bytes). It protects Wi-Fi, web browsing and files on drives.

AES keys come in different lengths. **Longer keys are more secure but slower.** The block stays at 128 bits, whatever the key length.

### On the command line
**OpenSSL** can encrypt a file with AES and a 128-bit key made from a password:

~~~
openssl enc -aes-128-cbc -e \
  -in test -k password -out test.enc
~~~

To decrypt it, change ~-e~ to ~-d~ and swap the files:

~~~
openssl enc -aes-128-cbc -d \
  -in test.enc -k password -out test
~~~

Read it in parts: ~-e~ or ~-d~ is encrypt or decrypt, ~-in~ is the file you start with, ~-k~ is the password, and ~-out~ is the new file. A ~\~ at the end of a line only means that the command goes on. You can type it all on one line.`),
      blocks: [
        sim('key-lab', { preset: 'symmetric' }),
        sort('Match the clue to the term', ['Plaintext', 'Ciphertext', 'Key', 'Algorithm'],
          ['The readable message before encryption', 'Plaintext', 'It goes into the algorithm.'],
          ['AES', 'Algorithm', 'It is the process, and anyone may know it.'],
          ['The scrambled file test.enc', 'Ciphertext', 'It is the output of encryption.'],
          ['The secret value that both people must share', 'Key', 'It must be kept secret.'],
          ['The medical record that you want to hide', 'Plaintext', 'It hasn’t been encrypted yet.']),
      ],
      precheck: ask('What makes an algorithm symmetric?',
        ['The same key encrypts and decrypts', 'AES is an example.'],
        ['The plaintext and ciphertext are the same', 'Then nothing would be hidden.'],
        ['It uses a public key and a private key', 'That is asymmetric.'],
        ['It works only on blocks of data', 'That describes a block cipher, which is a separate question.']),
      checkpoints: [
        ask('Which statement about AES with a 256-bit key is correct?',
          ['It still encrypts data in 128-bit blocks', 'The key length changes, but the block size doesn’t.'],
          ['It encrypts data in 256-bit blocks', 'AES always uses 128-bit blocks.'],
          ['It is faster than AES with a 128-bit key', 'Longer keys take more time.'],
          ['It uses two different keys', 'AES is symmetric.']),
        ask('What does this command do? openssl enc -aes-128-cbc -d -in plan.enc -k moon42 -out plan',
          ['Decrypts plan.enc and saves the result as plan', '-d means decrypt.'],
          ['Encrypts plan and saves it as plan.enc', 'That would use -e, with the files the other way around.'],
          ['Deletes plan.enc', 'The -d stands for decrypt.'],
          ['Makes a hash of plan.enc', 'A hash uses a different command.']),
      ],
      revisit: 'Plaintext + key → ciphertext. Symmetric: one shared key. AES is a symmetric block cipher with 128-bit blocks. A longer key means a larger keyspace: more secure but slower. OpenSSL: -e encrypts, -d decrypts, -in and -out name the files, and -k gives the password.',
    },
    {
      id: '5.4', ced: '5.4.A–C', title: 'Asymmetric Cryptography', minutes: 10,
      summary: 'Each person has a public key and a private key. Lock a message with the receiver’s public key, and only the receiver’s private key opens it.',
      body: code(String.raw`### Why use two keys?
With symmetric encryption, both people need the same secret key, so someone has to send it safely first. **Asymmetric** encryption solves that problem. No secret has to be shared.

### The key pair
The **receiver** makes a **key pair**. The two keys are made together, have the same length and undo each other.

- The **public key** is published for anyone to use.
- The **private key** is kept secret and **never** shared.

What one key encrypts, **only the other** can decrypt.

If the private key is shared, stolen or damaged, **delete the pair and make a new one**.

### Which key do I use?
To send Ben a secret message:
1. Lock it with **Ben's public key**.
2. Ben opens it with **Ben's private key**.

Ask yourself **who should be able to read it**. Use that person's public key.

### How key length matters
A binary key with $n$ bits has a keyspace of $2^n$. On average, an adversary finds the key after trying **half** of them:

$$\frac{2^n}{2} = 2^{n-1}$$

Each extra bit **doubles** the work.`
        + '\n\n' + steps({
          title: 'How many guesses does a 10-bit key take on average? What about an 11-bit key?',
          steps: [
            { title: 'Find the keyspace', body: '$2^{10} = 1{,}024$ keys.' },
            { title: 'Take half', body: '$2^{10-1} = 2^9 = 512$ guesses on average.' },
            { title: 'Add one bit', body: '$2^{11} = 2{,}048$ keys, so $2^{10} = 1{,}024$ guesses on average.' },
          ],
          answer: '512 guesses for 10 bits and 1,024 for 11 bits. One more bit doubles the time. Real keys have 128 bits or more.',
        })
        + String.raw`

Longer keys also take **more time** to use. Computers keep getting faster, so the recommended lengths go **up** over the years.

**Compare only keys of the same algorithm.** RSA with 4096 bits is stronger than RSA with 2048 bits. But a 2048-bit RSA key isn't automatically stronger than a 256-bit AES key.

### Algorithms and commands
Common asymmetric algorithms are **RSA** and **elliptic curve cryptography** (ECC). They are also used for **digital signatures** and **digital certificates**.

Make a 2048-bit key pair:
~~~
openssl genrsa -out rsa.pem
~~~
Take out the public key, so that you can share it:
~~~
openssl rsa -pubout -in rsa.pem \
  -outform PEM -out public.pem
~~~
Encrypt with the **public** key:
~~~
openssl pkeyutl -encrypt -pubin \
  -inkey public.pem -in test -out test.enc
~~~
Decrypt with the **private** key:
~~~
openssl pkeyutl -decrypt \
  -inkey rsa.pem -in test.enc -out test
~~~`),
      blocks: [
        sim('key-lab', { preset: 'public' }),
        order('Ana sends Ben a secret file',
          'Ben makes a key pair',
          'Ben publishes his public key',
          'Ana encrypts the file with Ben’s public key',
          'Ana sends the encrypted file',
          'Ben decrypts the file with his private key'),
        sort('Symmetric or asymmetric?', ['Symmetric', 'Asymmetric'],
          ['AES', 'Symmetric', 'One key does both jobs.'],
          ['RSA', 'Asymmetric', 'It uses a key pair.'],
          ['Both people must already share a secret.', 'Symmetric', 'That is its main difficulty.'],
          ['One key can be posted on a website.', 'Asymmetric', 'The public key is meant to be shared.'],
          ['Elliptic curve cryptography', 'Asymmetric', 'ECC is on the course’s list with RSA.']),
      ],
      precheck: ask('Maya wants to send Leo a secret message. Which key should she use to encrypt it?',
        ['Leo’s public key', 'Only Leo’s private key can open it.'],
        ['Leo’s private key', 'Only Leo should ever have it.'],
        ['Maya’s public key', 'Then only Maya could open it.'],
        ['Maya’s private key', 'Anyone with Maya’s public key could open it.']),
      checkpoints: [
        ask('A key goes from 64 bits to 65 bits. What happens to the average number of guesses?',
          ['It doubles', 'It goes from 2 to the 63rd power to 2 to the 64th power.'],
          ['It goes up by one', 'The number of keys grows by a factor of two, not by one.'],
          ['It goes up by 65', 'Each bit doubles the keyspace.'],
          ['It stays the same', 'A longer key has a larger keyspace.']),
        ask('Leo’s laptop, with his private key on it, is stolen. What should he do?',
          ['Delete the key pair and make a new one', 'The thief could read anything sent to the old public key.'],
          ['Publish a second copy of the same public key', 'It would still match the stolen private key.'],
          ['Send his private key to his friends', 'It must never be shared.'],
          ['Make only a new public key', 'The two keys are made together, as a pair.']),
        ask('Which comparison of key lengths is valid?',
          ['AES-256 is more secure than AES-128', 'Both use the same algorithm.'],
          ['RSA-2048 is more secure than AES-256 because 2048 is larger', 'You can’t compare lengths across algorithms.'],
          ['AES-128 is more secure than AES-256 because it is faster', 'Speed isn’t security.'],
          ['RSA-2048 and RSA-4096 are equally secure', 'The longer key is more secure.']),
      ],
      revisit: 'Encrypt with the receiver’s public key, and decrypt with the receiver’s private key. If the private key leaks, make a new pair. An $n$-bit key has $2^n$ possible keys and takes $2^{n-1}$ guesses on average, so one more bit doubles the work. Compare key lengths only within one algorithm. RSA and ECC are asymmetric.',
    },
    {
      id: '5.5', ced: '5.5.A–B', title: 'Protecting Applications', minutes: 7,
      summary: 'Security belongs in the design, and it should be on from the start. Checking and sanitizing user input stops three of the attacks from Topic 5.1.',
      body: code(String.raw`### Secure by design
**Secure by design** asks companies to think about security in **every phase** of making a product, starting with the design. It has three principles:
1. **Take ownership** of customers' security.
2. Be **open** and accountable. Share security news and updates quickly.
3. Have **leaders** who put security first.

### Secure by default
**Secure by default** is one part of that. Security features are **already on** when you take the product out of the box.

| Secure by default | Not secure by default |
|---|---|
| The router makes you choose a password at setup | Every router ships with admin / admin |
| Updates install by themselves | You have to find the update page |

### Sanitizing input
Applications wrap what you type in **control characters**, such as **single quotes, double quotes and semicolons**. If the input contains those characters, it can break out of its place.

So a programmer uses a function that checks the input. It can do one of two things:
- **sanitize** it: **remove** the dangerous characters;
- **reject** it: show an **error** and ask again.

This protects against **SQL injection**, **XSS** and **directory traversal**. A limit on **length** does the same for buffer overflows.

### A cost to know
A strict filter can also hurt real users. A person named **O'Brien** has a single quote in their name.

**Beyond the exam:** professionals also send the command and the input to the database separately, so input can never become a command.

### Try it
Send each attack with no check, then with each of the two checks. Then type **O'Brien** into the shop search.`),
      blocks: [
        sim('input-lab', { preset: 'protect' }),
        sort('Secure by design, secure by default, or sanitizing input?', ['Secure by design', 'Secure by default', 'Sanitizing input'],
          ['A new phone asks for a passcode during setup.', 'Secure by default', 'Protection is on from the start.'],
          ['Engineers review security before any code is written.', 'Secure by design', 'It is part of the design phase.'],
          ['A form removes angle brackets from comments.', 'Sanitizing input', 'It takes out characters that could make a script tag.'],
          ['A company announces a flaw and its fix the same day.', 'Secure by design', 'This is openness and accountability.'],
          ['Encryption is already on when you buy the laptop.', 'Secure by default', 'The user doesn’t have to turn it on.'],
          ['A search box deletes single quotes and semicolons.', 'Sanitizing input', 'Those are control characters.']),
      ],
      precheck: ask('What does it mean to sanitize user input?',
        ['To remove characters that could change what the app does', 'Quotes and semicolons are examples.'],
        ['To encrypt it before storing it', 'Encryption hides data but doesn’t remove anything.'],
        ['To back it up', 'A backup is a copy.'],
        ['To scan the computer for malware', 'That is what anti-malware does.']),
      checkpoints: [
        ask('A camera is sold with its password protection off. Which principle does it break?',
          ['Secure by default', 'Security features should be on out of the box.'],
          ['Least privilege', 'That is about giving only the needed access.'],
          ['Discretionary access control', 'That lets owners set permissions.'],
          ['Data in transit', 'That is a state of data.']),
        ask('Which attack would removing ../ from user input help to stop?',
          ['Directory traversal', 'The ../ climbs to a higher folder.'],
          ['Buffer overflow', 'A length limit stops that.'],
          ['Password spraying', 'That uses common passwords on many accounts.'],
          ['Tailgating', 'That is a physical attack.']),
      ],
      revisit: 'Secure by design: security in every phase, with ownership, openness and leadership. Secure by default: protections are on out of the box. Control characters (quotes, semicolons) can break out of a field, so the app sanitizes or rejects them. That stops SQL injection, XSS and directory traversal.',
    },
    {
      id: '5.6a', ced: '5.6.A–D', title: 'Detecting Attacks on Data', minutes: 9,
      summary: 'Logs, honeypots, hashes and data loss prevention each catch something different. Know which works in real time and what each one misses.',
      body: code(String.raw`### Watching who touches the data
**Accounting** is recording and monitoring what users do. In a log of file access, look for
- files that **aren't usually opened**;
- access outside a user's **normal pattern**: time, place or type of device;
- attempts to **copy or delete** sensitive files.

### Four detective controls
| Control | How it works | Cost | When it tells you |
|---|---|---|---|
| **Honeypot** | A **fake** file that looks valuable. Nobody has a reason to open it | low | **right away** |
| **Hash check** | Compares a file's hash with an earlier one | low | **after** the change |
| **Log analysis** | Finds odd access. Needs **automation** to be fast | varies | right away or after |
| **Data loss prevention** (DLP) | A service that monitors access, use and sending | **high** | right away |

### How to choose
Think about the **cost**, how **sensitive or critical** the data is, and its **classification**. Health, school and financial data often **must** be monitored by law.

### What each one misses
A **false negative** is an attack that nobody notices.
- A **hash** shows only that data **changed**. If someone **copies** a file, its hash stays the same.
- A **honeypot** misses an adversary who **never opens it**.

### Checking a file with its hash
A hash function is **repeatable**: the same input always gives the same output. Record the hash today. If it is **different** tomorrow, the file was **altered** in between.

| System | Command |
|---|---|
| Windows PowerShell | ~Get-FileHash testfile -Algorithm SHA256~ |
| Linux (BASH) | ~sha256sum testfile~ |
| Mac (zsh) | ~shasum -a 256 testfile~ |`
        + '\n\n' + steps({
          title: 'Monday’s hash of rates.csv starts with 9f3c. Friday’s starts with b107. What can you conclude?',
          steps: [
            { title: 'Compare', body: 'The two hashes are different.' },
            { title: 'Conclude', body: 'The file was **altered** at some time between Monday and Friday.' },
            { title: 'Say what you don’t know', body: 'The hash doesn’t show **who** changed it, **what** changed or **why**. It might be a normal update.' },
            { title: 'Take the next step', body: 'Look at the access log for those days, and compare the file with a backup.' },
          ],
          answer: 'The integrity of the file is in question. A changed hash proves a change, but it doesn’t prove an attack.',
        })),
      blocks: [
        sim('hash-lab', { preset: 'compare' }),
        sort('Which control fits best?', ['Honeypot', 'Hash check', 'DLP service'],
          ['A fake file named passwords.xlsx alerts the team when it is opened.', 'Honeypot', 'No one has a real reason to open it.'],
          ['An installer is compared with the value on the maker’s site.', 'Hash check', 'A match shows that it wasn’t altered.'],
          ['A bank pays a company to stop card numbers from being emailed out.', 'DLP service', 'It watches how data is used and sent.'],
          ['A cheap way to learn whether a settings file changed overnight', 'Hash check', 'Compare the old hash with the new one.'],
          ['Strong monitoring for all users, at a high price', 'DLP service', 'It is the expensive option.']),
      ],
      precheck: ask('A thief copies a file but doesn’t change it. Will a hash check notice?',
        ['No, because the file is the same', 'The same input gives the same hash.'],
        ['Yes, because copying changes the hash', 'Reading or copying doesn’t alter the file.'],
        ['Yes, because the hash records who opened it', 'A log does that.'],
        ['No, because hashes work only on passwords', 'Any file can be hashed.']),
      checkpoints: [
        ask('Why is any access to a honeypot suspicious?',
          ['The file is fake, so nobody has a real reason to open it', 'That is what makes the alert so useful.'],
          ['Only administrators can see it', 'It is meant to be found.'],
          ['It contains real passwords', 'The data in it is fake.'],
          ['Its hash changes when someone looks at it', 'Looking at a file doesn’t change its hash.']),
        ask('Which method can stop an attack while it is happening?',
          ['Automated log analysis that sends alerts in real time', 'The team can respond at once.'],
          ['Comparing hashes at the end of the month', 'That finds changes later.'],
          ['Reading last year’s logs', 'That looks back at the past.'],
          ['Writing down a file’s hash once', 'One hash alone has nothing to be compared with.']),
        ask('A clerk who works days downloads 4,000 customer files at 3 a.m. What should the log reviewer do first?',
          ['Treat it as suspicious and check whether the account was stolen', 'The time and the amount are outside the normal pattern.'],
          ['Ignore it, because the clerk has access', 'A stolen account also has access.'],
          ['Delete the log', 'The log is evidence.'],
          ['Change the hash of the files', 'That wouldn’t help.']),
      ],
      revisit: 'Accounting records who does what. Honeypot: fake file, cheap, instant. Hash: cheap, shows a change after the fact, and misses copying. DLP: strong but costly. Logs need automation to be fast. A different hash proves a change, not who made it or why. Choose by cost, sensitivity and classification.',
    },
    {
      id: '5.6b', ced: '5.6.E', title: 'Reading Application Logs', minutes: 8,
      summary: 'Each application attack leaves its own mark in a log: quotes and OR 1=1, script tags, very long requests, or ../ in a path.',
      body: code(String.raw`### What to look for
| Attack | Mark in the log |
|---|---|
| **SQL injection** | a **quote**, a condition like ~OR 1=1~, two dashes, or SQL words such as **WHERE**, **IN** and **FROM** |
| **XSS** | a **script** tag in what a user sent |
| **Buffer overflow** | a very **long** URL, cookie, query string or total request |
| **Directory traversal** | a GET request with ~../~ repeated |

### Reading one line
~~~
[10:11:10] 203.0.113.45
"GET ../../../../etc/passwd HTTP/1.1" 403 721
~~~
- the **time** and the sender's **IP address**
- the **request**: what was asked for
- **403**: the server's answer. **200** means that it worked, **403** means refused, and codes in the **500s** mean that the server failed
- **721**: the size of the answer in bytes

Always check the answer. A refused attack is a warning. An attack that got a **200** may be a **breach**.

### Don't jump
One quote isn't an attack. A person named O'Neill sends one every time. Look for **several signs together**, or the same address trying again and again.`
        + '\n\n' + steps({
          title: 'Free response style: name the attack in a log, give the evidence, and suggest a countermeasure.',
          steps: [
            { title: 'The log', body: 'Four requests in ten seconds from 198.51.100.20. Each asks for a path with ../ repeated, ending in etc/passwd.' },
            { title: 'Name the attack', body: '“This is a **directory traversal** attack.”' },
            { title: 'Quote the evidence', body: '“The requests contain ../../../etc/passwd, which tries to move above the web folder to a system file.”' },
            { title: 'Stop it in real time', body: '“An **intrusion prevention system** could detect repeated ../ in requests and block 198.51.100.20.”' },
            { title: 'Add a different countermeasure', body: '“The application could **sanitize input** and remove ../ from any path.”' },
          ],
          answer: 'Name it, point to the exact text in the log, and say what the control does. “Use a firewall” alone is too vague.',
        })),
      blocks: [
        sim('login-log-lab', { preset: 'web' }),
        sort('Is this request suspicious?', ['Suspicious', 'Probably normal'],
          ['GET /images/logo.png', 'Probably normal', 'It asks for a picture in the web folder.'],
          ['GET /files/../../../etc/shadow', 'Suspicious', 'It climbs out of the web folder.'],
          ['GET /search?name=D\'Angelo', 'Probably normal', 'The quote is part of a real name.'],
          ['A request whose URL is 12,000 characters long', 'Suspicious', 'It may be an attempted buffer overflow.'],
          ['POST /review text=<script>...</script>', 'Suspicious', 'This may be stored XSS.'],
          ['GET /item?id=5 OR 1=1', 'Suspicious', 'The condition is always true.']),
      ],
      precheck: ask('A log shows a search for x\' OR 1=1 --. What does it suggest?',
        ['SQL injection', 'It has a quote, a condition that is always true, and a comment.'],
        ['Cross site scripting', 'There would be a script tag.'],
        ['Directory traversal', 'There would be ../ in a path.'],
        ['Buffer overflow', 'The input would be very long.']),
      checkpoints: [
        ask('Which field would you check for signs of a buffer overflow?',
          ['The total length of the request', 'A huge request is the main sign.'],
          ['The color of the page', 'It has nothing to do with the request.'],
          ['The number of open ports', 'That is a network setting.'],
          ['The file’s permissions', 'Those show who may open a file.']),
        ask('Two traversal attempts are logged. One got 403, and the other got 200 with 2,914 bytes. Which is more urgent?',
          ['The one with 200, because the server sent something back', 'A file may have leaked.'],
          ['The one with 403, because the server failed', '403 means that the request was refused.'],
          ['Neither, because logs only record attacks that failed', 'Logs record all requests.'],
          ['Both are equally harmless', 'A successful request may be a breach.']),
      ],
      revisit: 'SQL injection: quotes, OR 1=1, two dashes, SQL words. XSS: a script tag. Buffer overflow: very long fields. Traversal: ../ in a GET request. Check the answer: 200 worked, 403 refused, 500s failed. One quote may be a real name. In a free response, quote the exact evidence.',
    },
  ],
};

export default pack;
