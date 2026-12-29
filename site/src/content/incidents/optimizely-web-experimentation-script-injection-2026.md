---
eventId: "TP-2026-0394"
title: "Optimizely Web Experimentation Script Injection on 178 Organizations' Websites"
date: 2026-11-16
attackType: "Supply Chain"
severity: high
sector: "Multiple"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
cves:
  - "CVE-2026-132224"
relatedSlugs:
  - "art-template-npm-supply-chain-compromise-2026"
  - "funnelkit-funnel-builder-woocommerce-checkout-skimming-2026"
tags:
  - "optimizely"
  - "web-experimentation"
  - "third-party-scripts"
  - "supply-chain"
  - "web-skimming"
  - "cryptocurrency-theft"
  - "coruna"
  - "darksword"
  - "ios"
sources:
  - url: "https://www.optimizely.com/field-notes/articles/web-experimentation-security-incident-update"
    publisher: "Optimizely"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://pages.optimizely.com/rs/947-RKE-048/images/Security%20Incident%20Report%20-%20Optimizely%20Web%20Experimentation%20-%20Nov%2017%202026.pdf"
    publisher: "Optimizely"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://support.optimizely.com/hc/en-us/articles/50521849710605-Security-Advisory-Web-Experimentation-Security-Incident-Updated-November-19-2026"
    publisher: "Optimizely"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://status.optimizely.com/incidents/ftw0fh9wx43z"
    publisher: "Optimizely"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-132224"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cert.europa.eu/publications/threat-intelligence/cb26-12/"
    publisher: "CERT-EU"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.report-uri.com/worlds-largest-brands-infected-with-malware-via-optimizely/"
    publisher: "Report URI"
    publisherType: research
    reliability: R1
    publicationDate: "2026-11-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.stepsecurity.io/blog/optimjack-optimizely-hosted-scripts-crypto-clipper-card-skimmer"
    publisher: "StepSecurity"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.iverify.com/blog/ios-exploit-kits-global-news-sites"
    publisher: "iVerify"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.marketscreener.com/news/popular-websites-subverted-in-bid-to-steal-crypto-target-iphone-users-ce785edfde89f625"
    publisher: "Reuters via MarketScreener"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/11/hijacked-optimizely-scripts-served-card.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://ppc.land/mutual-of-omaha-and-optimizely-sued-over-code-hack-that-hit-178-organizations/"
    publisher: "PPC Land"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-28"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Optimizely says the attacker exploited a flaw in its account sign-up flow to act as real customer users."
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "Optimizely and Report URI describe malicious code added to customer projects and served to third-party sites inside the normal Optimizely snippet."
  - techniqueId: "T1189"
    techniqueName: "Drive-by Compromise"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Report URI found that the injected code loaded iOS exploit chains for iPhone and iPad visitors when a page opened. No infected device has been confirmed."
  - techniqueId: "T1059.007"
    techniqueName: "JavaScript"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Optimizely says the attacker edited Project JavaScript so that visitors' browsers loaded a malicious script."
  - techniqueId: "T1027"
    techniqueName: "Obfuscated Files or Information"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Report URI and StepSecurity describe a loader variant that hid the payload address in base64."
  - techniqueId: "T1056"
    techniqueName: "Input Capture"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Optimizely and Report URI say a later payload captured card details typed into forms on affected pages."
  - techniqueId: "T1113"
    techniqueName: "Screen Capture"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Optimizely says the script in some cases sent a screenshot of the page to the attacker's server."
  - techniqueId: "T1539"
    techniqueName: "Steal Web Session Cookie"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Optimizely says the script in some cases sent cookies readable by page scripts to the attacker's server. HttpOnly cookies were out of reach."
  - techniqueId: "T1565.002"
    techniqueName: "Transmitted Data Manipulation"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Report URI says the script replaced cryptocurrency addresses in page content, forms, the clipboard and outgoing requests."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CERT-EU says cryptocurrency theft was confirmed, and Report URI traced payments into the attacker's wallets."
---

## Summary

