---
eventId: "TP-2026-0555"
title: "UpdraftCentral Connection Keys Stolen and Used to Backdoor WordPress Sites"
date: 2026-10-18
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
cves: []
relatedSlugs:
  - "rank-math-pro-supply-chain-compromise-2026"
  - "bdthemes-wordpress-plugin-compromise-2026"
tags:
  - "updraftcentral"
  - "updraftplus"
  - "teamupdraft"
  - "wordpress"
  - "wordpress-plugin"
  - "supply-chain"
  - "stolen-keys"
  - "backdoor"
  - "customer-data"
sources:
  - url: "https://teamupdraft.com/blog/security-incident-october-2026/"
    publisher: "TeamUpdraft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://teamupdraft.com/updraftplus/changelog/"
    publisher: "TeamUpdraft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://teamupdraft.com/blog/important-security-update-for-updraftplus-and-updraftcentral-users/"
    publisher: "TeamUpdraft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-05"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://nethemba.com/updraftcentral-backdoor-analysis/"
    publisher: "Nethemba"
    publisherType: research
    reliability: R2
    publicationDate: "2026-10-26"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://patchstack.com/articles/updraftcentral-key-compromise-wordpress-backdoors/"
    publisher: "Patchstack"
    publisherType: research
    reliability: R2
    publicationDate: "2026-10-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.therepository.email/attacker-uses-stolen-updraftcentral-keys-to-backdoor-wordpress-sites-after-teamupdraft-breach"
    publisher: "The Repository"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/stolen-updraftcentral-keys-used-to-backdoor-wordpress-sites"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-20"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1606"
    techniqueName: "Forge Web Credentials"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: probable
    evidence: "TeamUpdraft says the attacker created login tokens that its website accepted as genuine and took over an administrator account."
  - techniqueId: "T1213.006"
    techniqueName: "Databases"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "TeamUpdraft says the attacker downloaded a copy of its customer database, which held UpdraftCentral connection keys."
  - techniqueId: "T1199"
    techniqueName: "Trusted Relationship"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "TeamUpdraft, Nethemba, and Patchstack describe customer sites being reached through their existing remote management connection to UpdraftCentral."
  - techniqueId: "T1505.003"
    techniqueName: "Web Shell"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: probable
    evidence: "Nethemba and Patchstack describe PHP plugins installed on victim sites that give the attacker access when a secret value is supplied in a web request."
  - techniqueId: "T1136.001"
    techniqueName: "Local Account"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Patchstack documents backdoor accounts with Editor roles and added administrative capabilities that remain after the plugin is removed."
---

## Summary

An attacker broke into teamupdraft.com, copied the customer database, and used connection keys taken from it to install malicious plugins on customers' WordPress sites. TeamUpdraft makes UpdraftPlus, a backup plugin with more than 4 million active installations. Its UpdraftCentral service lets a customer manage many sites from one dashboard, and the stolen keys gave the attacker the same control.

The company says the database was copied in the early hours of October 18, 2026. Patchstack, a WordPress security firm, recorded backdoor installations from 15:32 UTC that day until 09:23 UTC on October 19.

The plugin itself was not altered. TeamUpdraft says UpdraftPlus and its downloads were unaffected, and no CVE was assigned. Sites were exposed because they still trusted a key that the attacker now held, even if every plugin was up to date. UpdraftPlus 1.26.13 (free) and 2.26.13 (Premium), released on October 19, cancel the older keys. They do not remove a backdoor that is already installed.

TeamUpdraft has not said how many sites were hit. The attacker has not been identified.

## Technical Analysis

**How the vendor was breached.** TeamUpdraft's statement, last updated on November 25, says the attacker first registered several ordinary customer accounts and made many automated login attempts against staff accounts, none of which are known to have worked. The attacker then created login tokens that the website accepted as genuine and took over an administrator account. TeamUpdraft says it has identified the likely routes that made this possible and closed all of them, but it does not describe them. It replaced the secret used to create the tokens. An earlier update spoke of a compromised key being used to access the site.

**What the database held.** TeamUpdraft lists:

- names, e-mail addresses, billing addresses, and order history
- hashed account passwords and two-factor authentication settings
- connection keys for UpdraftCentral, UpdraftVault (backup storage), and UpdraftClone (temporary site copies)

The company does not store card details; Stripe and PayPal handle payments.

