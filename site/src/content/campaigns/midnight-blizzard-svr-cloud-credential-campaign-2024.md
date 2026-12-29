---
campaignId: "TP-CAMP-2024-0002"
title: "Midnight Blizzard SVR Cloud Credential and Spear-Phishing Campaign 2024"
startDate: 2023-05-01
endDate: 2024-10-29
ongoing: false
attackType: "Credential Theft / Cloud Access / Spear-Phishing"
severity: critical
sector: "Government / Technology"
geography: "Global"
threatActor: "Midnight Blizzard"
attributionConfidence: A1
reviewStatus: "draft_ai"
confidenceGrade: A
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-07
cves: []
relatedIncidents: []
tags:
  - "midnight-blizzard"
  - "apt29"
  - "svr"
  - "russia"
  - "spear-phishing"
  - "credential-theft"
  - "cloud"
  - "state-sponsored"
  - "password-spraying"
sources:
  - url: "https://www.ic3.gov/CSA/2024/240226.pdf"
    publisher: "UK NCSC"
    publisherType: government
    reliability: R1
    publicationDate: "2024-02-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://content.govdelivery.com/accounts/USDHSCISA/bulletins/395cf9c"
    publisher: "CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2024-04-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://msrc.microsoft.com/blog/2024/01/microsoft-actions-following-attack-by-nation-state-actor-midnight-blizzard/"
    publisher: "Microsoft Security Response Center"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-01-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2024/01/25/midnight-blizzard-guidance-for-responders-on-nation-state-attack"
    publisher: "Microsoft Security"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-01-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://microsoft.com/en-us/security/blog/2024/10/29/midnight-blizzard-conducts-large-scale-spear-phishing-campaign-using-rdp-files"
    publisher: "Microsoft Security"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-10-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/hpe-says-russian-government-hackers-had-access-to-emails-for-6-months/amp/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2024-01-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cnbc.com/2024/03/08/microsoft-says-russian-hacking-group-is-still-trying-to-crack-its-systems.html"
    publisher: "CNBC"
    publisherType: media
    reliability: R2
    publicationDate: "2024-03-08"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1110.003"
    techniqueName: "Password Spraying"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft and the February 2024 joint advisory describe password spraying against test and service accounts."
  - techniqueId: "T1078.004"
    techniqueName: "Cloud Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The joint advisory describes access through service accounts and the unused accounts of former staff."
  - techniqueId: "T1528"
    techniqueName: "Steal Application Access Token"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The joint advisory says the actors used tokens to enter accounts without a password."
  - techniqueId: "T1621"
    techniqueName: "Multi-Factor Authentication Request Generation"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The joint advisory describes repeated sign-in prompts sent until the victim accepts one."
  - techniqueId: "T1098.005"
    techniqueName: "Device Registration"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The joint advisory describes actors registering their own device on the victim's cloud tenant."
  - techniqueId: "T1114.002"
    techniqueName: "Remote Email Collection"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft says the actors gave their applications a role that opens Exchange Online mailboxes."
  - techniqueId: "T1090.002"
    techniqueName: "External Proxy"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The joint advisory maps the group's use of residential proxies to this technique."
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft describes Remote Desktop files attached to emails from October 22, 2024."
---

## Executive Summary

Midnight Blizzard, also called [APT29](/threat-actors/apt29/), is a hacking group that the United States, the United Kingdom, and their partners tie to Russia's Foreign Intelligence Service (SVR). From 2023 into 2024 it went after cloud accounts, above all company email. In October 2024 it followed with a large wave of targeted email.

Two companies disclosed break-ins in January 2024. Microsoft said the group had read some corporate email, including that of senior leaders and of cybersecurity and legal staff. Hewlett Packard Enterprise (HPE) said the group had been in its cloud email since May 2023. In April 2024, CISA told federal agencies that some of their correspondence with Microsoft had been stolen too.

The October 2024 emails were sent to thousands of people at more than 100 organizations. The group has stayed active since, and its newer operations are covered in its profile.

## Technical Analysis

**Microsoft.** From late November 2023, the group tried common passwords against many accounts and got into an old test account that had no multifactor authentication (MFA). From there it took over an old test application that still had high-level access to Microsoft's corporate systems. It used that application to give itself a role that opens mailboxes. It hid behind residential proxy networks, which send traffic through a very large number of home internet addresses. Microsoft detected the intrusion on January 12, 2024. It said that only a very small percentage of corporate email accounts were affected.

In March 2024, Microsoft said the group was using what it had stolen to try to get further in. Some attempts had worked: the group had gained access to some of Microsoft's source code repositories and internal systems. Password spraying rose as much as tenfold in February from the month before. Microsoft said it had found no evidence that customer-facing systems it hosts were compromised.

**HPE.** The company was told of the breach on December 12, 2023. A small percentage of mailboxes were affected, in cybersecurity, sales, and other teams. HPE said the breach was probably linked to an earlier theft of a limited number of SharePoint files.

**The joint advisory.** In February 2024, the UK's National Cyber Security Centre and partner agencies explained how the group adapts as its targets move to the cloud. The advisory lists these methods:

- Guessing the passwords of service accounts, which often can't use MFA, and of dormant accounts left by former staff.
- Using stolen tokens, which work without a password.
- Sending repeated MFA prompts until someone accepts one.
- Registering the attackers' own device on the victim's cloud tenant.
- Hiding behind residential proxies.

