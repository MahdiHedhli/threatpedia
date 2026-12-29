---
campaignId: "TP-CAMP-2026-0408"
title: "OAuth Consent Phishing of Prominent People: The Activity in the FBI's September 2026 Warning"
startDate: 2025-11-01
ongoing: true
attackType: "OAuth Consent Phishing / Cloud Account Takeover"
severity: high
sector: "Multiple"
geography: "Multiple"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedIncidents: []
tags:
  - "oauth"
  - "consent-phishing"
  - "token-theft"
  - "phishing"
  - "social-engineering"
  - "messaging-apps"
  - "microsoft-365"
  - "google-account"
sources:
  - url: "https://www.ic3.gov/PSA/2026/PSA260901"
    publisher: "FBI Internet Crime Complaint Center"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-01"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/distinct-clusters-target-individuals-of-interest-to-russia"
    publisher: "Google Threat Intelligence Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2026/07/31/captivecrunch-midnight-blizzard-targets-travelers-worldwide-for-malware-delivery-and-credential-theft/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cert.europa.eu/publications/threat-intelligence/cb26-09/"
    publisher: "CERT-EU"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.volexity.com/blog/2025/12/04/dangerous-invitations-russian-threat-actor-spoofs-european-security-events-in-targeted-phishing-attacks/"
    publisher: "Volexity"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-12-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/protect-against-consent-phishing"
    publisher: "Microsoft Learn"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://support.google.com/accounts/answer/13533235?hl=en"
    publisher: "Google Account Help"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cyberscoop.com/fbi-alert-oauth-consent-phishing-campaign/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-01"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.helpnetsecurity.com/2026/09/02/oauth-consent-phishing-fbi-warning/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-02"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1585.003"
    techniqueName: "Cloud Accounts"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: probable
    evidence: "The FBI says the attackers register an application with a legitimate OAuth provider."
  - techniqueId: "T1566.003"
    techniqueName: "Spearphishing via Service"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI describes malicious links sent to personal accounts through a commercial messaging application."
  - techniqueId: "T1566.002"
    techniqueName: "Spearphishing Link"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI says the approach may begin with a phishing email or a direct message."
  - techniqueId: "T1684.001"
    techniqueName: "Impersonation"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI says the attackers posed as government officials, media members, and other public figures, and in earlier campaigns as event planners."
  - techniqueId: "T1528"
    techniqueName: "Steal Application Access Token"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI says approval of the permission request gives the attacker's application a token for the account."
  - techniqueId: "T1671"
    techniqueName: "Cloud Application Integration"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI says the approved application keeps its access after a password change, until the victim revokes it."
  - techniqueId: "T1114.002"
    techniqueName: "Remote Email Collection"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "The FBI says the permissions granted can include reading and sending the victim's email; it does not describe a specific theft."
---

## Executive Summary

On September 1, 2026, the FBI warned that attackers had been targeting prominent people, their relatives, and their personal contacts since late 2025. The method is OAuth consent phishing. The target signs in on a provider's genuine page, such as Microsoft's or Google's, and then approves access for an application that the attackers control.

No password is stolen, and multifactor authentication (MFA) does not stop the attack because the victim completes the sign-in. Changing the password does not end the access either. The victim has to remove the application from the account.

The FBI named no attacker, country, or victim, and gave no count of compromised accounts. Twelve days earlier, Google had described OAuth phishing by three suspected Russian groups, among them UNC7005. The methods and some of the targets are similar, but neither organization says that the two reports describe the same activity. This page covers the activity in the FBI notice. Google's findings appear as background, and the technique mapping leaves them out.

The FBI gives no exact start date, so the November 1, 2025 start date recorded for this page is approximate. Searches on December 25, 2026 found no later official statement that names those responsible or says the activity has stopped.

## Technical Analysis

### How consent phishing works

OAuth lets one application use an account on another service without receiving the password. A calendar tool, for example, can ask to read a Google or Microsoft account. The provider shows a permission screen, and the user accepts or refuses.

Consent phishing abuses that screen. The attackers register their own application with a legitimate provider and give it a harmless name. The FBI's examples are a storage service and an identity verification service. They then set the permissions that it will request, which can include reading and writing files and email. If the target accepts, the provider issues a token to the application, and the attackers use that token to reach the data.

### How it differs from device code phishing

Two related methods also produce tokens through a real sign-in page:

| Method | What the victim does | What the attacker receives |
|---|---|---|
| Consent phishing | Approves an application run by the attacker | A token for that application |
| Device code phishing | Enters a code that the attacker requested | Tokens for the attacker's session |
| Code or link sharing | Signs in, then sends the resulting web address or code to the attacker | A token or code that opens the account |