On November 16, 2026, an attacker abused a flaw in Optimizely's account sign-up flow to pose as real users at the company's customers. Acting as those users, the attacker added malicious JavaScript to their Web Experimentation projects. The code then reached visitors through the normal Optimizely snippet, which sites load for A/B testing.

Report URI, which documented the attack that day, found 188 infected snippets belonging to 178 organizations. Its list includes the BBC, CNN, Zoom, Salesforce, GitLab, IKEA, HSBC and Equifax. The script swapped cryptocurrency wallet addresses, captured payment cards typed into page forms, and loaded the Coruna and DarkSword exploit kits on iPhones and iPads running older software.

Optimizely says it fixed the flaw at 16:10 UTC and had removed the code from every affected project by 22:24 UTC. The flaw is tracked as CVE-2026-132224 and was added to the CISA Known Exploited Vulnerabilities catalog on November 24. No actor has been identified. Optimizely said on November 25 that Mandiant's final report was expected in a few weeks. None had been found in public sources as of December 24.

## Technical Analysis

### The flaw

Web Experimentation customers place a script from `cdn.optimizely.com` on their pages. Code that a customer enters in a project's Project JavaScript field is delivered as part of it.

Optimizely's November 25 account traces the problem to an old free-trial sign-up path. The attacker opened trial accounts, used public information and brute force to identify real users at customer companies, and then impersonated them. Optimizely says no passwords were stolen and no administrator account was compromised. It has since shut down the trial path and removed its impersonation feature.

The CVE record, published by MITRE on November 18, covers the same issue: a sign-up flaw in Web Experimentation before November 17, 2026, that put attacker code in the `projectJS` field. NVD scores it 8.7 under CVSS 3.1, while MITRE scores it 7.1 under CVSS 4.0. The product is a hosted service, so customers had no patch to install.

### What the script did

- **Address swapping.** It replaced wallet addresses in page text, forms, the clipboard and outgoing requests with the attacker's own.
- **Card skimming.** A version seen from 13:43 UTC captured card details typed into a site's own forms. Payment frames hosted by providers such as Stripe or Adyen were out of reach.
- **Cookies and screenshots.** Where it had swapped a wallet address, it also sent the page address, a screenshot and any cookies that page scripts could read, Optimizely says. Cookies marked HttpOnly were not exposed.
- **iOS exploit kits.** On iPhones and iPads, it loaded a second stage that Report URI identified as Coruna and DarkSword. Optimizely says this stage was aimed at iOS and iPadOS 18.7 and earlier.

Report URI saw three forms of the loader: a plain script tag, a base64-encoded version, and an inline copy that could run even if the attacker's domain was blocked. It counted 26 builds of the payload that day.

## Attack Chain

Times are UTC on November 16, 2026, unless stated otherwise.

### Stage 1: Test accounts

Optimizely says the attacker created test accounts at 18:40 on November 13 and began probing the sign-up flaw at 00:37 on November 16.

### Stage 2: Impersonation and early tests

Test code appeared in a small number of projects from 01:20, including one in production at 03:54. Report URI's first sighting was in the BBC's snippet at 04:21.

### Stage 3: Mass injection

The main wave began at 07:51. In some accounts, the attacker also reopened archived projects, so an old snippet left on a page could serve code again.

### Stage 4: Delivery to visitors

Pages loaded the altered snippet from Optimizely's legitimate servers, with no click or download needed. Report URI says that sites serving the snippet from their own domain were affected too, and that Smartsheet's snippet was infected again after a first cleanup.

## Impact Assessment

**Organizations.** Report URI's figure of 178 organizations rests on 1,611 snippets it could find and check, and it says the real number is probably higher. It placed 32 of the 178 in banking and finance. Optimizely says fewer than 5% of its customers were affected and gives no total. iVerify counts ten news and media brands, including Fox News and NPR. An infected snippet does not mean that the organization's own systems were breached.

