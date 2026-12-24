---
campaignId: "TP-CAMP-2026-0007"
title: "Iran-Linked Microsoft 365 Password-Spray Campaign Targeting the Middle East 2026"
startDate: 2026-03-03
endDate: 2026-03-31
ongoing: false
attackType: "Credential Access / Cloud Compromise"
severity: high
sector: "Government / Multi-Sector"
geography: "Middle East"
threatActor: "Unknown (Iran-nexus; similarities to Gray Sandstorm)"
attributionConfidence: A3
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-13
cves: []
relatedIncidents: []
tags:
  - "gray-sandstorm"
  - "iran"
  - "password-spray"
  - "microsoft-365"
  - "cloud"
  - "middle-east"
  - "credential-access"
sources:
  - url: "https://blog.checkpoint.com/research/iran-nexus-password-spray-campaign-targeting-cloud-environments-with-a-focus-on-the-middle-east"
    publisher: "Check Point Research"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-03-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cybersecuritydive.com/news/iran-cyberattack-missile-strikes-password-spraying/816333/"
    publisher: "Cybersecurity Dive"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://news.risky.biz/risky-bulletin-iranian-password-sprays-came-first-then-came-the-missiles/"
    publisher: "Risky Business Media"
    publisherType: media
    reliability: R3
    publicationDate: "2026-04-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/security-insider/threat-landscape/gray-sandstorm"
    publisher: "Microsoft Security"
    publisherType: vendor
    reliability: R2
    publicationDate: "2024-01-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/CSA/2024/241016.pdf"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2024-10-16"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1110.003"
    techniqueName: "Password Spraying"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Check Point documented three waves of password spraying against Microsoft 365 accounts at more than 300 organizations in Israel and over 25 in the UAE."
  - techniqueId: "T1090.003"
    techniqueName: "Multi-hop Proxy"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Check Point says the password guessing came from Tor exit nodes that were changed often to avoid blocking."
  - techniqueId: "T1078.004"
    techniqueName: "Cloud Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "Check Point describes the attackers logging in with valid credentials through commercial VPN addresses, but gives no number of breached accounts."
  - techniqueId: "T1114.002"
    techniqueName: "Remote Email Collection"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "Check Point says valid credentials were used to reach sensitive data such as personal email content."
---

## Executive Summary

In March 2026, attackers tried common passwords against Microsoft 365 accounts at more than 300 organizations in Israel and over 25 in the United Arab Emirates. Check Point Research recorded three waves, on March 3, 13 and 23. City and local governments were the main targets.

Check Point has moderate confidence that the attackers operate from Iran. It saw similarities to Gray Sandstorm, an Iranian group tracked by Microsoft, but did not name that group as responsible. It described the campaign as ongoing when it published on March 31. Searches on December 24, 2026 found no public report of later waves. The end date shown here is therefore the last day the activity was reported as active, not a confirmed end.

How many accounts were breached has not been disclosed.

*Corrected 2026-12-24: The title and text previously attributed this campaign to Gray Sandstorm outright, which goes further than Check Point does. The page also said a 2024 US government advisory blamed Iran's Revolutionary Guard. That advisory says only "Iranian cyber actors." The page is no longer marked as ongoing.*

## Technical Analysis

Password spraying tries a few common passwords against many accounts, so no single account sees enough failures to lock.

**Guessing.** Attempts came from Tor exit nodes, changed often to avoid blocking. They carried a browser label (User-Agent) for Internet Explorer 10: `Mozilla/5.0 (compatible; MSIE 10.0; Windows NT 6.1; Trident/6.0)`.

**Logging in.** With a working password, the attackers switched to Windscribe and NordVPN addresses that appear to be in Israel. A login from Israel may pass checks that block foreign locations. Check Point also noted commercial VPN nodes on the network AS35758, which it had seen in other recent activity tied to Iran.

**Taking data.** Check Point says the valid logins gave access to sensitive data such as personal email.

