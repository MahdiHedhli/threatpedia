---
name: "APT29"
aliases:
  - "Cozy Bear"
  - "The Dukes"
  - "NOBELIUM"
  - "Midnight Blizzard"
  - "IRON RITUAL"
  - "UNC2452"
  - "Dark Halo"
  - "CozyDuke"
affiliation: "Russia (SVR - Foreign Intelligence Service)"
motivation: "Espionage"
status: active
country: "Russia"
firstSeen: "2008"
lastSeen: "2026"
targetSectors:
  - "Government"
  - "Diplomatic"
  - "Think Tanks"
  - "Technology"
  - "Defense"
  - "Healthcare"
  - "Hospitality"
targetGeographies:
  - "United States"
  - "Europe"
  - "Ukraine"
  - "Global"
tools:
  - "SUNBURST"
  - "SUNSPOT"
  - "TEARDROP"
  - "SeaDaddy"
  - "WellMess"
  - "WellMail"
  - "EnvyScout"
  - "FoggyWeb"
  - "MagicWeb"
  - "WINELOADER"
  - "GRAPELOADER"
  - "CornFlake"
  - "ChocoShell"
  - "Cobalt Strike"
mitreMappings:
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records first access to some victims through a trojanized SolarWinds Orion update."
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft describes emails carrying Remote Desktop configuration files in October 2024."
  - techniqueId: "T1566.002"
    techniqueName: "Spearphishing Link"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Check Point describes emails with links to a malicious archive, sent to European diplomats in 2025."
  - techniqueId: "T1110.003"
    techniqueName: "Password Spraying"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft says a password spray compromised a legacy test account in November 2023."
  - techniqueId: "T1078.004"
    techniqueName: "Cloud Accounts"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records use of a compromised Microsoft 365 administrator account to create a new service principal."
  - techniqueId: "T1098.001"
    techniqueName: "Additional Cloud Credentials"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records credentials added to OAuth applications and service principals."
  - techniqueId: "T1556.007"
    techniqueName: "Hybrid Identity"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records a malicious DLL loaded into the AD FS process, and Microsoft describes this as MagicWeb."
  - techniqueId: "T1484.002"
    techniqueName: "Trust Modification"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records a domain federation trust changed to accept tokens signed with the group's own certificate."
  - techniqueId: "T1606.002"
    techniqueName: "SAML Tokens"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records tokens created with compromised SAML signing certificates."
  - techniqueId: "T1114.002"
    techniqueName: "Remote Email Collection"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records email taken from cloud mailboxes and Exchange servers."
  - techniqueId: "T1090.002"
    techniqueName: "External Proxy"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records compromised home devices used as proxies."
attributionConfidence: A1
attributionRationale: "In April 2021 the United States formally named Russia's SVR, also known as APT 29, Cozy Bear, and The Dukes, as responsible for the SolarWinds campaign, with high confidence. A joint advisory of October 2024 repeats the link between the SVR and these names."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: 2026-04-16
tags:
  - "nation-state"
  - "russia"
  - "svr"
  - "espionage"
  - "apt29"
  - "cozy-bear"
  - "midnight-blizzard"
  - "solarwinds"
