---
eventId: TP-2021-0002
title: "JBS Foods Ransomware Attack by REvil"
date: 2021-05-30
attackType: Ransomware
severity: critical
sector: Food & Agriculture
geography: Global
threatActor: REvil
attributionConfidence: A1
reviewStatus: under_review
confidenceGrade: A
generatedBy: dangermouse-bot
generatedDate: 2026-04-16
cves: []
relatedSlugs:
  - "revil-sodinokibi"
  - "kaseya-vsa-supply-chain-attack-2021"
  - "colonial-pipeline-darkside-ransomware-2021"
tags:
  - ransomware
  - revil
  - food-supply
  - critical-infrastructure
  - ransom-payment
  - russia
  - meat-processing
sources:
  - url: "https://docs.house.gov/meetings/GO/GO00/20211116/114235/HHRG-117-GO00-20211116-SD005.pdf"
    publisher: "U.S. House Committee on Oversight and Reform"
    publisherType: government
    reliability: R1
    publicationDate: "2021-11-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securityscorecard.com/blog/jbs-ransomware-attack-started-in-march/"
    publisher: "SecurityScorecard"
    publisherType: vendor
    reliability: R2
    publicationDate: "2021-06-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/fbi-jbs-ransomware-attack-was-carried-out-by-revil/"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2021-06-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cbsnews.com/news/jbs-ransom-11-million"
    publisher: "CBS News"
    publisherType: media
    reliability: R2
    publicationDate: "2021-06-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.grainews.ca/daily/jbs-says-all-facilities-operating-after-weekend-cyberattack"
    publisher: "Reuters"
    publisherType: media
    reliability: R2
    publicationDate: "2021-06-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.thepoultrysite.com/news/2021/06/us-says-ransomware-attack-on-jbs-likely-came-from-russia"
    publisher: "The Poultry Site"
    publisherType: media
    reliability: R2
    publicationDate: "2021-06-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/04/bka-identifies-revil-leaders-behind-130.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/revil-cybercrime-gang-members-released-russia"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2025-06-24"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1078
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "A U.S. House committee memo says the attackers got in through an old network administrator account protected only by a weak password."
  - techniqueId: T1486
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI attributed the attack to the REvil ransomware group, which left ransom notes on JBS systems and offered a decryption tool."
---

## Summary

On May 30, 2021, the meat company JBS found that ransomware had hit servers supporting its operations in North America and Australia. Plants in the United States, Canada, and Australia stopped work. By June 3, it said every site was running again.

The FBI attributed the attack to REvil, also known as Sodinokibi. On June 9, JBS disclosed that it had paid $11 million in bitcoin, although most of its plants were already working when it paid.

JBS's U.S. plants process nearly a quarter of the country's beef, according to Reuters. A U.S. House committee later found that the attackers had entered through an old administrator account with a weak password.

## Technical Analysis

Little has been published about the malware used at JBS. What is known about the intrusion comes mainly from the committee's November 2021 memo. The attackers used an old network administrator account that had never been switched off.

JBS said the attackers did not reach its encrypted backup servers. That helped it restore systems quickly.

SecurityScorecard, which studied internet traffic from outside the company, saw signs of the operation from February 2021. It reported that more than 45 GB moved from JBS's Australian network to the file-sharing site Mega between March and late May, and it found leaked logins of Australian employees. It said the exact way in was unknown. This was an outside estimate. The sources reviewed contain no confirmation from JBS that data was taken.

## Attack Chain

### Stage 1: Access

The attackers signed in with the old administrator account.

### Stage 2: Encryption and Ransom Note

Ransom notes appeared on JBS systems on May 30 and 31. The attackers wrote that they had the company's data and would publish it if JBS did not answer within three days.

### Stage 3: Negotiation

REvil first asked for $22.5 million and said the price would double after a deadline. The two sides agreed on $11 million.

### Stage 4: After Payment

The attackers had promised proof that they had deleted the stolen data. The committee found that they never provided it.

## Impact Assessment

