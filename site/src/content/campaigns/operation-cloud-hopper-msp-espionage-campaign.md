---
campaignId: "TP-CAMP-2016-0001"
title: "Operation Cloud Hopper: APT10 Managed Service Provider Espionage Campaign"
startDate: 2014-01-01
endDate: 2018-12-20
ongoing: false
attackType: "Cyber Espionage via MSP Pivot"
severity: high
sector: "Technology / Managed Services"
geography: "Global"
threatActor: "APT10"
attributionConfidence: A1
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-06
cves: []
relatedIncidents: []
tags:
  - "apt10"
  - "cloud-hopper"
  - "msp"
  - "china"
  - "espionage"
  - "managed-service-provider"
  - "menupass"
sources:
  - url: "https://www.justice.gov/opa/pr/two-chinese-hackers-associated-ministry-state-security-charged-global-computer-intrusion"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2018-12-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.gov.uk/government/news/uk-and-allies-reveal-global-scale-of-chinese-cyber-campaign"
    publisher: "UK Government"
    publisherType: government
    reliability: R1
    publicationDate: "2018-12-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.consilium.europa.eu/en/policies/sanctions-against-cyber-attacks/timeline-sanctions-cyber-attacks/"
    publisher: "Council of the European Union"
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.hugheshubbard.com/news-insights/insights/first-ever-eu-economic-sanctions-adopted-following-cyber-attacks"
    publisher: "Hughes Hubbard & Reed"
    publisherType: research
    reliability: R2
    publicationDate: "2020-09-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ncsc.gov.uk/files/AA22-131A_Protecting_Against_Cyber_Threats_to_MSPs_and_their_Customers.pdf"
    publisher: "UK NCSC"
    publisherType: government
    reliability: R1
    publicationDate: "2022-05-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://pwc.co.uk/cyber-security/pdf/pwc-uk-operation-cloud-hopper-report-april-2021.pdf"
    publisher: "PwC"
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-04-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.baesystems.com/en-uk/insight/apt10-operation-cloud-hopper"
    publisher: "BAE Systems"
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-04-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G0045/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/dhs-warns-attacks-managed-service-providers/amp/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2018-10-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/five-eyes-nations-blame-china-apt10-attacks/amp/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2018-12-21"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1199"
    techniqueName: "Trusted Relationship"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK, PwC, and the U.S. indictment describe service providers' access being used to reach their clients."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "PwC and MITRE ATT&CK describe legitimate accounts, including ones shared between providers and clients."
  - techniqueId: "T1021.001"
    techniqueName: "Remote Desktop Protocol"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "PwC describes Remote Desktop sessions into systems on both provider and client networks."
  - techniqueId: "T1560.001"
    techniqueName: "Archive via Utility"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "PwC describes stolen data packed into RAR and TAR archives."
  - techniqueId: "T1074.002"
    techniqueName: "Remote Data Staging"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK and PwC describe data held on provider or other victim systems before it was taken out."
---

## Executive Summary

Operation Cloud Hopper was a Chinese espionage campaign against managed service providers (MSPs), the companies that run other companies' computer systems. By breaking into the providers, the attackers could reach the networks of many clients at once.

The group behind it is [APT10](/threat-actors/apt10/), also known as menuPass and Stone Panda. PwC and BAE Systems described the campaign in April 2017. In December 2018 the U.S. Justice Department charged two alleged members, and the UK government said that APT10 had acted for China's Ministry of State Security (MSS). In 2020 the European Union placed sanctions on a company and two people over the operation.

U.S. prosecutors say the affected companies were in at least 12 countries and in fields that ranged from banking and healthcare to mining and car parts.

## Technical Analysis

**Start date.** U.S. prosecutors say the work against providers began in or about 2014. PwC says that several providers were almost certainly targeted from 2016 onward and that it probably started as early as 2014. BAE Systems investigated from late 2016.

**Way in.** The public accounts reviewed do not explain how the first providers were breached. PwC says that APT10 usually begins with a targeted email. Once inside, the attackers used genuine accounts belonging to the provider or to the local network.

**Tools.** PwC sorts the malware into two groups:

- Light, disposable tools for getting a foothold: ChChes, probably RedLeaves, and, in earlier years, EvilGrab.
- Tools for staying on important systems: Poison Ivy, PlugX, and an altered version of the open-source Quasar.

The attackers also loaded password-stealing tools such as Mimikatz through DLL side-loading, a trick in which a legitimate signed program is made to load malicious code.

**Moving and stealing.** They used Remote Desktop to work on systems in both provider and client networks. Stolen data was packed into RAR or TAR archives, often in the Recycle Bin folder. It then passed through the provider's network or another victim's before the attackers collected it.

## Attack Chain

### Stage 1: Inside the Provider

The attackers installed malware that posed as legitimate files. It let them watch computers and collect user names and passwords.

### Stage 2: From Provider to Client

With stolen administrator accounts, they moved from the provider's systems to its clients'.

### Stage 3: Collection

They looked for data of interest, copied it, and packed it into archives.

### Stage 4: Removal

They moved the archives from one compromised system to another, then to computers under their control.

## MITRE ATT&CK Mapping

**T1199 - Trusted Relationship (Initial Access)**: MITRE ATT&CK, PwC, and the U.S. indictment describe service providers' access being used to reach their clients.