sources:
  - url: "https://bidenwhitehouse.archives.gov/briefing-room/statements-releases/2021/04/15/fact-sheet-imposing-costs-for-harmful-foreign-activities-by-the-russian-government"
    publisher: "The White House"
    publisherType: government
    reliability: R1
    publicationDate: "2021-04-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/CSA/2024/241010.pdf"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2024-10-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ncsc.gov.uk/news/advisory-apt29-targets-covid-19-vaccine-development"
    publisher: "UK NCSC"
    publisherType: government
    reliability: R1
    publicationDate: "2020-07-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G0016/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.solarwinds.com/blog/an-investigative-update-of-the-cyberattack"
    publisher: "SolarWinds"
    publisherType: vendor
    reliability: R1
    publicationDate: "2021-05-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.darkreading.com/attacks-breaches/white-house-says-100-private-sector-orgs-hit-in-solarwinds-campaign/d/d-id/1340186"
    publisher: "Dark Reading"
    publisherType: media
    reliability: R2
    publicationDate: "2021-02-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.crowdstrike.com/en-us/blog/bears-midst-intrusion-democratic-national-committee/"
    publisher: "CrowdStrike"
    publisherType: vendor
    reliability: R1
    publicationDate: "2020-06-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2021/05/27/new-sophisticated-email-based-attack-from-nobelium/"
    publisher: "Microsoft Security"
    publisherType: vendor
    reliability: R1
    publicationDate: "2021-05-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/security/blog/2022/08/24/magicweb-nobeliums-post-compromise-trick-to-authenticate-as-anyone/"
    publisher: "Microsoft Security"
    publisherType: vendor
    reliability: R1
    publicationDate: "2022-08-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://msrc.microsoft.com/blog/2024/01/microsoft-actions-following-attack-by-nation-state-actor-midnight-blizzard/"
    publisher: "Microsoft Security Response Center"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-01-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cnbc.com/2024/03/08/microsoft-says-russian-hacking-group-is-still-trying-to-crack-its-systems.html"
    publisher: "CNBC"
    publisherType: media
    reliability: R2
    publicationDate: "2024-03-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://microsoft.com/en-us/security/blog/2024/10/29/midnight-blizzard-conducts-large-scale-spear-phishing-campaign-using-rdp-files"
    publisher: "Microsoft Security"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-10-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://research.checkpoint.com/2025/apt29-phishing-campaign/"
    publisher: "Check Point"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-04-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://aws.amazon.com/blogs/security/amazon-disrupts-watering-hole-campaign-by-russias-apt29"
    publisher: "Amazon Web Services"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-08-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2026/07/31/captivecrunch-midnight-blizzard-targets-travelers-worldwide-for-malware-delivery-and-credential-theft/"
    publisher: "Microsoft Security"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/anthropic-russia-hackers-claude"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sekoia.com/blog/poisoned-source-apt29-watering-holes-targets-mobile-devices-with-n-day-exploits"
    publisher: "Sekoia"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://helpnetsecurity.com/2026/11/04/apt29-watering-hole-mobile-devices-n-day-exploits"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-04"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

APT29, also known as Cozy Bear, The Dukes, and Midnight Blizzard, is a cyber-espionage group run by Russia's Foreign Intelligence Service (SVR). It has been active since at least 2008. It mainly targets governments, diplomats, think tanks, and technology companies in Europe and North America.

The group is best known for the SolarWinds supply chain attack of 2020. Since then it has concentrated on cloud accounts, especially Microsoft 365. It steals passwords and login tokens, or tricks people into approving a sign-in.

APT29 was very active in 2026. Microsoft described attacks on travelers through hotel Wi-Fi, and Sekoia reported hacked websites that attacked outdated iPhones and Android phones.

## Notable Campaigns

### 2015-2016 — Democratic National Committee

CrowdStrike dated the group's intrusion at the DNC back to the summer of 2015. The group used the SeaDaddy implant and a PowerShell backdoor. A second Russian group, Fancy Bear, broke in separately, and CrowdStrike saw no sign that the two worked together.

### 2020 — COVID-19 Vaccine Research

In July 2020, UK, Canadian, and U.S. agencies said APT29 had targeted organizations working on COVID-19 vaccines in the three countries, using the WellMess and WellMail malware.

### 2020 — SolarWinds

The group hid the SUNBURST backdoor in updates of SolarWinds Orion released between March and June 2020. SolarWinds said up to 18,000 customers could have been vulnerable, based on downloads, and that fewer than 100 were actually hacked through SUNBURST. The White House counted nine federal agencies and 100 private organizations compromised in the wider campaign.

### 2021 — USAID Phishing

In May 2021, the group sent emails through the mailing service Constant Contact that posed as alerts from the U.S. Agency for International Development. Microsoft counted about 3,000 targeted accounts at more than 150 organizations.

### 2023-2024 — Microsoft Corporate Email

Starting in late November 2023, the group guessed its way into an old Microsoft test account by password spraying, then read some corporate email, including that of senior leaders and of cybersecurity and legal staff. Microsoft detected the intrusion on January 12, 2024. In March 2024, Microsoft said the group had used stolen information to reach some source code repositories and internal systems.