**Cryptocurrency.** Report URI traced about $7,040 into the attacker's wallets by 19:25 UTC on November 16. StepSecurity cites a lower estimate of about $2,300 from victims, by Alex Thorn of Galaxy Digital, who read most of the bitcoin as the attacker's own money. StepSecurity could not confirm that.

**Payment cards and cookies.** No source gives a number. Optimizely says it cannot see what the script captured inside a visitor's browser. Its November 17 report said it had no evidence that personal data was taken.

**iPhones and iPads.** As of November 25, Optimizely had received no report of an infected device and was still assessing the question. Report URI had no way to count infected devices.

**Company responses.** Equifax told Reuters that it had stopped using Optimizely and found no evidence of a compromise of its own systems. Salesforce said it had disabled the changed scripts as a precaution while it investigated. Zoom, HSBC, CNN and IKEA did not immediately respond to Reuters.

**Litigation.** PPC Land reported a proposed class action filed in federal court in New York on November 24 against Optimizely and Mutual of Omaha, which StepSecurity lists among the affected organizations. The claims are unproven.

**Other products.** Optimizely says no other product was affected. The attacker tried and failed to change some Feature Experimentation settings.

## Attribution

The attacker is unidentified, and CERT-EU refers only to unknown threat actors. OPTIMJACK, a name some researchers use, describes the campaign and not a group.

Report URI believes the same actor was active earlier. It points to an injector on `webshell[.]lol` seen on Turkish sites from September 17, to altered Kissmetrics, StorifyMe and Minute Media scripts, and to a TRON wallet in use since March 2026. StepSecurity has not verified the link to that injector and says the other vendors' cases do not prove a single operator.

iVerify later found iOS exploit kits on other news sites from late November into December. It assesses with moderate confidence that both campaigns draw on the same toolset, but found no evidence that one operator ran both. It ties the activity, also with moderate confidence, to a financially motivated and mainly Chinese-speaking ecosystem in which several affiliates share one kit. That does not identify who ran the Optimizely attack.

## Timeline

### 2026-11-13 — Test accounts created
The attacker creates test accounts at Optimizely.

### 2026-11-16 — Injection, discovery and cleanup
The main wave starts at 07:51 UTC. A customer alerts Optimizely at 13:34. The company fixes the flaw at 16:10, ends the attacker's sessions by 16:53 and finishes removing the code at 22:24. Report URI publishes its findings.

### 2026-11-17 — Notices and first report
Optimizely notifies affected customers and issues an initial report. Report URI says the attacker's main domain has been suspended.

### 2026-11-18 — CVE published
MITRE publishes CVE-2026-132224.

### 2026-11-24 — Added to the KEV catalog
CISA gives federal agencies until November 27 to act.

### 2026-11-25 — Fuller account
Optimizely describes the trial sign-up path, the impersonation feature and the earlier test activity.

### 2026-12-11 — Related activity on other sites
iVerify reports exploit kits on nine more news sites and a school network's homepage.

## Remediation & Mitigation

**Check the right time window.** Optimizely's first report gave an exposure window of 07:51 to 22:24 UTC on November 16. Its later account puts test code in production from 03:54, and Report URI saw the last infected files cleaned by 23:11. Log searches should cover the wider period, and account reviews should start at November 13.

**Optimizely customers**

- Review Project JavaScript, experiments, shared code, extensions and change history for unfamiliar edits. Include archived projects.
- Look for unknown users, invitations and webhooks, and for "+tag" variants of colleagues' addresses.
- Remove snippets from pages that no longer use the product.
- Treat cards typed into affected pages on November 16, and session tokens in cookies that scripts could read, as potentially exposed.
- Optimizely says customers do not need new snippets, password resets or new API tokens. Report URI had advised rotating credentials before the cause was known.

**Published indicators**

| Indicator | Source and role |
| --- | --- |
| `1688360[.]cc` | Optimizely, Report URI: main server for the script and captured data |
| `136.113.106[.]136` | StepSecurity: last address of `1688360[.]cc` |
| `webshell[.]lol` | Optimizely, Report URI: early test phase |
| `5vobauua3ojpklx[.]icu`, `eil786npto9u5bq[.]icu` | Optimizely, Report URI: iOS stage |
| `pay-cloud[.]online`, `pay-relay.wordpressadmin001.workers[.]dev` | Optimizely's first report only: skimmer hosting and collection |

