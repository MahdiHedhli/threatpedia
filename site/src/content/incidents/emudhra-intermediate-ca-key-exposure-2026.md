---
eventId: TP-2026-0474
title: "eMudhra Intermediate Certificate Keys Were Weak Enough to Recover, and Browsers Withdrew Trust"
date: 2026-10-17
attackType: "Cryptographic Key Exposure"
severity: high
sector: "Technology"
geography: "Global"
threatActor: "None identified"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves:
  - "CVE-2026-111943"
relatedSlugs:
  - "diginotar-certificate-authority-compromise-2011"
  - "cctld-registry-hijacks-google-certificates-2026"
tags:
  - "emudhra"
  - "emsign"
  - "certificate-authority"
  - "web-pki"
  - "tls-certificates"
  - "certificate-transparency"
  - "weak-keys"
  - "private-key-exposure"
  - "root-store"
sources:
  - url: "https://emudhra.com/en/post/certificate-security-incident"
    publisher: "eMudhra"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-11-05"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bugzilla.mozilla.org/show_bug.cgi?id=2083449"
    publisher: "Mozilla Bugzilla"
    publisherType: community
    reliability: R1
    publicationDate: "2026-12-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://blog.mozilla.org/security/2026/10/20/protecting-firefox-users-following-the-compromise-of-emudhra-intermediate-certificates/"
    publisher: "Mozilla"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://blog.google/security/protecting-chrome-and-android-users-from-compromised-emudhra-intermediate-ca-certificates/"
    publisher: "Google"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-111943"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://ctlogs.dev/blog/emudhra-ca-compromise"
    publisher: "ctlogs.dev"
    publisherType: research
    reliability: R3
    publicationDate: "2026-11-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thehackernews.com/2026/11/emudhra-revokes-8-more-cas-it.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/mozilla-google-apple-block-compromised-emudhra-ca-certificates/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/microsoft/microsoft-releases-windows-oob-updates-to-distrust-emudhra-certificates/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-27"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1587.003"
    techniqueName: "Digital Certificates"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: possible
    evidence: "ctlogs.dev lists 107,181 publicly logged certificates signed by third parties with the recovered keys. The first was logged on October 19, 2026, after Chrome and Firefox had blocked the intermediates. No source reports that they were used in an attack."
---

## Summary

On October 17, 2026, a security researcher reported that the private keys of eight intermediate certificates belonging to eMudhra, an Indian certificate authority, could be worked out from public information. An intermediate certificate is what a certificate authority uses to sign certificates for websites or software. Anyone who recovered one of the six keys meant for websites could have signed a certificate for any site, and software that trusted eMudhra would have accepted it unless it made further checks.

**Is any misuse known?** No source consulted reports that a forged certificate was used against real users, before or after disclosure. Two limits apply:

- **Before disclosure,** the absence of evidence is not proof. The keys were weak from April 2025. Google says public logs showed no certificates from the six website intermediates before they were blocked, but a certificate that was never logged would leave no such trace.
- **After disclosure,** other people did sign certificates with the recovered keys. The monitoring site ctlogs.dev lists 107,181 of them in public logs, almost all for google.com. The first was logged on October 19, two days after Chrome and Firefox blocked the intermediates. Who made them is not established, and no source reports an attack that used them.

Chrome and Firefox blocked the intermediates within hours, and eMudhra revoked all eight the next day. In November it revoked eight more, for a different reason. eMudhra is leaving the business of issuing publicly trusted website certificates.

## Technical Analysis

**What went wrong.** eMudhra created the keys in a ceremony on April 30, 2025, using hardware security modules, devices built to generate keys and keep them inside. An extra step tested moving keys out and back in with a script written in-house. According to The Hacker News, which reviewed eMudhra's published root-cause account, a line in that script cut each of eight elliptic curve keys down to a single byte. That left so few possible values that the key could be found almost instantly.

The damaged copies had nearly the same labels as the strong originals. eMudhra says staff used the weak ones by mistake when requesting the certificates. The company says the hardware worked correctly and the fault lay in its script and process.

**Which certificates.** Six of the eight could sign website (TLS) certificates and two could sign code-signing certificates. They chained to the emSign ECC Root CA - G3. eMudhra says that root's own key and its other root keys were not compromised, and that none of the eight ever issued a certificate to a customer.

**An early sign was missed.** Invalid signatures on eMudhra's revocation lists were reported in 2025. The company corrected them by signing the lists again, with the weak keys, and the cause was not found. eMudhra says the flaw went unnoticed for about 18 months and through two audit cycles.

