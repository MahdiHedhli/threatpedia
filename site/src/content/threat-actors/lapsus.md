---
name: "LAPSUS$"
aliases:
  - "DEV-0537"
  - "Strawberry Tempest"
affiliation: "Cybercriminal"
motivation: "Extortion / Data Theft"
status: unknown
country: "Unknown"
firstSeen: "2021"
lastSeen: "2022"
targetSectors:
  - "Technology"
  - "Telecommunications"
  - "Government"
  - "Media"
  - "Retail"
  - "Healthcare"
  - "Cryptocurrency"
targetGeographies:
  - "International"
  - "United Kingdom"
  - "South America"
tools:
  - "RedLine Stealer"
  - "Mimikatz"
  - "AD Explorer"
  - "ntdsutil"
mitreMappings:
  - techniqueId: "T1589.001"
    techniqueName: "Credentials"
    tactic: "Reconnaissance"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft says the group bought passwords and session tokens, and used the RedLine password stealer."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft says the group paid employees of targets or their suppliers for credentials and sign-in approval."
  - techniqueId: "T1621"
    techniqueName: "Multi-Factor Authentication Request Generation"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft describes repeated sign-in prompts sent to users until one was approved."
  - techniqueId: "T1552.001"
    techniqueName: "Credentials In Files"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft says the group searched code repositories and collaboration tools for exposed secrets."
  - techniqueId: "T1003.003"
    techniqueName: "NTDS"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft lists ntdsutil among the tools used after access."
  - techniqueId: "T1003.006"
    techniqueName: "DCSync"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft describes DCSync attacks used to gain higher privileges."
  - techniqueId: "T1087.002"
    techniqueName: "Domain Account"
    tactic: "Discovery"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft says the group used AD Explorer to list users and groups."
  - techniqueId: "T1485"
    techniqueName: "Data Destruction"
    tactic: "Impact"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft describes the deletion of cloud and on-premises systems, including VMware servers."
attributionConfidence: A1
attributionRationale: "The Cyber Safety Review Board, a U.S. government panel, described LAPSUS$ in 2023 as a loosely organized group that included teenagers. UK courts have sentenced two members, one of whom pleaded guilty in November 2026. Who uses the LAPSUS$ name in 2026 has not been established."
reviewStatus: "draft_ai"
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-12
tags:
  - "extortion"
  - "social-engineering"
  - "identity"
  - "mfa"
  - "sim-swapping"
  - "data-theft"
sources:
  - url: "https://dhs.gov/news/2023/08/10/cyber-safety-review-board-releases-report-activities-global-extortion-focused"
    publisher: "U.S. Department of Homeland Security"
    publisherType: government
    reliability: R1
    publicationDate: "2023-08-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2022/03/22/dev-0537-criminal-actor-targeting-organizations-for-data-exfiltration-and-destruction/"
    publisher: "Microsoft Security"
    publisherType: vendor
    reliability: R1
    publicationDate: "2022-03-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://industrialcyber.co/reports/csrb-reports-on-global-extortion-focused-lapsus-hacker-group-provides-list-of-recommendations/"
    publisher: "Industrial Cyber"
    publisherType: media
    reliability: R2
    publicationDate: "2023-08-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2023/12/british-lapsus-teen-members-sentenced.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2023-12-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.helpnetsecurity.com/2026/11/24/gta-vi-hacker-sentenced-seven-years-released-on-licence/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.occrp.org/en/news/uk-hacker-sentenced-to-seven-years-then-released"
    publisher: "OCCRP"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://levelblue.com/blogs/spiderlabs-blog/scattered-lapsuss-hunters-anatomy-of-a-federated-cybercriminal-brand"
    publisher: "LevelBlue"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-11-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.dataminr.com/resources/intel-brief/lapsus-group-returns-by-challenging-federal-law-enforcement/"
    publisher: "Dataminr"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securityscorecard.com/blog/the-teampcp-alliance-first-came-collaboration-then-betrayal/"
    publisher: "SecurityScorecard"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-27"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

LAPSUS$ was a loosely organized hacking and extortion group that broke into dozens of large organizations between late 2021 and late 2022. Some of its members were teenagers. It stole data and threatened to publish it, but Microsoft says it did not use ransomware.

The group relied on tricking people more than on technical skill. Its members called help desks, took over phone numbers, bought passwords, and paid employees to approve sign-ins. A U.S. government review in 2023 said its success exposed weak points in how companies check who is signing in.

In November 2026, a British man pleaded guilty to hacking Uber, Rockstar Games, and other companies as part of the group, and was sentenced to seven years.

Someone began using the LAPSUS$ name again in 2026 to sell and leak stolen data. The sources cited here do not establish that it is the same group.

## Notable Campaigns

### 2021-2022 — Telecoms and Technology Companies

Microsoft tracked the group first as DEV-0537 and later as Strawberry Tempest. It says the group started with targets in the United Kingdom and South America and then spread worldwide. UK police say hacks they investigated ran from August 2020 to September 2022. Reported targets include the telecoms companies BT and EE, the chipmaker Nvidia, the sign-in company Okta, Samsung, and the finance app Revolut.

### March 2022 — Microsoft

The group claimed to have taken Microsoft source code. Microsoft confirmed that one account had been compromised, which gave limited access. It said no customer code or data was involved.

### September 2022 — Uber and Rockstar Games

One member broke into Uber and then Rockstar Games. The member published 90 videos of the unreleased game Grand Theft Auto VI and threatened to release its source code. UK prosecutors said the Uber attack cost the company more than $2.8 million. The hacker was on bail at the time of the Rockstar attack.

### 2025-2026 — The Name Returns

