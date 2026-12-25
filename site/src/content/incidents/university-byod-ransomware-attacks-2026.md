---
eventId: "TP-2026-0478"
title: "Attacks Claimed by the BYOD Group on UNM Health, Vanderbilt and Michigan State"
date: 2026-10-26
attackType: "Ransomware and data extortion"
severity: high
sector: "Education and Healthcare"
geography: "United States"
threatActor: "BYOD (claimed)"
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "ummc-medusa-ransomware-2026"
  - "instructure-canvas-free-for-teacher-account-compromise-2026"
tags:
  - "byod"
  - "ransomware"
  - "data-extortion"
  - "higher-education"
  - "healthcare"
  - "university-of-new-mexico"
  - "vanderbilt-university"
  - "michigan-state-university"
  - "ambulance-diversion"
sources:
  - url: "https://hscnews.unm.edu/news/ambulance-traffic-diverted-clinical-appointments-cancelled-and-classes-cancelled-due-to-cybersecurity-issue-at-unm-hsc"
    publisher: "UNM Health Sciences Center"
    publisherType: community
    reliability: R1
    publicationDate: "2026-10-28"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://news.vanderbilt.edu/2026/11/09/nov-9-active-cybersecurity-incident-updates/"
    publisher: "Vanderbilt University"
    publisherType: community
    reliability: R1
    publicationDate: "2026-11-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://news.vanderbilt.edu/cybersecurity-incident-faqs/"
    publisher: "Vanderbilt University"
    publisherType: community
    reliability: R1
    publicationDate: "2026-12-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://tech.msu.edu/news/2026/10/required-password-reset-for-all-msu-accounts/"
    publisher: "Michigan State University"
    publisherType: community
    reliability: R1
    publicationDate: "2026-10-01"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.trendaisecurity.com/en-us/resources-insights/trendai-security-blog/byod-ransomware-hospitals-universities"
    publisher: "TrendAI"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://statenews.com/article/2026/11/msu-working-with-fbi-to-investigate-nov-3-cybersecurity-threat"
    publisher: "The State News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.yahoo.com/news/us/articles/hackers-renew-claims-massive-msu-175032472.html"
    publisher: "WZZM 13"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-01"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.govtech.com/security/no-concessions-to-hackers-in-unm-health-center-attack"
    publisher: "Albuquerque Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/new-mexico-cyberattack-hospital"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/michigan-state-university-byod-gang-cyber-incident"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bankinfosecurity.com/hospital-cyberattacks-bring-disruptions-legal-fallout-a-33265"
    publisher: "BankInfoSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cyberscoop.com/vanderbilt-university-ransomware-attack-byod/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.newschannel5.com/news/first-class-action-lawsuit-filed-against-vanderbilt-university-following-massive-campus-cyberattack"
    publisher: "NewsChannel 5 Nashville"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-12"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: possible
    evidence: "The group offered free decryption keys after the UNM attack and claims to have encrypted Vanderbilt databases. Neither institution has confirmed encryption."
---

## Summary

An extortion group calling itself BYOD claimed attacks on three US university systems between October 26 and November 9, 2026.

- **University of New Mexico (UNM) Health Sciences Center, October 26:** ambulances were diverted for two hours, and appointments and classes were canceled.
- **Michigan State University (MSU), early November:** the group listed the university on its leak site. MSU later said that contact and demographic details of some students and employees may have been exposed.
- **Vanderbilt University, November 9:** staff and students were told to shut down university devices. Some systems were still limited in mid-December.

**Most of what is known about data theft comes from the group itself.** None of the three institutions has confirmed the amounts it claims. The statements reviewed do not confirm ransomware either: UNM and Vanderbilt speak of a cybersecurity event and a cyberattack.

BYOD is a relatively new group. Researchers and reporters first noticed it in September 2026. The name matches the common short form of "bring your own device", but the group has not explained it, and TrendAI found nothing public that links the two.

## Technical Analysis

No source read explains how the attackers got into UNM or Vanderbilt. TrendAI, a security company that reviewed the group's activity on November 18, found no software flaw tied to any BYOD attack. It also found no published malware samples or technical indicators.

### What the institutions say

UNM says the attack affected some end-user devices and did not reach core systems or servers. Vanderbilt says that university devices, systems and cloud services may have been affected. In November it wrote to people whose laptops had been compromised.

### What the group says