Device code phishing is covered in the [Microsoft 365 campaign linked to EvilTokens](/campaigns/m365-oauth-device-code-phishing-2026/) and in the profile of [Storm-2372](/threat-actors/storm-2372/). The difference matters for defense. Blocking the device code flow, which Microsoft recommends against that method, does not control which applications a user may approve.

### What the FBI reported

- **Targets:** prominent individuals, family members, and personal acquaintances, contacted on personal accounts.
- **Recent approach:** direct messages on a commercial messaging application, which the FBI does not name. The senders posed as government officials, members of the media, or other public figures. Their link looked like a file-sharing service.
- **Earlier approach:** invitations from supposed event planners, who asked the target to verify their identity through an application.

### Separate reporting: Google on UNC7005

Google published its findings on August 20, 2026. It identified UNC7005 in February 2026 and says the group mainly targets people in academia, diplomacy, and nonprofit organizations in Ukraine, Western Europe, and the United States. It describes two OAuth operations in August 2026:

- **Google accounts:** From July 31, the group registered domains that imitated the Finnish Operations Center, which supports Finnish defense companies. Emails went out between August 6 and August 13 to people in or connected to the European defense industry. After a real Google sign-in, the target was sent to a cloud project run by the attackers. Google says the project was probably used to steal tokens.
- **Microsoft accounts:** In early August, the group sent genuine Microsoft OAuth links directly to targets, in what Google calls a highly targeted operation.

UNC7005 has also used device code phishing, WhatsApp device linking, app passwords, and information-stealing malware. Those operations are outside the scope of the FBI notice.

Google says two other suspected Russian groups used OAuth phishing in 2026. UNC5976 paired domains with file-sharing names with cloud projects that collected tokens. That resembles the fake file-sharing link in the FBI notice, but no source reviewed connects them. UNC6293 asked targets to send back a verification code or web address after signing in.

### Attribution

**The FBI activity is unattributed.** CyberScoop and Help Net Security both noted that the bureau did not say who was responsible.

**UNC7005 is assessed as Russian.** Google has high confidence in a Russian link for all three groups. It has moderate confidence that UNC7005 is an initial access team connected to [APT29](/threat-actors/apt29/), which Google calls ICE RELIC. Google equates UNC7005 with the group Microsoft calls Storm-2945. Microsoft describes Storm-2945 as a sub-cluster of Midnight Blizzard, its name for APT29, and says it has run device code and OAuth code phishing since February 2026.

**Timing does not settle the question.** The FBI's start date of late 2025 is earlier than Google's first sighting of UNC7005. Volexity documented a separate Russian actor, UTA0355, that used fake European security events for OAuth and device code phishing in late 2025. It asked victims to send back the web address shown after sign-in, which gave it access to the account. The event theme matches the FBI's description of earlier lures, but Volexity does not report a malicious application, and the FBI does not mention UTA0355.

### Indicators for UNC7005 only

The FBI lists no domains or addresses. Google links these domains to UNC7005's imitation of the Finnish Operations Center. They should not be read as indicators of the FBI activity.

- `finishoperations[.]com`
- `finishoperations[.]org`
- `foc-share[.]com`
- `foc-share[.]org`
- `share-foc[.]com`
- `internal-share[.]com`

## Attack Chain

The stages follow the FBI's description.

### Stage 1: Application Setup

The attackers register an application with a legitimate OAuth provider, choose a harmless-looking name, and select broad permissions.

### Stage 2: Contact

The target receives a message or email from someone posing as a journalist, an academic, an official, or an event planner. The usual request is to review a draft or document, or to confirm an identity.

### Stage 3: Genuine Sign-In

The link opens the provider's real sign-in page. The attackers' application never receives the password.

### Stage 4: Consent

A permission request appears. If the target selects "Allow," the application gains the access it asked for.

### Stage 5: Continued Access

The application reaches the account through the provider's programming interface, without a password or MFA. Access lasts until the token is revoked, even if the victim changes the password.

## MITRE ATT&CK Mapping

### Resource Development

T1585.003 - Cloud Accounts: The attackers registered applications with legitimate providers.

### Initial Access

T1566.003 - Spearphishing via Service: Links arrived through a commercial messaging application.

T1566.002 - Spearphishing Link: The approach can also begin with an email.

### Stealth

T1684.001 - Impersonation: Senders posed as officials, journalists, public figures, and event planners.

### Credential Access

T1528 - Steal Application Access Token: The victim's approval gave a token to the attackers' application.

### Persistence

