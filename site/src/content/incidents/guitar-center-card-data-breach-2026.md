---
eventId: "TP-2026-0493"
title: "Guitar Center Breach Exposes Payment Card Data From a Decade of Online Orders"
date: 2026-11-27
attackType: "Data Breach"
severity: high
sector: "Retail & Consumer"
geography: "United States"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "target-pos-data-breach-2013"
  - "funnelkit-funnel-builder-woocommerce-checkout-skimming-2026"
tags:
  - "guitar-center"
  - "retail"
  - "e-commerce"
  - "payment-card-data"
  - "ssrf"
  - "api-key-exposure"
  - "encryption-key-theft"
  - "data-breach"
sources:
  - url: "https://www.iowaattorneygeneral.gov/media/cms/12162026_Guitar_Center_Inc_7296907E9ABAD.pdf"
    publisher: "Iowa Attorney General"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/guitar-center-says-credit-cards-stolen-data-breach"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/guitar-center-data-breach-hits-nearly-4-4-million-people/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.techradar.com/pro/security/guitar-center-black-friday-data-breach-sees-more-than-4-3-million-customers-have-info-stolen"
    publisher: "TechRadar"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://openclassactions.com/news/data-breaches/guitar-center-data-breach-2026.php"
    publisher: "OpenClassActions"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bitdefender.com/en-us/blog/hotforsecurity/guitar-center-data-breach-2026"
    publisher: "Bitdefender"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1552.001"
    techniqueName: "Credentials In Files"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: probable
    evidence: "Guitar Center's notice to Iowa says the attacker used an API key embedded in a legacy cloud application to reach an internal search component."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The notice says the attacker exploited a server-side request forgery flaw in a legacy proxy that could be reached from the internet."
  - techniqueId: "T1213.006"
    techniqueName: "Databases"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The notice says the attacker queried the internal e-commerce transaction database and transferred a file of order records out of the environment."
---

## Summary

On November 27, 2026, an attacker took a file of online order records from Guitar Center, a US chain of musical instrument stores. The file covered orders placed from 2015 through that day. It held names, contact details, payment card numbers, and card expiration dates.

The card numbers were encrypted, but the company says the encryption key was taken too. Card security codes were not in the file, because Guitar Center does not store them.

The company told Oregon regulators that 4,372,397 people were affected, according to The Record. As of December 25, 2026, no group had been reported as claiming the theft. In the notice it filed in Iowa, Guitar Center said its investigation was continuing and that it had no evidence of misuse.

## Technical Analysis

The most detailed public account is the letter that Guitar Center's lawyers sent to the Iowa Attorney General on December 16. It describes two weaknesses in older systems and one in how card data was protected.

- **An API key in a legacy application.** The attacker used a key embedded in an old cloud application to reach an internal search component.
- **A flaw in a legacy proxy.** The attacker then exploited a server-side request forgery (SSRF) vulnerability in a proxy that was open to the internet. In this type of flaw, an outsider makes a server send requests on their behalf, often to systems that only the server can reach. Through the proxy, the attacker queried the internal database of e-commerce transactions.
- **An encryption key within the attacker's reach.** The key that protected the card numbers was stolen as well. With the key, encryption no longer protects the data. The company has not said where the key was kept.

The notice does not name a product or give a CVE number for the flaw, and it does not say how the attacker obtained the API key.

### What was in the file

| Data | In the file? |
| --- | --- |
| Name, mailing address, email address, phone number | Yes |
| Payment card number | Yes, encrypted, but the key was also taken |
| Card expiration date | Yes |
| Card security code (CVV) | No |
| Social Security or driver's license number | No sign of it, according to SecurityWeek's reading of the Massachusetts report |

## Attack Chain

### Stage 1: Use of an embedded key

The attacker used the API key from the legacy cloud application to reach an internal search component.

### Stage 2: Exploitation of the legacy proxy

The attacker exploited the SSRF vulnerability in the internet-facing proxy.

### Stage 3: Database queries

Requests sent through the proxy reached the internal e-commerce transaction database.

### Stage 4: Data removal

On November 27, the attacker transferred a file of order records out of the environment. The encryption key was also taken. Guitar Center detected suspicious activity the same day and took the proxy offline, which it says stopped the unauthorized access. The notice does not say when the attacker first got in.

## Impact Assessment

**Number of people.** The public figures come from separate state reports:

| Figure | Scope | Source |
| --- | --- | --- |
| 4,372,397 | Total affected | Oregon filing, reported by The Record |
| About 120,000 | Massachusetts residents | State report, cited by SecurityWeek |
| 27,980 | Iowa residents | Notice to the Iowa Attorney General |
| More than 8,600 | Vermont residents | State notice, cited by SecurityWeek |

**Cards still in use.** The total is a count of people and not of usable cards. In Iowa, about 87 percent of affected residents had only expired cards in the file. Guitar Center has not published that share for the whole group, so the Iowa figure should not be applied to all 4.37 million people.

**Scope of the business.** The Iowa notice describes the stolen file as online orders only. Bitdefender reports that an email customers shared publicly also mentions lesson transaction records. SecurityWeek noted that it was unknown whether other brands were affected, and none of the sources reviewed answers that.

**Legal action.** OpenClassActions reports that a proposed class action was filed on December 17 in federal court for the Central District of California. It accuses the company of negligence and other failures. These are allegations, and no class has been certified.

## Attribution

Guitar Center refers only to an unauthorized third party. It has notified the FBI and other law enforcement. SecurityWeek, The Record, and TechRadar all reported that no group had claimed responsibility. TechRadar added on December 23 that the data had not been seen on the dark web and that no ransom demand had been reported.

## Timeline

### 2026-11-27 — Data taken and activity detected
The attacker removes the order file. Guitar Center detects suspicious activity in its e-commerce environment and takes the proxy offline.

### 2026-12-05 — Unauthorized access confirmed
The company's investigation confirms that a third party accessed the data.

### 2026-12-16 — State regulators notified
Guitar Center reports the breach to state authorities, including Iowa and Oregon.

### 2026-12-17 — Lawsuit filed
A proposed class action is filed in federal court in California.

### 2026-12-21 — Notices to customers
Email notices to affected Iowa residents are due to begin on or about this date.

## Remediation & Mitigation

**What Guitar Center says it has done**

- Took the vulnerable proxy offline and rotated keys and credentials.
- Took legacy components that were no longer in use out of service.
- Removed sensitive records from log destinations.
- Took certain development and testing environments off the public internet.
- Told its payment processor and the card brands, so that card issuers can monitor or replace cards.
- Arranged one year of free credit monitoring through Equifax for affected people.

**For customers who ordered online since 2015**

- Check statements for any card used with Guitar Center that is still active, and ask the issuer for a replacement if anything looks wrong.
- Be careful with messages about the breach. The stolen contact details can be used to make fake notices look real, so reach the company or the bank through a known address or number.
- Consider a credit freeze or fraud alert, which are free in the United States.

**For organizations that run online stores.** These points follow from the reported causes and from common practice:

- Keep an inventory of old applications and proxies, and retire those that no longer have an owner.
- Search code, application packages, and configuration for embedded keys. Replace them with short-lived credentials that have limited rights.
- Limit which internal addresses a proxy or server can contact, and reject requests that try to reach others.
- Store encryption keys in a managed key service or hardware module, apart from the data, and log each use.
- Use payment tokens instead of storing card numbers, and delete old card data when there is no business need for it.
- Alert on large or unusual reads from transaction databases, including those that come from trusted internal components.

## Sources & References

- [Iowa Attorney General: Guitar Center, Inc. incident notice (December 16, 2026)](https://www.iowaattorneygeneral.gov/media/cms/12162026_Guitar_Center_Inc_7296907E9ABAD.pdf) — Iowa Attorney General, 2026-12-16
- [The Record: Guitar Center says 4.3 million had payment card info stolen during Black Friday breach](https://therecord.media/guitar-center-says-credit-cards-stolen-data-breach) — The Record, 2026-12-22
- [SecurityWeek: Guitar Center Data Breach Hits Nearly 4.4 Million People](https://www.securityweek.com/guitar-center-data-breach-hits-nearly-4-4-million-people/) — SecurityWeek, 2026-12-21
- [TechRadar: Guitar Center Black Friday data breach sees more than 4.3 million customers have info stolen](https://www.techradar.com/pro/security/guitar-center-black-friday-data-breach-sees-more-than-4-3-million-customers-have-info-stolen) — TechRadar, 2026-12-23
- [OpenClassActions: Guitar Center Data Breach Affects 4.37 Million People](https://openclassactions.com/news/data-breaches/guitar-center-data-breach-2026.php) — OpenClassActions, 2026-12-21
- [Bitdefender: Guitar Center data breach: Payment details of nearly 4.4 million customers potentially exposed](https://www.bitdefender.com/en-us/blog/hotforsecurity/guitar-center-data-breach-2026) — Bitdefender, 2026-12-23
