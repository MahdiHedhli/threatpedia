---
name: "Storm-2372"
aliases: []
affiliation: "Russia (sub-cluster of Midnight Blizzard, SVR)"
motivation: "Espionage"
status: unknown
country: "Russia"
firstSeen: "2024-08"
lastSeen: "2025"
targetSectors:
  - "Government"
  - "Non-Governmental Organizations (NGO)"
  - "Defense"
  - "Information Technology"
  - "Telecommunications"
  - "Healthcare"
  - "Higher Education"
  - "Energy"
targetGeographies:
  - "Europe"
  - "North America"
  - "Africa"
  - "Middle East"
tools:
  - "Microsoft Graph API (abused)"
  - "Microsoft Authentication Broker client ID (abused)"
mitreMappings:
  - techniqueId: "T1566.003"
    techniqueName: "Spearphishing via Service"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft says the group first contacts targets through WhatsApp, Signal, or Microsoft Teams, posing as a prominent person."
  - techniqueId: "T1566.002"
    techniqueName: "Spearphishing Link"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft says emailed meeting invitations lead the target to a real device code sign-in page."
  - techniqueId: "T1528"
    techniqueName: "Steal Application Access Token"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft says the group captures the access and refresh tokens created when the target enters the code."
  - techniqueId: "T1098.005"
    techniqueName: "Device Registration"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft says the group registered devices of its own in Entra ID."
  - techniqueId: "T1114.002"
    techniqueName: "Remote Email Collection"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft saw the group search mailboxes and take email through Microsoft Graph."
  - techniqueId: "T1090.002"
    techniqueName: "External Proxy"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft says the group signs in through proxies in the same region as the target."
attributionConfidence: A3
attributionRationale: "On July 31, 2026, Microsoft assessed that Storm-2372 is an initial access sub-cluster of Midnight Blizzard, which the United States and United Kingdom attribute to Russia's SVR. In February 2025 it had only said, with moderate confidence, that the group works toward Russian state interests. No government has named Storm-2372 in the sources used here."
reviewStatus: "draft_ai"
generatedBy: "dangermouse-bot"
generatedDate: 2026-04-21
tags:
  - "storm-2372"
  - "russia"
  - "svr"
  - "device-code-phishing"
  - "espionage"
  - "token-theft"
sources:
  - url: "https://www.microsoft.com/en-us/security/blog/2025/02/13/storm-2372-conducts-device-code-phishing-campaign/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-02-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2026/07/31/captivecrunch-midnight-blizzard-targets-travelers-worldwide-for-malware-delivery-and-credential-theft/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cyberscoop.com/russia-threat-groups-device-code-phishing-microsoft-accounts/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2025-02-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.aha.org/system/files/media/file/2025/02/h-isac-tlp-white-threat-bulletin-storm-2372-conducts-device-code-phishing-campaign--2-14-2025.pdf"
    publisher: "H-ISAC"
    publisherType: community
    reliability: R1
    publicationDate: "2025-02-14"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

Storm-2372 is Microsoft's name for a set of Russian espionage activity that tricks people into handing over access to their Microsoft 365 accounts. It has been active since at least August 2024. It does not need the victim's password. Instead, it abuses a normal sign-in method called device code flow.

When Microsoft first described the group in February 2025, it said with moderate confidence that the group works toward Russian state interests. On July 31, 2026, it went further and assessed that Storm-2372 is a sub-cluster of Midnight Blizzard that specializes in gaining first access. Midnight Blizzard, also known as [APT29](/threat-actors/apt29/), is attributed by the United States and United Kingdom to Russia's foreign intelligence service, the SVR.

## Notable Campaigns

### 2024-2025: Device Code Phishing

From August 2024, the group targeted governments, nonprofit groups, and companies in technology, defense, telecommunications, health, higher education, and energy. The targets were in Europe, North America, Africa, and the Middle East.

It first made contact on WhatsApp, Signal, or Microsoft Teams, posing as a prominent person in the target's field. It then emailed an invitation to an online meeting. The invitation asked the target to enter a code on Microsoft's real sign-in page. The code had been created by the attackers, so entering it signed the attackers in.

On February 14, 2025, Microsoft reported a change. The group had begun to use the client ID of the Microsoft Authentication Broker. With it, the group could register its own device in the victim's organization and obtain a Primary Refresh Token, which opens many services at once.

### 2026: Related Activity

Microsoft tracks a second Midnight Blizzard sub-cluster, Storm-2945, which has run device code phishing since February 2026 and the CaptiveCrunch attacks on hotel and conference Wi-Fi since May. Microsoft sees technical similarities and similar victims, but it uses a separate name. That activity should not be counted as Storm-2372's.

## Technical Capabilities

- **No malware needed.** The reports used here describe no custom malware. The group works with stolen tokens and Microsoft's own services.
- **Mailbox searches.** Through Microsoft Graph it searched for words such as "password," "secret," "credentials," and "ministry," then took matching email.
- **Local addresses.** It signs in through proxies in the target's region so that the sign-in looks less unusual.
- **Multi-factor login does not stop it by itself.** The victim completes the real sign-in, and the attackers receive the result.

## Attribution

The link to Midnight Blizzard is Microsoft's assessment. The February 2025 post now carries it as an update dated July 31, 2026. No government statement naming Storm-2372 was found.

In February 2025, the security company Volexity also reported several Russian groups using this method. It tied one to Midnight Blizzard with medium confidence and tracked two others as UTA0304 and UTA0307, while noting that all might be the same group. The sources used here do not say that any of these is the same as Storm-2372, so no other names are listed as aliases.

Many other attackers, including ordinary criminals, now use device code phishing. The method alone does not point to this group. See [a separate criminal campaign](/campaigns/m365-oauth-device-code-phishing-2026/).

## MITRE ATT&CK Profile

- **Getting in:** contact through messaging apps (T1566.003) and emailed links to a sign-in page (T1566.002).
- **Access and staying in:** stolen tokens (T1528) and attacker devices registered in Entra ID (T1098.005).
- **Collection and hiding:** email taken through Microsoft Graph (T1114.002) and regional proxies (T1090.002).

Microsoft recommends that organizations:

- block device code flow wherever possible, and limit it with Conditional Access where it is needed;
- revoke refresh tokens for any user who may have been affected;
- restrict who can register devices, and watch for new registrations close to unusual sign-ins;
- use phishing-resistant multi-factor login and policies based on sign-in risk.

A code should only be entered by someone who started the sign-in on their own device.

## Sources & References

- [Microsoft: Storm-2372 Conducts Device Code Phishing Campaign](https://www.microsoft.com/en-us/security/blog/2025/02/13/storm-2372-conducts-device-code-phishing-campaign/) — Microsoft, 2025-02-13
- [Microsoft: CaptiveCrunch: Midnight Blizzard Targets Travelers Worldwide for Malware Delivery and Credential Theft](https://www.microsoft.com/en-us/security/blog/2026/07/31/captivecrunch-midnight-blizzard-targets-travelers-worldwide-for-malware-delivery-and-credential-theft/) — Microsoft, 2026-07-31
- [CyberScoop: Threat Researchers Spot 'Device Code' Phishing Attacks Targeting Microsoft Accounts](https://cyberscoop.com/russia-threat-groups-device-code-phishing-microsoft-accounts/) — CyberScoop, 2025-02-14
- [H-ISAC: Storm-2372 Conducts Device Code Phishing Campaign](https://www.aha.org/system/files/media/file/2025/02/h-isac-tlp-white-threat-bulletin-storm-2372-conducts-device-code-phishing-campaign--2-14-2025.pdf) — H-ISAC, 2025-02-14
