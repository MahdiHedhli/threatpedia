---
name: "NoName057(16)"
aliases:
  - "NoName057"
  - "NoName05716"
  - "05716nnm"
  - "Nnm05716"
affiliation: "Russia (state-sanctioned project, per the US Justice Department)"
motivation: "Hacktivism in support of Russia's geopolitical interests"
status: active
country: "Russia"
firstSeen: "2022"
lastSeen: "2026"
targetSectors:
  - "Government"
  - "Transportation"
  - "Financial Services"
  - "Energy"
  - "Telecommunications"
  - "Political Organizations"
targetGeographies:
  - "Ukraine"
  - "Europe"
  - "France"
  - "Italy"
  - "Sweden"
  - "Germany"
  - "Poland"
  - "Denmark"
  - "United Kingdom"
tools:
  - "DDoSia"
mitreMappings:
  - techniqueId: "T1499.002"
    techniqueName: "Service Exhaustion Flood"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Recorded Future describes DDoSia attacks as application-layer floods that send high volumes of junk requests to target websites."
  - techniqueId: "T1587.001"
    techniqueName: "Malware"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory of December 2025 says CISM executives and employees developed and customized the DDoSia tool."
  - techniqueId: "T1583.004"
    techniqueName: "Server"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory says CISM paid for the group's network infrastructure; Recorded Future describes short-lived first-tier servers that report to a protected second tier."
  - techniqueId: "T1585.001"
    techniqueName: "Social Media Accounts"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "US authorities say the group ran Telegram channels to recruit volunteers, publish claims and rank participants."
  - techniqueId: "T1608.002"
    techniqueName: "Upload Tool"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory and the UK NCSC say the group used GitHub and other websites to host DDoSia for its followers."
  - techniqueId: "T1573.001"
    techniqueName: "Symmetric Cryptography"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Recorded Future found that the DDoSia client and its servers exchange data encrypted with AES-GCM."
attributionConfidence: A1
attributionRationale: "The US Justice Department calls the group a state-sanctioned project administered in part by CISM, an organization set up by order of Russia's president. The FBI, CISA, NSA and partners assess that CISM created it. Denmark's Defence Intelligence Service assesses that it has links to the Russian state. The EU sanctioned the group in November 2026."
reviewStatus: "draft_ai"
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
tags:
  - "noname057-16"
  - "ddosia"
  - "ddos"
  - "hacktivism"
  - "russia"
  - "cism"
  - "operation-eastwood"
  - "eu-sanctions"
