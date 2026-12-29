---
eventId: "TP-2026-0550"
title: "Latitude.sh Breach Reaches Customer Bare-Metal Servers (December 2026)"
date: 2026-12-07
attackType: "Unauthorized Access"
severity: "high"
sector: "Technology"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: "A6"
reviewStatus: "draft_ai"
confidenceGrade: "B"
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "beget-cloud-infrastructure-wipe-2026"
  - "idc-frontier-idcf-cloud-ransomware-2026"
tags:
  - "latitude-sh"
  - "megaport"
  - "bare-metal"
  - "cloud-hosting"
  - "infrastructure-provider"
  - "third-party-risk"
  - "credential-rotation"
  - "solana"
  - "cryptocurrency"
sources:
  - url: "https://announcements.asx.com.au/asxpdf/20261209/pdf/077n3ls9tdxg8n.pdf"
    publisher: "Megaport"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://status.latitude.sh/status/incidents/a723910e3e094c11b727e16b53f2265f"
    publisher: "Latitude.sh"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-28"
    accessDate: "2026-12-29"
    archived: false
  - url: "https://announcements.asx.com.au/asxpdf/20261208/pdf/077lwvsgrhct7g.pdf"
    publisher: "Megaport"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://community.fly.io/t/latitude-sh-security-incident/29289"
    publisher: "Fly.io"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/bare-metal-host-latitudesh-breach-led-to-customer-server-hacks"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thehackernews.com/2026/12/cloud-infra-provider-latitude-shuts.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://protos.com/latitude-server-outage-hits-solana-validators-users-report-stolen-funds/"
    publisher: "Protos"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://crypto.news/megaport-latitude-sh-server-breach-crypto-theft/"
    publisher: "crypto.news"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-09"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1213.006"
    techniqueName: "Databases"
    tactic: "Collection"
    attack-version: "v19"
    confidence: possible
    evidence: "Megaport said a back-office database holding limited customer information appears to have been accessed. It did not say whether data was copied or how the database was reached."
---

## Summary

Latitude.sh, a provider of rented physical ("bare-metal") servers and virtual machines, took its management systems offline on December 7, 2026, and began investigating a security incident. Two days later its Australian parent, Megaport, told the stock exchange that someone had accessed 20 physical customer servers and compromised five of them. A back-office database with limited customer information also appears to have been accessed.

Those counts came from logs covering about 13,000 of more than 16,000 active customer servers. Neither company has published a final count. On December 14, Latitude.sh said only that a small number of servers had been directly affected.

**How the attacker got in has not been disclosed**, and no one has been identified. Some customers reported stolen cryptocurrency. Megaport's announcement does not mention theft, and no report opened shows that either company has confirmed it.

As of its December 28, 2026 update, the company was still rebuilding its platform on new infrastructure. Virtual machines and automated deployment were unavailable, while running physical servers continued to work.

## Technical Analysis

**What the company runs.** Latitude.sh rents whole physical servers and virtual machines. Customers control them through a dashboard, an API, a command-line tool, and a Terraform provider. Megaport bought the business in a deal announced in November 2025.

**What was reached.** Megaport's December 9 announcement separates three groups:

| Item | Finding as of December 9, 2026 |
|---|---|
| Customer servers whose logs had been analyzed | About 13,000 of more than 16,000 |
| Physical servers accessed | 20 |
| Of those, servers compromised | 5 |
| Back-office database with limited customer information | Appears to have been accessed |
| Megaport's own network | Separate system, not affected |

The announcement does not explain the difference between "accessed" and "compromised," and it does not list the data fields in the database.

**What is not known.** The status page and both stock exchange filings give no cause. They do not say whether the attacker used stolen credentials, a software flaw, or the management tools that sit beneath a customer's operating system. The advice to customers to check SSH keys and change root passwords is a precaution that fits several explanations. It does not establish which one is right.

A security researcher who reported losses alleged that the attacker used automated agents to look for private keys and reach other services, according to crypto.news. The outlet did not confirm this, and neither company has said it. Latitude.sh's December 14 update mentioned a worldwide rise in AI-assisted attacks, but only as background to its rebuild.

## Attack Chain

### Stage 1: Initial Access

Not disclosed.

### Stage 2: Access to Provider Systems and Customer Servers

The attacker reached 20 physical customer servers and, it appears, a back-office database. The order of these events has not been published.

### Stage 3: Activity on Compromised Servers

Megaport says five servers were compromised but does not describe what was done on them. Some customers posted online that intruders had logged in to their servers or that wallets had been emptied. Those accounts are unverified.

### Stage 4: Containment

Latitude.sh took its API offline on December 7 at 15:16 UTC and switched off virtual machines later that day. It reset authentication keys and credentials, isolated affected customers' infrastructure, and hired outside specialists.

## Impact Assessment

**Customers.** All customers lost normal use of the dashboard, API, and automated deployment for at least a day and a half. The dashboard and API returned with limits on December 9. Virtual machine customers were hit hardest: their machines were turned off on December 7, and the company said on December 14 that existing disk images would not come back online in their current form. Megaport put the affected virtual machines at about 0.3 percent of its compute revenue for November 2026.

