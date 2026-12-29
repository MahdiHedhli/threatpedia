---
eventId: "TP-2026-0414"
title: "Brevo CDN Supply Chain Attack Pushes ClickFix Pages and a WordPress Plugin"
date: 2026-09-14
attackType: "Supply Chain"
severity: high
sector: "Technology"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "optimizely-web-experimentation-script-injection-2026"
  - "funnelkit-funnel-builder-woocommerce-checkout-skimming-2026"
tags:
  - "brevo"
  - "sendinblue"
  - "cloudflare-workers"
  - "clickfix"
  - "wordpress"
  - "supply-chain"
  - "third-party-scripts"
sources:
  - url: "https://status.brevo.com/incidents/01M2QBC4EZ24ZACW6SWQYVW8N3/write-up"
    publisher: "Brevo"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://status.brevo.com/incidents/01M266V1CZKJQNGZRNEGFD5CQE/write-up"
    publisher: "Brevo"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://sansec.io/research/brevo-supply-chain-attack"
    publisher: "Sansec"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://adamnet.works/blog/brevo-delivers-kongtuke-clickfix-to-customer-sites/index.html"
    publisher: "ADAMnetworks"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-09-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/brevo-supply-chain-attack-injected-clickfix-scripts-on-customer-sites/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securityaffairs.com/199355/hacking/brevo-supply-chain-attack-infected-over-100000-websites.html"
    publisher: "Security Affairs"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/trezor-says-347000-users-received-phishing-emails-after-brevo-hack/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-11"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1552.001"
    techniqueName: "Credentials In Files"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: possible
    evidence: "Brevo says the misused Cloudflare API key was stored in application source code. It does not say how the attacker obtained it."
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Brevo says a malicious Cloudflare Worker added a loader to JavaScript files that customers embed on their own sites."
  - techniqueId: "T1059.007"
    techniqueName: "JavaScript"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Sansec and Brevo describe injected JavaScript that showed a fake verification page or tried to install a WordPress plugin."
  - techniqueId: "T1204.004"
    techniqueName: "Malicious Copy and Paste"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Brevo says the fake page told visitors to paste and run a clipboard command that downloaded malware on Windows."
---

## Summary

On September 14, 2026, an attacker used a stolen Cloudflare API key to alter web content served by Brevo, a French marketing and customer messaging platform formerly called Sendinblue. The change reached Brevo's own pages and three scripts that customers embed on their websites.

Some visitors saw a fake "verify you are human" page that told them to run a command on their Windows computer, a method known as ClickFix. If a visitor was logged in as a WordPress administrator, the script instead tried to install a malicious plugin on that site.

Brevo gives the full window as 15:01 to 20:30 UTC. Customers' embedded scripts were affected for a shorter time, from about 16:05. Sansec, which first reported the attack, puts the number of sites using the affected code at more than 100,000. That is an estimate of exposure, not a count of infected sites or people. Brevo says the source files on its servers, its application, its API, email sending and customer account data were not affected.

## Technical Analysis

### Altered at the edge, not at the source

According to Brevo's review, the key was long-lived, had full permissions and was stored in application source code. It allowed the attacker to create Cloudflare Workers, routes and DNS records without raising an alert. A Worker is code that runs on Cloudflare's network and can change a page on its way to the visitor.

The Worker added the malicious code in transit and removed security headers such as Content-Security-Policy. The files on Brevo's servers never changed, so checks of those files would have found nothing wrong.

### What was affected

- **Brevo pages:** brevo.com, sendinblue.com, the login, account, my and onboarding pages, and sibforms.com, which hosts forms.
- **Embedded scripts:** the forms script, the Conversations chat widget and the SDK loader.

ADAMnetworks found that the affected SDK and forms scripts kept their normal code, with about 173 bytes added at the end.

### Two outcomes for visitors

**ClickFix page.** A full-screen imitation of a Cloudflare check placed a command on the clipboard and told the visitor to run it. It appeared only to selected visitors. Sansec says it stayed hidden from crawlers, developers and scanners. ADAMnetworks traced the command to several download servers, but they returned empty responses, so the final malware was not seen.

**WordPress plugin.** Sansec could not recover the plugin. BleepingComputer later found a copy on VirusTotal under the name "Web Media Optimizer." It describes a backdoor that hides from the plugin list, copies itself to the must-use plugins folder and lets the attacker open an administrator session without a password. ADAMnetworks describes a related plugin routine that was broken when delivered. No source gives a number of sites where the plugin was installed.

## Attack Chain

### Stage 1: Key obtained and tested

Brevo's evidence points to first misuse of the key in late August. Sansec found a certificate for a hostname on a Brevo-owned domain dated August 25. Brevo says it found no malicious injection before September 14.

### Stage 2: Worker deployed

On September 14, the attacker created a new hostname at 14:23 UTC, tested the Worker on low-traffic Brevo domains, and routed it to all of brevo.com at 15:01.

### Stage 3: Spread to customer sites

The Worker was then extended to the embedded scripts and sibforms.com. Brevo dates this to 16:07. Sansec recorded the first altered SDK file slightly earlier, at 16:05:18.

### Stage 4: Delivery

The scripts loaded further code from attacker-created hostnames under `sendibt1[.]com`, a domain that belongs to Brevo. Visitors were sent the ClickFix page or, for WordPress administrators, the plugin.

## Impact Assessment