sources:
  - url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:L_202602550"
    publisher: "Council of the European Union"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.eeas.europa.eu/delegations/ukraine/russias-fimi-and-malicious-cyber-activities-council-imposes-sanctions-30-individuals-and-two_en"
    publisher: "European External Action Service"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.eurojust.europa.eu/news/hacktivist-group-responsible-cyberattacks-critical-infrastructure-europe-taken-down"
    publisher: "Eurojust"
    publisherType: government
    reliability: R1
    publicationDate: "2025-07-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.europol.europa.eu/media-press/newsroom/news/global-operation-targets-noname05716-pro-russian-cybercrime-network"
    publisher: "Europol"
    publisherType: government
    reliability: R1
    publicationDate: "2025-07-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.justice.gov/opa/pr/justice-department-announces-actions-combat-two-russian-state-sponsored-cyber-criminal"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2025-12-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.justice.gov/usao-cdca/pr/justice-department-announces-actions-combat-two-russian-state-sponsored-cyber-criminal"
    publisher: "US Attorney's Office, Central District of California"
    publisherType: government
    reliability: R1
    publicationDate: "2025-12-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.cyber.gov.au/about-us/view-all-content/alerts-and-advisories/pro-russia-hacktivists-conduct-opportunistic-attacks-against-us-and-global-critical-infrastructure"
    publisher: "Australian Cyber Security Centre"
    publisherType: government
    reliability: R1
    publicationDate: "2025-12-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.fe-ddis.dk/globalassets/fe/dokumenter/2025/-russia-responsible-for-cyber-attacks-.pdf"
    publisher: "Danish Defence Intelligence Service"
    publisherType: government
    reliability: R1
    publicationDate: "2025-12-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ncsc.gov.uk/pdfs/news/pro-russia-hacktivist-activity-continues-to-target-uk-organisations.pdf"
    publisher: "UK NCSC"
    publisherType: government
    reliability: R1
    publicationDate: "2026-01-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.recordedfuture.com/research/anatomy-of-ddosia"
    publisher: "Recorded Future"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-07-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.helpnetsecurity.com/2025/07/16/pro-russian-cybercrime-crackdown-noname05716/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2025-07-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.themoscowtimes.com/2026/04/29/pro-russian-hacker-group-gamifies-cyberattacks-on-europe-with-crypto-rewards-investigation-a92634"
    publisher: "The Moscow Times"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/hackers-russia-italy-noname"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://kyivindependent.com/how-russian-spies-revived-local-hacker-gangs-to-attack-ukraine-and-the-west/"
    publisher: "The Kyiv Independent"
    publisherType: media
    reliability: R2
    publicationDate: "2026-02-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cyberscoop.com/spain-arrests-alleged-cyber-army-of-russia-reborn-member/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://meduza.io/en/feature/2026/10/28/russia-linked-hackers-are-exploiting-poorly-secured-industrial-systems-to-sabotage-factories-utilities-and-food-production-across-the-west-bloomberg-reports"
    publisher: "Meduza"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-28"
    accessDate: "2026-12-25"
    archived: false
---

## Executive Summary

NoName057(16) is a pro-Russian group that floods websites with traffic to knock them offline. It appeared in March 2022, soon after Russia's full-scale invasion of Ukraine. Its targets are government bodies, banks, transport operators and other organizations in Ukraine and in countries that support it.

The group's distinguishing feature is its volunteer force. Followers recruited on Telegram install a program called DDoSia, which receives a list of targets and attacks them from the volunteer's own computer. The most active participants are paid in cryptocurrency.

US authorities say the group is more than a set of enthusiasts. The Justice Department describes it as a state-sanctioned project run in part by a Russian organization known as CISM, and says the Russian government gave it financial support.

A police operation in July 2025 took more than 100 of its servers offline, but attacks continued. On November 16, 2026, the European Union placed the group on its cyber sanctions list.

## Notable Campaigns

### 2022 to 2024: Attacks timed to political events

Eurojust, the EU's judicial cooperation agency, says the group tends to strike during high-level political events. Its examples include:

- **Switzerland:** attacks during the Ukrainian president's video address to parliament in June 2023 and the peace summit for Ukraine in June 2024.
- **Sweden:** attacks on websites of government authorities and banks.
- **Europe-wide:** attacks during the European elections.
- **Germany:** 14 attacks, some lasting several days, that affected about 230 organizations. They included arms manufacturers, power suppliers and government bodies.

### 2024 to 2025: Alliances with other groups

A joint advisory from the FBI, CISA, NSA and foreign partners says NoName057(16) began working closely with other pro-Russian groups in 2024. By the middle of that year it shared a chat with CyberArmyofRussia_Reborn (CARR). In July 2024 the two jointly claimed an intrusion into operational technology in the United States. In September 2024, members of both groups formed Z-Pentest, which specializes in intrusions into industrial systems. The US Justice Department, by contrast, describes Z-Pentest as another name for CARR.

### June 2025: NATO summit

Eurojust lists attacks in the Netherlands during the NATO summit in late June 2025, weeks before the police operation.

### November 2025: Danish elections

Denmark's Defence Intelligence Service assesses that NoName057(16) carried out the denial-of-service attacks on Danish websites before the municipal and regional elections of November 2025. The Moscow Times, citing an investigation by the outlet Vot Tak, says they briefly disrupted sites of the government, political parties, police and railways, but not the vote.