**Targets.** Besides municipalities, the campaign reached national government bodies and energy, transportation, technology, satellite, aviation and maritime organizations. A small number of targets were in Europe, the United States, the United Kingdom and Saudi Arabia.

**Purpose.** The waves came during the war that began on February 28, 2026. Check Point found some overlap between targeted cities and those hit by Iranian missiles that month. It assesses that the campaign was probably meant to support military operations and the assessment of bomb damage. Municipalities handle the response to missile strikes.

**Attribution.** Check Point relies on the choice of targets and on login records that resemble Gray Sandstorm's, including attack tools run through Tor. Microsoft's own profile of Gray Sandstorm, formerly DEV-0343, also describes large-scale password spraying through Tor. It says that group's traffic imitates the Firefox browser, which differs from what was seen here.

## Attack Chain

### Stage 1: Password guessing

Common passwords are tried across many Microsoft 365 accounts from changing Tor addresses.

### Stage 2: Login

Working passwords are used from commercial VPN addresses located in Israel.

### Stage 3: Data access

The attackers read data available to the account, including email.

## MITRE ATT&CK Mapping

- **T1110.003, Password Spraying:** Three waves against Microsoft 365 accounts.
- **T1090.003, Multi-hop Proxy:** Tor used for the guessing stage.
- **T1078.004, Cloud Accounts:** Logins with guessed passwords.
- **T1114.002, Remote Email Collection:** Access to mailbox contents.

## Timeline

### 2026-03-03 — First wave

Password spraying begins, days after the war started.

### 2026-03-13 — Second wave

A second round of attempts follows.

### 2026-03-23 — Third wave

The last wave Check Point dated.

### 2026-03-31 — Findings published

Check Point publishes its analysis and calls the campaign ongoing.

## Remediation & Mitigation

Check Point recommends that Microsoft 365 administrators:

- Require multi-factor authentication for every account, with stricter rules for administrators.
- Block Tor and other anonymizing networks through conditional access, and limit logins to expected countries. Location rules alone would not have stopped the VPN logins described above.
- Watch sign-in logs for one address failing against many accounts.
- Keep audit logs on and retained, so a successful login can be investigated.

Check Point published five addresses used for logins: 185.191.204[.]202 and 185.191.204[.]203 (Windscribe), and 169.150.227[.]3, 169.150.227[.]143 and 169.150.227[.]146 (NordVPN). These belong to shared commercial services, so use them for searching March 2026 logs, not as proof of an attack.

The October 2024 advisory from US, Canadian and Australian agencies covers the same technique by Iranian actors since October 2023. It recommends phishing-resistant multi-factor authentication, and reports that attackers also bombarded users with approval prompts. Users should deny any prompt they did not start.

## Sources & References

- [Check Point Research: Iran-nexus Password Spray Campaign Targeting Cloud Environments, with a Focus on the Middle East](https://blog.checkpoint.com/research/iran-nexus-password-spray-campaign-targeting-cloud-environments-with-a-focus-on-the-middle-east) — Check Point Research, 2026-03-31
- [Cybersecurity Dive: Iran-linked actors target Middle Eastern city governments to undermine missile-strike responses](https://www.cybersecuritydive.com/news/iran-cyberattack-missile-strikes-password-spraying/816333/) — Cybersecurity Dive, 2026-04-01
- [Risky Business Media: Iranian password sprays came first, then came the missiles](https://news.risky.biz/risky-bulletin-iranian-password-sprays-came-first-then-came-the-missiles/) — Risky Business Media, 2026-04-01
- [Microsoft Security: Threat Actor Gray Sandstorm](https://www.microsoft.com/en-us/security/security-insider/threat-landscape/gray-sandstorm) — Microsoft Security, 2024-01-25
- [FBI: Iranian Cyber Actors' Brute Force and Credential Access Activity Compromises Critical Infrastructure Organizations](https://www.ic3.gov/CSA/2024/241016.pdf) — FBI, 2024-10-16