### 2024-2025 — Diplomats and Device Code Phishing

In October 2024, the group emailed Remote Desktop files to thousands of people at more than 100 organizations. Opening the file connected the victim's computer to a server the group controlled. From January 2025, fake wine-tasting invitations carried the GRAPELOADER malware to European diplomats. In August 2025, Amazon disrupted hacked websites that sent about 10 percent of visitors to pages that tricked them into approving the attackers' Microsoft sign-in. In July 2026, Microsoft assessed that [Storm-2372](/threat-actors/storm-2372/), known for device code phishing since August 2024, is an initial access sub-cluster of APT29.

### 2026 — Hotel Wi-Fi (CaptiveCrunch)

Microsoft said a sub-cluster it calls Storm-2945 had tampered with guest Wi-Fi at hotels and conference centers since early May 2026. Travelers saw fake update prompts or Microsoft sign-in pages. The malware included the CornFlake remote access tool and the ChocoShell password stealer. In September 2026, Anthropic said it had found related activity, aligned with the same group, in which the operators misused its Claude models.

### August-October 2026 — Mobile Watering Holes

Sekoia assessed with moderate to high confidence that APT29, or a subgroup, hacked websites and a Ukrainian web analytics service, Plerdy, to attack visitors' phones. The Plerdy script carried malicious code from August 27 to September 3, 2026. The attacks needed no click and worked against iOS 16.7, iOS 18.5, and several Chrome versions on Android. Every flaw used had already been patched.

## Technical Capabilities

**Cloud sign-in abuse.** The group has added its own credentials to cloud applications, changed federation settings, and forged SAML tokens. **FoggyWeb** stole signing certificates from Active Directory Federation Services (AD FS) servers. **MagicWeb** let the group sign in as any user. Both need administrator access to the AD FS server first.

**Known flaws.** The October 2024 joint advisory lists exploitation of Zimbra (CVE-2022-27924) and JetBrains TeamCity (CVE-2023-42793).

**Hiding.** The advisory says the group relies heavily on Tor, and on proxies that run through mobile and home internet connections.

**Defense.** These steps answer the methods described above:

- Block the Microsoft device code sign-in flow where it isn't needed.
- Require phishing-resistant multifactor authentication, and remove old test accounts and tenants.
- Restrict outbound Remote Desktop connections.
- Audit cloud applications, service principals, and AD FS servers for unexpected credentials or files.
- Keep phones and browsers up to date.
- Treat hotel and conference Wi-Fi as untrusted, and never install an update offered by a Wi-Fi login page.

## Attribution

On April 15, 2021, the United States formally named the SVR as the actor behind the SolarWinds campaign and said its intelligence agencies had high confidence in that finding. In 2020, the UK and Canada had assessed that APT29 was almost certainly part of the Russian intelligence services. A joint advisory in October 2024 used the names APT29, Midnight Blizzard, Cozy Bear, and the Dukes for SVR actors.

Not every campaign carries the same certainty. The 2026 mobile attacks are Sekoia's assessment, and Microsoft assesses that Storm-2945 is a sub-cluster of the group.

## MITRE ATT&CK Profile

**Initial Access**: Supply chain compromise (T1195.002) and phishing with attachments (T1566.001) or links (T1566.002).

**Credential Access**: Password spraying (T1110.003) and forged SAML tokens (T1606.002).

**Persistence**: Compromised cloud accounts (T1078.004), extra cloud credentials (T1098.001), and tampered AD FS servers (T1556.007).

**Defense Impairment**: Changed federation trust (T1484.002).

**Collection**: Email taken from cloud and Exchange mailboxes (T1114.002).

**Command and Control**: Proxies on compromised home devices (T1090.002).

## Sources & References

