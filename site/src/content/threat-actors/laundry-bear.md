---
name: "Laundry Bear"
aliases:
  - "Void Blizzard"
  - "TA488"
  - "UNK_PitStop"
  - "CL-STA-1114"
affiliation: "Russia (state-supported, per 27 government agencies)"
motivation: "Espionage"
status: active
country: "Russia"
firstSeen: "2024"
lastSeen: "2026"
targetSectors:
  - "Government"
  - "Defense Industrial Base"
  - "Law Enforcement"
  - "Energy"
  - "Education"
  - "Technology"
  - "Transportation"
  - "Media"
  - "Non-Governmental Organizations"
  - "Telecommunications"
  - "Financial Services"
targetGeographies:
  - "Europe"
  - "North America"
  - "NATO member states"
  - "Ukraine"
  - "Netherlands"
  - "United States"
tools:
  - "Ulej"
  - "Flowerbed"
  - "ZimReaper"
  - "OWAReaper"
  - "Evilginx"
  - "AzureHound"
mitreMappings:
  - techniqueId: "T1583.003"
    techniqueName: "Virtual Private Server"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory maps this technique and describes stolen mail being staged on virtual private servers run by the group."
  - techniqueId: "T1587.001"
    techniqueName: "Malware"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory maps this technique and describes Ulej and Flowerbed as the group's own exploitation and collection tools."
  - techniqueId: "T1586.002"
    techniqueName: "Email Accounts"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Proofpoint and the joint advisory report exploit emails sent from previously compromised accounts."
  - techniqueId: "T1566"
    techniqueName: "Phishing"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory maps this technique to malicious emails sent to webmail users and to earlier sign-in phishing."
  - techniqueId: "T1203"
    techniqueName: "Exploitation for Client Execution"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory maps this technique to CVE-2025-66376, which runs script when a message is viewed in Zimbra webmail."
  - techniqueId: "T1059.007"
    techniqueName: "JavaScript"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Proofpoint and Unit 42 describe JavaScript payloads that run in the victim's webmail session."
  - techniqueId: "T1110.003"
    techniqueName: "Password Spraying"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft and the joint advisory report password spraying in the group's earlier intrusions."
  - techniqueId: "T1557"
    techniqueName: "Adversary-in-the-Middle"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft and the joint advisory describe a 2025 campaign with Evilginx and a counterfeit Microsoft Entra sign-in page."
  - techniqueId: "T1098"
    techniqueName: "Account Manipulation"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory reports that the exploit creates an application passcode named ZimbraWeb and turns on IMAP access."
  - techniqueId: "T1098.002"
    techniqueName: "Additional Email Delegate Permissions"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Proofpoint reports that OWAReaper gives the Default user Owner rights on mailbox folders in Exchange."
  - techniqueId: "T1114.002"
    techniqueName: "Remote Email Collection"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory reports theft of the last 90 days of email; Microsoft reports bulk collection through cloud APIs."
  - techniqueId: "T1048.003"
    techniqueName: "Exfiltration Over Unencrypted Non-C2 Protocol"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory maps this technique and describes data carried in DNS queries."
attributionConfidence: A1
attributionRationale: "A joint advisory by 27 agencies from 16 countries (July 2026) calls the group Russian state-supported, following Dutch attribution in May 2025; Microsoft assesses Russian affiliation with high confidence. The advisory names no Russian service. US prosecutors tie the group to a private company, Yutek-NN, in an indictment that has not been tested at trial."
reviewStatus: "draft_ai"
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
tags:
  - "russia"
  - "espionage"
  - "laundry-bear"
  - "void-blizzard"
  - "ta488"
  - "webmail"
  - "zimbra"
  - "microsoft-exchange"
  - "cross-site-scripting"
  - "owareaper"
