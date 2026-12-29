---
eventId: "TP-2026-0456"
title: "BdThemes WordPress Plugins Used to Create Rogue Administrators Through a Poisoned Vendor Feed"
date: 2026-08-07
attackType: "Supply Chain"
severity: high
sector: "Technology"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves:
  - "CVE-2026-92991"
relatedSlugs:
  - "brevo-cdn-supply-chain-attack-2026"
  - "funnelkit-funnel-builder-woocommerce-checkout-skimming-2026"
  - "optimizely-web-experimentation-script-injection-2026"
tags:
  - "bdthemes"
  - "wordpress"
  - "elementor"
  - "element-pack"
  - "supply-chain"
  - "cross-site-scripting"
  - "web-shell"
  - "rogue-administrator"
  - "cve-2026-92991"
sources:
  - url: "https://plugins.svn.wordpress.org/bdthemes-element-pack-lite/trunk/changelog.txt"
    publisher: "BdThemes"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://plugins.trac.wordpress.org/changeset/3638625/bdthemes-prime-slider-lite#file428"
    publisher: "BdThemes"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://plugins.trac.wordpress.org/changeset/3638660/ultimate-post-kit#file531"
    publisher: "BdThemes"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://wordpress.org/plugins/bdthemes-element-pack-lite/"
    publisher: "WordPress.org"
    publisherType: community
    reliability: R1
    publicationDate: "2026-12-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://wordpress.org/plugins/live-copy-paste/"
    publisher: "WordPress.org"
    publisherType: community
    reliability: R1
    publicationDate: "2026-11-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-92991"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cert.europa.eu/publications/threat-intelligence/cb26-09/"
    publisher: "CERT-EU"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://optinmonster.com/security-incident-tampered-script-served-via-optinmonster-and-trustpulse"
    publisher: "OptinMonster"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/bdthemes-plugins-supply-chain-hack-creates-rogue-wordpress-admins"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thehackernews.com/2026/08/bdthemes-supply-chain-attack-poisons.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://blog.fiscybersec.com/bdthemes-wordpress-supply-chain-poisoned-json-en"
    publisher: "FPT IS Security"
    publisherType: research
    reliability: R3
    publicationDate: "2026-08-20"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Wordfence, as reported by The Hacker News, says attackers replaced JSON files in the vendor's storage bucket that BdThemes plugins load on customer sites."
  - techniqueId: "T1059.007"
    techniqueName: "JavaScript"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The Hacker News describes injected JavaScript that ran in the browser of a logged-in administrator on each wp-admin page load."
  - techniqueId: "T1136"
    techniqueName: "Create Account"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The Hacker News describes scripts that created a rogue WordPress administrator with the signed-in administrator's rights."
  - techniqueId: "T1505.003"
    techniqueName: "Web Shell"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "BleepingComputer and The Hacker News report a PHP web shell, emer-run.php, installed through a fake plugin."
  - techniqueId: "T1564.002"
    techniqueName: "Hidden Users"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The Hacker News describes a module that changes database queries so the rogue account does not appear in the user list or count."
---

## Summary

In August 2026, attackers used a banner feed run by the plugin developer BdThemes to take over WordPress sites. Seven BdThemes plugins load promotional messages from the vendor's own storage. The attackers replaced those messages with a script, and a flaw in the plugins let that script run in the browser of any administrator who opened the WordPress dashboard.

The script created a hidden administrator account and could install a web shell. The site owner did not have to click anything, and no plugin file changed. A check of plugin files against their official copies would have found nothing wrong at the point of entry.

Wordfence, a WordPress security company, reported the attack on August 8. The WordPress.org plugin team closed the affected listings on August 7 and 8 while it reviewed them. BdThemes published corrected versions from August 8 and then removed the banner system. The listings are available again.

The flaw was given the identifier CVE-2026-92991 on September 18. No source gives a number of compromised sites.

## Technical Analysis

### The banner feed

The plugins contain a component called Biggopti. It fetches JSON files from the vendor's storage on DigitalOcean Spaces and shows them as notices in the WordPress dashboard. Wordfence concluded that the attackers had write access to that storage, which it called a severe compromise of BdThemes' cloud credentials or internal systems. How they got in is not known.

### The flaw

Biggopti placed one field from the feed, `display_id`, into the page without escaping it. That made the feed a route for cross-site scripting. The unsafe code first appeared in Prime Slider on March 1, 2026, and was later copied to the other plugins.

