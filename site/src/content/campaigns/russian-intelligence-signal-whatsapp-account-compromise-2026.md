---
campaignId: "TP-CAMP-2026-0006"
title: "Russian Intelligence Services Signal and WhatsApp Account Compromise Campaign"
startDate: 2026-02-06
ongoing: true
attackType: "Social Engineering / Account Hijacking"
severity: high
sector: "Government / Defense / Media"
geography: "Global"
threatActor: "Russian Intelligence Services (UNC5792, UNC4221)"
attributionConfidence: A1
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-13
cves: []
relatedIncidents: []
tags:
  - "russia"
  - "signal"
  - "whatsapp"
  - "account-hijacking"
  - "social-engineering"
  - "linked-devices"
  - "verification-code"
  - "messaging-apps"
  - "espionage"
  - "government-officials"
  - "qr-code"
  - "phishing"
  - "unc5792"
  - "unc4221"
sources:
  - url: "https://www.ic3.gov/PSA/2026/PSA260626"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/PSA/2026/PSA260320"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2026-03-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://english.aivd.nl/latest/news/2026/03/09/russia-targets-signal-and-whatsapp-accounts-in-cyber-campaign"
    publisher: "AIVD"
    publisherType: government
    reliability: R1
    publicationDate: "2026-03-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cert.cyber.gouv.fr/alerte/CERTFR-2026-ALE-003"
    publisher: "CERT-FR"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/10million-reward-us-russian-hackers-unc4221-unc5792"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/germany-suspects-russia-is-behind-signal-phishing-that-targeted-top-officials/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/02/german-agencies-warn-of-signal-phishing.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-02-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.helpnetsecurity.com/2026/05/13/signal-phishing-social-engineering-protections/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cyberscoop.com/finland-supo-warns-russian-intelligence-signal-account-hijacking/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-17"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1566.003"
    techniqueName: "Spearphishing via Service"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Dutch, US and French agencies describe messages inside Signal and similar apps from accounts posing as official support or as a contact of the target."
  - techniqueId: "T1598"
    techniqueName: "Phishing for Information"
    tactic: "Reconnaissance"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI and CISA say the messages ask for verification codes, account PINs and, since June 2026 reporting, Backup Recovery Keys."
  - techniqueId: "T1098.005"
    techniqueName: "Device Registration"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI and CISA say malicious links and QR codes attach an attacker's device to the victim's account through the linked devices feature."
---

## Executive Summary

Russian intelligence services have been taking over Signal and WhatsApp accounts belonging to officials, military personnel, politicians and journalists by tricking them, not by breaking the apps' encryption. The Dutch intelligence services attributed the campaign to Russian state hackers on March 9, 2026. The FBI and CISA followed on March 20, saying thousands of accounts had been accessed worldwide.

On June 26 the FBI and CISA named two groups, UNC5792 and UNC4221, and warned of a newer trick: asking Signal users for the recovery key to their message backups. The United States then offered up to $10 million for information on the groups' members.

The activity continues. On December 17, 2026, Finland's security service, SUPO, said Russian intelligence had tried to hijack the Signal accounts of Finnish users, including government employees. Searches on December 24, 2026 found no charges against named individuals.

*Corrected 2026-12-24: This page previously said France's CERT-FR attributed the campaign to Russia. Its alert names no country. The page also said no specific groups had been named, which has been out of date since June.*

## Technical Analysis

No software flaw is involved. There are three methods, all using normal features of the apps.

**Asking for codes.** A message appears to come from "Signal Support" or a "Signal Security ChatBot" and warns of a problem. It asks for the verification code or PIN. With those, the attackers register the account on their own device, and the owner is locked out. The Dutch services saw this method most often. German agencies said the PIN alone does not reveal past conversations.

**Linking a device.** The target is sent a QR code or link, for example an invitation to a group chat. Opening it adds the attackers' device to the account. The owner keeps access and may notice nothing. In Signal, German agencies said this exposes messages from the last 45 days.

**Taking the backup key.** Victims are told to back up their messages and then hand over the Backup Recovery Key. With it, attackers can read older messages. The FBI warns that the key still works even if the victim creates a new account.

**Targets.** The FBI and CISA list current and former US and foreign officials, military personnel, political figures, journalists and key officials in Ukraine. The Dutch services confirmed that Dutch government employees were among the victims. In Germany, Der Spiegel, citing government sources, reported about 300 compromised accounts in political circles. The names of victims have not been officially confirmed.

**Attribution.** The US reward offer associates UNC5792 with the Border Guards of the Federal Security Service (FSB) and UNC4221 with Russian military intelligence, according to The Record. The FBI and CISA notice speaks of FSB officers embedded with the Border Guards and of others working for "the Russian military services." Germany's agencies said a state was probably behind the messages they saw. As of April 28 the German government suspected Russia but had not formally blamed it.

## Attack Chain

