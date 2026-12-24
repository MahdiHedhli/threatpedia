---
name: "FIN7"
aliases:
  - "Carbon Spider"
  - "ELBRUS"
  - "Sangria Tempest"
  - "GOLD NIAGARA"
  - "ITG14"
  - "Carbanak Group"
  - "Navigator Group"
affiliation: "Cybercriminal"
motivation: "Financial"
status: active
country: "Unknown"
firstSeen: "2013"
lastSeen: "2025"
targetSectors:
  - "Restaurant"
  - "Hospitality"
  - "Retail"
  - "Financial Services"
  - "Software"
  - "Medical Equipment"
  - "Manufacturing"
targetGeographies:
  - "United States"
  - "United Kingdom"
  - "Australia"
  - "France"
tools:
  - "Carbanak"
  - "GRIFFON"
  - "POWERPLANT"
  - "BIRDWATCH / JSSLoader"
  - "DICELOADER / Lizar"
  - "POWERTRASH"
  - "AvNeutralizer / AuKill"
  - "NetSupport RAT"
  - "Cobalt Strike"
mitreMappings:
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The U.S. Justice Department describes emails with malicious attachments, backed up by phone calls."
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Mandiant describes changed download links on a hacked website that led to a tampered remote access program."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "probable"
    evidence: "SentinelOne attributes automated SQL injection attacks on public-facing applications in 2022 to the group with medium confidence."
  - techniqueId: "T1204.002"
    techniqueName: "Malicious File"
    tactic: "Execution"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The U.S. Justice Department says opening the attached file started an adapted version of the Carbanak malware."
  - techniqueId: "T1059.001"
    techniqueName: "PowerShell"
    tactic: "Execution"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Mandiant describes POWERPLANT, a PowerShell backdoor used in every FIN7 intrusion it saw in 2021."
  - techniqueId: "T1059.007"
    techniqueName: "JavaScript"
    tactic: "Execution"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Mandiant describes GRIFFON, a JavaScript downloader."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Mandiant describes stolen Remote Desktop credentials used to log in to a server in 2021."
  - techniqueId: "T1021.004"
    techniqueName: "SSH"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft says the group used OpenSSH and Impacket to move through a network in April 2023."
  - techniqueId: "T1685"
    techniqueName: "Disable or Modify Tools"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "SentinelOne says the group developed AvNeutralizer, a tool that disables endpoint security software."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft says the group deployed Clop ransomware in April 2023."
attributionConfidence: A1
attributionRationale: "U.S. courts sentenced three members between April 2021 and April 2022: Fedir Hladyr, Andrii Kolpakov, and Denys Iarmak. The Justice Department describes FIN7 as also known as the Carbanak Group and the Navigator Group. Links between FIN7 and individual ransomware attacks are vendor assessments."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: 2026-04-16
tags:
  - "cybercriminal"
  - "fin7"
  - "sangria-tempest"
  - "carbon-spider"
  - "pos-malware"
  - "ransomware"
  - "financial"
sources:
  - url: "https://www.justice.gov/opa/pr/member-hacking-group-sentenced-scheme-compromised-tens-millions-debit-and-credit-cards"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2022-04-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/three-members-notorious-international-cybercrime-group-fin7-custody-role-attacking-over-100"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2018-08-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/usao-wdwa/united-states-vs-fedir-oleksiyovych-hladyr-united-states-vs-dmytro-valerievich-fedorov"
    publisher: "U.S. Attorney's Office, Western District of Washington"
    publisherType: government
    reliability: R1
    publicationDate: "2022-11-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G0046/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/cybercrime-gang-sets-up-fake-company-to-hire-security-experts-to-aid-in-ransomware-attacks/"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2021-10-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/evolution-of-fin7"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2022-04-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2023/05/notorious-cyber-gang-fin7-returns-cl0p.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2023-05-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sentinelone.com/labs/fin7-reboot-cybercrime-gang-enhances-ops-with-new-edr-bypasses-and-automated-attacks/"
    publisher: "SentinelOne"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-07-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.recordedfuture.com/research/grayalpha-uses-diverse-infection-vectors-deploy-powernet-loader-netsupport-rat"
    publisher: "Recorded Future"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-06-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cyfirma.com/research/adversary-unmasked-apt-quarterly-report/"
    publisher: "CYFIRMA"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://learn.microsoft.com/defender-xdr/microsoft-threat-actor-naming"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

