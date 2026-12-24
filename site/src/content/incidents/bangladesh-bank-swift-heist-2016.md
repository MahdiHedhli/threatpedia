---
eventId: TP-2016-0003
title: Bangladesh Bank SWIFT Heist
date: 2016-02-04
attackType: Financial Theft
severity: critical
sector: Financial Services
geography: Bangladesh / United States / Philippines
threatActor: Lazarus Group / APT38
attributionConfidence: A1
reviewStatus: draft_ai
confidenceGrade: A
generatedBy: kernel-k
generatedDate: 2026-05-17
cves: []
relatedSlugs:
  - apt38
  - lazarus-group
tags:
  - bangladesh-bank
  - swift
  - financial-theft
  - north-korea
  - lazarus-group
  - apt38
  - interbank-payments
  - spearphishing
sources:
  - url: https://www.justice.gov/archives/opa/pr/north-korean-regime-backed-programmer-charged-conspiracy-conduct-multiple-cyber-attacks-and
    publisher: U.S. Department of Justice
    publisherType: government
    reliability: R1
    publicationDate: "2018-09-06"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.justice.gov/usao-cdca/press-release/file/1091951/dl
    publisher: U.S. Department of Justice
    publisherType: government
    reliability: R1
    publicationDate: "2018-06-08"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.justice.gov/opa/pr/three-north-korean-military-hackers-indicted-wide-ranging-scheme-commit-cyberattacks-and
    publisher: U.S. Department of Justice
    publisherType: government
    reliability: R1
    publicationDate: "2021-02-17"
    accessDate: "2026-12-24"
    archived: false
  - url: https://home.treasury.gov/news/press-releases/sm774
    publisher: U.S. Department of the Treasury
    publisherType: government
    reliability: R1
    publicationDate: "2019-09-13"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.courtlistener.com/opinion/9479754/bangladesh-bank-v-rizal-commercial-banking-corp/
    publisher: New York Appellate Division
    publisherType: government
    reliability: R1
    publicationDate: "2024-02-29"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.newyorkfed.org/newsevents/statements/2016/0623-2016
    publisher: Federal Reserve Bank of New York
    publisherType: government
    reliability: R1
    publicationDate: "2016-06-23"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.baesystems.com/en-uk/insight/two-bytes-to-951m
    publisher: BAE Systems
    publisherType: vendor
    reliability: R1
    publicationDate: "2016-04-26"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.swift.com/news-events/press-releases/swift-launches-customer-security-programme-reinforce-security-global-banking-system
    publisher: SWIFT
    publisherType: vendor
    reliability: R1
    publicationDate: "2016-05-27"
    accessDate: "2026-12-24"
    archived: false
  - url: https://attack.mitre.org/groups/G0082/
    publisher: MITRE ATT&CK
    publisherType: research
    reliability: R1
    publicationDate: "2026-10-09"
    accessDate: "2026-12-24"
    archived: false
  - url: https://fortune.com/2016/03/10/typo-bangladesh-bank-heist/
    publisher: Fortune
    publisherType: media
    reliability: R2
    publicationDate: "2016-03-10"
    accessDate: "2026-12-24"
    archived: false
  - url: https://en.prothomalo.com/business/local/muiv3a7hyx
    publisher: Prothom Alo
    publisherType: media
    reliability: R2
    publicationDate: "2026-01-13"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.dhakatribune.com/amp/bangladesh/crime/412942/bb-reserve-heist-draft-chargesheet-names-atiur
    publisher: Dhaka Tribune
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-17"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.tbsnews.net/bangladesh/bangladesh-bank-reserve-heist-probe-report-deferred-100th-time-1613416
    publisher: The Business Standard
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-25"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1566.002
    techniqueName: Spearphishing Link
    tactic: Initial Access
    attack-version: "v19"
    confidence: probable
    evidence: "The U.S. criminal complaint describes emails sent to Bangladesh Bank recipients in February 2015 with links that may have hosted the malware used to get in."
  - techniqueId: T1565.001
    techniqueName: Stored Data Manipulation
    tactic: Impact
    attack-version: "v19"
    confidence: probable
    evidence: "BAE Systems describes malware that worked with the local SWIFT Alliance Access software to cover the attackers' tracks. MITRE ATT&CK records APT38 altering SWIFT transaction databases."
  - techniqueId: T1657
    techniqueName: Financial Theft
    tactic: Impact
    attack-version: "v19"
    confidence: confirmed
    evidence: "The U.S. Justice Department says $81 million was stolen from Bangladesh Bank."
