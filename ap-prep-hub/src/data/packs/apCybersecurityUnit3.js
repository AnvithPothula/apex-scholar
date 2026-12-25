/**
 * AP Cybersecurity Unit 3: Securing Networks — study pack.
 *
 * Written against the AP Cybersecurity CED effective Fall 2026 (topics 3.1–3.5).
 * The exam is weighted by skill, not by unit. Defensive content only: how to
 * recognize network attacks, rate risks, configure controls and read logs. The
 * threshold-lab sim is adapted from a MicroSim in Dan McCreary's Cybersecurity
 * textbook (credited below). Its chapters 8 and 9 cover the same ground in more
 * depth than the exam, so the text here follows the CED alone.
 * Addresses in the examples come from private or documentation ranges.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const cards = (...list) => ({ type: 'flashcards', cards: list.map(([front, back]) => ({ front, back })) });
const sim = (id, props = {}) => ({ type: 'sim', sim: id, props });

const pack = {
  slug: 'ap-cybersecurity/unit-3',
  subject: 'AP Cybersecurity',
  unit: 'Unit 3: Securing Networks',
  examWeight: 'no unit weighting (the exam is weighted by skill: analyze risk, mitigate risk, detect attacks)',
  license: 'CC BY-NC-SA 4.0',
  credits: [{
    title: 'Cybersecurity: Foundations, Practice, and Professional Responsibility', author: 'Dan McCreary', url: 'https://dmccreary.github.io/cybersecurity/',
    license: 'CC BY-NC-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
    note: 'The alert threshold simulation is adapted from the “Detection Tuning Trade-Off Explorer” MicroSim, with new counts and a limit on how many alerts a team can check.',
  }],
  intro:
    'Every connection between two devices is also a way in. This unit covers the attacks that happen on networks, how to rate their risk, ' +
    'how to split and guard a network with segments and firewalls, and how to spot an attack in the logs.',
  sections: [
    {
      id: '3.1a', ced: '3.1.A', title: 'Common Network Attacks', minutes: 8,
      summary: 'ARP poisoning puts the adversary between two devices, MAC flooding makes a switch broadcast everything, DNS poisoning sends browsers to a fake site, and a smurf attack floods a victim with ping replies.',
      body: String.raw`### Three kinds of address
| Address | What it names | Example |
|---|---|---|
| **MAC** | One network card | 4c:21:0a:7e:55:10 |
| **IP** | A place on the network | 10.0.1.25 |
| **Domain name** | A site people can remember | clinic.example |

Networks need tables to translate between them. Several attacks work by putting a **false entry** in a table or by **filling the table up**.

### Four attacks to know
| Attack | What happens |
|---|---|
| **ARP poisoning** | The adversary sends false ARP packets, so the gateway pairs the victim’s IP address with the adversary’s MAC address. **The victim’s traffic goes to the adversary.** |
| **MAC flooding** | The adversary sends a switch many frames, each with a different MAC address. **The switch starts to broadcast**, so the adversary can collect every frame. |
| **DNS poisoning** | The adversary pretends to be an authoritative name server and plants a fake record. **Browsers go to a malicious copy of a site.** |
| **Smurf attack** | The adversary sends pings (ICMP requests) to the broadcast address with the victim’s address as the sender. **Every device replies to the victim and floods it.** |

### What a poisoned ARP table looks like
The **address resolution protocol (ARP)** lets the default gateway pair IP addresses with MAC addresses.

| IP address | Real MAC | After the attack |
|---|---|---|
| 10.0.1.25 (nurse) | 4c:…:10 | **9a:…:c3** |
| 10.0.1.40 (adversary) | 9a:…:c3 | 9a:…:c3 |

Two IP addresses now share one MAC address. That duplicate is the clue. Faking a MAC address is called **MAC spoofing**.

### The bigger families
- **On-path attack** (also called man-in-the-middle): the adversary sits between two parties, and can copy or change data before passing it on. ARP poisoning is an example.
- **Eavesdropping** (sniffing): capturing data in transit. MAC flooding makes it possible.
- **Credential harvesting**: a fake login page collects real passwords. DNS poisoning can lead there.
- **Denial of service (DoS)**: a system becomes unavailable to its users. A smurf attack is an example. When many devices attack one target at once, it is a **distributed** denial of service (DDoS).`,
      blocks: [sort('Which attack is it?', ['ARP poisoning', 'MAC flooding', 'DNS poisoning', 'Smurf attack'],
        ['Users type the right bank address but land on a fake login page', 'DNS poisoning', 'A false DNS record sends the browser to the wrong server.'],
        ['A switch gets thousands of frames, each with a new MAC address', 'MAC flooding', 'The table fills up, and the switch falls back to broadcasting.'],
        ['The gateway’s table pairs a nurse’s IP address with a stranger’s MAC address', 'ARP poisoning', 'Traffic for the nurse now goes to the stranger.'],
        ['Every device on a network sends ping replies to one server', 'Smurf attack', 'The request carried the server’s address as its sender.'],
        ['An adversary relays messages between a laptop and the gateway and reads them', 'ARP poisoning', 'It is a classic way to get on the path between two devices.'],
        ['ICMP requests go out to the broadcast address with a false sender', 'Smurf attack', 'The broadcast address turns one request into many replies.'])],
      precheck: ask('What does an ARP table on a default gateway store?',
        ['Which MAC address goes with each IP address', 'ARP links the two kinds of address on a local network.'],
        ['Which IP address goes with each domain name', 'That is the job of DNS.'],
        ['Which passwords belong to each user', 'An authentication server handles logins.'],
        ['Which ports are open on each server', 'A port scan would show that.']),
      checkpoints: [
        ask('An adversary captures messages between two employees, changes one number, and sends them on. Neither employee notices. What is this called?',
          ['An on-path attack', 'The adversary sits between the two parties and can alter data before passing it on.'],
          ['A denial of service attack', 'The messages still arrive, so the service is available.'],
          ['Credential harvesting', 'That collects logins with a fake site.'],
          ['MAC flooding', 'It allows eavesdropping, but by itself it doesn’t place the adversary between two parties.']),
        ask('Why does a smurf attack use the network’s broadcast address?',
          ['One request then produces a reply from every device', 'All those replies go to the victim, whose address was given as the sender.'],
          ['It hides the request from the victim’s firewall log', 'The aim is a flood, which is easy to notice.'],
          ['It gives the adversary the victim’s password', 'No login data is involved.'],
          ['It makes the switch forget its MAC addresses', 'That describes the effect of MAC flooding.'])],
      revisit: 'ARP poisoning: false IP–MAC pair, on-path. MAC flooding: switch broadcasts, eavesdropping. DNS poisoning: fake record, credential harvesting. Smurf: pings to the broadcast address, replies flood the victim, DoS.',
    },
    {
      id: '3.1b', ced: '3.1.B', title: 'How Adversaries Get In', minutes: 6,
      summary: 'Missing firewalls, open switch ports, signals that leak outdoors, weak wireless encryption and networks that don’t check who joins all give adversaries a way in. Once inside, they move from device to device.',
      body: String.raw`### Weak points and what they allow
| Weak point | What an adversary can do |
|---|---|
| **No firewall**, or a badly configured one | Flood the network, map its structure, or spoof a real device |
| **An open data port** without port security | Plug in and start a DoS, MAC flooding or MAC spoofing attack |
| **A signal that reaches outdoors** | Collect information, eavesdrop, and attack the encryption from the parking lot |
| **No check on who joins** | Join the network and attack from inside |
| **Weak wireless encryption** | Break it, then read or steal data |

### The rogue access point
If a network port is open, an adversary can plug in their own **wireless access point**. This **rogue access point** gives them wireless access to the internal network, maybe even from outside the building. The traffic starts **inside** the network, so it **bypasses the firewall** at the edge.

Don’t mix it up with an **evil twin** from Unit 1:

| | Rogue access point | Evil twin |
|---|---|---|
| **Joined to** | Your real network | The adversary’s own network |
| **Goal** | Get the adversary in | Get your users to connect to a fake |

### Moving sideways
Adversaries rarely stop at the first device. After they compromise one computer, they use its access to attack others on the same **local area network (LAN)**. This is called **lateral movement**. A receptionist’s computer may hold nothing valuable, but it can be the first step toward the file server.`,
      blocks: [sort('Which weak point made this possible?', ['No firewall rule', 'Open switch port', 'Leaking wireless signal', 'No check on who joins'],
        ['Someone in a parked car collects a company’s wireless frames', 'Leaking wireless signal', 'The access point broadcasts beyond the building.'],
        ['A visitor plugs a laptop into a wall jack in the lobby', 'Open switch port', 'Port security would have refused the unknown device.'],
        ['A stranger on the internet scans every internal address', 'No firewall rule', 'A firewall could block traffic that maps the network.'],
        ['Anyone nearby who picks the network name is connected', 'No check on who joins', 'The network should authenticate devices and users.'],
        ['A small access point hidden behind a plant is wired to the network', 'Open switch port', 'This is a rogue access point. It needs a working port.'],
        ['A flood of outside ICMP traffic reaches the web server', 'No firewall rule', 'A rule could deny ICMP traffic from outside.'])],
      precheck: ask('An adversary controls one ordinary office computer. Why is this a serious problem for the rest of the network?',
        ['They can use it to attack other devices on the same LAN', 'This is lateral movement. The first device is often only a starting point.'],
        ['Every computer shares one password by design', 'Computers on a LAN don’t share a password automatically.'],
        ['The firewall at the edge will shut the network down', 'A firewall filters traffic. It doesn’t react this way.'],
        ['The computer’s IP address becomes public', 'An internal address doesn’t become public because of a compromise.']),
      checkpoints: [
        ask('Why does a rogue access point get around the firewall at the edge of a network?',
          ['Its traffic enters from inside the internal network', 'It is plugged into an internal port, so nothing crosses the edge firewall.'],
          ['It uses a stronger signal than the firewall', 'A firewall filters traffic. Radio strength doesn’t matter to it.'],
          ['It has the same name as the real network', 'That describes an evil twin.'],
          ['It turns the firewall’s rules off', 'The rules still work. The traffic never reaches them.']),
        ask('A bank’s Wi-Fi can be picked up across the street. Which two attacks does this make easier?',
          ['Eavesdropping and attacks on the encryption', 'Someone outside can collect frames and work on breaking them.'],
          ['Tailgating and shoulder surfing', 'These are physical attacks that need a person nearby inside.'],
          ['Pretexting and elicitation', 'These are social engineering tactics.'],
          ['Dumpster diving and card cloning', 'Neither one depends on a wireless signal.'])],
      revisit: 'Ways in: no firewall, open port, leaking signal, weak encryption, no authentication. A rogue access point is wired to your network and bypasses the edge firewall. Lateral movement: from one device to the next on the LAN.',
    },
    {
      id: '3.1c', ced: '3.1.C', title: 'Rating Network Risks', minutes: 6,
      summary: 'Rate a network risk by how easy the attack is and how much harm it does. Easy and harmful is high, information about systems is moderate, and hard to exploit with little harm is low.',
      body: String.raw`### What is at stake
Network vulnerabilities can threaten all three goals of security:
- **Confidentiality**: data is intercepted.
- **Integrity**: data is changed in transit.
- **Availability**: a DoS attack blocks real users.

### Likelihood and impact
Many network attacks need **advanced technical skill**, which can lower the **likelihood**. Then ask about the **impact**: what could the adversary reach?

| Risk | What it means | Course example |
|---|---|---|
| **High** | The adversary can **easily** have a **significant** impact: capture traffic, spoof a real device or launch a DoS | One unsegmented network, weak wireless encryption, and an important server on it |
| **Moderate** | The adversary could **gain information** about systems or devices | The external firewall doesn’t block outside ICMP traffic |
| **Low** | It is **hard** to exploit and likely does **little** harm | Access points broadcast a beacon frame with the network’s name |

### Scanners
An automated **vulnerability scanner** checks networks, devices and applications for **known** vulnerabilities. Its report often lists what it found, how severe each item is, and how to fix it. It can’t find a flaw that nobody has recorded yet.

### Writing it down
A strong risk statement names four things: the **vulnerability**, the **attack** it allows, the **impact**, and the **rating** with a reason.

${steps({ title: 'A clinic’s file server is on the same Wi-Fi as its guests, and the Wi-Fi uses WEP. Rate the risk.', steps: [
        { title: 'Vulnerability', body: 'WEP is a broken encryption protocol, and guests share a network with the file server.' },
        { title: 'Attack', body: 'An adversary in the waiting room could break the encryption, capture traffic, and then attack the server directly.' },
        { title: 'Impact', body: 'Patient records could be read or changed. Confidentiality and integrity are both at risk.' },
        { title: 'Rating with a reason', body: 'High. The attack is easy to carry out because WEP’s flaws are well known, and the harm is significant.' }],
        answer: 'High risk: a known weak protocol makes the attack likely, and patient records make the impact serious.' })}`,
      blocks: [sort('How would you rate the risk?', ['High', 'Moderate', 'Low'],
        ['Weak encryption on a single network that also holds the payroll server', 'High', 'The attack is easy, and the server is valuable.'],
        ['Outsiders can ping internal devices and learn which ones exist', 'Moderate', 'The adversary gains information, but no direct control.'],
        ['An access point announces its name and its strong encryption type', 'Low', 'This information alone is hard to use.'],
        ['An unlocked lobby port connects straight to the main LAN', 'High', 'Anyone who walks in could spoof a device or start a DoS.'],
        ['A server’s reply to outsiders shows which software version it runs', 'Moderate', 'It helps an adversary plan, but does no harm yet.'],
        ['A flaw needs rare equipment and would only slow a printer', 'Low', 'It is difficult to exploit and has little impact.'])],
      precheck: ask('Which pair do you combine to rate a risk?',
        ['Likelihood and impact', 'How probable is the attack, and how much harm would it do?'],
        ['Speed and price', 'These matter when you choose tools, not when you rate the risk itself.'],
        ['Username and password', 'These are credentials.'],
        ['Upload and download', 'These describe traffic.']),
      checkpoints: [
        ask('A company’s external firewall lets ICMP requests in from anywhere. Why is this usually rated a moderate risk?',
          ['It can give adversaries information about devices on the network', 'Replies show which devices exist, but they don’t give control.'],
          ['It lets anyone read encrypted files at once', 'ICMP replies don’t open files.'],
          ['It has no possible effect', 'It helps an adversary map the network.'],
          ['It proves that the network was already attacked', 'A vulnerability is an opening. It isn’t evidence of an attack.']),
        ask('What can an automated vulnerability scanner NOT be expected to find?',
          ['A flaw that nobody has recorded yet', 'Scanners check for known vulnerabilities.'],
          ['An outdated service with a published flaw', 'This is what scanners are made for.'],
          ['The severity of a known weakness', 'Reports often include it.'],
          ['A suggested fix for a known weakness', 'Reports often recommend mitigations.'])],
      revisit: 'High: easy and harmful. Moderate: gives information, such as open ICMP. Low: hard to use, little harm, such as beacon frames. Scanners find known flaws. Write: vulnerability, attack, impact, rating with a reason.',
    },
    {
      id: '3.2', ced: '3.2.A–B', title: 'Policies and Wireless Security', minutes: 8,
      summary: 'Router, switch, VPN and wireless policies set minimum rules for a network. For Wi-Fi, use WPA3, make users authenticate, keep the signal inside the building, and hide the beacon frame.',
      body: String.raw`### Four policies
A **managerial control** is a written rule. Each policy sets a **minimum standard**.

| Policy | What it may require |
|---|---|
| **Router** | No local accounts, unneeded services such as **Telnet** turned off, a firewall |
| **Switch** | No local accounts, **port security**, **MAC filtering** |
| **VPN** | Which roles may connect, strong authentication such as MFA or a key pair, no split tunneling |
| **Wireless** | Login through **EAP** and an approved authentication server, **AES** encryption with a minimum key length, no beacon frames |

**Why no local accounts?** If each router has its own logins, an old account can be forgotten on one of them. With one approved **authentication server**, an account is removed once and is gone everywhere.

**Why turn off Telnet?** It sends everything, passwords included, without encryption. SSH does the same job safely.

### Split tunneling
A **virtual private network (VPN)** carries an employee’s traffic to the internal network through an encrypted tunnel. With **split tunneling**, some traffic uses the tunnel while the rest goes straight to the internet. The laptop is then connected to both at once, and an adversary who reaches it from the internet may get a path into the company. Many policies ban it.

### Secure a wireless network
| Setting | What it does |
|---|---|
| **Turn off beacon frames** | Makes the network harder to find |
| **Adjust direction and signal strength** | Keeps the signal inside the space |
| **Use WPA3** | Makes captured frames unreadable |
| **Turn on MAC filtering** | Keeps unauthorized devices off |
| **Make users authenticate** | Checks who is joining |

**WEP, WPS and the original WPA** have known vulnerabilities and are **insecure**. **WPA3** is currently the strongest.

No single setting is enough. A hidden network can still be found with the right tool, and a MAC address can be spoofed. Together they make layers.`,
      blocks: [sort('Which policy does the rule belong to?', ['Router policy', 'Switch policy', 'VPN policy', 'Wireless policy'],
        ['Telnet must be turned off, and a firewall is required', 'Router policy', 'The course lists both for routers.'],
        ['Each port accepts only approved devices', 'Switch policy', 'Port security and MAC filtering are switch rules.'],
        ['Only the sales and IT teams may connect from home', 'VPN policy', 'It lists the roles that may reach the internal network from outside.'],
        ['Split tunneling is not allowed', 'VPN policy', 'All of the laptop’s traffic must use the tunnel.'],
        ['Traffic must use AES encryption with a minimum key length', 'Wireless policy', 'Anyone nearby can capture radio signals, so encryption is required.'],
        ['Users log in through EAP before they join the Wi-Fi', 'Wireless policy', 'EAP connects the access point to the authentication server.']),
      cards(['WEP', 'Old wireless encryption with known flaws. Insecure.'], ['WPA3', 'Currently the strongest wireless encryption protocol.'], ['EAP', 'Extensible authentication protocol: users prove who they are before they join.'], ['MAC filtering', 'Only listed MAC addresses may join. Useful, but an address can be spoofed.'], ['Split tunneling', 'Some traffic uses the VPN and the rest goes straight to the internet.'], ['Beacon frame', 'A message that announces a network’s name and encryption type.'])],
      precheck: ask('Which wireless protocol should an organization choose today?',
        ['WPA3', 'It is the strongest option on the list.'],
        ['WEP', 'WEP has well-known flaws.'],
        ['WPS', 'WPS has known vulnerabilities.'],
        ['The original WPA', 'It is also considered insecure.']),
      checkpoints: [
        ask('Why might a company require every router login to go through one authentication server?',
          ['One change to an account takes effect on every router', 'No forgotten local account is left behind on one device.'],
          ['Routers work faster without passwords', 'Logins are still required.'],
          ['It hides the routers from the internet', 'Authentication controls who may log in. It doesn’t hide a device.'],
          ['It replaces the need for a firewall', 'The router policy may require both.']),
        ask('A shelter’s Wi-Fi signal reaches far into the street. Which change addresses this directly?',
          ['Lower the signal strength and aim it into the building', 'The signal then covers only the space it is meant for.'],
          ['Turn on MAC filtering', 'It limits who can join, but the signal still leaks.'],
          ['Ban split tunneling', 'That is a VPN rule.'],
          ['Turn off Telnet on the router', 'It is a good rule, but it has no effect on the signal.'])],
      revisit: 'Router: no local accounts, no Telnet, firewall. Switch: port security, MAC filtering. VPN: roles, MFA, no split tunneling. Wireless: EAP, AES, no beacons. WPA3 is strong; WEP, WPS and WPA are not. Keep the signal inside.',
    },
    {
      id: '3.3', ced: '3.3.A–B', title: 'Splitting the Network', minutes: 7,
      summary: 'Segmentation divides a network into smaller parts, so an attack on one part doesn’t reach the others. Use a screened subnet for public servers, and subnets or VLANs for the rest.',
      body: String.raw`### Why divide a network?
On a **flat** network, every device can reach every other device. **Network segmentation** divides it into smaller, isolated parts called **segments** or **subnets**. This helps in two ways:
1. **Containment.** Traffic is isolated, so an attack on one subnet can be kept from devices on the others.
2. **Different rules.** Each segment can have its own security level. Patient records need stricter rules than guest Wi-Fi.

### Three ways to do it
| Technique | How it separates devices |
|---|---|
| **Screened subnet (DMZ)** | Firewall rules create a zone between the internet and the internal network |
| **Subnetting** | Devices are grouped by **IP address** |
| **VLANs** | A **switch** separates devices **logically**, even when they are plugged into the same switch |

### The screened subnet
A **screened subnet**, also called a **demilitarized zone (DMZ)**, holds what the public must reach, such as a web server. It works like a bank’s lobby: open to visitors, with a locked door behind it.

- **Internet → first firewall → screened subnet → second firewall → internal network**
- The screened subnet is a **lower** security zone than the internal network.
- If the web server is compromised, the **second firewall** still stands in the way.

### Port security
**Port security** on a switch limits how many MAC addresses can use one port. An adversary who tries **MAC flooding** from that port is stopped after a few addresses, so the table never fills.

In the simulation, start with a guest’s phone on the flat network. Then add segments one at a time.`,
      blocks: [sim('segment-lab'), sort('Which technique is described?', ['Screened subnet', 'Subnetting', 'VLAN', 'Port security'],
        ['A public web server sits between two firewalls', 'Screened subnet', 'It is reachable from outside but separated from the internal network.'],
        ['Two teams share a switch, but the switch keeps their traffic apart', 'VLAN', 'The separation is logical, not physical.'],
        ['Accounting uses 10.0.4.0/24 and design uses 10.0.5.0/24', 'Subnetting', 'The groups are based on IP addresses.'],
        ['A switch port refuses a third MAC address', 'Port security', 'A limit on addresses for each port prevents MAC flooding.'],
        ['An organization puts its public website in a lower security zone', 'Screened subnet', 'The internal network is a higher security zone.'])],
      precheck: ask('What is the main security benefit of dividing a network into segments?',
        ['An attack in one segment is easier to contain', 'Isolated traffic limits how many devices are exposed.'],
        ['Users no longer need passwords', 'Segmentation doesn’t replace authentication.'],
        ['Malware can’t infect any device', 'A device can still be infected. The harm is limited.'],
        ['The network no longer needs firewalls', 'Each segment should have a firewall.']),
      checkpoints: [
        ask('Where should a company place the server for its public website?',
          ['In a screened subnet', 'The public can reach it there, and a second firewall protects the internal network.'],
          ['On the same segment as payroll records', 'A compromised web server would then be a neighbor of sensitive data.'],
          ['Outside every firewall', 'The server still needs protection.'],
          ['On the guest Wi-Fi', 'Guests and public servers have different needs, and the server would be exposed to every guest.']),
        ask('Offices and security cameras are plugged into the same switch. How can the switch keep them apart without new cables?',
          ['Put them on different VLANs', 'A VLAN separates devices logically, even on one switch.'],
          ['Give them the same MAC address', 'Duplicate addresses would cause problems and separate nothing.'],
          ['Turn on broadcast mode', 'Then every device would receive all the traffic.'],
          ['Turn off the beacon frame', 'That is a wireless setting.'])],
      revisit: 'Segmentation contains attacks and allows different rules. DMZ: public servers between two firewalls. Subnets group by IP address. VLANs separate logically on a switch. Port security limits MAC addresses per port and stops MAC flooding.',
    },
    {
      id: '3.4a', ced: '3.4.A–B', title: 'How a Firewall Decides', minutes: 8,
      summary: 'A stateless firewall reads packet headers, a stateful one also tracks connections, and a next-generation one looks inside packets too. All follow an access control list from the top, and the first match decides.',
      body: String.raw`### Three types
A **firewall** allows or denies traffic in or out of a network. It is software, and it can run on its own device or inside another one, such as a router.

| Type | What it checks |
|---|---|
| **Stateless** | Packet headers: IP addresses, ports, protocols |
| **Stateful** (dynamic packet filtering) | The same, plus the **state of the connection** |
| **Next-generation (NGFW)** | Both, plus intrusion prevention, **deep packet inspection** and filtering by application |

A stateless firewall looks at each packet alone. A stateful firewall remembers. If a packet claims to be a reply, it can check whether anyone inside asked the question.

### Reading a rule
A firewall follows an **access control list (ACL)**. A typical rule has three parts:

> **DENY** inbound TCP port 80 from 192.168.1.0/24

- **Action**: ALLOW (permit) or DENY.
- **Direction**: inbound or outbound.
- **Criterion**: here, a protocol, a port, and a range of source addresses.

The range **192.168.1.0/24** means every address from 192.168.1.0 to 192.168.1.255.

| Port | Service |
|---|---|
| **22** | SSH (secure remote login) |
| **23** | Telnet (remote login without encryption) |
| **80** | HTTP (web pages) |
| **443** | HTTPS (encrypted web pages) |

### Order decides
The firewall checks the rules **in order** and uses the **first one that matches**. It ignores the rest. So these two lists do different things:

| List A | List B |
|---|---|
| 1. ALLOW inbound TCP port 22 from ALL | 1. DENY inbound TCP ALL from ALL |
| 2. DENY inbound TCP ALL from ALL | 2. ALLOW inbound TCP port 22 from ALL |
| SSH gets in. Other TCP traffic doesn’t. | **Nothing** gets in, not even SSH. |

The simulation starts with List B. Follow the SSH login down the list, then fix the order.`,
      blocks: [sim('firewall-lab', { preset: 'ssh' }), sort('Which type of firewall is it?', ['Stateless', 'Stateful', 'Next-generation'],
        ['It checks only the address, port and protocol of each packet', 'Stateless', 'All of these are in the packet header.'],
        ['It drops a reply because nobody inside asked for it', 'Stateful', 'It tracks which connections are open.'],
        ['It opens the packet and finds malware in the contents', 'Next-generation', 'This is deep packet inspection.'],
        ['It blocks one video app but allows other web traffic', 'Next-generation', 'It can filter by application.'],
        ['It treats every packet alone and remembers nothing', 'Stateless', 'It keeps no state.'],
        ['It is also called dynamic packet filtering', 'Stateful', 'The two terms mean the same thing.'])],
      precheck: ask('Two rules in an access control list both match a packet. Which one does the firewall use?',
        ['The first one in the list', 'Rules are checked in order, and the first match is carried out.'],
        ['The last one in the list', 'The firewall never gets that far.'],
        ['The stricter one', 'The firewall doesn’t compare them. Only the order counts.'],
        ['Both of them', 'One packet can’t be allowed and denied.']),
      checkpoints: [
        ask('Rule 1: DENY inbound TCP ALL from ALL. Rule 2: ALLOW inbound TCP port 443 from ALL. What happens to an HTTPS request from the internet?',
          ['It is denied by rule 1', 'Rule 1 matches all TCP traffic, so rule 2 is never checked.'],
          ['It is allowed by rule 2', 'Rule 2 would match, but rule 1 matches first.'],
          ['It is allowed because the rules cancel out', 'Rules don’t cancel. The first match decides.'],
          ['It waits for an administrator', 'The firewall acts at once.']),
        ask('What can a stateful firewall do that a stateless one can’t?',
          ['Judge a packet by the connection it belongs to', 'It tracks connections that pass through it.'],
          ['Filter by port number', 'A stateless firewall does this too.'],
          ['Filter by source IP address', 'Both types can read this from the header.'],
          ['Run on a router', 'Any firewall software may run on a router.'])],
      revisit: 'Stateless: headers. Stateful: plus connections. NGFW: plus deep packet inspection, intrusion prevention, apps. A rule has an action, a direction and a criterion. First match wins, so specific exceptions go above general rules.',
    },
    {
      id: '3.4b', ced: '3.4.C–D', title: 'Placing and Configuring Firewalls', minutes: 9,
      summary: 'Put a firewall at every point where the network meets the internet and in front of every segment. Turn the requirements into rules, put exceptions above general rules, and deny the rest.',
      body: String.raw`### Where firewalls go
1. **At every meeting point with the public internet**, for data coming in (**ingress**) and going out (**egress**).
2. **In front of each segment**, to control what enters and leaves it.

Each firewall can have its **own security level**, because segments hold different data. A clinic might use two:

- **Firewall A**, between the internet and the screened subnet: lets patients reach the web server.
- **Firewall B**, between the screened subnet and the internal network: lets nobody from outside reach patient records.

### From requirements to rules
${steps({ title: 'Anyone may open the site over HTTPS, but 203.0.113.0/24 is malicious. Block everything else. Write the rules.', steps: [
        { title: 'Start with the exception', body: 'The malicious range is a special case of anyone, so it must be checked first. Rule 1: DENY inbound ALL traffic from 203.0.113.0/24.' },
        { title: 'Add what is allowed', body: 'Rule 2: ALLOW inbound TCP port 443 from ALL.' },
        { title: 'Close the rest', body: 'Rule 3: DENY inbound ALL traffic from ALL.' },
        { title: 'Test it', body: 'A visitor from 192.0.2.44 on port 443 skips rule 1 and is allowed by rule 2. An address in 203.0.113.0/24 is stopped by rule 1. A Telnet login on port 23 falls to rule 3.' }],
        answer: 'Exception first, then the allowed service, then deny everything else.' })}

### Mistakes to look for
| Mistake | What goes wrong |
|---|---|
| A general rule **above** its exception | The exception never runs |
| **No** final deny rule | Traffic that nobody thought about may pass |
| Only **inbound** rules | A compromised server can still send data out |
| ALLOW from **ALL** where one address is enough | Strangers can try to log in |

**Outbound rules matter.** If the file server only ever needs its update server, any other outgoing connection is suspicious, and a rule can block it.

Try Firewall A first, then Firewall B. In each one, two results start out wrong.`,
      blocks: [sim('firewall-lab', { preset: 'web' }), sim('firewall-lab', { preset: 'records' })],
      precheck: ask('A school has two separate internet connections. How many of them need a firewall?',
        ['Both', 'Every point where data enters or leaves for the public internet should have one.'],
        ['Only the faster one', 'An adversary could use the other.'],
        ['Only the newer one', 'Age doesn’t change the risk.'],
        ['Neither, if the school has passwords', 'Passwords and firewalls do different jobs.']),
      checkpoints: [
        ask('Requirement: only 198.51.100.7 may use SSH. Which pair of rules, in this order, does it?',
          ['ALLOW TCP 22 from 198.51.100.7, then DENY TCP 22 from ALL', 'The one approved address matches first. Everyone else falls to the second rule.'],
          ['DENY TCP 22 from ALL, then ALLOW TCP 22 from 198.51.100.7', 'The first rule blocks the approved address too.'],
          ['ALLOW TCP 22 from ALL, then DENY TCP 22 from 198.51.100.7', 'This lets everyone in.'],
          ['ALLOW TCP 80 from 198.51.100.7, then DENY TCP 80 from ALL', 'Port 80 is for web pages. SSH uses port 22.']),
        ask('A file server on the internal network has malware that tries to send records to a stranger. Which rule could stop it?',
          ['An outbound rule on the firewall in front of the server', 'The data is leaving, so the rule has to filter outbound traffic.'],
          ['An inbound rule that blocks port 443', 'The data is going out, not in.'],
          ['A rule that allows all traffic from the server', 'This would let the records leave.'],
          ['A MAC filter on the guest Wi-Fi', 'The server isn’t on the guest network.'])],
      revisit: 'Firewalls go at every link to the internet and in front of every segment, each with its own level. Rule order: exceptions, allowed services, deny the rest. Use outbound rules to stop data from leaving.',
    },
    {
      id: '3.5a', ced: '3.5.A–B', title: 'Detection Tools and AI', minutes: 8,
      summary: 'A NIDS alerts, a NIPS alerts and blocks, and a SIEM combines data from many sources. AI scores events by how likely they are to be malicious, and the organization picks the score that raises an alert.',
      body: String.raw`### Three automated tools
Switches, servers, firewalls and computers record what happens in **log files**. Automated tools read those logs.

| Tool | What it does |
|---|---|
| **NIDS** (intrusion **detection** system) | Analyzes network data and **raises an alert** |
| **NIPS** (intrusion **prevention** system) | Does the same and can **stop** the attack: close a port, block an IP or MAC address, reject a protocol |
| **SIEM** (security information and event management) | Collects data from **many sources** (firewalls, NIDS and NIPS, device and application logs) and looks for patterns across them |

After a SIEM alert, a **security analyst** investigates. Is it a real threat? Then they follow the standard procedure to resolve it or **escalate** it.

### Why AI helps
A medium-sized organization logs **millions** of data points a day. Even a large team can’t read them all. AI models sort the patterns into malicious or normal.

An AI model doesn’t say yes or no. It works with **probability** and gives a percentage: *87% likely to be malicious*. The organization decides which percentage raises an alert. That is the **threshold**.

| Threshold | What happens |
|---|---|
| **Too high** | Real attacks go **undetected** |
| **Too low** | The team drowns in **false alerts** |

### Why false alerts pile up
Most traffic is normal. Suppose 100 of 10,000 events are attacks, and the model wrongly flags just 5% of normal events. That is 5% of 9,900, or **495 false alarms** for at most 100 real ones.

In the simulation, find a threshold that the team can live with. Then make the scores more mixed and try again.`,
      blocks: [sim('threshold-lab'), sort('Which tool is it?', ['NIDS', 'NIPS', 'SIEM'],
        ['It sees an attack and sends an alert, but blocks nothing', 'NIDS', 'The D stands for detection.'],
        ['It blocks an IP address in the middle of an attack', 'NIPS', 'The P stands for prevention.'],
        ['It compares firewall logs with application logs to find a pattern', 'SIEM', 'It combines data from several sources.'],
        ['It closes a port on its own', 'NIPS', 'Closing ports is one way to halt an attack.'],
        ['It gathers alerts from the NIDS and the NIPS in one place', 'SIEM', 'Their logs are two of its sources.'])],
      precheck: ask('A tool detects an attack and closes the port that the adversary is using. Which tool is it?',
        ['A NIPS', 'An intrusion prevention system can act, not only alert.'],
        ['A NIDS', 'It would raise an alert but wouldn’t close the port.'],
        ['A VPN', 'A VPN encrypts traffic between two points.'],
        ['A DMZ', 'A DMZ is a part of a network.']),
      checkpoints: [
        ask('A team lowers its AI alert threshold from 80% to 30%. What is the most likely result?',
          ['More alerts, and more of them false', 'Many normal events score above 30%.'],
          ['Fewer alerts and more missed attacks', 'That is what happens when the threshold goes up.'],
          ['The AI model becomes more accurate', 'The model’s scores don’t change. Only the cutoff does.'],
          ['No change, because attacks score 100%', 'Scores are probabilities, and many attacks score lower.']),
        ask('Why might a SIEM notice an attack that a firewall’s own log doesn’t reveal?',
          ['It can connect events from several sources', 'One failed login and one odd connection may mean little alone, but form a pattern together.'],
          ['It blocks all traffic by default', 'A SIEM collects and analyzes data.'],
          ['It doesn’t need any log files', 'Logs are what it works with.'],
          ['It replaces the security analysts', 'Analysts investigate its alerts.'])],
      revisit: 'NIDS alerts. NIPS alerts and blocks. SIEM combines sources, and analysts investigate. AI gives a percentage. Threshold too high: missed attacks. Too low: false alerts and a tired team.',
    },
    {
      id: '3.5b', ced: '3.5.C–D', title: 'Choosing a Detection Method', minutes: 8,
      summary: 'Signature-based detection is fast and cheap but misses new attacks. Anomaly-based detection finds new attacks but costs more and raises more false alarms. Hybrid detection combines them at the highest price.',
      body: String.raw`### Two ways to recognize an attack
- **Signature-based**: compares data with a database of known **indicators of compromise (IoCs)**. It is like a list of wanted people. If you aren’t on the list, you walk past.
- **Anomaly-based**: compares data with a **baseline** of normal activity. It is like a neighbor who notices anything unusual.
- **Hybrid**: uses both.

| | Signature | Anomaly |
|---|---|---|
| **Speed** | Faster | Slower |
| **Cost** | Lower | Higher (stronger hardware) |
| **False positives** | Almost none | More |
| **New attacks** | **Misses** them | Can catch them |
| **Needs** | An updated database | A clean baseline and steady traffic |

**Hybrid** detection is the most expensive and generates more alerts, but it suits networks with sensitive or critical data.

### Match the method to the network
| Situation | Good choice |
|---|---|
| **High traffic volume** | Signature-based |
| **Steady, predictable traffic** | Anomaly-based |
| **Very sensitive or critical data** | Hybrid |
| **New attacks likely, hybrid too expensive** | Anomaly-based |

The baseline must be recorded on an **uncompromised** system. If the adversary is already inside, their activity becomes part of “normal.”

### Two kinds of mistake
- **False positive**: an alert for harmless activity. It wastes time and leads to **alert fatigue**: people start to assume that alerts are false and stop looking closely.
- **False negative**: an attack with no alert. The adversary can cause loss, harm, disruption or destruction.

A power plant’s control network carries the same few messages all day. The plant expects new kinds of attack, and it can’t afford hybrid detection.

${steps({ title: 'Which detection method should the power plant choose?', steps: [
        { title: 'Look at the traffic', body: 'It is steady and predictable, so a baseline will describe it well. That favors anomaly-based detection.' },
        { title: 'Look at the threat', body: 'New attacks have no signature yet, so a signature-based system would miss them.' },
        { title: 'Look at the limits', body: 'Hybrid detection would suit critical data, but it costs too much here.' },
        { title: 'Name the cost of the choice', body: 'Expect more false positives than with signatures, so plan staff time to check them.' }],
        answer: 'Anomaly-based detection, because traffic is consistent and new attacks are likely, with time set aside for false positives.' })}`,
      blocks: [sort('Which method fits best?', ['Signature-based', 'Anomaly-based', 'Hybrid'],
        ['A busy public network, a small budget, and well-known threats', 'Signature-based', 'It is fast and cheap, and known threats have signatures.'],
        ['A factory network with steady traffic that expects brand-new attacks', 'Anomaly-based', 'A clear baseline makes new behavior stand out.'],
        ['A military network with critical data and a large budget', 'Hybrid', 'Critical data justifies the cost of using both.'],
        ['A team that can’t spend time on false alarms', 'Signature-based', 'It has almost no false positives.'],
        ['A hospital that wants to catch known and unknown attacks and can pay for it', 'Hybrid', 'Signatures cover the known attacks, and the baseline covers the unknown.'],
        ['A system that learns what normal traffic looks like and flags the rest', 'Anomaly-based', 'It compares activity with a baseline.'])],
      precheck: ask('An attack that has never been seen before hits a network. Which method will miss it?',
        ['Signature-based detection', 'There is no signature for it in the database yet.'],
        ['Anomaly-based detection', 'It may notice that traffic differs from the baseline.'],
        ['Hybrid detection', 'Its anomaly-based half may notice the change.'],
        ['All three methods equally', 'Methods with a baseline have a chance.']),
      checkpoints: [
        ask('Analysts have seen so many false alerts that they now close them without looking. What is this called?',
          ['Alert fatigue', 'People take alerts less seriously because they expect them to be false.'],
          ['A false negative', 'That is an attack that raises no alert.'],
          ['A signature update', 'That adds new IoCs to the database.'],
          ['Lateral movement', 'That is how an adversary spreads through a network.']),
        ask('A company records its baseline while malware is already active on the network. What is the problem?',
          ['The malware’s activity will look normal', 'The system compares later traffic with a baseline that already includes the attack.'],
          ['The signature database will be deleted', 'A baseline is separate from the signatures.'],
          ['The network will block all traffic', 'Recording a baseline blocks nothing.'],
          ['There will be too many alerts about the malware', 'The opposite is more likely: no alerts about it.'])],
      revisit: 'Signature: fast, cheap, few false positives, misses new attacks, needs updates. Anomaly: steady traffic, clean baseline, catches new attacks, costs more. Hybrid: critical data, highest cost. False positives cause alert fatigue.',
    },
    {
      id: '3.5c', ced: '3.5.E', title: 'Reading Logs for Attacks', minutes: 9,
      summary: 'Each attack leaves its own mark in the logs: duplicate MAC addresses, a surge of new MAC addresses, pings to the broadcast address, or a sudden drop in visitors.',
      body: String.raw`### What each attack leaves behind
| Attack | What to look for |
|---|---|
| **Evil twin** | A network name (SSID) like yours that isn’t yours. **Triangulate** the signal to find the device. |
| **Jamming** | **No** wireless device in one area can connect, and there is electromagnetic noise in the wireless range |
| **ARP poisoning** | Unusual ARP messages, and **one MAC address with two IP addresses** in the gateway’s table |
| **MAC flooding** | A surge of frames with **many different** MAC addresses. Check the switch’s table. |
| **DNS poisoning** | Hard to detect. A sudden, unexplained **drop in visitors** to your site is a reason to check DNS records. |
| **Smurf attack** | A sudden rise in **ICMP requests to the broadcast address** |

### Other signs in network traffic
These **indicators of compromise** show up in addresses, ports and protocols:
- a connection to a **known malicious IP address**
- an **unauthorized scan** of the network
- an unusual **spike or slowdown** in traffic
- **mismatched** port and application traffic, such as something that isn’t a web page on port 80

### Practice: read this log
| Time | Source → destination | Event |
|---|---|---|
| 02:14:07 | 10.0.1.40 → 10.0.1.1 | TCP 21, refused |
| 02:14:07 | 10.0.1.40 → 10.0.1.1 | TCP 22, refused |
| 02:14:08 | 10.0.1.40 → 10.0.1.1 | TCP 23, refused |
| 02:14:08 | 10.0.1.40 → 10.0.1.1 | TCP 25, refused |

${steps({ title: 'What does the log above show, and what should happen next?', steps: [
        { title: 'Look for what repeats', body: 'The source and the destination are always the same. Only the port changes.' },
        { title: 'Look at the timing', body: 'Four tries in two seconds is too fast for a person. A tool is doing it, and at two in the morning.' },
        { title: 'Name the indicator', body: 'One device tries port after port on another. That is a scan of the network.' },
        { title: 'Decide what to do', body: 'The source, 10.0.1.40, is an internal address. Find out whether the scan was authorized. If not, isolate that computer, because it may be compromised.' }],
        answer: 'It is a likely unauthorized port scan from inside the network. Check 10.0.1.40 first.' })}

### A method for any log
1. **What repeats?** Address, port, protocol or time.
2. **What changes?** One source and many ports, or many sources and one target?
3. **Is it normal for this place and time?**
4. **Which attack leaves this mark?** Quote the lines that prove it.`,
      blocks: [sort('What does the evidence point to?', ['ARP poisoning', 'MAC flooding', 'Smurf attack', 'DNS poisoning', 'Jamming'],
        ['10.0.1.1 and 10.0.1.40 both list the MAC address 9a:41:7c:02:be:c3', 'ARP poisoning', 'One MAC address with two IP addresses is the typical clue.'],
        ['One switch port sends 8,000 frames in a minute, each with a new source MAC address', 'MAC flooding', 'The flood is meant to fill the switch’s table.'],
        ['ICMP requests to 10.0.1.255 jump from 2 to 40,000 a minute', 'Smurf attack', '10.0.1.255 is the broadcast address of this network.'],
        ['An online store’s visitors drop 90% in an hour, and the server is healthy', 'DNS poisoning', 'The visitors may be going to a fake site. Check the DNS records.'],
        ['Nobody on the second floor can join the Wi-Fi, and a scan shows strong radio noise', 'Jamming', 'All devices in one area fail at once because of electromagnetic noise.'],
        ['The gateway gets ARP packets that nobody asked for, again and again', 'ARP poisoning', 'The false packets keep changing the table.'])],
      precheck: ask('A scan finds two networks in a library: “CityLibrary” and “CityLibrary_Free.” The library set up only the first. What is the second one likely to be?',
        ['An evil twin', 'Its name is close to the real one, so visitors may join it by mistake.'],
        ['A screened subnet', 'That is a protected zone for public servers.'],
        ['A jamming device', 'Jamming blocks connections and doesn’t offer a network.'],
        ['A SIEM', 'A SIEM collects and analyzes logs.']),
      checkpoints: [
        ask('A log shows one internal computer sending 4 GB to an address on a list of known malicious servers at 3 a.m. Which detail is the strongest indicator of compromise?',
          ['The destination is a known malicious IP address', 'The course lists this first among network indicators. The time and the amount support it.'],
          ['The computer has an internal address', 'Every computer on the LAN has one.'],
          ['The computer uses the network', 'That is normal.'],
          ['The log records the time', 'Every log does this.']),
        ask('Which finding would best separate jamming from a broken access point?',
          ['Electromagnetic noise across the wireless range', 'A broken access point goes quiet. A jammer fills the range with noise.'],
          ['Users can’t connect', 'Both problems cause this.'],
          ['The problem is in one area', 'Both can affect a single area.'],
          ['The wired network still works', 'This would be true in both cases.'])],
      revisit: 'Duplicate MAC address: ARP poisoning. Many new MACs: flooding. ICMP to broadcast: smurf. Sudden drop in visitors: check DNS. Nobody connects plus noise: jamming. Look-alike SSID: evil twin. Ask what repeats, what changes, and if it is normal.',
    },
  ],
};

export default pack;
