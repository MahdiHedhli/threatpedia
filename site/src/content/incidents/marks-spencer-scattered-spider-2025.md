---
eventId: TP-2025-0001
title: "Marks & Spencer Ransomware Attack Linked to Scattered Spider and DragonForce"
date: 2025-04-22
attackType: Ransomware
severity: critical
sector: Retail & Consumer
geography: United Kingdom
threatActor: Scattered Spider
attributionConfidence: A4
reviewStatus: "under_review"
confidenceGrade: C
generatedBy: ai_ingestion
generatedDate: 2025-04-14
cves: []
relatedSlugs: []
tags:
  - ransomware
  - scattered-spider
  - retail
  - united-kingdom
  - dragonforce
  - social-engineering
sources:
  - url: https://committees.parliament.uk/oralevidence/16268/html
    publisher: UK Parliament
    publisherType: government
    reliability: R1
    publicationDate: "2025-07-08"
    accessDate: "2026-12-24"
    archived: false
  - url: https://nationalcrimeagency.gov.uk/news/retail-cyber-attacks-nca-arrest-four-for-attacks-on-m-s-co-op-and-harrods
    publisher: UK National Crime Agency
    publisherType: government
    reliability: R1
    publicationDate: "2025-07-10"
    accessDate: "2026-12-24"
    archived: false
  - url: https://corporate.marksandspencer.com/media/press-releases/cyber-incident-further-update-0
    publisher: Marks & Spencer
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-04-25"
    accessDate: "2026-12-24"
    archived: false
  - url: https://corporate.marksandspencer.com/cyber-update
    publisher: Marks & Spencer
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-05-08"
    accessDate: "2026-12-24"
    archived: false
  - url: https://corporate.marksandspencer.com/media/press-releases/half-year-results-26-weeks-ended-27-september-2025
    publisher: Marks & Spencer
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-11-05"
    accessDate: "2026-12-24"
    archived: false
  - url: https://corporate.marksandspencer.com/sites/marksandspencer/files/2026-05/fy26-rns.pdf
    publisher: Marks & Spencer
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-20"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.bleepingcomputer.com/news/security/marks-and-spencer-breach-linked-to-scattered-spider-ransomware-attack/amp/
    publisher: BleepingComputer
    publisherType: media
    reliability: R2
    publicationDate: "2025-04-28"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.bleepingcomputer.com/news/security/mands-confirms-social-engineering-led-to-massive-ransomware-attack/
    publisher: BleepingComputer
    publisherType: media
    reliability: R2
    publicationDate: "2025-07-08"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.computerweekly.com/news/366623085/MS-suspends-all-online-sales-as-cyber-attack-worsens
    publisher: Computer Weekly
    publisherType: media
    reliability: R2
    publicationDate: "2025-04-25"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.computerweekly.com/feature/One-year-on-from-the-MS-cyber-attack-What-did-we-learn
    publisher: Computer Weekly
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-16"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.itpro.com/security/cyber-attacks/m-and-s-customer-personal-data-stolen
    publisher: ITPro
    publisherType: media
    reliability: R2
    publicationDate: "2025-05-13"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.thebusinessdesk.com/westmidlands/news/2100123-four-arrested-over-cyberattacks-on-retail-giants-bailed
    publisher: TheBusinessDesk.com
    publisherType: media
    reliability: R2
    publicationDate: "2025-07-16"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.rte.ie/news/business/2025/0811/1527851-ms-restores-click-collect-services-15-weeks-after-hack
    publisher: RTÉ
    publisherType: media
    reliability: R2
    publicationDate: "2025-08-11"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.techradar.com/pro/security/m-and-s-drops-tcs-it-service-desk-contract-following-devastating-cyberattack
    publisher: TechRadar
    publisherType: media
    reliability: R2
    publicationDate: "2025-10-28"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1684.001
    techniqueName: Impersonation
    tactic: Stealth
    attack-version: "v19"
    confidence: confirmed
    evidence: "The M&S chairman told a parliamentary committee that the attackers got in through impersonation, and that a third party was part of the point of entry."
  - techniqueId: T1566.004
    techniqueName: Spearphishing Voice
    tactic: Initial Access
    attack-version: "v19"
    confidence: probable
    evidence: "A Huntress researcher quoted by Computer Weekly describes a phone call in which an attacker posed as an M&S employee and asked a third-party service desk for a password reset."
  - techniqueId: T1003.003
    techniqueName: NTDS
    tactic: Credential Access
    attack-version: "v19"
    confidence: probable
    evidence: "BleepingComputer's sources say the attackers stole the NTDS.dit file, which holds Windows domain password hashes."
  - techniqueId: T1486
    techniqueName: Data Encrypted for Impact
    tactic: Impact
    attack-version: "v19"
    confidence: probable
    evidence: "BleepingComputer's sources say DragonForce ransomware was used to encrypt virtual machines on VMware ESXi hosts."
---

## Summary

