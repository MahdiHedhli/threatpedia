---
eventId: TP-2026-0316
title: "Grafana Labs GitHub Environment Breach and Codebase Theft, May 2026"
date: 2026-05-11
attackType: credential theft
severity: high
sector: Technology
geography: Global
threatActor: Unknown
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: C
generatedBy: dangermouse-bot
generatedDate: 2026-06-05
cves: []
relatedSlugs:
  - tanstack-npm-supply-chain-compromise-2026
  - teampcp-supply-chain-campaign-2026
tags:
  - grafana
  - github
  - source-code-theft
  - credential-theft
  - extortion
  - tanstack
  - supply-chain
sources:
  - url: "https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/"
    publisher: "Grafana Labs"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://grafana.com/blog/grafana-labs-security-update-latest-on-tanstack-npm-supply-chain-ransomware-incident/"
    publisher: "Grafana Labs"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/grafana-confirms-breach-after-hackers-claim-they-stole-data/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-18"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1195.001"
    techniqueName: "Compromise Software Dependencies and Development Tools"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Grafana Labs says malicious code from the TanStack npm supply-chain attack ran on its self-hosted runners and leaked credentials."
  - techniqueId: "T1528"
    techniqueName: "Steal Application Access Token"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Grafana Labs says a GitHub workflow token missed during rotation gave the attackers access to its repositories."
  - techniqueId: "T1213.003"
    techniqueName: "Code Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Grafana Labs says the attacker cloned its entire repository collection."
---

## Summary

In May 2026, an attacker cloned all of Grafana Labs' GitHub repositories, including private source code, and demanded a ransom. Grafana traces the breach to the [TanStack npm compromise](/incidents/tanstack-npm-supply-chain-compromise-2026/), whose malicious code ran on its build runners on May 11 and leaked credentials. The company replaced the credentials it knew about but missed one.

Grafana refused to pay. Its own investigation and a separate one by Mandiant, completed on June 18, found no unauthorized access to customer production systems or Grafana Cloud. The company says customers and open source users need to take no action.

## Technical Analysis

Grafana detected malicious activity on May 11 and began rotating GitHub workflow tokens. A later review found that a workflow first judged unaffected had been compromised, and its token was still valid.

On May 14, the attacker used the leaked `grafana-delivery-bot` account to make a first malicious commit. Data theft began about six hours later. Grafana identified and reverted code changes made by GitHub application accounts associated with the attacker. It says the codebase was not altered, and Mandiant found no evidence of tampering in its public organizations or in the production repositories whose code reaches users.

The stolen material included:

- public and private source code, some of it for internal tools and Grafana Cloud features
- repositories holding operational information and business details
- business contact names and email addresses, and addresses from past marketing campaigns

Grafana says the contact data did not come from production systems or Grafana Cloud.

## Attack Chain

### Stage 1: Malicious Dependency

Code from the TanStack attack, part of the Mini Shai-Hulud worm campaign, ran on Grafana's self-hosted runners on May 11.

### Stage 2: Missed Credential

Credentials leaked. Grafana rotated the ones it had identified, but one remained usable.

### Stage 3: Repository Theft

From May 14, the attacker made commits and copied the repositories.

### Stage 4: Extortion

A ransom demand was published on May 15 under threat of releasing the code.

## Impact Assessment

The breach was limited to Grafana's GitHub environment. Grafana reviewed about 1,200 repositories for tampering, checked 280 GitHub applications, and froze non-critical code changes and deployments while the work continued. It determined that its Docker Hub credentials had not been compromised.

SecurityWeek said no data appeared to have been leaked as of May 18. No later report of a release was found as of December 24, 2026. Customers can ask Grafana whether email addresses from their domain were in the downloaded files.

## Attribution

Grafana ties the initial code to the Mini Shai-Hulud campaign but does not name the extortion actor. SecurityWeek reported that the extortion group Coinbase Cartel listed Grafana on its leak site on May 15. It also cited security companies that link the group to ShinyHunters, Scattered Spider, and Lapsus$.

The TanStack compromise is attributed to TeamPCP in the [wider campaign](/campaigns/teampcp-supply-chain-campaign-2026/). Whether the same people used the stolen Grafana token has not been established.

## Timeline

All times are UTC and come from Grafana's review unless noted.

### 2026-05-11 — Malicious Code Runs

The first malicious code runs on self-hosted runners at 19:21. Grafana begins rotating credentials.

### 2026-05-14 — Repository Access

The first malicious commit is made at 07:21. Copying of repositories begins at 13:28.

### 2026-05-15 — Ransom Demand Published

The extortion actor publishes its demand at 20:57.

### 2026-05-16 — Breach Confirmed

Grafana's security team learns of the claim at 08:30 and declares an incident at 17:39. By 21:10, all GitHub applications are suspended.

### 2026-05-17 — Root Cause Identified

Grafana reverts the attacker's code changes and identifies the attack chain. The last credentials that might have been exposed are rotated or suspended by 23:23.

### 2026-05-19 — Public Account

Grafana publishes a detailed update linking the breach to TanStack.

### 2026-05-27 — Internal Investigation Complete

Grafana finds no further attacker activity or compromised credentials.

### 2026-06-18 — Mandiant Investigation Complete

Mandiant's findings support those of the internal investigation. Grafana publishes its review on June 23.

## Remediation & Mitigation

Grafana moved repositories to a broker that issues short-lived, narrowly scoped GitHub credentials. It also added access controls and alerting, removed several GitHub applications, isolated archived repositories, and moved image publishing from Docker Hub to Google Cloud.

For organizations that ran affected TanStack or related npm packages:

- Treat every credential reachable from the build runner as exposed, including those of workflows that first appear unaffected.
- Follow the order given in the [TanStack incident](/incidents/tanstack-npm-supply-chain-compromise-2026/): isolate the system and remove the malware's persistence before revoking GitHub tokens, because the malware can delete files when a token stops working.
- Inventory GitHub applications and bot accounts, not only personal and workflow tokens.
- Review commits, workflow runs, and repository cloning from the date of exposure onward.
- Prefer short-lived credentials to stored tokens.

## Sources & References

- [Grafana Labs: Post-incident review for TanStack npm supply chain ransom incident: No unauthorized access to customer production systems](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/) — Grafana Labs, 2026-06-23
- [Grafana Labs: Grafana Labs security update: Latest on TanStack npm supply chain ransomware incident](https://grafana.com/blog/grafana-labs-security-update-latest-on-tanstack-npm-supply-chain-ransomware-incident/) — Grafana Labs, 2026-05-19
- [SecurityWeek: Grafana Confirms Breach After Hackers Claim They Stole Data](https://www.securityweek.com/grafana-confirms-breach-after-hackers-claim-they-stole-data/) — SecurityWeek, 2026-05-18