sources:
  - url: "https://www.ic3.gov/CSA/2026/260723.pdf"
    publisher: "NSA, FBI, and partner agencies"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.defensie.nl/nieuws/20250527-onbekende-russische-groep-achter-hacks-nederlandse-doelen"
    publisher: "Netherlands Ministry of Defence"
    publisherType: government
    reliability: R1
    publicationDate: "2025-05-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2025-66376"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://microsoft.com/en-us/security/blog/2025/05/27/new-russia-affiliated-actor-void-blizzard-targets-critical-sectors-for-espionage"
    publisher: "Microsoft Threat Intelligence"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-05-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2026-42897"
    publisher: "Microsoft Security Response Center"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://techcommunity.microsoft.com/blog/exchange/addressing-the-exchange-server-december-2026-vulnerability-cve-2026-145693/4579588"
    publisher: "Microsoft Exchange Team"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.proofpoint.com/us/blog/threat-insight/ta488-zcs-exploit"
    publisher: "Proofpoint"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.proofpoint.com/us/blog/threat-insight/cleaning-out-inboxes-ta488-comes-outlook-another-half-click-exploit"
    publisher: "Proofpoint"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://unit42.paloaltonetworks.com/russian-webmail-espionage/"
    publisher: "Palo Alto Networks Unit 42"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/laundry-bear-void-blizzard-russia-hackers-netherlands"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2025-05-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cyberscoop.com/russian-national-charged-void-blizzard-cyber-espionage/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.jpost.com/international/article-902609"
    publisher: "The Jerusalem Post (Reuters)"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.rferl.org/a/russia-hacker-fsb-thailand-dutch-us-cyber-fraud/33805051.html"
    publisher: "RFE/RL"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://yle.fi/a/74-20237831"
    publisher: "Yle News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/russian-hackers-exploit-exchange-owa-zero-day-for-long-term-mailbox-access/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-29"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

Laundry Bear is a Russian state-supported espionage group that steals email. The Dutch intelligence services AIVD and MIVD named it in May 2025, on the same day that Microsoft described it as Void Blizzard. Proofpoint tracks it as TA488. Both early reports date its activity to at least 2024, and Microsoft narrows that to April.

The group began with simple methods: guessed passwords, stolen credentials and cookies, and fake sign-in pages. From July 2025 it moved to flaws in webmail software that let attackers' code run when the recipient views a message. The first was CVE-2025-66376 in Zimbra Collaboration Suite, used before a patch existed. In July 2026 Proofpoint saw it use [CVE-2026-42897](/zero-days/microsoft-exchange-server-cve-2026-42897/) in Microsoft Exchange Server.

On 2026-07-23, 27 agencies from 16 countries issued a joint advisory on the Zimbra campaign. They wrote that the exploit was still working against unpatched servers and that the group would very likely keep targeting email systems. In a separate US criminal case, a Russian man accused of supporting the group has pleaded not guilty.

## Notable Campaigns

### Dutch police and early intrusions, 2024

In September 2024 the group took work-related contact details of police officers from the Dutch national police. The Dutch services could not establish that anything else was stolen. The Record reports that the attackers took over an employee's session with a stolen browser cookie, which they may have bought on a criminal forum.

The Dutch services said other organizations in the country were also hit. They described a group looking for information on the purchase and production of military equipment by Western governments and on arms deliveries to Ukraine. It also spied on makers of advanced technology.

Microsoft reported that in October 2024 the group compromised several accounts at a Ukrainian aviation organization, one that the GRU-linked actor Seashell Blizzard had targeted in 2022.

### Fake defense summit, April 2025

Microsoft described a phishing campaign against more than 20 non-governmental organizations in Europe and the United States. The emails posed as invitations to the European Defense and Security Summit. An attached PDF held a QR code that led to a counterfeit Microsoft Entra sign-in page. Microsoft assesses that the page ran on Evilginx, an open-source tool that captures passwords and session cookies.

### Zimbra webmail, July 2025 to early 2026

The joint advisory dates first exploitation of CVE-2025-66376 to July 2025. Zimbra versions 10.0.18 and 10.1.13 fixed the flaw in November 2025, and the CVE record followed on 2026-01-05. CISA added it to the Known Exploited Vulnerabilities catalog on 2026-03-18.

