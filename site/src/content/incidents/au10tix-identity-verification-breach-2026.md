---
eventId: "TP-2026-0547"
title: "AU10TIX Identity-Verification Breach Exposes ID Records of Coinbase, Saxo Bank, and Payoneer Customers (2026)"
date: 2026-11-25
attackType: "Data Breach"
severity: high
sector: "Technology"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "idscan-veriscan-breach-2026"
tags:
  - "au10tix"
  - "coinbase"
  - "saxo-bank"
  - "payoneer"
  - "identity-verification"
  - "identity-documents"
  - "third-party-risk"
  - "data-breach"
sources:
  - url: "https://www.au10tix.com/blog/security-incident-update/"
    publisher: "AU10TIX"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-05"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://oag.ca.gov/system/files/Cover%20Letter%20Attachment%20and%20U.S.%20Individual%20Notice%20Letter%20%28combined%29_0.pdf"
    publisher: "Coinbase"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://oag.ca.gov/ecrime/databreach/reports/sb24-634701"
    publisher: "California Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/coinbase-data-breach-exposes-customer-kyc-verification-information"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R1
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.security.nl/posting/965570/Saxo+waarschuwt+voor+datalek+met+identiteitsbewijzen+van+klanten"
    publisher: "Security.NL"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://frenchbreaches.com/blog/payoneer-au10tix-piratage-fuite-donnees-identite"
    publisher: "FrenchBreaches"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.biometricupdate.com/202612/au10tix-breach-exposes-the-risks-of-concentrated-identity-data"
    publisher: "Biometric Update"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "AU10TIX states that an attacker used legitimate verification links and then exploited a vulnerability in its platform to reach data of other customer organizations."
  - techniqueId: "T1213"
    techniqueName: "Data from Information Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "Coinbase states that an unauthorized party accessed identity verification records held on AU10TIX systems. Payoneer's notice, as reported, says document copies and selfies were downloaded."
---

## Summary

AU10TIX, an Israeli company that checks identity documents and selfies for other businesses, disclosed on December 5, 2026 that an attacker had used a flaw in its platform to reach verification data belonging to several of its clients. It discovered the access on November 25 and says it fixed the flaw within hours.

Three clients have linked their customers' exposure to AU10TIX: Coinbase, in a letter published by the California Attorney General, and Saxo Bank and Payoneer, in customer notices reported by the press. Some other companies have reported breaches at an identity-verification provider that they did not name. They are not counted here.

AU10TIX has not said how many organizations or people are affected. The only public count is 17,382 people in Texas, from Coinbase's filing in that state. The records can contain names, dates of birth, document numbers, and in some cases copies of identity documents and selfies.

## Technical Analysis

AU10TIX's explanation is short. The attack began with genuine verification links that had been issued through one client's account. The attacker then used a vulnerability to get at information that belonged to a limited number of other client organizations.

This means that the separation between clients failed. A person with a valid link should be able to reach only the verification for which the link was made.

AU10TIX says an outside security company carried out a forensic investigation. It has not published:

- the type of flaw or a CVE identifier
- the name of the client account where the attack started, or how the attacker got the links
- how long the access lasted
- which of its other clients were affected

**How long it lasted.** The client notices give partial answers. Coinbase's California entry lists October 19 and November 25, 2026 as breach dates without explaining them. Payoneer's notice, as reported, says that the flaw was mainly used between November 10 and 25.

**An earlier exposure.** In June 2024, 404 Media reported that administrator credentials for AU10TIX systems had been exposed online for more than a year. The company said then that it had no evidence of misuse. Nothing reviewed connects that event to this one.

## Attack Chain

### Stage 1: Valid verification links

The attacker used links created through one client's account. AU10TIX describes the links as legitimate.

### Stage 2: Exploitation of the platform flaw

A vulnerability opened access to verification data of other clients.

### Stage 3: Access to records

Identity records were accessed. Coinbase says links to images were among the data accessed, and Payoneer is reported to have confirmed that copies of documents and selfies were downloaded.

### Stage 4: Discovery and closure

AU10TIX noticed the access on November 25 and says it fixed the flaw within hours.

## Impact Assessment

### Clients that name AU10TIX

**Coinbase.** Its letter of December 18 is a primary document. The company says the access took place only on AU10TIX systems, not its own. The data covers names, ID numbers, dates of birth, and links to images of the ID and the verification photo. Coinbase found no evidence that Social Security numbers, card or bank account numbers, usernames, or passwords were included, and it knew of no misuse. It has ended its relationship with AU10TIX. It has not published a total.