T1671 - Cloud Application Integration: The approved application kept its access after a password change.

### Collection

T1114.002 - Remote Email Collection: The requested permissions can include reading email.

## Timeline

### 2025, late - Activity Begins

The FBI dates the first targeting to late 2025, without giving a month.

### 2025-12-04 - Volexity Describes Event-Themed Phishing

Volexity reports that UTA0355 imitated European security events to obtain Microsoft 365 access. No source reviewed ties this to the FBI activity.

### 2026-02 - UNC7005 Identified (Separate Reporting)

Google begins to track UNC7005. Microsoft dates Storm-2945's phishing to the same month.

### 2026-03 - UNC5976 OAuth Activity Tracked (Separate Reporting)

Google starts following UNC5976's use of file-sharing lures and cloud projects.

### 2026-08-06 - UNC7005 Defense Industry Emails (Separate Reporting)

UNC7005 begins a week of emails that imitate the Finnish Operations Center.

### 2026-08-20 - Google Publishes Its Report

Google describes the three groups and says it has acted against their infrastructure. CERT-EU included the UNC7005 emails in its brief of September 3.

### 2026-09-01 - FBI Warning

The FBI publishes notice I-090126-PSA on consent phishing of prominent people.

## Remediation & Mitigation

**Individuals:**
- Be wary of messages from unknown numbers or accounts, and confirm the sender's identity through a separate channel.
- Read the permission screen before accepting. Refuse if the application is unfamiliar, or if it asks for mail or files without a clear reason. A genuine Microsoft or Google sign-in page does not prove that the application is safe.
- Stop if Google displays its "unverified app" warning. Google shows this in some cases before the consent screen.
- Review the applications connected to the account and remove any that are unknown. Google lists them under linked apps, where "Remove access" ends an application's permission.

**Organizations that use Microsoft Entra ID:**
- Limit user consent to applications from verified publishers or from the organization itself, and only for low-risk permissions. Send other requests to an administrator.
- Audit applications and the permissions granted to them on a regular basis. Microsoft advises against judging an application by its name or web address.
- If an application is suspicious, review the audit logs, the permissions it holds, and the sign-ins of its users.
- Expect a short delay. When Microsoft disables a malicious application, new token requests are refused, but access tokens already issued work until they expire.

**After a suspected compromise:**
- Remove the application first. A password change alone leaves it in place.
- Save the messages and take screenshots. The FBI asks victims to report to a local field office or to the Internet Crime Complaint Center.

## Sources & References

- [FBI Internet Crime Complaint Center: Malicious Cyber Actors Gain Access to Victim Accounts Through Consent Phishing](https://www.ic3.gov/PSA/2026/PSA260901) — FBI Internet Crime Complaint Center, 2026-09-01
- [Google Threat Intelligence Group: Going with the Flow(s): Distinct Clusters Target Individuals of Interest to Russia](https://cloud.google.com/blog/topics/threat-intelligence/distinct-clusters-target-individuals-of-interest-to-russia) — Google Threat Intelligence Group, 2026-08-20
- [Microsoft: CaptiveCrunch: Midnight Blizzard targets travelers worldwide for malware delivery and credential theft](https://www.microsoft.com/en-us/security/blog/2026/07/31/captivecrunch-midnight-blizzard-targets-travelers-worldwide-for-malware-delivery-and-credential-theft/) — Microsoft, 2026-07-31
- [CERT-EU: Cyber Brief 26-09 - August 2026](https://cert.europa.eu/publications/threat-intelligence/cb26-09/) — CERT-EU, 2026-09-03
- [Volexity: Dangerous Invitations: Russian Threat Actor Spoofs European Security Events in Targeted Phishing Attacks](https://www.volexity.com/blog/2025/12/04/dangerous-invitations-russian-threat-actor-spoofs-european-security-events-in-targeted-phishing-attacks/) — Volexity, 2025-12-04
- [Microsoft Learn: Protect against consent phishing](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/protect-against-consent-phishing) — Microsoft Learn, 2026-10-21
- [Google Account Help: Manage links between your Google Account & apps from other developers](https://support.google.com/accounts/answer/13533235?hl=en) — Google Account Help, 2026-12-20
- [CyberScoop: FBI raises alarm over deceptive phishing campaign targeting prominent people](https://cyberscoop.com/fbi-alert-oauth-consent-phishing-campaign/) — CyberScoop, 2026-09-01
- [Help Net Security: Attackers are going after prominent individuals through OAuth phishing, FBI warns](https://www.helpnetsecurity.com/2026/09/02/oauth-consent-phishing-fbi-warning/) — Help Net Security, 2026-09-02
