---
campaignId: "TP-CAMP-2026-0406"
title: "Passkey-Themed Vishing and Extortion Against Microsoft 365 Tenants, 2026"
startDate: 2026-04-01
ongoing: true
attackType: "Voice Phishing and Data Extortion"
severity: high
sector: "Financial Services, Legal, Healthcare, Technology, and Other Industries"
geography: "Primarily the United States; also Australia and the United Kingdom"
threatActor: "UNC6671 BlackFile"
attributionConfidence: A3
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-24
cves: []
relatedIncidents: []
tags:
  - "vishing"
  - "passkey"
  - "microsoft-365"
  - "entra-id"
  - "sharepoint"
  - "device-code-phishing"
  - "adversary-in-the-middle"
  - "data-extortion"
  - "unc6671"
  - "helix"
  - "falcon"
  - "pink"
sources:
  - url: "https://microsoft.com/en-us/security/blog/2026/09/09/passkey-themed-social-engineering-leads-identity-cloud-compromise"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.okta.com/blog/threat-intelligence/vishing-actors-target-microsoft-entra-passkey-enrollment-/"
    publisher: "Okta"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/unc6671-targets-financial-services-and-enterprise-cloud-environments"
    publisher: "Google Cloud"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/blackfile-vishing-extortion-operation"
    publisher: "Google Cloud"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://unit42.paloaltonetworks.com/com-affiliate-vishing-attacks/"
    publisher: "Palo Alto Networks Unit 42"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://unit42.paloaltonetworks.com/identity-extortion-cloud-lateral-movement/"
    publisher: "Palo Alto Networks Unit 42"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://reliaquest.com/blog/threat-spotlight-helix-new-name-in-data-extortion-ecosystem"
    publisher: "ReliaQuest"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.guidepointsecurity.com/blog/characterizing-infrastructure-behavior-falcon-branded-extortion/"
    publisher: "GuidePoint Security"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cert.europa.eu/publications/threat-intelligence/cb26-08/"
    publisher: "CERT-EU"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cert.europa.eu/publications/threat-intelligence/cb26-10/"
    publisher: "CERT-EU"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://theregister.com/cyber-crime/2026/06/04/pink-is-the-latest-goon-squad-to-use-fake-helpdesk-calls-to-steal-creds/5251434"
    publisher: "The Register"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/hedge-fund-cyberattacks-tied-to-blackfile-linked-unc6671-extortion-group"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://siliconangle.com/2026/08/06/blackstone-kkr-cme-targeted-vishing-wave-tied-blackfile-crew/"
    publisher: "SiliconANGLE"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-06"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1583.001"
    techniqueName: "Domains"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Okta, Google, and GuidePoint list look-alike domains built around the words passkey, SSO, and key sync."
  - techniqueId: "T1566.004"
    techniqueName: "Spearphishing Voice"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft, Okta, and Google describe phone calls in which the caller poses as the company's IT help desk."
  - techniqueId: "T1078.004"
    techniqueName: "Cloud Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft describes intruders using the captured sessions and tokens to work inside Microsoft 365 as the employee."
  - techniqueId: "T1557"
    techniqueName: "Adversary-in-the-Middle"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft and Google describe phishing sites that relay the sign-in and capture the resulting session."
  - techniqueId: "T1528"
    techniqueName: "Steal Application Access Token"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft and ReliaQuest describe victims talked into approving a device code, which hands a token to the attacker."
  - techniqueId: "T1098.005"
    techniqueName: "Device Registration"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft says the actor enrolled a multifactor method under its own control on compromised accounts."
  - techniqueId: "T1213.002"
    techniqueName: "Sharepoint"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft and ReliaQuest describe bulk access to SharePoint files."
  - techniqueId: "T1114.002"
    techniqueName: "Remote Email Collection"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft says some intrusions extended into Exchange Online, where email content was read through an API."
  - techniqueId: "T1119"
    techniqueName: "Automated Collection"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google describes scripts used to copy data from Microsoft 365 once a session is established."
  - techniqueId: "T1070.008"
    techniqueName: "Clear Mailbox Data"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google and GuidePoint say the attackers delete security warnings sent to the victim by email."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google reports first demands that usually ranged from $1 million to more than $3 million."
---

## Executive Summary

