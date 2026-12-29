---
eventId: TP-2026-0528
title: "SyncPress Fake WordPress Plugins Used for ClickFix Malware Delivery and Linked to Card Skimming"
date: 2026-12-22
attackType: "Website Compromise / Malware Delivery"
severity: high
sector: "Technology / E-commerce"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: C
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "bdthemes-wordpress-plugin-compromise-2026"
  - "funnelkit-funnel-builder-woocommerce-checkout-skimming-2026"
  - "brevo-cdn-supply-chain-attack-2026"
tags:
  - "syncpress"
  - "wordpress"
  - "malicious-plugin"
  - "clickfix"
  - "web-skimming"
  - "phishing"
  - "infostealer"
  - "node-js"
  - "stolen-credentials"
sources:
  - url: "https://threatlabs.netskope.com/blog/2026/12/syncpress-multi-crime-ops"
    publisher: "Netskope"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://ohey.ca/threats/clickfix/framefinger/"
    publisher: "Ohey"
    publisherType: research
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.darkreading.com/application-security/syncpress-campaign-wordpress-attackapalooza"
    publisher: "Dark Reading"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.scworld.com/brief/syncpress-campaign-targets-wordpress-sites-with-multi-pronged-attack-strategy"
    publisher: "SC Media"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://wordpress.org/news/2023/12/alert-wordpress-security-team-impersonation-scams/"
    publisher: "WordPress.org"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-12-04"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "Netskope found no shared vulnerable component on the sampled sites and says the evidence points to automated use of valid administrator credentials."
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Netskope describes emails to site administrators that posed as a WordPress advisory and carried a malicious shortcut file."
  - techniqueId: "T1204.004"
    techniqueName: "Malicious Copy and Paste"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "A fake Cloudflare check on infected sites told selected visitors to paste and run a command in the Windows Run dialog."
  - techniqueId: "T1053.005"
    techniqueName: "Scheduled Task"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The implant is restarted by a scheduled task named Advanced_install at logon and every 15 minutes."
  - techniqueId: "T1059.007"
    techniqueName: "JavaScript"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The installer places a legitimate Node.js program next to an obfuscated JavaScript implant that polls a server for commands."
---

## Summary

SyncPress is the name Netskope gave to a criminal operation that installs fake plugins on WordPress sites. The name comes from the two plugins, `wordpress-api-sync` and `wp-sync-api`. Netskope published its findings on 2026-12-22 and had seen about 1,000 sites running the plugins since September 2026.

The fake plugins show some visitors a false security check that tricks them into installing malware on a Windows computer. Shared infrastructure also connects the operation to two other activities: phishing emails that target WordPress site administrators, and scripts that steal card data on separate online shops.

Netskope found no software flaw behind the infections. It believes that the operators signed in with valid administrator passwords. No victim or attacker is named, and the operation was still adding sites on 2026-12-21.

## Technical Analysis

### The fake plugins

`wordpress-api-sync` appeared in September 2026, and `wp-sync-api` followed in December. About 80 sites carried both. The plugins are uploaded like any normal plugin but hide themselves from the plugin list in the WordPress dashboard. An administrator who checks only that list will not see them. Ohey, a web threat intelligence service that calls the plugin code FrameFinger, found the same behavior: the lure stays off for logged-in users and on administration pages. Ohey also saw it loaded from a fake plugin folder named `block-lab-pro`.

The plugins cannot update themselves. The operators pushed new versions to many sites with scripts on 2026-12-14 and 2026-12-21, which suggests that they still held working access at that time.

Tracking first ran through the domain `ssn-api[.]com`. After that domain was suspended, the operators moved to `cap-stat[.]pro`. They used Cloudflare Workers, small programs hosted by Cloudflare, to hold settings and to choose which visitors saw the lure.

### Three activities and how firmly they are linked

- **Malware through infected sites.** This is the part that the plugins carry out themselves.
- **Phishing of administrators.** This began in late 2025, about a year before the plugins appeared. The domain `static-yotpo[.]com` served both the phishing pages and card-skimming code. Netskope notes that stolen passwords can be sold and used much later, but it has no proof that these emails provided the access used for the plugins.
- **Card skimming.** Netskope says the operation "seems connected" to skimmers on separate online shops, because they share network ranges and a code-hiding tool. It does not say that the 1,000 WordPress sites were skimming cards.

### Published indicators

Netskope publishes these and more, including file hashes. The addresses can change quickly and may later belong to someone else. Ohey lists ten hosts that served the lure between 2026-11-25 and 2026-12-24, nine of them on domains that are not in this table, so blocking these domains alone is not enough.