FIN7 is a criminal group active since at least 2013. It became known for stealing payment cards and later worked with ransomware gangs. Microsoft calls it Sangria Tempest, and CrowdStrike calls it Carbon Spider.

In the United States alone, it stole more than 20 million card records from over 6,500 checkout terminals at more than 3,600 business locations, according to the Justice Department. Some estimates put victims' costs above $1 billion.

Three members were sentenced to prison in the United States in 2021 and 2022, but the group carried on. SentinelOne found it selling a tool that disables security software, and Recorded Future described related fake software downloads that were still online in 2025.

## Notable Campaigns

### 2015-2018 — Restaurants, Hotels, and Shops

FIN7 sent employees emails that looked like ordinary business, then often phoned to persuade them to open the attachment. The file installed an adapted version of the Carbanak malware. The Justice Department said in 2018 that the group had targeted more than 100 U.S. companies. Chipotle, Chili's, Arby's, Red Robin, and Jason's Deli had disclosed breaches. The group ran a fake security company, Combi Security, to look legitimate and to recruit hackers.

### 2020-2021 — Links to Ransomware

Several companies tie FIN7 to ransomware, but they do not agree on its role. SentinelOne says it worked with REvil and Conti and then ran the [DarkSide](/threat-actors/darkside/) and BlackMatter services. Microsoft researchers also said it managed DarkSide. Mandiant was more careful. It found FIN7 in networks later hit by Maze, Ryuk, and ALPHV, and saw signs of a role in some DarkSide attacks. As of April 2022, it had not attributed any direct use of ransomware to the group.

In October 2021, Gemini Advisory, part of Recorded Future, exposed a second fake company, Bastion Secure. It hired IT specialists through job sites and gave them real break-ins to carry out, without any document showing the customer had agreed.

### 2021 — Hacked Download Site

Mandiant said FIN7 changed the download links on a website that sold digital products, so that customers received a tampered copy of the Atera remote access program.

### April 2023 — Clop Ransomware

Microsoft saw the group deploy Clop ransomware, in its first ransomware campaign since late 2021.

### 2022-2024 — Tools for Sale

In July 2024, SentinelOne said FIN7 had used several false names on criminal forums to sell AvNeutralizer, also called AuKill, which disables security software. Attackers using Black Basta, AvosLocker, MedusaLocker, BlackCat, Trigona, and LockBit had used it. SentinelOne also linked the group, with medium confidence, to automated attacks on websites in 2022.

### 2024-2025 — Fake Updates and Downloads

Recorded Future described a cluster it calls GrayAlpha, which overlaps with FIN7. From April 2024, fake browser updates and fake 7-Zip download pages installed the NetSupport remote access tool. New 7-Zip pages appeared as late as April 2025.

### 2026 — Unclear

CYFIRMA counted four campaigns with FIN7-linked indicators between July and September 2026. Two of them were also matched to Lazarus Group, which CYFIRMA puts down to shared indicators. This is weaker evidence than a confirmed intrusion.

## Technical Capabilities

**Phishing with a phone call.** The group's early success came from tailored emails backed up by calls.

**Its own malware.** GRIFFON is a JavaScript downloader, and POWERPLANT is a PowerShell backdoor that Mandiant saw in every FIN7 intrusion it handled in 2021. In 2023, Microsoft saw the POWERTRASH script load Lizar, a tool for controlling hacked computers.

**Other ways in.** The group has used stolen Remote Desktop passwords, tampered software, and SQL injection. MITRE ATT&CK also records its use of a flaw in Microsoft Exchange servers, CVE-2021-31207. Attackers also mailed infected USB devices to U.S. organizations in 2021. MITRE ATT&CK attributes that to FIN7, while Mandiant links it to the group only with low confidence.

**Defense.** These steps answer the methods described above:

- Download software only from the maker's own site, not from ads or update prompts on web pages.
- Turn on tamper protection in security software, and block known vulnerable drivers.
- Require multifactor authentication for Remote Desktop, and do not expose it to the internet.
- Keep payment systems on a separate network.
- Be suspicious of a caller who asks staff to open an attachment.

## Attribution