---

## Summary

In February 2016, hackers broke into the network of Bangladesh Bank, the country's central bank, and used its SWIFT connection to send forged payment orders. The orders told the Federal Reserve Bank of New York to move money out of the bank's account there. Four payments worth $81 million reached accounts in the Philippines. Most of that money has never been recovered.

The attackers had asked for far more. BAE Systems puts the attempted total at $951 million. The U.S. Treasury gives $851 million. A U.S. criminal complaint says only that it approached $1 billion.

The United States attributes the theft to North Korean government hackers known as [Lazarus Group](/threat-actors/lazarus-group/). Neither SWIFT's own network nor the New York Fed's systems were breached, according to those two organizations.

## Technical Analysis

SWIFT is the messaging service that banks use to send each other payment instructions. The attackers did not break SWIFT itself. They took control of the bank's own computers that connect to it and sent messages that looked genuine.

BAE Systems analyzed malware linked to the theft. It worked with SWIFT Alliance Access, the software a bank runs to connect to the network, and was meant to hide the forged orders from staff. The attackers could configure it for use against other banks.

## Attack Chain

### Stage 1: Research and Phishing

According to the complaint, the group was researching banks in Bangladesh by October 2014. One email account sent phishing messages to 16 addresses on January 29, 2015, and to 10 people at Bangladesh Bank on February 23.

### Stage 2: Bank Accounts for the Money

In May 2015, accounts were opened in invented names at a branch of Rizal Commercial Banking Corporation (RCBC) in the Philippines.

### Stage 3: Reaching the SWIFT System

A New York court ruling says the attackers had access to the bank's SWIFT system, called SWIFTLIVE, by January 2016.

### Stage 4: Forged Orders

The theft began after the close of business on February 4, 2016, during a holiday weekend in Bangladesh. The court counted 36 payment orders, and Treasury says there were more than 36. Nearly all were first rejected because they lacked routing information, so the attackers sent corrected versions.

### Stage 5: Partial Block

Four orders totaling $81 million went through. A fifth, for $20 million to a group in Sri Lanka, was stopped. The attackers had misspelled "foundation" as "fandation," and a bank handling the payment asked about it.

### Stage 6: Laundering

The money passed through RCBC accounts and a money transfer company, and then through casinos in the Philippines.

## Impact Assessment

The U.S. complaint called this the largest successful cyber theft from a financial institution at the time it was filed, in June 2018.

Figures for the loss differ because some include the stopped payment. U.S. authorities and the court use $81 million, and Treasury says about $80 million. Bangladeshi investigators use $101 million, which adds the $20 million sent to Sri Lanka. That sum was returned. Prothom Alo reported in January 2026 that about $14 million more had been recovered by other means.

## Attribution

On September 6, 2018, the U.S. Justice Department announced charges against Park Jin Hyok, a North Korean programmer, over this theft, the 2014 attack on Sony Pictures, and the WannaCry malware. In February 2021 it announced an indictment of Park and two other men, Jon Chang Hyok and Kim Il. It describes them as members of units of North Korea's military intelligence agency. The charges are allegations, and the defendants are presumed innocent unless proven guilty.

Treasury said in 2019 that a sub-group called Bluenoroff carried out the theft jointly with Lazarus Group. MITRE ATT&CK lists the theft under [APT38](/threat-actors/apt38/), its name for North Korea's bank-robbing hackers.

Bangladesh Bank is suing RCBC and others in New York. In February 2024 an appeals court dismissed some claims and some defendants and let the rest of the case continue.

In Bangladesh, police prepared a draft charge sheet in 2026 naming 64 people and organizations and asked the attorney general for advice. On November 25, 2026, a court postponed the investigation report for the 100th time and set a new date of December 30.

## Timeline

### 2015-01-29 — Phishing Emails

The first phishing messages described in the U.S. complaint are sent.

### 2015-05-15 — Accounts Opened

Accounts in false names are opened at RCBC.