In August 2025, a Telegram channel combined the names of Scattered Spider, LAPSUS$, and [ShinyHunters](/threat-actors/shinyhunters/). LevelBlue described it as a loose alliance that trades on the older names. It did not identify any original LAPSUS$ member in it.

In 2026, a leak site using the LAPSUS$ name published or offered data taken in attacks by [TeamPCP](/threat-actors/teampcp/). SecurityScorecard lists data from Checkmarx, internal GitHub code, and a claimed 4 TB from [Mercor](/incidents/mercor-litellm-supply-chain-breach-2026/). It gives DEV-0537 and Strawberry Tempest, Microsoft's names for the original group, as other names for this actor, but does not explain the link. On September 9, 2026, an account using the name "LAPSUS$ Group" announced a "Chapter II" and promised a new victim. Dataminr warns that several groups use the name and that this one should not be assumed to be the group from 2021.

## Technical Capabilities

**Phone numbers.** The group used SIM swapping, in which a phone company is tricked into moving a number to the attacker's SIM card. The attacker then receives the victim's calls and codes.

**Help desks and insiders.** Members called help desks and asked for password resets. They paid employees at targets and suppliers for passwords and sign-in approval. They also broke into staff members' personal email to reset work passwords.

**Sign-in prompts.** They sent repeated approval requests until someone accepted one.

**Inside the network.** They searched code repositories and chat tools for passwords, and used flaws in unpatched JIRA, GitLab, and Confluence servers. They then deleted systems and joined the victim's own crisis calls to watch the response.

**Defense.** Microsoft and the U.S. review board gave this advice, which still applies:

- Use phishing-resistant or passwordless sign-in. Stop using text messages and voice calls for codes.
- Tighten identity checks at the help desk, especially for privileged accounts.
- Check who is on incident calls, and keep a separate channel ready.
- Apply the same rules to suppliers.
- Phone companies should treat a SIM swap as a high-risk action and let customers lock their accounts.

## Attribution

The Cyber Safety Review Board, a U.S. government panel, reviewed the group in 2023. It described loosely organized hackers, some of them teenagers, and said that members' young age can limit what law enforcement can do.

Two young people were tried in the United Kingdom in 2023. One was judged unfit to stand trial. A jury found that he had carried out the hacks, and he received an indefinite hospital order. The other, who was 17 at sentencing in December 2023, received an 18-month youth rehabilitation order for fraud, computer misuse, and blackmail. A third suspected member was arrested in Brazil in October 2022.

The hospital order was lifted in January 2026 and the first case reopened. The man, now 21, pleaded guilty on November 16, 2026, to six offenses that included fraud and computer misuse. On November 23, Woolwich Crown Court sentenced him to seven years, after taking off two years for his time under the hospital order. He was released on license the same day.

## MITRE ATT&CK Profile

**Reconnaissance**: Bought and stolen passwords (T1589.001).

**Initial Access**: Valid accounts, some from paid insiders (T1078).

**Credential Access**: Repeated sign-in prompts (T1621), passwords found in files and code (T1552.001), the domain controller database (T1003.003), and DCSync (T1003.006).

**Discovery**: Lists of domain users and groups (T1087.002).

**Impact**: Deleted systems and data (T1485).

## Sources & References

- [U.S. Department of Homeland Security: Cyber Safety Review Board Releases Report on Activities of Global Extortion-Focused Hacker Group Lapsus$](https://dhs.gov/news/2023/08/10/cyber-safety-review-board-releases-report-activities-global-extortion-focused) — U.S. Department of Homeland Security, 2023-08-10
- [Microsoft Security: DEV-0537 criminal actor targeting organizations for data exfiltration and destruction](https://www.microsoft.com/en-us/security/blog/2022/03/22/dev-0537-criminal-actor-targeting-organizations-for-data-exfiltration-and-destruction/) — Microsoft Security, 2022-03-22
- [Industrial Cyber: CSRB reports on global extortion-focused Lapsus$ hacker group, provides list of recommendations](https://industrialcyber.co/reports/csrb-reports-on-global-extortion-focused-lapsus-hacker-group-provides-list-of-recommendations/) — Industrial Cyber, 2023-08-15
- [The Hacker News: British LAPSUS$ Teen Members Sentenced for High-Profile Attacks](https://thehackernews.com/2023/12/british-lapsus-teen-members-sentenced.html) — The Hacker News, 2023-12-24
- [Help Net Security: GTA 6 hacker sentenced to seven years and released the same day](https://www.helpnetsecurity.com/2026/11/24/gta-vi-hacker-sentenced-seven-years-released-on-licence/) — Help Net Security, 2026-11-24
- [OCCRP: UK Hacker Sentenced to Seven Years, Then Released](https://www.occrp.org/en/news/uk-hacker-sentenced-to-seven-years-then-released) — OCCRP, 2026-11-24
- [LevelBlue: Scattered LAPSUS$ Hunters: Anatomy of a Federated Cybercriminal Brand](https://levelblue.com/blogs/spiderlabs-blog/scattered-lapsuss-hunters-anatomy-of-a-federated-cybercriminal-brand) — LevelBlue, 2025-11-04
- [Dataminr: LAPSUS$ Group Returns by Challenging Federal Law Enforcement](https://www.dataminr.com/resources/intel-brief/lapsus-group-returns-by-challenging-federal-law-enforcement/) — Dataminr, 2026-09-10
- [SecurityScorecard: The TeamPCP Alliance: First Came Collaboration, Then Betrayal](https://securityscorecard.com/blog/the-teampcp-alliance-first-came-collaboration-then-betrayal/) — SecurityScorecard, 2026-10-27
