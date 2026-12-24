---
eventId: TP-2026-0333
title: "Storm-2949 Cloud-Wide Breach From Compromised Identity"
date: 2026-05-18
attackType: "Identity compromise"
severity: high
sector: Cloud services / enterprise identity
geography: Unknown
threatActor: "Storm-2949"
attributionConfidence: A3
generatedBy: "dangermouse-bot"
generatedDate: 2026-06-02
cves: []
relatedSlugs: []
reviewStatus: "draft_ai"
confidenceGrade: B
tags:
  - "cloud"
  - "identity compromise"
  - "sspr"
  - "microsoft 365"
  - "azure"
  - "mfa"
sources:
  - url: "https://www.microsoft.com/en-us/security/blog/2026/05/18/storm-2949-turned-compromised-identity-into-cloud-wide-breach"
    publisher: "Microsoft Security"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/microsoft-self-service-password-reset-abused-in-azure-data-theft-attacks/amp"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://specopssoft.com/blog/storm-2949-entra-id-sspr-azure-cloud-breach/"
    publisher: "Specops Software"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-05-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://learn.microsoft.com/en-us/answers/questions/5921614/sspr-upcoming-enforcement-from-july-6-2026"
    publisher: "Microsoft Learn"
    publisherType: community
    reliability: R3
    publicationDate: "2026-09-01"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1621"
    techniqueName: "Multi-Factor Authentication Request Generation"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft says the actor started password resets for chosen users and persuaded them to approve the resulting multifactor prompts."
  - techniqueId: "T1078.004"
    techniqueName: "Cloud Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The actor signed in with Microsoft Entra ID accounts it had taken over."
  - techniqueId: "T1098.005"
    techniqueName: "Device Registration"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "After removing the victims' sign-in methods, the actor enrolled its own Microsoft Authenticator."
  - techniqueId: "T1555.006"
    techniqueName: "Cloud Secrets Management Stores"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The actor read dozens of secrets from an Azure Key Vault in about four minutes."
  - techniqueId: "T1530"
    techniqueName: "Data from Cloud Storage"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The actor downloaded files from OneDrive and SharePoint and blobs from Azure storage accounts."
---

## Summary

On May 18, 2026, Microsoft described how an attacker it tracks as Storm-2949 took over a few employee accounts at one organization and used them to steal data from its Microsoft 365 and Azure services. Microsoft did not name the organization or say when the intrusion happened.

The attacker needed no software flaw to get in. It started password resets for chosen employees, posed as the company's IT support, and persuaded them to approve the sign-in prompts. From there it worked mostly with ordinary cloud administration features.

## Technical Analysis

Microsoft Entra ID lets users reset their own passwords after proving who they are. This feature is called self-service password reset. Microsoft believes the attacker abused it by starting a reset and then talking the user into approving the prompt as part of a routine procedure. IT staff and senior leaders were among the targets.

Once a prompt was approved, the attacker set a new password, removed the user's sign-in methods, and enrolled its own Microsoft Authenticator. That locked the user out.

Several later steps failed. The attacker could not add credentials to an application identity, and a virtual machine's identity lacked the rights to read a key vault. Limited permissions blocked it in both places. The accounts that did have broad rights, including an owner role on one key vault, led to the main losses.

**Indicators.** Microsoft published these addresses and warned that they may not last:

- 176.123.4[.]44 and 91.208.197[.]87, used for outgoing attacker traffic
- 185.241.208[.]243, a ScreenConnect remote access server used by the attacker

## Attack Chain

### Stage 1: Account Takeover

Fake IT support, a password reset, and an approved prompt gave the attacker its first account.

### Stage 2: Discovery and More Accounts

A Python script used Microsoft Graph to list users and applications and find those with privileges. The attacker then took over three more accounts.

### Stage 3: File Theft From Microsoft 365

The attacker searched OneDrive and SharePoint for VPN and remote access documents. In one case it downloaded thousands of files at once.