**The second group of eight.** On October 19, eMudhra said that its RSA intermediates from the same ceremony were not affected. In November it revoked eight of those as well. Their keys were not weakened. The script had copied them into a computer's ordinary memory, and eMudhra concluded that it could not show this met its own rules for handling keys. The company says four had been in production since May. The company's list names 195 certificates issued from them, while ctlogs.dev counts 194 website certificates.

## Attack Chain

No attack is documented. The sequence below describes how the exposure arose and what it allowed.

### Stage 1: Weak Keys Created

On April 30, 2025, a script produced weakened copies of eight private keys, and those copies were used for the certificates.

### Stage 2: Trust Extended

The intermediates chained to a root that browsers and operating systems trusted. Each also had a cross-certificate from another certificate authority, Sectigo, which gave a second route to trust. Those were revoked on October 19, 2026.

### Stage 3: Exposure

For about 18 months, anyone who tested the public certificates for weak keys could have recovered the private keys. No source shows that anyone did so before October 2026.

### Stage 4: What an Attacker Would Still Need

To intercept a website's traffic, an attacker with a forged certificate would also need to redirect or sit in the path of that traffic.

## Impact Assessment

**Users of major browsers.** Chrome requires website certificates to be publicly logged, a system called Certificate Transparency. Google says no fraudulent certificate from these intermediates could therefore have been used against software that enforces logging.

**Other software.** The larger risk is in programs that carry their own list of trusted authorities, do not require logging, or do not check revocation. Whether anyone used the keys against such software is unknown, The Hacker News reported. ctlogs.dev warns that the certificates made after disclosure are public and would still be accepted by programs that rely on an outdated list and check neither logs nor revocation. Go, for example, needed its own fix, tracked as CVE-2026-111943.

**Code signing.** Code-signing certificates do not appear in the public logs, so the logs cannot show whether the two code-signing keys were abused.

**eMudhra's customers.** The company says about 30,800 working certificates under related G3 hierarchies belonged to one US customer group and had to be replaced. They were not issued from the eight weak intermediates, but trust in their hierarchy was being withdrawn.

**The company.** eMudhra announced on October 22 that it would leave publicly trusted TLS. It says its digital signature, eSign, and other products run on separate systems and are not affected.

## Attribution

There is no known attacker. The weakness was caused by eMudhra's own key-generation process and reported by an independent researcher.

eMudhra says it is not aware of any recovery or exploitation of the keys before disclosure. Its November account, as described by The Hacker News, also says it knows of no misuse. Those are the company's statements. Mozilla recorded that several people recovered the keys independently after the report.

As for the certificates signed after disclosure, ctlogs.dev lists 107,181 as of December 24, 2026:

- 106,051 name google.com and carry the common name "we-are-lost.com." Of these, 105,901 are dated October 21 and 150 are dated October 20.
- 1,087 use random labels under a name that cannot exist on the public internet. The rest are mostly test names, with a few that resemble or use the names of known companies.
- The dates inside these certificates were chosen by whoever signed them. The site marks 15 as dated before the intermediate existed.

The site reasons that other people signed all of them, because eMudhra's report says the eight intermediates never issued a certificate. It does not name the signers.

This differs from the [DigiNotar compromise of 2011](/incidents/diginotar-certificate-authority-compromise-2011/), where an intruder issued rogue certificates that were used to intercept real users. It also differs from the [October 2026 country-code registry hijacks](/incidents/cctld-registry-hijacks-google-certificates-2026/), where certificates were obtained through altered DNS records.

## Timeline

### 2025-04-30 — Key Ceremony

eMudhra generated the keys.

### 2025-06 — Invalid Revocation Lists

Faulty signatures were noticed and corrected, but the underlying problem was not found.

### 2026-10-17 — Report and Browser Blocks

The researcher notified eMudhra, Apple, Google, Microsoft, and Mozilla at 18:05 UTC. Chrome blocked the six website intermediates at 19:45 UTC. Firefox had blocked all eight by 22:59 UTC.

### 2026-10-18 — Revocation

eMudhra revoked the eight intermediates.

### 2026-10-19 — First Third-Party Certificate Logged

The first certificate signed with one of the recovered website keys reached a public log at 20:24 UTC, according to ctlogs.dev. Apple blocked the intermediates the same day.

### 2026-10-20 — Public Disclosure

Mozilla and Google published their accounts. Mozilla released updated versions of Firefox and its NSS library.

### 2026-10-21 — Date on Most Third-Party Certificates

Most of the logged certificates made with recovered keys carry this date, which the signer chose.