### 2026: United Kingdom and Italy

In January 2026, the UK's National Cyber Security Centre warned that Russian-aligned groups were still targeting British organizations. It said the activity of NoName057(16) included frequent attempts against local government.

The Record reported that the group targeted Italy's Foreign Ministry in October 2026. Officials said defenses prevented any disruption. Later that month the group claimed attacks on several Italian municipalities and private companies.

### October 2026: Personal information platform

The Record also described a site on the Tor network that published personal details of 18 European politicians, law enforcement officials and journalists and offered cryptocurrency for more. The security company DarkOwl attributes the platform to NoName057(16).

### November 2026: Unverified refrigeration claims

NoName057(16) and another pro-Russian group claimed responsibility for disrupting refrigeration systems at European supermarkets. The claims are unverified. The [refrigeration controller campaign](/campaigns/european-refrigeration-controller-sabotage-campaign-2026/) is covered separately.

## Technical Capabilities

**DDoSia.** The tool is a client that volunteers run on their own machines. Recorded Future's analysis of July 2025 says it is written in Go. It registers with a control server using an identifier issued through a Telegram bot, then collects an encrypted list of hosts, ports and attack types. The Moscow Times reports versions for Windows, Linux, macOS and Android.

**Type of attack.** DDoSia mainly floods the web application itself with junk requests. It adds random values to the requests, probably to defeat simple filters and caching. The aim is disruption: none of the official sources cited here describes data theft as part of the group's usual attacks.

**Infrastructure.** Recorded Future found a layered design. Volunteers connect to first-tier control servers, which lasted nine days on average. Those servers pass traffic to a second tier that accepts connections only from approved addresses.

**Scale.** The available figures count different things:

| Measure | Figure | Source |
|---|---|---|
| Users said to have installed the software | About 4,000 | Eurojust, July 2025 |
| Distinct hosts attacked, July 2024 to July 2025 | 3,776 | Recorded Future |
| Average targets a day in that period | 50 | Recorded Future |
| Operations claimed as successful, late October 2025 to mid-March 2026 | 1,530 | The Moscow Times, citing Vot Tak |

In Recorded Future's data, Ukraine accounted for 29.47% of targets, followed by France, Italy and Sweden. Government and public-sector organizations made up 41.09%.

**Incentives.** The Justice Department says the group published a daily leaderboard on Telegram and paid top-ranked volunteers in cryptocurrency. The Moscow Times describes military-style ranks and an internal currency that can be exchanged for cryptocurrency.

**Industrial systems.** The Record says the group has increasingly claimed attacks on industrial systems, and that the claims have not always been independently verified. The joint advisory associates this kind of intrusion mainly with Z-Pentest.

### Defensive priorities

The UK's National Cyber Security Centre and Recorded Future recommend steps that include:

- Find the points where a service could be overloaded, and establish whether you or a supplier is responsible for each.
- Arrange upstream protection in advance: the internet provider's own measures, a content delivery network, a web application firewall and a specialist mitigation service.
- Apply rate limits.
- Plan for a reduced service during an attack, and keep a separate way for administrators to reach the system.
- Test the defenses and rehearse the response.

As general good practice, organizations can raise readiness around elections, summits and announcements of aid to Ukraine, since the group has favored such dates. They should also check their own logs before accepting a claimed outage as real.

## Attribution

**Link to the Russian state.** The strongest public statements come from the United States. The Justice Department says the group's members included several employees of the Center for the Study and Network Monitoring of the Youth Environment (CISM), an information technology organization created by order of Russia's president in October 2018. The joint advisory says CISM created the group as a covert project. It says CISM executives and employees developed DDoSia, paid for infrastructure, ran Telegram channels and chose targets.

Denmark's Defence Intelligence Service assesses that the group has links to the Russian state, which uses it as a tool in its hybrid conflict with the West. The British warning calls the group Russian-aligned and does not say that the state directs it. Russia denied involvement in the publication of European officials' personal details, according to The Record.

