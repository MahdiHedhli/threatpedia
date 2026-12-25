---
name: "Star Blizzard"
aliases:
  - "COLDRIVER"
  - "SEABORGIUM"
  - "Callisto Group"
  - "Callisto"
  - "TA446"
  - "TAG-53"
  - "BlueCharlie"
  - "UNC4057"
  - "COLD RELIC"
  - "Gossamer Bear"
  - "Blue Callisto"
  - "UAC-0036"
  - "DancingSalome"
affiliation: "Russian Federal Security Service (FSB), Center 18"
motivation: "Espionage / Political Interference"
status: active
country: "Russia"
firstSeen: "2015"
lastSeen: "2026"
targetSectors:
  - "Government"
  - "Defense"
  - "Think Tanks"
  - "Non-Governmental Organizations"
  - "Academia"
  - "Media"
  - "Energy"
  - "Financial Services"
targetGeographies:
  - "United Kingdom"
  - "United States"
  - "Ukraine"
  - "NATO member countries"
tools:
  - "EvilGinx"
  - "SPICA"
  - "LOSTKEYS"
  - "NOROBOT (BAITSWITCH)"
  - "CosmicPulse (YESROBOT)"
  - "MAYBEROBOT (SIMPLEFIX)"
  - "DarkSword"
attributionConfidence: A1
attributionRationale: "The UK's National Cyber Security Centre and its Five Eyes partners assessed in December 2023 that Star Blizzard is almost certainly subordinate to Center 18 of Russia's FSB. The U.S. Justice Department has alleged that the group is an operational unit within that center, and charged two men in 2023."
reviewStatus: draft_ai
generatedBy: new-threat-intel
generatedDate: 2026-12-24
tags:
  - "russia"
  - "fsb"
  - "espionage"
  - "spear-phishing"
  - "coldriver"
  - "callisto"
  - "redflick"
  - "cosmicpulse"
  - "credential-theft"
  - "civil-society"
sources:
  - url: "https://www.ic3.gov/CSA/2023/231208.pdf"
    publisher: "UK NCSC and Five Eyes partners"
    publisherType: government
    reliability: R1
    publicationDate: "2023-12-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.gov.uk/government/news/uk-exposes-attempted-russian-cyber-interference-in-politics-and-democratic-processes"
    publisher: "UK Government"
    publisherType: government
    reliability: R1
    publicationDate: "2023-12-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/archives/opa/pr/justice-department-disrupts-russian-intelligence-spear-phishing-efforts"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2024-10-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://microsoft.com/en-us/security/blog/2026/09/29/star-blizzard-refines-phishing-and-malware-delivery-with-the-redflick-technique/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2025/01/16/new-star-blizzard-spear-phishing-campaign-targets-whatsapp-accounts/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-01-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/coldriver-steal-documents-western-targets-ngos"
    publisher: "Google Cloud"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-05-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/new-malware-russia-coldriver/"
    publisher: "Google Cloud"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-10-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.crowdstrike.com/en-us/adversaries/gossamer-bear/"
    publisher: "CrowdStrike"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/03/ta446-deploys-leaked-darksword-ios.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/russian-apt-poses-as-employee-of-hacked-firm-to-breach-another-us-organization/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://helpnetsecurity.com/2026/11/19/russian-spies-impersonation-cloud-breach"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-19"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1589"
    techniqueName: "Gather Victim Identity Information"
    tactic: "Reconnaissance"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The December 2023 joint advisory maps the group's research on targets and their contacts to this technique."
  - techniqueId: "T1585.002"
    techniqueName: "Email Accounts"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory describes webmail accounts opened in the names of people the target knows."
  - techniqueId: "T1583.001"
    techniqueName: "Domains"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory describes look-alike domains; the Justice Department seized 41 domains in October 2024."
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft describes password-protected RAR and ZIP archives sent after a target replies."
  - techniqueId: "T1566.002"
    techniqueName: "Spearphishing Link"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory describes links to documents or sites that lead to credential-harvesting pages."
  - techniqueId: "T1566.003"
    techniqueName: "Spearphishing via Service"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google's November 2026 findings, as reported by SecurityWeek, describe phishing links sent through a secure messaging app."
  - techniqueId: "T1204.004"
    techniqueName: "Malicious Copy and Paste"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google describes a fake CAPTCHA that has the visitor paste and run PowerShell to install LOSTKEYS."
  - techniqueId: "T1053.005"
    techniqueName: "Scheduled Task"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft says RedFlick sets up scheduled tasks that fetch and run the CosmicPulse downloader."
  - techniqueId: "T1218.002"
    techniqueName: "Control Panel"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft says a task uses control.exe to load the CosmicPulse downloader disguised as a Control Panel applet."
  - techniqueId: "T1539"
    techniqueName: "Steal Web Session Cookie"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory says EvilGinx is used to collect session cookies and get past two-factor authentication."
  - techniqueId: "T1621"
    techniqueName: "Multi-Factor Authentication Request Generation"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Help Net Security, citing Google, describes repeated push requests until an administrator approved one."
  - techniqueId: "T1098.005"
    techniqueName: "Device Registration"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "SecurityWeek, citing Google, says the group registered its own multifactor devices at both U.S. victims."
  - techniqueId: "T1114.003"
    techniqueName: "Email Forwarding Rule"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory describes forwarding rules set up in compromised mailboxes."
  - techniqueId: "T1530"
    techniqueName: "Data from Cloud Storage"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "SecurityWeek, citing Google, says the first U.S. victim's whole cloud drive was downloaded."
