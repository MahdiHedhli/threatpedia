---
eventId: "TP-2026-0557"
title: "QuickFetch Card Skimmer on DigiCert's Shopping Cart and Altered Vendor Script Used by Barnes & Noble"
date: 2026-12-21
attackType: "Supply Chain / Payment Card Skimming"
severity: high
sector: "Technology"
geography: "Global"
threatActor: "QuickFetch"
attributionConfidence: A3
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "yotpo-data-breach-2026"
  - "funnelkit-funnel-builder-woocommerce-checkout-skimming-2026"
  - "brevo-cdn-supply-chain-attack-2026"
  - "optimizely-web-experimentation-script-injection-2026"
tags:
  - "quickfetch"
  - "digicert"
  - "barnes-and-noble"
  - "clarip"
  - "onelink"
  - "web-skimming"
  - "magecart"
  - "payment-cards"
  - "webrtc"
  - "third-party-script"
sources:
  - url: "https://sansec.io/research/quickfetch-supply-chain-attacks"
    publisher: "Sansec"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.govinfosecurity.com/breach-roundup-digicert-falls-to-digital-skimming-attack-a-33819"
    publisher: "GovInfoSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://ohey.ca/research/christmas-2026-checkout-skimmers/"
    publisher: "Ohey"
    publisherType: research
    reliability: R3
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bugzilla.mozilla.org/show_bug.cgi?id=2084460"
    publisher: "Mozilla Bugzilla"
    publisherType: community
    reliability: R1
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/digicert-barnes-and-noble-sites-compromised-to-steal-credit-cards"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thehackernews.com/2026/12/hackers-plant-card-skimming-loaders-on.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bnonews.com/index.php/2026/12/barnes-noble-warns-customers-of-data-breach/"
    publisher: "BNO News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-14"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Sansec found malicious code added to script files hosted by OneLink and Clarip, outside suppliers whose scripts run on customer websites."
  - techniqueId: "T1583.001"
    techniqueName: "Domains"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Sansec reports attack domains registered in batches in December 2026, within seconds of each other."
  - techniqueId: "T1059.007"
    techniqueName: "JavaScript"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Sansec describes added JavaScript that loads further script on targeted cart and checkout pages."
  - techniqueId: "T1041"
    techniqueName: "Exfiltration Over C2 Channel"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Sansec says encrypted card data is returned over the same WebRTC connection that delivers the skimmer."
---

## Summary

On December 22, 2026, the e-commerce security company Sansec found code stealing payment card details on the shopping cart of DigiCert, which sells the certificates that websites use for HTTPS. The code arrived through OneLink, a translation service run by TransPerfect. It collected card numbers, expiry dates, and security codes, along with names, addresses, phone numbers, and e-mail addresses.

**Certificates were not affected, according to DigiCert.** The company said that the problem was limited to its shopping cart, that issuance and validation were untouched, and that all certificates remain valid. It advised anyone who entered card details on its site in the previous 30 days to watch their statements for fraud.

A day earlier, the same group altered two scripts hosted by Clarip, a privacy software company. One of them runs on the websites of Barnes & Noble and several other retailers. Both files were cleaned the same day. No source consulted confirms that card data was taken from Barnes & Noble customers.

Sansec calls the group QuickFetch and traces it back to at least June 2026. Who runs it is unknown. Neither DigiCert nor any other source has published the number of affected buyers.

## Technical Analysis

**How the code reaches a shop.** The group does not need to break into the retailer. It adds a line or a block to a legitimate JavaScript file that the shop already loads from a supplier. Since October, most of the altered files that Sansec saw were in cloud storage at Amazon, Microsoft, or Google. Sansec suggests stolen storage keys or storage left open to writing, but it has not established the cause in each case.

**DigiCert.** OneLink keeps a settings file for each customer, and that file can hold custom JavaScript. The attacker's code was in every language version of DigiCert's file. Sansec checked the files of 77 other OneLink customers and found them clean, which suggests that DigiCert was singled out. The skimmer ran on cart and checkout pages. Sansec also notes that DigiCert's site uses the UserWay accessibility widget, which loaded an altered version on December 17.

**Barnes & Noble.** The altered Clarip script also runs on SparkNotes, Paper Source, Tattered Cover, and Joseph-Beth, according to Sansec. The second altered file serves Music & Arts and Musician's Friend. Lists differ: the research firm Ohey adds Books Inc., Guitar Center, and AVDG. Loading an altered script does not by itself mean that a site's customers lost data.

**Why it is hard to see.** The added code fetches a loader that stays inactive unless the visitor is on a targeted store's checkout page. The loader then opens a WebRTC connection, a browser feature made for calls and direct data links. The skimmer arrives through that connection, never exists as a separate file, and sends encrypted card data back the same way. Tools that watch only web requests miss it. Sansec adds that the `connect-src` rule of a Content Security Policy does not block WebRTC.

## Attack Chain

### Stage 1: Preparation

The group registers domains in batches, often within seconds of each other. Sansec places DigiCert's in a batch of December 3 and Barnes & Noble's in one of December 7.

### Stage 2: Supplier File Altered

Code is added to a script hosted by a third party: OneLink for DigiCert, Clarip for Barnes & Noble.

### Stage 3: Checkout Targeting

For DigiCert, the loader was served only to visitors of the cart.

### Stage 4: Card Capture

The skimmer reads the payment and contact details that the buyer enters.

### Stage 5: Exfiltration

The data is encrypted with the group's public key and leaves over WebRTC.

## Impact Assessment