**Why the keys were enough.** A site linked to UpdraftCentral accepts any command signed with the matching key and runs it with the rights of the user who made the link. There is no separate approval, and Patchstack notes that the keys do not expire. The Repository quoted the support firm NerdPress as finding compromised keys created between 2018 and 2021. Some owners did not know that they had one: until October 26, the option to add a site to UpdraftCentral was switched on by default when a site was connected to a TeamUpdraft account.

**What was installed.** The attacker used the remote management channel to upload plugins with changing names. Patchstack counted 99. They can create an account with the Editor role plus administrator-level permissions, or log the attacker in without the normal login form and its second factor. Some copies contained a coding error that crashed the site, which is how the security firm Nethemba noticed the attack on its own sites. Nethemba also describes a version that hides from the plugin list.

**A different flaw from June.** CVE-2026-10795, fixed in UpdraftPlus 1.26.5 and 2.26.5 on June 5, allowed UpdraftCentral commands to be forged without knowing the key, on sites that had an active connection. Nethemba's sites were patched against it and were still attacked, because the October commands were signed with valid keys.

## Attack Chain

### Stage 1: Probing the Vendor

On October 16, the attacker opened customer accounts and tried to log in to staff accounts.

### Stage 2: Administrator Access

On the evening of October 17, forged login tokens gave the attacker an administrator account on teamupdraft.com.

### Stage 3: Database Theft

Early on October 18, after several failed attempts, the attacker downloaded a copy of the customer database.

### Stage 4: Commands to Customer Sites

From the afternoon of October 18, signed commands instructed connected sites to install plugins. They came from the attacker's own server, not from TeamUpdraft's infrastructure. On Nethemba's sites, a test command came hours before the installation attempt.

### Stage 5: Persistent Access

The plugins created or opened privileged accounts. Those accounts stay behind when the plugin is deleted.

## Impact Assessment

**Websites.** No total has been published. BleepingComputer put the number potentially exposed at around 400,000. Nethemba traces that figure to a TeamUpdraft estimate, made for the June flaw, that fewer than 10 percent of users have an UpdraftCentral or Migrator key. It is an upper bound on exposure, not a count of compromised sites. Known cases are much smaller: Nethemba had two sites backdoored and one failed attempt, and NerdPress reported eight client sites and its own blog.

**Why some sites escaped.** On Nethemba's third site, the key belonged to a user who was not allowed to install plugins, so the command failed.

**Customers.** People with a teamupdraft.com account had contact, billing, and order data exposed whether or not they used UpdraftCentral. The company has not published a count. It reported the breach to the UK Information Commissioner's Office, contacted the police, and hired an outside security firm.

**Backups.** TeamUpdraft says backups kept in a customer's own storage, such as Google Drive or Amazon S3, were not affected by the breach of its website. It advises changing storage credentials if a site was accessed through UpdraftCentral. All sites were disconnected from UpdraftVault, so backups to that service stop until the owner reconnects. The statement does not say outright whether data in UpdraftVault was accessed.

**Not affected.** TeamUpdraft says self-hosted UpdraftCentral was not affected and that free UpdraftPlus users without a teamupdraft.com account need take no special action.

## Attribution

Nobody has been publicly identified. TeamUpdraft suspects that the attacker used AI to work faster, citing the speed of the attack and the faulty backdoor plugins. That is the company's inference.

Nethemba relays another administrator's report that the main attacking address had tried other attacks on two sites on September 23. This hints at earlier activity by the same operator, but it does not show that the vendor was breached before October.

**Rank Math PRO is a separate incident.** The [Rank Math PRO compromise](/incidents/rank-math-pro-supply-chain-compromise-2026/) of October 15 and 16 happened days earlier and also involved a WordPress plugin vendor. There, the plugin package itself was altered. Here, legitimate management keys were misused and the plugin was clean. The published indicators differ, and no source consulted links the two.

## Timeline

### 2026-10-16 — Login Attempts at TeamUpdraft

The attacker created customer accounts and targeted staff logins.

### 2026-10-17 — Administrator Account Taken Over

Access to teamupdraft.com was gained in the evening.

### 2026-10-18 — Database Copied and Attacks Begin

The database was downloaded in the early hours. Patchstack saw the first backdoor installation at 15:32 UTC. TeamUpdraft staff noticed the activity in the evening, removed the attacker's access, and signed out all accounts.

### 2026-10-19 — Disclosure and Two Updates

Nethemba and Patchstack published analyses, and TeamUpdraft confirmed the breach. Version 1.26.12 was meant to cancel old keys but did not. Version 1.26.13 followed just after 10 p.m. UK time, and WordPress.org pushed it automatically.