**The October 2024 emails.** The messages used Microsoft, Amazon Web Services, and Zero Trust as themes. Some posed as Microsoft staff. Each carried a signed Remote Desktop file. Opening it connected the victim's computer to a server that the group controlled, which could expose files, drives, the clipboard, connected devices, and sign-in features. Targets worked in government, higher education, defense, and nongovernmental organizations. The most activity was in the United Kingdom, Europe, Australia, and Japan.

## Attack Chain

### Stage 1: Getting In

The group guessed the password of a weak or forgotten account, used a stolen token, or sent a malicious Remote Desktop file.

### Stage 2: Holding On

It registered its own device or gave new rights to a cloud application.

### Stage 3: Collection

It read mailboxes, and at HPE it also took files from SharePoint.

### Stage 4: Reuse

At Microsoft, it used information from the stolen email to try to reach more systems. That included passwords and other secrets that customers and Microsoft had shared by email.

## MITRE ATT&CK Mapping

**T1110.003 - Password Spraying (Credential Access)**: Microsoft and the February 2024 joint advisory describe password spraying against test and service accounts.

**T1078.004 - Cloud Accounts (Initial Access)**: The joint advisory describes access through service accounts and the unused accounts of former staff.

**T1528 - Steal Application Access Token (Credential Access)**: The joint advisory says the actors used tokens to enter accounts without a password.

**T1621 - Multi-Factor Authentication Request Generation (Credential Access)**: The joint advisory describes repeated sign-in prompts sent until the victim accepts one.

**T1098.005 - Device Registration (Persistence)**: The joint advisory describes actors registering their own device on the victim's cloud tenant.

**T1114.002 - Remote Email Collection (Collection)**: Microsoft says the actors gave their applications a role that opens Exchange Online mailboxes.

**T1090.002 - External Proxy (Command and Control)**: The joint advisory maps the group's use of residential proxies to this technique.

**T1566.001 - Spearphishing Attachment (Initial Access)**: Microsoft describes Remote Desktop files attached to emails from October 22, 2024.

## Timeline

### 2023-05 — HPE Access Begins

HPE later dated the start of the theft to May 2023.

### 2023-11 — Microsoft Intrusion Begins

The password spraying began in late November.

### 2023-12-12 — HPE Notified

HPE learned that its cloud email had been breached.

### 2024-01-12 — Microsoft Detects the Intrusion

Microsoft disclosed it a week later, on January 19. It published advice for responders on January 25 and said that it was notifying other targeted organizations.

### 2024-02-26 — Joint Advisory

The UK, the United States, Australia, Canada, and New Zealand described the group's cloud methods.

### 2024-03-08 — Microsoft Update

Microsoft said the group had gained access to some source code repositories and was still trying to get in.

### 2024-04-11 — Emergency Directive

CISA made public Emergency Directive 24-02. It told federal civilian agencies to review the stolen emails, reset exposed credentials, and secure privileged Microsoft Azure accounts.

### 2024-10-22 — Remote Desktop Emails

The emails with Remote Desktop files began. Microsoft published its findings on October 29.

## Remediation & Mitigation

The joint advisory and Microsoft recommend these steps:

- Require MFA on every account, including test accounts. Prefer methods that resist phishing.
- Disable accounts that are no longer needed, and review regularly for dormant ones.
- Give service accounts strong, unique passwords and only the access they need.
- Set up decoy service accounts that nobody uses, and alert on any sign-in to them.
- Keep session lifetimes short.
- Allow only approved devices to register with the tenant.
- Review applications that can read every mailbox, such as those with the full_access_as_app role.
- Block outgoing Remote Desktop connections to the internet.
- Don't rely on suspicious IP addresses alone, because residential proxies make them look normal. Changes in other signals, such as the user agent, can be more telling.

On December 24, 2026, two source addresses that do not open, a claim that the February 2024 advisory describes phishing for cloud passwords, and advice to review logs for residential proxy address ranges were removed. The advisory does not describe phishing as one of the group's methods.

## Sources & References

- [UK NCSC: SVR cyber actors adapt tactics for initial cloud access](https://www.ic3.gov/CSA/2024/240226.pdf) — UK NCSC, 2024-02-26
- [CISA: CISA Issues Emergency Directive 24-02](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/395cf9c) — CISA, 2024-04-11
- [Microsoft Security Response Center: Microsoft Actions Following Attack by Nation State Actor Midnight Blizzard](https://msrc.microsoft.com/blog/2024/01/microsoft-actions-following-attack-by-nation-state-actor-midnight-blizzard/) — Microsoft Security Response Center, 2024-01-19
- [Microsoft Security: Midnight Blizzard: Guidance for responders on nation-state attack](https://www.microsoft.com/en-us/security/blog/2024/01/25/midnight-blizzard-guidance-for-responders-on-nation-state-attack) — Microsoft Security, 2024-01-25
- [Microsoft Security: Midnight Blizzard conducts large-scale spear-phishing campaign using RDP files](https://microsoft.com/en-us/security/blog/2024/10/29/midnight-blizzard-conducts-large-scale-spear-phishing-campaign-using-rdp-files) — Microsoft Security, 2024-10-29
- [SecurityWeek: HPE Says Russian Government Hackers Had Access to Emails for 6 Months](https://www.securityweek.com/hpe-says-russian-government-hackers-had-access-to-emails-for-6-months/amp/) — SecurityWeek, 2024-01-25
- [CNBC: Microsoft says Russian hacking group is still trying to crack its systems](https://www.cnbc.com/2024/03/08/microsoft-says-russian-hacking-group-is-still-trying-to-crack-its-systems.html) — CNBC, 2024-03-08