Marks & Spencer (M&S), a large British retailer, was hit by a cyberattack over the Easter weekend of April 2025. Attackers had entered on April 17 by impersonating someone with access; a third party was part of the point of entry. M&S took systems offline, stopped online orders for about six weeks, and later confirmed that customer data had been taken.

Media reports, based on unnamed sources, link the intrusion to people associated with [Scattered Spider](/threat-actors/scattered-spider/) and the encryption to [DragonForce](/threat-actors/dragonforce/) ransomware. M&S's chairman has mentioned DragonForce but has not confirmed the Scattered Spider link. Four people were arrested in July 2025, and no report of charges was found as of 2026-12-24.

M&S recorded £131.3 million in direct incident costs and £100 million in insurance proceeds for the year to March 2026.

## Technical Analysis

The fullest account from the company is the evidence its chairman, Archie Norman, gave to a parliamentary sub-committee on 2025-07-08. Norman said the first entry was through social engineering, meaning impersonation, and that M&S noticed the intruders two days later. M&S then shut systems down as a defense. The company did not describe encryption at that hearing.

Other technical details come from the press. BleepingComputer's sources say the attackers stole the NTDS.dit file, a database of Windows domain password hashes, and encrypted virtual machines on VMware ESXi hosts. They believed that about 150GB of data was stolen. M&S has not confirmed these points.

Accounts of the dates differ. BleepingComputer's sources put the first breach as early as February 2025 and the ransomware deployment on April 24. Norman gave April 17 for the entry and April 19 for its discovery.

## Attack Chain

### Stage 1: Impersonation

Muhammad Yahya Patel of the security firm Huntress told Computer Weekly that a caller posed as an M&S employee and asked a third-party service desk for a password reset. BleepingComputer names Tata Consultancy Services (TCS), which supplied help desk support, as the company believed to have been deceived. TCS says that it reviewed its own networks and that the vulnerabilities did not originate there. M&S did not name TCS in its evidence. M&S has since moved its service desk to another supplier. TCS calls that change unrelated to the attack, and both companies say the selection process began in January 2025.

### Stage 2: Credential Theft

According to BleepingComputer's sources, the stolen NTDS.dit file could be cracked offline to obtain passwords and move through the Windows domain.

### Stage 3: Encryption and Data Theft

The same sources describe DragonForce ransomware on ESXi hosts. M&S confirms the theft of customer data but has published no volume.

### Stage 4: Extortion

Norman declined to say whether a ransom was paid and said the subject had been fully shared with the National Crime Agency (NCA). He said M&S had decided early that its own staff would not deal with the attackers directly and had left that to professionals. BleepingComputer takes this to mean ransomware negotiators.

## Impact Assessment

- **Online sales:** Orders through the website and app stopped on 2025-04-25. Home delivery resumed gradually from June 10, and click and collect returned in the UK on August 11.
- **Stores:** Stores stayed open. Contactless payments and click and collect failed in the first days, and product availability suffered. Food margins fell because stock had to be allocated by hand, which raised waste.
- **Customer data:** M&S says contact details, dates of birth, and online order history could have been taken. It says no usable payment details or account passwords were included, and that it had no evidence of the data being shared. Customers were prompted to reset their passwords.
- **Profit:** Norman described £300 million as a gross estimate of lost profit, before insurance and other recoveries, and put the loss at about £10 million in profit for each week without online trading. Statutory profit before tax for the half year to 2025-09-27 was £3.4 million.
- **Full year:** For the 52 weeks to 2026-03-28, statutory profit before tax fell 28.8% to £364.6 million. Online sales in fashion, home, and beauty fell 18.4%.

## Attribution

M&S and the NCA have not named Scattered Spider as responsible in the statements reviewed. BleepingComputer reported on 2025-04-28 that sources pointed to hackers associated with the tactics known as Scattered Spider. That name covers a loose set of people and methods, not a fixed organization.

Norman told the committee that M&S believed there was an instigator of the attack and also DragonForce, a ransomware operation it believes is based in Asia. Norman remarked that attackers do not sign their work as Scattered Spider. Reports of the hearing that call DragonForce the instigator differ from the official transcript on this point. ITPro reported in May 2025 that the group behind the attacks had told the BBC it was DragonForce and denied any link to Scattered Spider.

On 2025-07-10 the NCA arrested two men aged 19, a 17-year-old, and a 20-year-old woman over the attacks on M&S, Co-op, and Harrods. The suspected offenses were computer misuse, blackmail, money laundering, and taking part in an organized crime group. The NCA did not name them or link them to a group. All four were on bail by July 16. An arrest is not a finding of guilt.

## Timeline

### 2025-04-17 — Attackers Enter

M&S later established this as the date of the first entry.

### 2025-04-19 — Intrusion Discovered

M&S saw on the afternoon of Easter Saturday that attackers were in its systems. It alerted the NCA, the National Cyber Security Centre, the Information Commissioner's Office, and other authorities over the following days.

### 2025-04-22 — Public Disclosure