The agencies say Ukrainian users came first, both as a priority and as a test group. Targets elsewhere included defense contractors, federal and local government, energy, education, law enforcement, media, technology companies, and non-governmental organizations. Proofpoint also lists US nuclear installations and scientific bodies among the targets. The advisory gives no number of victims.

Proofpoint saw no activity from the group between February 2026 and 2026-07-22.

### Exchange webmail, July 2026

On 2026-07-22 Proofpoint observed a new campaign against Outlook Web Access (OWA), the webmail interface of on-premises Exchange. It targeted US and European government bodies and telecommunications, financial, hospitality, and aerospace organizations. Proofpoint called the volume and range of targets unusual for this group. The implant, OWAReaper, is covered on the [CVE-2026-42897 page](/zero-days/microsoft-exchange-server-cve-2026-42897/).

Whether the group used this flaw before Microsoft disclosed it on 2026-05-14 is unsettled. Proofpoint calls that feasible, since some infrastructure dates from March 2026, but does not confirm it. BleepingComputer reported it as zero-day use by the group, citing Microsoft's notice that attacks were already under way. Microsoft's advisory marks the flaw as exploited but names no actor. Fixes followed on 2026-06-09, before the campaign Proofpoint observed.

A later OWA flaw, [CVE-2026-145693](/zero-days/microsoft-exchange-server-cve-2026-145693/), was disclosed on 2026-12-06 as already exploited. Microsoft has not said who was behind those attacks, and they are not counted here as Laundry Bear activity.

## Technical Capabilities

**Webmail exploits that need no click.** Proofpoint calls the technique "half-click": the victim only has to open the message. The code then acts through the victim's own logged-in session.

**Zimbra collection.** According to the joint advisory, the exploit gathers:

- the last 90 days of email, apart from junk;
- the organization's address list;
- passwords saved in the browser;
- backup codes for two-factor authentication.

It also turns on IMAP access and creates an application passcode named "ZimbraWeb", which allows mail access without the second factor. Proofpoint could not tell whether the attackers used those passcodes.

**Tools.** Names differ between sources:

| Name | Source | Role |
|---|---|---|
| Ulej | Joint advisory | Exploit and data theft capability used against Zimbra |
| Flowerbed | Joint advisory | Server-side framework that receives the stolen data |
| ZimReaper | Proofpoint | JavaScript payload used against Zimbra |
| OWAReaper | Proofpoint | Implant for Exchange OWA, evolved from ZimReaper |
| Evilginx | Microsoft, joint advisory | Public phishing toolkit, modified by the group |
| AzureHound | Microsoft | Public tool for mapping Entra ID tenants |

Ulej and ZimReaper describe the same Zimbra activity, but the advisory does not use Proofpoint's name. The agencies saw signs that artificial intelligence helped in writing Flowerbed.

**Infrastructure and exfiltration.** Stolen data leaves through DNS queries and HTTPS requests to domains that imitate mail analytics or Zimbra services. It is held on rented servers and moved on about once a minute. Unit 42 counted at least nine command servers and nine domains, each in use for about 35 days on average. The group sends some of its phishing from accounts it has already compromised and hides operator logins behind Mullvad VPN.

**Cloud mailboxes.** In earlier intrusions the group used stolen credentials with Exchange Online and Microsoft Graph to collect mail and files in bulk. In a small number of cases it read Microsoft Teams conversations.

### Defensive priorities

- Update Zimbra to at least 10.0.18 or 10.1.13. Where that is not possible, the agencies advise staff to avoid the Classic web interface and use another mail client.
- For Exchange, install the June 2026 or later security updates, which fix CVE-2026-42897. Also confirm that Microsoft's OWA mitigation is active: it was re-enabled in December 2026 for CVE-2026-145693, which had no security update as of Microsoft's 2026-12-10 post.
- After a Zimbra compromise, revoke all application passcodes and two-factor backup codes, and reset passwords. Treat any password saved in the browser as exposed.
- Search Zimbra mailbox logs for bursts of address list searches, requests for backup codes, and new passcodes named "ZimbraWeb".
- In Exchange, look for Owner rights granted to the "Default" user on mail folders. Proofpoint warns that a password reset does not remove them.
- Look for DNS queries with random subdomains and webmail logins from commercial VPN services.