### 2016-02-04 — Theft Begins

Forged payment orders are sent to the New York Fed. The money reaches RCBC on February 5.

### 2016-04 — Malware Analysis

BAE Systems publishes its findings.

### 2016-05-27 — SWIFT Security Program

SWIFT announces a program to strengthen its customers' security.

### 2018-09-06 — First U.S. Charges

The Justice Department announces charges against Park Jin Hyok.

### 2021-02-17 — Wider Indictment

Two more alleged North Korean hackers are charged with Park.

## Remediation & Mitigation

SWIFT's Customer Security Programme sets security controls for banks that connect to its network. Banks should follow its current version. Steps that address this attack:

- Separate the computers that run SWIFT software from the rest of the bank's network.
- Require multifactor authentication for payment operators and administrators.
- Compare payments sent with the bank's own records through a separate system, so that malware on the SWIFT computers cannot hide a payment.
- Alert on payment orders sent outside business hours, to new recipients, or in unusual numbers.
- Keep staff available on weekends and holidays to answer questions from other banks and stop payments.

## Sources & References

- [U.S. Department of Justice: North Korean Regime-Backed Programmer Charged With Conspiracy to Conduct Multiple Cyber Attacks and Intrusions](https://www.justice.gov/archives/opa/pr/north-korean-regime-backed-programmer-charged-conspiracy-conduct-multiple-cyber-attacks-and) — U.S. Department of Justice, 2018-09-06
- [U.S. Department of Justice: Criminal Complaint, United States v. Park Jin Hyok](https://www.justice.gov/usao-cdca/press-release/file/1091951/dl) — U.S. Department of Justice, 2018-06-08
- [U.S. Department of Justice: Three North Korean Military Hackers Indicted in Wide-Ranging Scheme to Commit Cyberattacks and Financial Crimes Across the Globe](https://www.justice.gov/opa/pr/three-north-korean-military-hackers-indicted-wide-ranging-scheme-commit-cyberattacks-and) — U.S. Department of Justice, 2021-02-17
- [U.S. Department of the Treasury: Treasury Sanctions North Korean State-Sponsored Malicious Cyber Groups](https://home.treasury.gov/news/press-releases/sm774) — U.S. Department of the Treasury, 2019-09-13
- [New York Appellate Division: Bangladesh Bank v. Rizal Commercial Banking Corp.](https://www.courtlistener.com/opinion/9479754/bangladesh-bank-v-rizal-commercial-banking-corp/) — New York Appellate Division, 2024-02-29
- [Federal Reserve Bank of New York: Statement Regarding Cyber Efforts](https://www.newyorkfed.org/newsevents/statements/2016/0623-2016) — Federal Reserve Bank of New York, 2016-06-23
- [BAE Systems: Two bytes to $951m](https://www.baesystems.com/en-uk/insight/two-bytes-to-951m) — BAE Systems, 2016-04-26
- [SWIFT: Swift launches customer security programme to reinforce the security of the global banking system](https://www.swift.com/news-events/press-releases/swift-launches-customer-security-programme-reinforce-security-global-banking-system) — SWIFT, 2016-05-27
- [MITRE ATT&CK: APT38 (G0082)](https://attack.mitre.org/groups/G0082/) — MITRE ATT&CK, 2026-10-09
- [Fortune: How a Typo Helped Stop a $1 Billion Bank Heist](https://fortune.com/2016/03/10/typo-bangladesh-bank-heist/) — Fortune, 2016-03-10
- [Prothom Alo: Bangladesh bank reserve heist: Submission of investigation report postponed for 92nd time](https://en.prothomalo.com/business/local/muiv3a7hyx) — Prothom Alo, 2026-01-13
- [Dhaka Tribune: BB Reserve Heist: Draft chargesheet names Atiur Rahman among accused](https://www.dhakatribune.com/amp/bangladesh/crime/412942/bb-reserve-heist-draft-chargesheet-names-atiur) — Dhaka Tribune, 2026-06-17
- [The Business Standard: Bangladesh Bank reserve heist probe report deferred for 100th time](https://www.tbsnews.net/bangladesh/bangladesh-bank-reserve-heist-probe-report-deferred-100th-time-1613416) — The Business Standard, 2026-11-25