Since April 2026, criminals have been phoning employees, claiming to be the company's IT help desk, and saying that the employee must set up or update a passkey. The call leads to a fake sign-in page. The callers take over the employee's Microsoft 365 account, copy company files, and demand money to keep them private.

A passkey is a secure replacement for a password. Passkeys themselves have not been broken in these attacks. They are the excuse for the call, at a time when Microsoft is prompting many users to register one.

Several extortion brands have used the method: Pink, Helix, Falcon, and Redact, the successor to BlackFile. Google believes that one coordinated group, which it tracks as [UNC6671](/threat-actors/unc6671-blackfile/), most likely runs all of them. Not everyone groups them that way: Microsoft says several actors use the method and names two, and Palo Alto Networks' Unit 42 keeps a separate cluster for each brand. The activity described here shares a method and may come from more than one group.

No total number of victims has been published. GuidePoint Security found phishing addresses made for at least 83 organizations, which shows who was targeted, not who was breached. Google's Mandiant told BleepingComputer in August that it was helping several dozen compromised organizations. Unit 42 was still describing new clusters and cases in November and December 2026.

## Technical Analysis

### Two ways to take the account

**Relayed or operator-run sign-in pages.** The employee opens a page that looks like the company's own sign-in page and enters a password and a multifactor code. Microsoft and Google describe sites that pass these to the real service and capture the resulting session.

Okta examined a kit that works differently. A person on the attackers' side watches each entry and chooses which page the victim sees next. The kit finishes with fake passkey steps, including a "recovery key" that the victim is told to write down. No passkey is created on the victim's device. Okta believes these steps keep the victim busy while the attacker enrolls a passkey of their own. If so, the genuine Microsoft notice about a new passkey looks expected. Okta had not itself observed a Microsoft account being taken over this way.

**Device codes.** The caller asks the employee to type a short code on Microsoft's real sign-in page. Approving it gives a session to the attacker's computer. ReliaQuest found this method in the Helix intrusions it studied. A related wave is covered in [Microsoft 365 device code phishing](/campaigns/m365-oauth-device-code-phishing-2026/).

### Look-alike addresses

Most domains combine "passkey," "SSO," or "key sync" with a verb such as "set" or "add," and put the target's name in front. Published examples include `setpasskey[.]com`, `deploypasskey[.]com`, `addssopasskey[.]com`, `createssopasskey[.]com`, `passkeydeploy[.]com`, and `oskeysync[.]com`. Google counted 28 new root domains between April 1 and May 31, and about one every 1.6 days in June and July.

### Inside the tenant

Microsoft says the intruders add their own multifactor method, then use Microsoft Graph to list users, groups, permissions, and files. They copy data from SharePoint and OneDrive, and in some cases email. Collection was kept to fewer than 1,000 files or messages an hour and could last from several hours to several days. ReliaQuest saw one Helix case go from entry to bulk copying in under an hour.

Google and GuidePoint say the attackers delete security warnings from the victim's mailbox.

Unit 42 has also seen intruders go beyond the cloud. In one case early in 2026 that began with a passkey lure, they moved into the company's internal Windows network, sent phishing emails from an executive's mailbox, and gave a contractor's account access to that executive's files. Unit 42 linked this case to the BlackFile and Redact cluster with moderate confidence.

### Who is behind it

The companies agree on the method and on many of the links between brands. They group the actors differently:

- **Google:** One group, UNC6671, most likely operates BlackFile, Redact, Pink, Helix, and Falcon. It says a split among partners or shared phishing tools is also plausible. GuidePoint likewise writes of one actor behind Falcon, Helix, Pink, and Redact, and cites Google's work.
- **Microsoft:** Several actors, two of them named. Storm-3032 is made up of people who splintered from BlackFile and now use the Helix name. Storm-3121 gains access that leads to extortion by ShinyHunters and Falcon. Microsoft's post does not mention UNC6671. The two views differ most clearly on Helix and Falcon, which Google places in one group and Microsoft links to two different actors.
- **Okta:** O-UNC-066 runs the Pink leak site.
- **Unit 42:** Separate clusters for Redact, Pink, Falcon, and Helix, and since September for two newer names, Vortex and Cinder. It considers all of them affiliated with The Com, a loose online criminal community. It notes that Google counts Helix as UNC6671, and that Vortex and Cinder overlap with UNC6671 activity.
- **ReliaQuest:** Helix shares infrastructure traits with both BlackFile and ShinyHunters, but the evidence falls short of confirmed attribution.