- [The White House: FACT SHEET: Imposing Costs for Harmful Foreign Activities by the Russian Government](https://bidenwhitehouse.archives.gov/briefing-room/statements-releases/2021/04/15/fact-sheet-imposing-costs-for-harmful-foreign-activities-by-the-russian-government) — The White House, 2021-04-15
- [FBI: Update on SVR Cyber Operations and Vulnerability Exploitation](https://www.ic3.gov/CSA/2024/241010.pdf) — FBI, 2024-10-10
- [UK NCSC: Advisory: APT29 targets COVID-19 vaccine development](https://www.ncsc.gov.uk/news/advisory-apt29-targets-covid-19-vaccine-development) — UK NCSC, 2020-07-16
- [MITRE ATT&CK: APT29](https://attack.mitre.org/groups/G0016/) — MITRE ATT&CK, 2026-07-31
- [SolarWinds: An Investigative Update of the Cyberattack](https://www.solarwinds.com/blog/an-investigative-update-of-the-cyberattack) — SolarWinds, 2021-05-07
- [Dark Reading: White House Says 100 Private Sector Orgs Hit in SolarWinds Campaign](https://www.darkreading.com/attacks-breaches/white-house-says-100-private-sector-orgs-hit-in-solarwinds-campaign/d/d-id/1340186) — Dark Reading, 2021-02-18
- [CrowdStrike: CrowdStrike's work with the Democratic National Committee: Setting the record straight](https://www.crowdstrike.com/en-us/blog/bears-midst-intrusion-democratic-national-committee/) — CrowdStrike, 2020-06-04
- [Microsoft Security: New sophisticated email-based attack from NOBELIUM](https://www.microsoft.com/en-us/security/blog/2021/05/27/new-sophisticated-email-based-attack-from-nobelium/) — Microsoft Security, 2021-05-27
- [Microsoft Security: MagicWeb: NOBELIUM's post-compromise trick to authenticate as anyone](https://www.microsoft.com/security/blog/2022/08/24/magicweb-nobeliums-post-compromise-trick-to-authenticate-as-anyone/) — Microsoft Security, 2022-08-24
- [Microsoft Security Response Center: Microsoft Actions Following Attack by Nation State Actor Midnight Blizzard](https://msrc.microsoft.com/blog/2024/01/microsoft-actions-following-attack-by-nation-state-actor-midnight-blizzard/) — Microsoft Security Response Center, 2024-01-19
- [CNBC: Microsoft says Russian hacking group is still trying to crack its systems](https://www.cnbc.com/2024/03/08/microsoft-says-russian-hacking-group-is-still-trying-to-crack-its-systems.html) — CNBC, 2024-03-08
- [Microsoft Security: Midnight Blizzard conducts large-scale spear-phishing campaign using RDP files](https://microsoft.com/en-us/security/blog/2024/10/29/midnight-blizzard-conducts-large-scale-spear-phishing-campaign-using-rdp-files) — Microsoft Security, 2024-10-29
- [Check Point: Renewed APT29 Phishing Campaign Against European Diplomats](https://research.checkpoint.com/2025/apt29-phishing-campaign/) — Check Point, 2025-04-15
- [Amazon Web Services: Amazon disrupts watering hole campaign by Russia's APT29](https://aws.amazon.com/blogs/security/amazon-disrupts-watering-hole-campaign-by-russias-apt29) — Amazon Web Services, 2025-08-29
- [Microsoft Security: CaptiveCrunch: Midnight Blizzard targets travelers worldwide for malware delivery and credential theft](https://www.microsoft.com/en-us/security/blog/2026/07/31/captivecrunch-midnight-blizzard-targets-travelers-worldwide-for-malware-delivery-and-credential-theft/) — Microsoft Security, 2026-07-31
- [The Record: Anthropic caught Russia-linked spies using Claude in hacking operations](https://therecord.media/anthropic-russia-hackers-claude) — The Record, 2026-09-11
- [Sekoia: Poisoned Source: APT29 watering holes target mobile devices with n-day exploits](https://www.sekoia.com/blog/poisoned-source-apt29-watering-holes-targets-mobile-devices-with-n-day-exploits) — Sekoia, 2026-11-04
- [Help Net Security: Russian hackers target iOS and Android users with n-day exploits](https://helpnetsecurity.com/2026/11/04/apt29-watering-hole-mobile-devices-n-day-exploits) — Help Net Security, 2026-11-04