**Websites.** Sansec's estimate comes from a search for sites whose code contains Brevo addresses. Two direct observations are much smaller. Sansec's monitoring logged 2,549 policy violation reports across 12 sites, and ADAMnetworks found the code in public browser captures of 51 domains. Neither is a full count.

**Visitors.** No source says how many people saw the page or ran the command.

**Brevo's customers.** Brevo began notifying them on September 15. It recommended that anyone who signed in to Brevo on September 14 change their password and review their API keys.

### The separate sign-on incident

Four days earlier, on September 10, Brevo closed a different hole. An attacker had abused the way it handled single sign-on to reach 138 customer accounts, export contacts from 43 and send phishing email from six. Trezor said about 347,000 addresses in its newsletter account received such a message, and that about 2,500 people clicked the link, SecurityWeek reported.

Brevo has not said whether the two incidents are connected, according to BleepingComputer.

## Attribution

Brevo and Sansec name no attacker. ADAMnetworks attributes the loader to KongTuke, a web-injection operation that it says overlaps with activity tracked as LandUpdate808 and TAG-124. Its case rests on similarities between the recovered scripts and older KongTuke scripts. That is one company's assessment, and no second source read here confirms it independently.

## Timeline

Times are UTC.

### 2026-08-25 — Early sign
A certificate is issued for a hostname later linked to the attack. Brevo's review also places the first misuse of the key in late August.

### 2026-09-10 — Sign-on incident
Brevo closes the single sign-on flaw and signs out all users.

### 2026-09-14 — Attack and cleanup
The Worker reaches brevo.com at 15:01 and embedded scripts soon after 16:00. Brevo opens an incident at 19:33, and removes the Worker and revokes the key at 20:30. Sansec's last observed malicious activity from a Brevo domain is just before 20:13.

### 2026-09-15 — Hostnames gone, customers told
The malicious hostnames stop resolving. Brevo starts to notify customers.

### 2026-09-16 — Research published
Sansec and ADAMnetworks publish their analyses.

### 2026-09-17 — Brevo's review and plugin details
Brevo publishes its review. BleepingComputer reports on it and describes the plugin.

As of December 24, 2026, searches found no later report from Brevo and no arrest.

## Remediation & Mitigation

**Visitors who ran the command**

- Disconnect the computer, run a full antivirus scan, and change the passwords used on it.

**WordPress site owners who embed Brevo code**

- Check whether an administrator was logged in and browsing the site on September 14.
- Search access logs from that day for a plugin upload followed by an activation.
- Compare the plugin folders on disk, including must-use plugins, with the list in the admin screen. The plugin can hide from that list.
- If anything is found, remove it, change administrator passwords and end active sessions.

**Published indicators**

| Indicator | Source and role |
| --- | --- |
| `cdn[.]sendibt1[.]com`, `cdn2` to `cdn4` and `cdn9` to `cdn11` on the same domain | Sansec: malicious hostnames, offline since September 15 |
| `/f.js` on those hosts | Sansec, ADAMnetworks: loader |
| `glegchner[.]com` | BleepingComputer: command server for the plugin |
| `yelahaye[.]surf`, `boiseno[.]club` | BleepingComputer: other distribution domains |
| `corralos[.]beer` | BleepingComputer: ClickFix loader |

Do not block `sendibt1[.]com` as a whole. Sansec notes that Brevo uses it for email tracking. Sansec also publishes file hashes for the altered scripts.

**What Brevo changed**

- It removed the Worker, routes and hostnames, revoked the key and related credentials, and cleared cached copies.
- It replaced the stored key with short-lived tokens that have limited rights.
- It plans alerts on changes to Workers, routes and DNS, a central store for keys, and regular scans of its public scripts.

**Organizations in general**

- Keep CDN and DNS keys out of source code, limit what each can do, and rotate them.
- Alert on new edge workers, routes and DNS records.
- Check scripts as visitors receive them, not only as they are stored.
- Do not load marketing scripts in pages where administrators are signed in.

## Sources & References

- [Brevo: Security Incident - ClickFix](https://status.brevo.com/incidents/01M2QBC4EZ24ZACW6SWQYVW8N3/write-up) — Brevo, 2026-09-17
- [Brevo: Attacker gained access to client accounts](https://status.brevo.com/incidents/01M266V1CZKJQNGZRNEGFD5CQE/write-up) — Brevo, 2026-09-10
- [Sansec: Brevo supply chain attack hits 100k+ sites with Wordpress backdoors and Clickfix malware](https://sansec.io/research/brevo-supply-chain-attack) — Sansec, 2026-09-16
- [ADAMnetworks: Brevo delivered ClickFix through its own infrastructure](https://adamnet.works/blog/brevo-delivers-kongtuke-clickfix-to-customer-sites/index.html) — ADAMnetworks, 2026-09-16
- [BleepingComputer: Brevo supply-chain attack injected ClickFix scripts on customer sites](https://www.bleepingcomputer.com/news/security/brevo-supply-chain-attack-injected-clickfix-scripts-on-customer-sites/) — BleepingComputer, 2026-09-17
- [Security Affairs: Brevo Supply-Chain Attack Infected Over 100,000 Websites](https://securityaffairs.com/199355/hacking/brevo-supply-chain-attack-infected-over-100000-websites.html) — Security Affairs, 2026-09-18
- [SecurityWeek: Trezor Says 347,000 Users Received Phishing Emails After Brevo Hack](https://www.securityweek.com/trezor-says-347000-users-received-phishing-emails-after-brevo-hack/) — SecurityWeek, 2026-09-11