Indicators for the Zimbra campaign are in the joint advisory and its STIX files. The agencies caution that many of the addresses and domains may be out of date.

## Attribution

**Governments.** The Dutch services called the group very likely state-sponsored in May 2025. The 2026 advisory goes further: it describes the actors as Russian state-supported and says their activity almost certainly has Russian government backing. It names no intelligence service or company. Finland's security service Supo co-signed it, and Yle News reports that Finland is among the NATO countries targeted.

**Vendor names.** The advisory lists Void Blizzard, TA488 (formerly UNK_PitStop), and CL-STA-1114 as other names for the group, and cautions that vendor labels may not match the US government's view exactly. The vendors' own positions are:

- **Void Blizzard (Microsoft):** Microsoft equates it with Laundry Bear and assesses the Russian link with high confidence.
- **TA488 (Proofpoint):** Proofpoint could not tie TA488 to Void Blizzard with high confidence from its own data. It says US government partners confirmed the match.
- **CL-STA-1114 (Unit 42):** Unit 42 uses this for the webmail campaign and says it overlaps with Void Blizzard and Laundry Bear.

**Separate from APT28.** The Dutch services found that the group's methods overlap with those of [APT28](/threat-actors/apt28/), a unit of Russian military intelligence, but consider them two different actors. Microsoft found that many victims had also been targeted by other Russian groups, which it reads as shared intelligence interests.

**The Boston case.** Thai police detained a Russian man on a US arrest warrant in November 2025, and he was later extradited. A complaint made public in June 2026 charges him with conspiracy to commit unauthorized computer access. Investigators allege that he bought a server and domain names used in attacks. An FBI affidavit counts at least 11 compromised US companies and says the true number is probably higher.

According to Reuters, an indictment filed in July 2026 attributes Void Blizzard to a Russian cybersecurity company, Yutek-NN, which did not answer the agency's requests for comment. Reuters also reports the allegation that the thefts were carried out for the Russian government from 2023, a year before the start given by the Dutch services and Microsoft. US court filings say the defendant worked for the Federal Security Service (FSB) from 2012 to 2017 and later became the company's deputy director. Proofpoint takes the filings to mean that the group is a private contractor working for Russian intelligence.

These are allegations. The defendant pleaded not guilty in July 2026, and his lawyer told RFE/RL that he will contest the case. The sources reviewed report no trial date or verdict as of 2026-12-24.

## MITRE ATT&CK Profile

### Resource Development

T1583.003 - Acquire Infrastructure: Virtual Private Server: Rented servers receive and stage stolen mail.

T1587.001 - Develop Capabilities: Malware: The group has its own webmail payloads and collection framework.

T1586.002 - Compromise Accounts: Email Accounts: Hijacked mailboxes send exploit emails to further targets.

### Initial Access

T1566 - Phishing: Emails carry webmail exploits or lead to counterfeit sign-in pages.

### Execution

T1203 - Exploitation for Client Execution: CVE-2025-66376 runs code when a message is viewed in Zimbra's Classic interface.

T1059.007 - Command and Scripting Interpreter: JavaScript: The payloads are scripts that act inside the webmail session.

### Persistence

T1098 - Account Manipulation: A new application passcode and IMAP access keep a Zimbra mailbox reachable.

T1098.002 - Account Manipulation: Additional Email Delegate Permissions: OWAReaper opens Exchange mail folders to other accounts in the organization.

### Credential Access

T1110.003 - Brute Force: Password Spraying: Common passwords were tried against many accounts in earlier intrusions.

T1557 - Adversary-in-the-Middle: Evilginx pages captured credentials and session cookies in 2025.

### Collection