M&S announced a cyber incident. Contactless payments and click and collect were disrupted.

### 2025-04-25 — Online Orders Stop

M&S paused all orders through its website and app.

### 2025-05-13 — Customer Data Theft Confirmed

M&S said some customer data had been taken.

### 2025-06-10 — Online Orders Return

Home delivery orders resumed in stages.

### 2025-07-08 — Evidence to Parliament

The chairman described the entry method and declined to discuss any ransom.

### 2025-07-10 — Four Arrests

The NCA arrested four people in London and the West Midlands.

### 2025-08-11 — Click and Collect Restored

The service returned in the UK for fashion, home, and beauty products.

### 2025-11-05 — Half-Year Results

M&S said that practically all operational systems had been recovered.

### 2026-05-20 — Full-Year Results

M&S reported £131.3 million in incident costs, of which £109.3 million was for response and recovery.

## Remediation & Mitigation

M&S took systems offline, brought in outside experts, and prompted customers to reset their passwords. It warned customers that emails, calls, or texts claiming to come from M&S might not be genuine, and said it would never ask for a password.

General measures against this type of attack:

- Verify callers through a second, known channel before any password or MFA reset, and hold outsourced help desks to the same rule.
- Use phishing-resistant MFA, and alert on resets and new device enrollments for privileged accounts.
- Restrict access to domain controllers and to hypervisor management, and alert on copies of the NTDS.dit file.
- Keep offline backups, including backups of virtual machines, and test recovery.
- Plan how to trade by hand if ordering and stock systems are offline.

Correction, 2026-12-24: the indicators of compromise once listed here, and the claims about RDP movement, HTTPS command and control, and attacks on backups, were removed because no source supports them.

## Sources & References

- [UK Parliament: Oral evidence: UK economic security, HC 835](https://committees.parliament.uk/oralevidence/16268/html) — UK Parliament, 2025-07-08
- [UK National Crime Agency: Retail cyber attacks: NCA arrest four for attacks on M&S, Co-op and Harrods](https://nationalcrimeagency.gov.uk/news/retail-cyber-attacks-nca-arrest-four-for-attacks-on-m-s-co-op-and-harrods) — UK National Crime Agency, 2025-07-10
- [Marks & Spencer: Cyber Incident - Further Update](https://corporate.marksandspencer.com/media/press-releases/cyber-incident-further-update-0) — Marks & Spencer, 2025-04-25
- [Marks & Spencer: Cyber Update](https://corporate.marksandspencer.com/cyber-update) — Marks & Spencer, 2025-05-08
- [Marks & Spencer: Half Year Results For The 26 Weeks Ended 27 September 2025](https://corporate.marksandspencer.com/media/press-releases/half-year-results-26-weeks-ended-27-september-2025) — Marks & Spencer, 2025-11-05
- [Marks & Spencer: Preliminary Results for the 52 Weeks Ended 28 March 2026](https://corporate.marksandspencer.com/sites/marksandspencer/files/2026-05/fy26-rns.pdf) — Marks & Spencer, 2026-05-20
- [BleepingComputer: Marks & Spencer breach linked to Scattered Spider ransomware attack](https://www.bleepingcomputer.com/news/security/marks-and-spencer-breach-linked-to-scattered-spider-ransomware-attack/amp/) — BleepingComputer, 2025-04-28
- [BleepingComputer: M&S confirms social engineering led to massive ransomware attack](https://www.bleepingcomputer.com/news/security/mands-confirms-social-engineering-led-to-massive-ransomware-attack/) — BleepingComputer, 2025-07-08
- [Computer Weekly: M&S suspends all online sales as cyber attack worsens](https://www.computerweekly.com/news/366623085/MS-suspends-all-online-sales-as-cyber-attack-worsens) — Computer Weekly, 2025-04-25
- [Computer Weekly: One year on from the M&S cyber attack: What did we learn?](https://www.computerweekly.com/feature/One-year-on-from-the-MS-cyber-attack-What-did-we-learn) — Computer Weekly, 2026-04-16
- [ITPro: M&S confirms customer personal data was stolen in recent attack](https://www.itpro.com/security/cyber-attacks/m-and-s-customer-personal-data-stolen) — ITPro, 2025-05-13
- [TheBusinessDesk.com: Four arrested over cyberattacks on retail giants bailed](https://www.thebusinessdesk.com/westmidlands/news/2100123-four-arrested-over-cyberattacks-on-retail-giants-bailed) — TheBusinessDesk.com, 2025-07-16
- [RTÉ: M&S restores UK click and collect services 15 weeks after systems hacked](https://www.rte.ie/news/business/2025/0811/1527851-ms-restores-click-collect-services-15-weeks-after-hack) — RTÉ, 2025-08-11
- [TechRadar: M&S drops TCS IT service desk contract](https://www.techradar.com/pro/security/m-and-s-drops-tcs-it-service-desk-contract-following-devastating-cyberattack) — TechRadar, 2025-10-28