---

## Executive Summary

Star Blizzard is a Russian espionage group that steals email, documents, and passwords from people whose views on Russia or Ukraine interest Moscow. The United Kingdom, the United States, and three allies assess that it almost certainly answers to Center 18 of the Federal Security Service (FSB). Its best-known method is patient impersonation: it poses as a colleague or a public figure, builds trust by email, and then sends a link to a fake sign-in page.

The group has changed a good deal since 2024, when U.S. authorities and Microsoft took down more than a hundred of its domains. It has added several families of custom malware. In 2026 it also moved from small, tailored approaches to large phishing campaigns. Microsoft counted at least 13 of these between January and August 2026 and said the activity affected more than 100 organizations, mainly in the United States and the United Kingdom.

In November 2026, Google described a different line of work: the group broke into one U.S. organization's cloud tenant, then posed as one of its employees to enter a second.

## Notable Campaigns

### 2015 to 2023: UK politics

The UK government said in December 2023 that the group had targeted members of Parliament from several parties from at least 2015. It also tied the group to two leaks: UK-US trade documents released before the 2019 general election, and documents from the Institute for Statecraft, a think tank hacked in 2018. An account belonging to the institute's founder was compromised from December 2021.

### 2019 to 2023: Academia, defense, and energy

An advisory by the UK, U.S., Australian, Canadian, and New Zealand agencies dates the group's worldwide phishing to 2019. Early targets were universities, defense, government, non-governmental organizations (NGOs), and think tanks. Defense industry sites and U.S. Department of Energy facilities were added in 2022.

### October 2024: Domain seizures

The Justice Department seized 41 domains and Microsoft filed a civil action to restrain 66 more. Microsoft said the group had gone after more than 30 civil society organizations between January 2023 and August 2024. By January 2025 the two had taken down more than 180 sites, but Microsoft noted that the group had moved to new domains.

### November 2024: WhatsApp accounts

Emails that appeared to come from a U.S. government official offered a deliberately broken QR code for a WhatsApp group. People who wrote back received a link to a second code, which linked their WhatsApp account to a device the attackers controlled. Microsoft said the campaign seemed to end that month.

### 2025: LOSTKEYS and the "ROBOT" malware

Google saw the file stealer LOSTKEYS in January, March, and April 2025. The group dropped it after Google published its findings on May 7. New malware was in use five days later.

### January to August 2026: RedFlick