BYOD claims far more. It says it compromised 36,000 systems at UNM's hospitals and main campus. TrendAI records further claims of control over UNM's Windows domain and Microsoft cloud accounts, and of encrypted databases at Vanderbilt. The institutions have not confirmed these claims, and UNM's own account is much narrower.

Computers at UNM and Vanderbilt reportedly played audio messages from the attackers. How that was done is not known.

### Michigan State's two events

MSU made everyone reset their passwords on October 1, 2026, after suspicious activity that it described as a possible credential compromise. Early reports connected this to BYOD's later claim. An MSU spokesperson has since said there is no reason to believe the two are linked. TrendAI's review, published two days after that statement was reported, still treats stolen credentials as the group's way into MSU.

## Attack Chain

### Stage 1: Access

The entry route is not public for any of the three institutions.

### Stage 2: Disruption

At UNM, containment began at about 11 a.m. on October 26, and nonessential staff and students were sent off campus. Vanderbilt told users to shut down university devices and leave campus Wi-Fi on the morning of November 9. No comparable outage was reported at MSU.

### Stage 3: Claimed data theft

BYOD claims to hold patient, student and employee records from UNM, more than one million Social Security numbers from Vanderbilt, and data on 1.3 million current and former MSU students.

### Stage 4: Extortion

The group posted each institution on its leak site. After the UNM attack it apologized, said it had not known that the machines were used for patient care, and offered free decryption keys. It said it would keep the data.

Reports differ on a sum of $2,500. BankInfoSecurity quotes the group as offering to pay patients up to that amount for the inconvenience. The Record says the group wanted people to pay it to have their data destroyed. UNM said it did not pay, and warned the public not to respond to any such contact.

## Impact Assessment

### UNM Health Sciences Center

- Ambulances were diverted from 12:30 to 2:30 p.m. on October 26. Hospitals stayed open.
- Clinic appointments and outpatient surgeries were called off for the rest of that day. Clinics reopened on October 27.
- Classes at four health colleges resumed on October 28.
- UNM Health said in late October that it did not yet know whether patient data had been compromised. No later finding was found in searches up to December 25.

UNM's hospital is the state's only Level 1 trauma center.

### Vanderbilt University

- Wi-Fi returned on the evening of November 9, and email and other key services the next day.
- A password reset became mandatory for all users.
- Box file storage returned on November 19. Vanderbilt's FAQ says Microsoft services were back as of November 30.
- In December, some links with Vanderbilt Health, the separately run medical center, were still restricted.
- The university's FAQ, with notices dated up to December 16, says it is still determining what data, if any, was accessed.

A former student and employee filed a proposed class action within days of the attack.

### Michigan State University

MSU says that contact and demographic information of some current and former students and employees may have been exposed. It has not given a number or confirmed the group's claim about passwords. On December 1, WZZM reported that BYOD appeared to have made the data it claims to hold available for download. The station had not verified it. Three proposed class actions against MSU were dropped, and could be filed again.

## Attribution

BYOD claimed all three attacks on its leak site. The institutions' statements read here do not name the group. TrendAI and the news reports rely mainly on the group's posts, on the ransom note and audio messages seen at some sites, and on the timing.

The FBI is investigating the UNM attack and is working with MSU. Vanderbilt says it is working with federal law enforcement. No arrest or charge was found in searches up to December 25, 2026, and no source read says who is behind the name or where they are.

TrendAI counted at least nine organizations claimed by the group between October 5 and November 9. They include Trump Mobile, IHG Hotels and Resorts, and the Texas Health and Human Services Commission. A listing on a leak site is not proof of an attack.

## Timeline

### 2026-10-01 — MSU Password Reset

MSU requires new passwords for all accounts after suspicious activity. It later says it has no reason to link this to the November events.

### 2026-10-26 — UNM Attack

UNM Health Sciences Center diverts ambulances, cancels appointments and classes, and notifies law enforcement. BYOD claims the attack that evening.

### 2026-10-28 — UNM Back in Operation

UNM says clinical services are fully working and that it made no concessions to the group.

### 2026-11-01 — MSU Listed

BYOD adds MSU to its leak site. The Record dates this to the evening of November 1, and The State News to November 2. MSU itself refers to a threat on November 3.

### 2026-11-09 — Vanderbilt Attack

Vanderbilt tells users to shut down devices and disconnect from Wi-Fi. BYOD claims the attack.

### 2026-11-16 — MSU Reports Possible Exposure