The role of [ShinyHunters](/threat-actors/shinyhunters/) is another point of difference. Microsoft connects Storm-3121 to it. Google assessed in May that ShinyHunters and UNC6671 operate independently, although UNC6671 had borrowed the ShinyHunters name in at least one threat. Falcon says on its leak site that it works only with Redact.

The header names UNC6671 because that is Google's attribution. It is graded A3, medium confidence, because the single-group view rests on one vendor.

No government has publicly named the people responsible in the sources reviewed.

## Attack Chain

### Stage 1: Research

The attackers gather names, roles, and phone numbers. Microsoft says they appear to invest heavily in this step, using public sources such as professional networking sites.

### Stage 2: The call

A caller poses as the help desk, often on a personal phone, and says that a passkey or multifactor update is required. Some targets also receive a link by text message.

### Stage 3: Account takeover

The employee signs in on a look-alike page or approves a device code. The attacker obtains a working session.

### Stage 4: Staying in

The attacker registers a new sign-in method on the account. Unit 42 saw this happen within minutes in intrusions by the Vortex cluster.

### Stage 5: Collection

Scripts map the tenant and copy files from SharePoint and OneDrive, and sometimes mail. Security notices are deleted.

### Stage 6: Extortion

The victim receives a demand and a deadline. Pink gave 72 hours, according to The Register, and used compromised accounts and internal Teams messages to add pressure. Google says first demands usually ranged from $1 million to more than $3 million.

## MITRE ATT&CK Mapping

### Resource Development

T1583.001 - Domains: Look-alike domains with passkey and single sign-on themes.

### Initial Access

T1566.004 - Spearphishing Voice: Calls from people posing as the IT help desk.

T1078.004 - Cloud Accounts: Use of the employee's own Microsoft 365 account.

### Credential Access

T1557 - Adversary-in-the-Middle: Sites that relay the sign-in and capture the session.

T1528 - Steal Application Access Token: Tokens issued after a victim approves a device code.

### Persistence

T1098.005 - Device Registration: A multifactor method controlled by the attacker.

### Collection

T1213.002 - Sharepoint: Bulk copying of SharePoint files.

T1114.002 - Remote Email Collection: Access to cloud mailboxes.

T1119 - Automated Collection: Scripted copying of data.

### Stealth

T1070.008 - Clear Mailbox Data: Deletion of security warnings.

### Impact

T1657 - Financial Theft: Payment demanded to withhold stolen data.

## Timeline

### 2026-04 — First signs

Google dates the first of a new set of domains to April 1 at the earliest. Okta first saw its phishing kit that month. The lure itself is older: Unit 42 later described a passkey-themed intrusion from early 2026. GuidePoint says the activity later branded Falcon began no later than April 21.

### 2026-05-31 — Pink opens a leak site

Unit 42 reports the brand, and Google says it resembles UNC6671.

### 2026-06 — Helix appears

Unit 42 first observes the cluster behind the brand. Google sees targeting move to technology, transportation, and hospitality companies.

### 2026-07-05 — Okta describes the kit

It lists targets in food and beverage, technology, healthcare, automotive, construction, and aviation.

### 2026-08-05 — Investment firms named

Bloomberg reports attempts against Point72, Citadel, Millennium, and Two Sigma. Two Sigma says it was not affected, and Point72 says it has no sign that client data was taken. Reuters then finds the names of Blackstone, KKR, Apollo, CME Group, and two law firms in phishing domains. None of the financial firms had confirmed a breach as of August 6.

### 2026-08-06 — Google links five brands

It assesses that BlackFile, Redact, Pink, Helix, and Falcon most likely share one group.

### 2026-09-09 — Microsoft warning

Microsoft describes activity since May and names Storm-3121 and Storm-3032. CERT-EU relays the warning on October 2.

### 2026-11-20 — Two more clusters

Unit 42 reports Vortex and Cinder, both first seen in September. Vortex focuses mainly on healthcare and pharmaceutical organizations.

### 2026-12-18 — Movement into internal networks

Unit 42 describes two cases. In one, from early 2026, intruders worked in the internal network and the cloud in parallel. In the other, from mid-2026, they used a malicious browser extension on a computer to reach cloud accounts.