**T1078 - Valid Accounts (Initial Access)**: PwC and MITRE ATT&CK describe legitimate accounts, including ones shared between providers and clients.

**T1021.001 - Remote Desktop Protocol (Lateral Movement)**: PwC describes Remote Desktop sessions into systems on both provider and client networks.

**T1560.001 - Archive via Utility (Collection)**: PwC describes stolen data packed into RAR and TAR archives.

**T1074.002 - Remote Data Staging (Collection)**: MITRE ATT&CK and PwC describe data held on provider or other victim systems before it was taken out.

## Timeline

### 2014 — Start, According to U.S. Prosecutors

The exact date is not known.

### 2017-04-04 — Public Reports

PwC and BAE Systems published their findings and named APT10.

### 2018-10 — U.S. Warning

In early October, the U.S. Department of Homeland Security warned that an advanced group was trying to break into providers around the world. The alert did not name the group. Security companies linked the activity to APT10.

### 2018-12-20 — Charges and Attribution

The Justice Department announced charges against Zhu Hua and Zhang Shilong. The same day, the UK said that APT10 had acted on behalf of the MSS. Canada and New Zealand also tied the activity to the ministry, and Australia and Japan issued their own statements.

### 2020-07-30 — European Union Sanctions

The EU sanctioned Gao Qiang and Zhang Shilong for taking part in the operation, and the company Huaying Haitai for supporting it.

### 2026-05-11 — Sanctions Extended

The Council of the European Union announced that it had extended its cyber sanctions until May 18, 2027.

## Remediation & Mitigation

In May 2022, agencies in the United Kingdom, Australia, Canada, New Zealand, and the United States published joint advice on attacks through service providers.

For organizations that use a provider:

- Require multifactor authentication on every provider account that can reach your systems, and write this into the contract.
- Limit those accounts to the systems the provider manages. Keep them out of internal administrator groups.
- Give the provider one dedicated, secure connection, such as a separate VPN, and keep it apart from the rest of the network.
- Disable the provider's accounts when the contract ends.
- Keep the most important logs for at least six months, and make sure you can see what the provider does.
- State in the contract how and when the provider must tell you about an incident.

For providers:

- Never reuse administrator passwords across clients.
- Keep each client's data separate from other clients' and from internal networks.
- Log activity on the systems used to deliver services.

**Attribution and open questions.** U.S. prosecutors say Zhu and Zhang worked for Huaying Haitai in Tianjin and acted in association with the MSS's Tianjin bureau. They are charged with conspiracy to commit computer intrusions, conspiracy to commit wire fraud, and aggravated identity theft. The charges are allegations, and both defendants are presumed innocent unless proven guilty.

On December 24, 2026, the ANEL backdoor was removed from this page, because the reviewed accounts of the campaign do not mention it. Two source addresses that do not open were also removed, and so was a claim that six governments made one joint attribution statement. They issued separate ones.

## Sources & References

- [U.S. Department of Justice: Two Chinese Hackers Associated With the Ministry of State Security Charged with Global Computer Intrusion Campaigns](https://www.justice.gov/opa/pr/two-chinese-hackers-associated-ministry-state-security-charged-global-computer-intrusion) — U.S. Department of Justice, 2018-12-20
- [UK Government: UK and allies reveal global scale of Chinese cyber campaign](https://www.gov.uk/government/news/uk-and-allies-reveal-global-scale-of-chinese-cyber-campaign) — UK Government, 2018-12-20
- [Council of the European Union: Timeline - Sanctions against cyber-attacks](https://www.consilium.europa.eu/en/policies/sanctions-against-cyber-attacks/timeline-sanctions-cyber-attacks/) — Council of the European Union, 2026-05-11
- [Hughes Hubbard & Reed: First Ever EU Economic Sanctions Adopted Following Cyber Attacks](https://www.hugheshubbard.com/news-insights/insights/first-ever-eu-economic-sanctions-adopted-following-cyber-attacks) — Hughes Hubbard & Reed, 2020-09-08
- [UK NCSC: Protecting Against Cyber Threats to Managed Service Providers and their Customers](https://www.ncsc.gov.uk/files/AA22-131A_Protecting_Against_Cyber_Threats_to_MSPs_and_their_Customers.pdf) — UK NCSC, 2022-05-11
- [PwC: Operation Cloud Hopper](https://pwc.co.uk/cyber-security/pdf/pwc-uk-operation-cloud-hopper-report-april-2021.pdf) — PwC, 2017-04-04
- [BAE Systems: APT10 - Operation Cloud Hopper](https://www.baesystems.com/en-uk/insight/apt10-operation-cloud-hopper) — BAE Systems, 2017-04-04
- [MITRE ATT&CK: menuPass](https://attack.mitre.org/groups/G0045/) — MITRE ATT&CK, 2026-07-31
- [SecurityWeek: DHS Warns of Attacks on Managed Service Providers](https://www.securityweek.com/dhs-warns-attacks-managed-service-providers/amp/) — SecurityWeek, 2018-10-04
- [SecurityWeek: 'Five Eyes' Nations Blame China for APT10 Attacks](https://www.securityweek.com/five-eyes-nations-blame-china-apt10-attacks/amp/) — SecurityWeek, 2018-12-21
