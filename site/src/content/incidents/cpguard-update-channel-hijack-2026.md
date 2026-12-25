---
eventId: "TP-2026-0542"
title: "cPGuard Update Channel Hijack on Linux Hosting Servers"
date: 2026-11-02
attackType: "Supply Chain"
severity: critical
sector: "Technology"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "quantum-systems-qbase-malicious-update-2026"
  - "cpuid-cpu-z-hwmonitor-supply-chain-malware-2026"
tags:
  - "cpguard"
  - "opsshield"
  - "supply-chain"
  - "software-update"
  - "web-hosting"
  - "linux"
  - "credential-theft"
  - "backdoor"
sources:
  - url: "https://opsshield.com/notice/cpguard-update-channel-compromise.html"
    publisher: "OPSSHIELD"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://opsshield.com/notice/security-incident-disclosure-servermanage.html"
    publisher: "OPSSHIELD"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://opsshield.com/changelog/"
    publisher: "OPSSHIELD"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/hackers-hijack-cpguard-autoupdate-to-deploy-backdoor-steal-data"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.networkworld.com/article/4244919/attackers-turned-opsshields-trusted-update-channel-into-a-supply-chain-attack.html"
    publisher: "Network World"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://labs.cloudsecurityalliance.org/research/csa-research-note-cpguard-update-hijack-20261107-csa-styled/"
    publisher: "Cloud Security Alliance"
    publisherType: research
    reliability: R2
    publicationDate: "2026-11-07"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "OPSSHIELD says an attacker used a stolen access key to publish a fake cPGuard update that customer servers installed."
  - techniqueId: "T1003.008"
    techniqueName: "/etc/passwd and /etc/shadow"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "OPSSHIELD lists the local account and password hash files among the data the fake update collected."
  - techniqueId: "T1053.003"
    techniqueName: "Cron"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "OPSSHIELD says the fake update left a scheduled task at /etc/cron.d/i93677."
  - techniqueId: "T1548.001"
    techniqueName: "Setuid and Setgid"
    tactic: "Privilege Escalation"
    attack-version: "v19"
    confidence: confirmed
    evidence: "OPSSHIELD lists a hidden setuid-root shell left on servers by the fake update."
---

## Summary

On November 2, 2026, an attacker used the update system of cPGuard, a security product for Linux web hosting servers, to send customers a malicious script. The script ran as root. It copied password hashes, SSH keys, database passwords and command history, and left a hidden root shell behind.

The vendor, OPSSHIELD, says about 2,950 customer servers ran the fake update. The attacker had first broken into the company's billing and licensing server and also copied records of about 7,900 billing accounts.

OPSSHIELD says it cut off the attacker and released a clean version the same day. Installing it removes known files but does not make stolen passwords and keys safe. Any server that took one of the fake versions, 5.88.12 through 5.88.19, needs its credentials changed.

## Technical Analysis

OPSSHIELD published a first notice on November 2 and a fuller disclosure on November 3. The second changed several points:

| Point | First notice | Later disclosure |
| --- | --- | --- |
| Entry point | Compromised credentials for the update system, origin unknown | Billing and licensing server, reached through a customer account the attacker had registered |
| Servers affected | Not known; 32 collected files identified so far | About 2,950 |
| Where stolen data went | OPSSHIELD's own licensing server | A server the attacker controlled |
| Root SSH files taken | Authorized keys and known hosts | Private keys as well |
| Clean version | 5.88.25 or later | 5.88.26 |

BleepingComputer was given an exact count of 2,946 servers by a company spokesperson.

The company's logs do not show which request let the attacker run commands on the billing server. It patched two possible weaknesses there. It has ruled out SSH, the control panel, FTP and API tokens as the way in.

The fake update was a short script. According to the two notices, it collected:

- The system's account and password hash files
- Root's SSH keys and related files
- The root MySQL or MariaDB configuration, including its password where present
- Root's command history
- Cloud storage keys on a small number of servers

It left a shell that gives root rights to anyone who runs it, and a scheduled task. The first notice says that not every file was necessarily collected from every server.

The Cloud Security Alliance infers that customer servers had no independent check of the update's signature, but says public sources do not describe how updates were verified. OPSSHIELD said only that it would harden its update and signing process.

## Attack Chain

Times are UTC and come from OPSSHIELD's disclosure.

### Stage 1: Probe and register

The attacker began testing the billing portal at 15:38 on November 1. At 16:34 the attacker opened a customer account under a false identity and ordered a free trial.

### Stage 2: Take over the billing server

At 22:58 the attacker could run commands on the billing and licensing server and started to collect data.

### Stage 3: Publish the fake update

Between 02:04 and 02:09 on November 2, the attacker uploaded the fake update with a stolen storage key. The attacker also copied three of the company's cloud servers.

### Stage 4: Spread to customers

Customer servers installed the update automatically from 02:08 to 03:20, about 70 minutes. An example log in the first notice shows fake versions arriving as late as 12:46 that day, without giving a time zone. The update log on each server is therefore a better guide than the published window.

### Stage 5: Collect and send

The script gathered the files, packed them into an archive and sent them out.

## Impact Assessment

**Customer servers.** cPGuard runs with full rights on servers that often host many websites, so one stolen root password or key can expose many site owners. OPSSHIELD tells customers whose server was online in the attack window to assume that the attacker knows its root-level secrets.

