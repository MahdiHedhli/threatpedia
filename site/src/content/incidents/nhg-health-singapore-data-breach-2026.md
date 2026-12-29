---
eventId: "TP-2026-0560"
title: "NHG Health Singapore Customer Management System Breach"
date: 2026-12-24
attackType: "Data Breach"
severity: high
sector: "Healthcare"
geography: "Singapore"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "changi-airport-group-data-breach-2026"
  - "adapthealth-data-breach-2026"
tags:
  - "nhg-health"
  - "synapxe"
  - "singapore"
  - "healthcare"
  - "crm"
  - "third-party-risk"
  - "data-breach"
sources:
  - url: "https://www.csa.gov.sg/news-events/press-releases/open-letter-from-the-commissioner-of-cybersecurity-to-leaders-of-organisations-in-singapore-on-the-cyber-threat/"
    publisher: "Cyber Security Agency of Singapore"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://sg.news.yahoo.com/personal-1-1m-people-accessed-074145140.html"
    publisher: "The Straits Times via Yahoo News Singapore"
    publisherType: media
    reliability: R1
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.asiaone.com/singapore/nhg-data-breach"
    publisher: "AsiaOne"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://theindependent.sg/what-i-have-been-dreading-has-happened-singapore-health-minister-ong-ye-kung-says-around-1-1-million-residents-data-may-have-been-breached"
    publisher: "The Independent Singapore"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/singapore-healthcare-data-breach-impacts-11-million-people"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.thestar.com.my/aseanplus/aseanplus-news/2026/12/25/personal-information-of-11-million-people-accessed-in-nhg-health-cyberbreach"
    publisher: "The Straits Times via The Star"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.malaymail.com/news/singapore/2026/12/29/singapores-largest-private-healthcare-group-hit-by-data-breach-four-hospital-websites-down/248852"
    publisher: "Malay Mail"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-29"
    accessDate: "2026-12-29"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "The minister said the intruder came through an internet-facing feedback survey application, and NHG Health and Synapxe point to a weakness in a vendor service used for surveys. The exact cause was still under investigation on December 24."
  - techniqueId: "T1550"
    techniqueName: "Use Alternate Authentication Material"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: possible
    evidence: "The joint statement says a session key was misused, which made unauthorized access look like authorized access. The mechanism has not been described."
  - techniqueId: "T1213.004"
    techniqueName: "Customer Relationship Management Software"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "NHG Health and Synapxe say personal information in the customer relationship management system was accessed without authorization three times."
---

## Summary

NHG Health, a public healthcare group that serves central and northern Singapore, said on December 24, 2026, that personal information of about 1.1 million people had been accessed in its customer relationship management system. The intrusions took place on three occasions in August and September 2026 and were found on December 22.

The information consists of names, contact details, national identity card (NRIC) numbers, ages, and administrative codes for chronic diseases. The group and Synapxe, the national health technology agency that runs its systems, say medical records and payment details are kept elsewhere and were not accessed.

Health Minister Ong Ye Kung said the intruder came in through an internet-facing survey application. The joint statement by NHG Health and Synapxe refers to a weakness tied to a vendor's survey service, without naming the vendor. The minister said there was no evidence so far that data had been downloaded, taken out, or altered, and that no ransom demand had been received. He called it possibly an opportunistic attack that used AI tools. The precise cause was still being investigated.

## Technical Analysis

### The affected system

The customer relationship management system handles administrative contact with patients and residents. It is hosted in an external cloud environment, separate from Singapore's critical healthcare systems and medical records.

### How access was gained

Two elements have been made public:

- **A weakness in an application.** The joint statement ties it to a vendor service used for customer experience surveys. The minister said the survey application could be reached from the internet and went into use in June.
- **A misused session key.** A session key identifies a user or program that has already been approved. Its misuse made it hard to tell permitted access from unauthorized access, which may help explain why the intrusions were not noticed for months.

The minister named NTT, Avanade, Microsoft, Sitecore, and Vercel among the vendors involved with the application. He did not say what each one supplied or whose product contained the weakness. Being named does not mean that a company was at fault. No CVE number has been published.

A regular security update was installed in October, and no intrusion was detected after it. Officials have not said whether that update closed the weakness.

### What was and was not accessed

| Accessed | Not accessed, according to NHG Health and Synapxe |
| --- | --- |
| Names | Patient medical records |
| Contact details | Credit card details |
| NRIC numbers | Banking details |
| Ages | Medication records, hospital stays, and diagnostic reports |
| Administrative codes for chronic diseases | |

The chronic disease codes were described as operational data. They are still health-related, because a code linked to a named person can point to a condition.

## Attack Chain

### Stage 1: Initial access

An unknown party got in through the survey application, according to the minister. The three intrusions took place in August and September 2026. The sources reviewed do not give the exact days.

### Stage 2: Use of a session key

A session key was misused to reach the customer relationship management system.

### Stage 3: Access to personal information

Records covering about 1.1 million people were accessed. Whether they were copied is not established: the minister reported no evidence of downloading or exfiltration as of December 24.

### Stage 4: Discovery

A cybersecurity threat check on December 22 turned up the unusual access. A review of older logs then showed the three intrusions.

## Impact Assessment

