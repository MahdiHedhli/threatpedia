---
eventId: TP-2026-0472
title: "Rank Math PRO WordPress Plugin Distributed With a Backdoor for 11 Hours"
date: 2026-10-15
attackType: "Supply Chain"
severity: high
sector: "Technology"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves:
  - "CVE-2026-111862"
relatedSlugs:
  - "bdthemes-wordpress-plugin-compromise-2026"
  - "funnelkit-funnel-builder-woocommerce-checkout-skimming-2026"
tags:
  - "rank-math-pro"
  - "wordpress"
  - "wordpress-plugin"
  - "supply-chain"
  - "backdoor"
  - "trojanized-update"
  - "cve-2026-111862"
sources:
  - url: "https://rankmath.com/kb/pro-3-0-123-security-incident/"
    publisher: "Rank Math"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://rankmath.com/changelog/"
    publisher: "Rank Math"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-26"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-111862"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://patchstack.com/database/wordpress/plugin/seo-by-rank-math-pro/vulnerability/wordpress-rank-math-seo-pro-plugin-3-0-123-unauthenticated-embedded-malicious-code-vulnerability"
    publisher: "Patchstack"
    publisherType: research
    reliability: R2
    publicationDate: "2026-10-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://patchstack.com/articles/updraftcentral-key-compromise-wordpress-backdoors/"
    publisher: "Patchstack"
    publisherType: research
    reliability: R2
    publicationDate: "2026-10-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.therepository.email/rank-math-confirms-system-breach-delivered-malware-to-several-hundred-pro-customers"
    publisher: "The Repository"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/wordpress-seo-plugin-rank-math-compromised-to-backdoor-websites"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thehackernews.com/2026/10/popular-wordpress-seo-plugin-rank-math.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-19"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Rank Math states that copies of PRO 3.0.123 it served between October 15 and 16, 2026 contained malware."
  - techniqueId: "T1583.001"
    techniqueName: "Domains"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: probable
    evidence: "The lookalike domain used by the malware was registered about a day before the altered packages were served."
  - techniqueId: "T1505.003"
    techniqueName: "Web Shell"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: probable
    evidence: "Rank Math's notice tells affected sites to look for hidden PHP backdoors in plugins, themes, must-use plugins, and uploads, and says the backdoor is recreated on visits."
  - techniqueId: "T1136.001"
    techniqueName: "Local Account"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: probable
    evidence: "Rank Math lists administrator accounts beginning with wpsupport_ as an indicator."
  - techniqueId: "T1053.003"
    techniqueName: "Cron"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: probable
    evidence: "Rank Math lists crontab entries with a specific tag as an indicator."
  - techniqueId: "T1036.005"
    techniqueName: "Match Legitimate Resource Name or Location"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: probable
    evidence: "Rank Math lists a PHP file placed among the WordPress core files under a core-style name."
---

## Summary

For about 11 hours on October 15 and 16, 2026, copies of Rank Math PRO 3.0.123 downloaded from the vendor carried malware. Rank Math PRO is the paid edition of a WordPress search optimization plugin. The vendor gives the window as October 15 at 20:02 UTC to October 16 at 07:12 UTC. It removed the files and released a clean version, 3.0.124, on October 16.

Installing 3.0.124 does not clean a site that ran the bad copy. Rank Math says the malware can rebuild a hidden backdoor whenever someone visits the site, and that any site where the affected package was activated should be treated as compromised.

The version number alone does not show whether a site is affected. Version 3.0.123 was first released on October 7, and both Rank Math and Wordfence describe only packages obtained during the window as affected. The free plugin on WordPress.org, which is active on more than 4 million sites, was not affected.

Rank Math's notice refers to "a limited number of users." The Repository, a WordPress news site, reported that the company confirmed a breach of its systems and that the malware reached several hundred PRO customers. Rank Math has not said publicly how the attacker got in, and nobody has been named as responsible.

The compromise is tracked as CVE-2026-111862. Wordfence, which assigned the identifier, scores it 9.8 (critical).

## Technical Analysis

**What was compromised.** This was not a coding flaw in the plugin. The attacker placed altered files in the vendor's own distribution. The Hacker News reported that the bad copies came both as downloads from rankmath.com and as plugin updates, but also noted that Rank Math had not said how many customers received them or whether automatic updates delivered them. No comparison hashes for the clean and altered 3.0.123 packages had been published when it reported on October 19.