**DigiCert buyers.** People who typed card details into the online cart are at risk of card fraud. The 30-day period in DigiCert's advice is a precaution, not a published exposure window: neither the company nor Sansec has said when the code first appeared. DigiCert removed the translation service and offered its cart in English only for the time being.

**Certificate customers.** DigiCert says customer accounts and certificate services are secure. No source consulted reports misuse of certificates. This skimming incident should also not be confused with an earlier one, in which someone read archived records from past certificate requests and account setup between June 25 and July 2, 2026. In that case, too, DigiCert reported no effect on its certificate authority systems, and nothing links the two.

**Barnes & Noble customers.** Exposure, if any, was short. Ohey recorded the script changing on December 21 and Clarip's files being cleaned at 16:02 and 16:46 UTC that day. No Barnes & Noble statement about the script was found in press coverage or on the company's website as of December 25, so whether card data was taken remains open.

Barnes & Noble did warn customers on December 14 about a different matter, the [Yotpo breach](/incidents/yotpo-data-breach-2026/) at its reviews provider. It said that payment information was not compromised there. That assurance came a week before the Clarip change and does not cover it.

**Other targets.** Sansec connects the group to 72 small stores, mostly in the campaign's early months, and to scripts or code on the sites of larger names such as Fandango, Gap, Lowe's, and Spectrum. BleepingComputer noted on December 23 that only Fandango had alerted its customers, and that skimming at the other brands was unverified. Sansec found preparations against several more brands where it has not confirmed skimming.

## Attribution

QuickFetch is Sansec's name for the group, taken from a loader that it has used since November. Sansec ties the attacks together through one reused RSA key, shared servers, and linked domain registrations. It says the group may carry out every attack itself or sell the skimmer as a service. No country or individual has been named.

Other WebRTC skimmers were active in the same weeks. The security company Guardio told The Hacker News that the PartyLine loader, found on more than 300 payment pages, resembles QuickFetch in method but shares no code, keys, or servers with it. The two should be counted separately.

## Timeline

### 2026-06-05 — Group First Detected

Sansec's crawler found the group's code on a small British web shop.

### 2026-10-08 — Shift to Suppliers and Larger Brands

Fandango was hit. The group moved toward supply chain attacks during October.

### 2026-12-03 — Domains Registered

A batch included domains later used against DigiCert.

### 2026-12-21 — Clarip Scripts Altered and Cleaned

Two files were changed, reported, and restored within the day. GovInfoSecurity credits a tip from the researcher Scott Helme.

### 2026-12-22 — Skimmer Found at DigiCert

Sansec identified the code on the cart and published its report.

### 2026-12-23 — More Shops Named

Sansec confirmed a skimmer on the checkout of the Australian fashion retailer Supré. Ohey found DigiCert's checked pages clean by this date.

### 2026-12-24 — DigiCert Statement

GovInfoSecurity published DigiCert's confirmation and its assurance about certificates.

## Remediation & Mitigation

**If you paid on DigiCert's website from late November 2026 onward,** check statements for charges you do not recognize and ask the card issuer about a replacement card, since the security code was among the data collected. DigiCert's statement gives no reason to replace or revoke certificates.

**If you shopped on December 21 at Barnes & Noble or another site that uses the altered Clarip scripts,** watch statements as a precaution. No theft of card data through those scripts has been confirmed.

**For online shops**

1. List every outside script that loads on cart and checkout pages, including translation, accessibility, consent, and analytics tools. Remove those not needed for payment.
2. Host required scripts yourself where the supplier allows it, or pin them to a reviewed version.
3. Alert on content changes in third-party files. Check what loads for a real checkout visitor, because the loader stays quiet elsewhere.
4. Treat WebRTC on a checkout page as suspicious. Guardio advises handling it as an incident.
5. Do not rely on Content Security Policy `connect-src` rules or web request logs alone.
6. Compare past traffic with the domains, addresses, and key published by Sansec. For DigiCert, these include `wxqzav[.]com` and `digicert.selusogrowh[.]com`.

**For script suppliers,** limit who can write to storage buckets that serve customers, rotate storage keys, log every change to published files, and alert on edits outside the release process.

## Sources & References

- [Sansec: QuickFetch supply chain attacks hit DigiCert and Barnes & Noble](https://sansec.io/research/quickfetch-supply-chain-attacks) — Sansec, 2026-12-23
- [GovInfoSecurity: Breach Roundup: DigiCert Falls to Digital Skimming Attack](https://www.govinfosecurity.com/breach-roundup-digicert-falls-to-digital-skimming-attack-a-33819) — GovInfoSecurity, 2026-12-24
- [Ohey: Christmas 2026 card skimming: five families, 2,197 sites](https://ohey.ca/research/christmas-2026-checkout-skimmers/) — Ohey, 2026-12-24
- [Mozilla Bugzilla: DigiCert: Unauthorized access to business system](https://bugzilla.mozilla.org/show_bug.cgi?id=2084460) — Mozilla Bugzilla, 2026-12-22
- [BleepingComputer: DigiCert, Barnes & Noble sites compromised to steal credit cards](https://bleepingcomputer.com/news/security/digicert-barnes-and-noble-sites-compromised-to-steal-credit-cards) — BleepingComputer, 2026-12-23
- [The Hacker News: Hackers Plant Card-Skimming Loaders on 300+ Payment Pages, Including Tax and Social Security Portals](https://thehackernews.com/2026/12/hackers-plant-card-skimming-loaders-on.html) — The Hacker News, 2026-12-24
- [BNO News: Barnes & Noble warns customers of data breach](https://bnonews.com/index.php/2026/12/barnes-noble-warns-customers-of-data-breach/) — BNO News, 2026-12-14