Microsoft gave the name RedFlick to a delivery method that needs a single action from the victim, where earlier ones needed several. The first campaigns went to users of the Ukrainian email service Ukr.net. From March the group also wrote to NGOs, think tanks, governments, and financial institutions that support Ukraine. A campaign in August was aimed at staff of an international financial organization.

### March 2026: iPhone exploit kit

Proofpoint attributed to the group, with high confidence, emails of March 26 that spoofed the Atlantic Council, a U.S. think tank. The Hacker News reported that a domain used by the group served parts of DarkSword, a leaked iOS exploit kit. Proofpoint did not know whether any phone was compromised and said the messages to its customers were blocked.

### Late 2025 to 2026: Two linked U.S. cloud breaches

According to Google's findings, as reported by SecurityWeek and Help Net Security, the group used a stolen super administrator account to enter a U.S. organization in late 2025. It stayed for several months, copied the entire cloud drive, and exported employee lists. It later posed as one of that organization's employees on a messaging app to phish someone at a second U.S. organization.

## Technical Capabilities

**Credential phishing.** The group researches its targets, creates webmail accounts in the names of people they know, and often writes to personal addresses, which have fewer protections than work accounts. The joint advisory says it uses EvilGinx, a tool that sits between the victim and the real service, to capture passwords and session cookies. A stolen cookie lets the attacker in without a second factor. Forwarding rules then keep copies of new mail coming.

**RedFlick.** The first email usually carries no attachment. A target who replies receives a password-protected archive, with the password shown as a picture. A shortcut file inside, disguised as a PDF, opens a decoy document and fetches an installer. The installer creates scheduled tasks, and one of them loads a downloader that poses as a Windows Control Panel item. Microsoft assesses with high confidence that the group sent these emails from websites it had compromised.

**CosmicPulse.** This is a backdoor written in Python. Microsoft says it is the malware known publicly as YESROBOT, and that its downloader is NOROBOT or BAITSWITCH. The accounts from Google and Microsoft differ here. Google wrote in October 2025 that YESROBOT was a stopgap seen only twice, in late May 2025, before a PowerShell backdoor, MAYBEROBOT, replaced it. Microsoft describes CosmicPulse in use through the 2026 campaigns.

**Older malware.** SPICA, seen in 2024, and LOSTKEYS were kept for selected targets whose documents the group wanted. LOSTKEYS was installed through a fake CAPTCHA that told the visitor to paste and run a command, a trick known as ClickFix.

**Cloud intrusion.** At the first U.S. victim, the attackers signed in through a residential proxy near the victim and sent push requests until an administrator approved one. They added their own passkeys, backup codes, and multifactor devices, and altered alerts to hide their tracks. In at least one case a password reset did not remove them, because hijacked sessions were left open.

**Defense.** Useful steps drawn from this record include:

- Confirm unexpected contacts through a phone number or address you already hold, even when the message seems to come from someone you know.
- Use phishing-resistant sign-in, such as security keys, for administrators and for staff likely to be targeted.
- After a compromise, revoke all sessions and remove unknown passkeys, backup codes, and devices. A password change alone is not enough.
- Review mail forwarding rules and bulk exports from cloud storage.
- Limit outbound SSH where it is not needed, and look for new scheduled tasks created by installers. Microsoft has published hunting queries and indicators for RedFlick.

## Attribution

The strongest statement comes from governments. On December 7, 2023, the UK's National Cyber Security Centre and partner agencies in the United States, Australia, Canada, and New Zealand assessed that the group is almost certainly subordinate to FSB Center 18.

The same day, the UK sanctioned two men it called members of the group: Ruslan Aleksandrovich Peretyatko, described as an FSB officer, and Andrey Stanislavovich Korinets. The United States unsealed an indictment against both, alleging a hacking campaign on behalf of the Russian government. The charges are allegations and have not been tested in court. In 2024 a U.S. affidavit described the Callisto Group as an operational unit within Center 18.