**What the malware does.** According to Rank Math's notice, the malware:

- contacts rank1cdn[.]com, a domain made to look like the vendor's
- recreates its backdoor when the site is visited
- can leave PHP files in other plugins, in themes, in the must-use plugins folder, and in the uploads folder
- can create administrator accounts, add a fake WordPress core file, change `.htaccess` rules, and add scheduled tasks
- can expose any secret the site can read, including database credentials and API keys

Verisign registration data cited by The Hacker News shows the lookalike domain was registered on October 14 at 19:31 UTC, about a day before the window opened.

**A related sample.** BleepingComputer found a PHP file on VirusTotal that shares several markers with Rank Math's notice, including the same obfuscation key, database entry, cron tag, and account name prefix. That sample can run commands, change WordPress databases, and steal cloud credentials and SSH keys. BleepingComputer said the overlap suggests the same actor, but it could not confirm that the file was delivered through the plugin. Its abilities should not be assumed for every affected site.

## Attack Chain

### Stage 1: Preparation

The lookalike domain was registered on October 14, 2026.

### Stage 2: Access to the Vendor

An attacker gained access to Rank Math's systems. Which systems, and how, has not been disclosed.

### Stage 3: Distribution

Altered 3.0.123 packages were served from October 15 at 20:02 UTC under a version number that was already in legitimate use.

### Stage 4: Activation and Persistence

When a site owner activated the package, the malware could plant backdoors outside the plugin's own folder. This is why deleting or updating the plugin does not end the compromise.

### Stage 5: Access to Secrets

Credentials and keys readable by the website could be taken. The sources consulted do not document what the attacker did with access to particular sites.

## Impact Assessment

**Sites.** The public figure is several hundred PRO customers, reported by The Repository. One customer may run many sites, and no source gives a count of sites that activated the bad copy. The figure of more than 4 million installations belongs to the free plugin and does not measure this incident.

**Data.** Rank Math told customers to assume that passwords, database credentials, and API keys reachable from an affected site may have been exposed, and its rotation list includes payment gateway and mail service keys. Its notice does not say whether customer account or payment data held by Rank Math itself was accessed.

**Side effect for free accounts.** Rank Math said some free rankmath.com accounts registered from October 13 to 16 were deleted during a system refresh, and that it e-mailed those users.

**Exploitation status.** CISA's assessment in the National Vulnerability Database (NVD) record, made on October 20, listed exploitation as "none," and the record carries no Known Exploited Vulnerabilities entry. That does not lower the risk for a site that ran the package, because the malicious code was already inside it.

## Attribution

No person or group has been publicly linked to the attack. The Hacker News reported that neither Rank Math nor Wordfence identified an actor and that no published source tied the incident to earlier attacks on WordPress plugin vendors. Those include the [BdThemes feed poisoning](/incidents/bdthemes-wordpress-plugin-compromise-2026/) of August 2026.

**UpdraftCentral is a separate incident.** On October 18 and 19, attackers used stolen UpdraftCentral connection keys to install backdoor plugins on WordPress sites. Some coverage mentions both events because they happened days apart. No source consulted connects them, and the published indicators and methods differ: one altered a plugin package, the other misused remote management keys.

## Timeline

### 2026-10-07 — Version 3.0.123 Released

Rank Math published the legitimate release, according to its changelog.

### 2026-10-14 — Lookalike Domain Registered

rank1cdn[.]com was registered at 19:31 UTC.

### 2026-10-15 — Distribution Begins

Altered copies of 3.0.123 were available from 20:02 UTC.

### 2026-10-16 — Distribution Ends and Clean Version Released

The window closed at 07:12 UTC. Rank Math released 3.0.124 and published its incident notice later that day.

### 2026-10-17 — Security Databases List the Compromise

Patchstack and Wordfence published entries for the backdoored version.

### 2026-10-19 — CVE Record Published

CVE-2026-111862 appeared in NVD.

### 2026-10-20 — Scope Reported

The Repository reported that several hundred PRO customers had received the malware.

### 2026-10-22 — Vendor Guidance Updated

Rank Math made the last change to its notice seen in the copy consulted. It still gave no cause. Searches through December 25, 2026 found no later findings from the company.