The CVSS score is 5.4, or medium. It assumes that an attacker must first control the vendor's server. In this case that condition was met, so the score understates what happened on affected sites.

### Affected and corrected versions

The affected ranges come from the CVE record. The corrected versions come from BdThemes' changelogs and its commits to the WordPress.org repository.

| Plugin | Affected through | First corrected version |
| --- | --- | --- |
| Element Pack | 8.7.14 | 8.7.15 (August 8) |
| Prime Slider | 4.4.5 | 4.4.6 (August 8) |
| Pixel Gallery | 2.1.14 | 2.1.15 (August 8) |
| Smart Admin Assistant | 2.2.0 | 2.2.1 (August 9), which stopped contacting the feed |
| Live Copy Paste | 1.5.6 | See below |
| Ultimate Post Kit | 4.2.0 | 4.2.1 (August 8) |
| Ultimate Store Kit | 3.0.7 | 3.0.8 (August 8) |

Two records disagree on Live Copy Paste. The CVE record lists versions through 1.5.6 as affected. BdThemes says 1.5.5 fixed the injection on August 8 and 1.5.6 removed the feed on August 10. Version 1.5.7 or later satisfies both.

BleepingComputer still listed the flaw as unpatched on August 10. The WordPress.org listings were closed at that time, and no source says when each one reopened.

## Attack Chain

### Stage 1: Feed poisoned

The attackers replaced legitimate JSON files in the vendor's storage. Two feed addresses carried different scripts.

### Stage 2: Script runs for an administrator

When a logged-in administrator opened any dashboard page, the plugin fetched the feed and the hidden script ran with that person's rights.

### Stage 3: Rogue account

The main script, `w2.js`, first checked in with a control server and stopped if the server told it to. It then created an administrator through the WordPress REST API. The second script, `x.js`, created an account whose name was derived from the site's address and sent the result to the attackers.

### Stage 4: Web shell and persistence

The main script uploaded a fake plugin that held a web shell. The web shell then added two must-use plugins, which WordPress loads without listing them among the ordinary ones. One allowed a login with no password through a special link. The other hid the rogue account from the user list and corrected the displayed user count.

## Impact Assessment

**Exposure.** Element Pack alone has more than 100,000 active installations. BdThemes advertises more than 350,000 across its products. These are install counts, not victims.

**Who was at risk.** A site was exposed if it ran an affected plugin and an administrator opened the dashboard while the feed was poisoned. The start of that window is uncertain. June 23 is the earliest date Wordfence considers possible, based on the records it could review. It first saw attacks on August 7.

**Consequences.** An intruder with an administrator account and a web shell controls the site, including its content, its database and any customer data in it. The sources describe the access gained and do not report what the attackers did with it.

## Attribution

No attacker has been named. Wordfence links the control server to two earlier attacks on WordPress vendors: the backdoored Advanced Responsive Video Embedder plugin in July 2026, and the altered OptinMonster and TrustPulse scripts in June. CERT-EU's August brief also mentions a link to earlier attacks on WordPress suppliers, without naming them. The assessment rests on shared infrastructure as judged by one company.

OptinMonster's own account of its June 12 incident describes a similar goal by a different route. An attacker took a content delivery key from its marketing site and altered a script that customers embed. That script also acted only for logged-in WordPress administrators and tried to create hidden accounts and install a concealed plugin.

The method also resembles the later [Brevo attack](/incidents/brevo-cdn-supply-chain-attack-2026/), in which altered vendor scripts targeted WordPress administrators. No source read here connects the two.

## Timeline

### 2026-03-01 — Flaw introduced
The unsafe handling of the feed first appears in Prime Slider.

### 2026-06-23 — Earliest possible start
The records available to Wordfence put the earliest possible start of the campaign on this date.

### 2026-08-07 — Attacks seen
Wordfence's firewall begins to record attacks. WordPress.org starts closing the listings.

### 2026-08-08 — Disclosure and first fixes
Wordfence publishes its warning. Both feed addresses return clean data. BdThemes commits corrected versions of several plugins.

### 2026-08-10 — Feed removed
BdThemes removes the banner system from Element Pack, Prime Slider, Pixel Gallery and Live Copy Paste. BleepingComputer reports that the company has made no public statement on its website and has not answered its questions.