The last row comes from Optimizely's list of November 17, which did not mention `1688360[.]cc`. Its November 25 list names the other domains instead and does not explain the change, so searching for both sets is the safer choice. `cdn.optimizely.com` is a legitimate host, not an indicator.

**Site owners in general**

- Keep testing and marketing scripts off login and payment pages, and use payment fields hosted by the provider.
- Enforce a Content Security Policy that limits both script sources and outgoing connections. Report URI found that a policy blocked the payload on about 15% of the affected sites it tested.
- Require a second person to approve custom code changes in third-party tools. Optimizely says it will add this control.

**Visitors**

- Update iPhones and iPads: iVerify recommends the latest iOS 26, or iOS 18.7.7 where that is not possible.
- Check card statements after paying on an affected site on November 16, and verify wallet addresses before sending funds.

## Sources & References

- [Optimizely: Web Experimentation security incident update](https://www.optimizely.com/field-notes/articles/web-experimentation-security-incident-update) — Optimizely, 2026-11-25
- [Optimizely: Security Incident Initial Report for Customers – Optimizely Web Experimentation](https://pages.optimizely.com/rs/947-RKE-048/images/Security%20Incident%20Report%20-%20Optimizely%20Web%20Experimentation%20-%20Nov%2017%202026.pdf) — Optimizely, 2026-11-17
- [Optimizely: Security Advisory: Web Experimentation Security Incident (Updated November 19, 2026)](https://support.optimizely.com/hc/en-us/articles/50521849710605-Security-Advisory-Web-Experimentation-Security-Incident-Updated-November-19-2026) — Optimizely, 2026-11-19
- [Optimizely: Optimizely Service Status - Web Experimentation Security Incident](https://status.optimizely.com/incidents/ftw0fh9wx43z) — Optimizely, 2026-11-27
- [National Vulnerability Database: CVE-2026-132224](https://nvd.nist.gov/vuln/detail/CVE-2026-132224) — National Vulnerability Database, 2026-11-25
- [CERT-EU: Cyber Brief 26-12 - November 2026](https://cert.europa.eu/publications/threat-intelligence/cb26-12/) — CERT-EU, 2026-12-01
- [Report URI: World's Largest Brands Infected With Malware Via Optimizely](https://blog.report-uri.com/worlds-largest-brands-infected-with-malware-via-optimizely/) — Report URI, 2026-11-16
- [StepSecurity: OPTIMJACK: Optimizely-Hosted Scripts Loaded a Crypto Clipper and Card Skimmer on 178 Organizations](https://www.stepsecurity.io/blog/optimjack-optimizely-hosted-scripts-crypto-clipper-card-skimmer) — StepSecurity, 2026-11-17
- [iVerify: Above the Fold: iOS Exploit Kits Hide in the Front Pages of Global News Sites](https://www.iverify.com/blog/ios-exploit-kits-global-news-sites) — iVerify, 2026-12-11
- [Reuters via MarketScreener: Popular websites subverted in bid to steal crypto, target iPhone users](https://www.marketscreener.com/news/popular-websites-subverted-in-bid-to-steal-crypto-target-iphone-users-ce785edfde89f625) — Reuters via MarketScreener, 2026-11-16
- [The Hacker News: Hijacked Optimizely Scripts Served Card Skimmer and iOS Exploit Kits to CNN, BBC and Zoom Visitors](https://thehackernews.com/2026/11/hijacked-optimizely-scripts-served-card.html) — The Hacker News, 2026-11-17
- [PPC Land: Mutual of Omaha and Optimizely sued over code hack that hit 178 organizations](https://ppc.land/mutual-of-omaha-and-optimizely-sued-over-code-hack-that-hit-178-organizations/) — PPC Land, 2026-11-28