## Remediation & Mitigation

1. Tell staff that IT will never ask them by phone to set up a passkey, read out a code, or enter one. Give them a number to call back.
2. Require phishing-resistant sign-in, such as passkeys or security keys, through Conditional Access. The lure misuses the word "passkey," but real passkeys resist this kind of page.
3. Block device code sign-in unless there is a clear business need.
4. Limit where and how a new sign-in method can be added, for example only from a managed device or a trusted network. Notify the user and the security team each time.
5. Allow access to sensitive applications only from managed devices.
6. Alert on sign-ins from commercial VPNs or home internet proxies, and on scripted "FileAccessed" events in SharePoint and OneDrive. Do not rely on download events alone.
7. After a suspected takeover, revoke all sessions and tokens, remove unknown sign-in methods and passkeys, and check the mailbox for deleted security notices. A password reset does not end a stolen session.
8. Watch for new domains that combine the company's name with "passkey," "SSO," or "key."

## Sources & References

- [Microsoft: Passkey-themed social engineering leads to identity and cloud compromise](https://microsoft.com/en-us/security/blog/2026/09/09/passkey-themed-social-engineering-leads-identity-cloud-compromise) — Microsoft, 2026-09-09
- [Okta: Vishing actors target Entra passkey enrollment](https://www.okta.com/blog/threat-intelligence/vishing-actors-target-microsoft-entra-passkey-enrollment-/) — Okta, 2026-07-05
- [Google Cloud: UNC6671 Rebrands: Multi-Brand Vishing Extortion Targets Financial Services and Enterprise Cloud Environments](https://cloud.google.com/blog/topics/threat-intelligence/unc6671-targets-financial-services-and-enterprise-cloud-environments) — Google Cloud, 2026-08-06
- [Google Cloud: Welcome to BlackFile: Inside a Vishing Extortion Operation](https://cloud.google.com/blog/topics/threat-intelligence/blackfile-vishing-extortion-operation) — Google Cloud, 2026-05-15
- [Palo Alto Networks Unit 42: Dialing for Data: Inside the Com's High-Profile Heists](https://unit42.paloaltonetworks.com/com-affiliate-vishing-attacks/) — Palo Alto Networks Unit 42, 2026-11-20
- [Palo Alto Networks Unit 42: The Com's Identity-Centric Extortion Operations Are Using Cloud-Enabled Lateral Movement](https://unit42.paloaltonetworks.com/identity-extortion-cloud-lateral-movement/) — Palo Alto Networks Unit 42, 2026-12-18
- [ReliaQuest: Helix, a New Name in the Data Extortion Ecosystem?](https://reliaquest.com/blog/threat-spotlight-helix-new-name-in-data-extortion-ecosystem) — ReliaQuest, 2026-07-10
- [GuidePoint Security: Bird Watching: Characterizing the Infrastructure and Behavior of Falcon-branded Extortion Operations](https://www.guidepointsecurity.com/blog/characterizing-infrastructure-behavior-falcon-branded-extortion/) — GuidePoint Security, 2026-08-18
- [CERT-EU: Cyber Brief 26-08 - July 2026](https://cert.europa.eu/publications/threat-intelligence/cb26-08/) — CERT-EU, 2026-08-03
- [CERT-EU: Cyber Brief 26-10 - September 2026](https://cert.europa.eu/publications/threat-intelligence/cb26-10/) — CERT-EU, 2026-10-02
- [The Register: Pink is the latest goon squad to use fake helpdesk calls to steal creds](https://theregister.com/cyber-crime/2026/06/04/pink-is-the-latest-goon-squad-to-use-fake-helpdesk-calls-to-steal-creds/5251434) — The Register, 2026-06-04
- [BleepingComputer: Hedge fund cyberattacks tied to BlackFile-linked UNC6671 extortion group](https://bleepingcomputer.com/news/security/hedge-fund-cyberattacks-tied-to-blackfile-linked-unc6671-extortion-group) — BleepingComputer, 2026-08-06
- [SiliconANGLE: Blackstone, KKR and CME targeted in vishing wave tied to BlackFile crew](https://siliconangle.com/2026/08/06/blackstone-kkr-cme-targeted-vishing-wave-tied-blackfile-crew/) — SiliconANGLE, 2026-08-06