### Stage 4: Azure Secrets and Data

The attacker retrieved publishing profiles for web apps and read secrets from a key vault. The secrets let it log in to the main production web app. It opened storage accounts and a SQL server to its own addresses, copied storage data over several days, and deleted the SQL firewall rules afterward.

### Stage 5: Virtual Machines

Using Azure management features, the attacker created a local administrator on a virtual machine, weakened Microsoft Defender Antivirus, and installed ScreenConnect. It collected certificate files and searched for passwords. Microsoft said these machines gave it little of value.

## Impact Assessment

Microsoft said the goal was to take as much sensitive data as possible from important systems. It confirmed theft from OneDrive, SharePoint, and Azure storage. It gave no total for the data, accounts, or people affected.

The case shows how much one approved prompt can expose when an account holds wide rights in both Microsoft 365 and Azure.

## Attribution

Storm-2949 is Microsoft's own label. Microsoft uses "Storm" numbers for activity that it has not tied to a known group, and it named no country or person here. The label rests on Microsoft's reporting alone.

A Microsoft vice president told BleepingComputer that the activity did not point to ShinyHunters. The article says Microsoft saw no extortion after this theft. A later note on the same article says it was updated with information from Microsoft on Storm-2949 activity linked to extortion and device code phishing.

## Timeline

### 2026-05-18 — Microsoft Publishes Its Analysis

Microsoft describes the intrusion, with indicators and advice.

### 2026-05-20 — Extortion Link Added

BleepingComputer updates its article with the information on extortion and device code phishing.

### 2026-09-07 — Password Reset Rules Change

The date Microsoft set for accepting only registered sign-in methods in password resets. Contact details stored only in a user's profile were to stop counting.

As of December 24, 2026, searches found no newer Microsoft report on this actor.

## Remediation & Mitigation

The September rule change does not stop this attack by itself. A Microsoft moderator said the list of accepted methods is not changing and that users who have registered Microsoft Authenticator should not be affected. A user can still be talked into approving a prompt.

Microsoft recommends these steps:

- require phishing-resistant sign-in, such as passkeys, for administrators and other privileged users
- give accounts only the rights they need in Entra ID and Azure, and review owner roles
- use Conditional Access rules based on device and risk
- turn on tamper protection in Microsoft Defender for Endpoint
- limit and watch the Run Command and VMAccess features on virtual machines
- turn off basic authentication for App Service publishing
- keep Key Vault logs for up to a year, and restrict network access to vaults, storage, and SQL servers

Tell staff to refuse any prompt they did not start, even if the caller says they are from IT support. If an account was taken over, remove any sign-in method the user does not recognize as well as resetting the password.

**Correction, December 24, 2026.** An earlier version described this as a global campaign confirmed by several sources. Microsoft described one organization, and the other reports repeat its findings.

## Sources & References

- [Microsoft Security: How Storm-2949 turned a compromised identity into a cloud-wide breach](https://www.microsoft.com/en-us/security/blog/2026/05/18/storm-2949-turned-compromised-identity-into-cloud-wide-breach) — Microsoft Security, 2026-05-18
- [BleepingComputer: Microsoft Self-Service Password Reset abused in Azure data theft attacks](https://www.bleepingcomputer.com/news/security/microsoft-self-service-password-reset-abused-in-azure-data-theft-attacks/amp) — BleepingComputer, 2026-05-19
- [Specops Software: The Reset Gap: How Storm-2949 Weaponized Native Entra ID Features](https://specopssoft.com/blog/storm-2949-entra-id-sspr-azure-cloud-breach/) — Specops Software, 2026-05-22
- [Microsoft Learn: SSPR upcoming Enforcement from July 6 2026](https://learn.microsoft.com/en-us/answers/questions/5921614/sspr-upcoming-enforcement-from-july-6-2026) — Microsoft Learn, 2026-09-01