The names in use overlap closely. The joint advisory lists SEABORGIUM, Callisto Group, TA446, COLDRIVER, TAG-53, and BlueCharlie. Google also used UNC4057 and, by November 2026, COLD RELIC, which reports on its findings equate with Star Blizzard. CrowdStrike calls the group Gossamer Bear and lists Star Blizzard, COLDRIVER, Blue Callisto, UAC-0036, and DancingSalome among its other names. It ties the group to the FSB with moderate confidence and thinks that part of the work is probably run from the Komi Republic in northwest Russia.

[Turla](/threat-actors/turla/) is a separate FSB group. The U.S. government places it in Center 16.

## MITRE ATT&CK Profile

**Reconnaissance and Resource Development:** Research on targets (T1589), webmail accounts in borrowed names (T1585.002), and look-alike domains (T1583.001).

**Initial Access:** Attachments (T1566.001), links (T1566.002), and messaging apps (T1566.003).

**Execution and Stealth:** Commands pasted by the victim (T1204.004), scheduled tasks (T1053.005), and a fake Control Panel item (T1218.002).

**Credential Access:** Stolen session cookies (T1539) and repeated push requests (T1621).

**Persistence:** Attacker-controlled multifactor devices (T1098.005).

**Collection:** Mail forwarding rules (T1114.003) and bulk copying of cloud drives (T1530).

## Sources & References

- [UK NCSC and Five Eyes partners: Russian FSB cyber actor Star Blizzard continues worldwide spear-phishing campaigns](https://www.ic3.gov/CSA/2023/231208.pdf) — UK NCSC and Five Eyes partners, 2023-12-07
- [UK Government: UK exposes attempted Russian cyber interference in politics and democratic processes](https://www.gov.uk/government/news/uk-exposes-attempted-russian-cyber-interference-in-politics-and-democratic-processes) — UK Government, 2023-12-07
- [U.S. Department of Justice: Justice Department Disrupts Russian Intelligence Spear-Phishing Efforts](https://www.justice.gov/archives/opa/pr/justice-department-disrupts-russian-intelligence-spear-phishing-efforts) — U.S. Department of Justice, 2024-10-03
- [Microsoft: Star Blizzard refines phishing and malware delivery with the RedFlick technique](https://microsoft.com/en-us/security/blog/2026/09/29/star-blizzard-refines-phishing-and-malware-delivery-with-the-redflick-technique/) — Microsoft, 2026-09-29
- [Microsoft: New Star Blizzard spear-phishing campaign targets WhatsApp accounts](https://www.microsoft.com/en-us/security/blog/2025/01/16/new-star-blizzard-spear-phishing-campaign-targets-whatsapp-accounts/) — Microsoft, 2025-01-16
- [Google Cloud: COLDRIVER Using New Malware To Steal Documents From Western Targets and NGOs](https://cloud.google.com/blog/topics/threat-intelligence/coldriver-steal-documents-western-targets-ngos) — Google Cloud, 2025-05-07
- [Google Cloud: To Be (A Robot) or Not to Be: New Malware Attributed to Russia State-Sponsored COLDRIVER](https://cloud.google.com/blog/topics/threat-intelligence/new-malware-russia-coldriver/) — Google Cloud, 2025-10-20
- [CrowdStrike: Gossamer Bear Adversary Profile](https://www.crowdstrike.com/en-us/adversaries/gossamer-bear/) — CrowdStrike, 2026-12-15
- [The Hacker News: TA446 Deploys DarkSword iOS Exploit Kit in Targeted Spear-Phishing Campaign](https://thehackernews.com/2026/03/ta446-deploys-leaked-darksword-ios.html) — The Hacker News, 2026-03-28
- [SecurityWeek: Russian APT Poses as Employee of Hacked Firm to Breach Another US Organization](https://www.securityweek.com/russian-apt-poses-as-employee-of-hacked-firm-to-breach-another-us-organization/) — SecurityWeek, 2026-11-18
- [Help Net Security: Russian spies turn one cloud breach into a stepping stone for the next](https://helpnetsecurity.com/2026/11/19/russian-spies-impersonation-cloud-breach) — Help Net Security, 2026-11-19