**Not the same as CARR.** US authorities treat the two as separate groups. They say Russia's military intelligence service, the GRU, founded, funded and directed CARR. They link NoName057(16) to CISM.

**Operation Eastwood.** Authorities coordinated by Europol and Eurojust acted between July 14 and 17, 2025. According to Eurojust, 12 countries took part, more than 100 servers were disrupted and seven arrest warrants were issued, six of them by Germany. Two of the suspects are alleged to be the main instigators. Help Net Security's summary of the announcement lists 24 searches, one preliminary arrest in France and one arrest in Spain. Counts of the people warned about criminal liability differ: about 1,100 supporters and 17 administrators in Eurojust's text, and more than 1,000 supporters, including 15 administrators, in Help Net Security's.

**US criminal case.** On December 9, 2025, the Justice Department announced an indictment charging Victoria Eduardovna Dubranova, a Ukrainian national, with one count of conspiracy to damage protected computers over alleged support for NoName057(16). She is charged separately over [CARR](/threat-actors/cyber-army-of-russia-reborn/). An indictment is an allegation, not a conviction.

**What is known about her plea.** The Justice Department's December 2025 announcement says she pleaded not guilty in both cases. It gave trial dates of February 3, 2026, for the NoName057(16) case and April 7, 2026, for the CARR case. No later department statement that changes the plea was found, and the court docket could not be reviewed.

Press accounts disagree. The Kyiv Independent on February 3 and CyberScoop on July 7 each said in one sentence that she had pleaded guilty in both cases, without naming a source. The Kyiv Independent's article also described both prosecutions as still to begin. On October 28, Meduza, summarizing a Bloomberg investigation, said she was in custody and denied the charges. A guilty plea is therefore not established. No report of a trial, verdict, or sentence was found as of December 25, 2026.

Prosecutors in Los Angeles also say the group's main account on X was suspended. The State Department offered up to $10 million for information about people associated with the group.

**EU sanctions.** The Council listed NoName057(16) under its cyber sanctions regime on November 16, 2026, citing the use of DDoSia against government portals, military intelligence services, political parties, energy and transport infrastructure, banks and postal services. Listing freezes assets in the EU and bars EU citizens and companies from making funds available to the group.

**Persistence.** Vot Tak's analysis, as reported by The Moscow Times, found that average monthly attack commands rose from about 6,300 before the police operation to about 7,708 afterward, through March 2026. A command is an instruction to attack, not proof that a site went down.

## MITRE ATT&CK Profile

These mappings are drawn from the text of the cited sources.

### Resource Development

T1587.001 - Develop Capabilities: Malware: The group developed its own attack tool, DDoSia.

T1583.004 - Acquire Infrastructure: Server: Paid, frequently replaced servers coordinate the volunteers.

T1585.001 - Establish Accounts: Social Media Accounts: Telegram channels are used for recruitment, rankings and claims.

T1608.002 - Stage Capabilities: Upload Tool: DDoSia has been hosted on GitHub and other sites for followers to download.

### Command and Control

T1573.001 - Encrypted Channel: Symmetric Cryptography: Target lists and registration data are encrypted with AES-GCM.

### Impact

T1499.002 - Endpoint Denial of Service: Service Exhaustion Flood: Large volumes of web requests exhaust the target application.

## Sources & References