| Indicator | Role |
|---|---|
| `wordpress-api-sync`, `wp-sync-api` | Fake plugin names |
| `cap-stat[.]pro`, `ssn-api[.]com` | Current and earlier tracking servers |
| `nsdns[.]top`, `querssn[.]icu` | False security check and malware download |
| `wp-patches[.]com` | Administrator phishing download |
| `static-yotpo[.]com` | Skimmer code and phishing pages |
| `leads-doubleclick[.]net`, `cdnjs-cloud[.]com` | Collection of stolen card data |
| `195[.]123[.]234[.]60` | Control server for the malware |
| `C:\ProgramData\install\` | Malware folder on Windows |
| `sys_cache.msi`, `run-hidden.vbs`, `client_https_rest.pkg.cjs` | Malware files |
| `Advanced_install` | Scheduled task that restarts the malware |

## Attack Chain

### Stage 1: Phishing of Administrators

Emails posed as a WordPress advisory about CVE-2025-54552. Dark Reading notes that no such CVE exists, and the US National Vulnerability Database held no record of it on 2026-12-25. An attached shortcut file opened a decoy document and quietly installed malware. Netskope says that the malware resembles MetaStealer, which steals passwords, but it does not confirm the exact family.

### Stage 2: Access to WordPress Sites

The operators appear to sign in with valid administrator accounts by script. How they obtained those accounts is not confirmed.

### Stage 3: Plugin Installation

A fake plugin is uploaded, hides from the dashboard, and reports to the operators' server.

### Stage 4: False Security Check

The plugin sends details such as the visitor's platform, language, and time zone to the operators, whose server decides who sees the lure, according to Ohey. Those chosen see a full-page imitation of a Cloudflare check. It asks them to open the Windows Run dialog, paste, and press Enter. The pasted command downloads and installs malware. This trick is known as ClickFix.

### Stage 5: Control of the Visitor's Computer

The installer sets up a legitimate copy of Node.js together with a hidden script. The script contacts its control server and waits for orders. Netskope says that the operators can run commands or steal data at will.

### Stage 6: Card Theft on Linked Shops

On separate shops, scripts imitate the payment pages of PayPlug in France, Redsys in Spain, and Telr in the United Arab Emirates. The Spanish version also asks for the one-time code that a bank sends to approve a payment.

## Impact Assessment

| Figure | What Netskope counted | As of |
|---|---|---|
| About 1,000 | Sites seen running either plugin since September 2026 | 2026-12-22 |
| 433 | Sites in the current phase, which began on 2026-11-20 | 2026-12-21 |
| About 13 a day | Average number of sites added in the current phase | 2026-12-21 |
| 38 | Sites added on the busiest day, 2026-12-18 | 2026-12-21 |

The site figures are running totals. They do not show how many sites are infected today. The 433 count comes from web traffic that Netskope could see, so the true number may differ. SC Media describes about 1,000 sites as being under the attackers' control, which goes further than Netskope's wording.

No source reviewed says how many visitors were infected, how many cards were stolen, or how much money was lost. A separate Netskope figure of 569 organizations affected in November 2026 covers all ClickFix activity and does not refer to SyncPress alone.

Netskope estimates that the visible running costs are in the low hundreds of US dollars a month. Dark Reading, citing Netskope's director of threat research, adds that automation driven by AI is probably the main reason for the operation's scale. Netskope's own write-up does not make that claim.

## Attribution

No actor, group, or country has been named. Netskope refers only to "operators" and does not say whether one group or several are involved. The shared servers may point to one team, to partners, or to a common supplier.

The figures and the links to phishing and card skimming come from Netskope alone. Dark Reading and SC Media report on its research and add no separate evidence. Ohey documented the plugin code and the lure on its own, but it does not mention SyncPress, phishing emails, or card theft, and it names no operator.

## Timeline

### 2025 — Administrator Phishing Begins

Netskope dates the emails to late in the year and gives no exact day.

### 2026-09 — First Fake Plugin

`wordpress-api-sync` appears on compromised sites.

### 2026-11-20 — Current Phase Starts

Tracking moves to `cap-stat[.]pro` after the earlier domain is suspended.

### 2026-12-14 — Scripted Update

The operators push a new plugin version across infected sites. A second round follows on 2026-12-21.

### 2026-12-18 — Busiest Day

Netskope records 38 new sites.

### 2026-12-22 — Findings Published

Netskope names the operation and releases indicators.

## Remediation & Mitigation

**Site administrators:**

- Look in the `wp-content/plugins` folder on the server itself for `wordpress-api-sync`, `wp-sync-api`, `block-lab-pro`, and any folder you do not recognize. The dashboard does not show these plugins.
- If one of them is present and you did not install it yourself, treat the site as fully compromised. Save evidence, then remove the plugin, restore from a clean copy where possible, and look for other changes and unknown accounts. Removing the plugin alone leaves the stolen access in place.
- Change all administrator, hosting, and database passwords from a clean computer, end active sessions, and turn on multifactor authentication. Netskope advises changing administrator passwords often.
- Ignore emails that ask you to install a fix. WordPress.org says that its security team will never email you to request that you install a plugin or theme, or ask for an administrator password.

**Online shops:**

- Keep a list of the scripts that run on checkout pages and investigate any change. Check the systems that publish code to the shop as well.

**Companies and visitors:**

- Never paste a command from a web page into the Windows Run dialog. A real security check does not ask for this.
- Search Windows computers for the `Advanced_install` task and the `C:\ProgramData\install\` folder.
- Alert on installer files that start from user-writable folders soon after the Run dialog is used.
- On an affected computer, isolate it and change passwords that were used there.

Some of these steps, including multifactor authentication, evidence handling, and isolation, are general advice and do not come from Netskope.

## Sources & References

- [Netskope: SyncPress: Multi-Crime Ops on Hacked WordPress Sites](https://threatlabs.netskope.com/blog/2026/12/syncpress-multi-crime-ops) — Netskope, 2026-12-22
- [Ohey: FrameFinger ClickFix: full-screen iframe and finger](https://ohey.ca/threats/clickfix/framefinger/) — Ohey, 2026-12-24
- [Dark Reading: 'SyncPress' Campaign Kicks Off WordPress Attackapalooza](https://www.darkreading.com/application-security/syncpress-campaign-wordpress-attackapalooza) — Dark Reading, 2026-12-23
- [SC Media: SyncPress campaign targets WordPress sites with multi-pronged attack strategy](https://www.scworld.com/brief/syncpress-campaign-targets-wordpress-sites-with-multi-pronged-attack-strategy) — SC Media, 2026-12-24
- [WordPress.org: Alert: WordPress Security Team Impersonation Scams](https://wordpress.org/news/2023/12/alert-wordpress-security-team-impersonation-scams/) — WordPress.org, 2023-12-04