### 2026-10-21 — Attacker Still Active

Nethemba logged further commands from the same address.

### 2026-10-23 — Cutoff Corrected and Passwords Reset

By this date TeamUpdraft had corrected the time before which keys are cancelled, from 22:00 to 13:07 UK time (12:07 UTC) on October 18. Accounts with unchanged passwords were forced to reset them.

### 2026-10-26 — Default Changed

UpdraftPlus 1.26.14 stopped adding sites to UpdraftCentral by default.

### 2026-10-29 — Follow-On Access Reported

TeamUpdraft warned that a plugin left behind on a site had later been used to create a new administrator.

### 2026-11-25 — Fuller Vendor Account

TeamUpdraft added details of the break-in. No later findings were located in searches through December 25, 2026.

## Remediation & Mitigation

**Any site ever connected to UpdraftCentral Cloud**

1. Update UpdraftPlus to at least 1.26.13 or 2.26.13. The current release is 1.26.17 or 2.26.17, dated December 8. Do not rely on 1.26.12 or 2.26.12.
2. Delete all UpdraftCentral keys on the site itself under Settings, UpdraftPlus Backups, Advanced Tools, UpdraftCentral. Removing the site from the dashboard is not enough. Keys created on October 18 after 12:07 UTC are not cancelled by the update.
3. Check the site even if it looks clean or was disconnected long ago.

**What to look for**

| Type | Indicator |
|---|---|
| Plugin description | "Small maintenance toolkit: keeps option storage tidy." |
| Recurring plugin name | Site Health Cache |
| Accounts | Editors with the `manage_options` capability; display name "Site Tools"; e-mail at example.org; `data-ops43`, `media-staff96` |
| Database | Option names ending in `_sync_token` |
| UpdraftCentral log | Unexpected `plugin.upload_plugin` commands |
| Source addresses | 43.250.53[.]42 and 2a09:bac5:4e21:2e3c::49b:9 |

Look in the plugin folders on the server, because the dashboard may not list a hidden plugin. Patchstack cautions that addresses change and that names alone are weak evidence.

**If anything is found**

- Delete the UpdraftCentral key first, so that the attacker cannot send a replacement. Then deactivate the plugin and move its folder out of the web root over SFTP or SSH. Do not delete it from the WordPress dashboard, because its uninstall routine erases traces. Remove its database entry and the rogue account afterward.
- Do not repair a plugin that crashes the site: Patchstack warns that fixing the error turns the backdoor on.
- Restore from a backup made before October 17, or treat the site as fully compromised.
- Reset WordPress security keys and salts, administrator and editor passwords, and storage credentials.

**Everyone with a teamupdraft.com account** should change that password and any reuse of it, set up two-factor authentication again, and expect phishing that quotes real order details.

**Longer term,** create remote management keys under a user who cannot install plugins, remove unused connections, and review whether each site needs one at all.

## Sources & References

- [TeamUpdraft: TeamUpdraft security incident: What customers need to know](https://teamupdraft.com/blog/security-incident-october-2026/) — TeamUpdraft, 2026-11-25
- [TeamUpdraft: UpdraftPlus Changelog](https://teamupdraft.com/updraftplus/changelog/) — TeamUpdraft, 2026-12-08
- [TeamUpdraft: Important security update for UpdraftPlus and UpdraftCentral users](https://teamupdraft.com/blog/important-security-update-for-updraftplus-and-updraftcentral-users/) — TeamUpdraft, 2026-06-05
- [Nethemba: Critical security problem in UpdraftCentral: an attacker holding the service's keys planted a backdoor on our websites](https://nethemba.com/updraftcentral-backdoor-analysis/) — Nethemba, 2026-10-26
- [Patchstack: Stolen UpdraftCentral Keys Are Backdooring WordPress Sites](https://patchstack.com/articles/updraftcentral-key-compromise-wordpress-backdoors/) — Patchstack, 2026-10-19
- [The Repository: Attacker Uses Stolen UpdraftCentral Keys to Backdoor WordPress Sites After TeamUpdraft Breach](https://www.therepository.email/attacker-uses-stolen-updraftcentral-keys-to-backdoor-wordpress-sites-after-teamupdraft-breach) — The Repository, 2026-10-20
- [BleepingComputer: Stolen UpdraftCentral keys used to backdoor WordPress sites](https://bleepingcomputer.com/news/security/stolen-updraftcentral-keys-used-to-backdoor-wordpress-sites) — BleepingComputer, 2026-10-20