The State News reports that MSU's first assessment found contact and demographic information may have been exposed.

### 2026-11-18 — Vanderbilt Notifies Laptop Users

Vanderbilt begins emailing people whose laptops were compromised.

### 2026-12-01 — MSU Claims Renewed

WZZM reports that the group appears to have offered data for download.

## Remediation & Mitigation

### For students, patients and staff

- Do not reply to, click on or pay anyone who claims to hold your data. UNM asks people to keep such messages and report them to the FBI's Internet Crime Complaint Center (IC3).
- Be careful with offers of compensation. UNM warns that they may be false.
- As a general step, consider freezing your credit. You do not need to wait for a breach to be confirmed.
- Get news from the university's own website.

### For universities and hospitals

TrendAI's advice for this group includes:

- Cut the number of administrator accounts, and keep them apart from everyday accounts.
- Use sign-in methods that resist phishing, and require number matching for approval prompts.
- Protect the systems that link on-site accounts to cloud accounts as carefully as domain controllers.
- Watch for unexpected changes to group policies, privileged groups and cloud roles, and for bursts of sign-in prompts.
- Review remote access tools and contractor access.
- Keep offline backups of identity systems and practice restoring them.
- Prepare simple instructions on what to shut down, and practice hospital work without computers.

## Sources & References

- [UNM Health Sciences Center: UNM Warns Public Not to Engage with Any Groups Claiming Responsibility for Cybersecurity Threat](https://hscnews.unm.edu/news/ambulance-traffic-diverted-clinical-appointments-cancelled-and-classes-cancelled-due-to-cybersecurity-issue-at-unm-hsc) — UNM Health Sciences Center, 2026-10-28
- [Vanderbilt University: Active Cybersecurity Incident Updates](https://news.vanderbilt.edu/2026/11/09/nov-9-active-cybersecurity-incident-updates/) — Vanderbilt University, 2026-11-19
- [Vanderbilt University: Cybersecurity Incident FAQs](https://news.vanderbilt.edu/cybersecurity-incident-faqs/) — Vanderbilt University, 2026-12-16
- [Michigan State University: Required Password Reset for All MSU Accounts](https://tech.msu.edu/news/2026/10/required-password-reset-for-all-msu-accounts/) — Michigan State University, 2026-10-01
- [TrendAI: BYOD Ransomware: An Identity-First Extortion Campaign Moving Into Hospitals and Universities](https://www.trendaisecurity.com/en-us/resources-insights/trendai-security-blog/byod-ransomware-hospitals-universities) — TrendAI, 2026-11-18
- [The State News: MSU working with FBI to investigate Nov. 3 cybersecurity threat](https://statenews.com/article/2026/11/msu-working-with-fbi-to-investigate-nov-3-cybersecurity-threat) — The State News, 2026-11-16
- [WZZM 13: Hackers renew claims of massive MSU data breach as three federal lawsuits are dropped](https://www.yahoo.com/news/us/articles/hackers-renew-claims-massive-msu-175032472.html) — WZZM 13, 2026-12-01
- [Albuquerque Journal: No Concessions to Hackers in UNM Health Center Attack](https://www.govtech.com/security/no-concessions-to-hackers-in-unm-health-center-attack) — Albuquerque Journal, 2026-10-29
- [The Record: University of New Mexico restores hospital systems, urges no contact with hackers](https://therecord.media/new-mexico-cyberattack-hospital) — The Record, 2026-10-29
- [The Record: Michigan State cyber incident claimed by ransomware gang behind recent hospital attack](https://therecord.media/michigan-state-university-byod-gang-cyber-incident) — The Record, 2026-11-02
- [BankInfoSecurity: Hospital Cyberattacks Bring Disruptions, Legal Fallout](https://www.bankinfosecurity.com/hospital-cyberattacks-bring-disruptions-legal-fallout-a-33265) — BankInfoSecurity, 2026-10-30
- [CyberScoop: Vanderbilt University reels following ransomware attack claimed by BYOD group](https://cyberscoop.com/vanderbilt-university-ransomware-attack-byod/) — CyberScoop, 2026-11-10
- [NewsChannel 5 Nashville: First Class-Action Lawsuit filed against Vanderbilt University following massive campus cyberattack](https://www.newschannel5.com/news/first-class-action-lawsuit-filed-against-vanderbilt-university-following-massive-campus-cyberattack) — NewsChannel 5 Nashville, 2026-11-12