**People.** NRIC numbers do not change, so their exposure has lasting value for impersonation. Combined with contact details, age, and a health-related code, they could make a fraudulent call or message more convincing. NHG Health urged people to watch for identity fraud and phishing. No misuse of the data had been reported in the sources reviewed as of December 25.

**Accessed or stolen.** The figure of 1.1 million counts people whose information was accessed. It should not be read as a count of stolen records. The absence of evidence of theft is also an early finding, made two days after discovery and about three months after the last known intrusion.

**Services.** Customer experience surveys were taken offline. No disruption to patient care was reported.

**Other health groups.** Initial checks found no similar breach in the equivalent systems at SingHealth and the National University Health System, the minister said. On December 29, Malay Mail reported that IHH Healthcare, a private hospital group, had found unauthorized access to some of its websites and to some information sent through online contact and feedback forms. IHH said the websites of its four Singapore hospitals were not breached and that it had restricted access to them as a precaution. The report does not link the matter to the NHG Health case.

## Attribution

No one has been identified. The minister's remark about AI tools was tentative, and BleepingComputer noted that the authorities had not said whether any particular tool was used. No group was found to have claimed the intrusion in the sources reviewed.

The disclosure came one day after the Cyber Security Agency of Singapore (CSA) raised the National Cyber Threat Alert Level. Its open letter of December 23 cited a surge in incidents in the country, many of them breaches of personal data, and said AI had changed the speed and cost of attacks. The letter does not mention NHG Health or the health sector.

## Timeline

### 2026-06 — Application goes into use
The feedback survey application is commissioned, according to the minister.

### 2026-08 to 2026-09 — Three intrusions
The customer relationship management system is accessed without authorization on three occasions.

### 2026-10 — Security update
A regular update is installed. No intrusion is detected afterward.

### 2026-12-22 — Discovery
A threat check finds unusual access. The account involved is disabled.

### 2026-12-23 — National alert level raised
CSA raises the alert level and asks organizations to reduce internet exposure and fix weaknesses quickly. The Personal Data Protection Commission says it will step up enforcement.

### 2026-12-24 — Public disclosure
NHG Health and Synapxe issue a joint statement and apologize. The minister posts his own account and says the subject will be addressed in Parliament in January.

## Remediation & Mitigation

NHG Health and Synapxe disabled the affected account, took the surveys offline, and said they were adding checks and safeguards for internet-facing systems. They reported the case to CSA, the Personal Data Protection Commission, and the police. The minister said his ministry had increased the frequency of security updates and begun using AI to test its systems.

**For people who have used NHG Health services:**

- Treat unexpected calls, messages, and emails that mention your health or identity number with caution.
- Do not share passwords or one-time codes, and do not follow links in unexpected messages.
- Check any contact that claims to come from NHG Health or a government agency by using the details on the organization's official website.

The sources reviewed do not say whether each affected person will be contacted directly.

**For organizations**, these general points follow from the case:

- List every outside service that can read a customer database, including survey and feedback tools, and limit each to the fields it needs.
- Avoid linking identity numbers and health-related codes to contact systems.
- Issue short-lived, narrowly limited keys to connected applications, and be able to cancel them quickly.
- Log bulk reads through connected applications and review them regularly. Alerts on unusual volume can help when the access itself looks legitimate.

## Sources & References

- [Cyber Security Agency of Singapore: Open Letter from the Commissioner of Cybersecurity to Leaders of Organisations in Singapore on the Cyber Threat](https://www.csa.gov.sg/news-events/press-releases/open-letter-from-the-commissioner-of-cybersecurity-to-leaders-of-organisations-in-singapore-on-the-cyber-threat/) — Cyber Security Agency of Singapore, 2026-12-23
- [The Straits Times via Yahoo News Singapore: Personal info of 1.1m people accessed in cyberbreach of NHG Health's customer management system](https://sg.news.yahoo.com/personal-1-1m-people-accessed-074145140.html) — The Straits Times via Yahoo News Singapore, 2026-12-24
- [AsiaOne: About 1.1m people affected in NHG Health customer system cyber breach](https://www.asiaone.com/singapore/nhg-data-breach) — AsiaOne, 2026-12-24
- [The Independent Singapore: 'What I have been dreading has happened' — Singapore Health Minister Ong Ye Kung says around 1.1 million residents' data may have been breached](https://theindependent.sg/what-i-have-been-dreading-has-happened-singapore-health-minister-ong-ye-kung-says-around-1-1-million-residents-data-may-have-been-breached) — The Independent Singapore, 2026-12-24
- [BleepingComputer: Singapore healthcare data breach impacts 1.1 million people](https://bleepingcomputer.com/news/security/singapore-healthcare-data-breach-impacts-11-million-people) — BleepingComputer, 2026-12-24
- [The Straits Times via The Star: Personal information of 1.1 million people accessed in NHG Health cyberbreach](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/12/25/personal-information-of-11-million-people-accessed-in-nhg-health-cyberbreach) — The Straits Times via The Star, 2026-12-25
- [Malay Mail: IHH Healthcare restricts access to four Singapore hospital websites as cybersecurity precaution](https://www.malaymail.com/news/singapore/2026/12/29/singapores-largest-private-healthcare-group-hit-by-data-breach-four-hospital-websites-down/248852) — Malay Mail, 2026-12-29