In August 2018, the Justice Department announced charges against three Ukrainians. Two have been sentenced: Fedir Hladyr to 10 years on April 16, 2021, and Andrii Kolpakov to seven years on June 24, 2021. The third, Dmytro Fedorov, was arrested in Poland in January 2018 and was awaiting extradition when the charges were announced. The prosecutors' case page, last updated in November 2022, lists an indictment but no plea or judgment for him. He is presumed innocent. A fourth man, Denys Iarmak, was arrested in Thailand in 2019, pleaded guilty, and received five years on April 7, 2022.

The Justice Department says FIN7 is also known as the Carbanak Group and the Navigator Group. MITRE ATT&CK disagrees in part. It says FIN7 may be linked to the Carbanak Group, but tracks the two separately because several groups have used the Carbanak malware.

Microsoft lists Sangria Tempest as based in Ukraine. No source cited here links the group to a government.

## MITRE ATT&CK Profile

**Initial Access**: Phishing attachments (T1566.001), tampered software (T1195.002), and attacks on websites (T1190).

**Execution**: Malicious files (T1204.002), PowerShell (T1059.001), and JavaScript (T1059.007).

**Persistence**: Stolen accounts (T1078).

**Lateral Movement**: OpenSSH (T1021.004).

**Defense Impairment**: Tools that disable security software (T1685).

**Impact**: Ransomware (T1486).

## Sources & References

- [U.S. Department of Justice: Member of Hacking Group Sentenced for Scheme that Compromised Tens of Millions of Debit and Credit Cards](https://www.justice.gov/opa/pr/member-hacking-group-sentenced-scheme-compromised-tens-millions-debit-and-credit-cards) — U.S. Department of Justice, 2022-04-07
- [U.S. Department of Justice: Three Members of Notorious International Cybercrime Group “Fin7” In Custody for Role in Attacking Over 100 U.S. companies](https://www.justice.gov/opa/pr/three-members-notorious-international-cybercrime-group-fin7-custody-role-attacking-over-100) — U.S. Department of Justice, 2018-08-01
- [U.S. Attorney's Office, Western District of Washington: United States vs. Fedir Oleksiyovych Hladyr, United States vs. Dmytro Valerievich Fedorov](https://www.justice.gov/usao-wdwa/united-states-vs-fedir-oleksiyovych-hladyr-united-states-vs-dmytro-valerievich-fedorov) — U.S. Attorney's Office, Western District of Washington, 2022-11-23
- [MITRE ATT&CK: FIN7 (G0046)](https://attack.mitre.org/groups/G0046/) — MITRE ATT&CK, 2026-07-31
- [The Record: Cybercrime gang sets up fake company to hire security experts to aid in ransomware attacks](https://therecord.media/cybercrime-gang-sets-up-fake-company-to-hire-security-experts-to-aid-in-ransomware-attacks/) — The Record, 2021-10-21
- [Mandiant: FIN7 Power Hour: Adversary Archaeology and the Evolution of FIN7](https://cloud.google.com/blog/topics/threat-intelligence/evolution-of-fin7) — Mandiant, 2022-04-04
- [The Hacker News: Notorious Cyber Gang FIN7 Returns With Cl0p Ransomware in New Wave of Attacks](https://thehackernews.com/2023/05/notorious-cyber-gang-fin7-returns-cl0p.html) — The Hacker News, 2023-05-20
- [SentinelOne: FIN7 Reboot | Cybercrime Gang Enhances Ops with New EDR Bypasses and Automated Attacks](https://www.sentinelone.com/labs/fin7-reboot-cybercrime-gang-enhances-ops-with-new-edr-bypasses-and-automated-attacks/) — SentinelOne, 2024-07-17
- [Recorded Future: GrayAlpha Unmasked: New FIN7-Linked Infrastructure, PowerNet Loader, and Fake Update Attacks](https://www.recordedfuture.com/research/grayalpha-uses-diverse-infection-vectors-deploy-powernet-loader-netsupport-rat) — Recorded Future, 2025-06-13
- [CYFIRMA: Adversary Unmasked APT Quarterly Report](https://www.cyfirma.com/research/adversary-unmasked-apt-quarterly-report/) — CYFIRMA, 2026-10-08
- [Microsoft: How Microsoft names threat actors](https://learn.microsoft.com/defender-xdr/microsoft-threat-actor-naming) — Microsoft, 2026-11-12