JBS's Australian operations shut down on May 31. Union officials said cattle slaughter stopped at all of the company's U.S. plants on June 1. A beef plant in Brooks, Alberta, canceled shifts. Operations in Brazil were not affected, according to the company.

JBS said its U.S. business and its poultry company, Pilgrim's Pride, lost less than one day's worth of food production.

JBS USA's chief executive, Andre Nogueira, said the company paid to prevent any risk to its customers. JBS told the committee that it wanted to avoid unforeseen problems and make sure no data was taken.

## Attribution

On June 2, 2021, the FBI said it had attributed the attack to REvil and Sodinokibi and was working to bring those responsible to justice. A day earlier, the White House said JBS had told it that the attack came from a criminal organization probably based in Russia. It added that it was in contact with the Russian government.

The sources reviewed do not show that anyone has been charged specifically over the JBS attack. In early 2022, Russia detained 14 people it linked to REvil. In June 2025, a Russian court sentenced four of them to five years over payment card fraud and released them because of time already served. In April 2026, German police named two Russian nationals they suspect of leading REvil and developing its malware. That case concerns 130 attacks in Germany.

## Timeline

### 2021-05-30 — Attack Discovered

JBS finds the attack on the Sunday of the U.S. Memorial Day weekend.

### 2021-06-01 — U.S. Slaughter Halted

Union officials say cattle slaughter has stopped at all JBS plants in the United States. The White House speaks publicly about the attack.

### 2021-06-02 — FBI Attribution

The FBI names REvil.

### 2021-06-03 — Operations Restored

JBS says all of its sites worldwide are fully operational.

### 2021-06-09 — Ransom Disclosed

JBS says it paid $11 million.

### 2021-11-16 — Committee Memo

The House Committee on Oversight and Reform publishes its findings.

## Remediation & Mitigation

The case points to these steps:

- Find and disable accounts that are no longer used, starting with administrator accounts.
- Require strong passwords and multifactor authentication for all remote and administrator access.
- Keep encrypted backups that cannot be reached from the main network, and test restoring them.
- Watch for large, unusual transfers of data out of the network.
- Decide in advance whom to contact at law enforcement. The committee found that JBS's first email to the FBI went to the wrong person, which delayed a useful reply by several hours.
- Do not count on payment to get stolen data deleted.

On December 24, 2026, this page removed statements about how the attackers moved through JBS's network, disabled its security tools, and deleted backups, because no source checked supports them. It also corrected how the attackers got in.

## Sources & References

- [U.S. House Committee on Oversight and Reform: Supplemental Memo on Committee's Investigation into Ransomware](https://docs.house.gov/meetings/GO/GO00/20211116/114235/HHRG-117-GO00-20211116-SD005.pdf) — U.S. House Committee on Oversight and Reform, 2021-11-16
- [SecurityScorecard: JBS Ransomware Attack Started in March](https://securityscorecard.com/blog/jbs-ransomware-attack-started-in-march/) — SecurityScorecard, 2021-06-08
- [The Record: FBI: JBS ransomware attack was carried out by REvil](https://therecord.media/fbi-jbs-ransomware-attack-was-carried-out-by-revil/) — The Record, 2021-06-02
- [CBS News: JBS paid $11 million ransom after cyberattack](https://www.cbsnews.com/news/jbs-ransom-11-million) — CBS News, 2021-06-10
- [Reuters: JBS says all facilities operating after weekend cyberattack](https://www.grainews.ca/daily/jbs-says-all-facilities-operating-after-weekend-cyberattack) — Reuters, 2021-06-04
- [The Poultry Site: US says ransomware attack on JBS likely came from Russia](https://www.thepoultrysite.com/news/2021/06/us-says-ransomware-attack-on-jbs-likely-came-from-russia) — The Poultry Site, 2021-06-02
- [The Hacker News: BKA Identifies REvil Leaders Behind 130 German Ransomware Attacks](https://thehackernews.com/2026/04/bka-identifies-revil-leaders-behind-130.html) — The Hacker News, 2026-04-06
- [The Record: Russia releases REvil members after convictions for payment card fraud](https://therecord.media/revil-cybercrime-gang-members-released-russia) — The Record, 2025-06-24