## Remediation & Mitigation

**Decide whether a site is affected.** No published file hash or signature separates a clean 3.0.123 package from an altered one, so the test is when the package came from Rank Math:

- A site is in scope if its copy of 3.0.123 was downloaded, or delivered as an update, between October 15 at 20:02 UTC and October 16 at 07:12 UTC. Download records, the date on a saved ZIP file, and hosting or update logs can help. A ZIP file downloaded in the window is suspect even if it was installed later or on another site.
- Any indicator in the table below is a sign of compromise. Finding none does not prove that a site is clean, as Wordfence warns.
- Rank Math says it notified all affected customers, and it offers support to anyone who is unsure. If the download time cannot be established, the cautious choice is to treat the copy as affected.
- Get the replacement by signing in at rankmath.com. The Repository reports that the company never sends login or download links by e-mail.

**If the package was activated,** Rank Math recommends the following:

1. Restore files and database from a backup made before October 15, 2026, at 20:02 UTC. Then scan the site and install 3.0.124 or later.
2. If there is no such backup, follow the vendor's manual cleanup guide in order. Delete the whole `rank-math-pro` folder and the malicious database entries first, then look for other backdoors.
3. Rotate credentials even after a restore: WordPress accounts, database password, security keys and salts, API and payment keys, SMTP, hosting, FTP or SFTP, and SSH.

**If it was installed but never activated,** delete it, install a clean version, and scan the site. Rank Math says a copy that was downloaded but never installed is not, by itself, a sign that the site was compromised.

**Indicators published by Rank Math:**

| Type | Indicator |
|---|---|
| Domain | rank1cdn[.]com |
| Database option names | `_uf6qdn2hmm`, `t8krdk990phb`, `_np5pvf754c` |
| Fake core file | `wp-includes/class-wp-cache-util.php` |
| Administrator accounts | Names starting with `wpsupport_`, or e-mail addresses at wp-mail[.]net |
| Cron entries | Lines tagged `#ms6v46` |
| Obfuscation key in PHP files | `xmmqhn` |

Also check for unexpected PHP files in the plugin's own `includes` folder, in other plugins and themes, and in the uploads folder, `.cache` files that `.htaccess` rules run as PHP, unknown SSH keys, and unfamiliar processes. On a server that hosts several sites, check all of them, since a backdoor may be able to reach files outside the first site. Block outgoing connections to the domain, but do not treat a quiet network log as proof that a site is clean.

## Sources & References

- [Rank Math: Rank Math PRO 3.0.123 Security Incident: How to Secure Your Website](https://rankmath.com/kb/pro-3-0-123-security-incident/) — Rank Math, 2026-10-22
- [Rank Math: Changelog](https://rankmath.com/changelog/) — Rank Math, 2026-11-26
- [National Vulnerability Database: CVE-2026-111862 Detail](https://nvd.nist.gov/vuln/detail/CVE-2026-111862) — National Vulnerability Database, 2026-10-20
- [Patchstack: Backdoor in WordPress Rank Math SEO PRO Plugin](https://patchstack.com/database/wordpress/plugin/seo-by-rank-math-pro/vulnerability/wordpress-rank-math-seo-pro-plugin-3-0-123-unauthenticated-embedded-malicious-code-vulnerability) — Patchstack, 2026-10-17
- [Patchstack: Stolen UpdraftCentral Keys Are Backdooring WordPress Sites](https://patchstack.com/articles/updraftcentral-key-compromise-wordpress-backdoors/) — Patchstack, 2026-10-19
- [The Repository: Rank Math Confirms System Breach Delivered Malware to Several Hundred PRO Customers](https://www.therepository.email/rank-math-confirms-system-breach-delivered-malware-to-several-hundred-pro-customers) — The Repository, 2026-10-20
- [BleepingComputer: WordPress SEO plugin Rank Math compromised to backdoor websites](https://bleepingcomputer.com/news/security/wordpress-seo-plugin-rank-math-compromised-to-backdoor-websites) — BleepingComputer, 2026-10-19
- [The Hacker News: Popular WordPress SEO Plugin Rank Math PRO Hijacked to Deliver Self-Restoring Backdoor](https://thehackernews.com/2026/10/popular-wordpress-seo-plugin-rank-math.html) — The Hacker News, 2026-10-19