**Saxo Bank.** Security.NL reported on December 12 that the bank had warned a limited number of customers of a theft at AU10TIX. The data varies by person and may include name, date of birth, Dutch citizen service number (BSN), document number, photo, and signature. Biometric Update dates the notice to December 11.

**Payoneer.** Its notice was available only through a report by FrenchBreaches. According to that report, Payoneer said the incident took place only in the systems of AU10TIX, which confirmed the exposure to it on November 29. The checks concerned were made between August 14 and November 11, 2026. Data may include names, addresses, document numbers, signatures, document copies, selfies, and face-check results. Payoneer does not share login or payment details with AU10TIX. The number of people was not given.

### Consequences for the people affected

A document number and a face photo cannot be replaced as easily as a password. Criminals could use a clear copy of an ID with a matching selfie to try to open accounts, or to make a call or message seem genuine. Knowing that someone has a Coinbase or Saxo account also helps in choosing targets for fraud.

AU10TIX serves many companies. Being a present or former client does not show that a company's users were affected.

## Attribution

AU10TIX and the affected companies have not identified the attacker. No claim of responsibility was found in the sources reviewed, and none of them reports a sale or publication of the data as of December 25, 2026.

## Timeline

### 2026-10-19 — Earliest listed date

This is the first of the two breach dates in Coinbase's California entry.

### 2026-11-10 — Main period of misuse

Payoneer's notice, as reported, dates most of the activity from November 10 to 25.

### 2026-11-25 — Discovery

AU10TIX finds the unauthorized access and fixes the flaw within hours.

### 2026-12-05 — Public statement

AU10TIX publishes its security update.

### 2026-12-11 — Saxo Bank notifies customers

Security.NL reports the warning the next day.

### 2026-12-18 — Coinbase and Payoneer

Coinbase files its notice in California and informs customers. FrenchBreaches reports Payoneer's notice. A proposed class action against AU10TIX is filed in federal court in Texas; its claims have not been tested.

## Remediation & Mitigation

AU10TIX says that the flaw is fully mitigated, that the fix was independently checked, and that it has tightened access controls and extended monitoring. It says it has informed the authorities it is required to notify.

**For people who verified their identity with one of these companies:**

- Ask the company that requested the check what was exposed. AU10TIX also refers individuals to that company.
- Treat any contact that quotes your ID details as unproven. Do not move money or share a code because a caller knows your document number.
- US customers notified by Coinbase can enroll in free identity protection with IDX until March 18, 2027.
- If a copy of a passport or national ID was taken, ask the issuing authority whether it should be replaced.

**For AU10TIX clients:**

- Request a written statement of which verifications were accessed, for which dates, and whether files were downloaded.
- Check privacy-law deadlines from the date the vendor informed you.
- Raise the level of checks for account recovery and new accounts that rely on an ID image and selfie from the affected period.

**For any company that uses an identity-verification service** (general advice):

- Limit how long the provider keeps images. Where the law allows, store only the result.
- Make verification links single-use and short-lived, and test that a link from one client cannot reach the data of another.
- Keep a second provider ready. Coinbase was able to move its verifications elsewhere.

## Sources & References

- [AU10TIX: Security Incident Update](https://www.au10tix.com/blog/security-incident-update/) — AU10TIX, 2026-12-05
- [Coinbase: Cover Letter Attachment and U.S. Individual Notice Letter (combined)](https://oag.ca.gov/system/files/Cover%20Letter%20Attachment%20and%20U.S.%20Individual%20Notice%20Letter%20%28combined%29_0.pdf) — Coinbase, 2026-12-18
- [California Department of Justice: Submitted Breach Notification Sample](https://oag.ca.gov/ecrime/databreach/reports/sb24-634701) — California Department of Justice, 2026-12-18
- [BleepingComputer: Coinbase discloses vendor data breach exposing KYC verification info](https://bleepingcomputer.com/news/security/coinbase-data-breach-exposes-customer-kyc-verification-information) — BleepingComputer, 2026-12-21
- [Security.NL: Saxo waarschuwt voor datalek met identiteitsbewijzen van klanten (Dutch)](https://www.security.nl/posting/965570/Saxo+waarschuwt+voor+datalek+met+identiteitsbewijzen+van+klanten) — Security.NL, 2026-12-12
- [FrenchBreaches: Payoneer : des pièces d'identité et des selfies de clients dérobés après le piratage d'un prestataire (French)](https://frenchbreaches.com/blog/payoneer-au10tix-piratage-fuite-donnees-identite) — FrenchBreaches, 2026-12-18
- [Biometric Update: AU10TIX breach exposes the risks of concentrated identity data](https://www.biometricupdate.com/202612/au10tix-breach-exposes-the-risks-of-concentrated-identity-data) — Biometric Update, 2026-12-22