### 2026-08-13 — Clean-up code added
New versions of Element Pack and Prime Slider block the known malicious server and look for traces of the attack.

### 2026-09-18 — CVE published
Wordfence publishes CVE-2026-92991.

### 2026-10-11 — Clean-up code withdrawn
Element Pack 8.8.9 removes the clean-up module because it could stop the NinjaFirewall plugin from loading.

As of December 25, 2026, searches found no statement from BdThemes about the attack beyond its changelogs, and no arrest.

## Remediation & Mitigation

**Any site that ran one of the seven plugins between June 23 and August 8**

- Update to the current version. An update closes the entry point but does not prove the site is clean, and current versions of Element Pack no longer carry the clean-up module.
- List administrators directly from the database. The dashboard may hide the rogue account and show a matching count.
- Compare the `mu-plugins` and `plugins` folders on disk with what you installed. Do not rely on file dates: FPT IS Security says the must-use files were dated September 2025.
- If you find any trace, treat the whole site as compromised. Remove the files and accounts, or restore a backup from before June 23, then change administrator, database and hosting passwords, and the WordPress security keys, which ends existing sessions.

**Published indicators**

| Indicator | Role |
| --- | --- |
| `ia-cdn[.]com` | Control server |
| `w2.js`, `x.js` | Injected scripts |
| `emer-run.php` | Web shell |
| `wp-smart-thumbnails` | Fake plugin folder |
| `bd_` followed by six characters, with an `@wordpress.org` address | Pattern of the account made by `x.js` |
| `_wplogin` in a request address | Use of the password-free login |
| `fz_emer_login_tokens`, `fz_emer_done_v1` | Entries in the WordPress options table |

The Hacker News and BleepingComputer published the server, scripts, web shell, account pattern and login parameter from Wordfence's research. The folder name and options entries come from FPT IS Security's summary.

**Plugin developers**

- Treat data from your own servers as untrusted, and escape it before display.
- Limit and monitor write access to storage that customer sites read.
- Avoid loading remote promotional content in administrator pages.

## Sources & References

- [BdThemes: Element Pack Addons for Elementor changelog](https://plugins.svn.wordpress.org/bdthemes-element-pack-lite/trunk/changelog.txt) — BdThemes, 2026-08-13
- [BdThemes: Changeset 3638625 for bdthemes-prime-slider-lite](https://plugins.trac.wordpress.org/changeset/3638625/bdthemes-prime-slider-lite#file428) — BdThemes, 2026-08-08
- [BdThemes: Changeset 3638660 for ultimate-post-kit](https://plugins.trac.wordpress.org/changeset/3638660/ultimate-post-kit#file531) — BdThemes, 2026-08-08
- [WordPress.org: Element Pack Addons for Elementor](https://wordpress.org/plugins/bdthemes-element-pack-lite/) — WordPress.org, 2026-12-15
- [WordPress.org: Live Copy Paste for Elementor](https://wordpress.org/plugins/live-copy-paste/) — WordPress.org, 2026-11-19
- [National Vulnerability Database: CVE-2026-92991 Detail](https://nvd.nist.gov/vuln/detail/CVE-2026-92991) — National Vulnerability Database, 2026-09-18
- [CERT-EU: Cyber Brief 26-09 - August 2026](https://cert.europa.eu/publications/threat-intelligence/cb26-09/) — CERT-EU, 2026-09-03
- [OptinMonster: Security Incident: Tampered Script Served via OptinMonster and TrustPulse](https://optinmonster.com/security-incident-tampered-script-served-via-optinmonster-and-trustpulse) — OptinMonster, 2026-06-14
- [BleepingComputer: BdThemes plugins supply-chain hack creates rogue WordPress admins](https://bleepingcomputer.com/news/security/bdthemes-plugins-supply-chain-hack-creates-rogue-wordpress-admins) — BleepingComputer, 2026-08-10
- [The Hacker News: BdThemes Supply Chain Attack Poisons JSON to Create Rogue WordPress Admins](https://thehackernews.com/2026/08/bdthemes-supply-chain-attack-poisons.html) — The Hacker News, 2026-08-11
- [FPT IS Security: BdThemes: A WordPress Supply Chain Attack That Changed No Code At All](https://blog.fiscybersec.com/bdthemes-wordpress-supply-chain-poisoned-json-en) — FPT IS Security, 2026-08-20