### 2026-10-22 — Exit From Public TLS

eMudhra announced that it would stop issuing publicly trusted website certificates.

### 2026-10-26 — Windows Updates

Microsoft released updates outside its normal schedule to remove trust on systems that do not receive automatic trust list changes.

### 2026-10-30 — Independent Review

eMudhra appointed KPMG as external reviewer.

### 2026-11-07 — Second Group Revoked

eMudhra revoked eight RSA intermediates.

### 2026-11-16 — Cutoff for the Remaining Root

Chrome and Firefox set this as the last date for new certificates under emSign Root CA - G1 to be trusted.

### 2026-11-30 — Apple's Announced Removal Date

Apple planned to stop trusting all certificates under that root, including older ones.

### 2026-12-04 — Review Due

KPMG was due to finish. Searches through December 25, 2026 found no published result.

## Remediation & Mitigation

**Update software that makes trust decisions:**

- **Firefox:** 158.0.1 or later, or ESR 115.43.1 or 153.5.1. Most users were protected without an update. On Android, use 158.0.2 or later.
- **Chrome:** protected automatically. Chrome also removed the emSign ECC root.
- **Windows:** current updates. Systems that are offline or have automatic trust list updates turned off need the October 26 updates, KB5134133 for Windows 11 and KB5134125 for Windows 10.
- **macOS:** The Hacker News lists 27.2.1, 26.7.3, and 15.8.3 as the versions that also protect bundled command-line tools.
- **Go:** 1.27.3 or 1.26.10 and later. Rebuild programs that include the older library.
- **Anything built on Mozilla's trust list:** NSS 3.131.1 or a bundle derived from it.

**Find leftover trust.** Containers, appliances, Java stores, Python environments, and embedded devices often carry their own copy of trusted roots. Search them for emSign and eMudhra entries and remove them unless there is a documented need.

**Replace certificates.** Organizations that hold certificates issued by eMudhra should move them to another authority. Check partner and internal systems too, since a trust failure there looks like an outage.

**Check for forged certificates.** Search Certificate Transparency logs for your domains under eMudhra issuer names. A match logged on or after October 19 may be one of the certificates made after disclosure. Go by the log date, because the dates inside a certificate can be false. No match does not rule out a certificate that was never logged.

**For organizations that run their own certificate authority,** this is general practice drawn from the published cause: test every new public key for weakness before signing it, do not write private keys to ordinary memory or files, give keys labels that cannot be confused, and treat an invalid signature as a possible key fault.

## Sources & References

- [eMudhra: eMudhra Statement on Recent Certificate Security Incident](https://emudhra.com/en/post/certificate-security-incident) — eMudhra, 2026-11-05
- [Mozilla Bugzilla: 2083449 - eMudhra: Private key compromise of Intermediate Certificates](https://bugzilla.mozilla.org/show_bug.cgi?id=2083449) — Mozilla Bugzilla, 2026-12-13
- [Mozilla: Protecting Firefox users following the compromise of eMudhra intermediate certificates](https://blog.mozilla.org/security/2026/10/20/protecting-firefox-users-following-the-compromise-of-emudhra-intermediate-certificates/) — Mozilla, 2026-10-21
- [Google: Protecting Chrome and Android Users from Compromised eMudhra Intermediate CA Certificates](https://blog.google/security/protecting-chrome-and-android-users-from-compromised-emudhra-intermediate-ca-certificates/) — Google, 2026-11-04
- [National Vulnerability Database: CVE-2026-111943 Detail](https://nvd.nist.gov/vuln/detail/CVE-2026-111943) — National Vulnerability Database, 2026-10-30
- [ctlogs.dev: eMudhra intermediate CA compromise (October 2026)](https://ctlogs.dev/blog/emudhra-ca-compromise) — ctlogs.dev, 2026-11-15
- [The Hacker News: eMudhra Revokes 8 More CAs It Previously Declared Unaffected by Key Compromise](https://thehackernews.com/2026/11/emudhra-revokes-8-more-cas-it.html) — The Hacker News, 2026-11-11
- [BleepingComputer: Mozilla, Google, Apple block compromised eMudhra CA certificates](https://www.bleepingcomputer.com/news/security/mozilla-google-apple-block-compromised-emudhra-ca-certificates/) — BleepingComputer, 2026-10-20
- [BleepingComputer: Microsoft releases Windows OOB updates to distrust eMudhra certificates](https://www.bleepingcomputer.com/news/microsoft/microsoft-releases-windows-oob-updates-to-distrust-emudhra-certificates/) — BleepingComputer, 2026-10-27