**Billing accounts.** The copied records include names, company names, postal addresses, email addresses and hashed passwords.

**Later misuse.** OPSSHIELD's notices do not report confirmed misuse of the stolen credentials. They do describe what to do if the company has told a customer that the attacker logged in by hand, but not whether that happened to anyone. As of December 25, searches found no hosting company that publicly tied a later breach to this incident.

**The vendor.** OPSSHIELD said it was rebuilding its billing, licensing and internal servers, and reissuing all license keys.

## Attribution

No one has been identified. OPSSHIELD published one main attacker address but named no group, and no source read links the attack to a known one.

## Timeline

### 2026-11-01 - Billing server breached

The attacker probes the portal, registers an account and gains control of the billing and licensing server.

### 2026-11-02 - Fake update

The malicious versions are published at about 02:04 UTC and reach customer servers for about 70 minutes. OPSSHIELD says it detected the attack within 12 hours. It publishes a first notice and clean versions.

### 2026-11-03 - Fuller disclosure

The company describes the billing server breach, gives the number of servers and accounts, and publishes indicators.

### 2026-11-07 - Independent review

The Cloud Security Alliance publishes a research note on the attack and on the risk of security tools that update themselves with root rights.

### 2026-12-23 - Current version

OPSSHIELD's changelog lists 5.92.01 as the newest release. Several versions since mid-November carry notes about security improvements.

## Remediation & Mitigation

### Find out whether a server was affected

- Search the update log at `/opt/cpguard/logs/install_log` for any version from 5.88.12 through 5.88.19. OPSSHIELD says to treat a match as a possible compromise even if the server now runs a clean version.
- A missing entry does not prove that a server is safe, OPSSHIELD and the Cloud Security Alliance both say. Neither does the absence of the files below, because the clean update deletes some of them.
- Search network logs for the attacker address. No match does not clear a server, because the first notice said the stolen files went to OPSSHIELD's own licensing server.

### Indicators published by OPSSHIELD

| Type | Value |
| --- | --- |
| IP address | 94.183.188[.]91 |
| Scheduled task | `/etc/cron.d/i93677` |
| Working directory | `/var/tmp/.i93677/` |
| Hidden root shell | `/var/tmp/.cpg91511_sh` |
| Collection directory | `/var/tmp/.cpg91511` |
| Script name | `cpguard-v58812-i91511.sh` and three variants |
| SHA-256 | `2c2acd988da531d133d0e17f245c49bf15781278f837543d18c95e8410eabd38` |
| SHA-256 | `ffd7a47f65fa1244429baa936ae94be54676b53d2f88bc39564f24e22011de8a` |
| SHA-256 | `d73919af84bf46de941db85e27fd1abc65701ef9ce6cf33bb27c5397f4a41c26` |
| SHA-256 | `6add0201e9a3d02de772d561d05e0da86eb1c538686753b7adcc3aedf7366f77` |

The notice lists further files, including a second backdoor, that were found on the company's own systems and not on customer servers.

### Clean up

- Update cPGuard to the current version. Version 5.88.26 removes the hidden shell, and a later update removes the scheduled task. Confirm that both are gone.
- Change the passwords of root and all local users, and the MySQL root password.
- Create new SSH keys. Remove the old public keys from every other system that trusts them.
- Check root's authorized keys for entries you do not recognize. OPSSHIELD also said it would remove its own support-access keys from affected servers, so confirm that they are gone.
- Replace cloud storage keys and any secret that appears in root's command history.
- Reset the billing portal password and turn on two-factor login.
- If the attacker logged in to the server by hand, rebuild it from a backup made before November 1. OPSSHIELD did not recommend a rebuild for every server, but called that advice provisional.

### Lower the risk from other tools

The Cloud Security Alliance recommends listing every agent that updates itself with root rights, testing updates on a few servers first, limiting where such agents can connect, and asking vendors how updates are signed and checked.

## Sources & References

- [OPSSHIELD: cPGuard security advisory: Update channel compromise](https://opsshield.com/notice/cpguard-update-channel-compromise.html) — OPSSHIELD, 2026-11-02
- [OPSSHIELD: Security Incident Disclosure: manage.opsshield.com](https://opsshield.com/notice/security-incident-disclosure-servermanage.html) — OPSSHIELD, 2026-11-03
- [OPSSHIELD: cPGuard : Firewall & Malware Protection for Linux Servers](https://opsshield.com/changelog/) — OPSSHIELD, 2026-12-23
- [BleepingComputer: Hackers hijack cPGuard autoupdate to deploy backdoor, steal data](https://bleepingcomputer.com/news/security/hackers-hijack-cpguard-autoupdate-to-deploy-backdoor-steal-data) — BleepingComputer, 2026-11-03
- [Network World: Attackers turned OpsShield's trusted update channel into a supply-chain attack](https://www.networkworld.com/article/4244919/attackers-turned-opsshields-trusted-update-channel-into-a-supply-chain-attack.html) — Network World, 2026-11-04
- [Cloud Security Alliance: Hijacked Security-Agent Updates: The cPGuard Compromise and Root-Level Update Channels](https://labs.cloudsecurityalliance.org/research/csa-research-note-cpguard-update-hijack-20261107-csa-styled/) — Cloud Security Alliance, 2026-11-07