### Stage 1: Contact

A message arrives in the app, by text or through another service. It poses as support or as someone the target knows. CERT-FR says some come from accounts already taken over.

### Stage 2: Deception

The target is asked for a code, PIN or recovery key, or to open a link or scan a QR code.

### Stage 3: Access

The attackers register the account themselves, attach a device to it, or download its backup.

### Stage 4: Collection

They read incoming messages and group chats, and older messages where the method allows it.

## MITRE ATT&CK Mapping

- **T1566.003, Spearphishing via Service:** Messages sent inside chat apps by fake support accounts.
- **T1598, Phishing for Information:** Requests for codes, PINs and recovery keys.
- **T1098.005, Device Registration:** Attackers' devices linked to victims' accounts.

## Timeline

### 2026-02-06 — German warning

Germany's domestic intelligence service (BfV) and cybersecurity office (BSI) warn of Signal phishing against politicians, military personnel, diplomats and journalists. This is the earliest official warning found. When the campaign began is not public.

### 2026-03-09 — Dutch attribution

The Netherlands' intelligence services, AIVD and MIVD, blame Russian state hackers and confirm Dutch victims.

### 2026-03-20 — US and French alerts

The FBI and CISA attribute the campaign to Russian intelligence. CERT-FR publishes its own alert without naming a country. It lists the alert as closed on April 20 and last updated it on June 18.

### 2026-05-13 — Signal adds warnings

Signal introduces notices that profile names are not verified and that it never asks for codes, PINs or recovery keys.

### 2026-06-26 — Backup keys and named groups

The FBI and CISA update their warning and name UNC5792 and UNC4221.

### 2026-06-29 — Reward

The State Department's $10 million reward offer is reported.

### 2026-12-17 — Finnish warning

SUPO reports several phishing campaigns and says intelligence gathering through messaging apps increased in 2026. Targets include officials in foreign and security policy and executives at defense companies. The methods are requests for the recovery key by fake Signal support, and QR code links that add a device.

## Remediation & Mitigation

**Never share** a verification code, PIN or Backup Recovery Key in a chat. Signal does not ask for them there. Do not scan QR codes or open "verify" or "restore" links sent in messages.

**Check linked devices** in the app's settings and remove any you do not recognize.

**Watch group chats.** The Dutch services say a member who appears twice can be a sign of a hijacked account. Confirm with that person by phone or email, and if they cannot confirm both entries, ask the administrator to remove both. The real owner can then rejoin.

**Set a PIN** and turn on disappearing messages where record-keeping rules allow.

**If a recovery key was shared,** create a new one in Settings. This protects future backups but does not help with a copy already downloaded, so treat those messages as read.

**If an account was taken over,** warn contacts through another channel, register again, remove unknown devices, and report it to your security team. In the United States, report to the FBI at ic3.gov.

The Dutch services advise against using Signal or WhatsApp for classified, confidential or sensitive information.

## Sources & References

- [FBI: Russian Intelligence Services Continue to Target Commercial Messaging Applications](https://www.ic3.gov/PSA/2026/PSA260626) — FBI, 2026-06-26
- [FBI: Russian Intelligence Services Target Commercial Messaging Application Accounts](https://www.ic3.gov/PSA/2026/PSA260320) — FBI, 2026-03-20
- [AIVD: Russia targets Signal and WhatsApp accounts in cyber campaign](https://english.aivd.nl/latest/news/2026/03/09/russia-targets-signal-and-whatsapp-accounts-in-cyber-campaign) — AIVD, 2026-03-09
- [CERT-FR: Note d'alerte – Ciblage des messageries instantanées](https://cert.cyber.gouv.fr/alerte/CERTFR-2026-ALE-003) — CERT-FR, 2026-06-18
- [The Record: US posts $10 million reward over Russian cyber campaign targeting Signal, WhatsApp](https://therecord.media/10million-reward-us-russian-hackers-unc4221-unc5792) — The Record, 2026-06-29
- [SecurityWeek: Germany Suspects Russia Is Behind Signal Phishing That Targeted Top Officials](https://www.securityweek.com/germany-suspects-russia-is-behind-signal-phishing-that-targeted-top-officials/) — SecurityWeek, 2026-04-28
- [The Hacker News: German Agencies Warn of Signal Phishing Targeting Politicians, Military, Journalists](https://thehackernews.com/2026/02/german-agencies-warn-of-signal-phishing.html) — The Hacker News, 2026-02-07
- [Help Net Security: Signal responds to phishing attacks with new in-app security warnings](https://www.helpnetsecurity.com/2026/05/13/signal-phishing-social-engineering-protections/) — Help Net Security, 2026-05-13
- [CyberScoop: Finland sounds alarm over Russian spies targeting Signal users](https://cyberscoop.com/finland-supo-warns-russian-intelligence-signal-account-hijacking/) — CyberScoop, 2026-12-17