**Cryptocurrency operators.** Latitude.sh is a common host for Solana validators, the servers that confirm transactions on that network. Protos cited an estimate that 102 validators there held about 62 million SOL, or 15 percent of the network's active stake. Other estimates it cited ranged from nearly 10 to about 20 percent. These figures measure concentration, not loss.

One researcher, Chaofan Shou, reported a team loss of about $1 million. Others reported unauthorized transfers without giving verified totals. crypto.news noted that Megaport had not confirmed whether the server compromises led to theft.

**Other providers.** Fly.io, which rents physical servers from Latitude.sh, checked its hosts for signs of compromise and blocked new deployments to those that might be affected. On December 8 it said it had not confirmed any impact on its hosts or customer workloads. The thread had no later result when it was read on December 25.

**The parent company.** Megaport shares fell by as much as 15.6 percent on December 8 before trading was halted. The company said it did not expect a material effect on its operations or finances.

## Attribution

No one has been publicly identified. BleepingComputer reported on December 9 that no threat actor had claimed the attack. Searches on December 25 found no later claim, arrest, or named suspect. Neither company has described the incident as ransomware.

## Timeline

### 2026-12-07 — API Taken Offline

At 15:16 UTC, Latitude.sh reports that its API is down and that the dashboard and automation tools are unavailable. At 20:50 UTC, it says virtual machines will be turned off temporarily, and access to them is suspended that evening.

### 2026-12-08 — Credential Warning and Trading Halt

The company tells customers to change root passwords, review SSH keys, and replace secrets stored on servers. Megaport asks for a halt in its shares, citing a security incident.

### 2026-12-09 — First Findings Published

Megaport reports 20 servers accessed and five compromised, says affected customers have been told, and says it has notified the Australian Cyber Security Centre. The API and portal return with limits.

### 2026-12-10 — Rebuild Announced

Latitude.sh says most servers have been reviewed and that it is rebuilding the platform on new servers and components.

### 2026-12-14 — Virtual Machine Images Withdrawn

The company says existing virtual machine disk images will not return in their current form and that the product will come back later.

### 2026-12-21 — Dashboard and API Moved

The dashboard and API are moved to new infrastructure. Some account management functions are switched back on.

### 2026-12-28 — Restoration Continues

The latest update read, posted at 22:09 UTC, lists virtual machines and automated deployment as still unavailable.

## Remediation & Mitigation

**Latitude.sh's advice to all customers:**

- Change root passwords.
- Review SSH keys for entries you do not recognize.
- Replace secrets kept on servers.
- Watch accounts and servers for suspicious activity.
- Restrict access to management interfaces, add firewall rules and monitoring, and install current security patches.

**General precautions for anyone renting physical servers.** These are standard practice, not findings from the investigation:

- Do not treat silence from the provider as proof that a server is clean. The published counts are partial.
- Look for logins, reboots, reinstalls, or password resets around early December that your team did not start. Compare them with logs stored away from the server.
- If a server may have been accessed, rebuild it from trusted media and replace every key it held. Changing the root password alone does not remove a hidden account or program.
- Replace provider API tokens and check which people and systems hold them.
- Encrypt disks and keep the unlocking key outside the provider's control where the service allows it.
- Keep high-value signing keys off rented servers. For validators, the key that can withdraw funds does not need to be on the machine that validates.
- Keep backups with a second provider. Customers here lost access to running virtual machines within hours of the first outage notice.

## Sources & References

- [Megaport: Cyber Security Incident](https://announcements.asx.com.au/asxpdf/20261209/pdf/077n3ls9tdxg8n.pdf) — Megaport, 2026-12-09
- [Latitude.sh: Status history - Latitude.sh](https://status.latitude.sh/status/incidents/a723910e3e094c11b727e16b53f2265f) — Latitude.sh, 2026-12-28
- [Megaport: Megaport Limited (ASX: MP1) – Trading Halt](https://announcements.asx.com.au/asxpdf/20261208/pdf/077lwvsgrhct7g.pdf) — Megaport, 2026-12-08
- [Fly.io: Latitude.sh security incident](https://community.fly.io/t/latitude-sh-security-incident/29289) — Fly.io, 2026-12-08
- [BleepingComputer: Bare metal host Latitude.sh breach led to customer server hacks](https://bleepingcomputer.com/news/security/bare-metal-host-latitudesh-breach-led-to-customer-server-hacks) — BleepingComputer, 2026-12-09
- [The Hacker News: Cloud Infra Provider Latitude Shuts Down VMs, Urges Credential Rotation After Security Incident](https://thehackernews.com/2026/12/cloud-infra-provider-latitude-shuts.html) — The Hacker News, 2026-12-08
- [Protos: Latitude server outage hits Solana validators, users report stolen funds](https://protos.com/latitude-server-outage-hits-solana-validators-users-report-stolen-funds/) — Protos, 2026-12-08
- [crypto.news: Megaport confirms Latitude.sh server breach amid crypto theft reports](https://crypto.news/megaport-latitude-sh-server-breach-crypto-theft/) — crypto.news, 2026-12-09