- [Council of the European Union: Council Implementing Regulation (EU) 2026/2550 of 16 November 2026 implementing Regulation (EU) 2019/796 concerning restrictive measures against cyber-attacks threatening the Union or its Member States](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:L_202602550) — Council of the European Union, 2026-11-16
- [European External Action Service: Russia's FIMI and malicious cyber activities: Council imposes sanctions on 30 individuals and two entities](https://www.eeas.europa.eu/delegations/ukraine/russias-fimi-and-malicious-cyber-activities-council-imposes-sanctions-30-individuals-and-two_en) — European External Action Service, 2026-11-18
- [Eurojust: Hacktivist group responsible for cyberattacks on critical infrastructure in Europe taken down](https://www.eurojust.europa.eu/news/hacktivist-group-responsible-cyberattacks-critical-infrastructure-europe-taken-down) — Eurojust, 2025-07-16
- [Europol: Global operation targets NoName057(16) pro-Russian cybercrime network](https://www.europol.europa.eu/media-press/newsroom/news/global-operation-targets-noname05716-pro-russian-cybercrime-network) — Europol, 2025-07-16
- [U.S. Department of Justice: Justice Department Announces Actions to Combat Two Russian State-Sponsored Cyber Criminal Hacking Groups](https://www.justice.gov/opa/pr/justice-department-announces-actions-combat-two-russian-state-sponsored-cyber-criminal) — U.S. Department of Justice, 2025-12-09
- [US Attorney's Office, Central District of California: Justice Department Announces Actions to Combat Two Russian State-Sponsored Cyber Criminal Hacking Groups](https://www.justice.gov/usao-cdca/pr/justice-department-announces-actions-combat-two-russian-state-sponsored-cyber-criminal) — US Attorney's Office, Central District of California, 2025-12-09
- [Australian Cyber Security Centre: Pro-Russia hacktivists conduct opportunistic attacks against US and global critical infrastructure](https://www.cyber.gov.au/about-us/view-all-content/alerts-and-advisories/pro-russia-hacktivists-conduct-opportunistic-attacks-against-us-and-global-critical-infrastructure) — Australian Cyber Security Centre, 2025-12-10
- [Danish Defence Intelligence Service: Russia is responsible for destructive and disruptive cyberattacks against Denmark](https://www.fe-ddis.dk/globalassets/fe/dokumenter/2025/-russia-responsible-for-cyber-attacks-.pdf) — Danish Defence Intelligence Service, 2025-12-18
- [UK NCSC: Pro-Russia hacktivist activity continues to target UK organisations](https://www.ncsc.gov.uk/pdfs/news/pro-russia-hacktivist-activity-continues-to-target-uk-organisations.pdf) — UK NCSC, 2026-01-19
- [Recorded Future: Anatomy of DDoSia: NoName057(16)'s DDoS Infrastructure and Targeting](https://www.recordedfuture.com/research/anatomy-of-ddosia) — Recorded Future, 2025-07-22
- [Help Net Security: Global crackdown hits pro-Russian cybercrime, 100+ systems taken down worldwide](https://www.helpnetsecurity.com/2025/07/16/pro-russian-cybercrime-crackdown-noname05716/) — Help Net Security, 2025-07-16
- [The Moscow Times: Pro-Russian Hacker Group Gamifies Cyberattacks on Europe With Crypto Rewards – Investigation](https://www.themoscowtimes.com/2026/04/29/pro-russian-hacker-group-gamifies-cyberattacks-on-europe-with-crypto-rewards-investigation-a92634) — The Moscow Times, 2026-04-29
- [The Record: Pro-Russian hackers target European officials, offer rewards for personal information](https://therecord.media/hackers-russia-italy-noname) — The Record, 2026-11-09
- [The Kyiv Independent: How the Kremlin drafted Russia's hackers to attack the West](https://kyivindependent.com/how-russian-spies-revived-local-hacker-gangs-to-attack-ukraine-and-the-west/) — The Kyiv Independent, 2026-02-03
- [CyberScoop: Spain arrests suspected hacker linked to Russian hacktivist campaign](https://cyberscoop.com/spain-arrests-alleged-cyber-army-of-russia-reborn-member/) — CyberScoop, 2026-07-07
- [Meduza: Russia-linked hackers are exploiting poorly secured industrial systems to sabotage factories, utilities, and food production across the West, Bloomberg reports](https://meduza.io/en/feature/2026/10/28/russia-linked-hackers-are-exploiting-poorly-secured-industrial-systems-to-sabotage-factories-utilities-and-food-production-across-the-west-bloomberg-reports) — Meduza, 2026-10-28