T1114.002 - Email Collection: Remote Email Collection: Mail is taken in bulk from Zimbra and from cloud mailboxes.

### Exfiltration

T1048.003 - Exfiltration Over Alternative Protocol: Exfiltration Over Unencrypted Non-C2 Protocol: Encoded data is sent out in DNS queries.

## Sources & References

- [NSA, FBI, and partner agencies: Russian State-Supported Cyber Actors Conduct Phishing Campaign Targeting Users of Zimbra Collaboration Suite](https://www.ic3.gov/CSA/2026/260723.pdf) — NSA, FBI, and partner agencies, 2026-07-23
- [Netherlands Ministry of Defence: Onbekende Russische groep achter hacks Nederlandse doelen](https://www.defensie.nl/nieuws/20250527-onbekende-russische-groep-achter-hacks-nederlandse-doelen) — Netherlands Ministry of Defence, 2025-05-27
- [National Vulnerability Database: CVE-2025-66376 Detail](https://nvd.nist.gov/vuln/detail/CVE-2025-66376) — National Vulnerability Database, 2026-10-07
- [Microsoft Threat Intelligence: New Russia-affiliated actor Void Blizzard targets critical sectors for espionage](https://microsoft.com/en-us/security/blog/2025/05/27/new-russia-affiliated-actor-void-blizzard-targets-critical-sectors-for-espionage) — Microsoft Threat Intelligence, 2025-05-27
- [Microsoft Security Response Center: CVE-2026-42897 Security Advisory](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2026-42897) — Microsoft Security Response Center, 2026-07-14
- [Microsoft Exchange Team: Addressing the Exchange Server December 2026 Vulnerability CVE-2026-145693](https://techcommunity.microsoft.com/blog/exchange/addressing-the-exchange-server-december-2026-vulnerability-cve-2026-145693/4579588) — Microsoft Exchange Team, 2026-12-10
- [Proofpoint: TA488 Targets Zimbra Mailservers with Half-Click Exploits](https://www.proofpoint.com/us/blog/threat-insight/ta488-zcs-exploit) — Proofpoint, 2026-07-23
- [Proofpoint: Cleaning Out Inboxes: TA488 Comes for Outlook with Another Half-Click Exploit](https://www.proofpoint.com/us/blog/threat-insight/cleaning-out-inboxes-ta488-comes-outlook-another-half-click-exploit) — Proofpoint, 2026-07-29
- [Palo Alto Networks Unit 42: Russian Global Webmail Espionage](https://unit42.paloaltonetworks.com/russian-webmail-espionage/) — Palo Alto Networks Unit 42, 2026-07-23
- [The Record: Dutch intelligence unmasks previously unknown Russian hacking group 'Laundry Bear'](https://therecord.media/laundry-bear-void-blizzard-russia-hackers-netherlands) — The Record, 2025-05-27
- [CyberScoop: Russian national charged in connection with Void Blizzard espionage campaign](https://cyberscoop.com/russian-national-charged-void-blizzard-cyber-espionage/) — CyberScoop, 2026-06-11
- [The Jerusalem Post (Reuters): Alleged Russian cyber spy in Boston worked for Kaspersky, source, documents show](https://www.jpost.com/international/article-902609) — The Jerusalem Post (Reuters), 2026-07-15
- [RFE/RL: An Alleged Russian FSB Hacker Traveled To Thailand. Now He's Facing 10 Years In A US Prison.](https://www.rferl.org/a/russia-hacker-fsb-thailand-dutch-us-cyber-fraud/33805051.html) — RFE/RL, 2026-07-17
- [Yle News: Finnish spy agency issues new warning of Russian cyberattacks – this time via email servers](https://yle.fi/a/74-20237831) — Yle News, 2026-07-24
- [BleepingComputer: Russian hackers exploit Exchange OWA zero-day for long-term mailbox access](https://www.bleepingcomputer.com/news/security/russian-hackers-exploit-exchange-owa-zero-day-for-long-term-mailbox-access/) — BleepingComputer, 2026-07-29
