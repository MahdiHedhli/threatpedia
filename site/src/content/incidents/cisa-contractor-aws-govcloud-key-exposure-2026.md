---
eventId: TP-2026-0336
title: "CISA Contractor AWS GovCloud Key Exposure"
date: 2026-05-18
attackType: Credential Exposure
severity: high
sector: Government
geography: United States
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: dangermouse-bot
generatedDate: 2026-06-06
generation:
  provider: "openai"
  model: "Codex GPT-5.3 Spark"
  tool: "codex"
  agent: "dangermouse-bot"
  promptProfile: "Threatpedia Danger Mouse"
cves: []
relatedSlugs: []
tags:
  - "cisa"
  - "aws-govcloud"
  - "github"
  - "credential-exposure"
  - "contractor"
sources:
  - url: "https://krebsonsecurity.com/2026/05/cisa-admin-leaked-aws-govcloud-keys-on-github/"
    publisher: "Krebs on Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://krebsonsecurity.com/2026/05/22/lawmakers-demand-answers-as-cisa-tries-to-contain-data-leak/"
    publisher: "Krebs on Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://krebsonsecurity.com/2026/07/lessons-learned-from-cisas-recent-github-leak/"
    publisher: "Krebs on Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.scworld.com/news/cisa-shares-postmortem-of-github-credential-leak"
    publisher: "SC Media"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.gitguardian.com/cisa-github-leak-incident-response-lessons/"
    publisher: "GitGuardian"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.grassley.senate.gov/imo/media/doc/grassley_to_cisa_-_github_exposure.pdf"
    publisher: "U.S. Senate Committee on the Judiciary"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://democrats-homeland.house.gov/news/correspondence/thompson-ramirez-demand-briefing-after-cisa-exposed-sensitive-government-credentials"
    publisher: "House Homeland Security Committee Democrats"
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://techcrunch.com/2026/05/19/us-cyber-agency-cisa-exposed-reams-of-passwords-and-cloud-keys-to-the-open-web/"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.axios.com/2026/05/19/congress-cisa-briefing-credentials-leak"
    publisher: "Axios"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-19"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1552.001"
    techniqueName: "Credentials In Files"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "possible"
    evidence: "Plaintext passwords and cloud keys sat in files in a public repository. CISA says it found no evidence that anyone used them outside its environments, so this describes the exposure, not an observed attack."
  - techniqueId: "T1552.004"
    techniqueName: "Private Keys"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "possible"
    evidence: "Krebs on Security reported that an exposed RSA private key gave full access to CISA-IT repositories and was still valid on May 20, 2026. No malicious use has been reported."
---

## Summary

A contractor for the U.S. Cybersecurity and Infrastructure Security Agency (CISA) kept agency files and passwords in a public GitHub repository for about six months. The repository, named "Private-CISA," held 844 MB of data, including administrator keys to three AWS GovCloud accounts.

GitGuardian, a company that scans public code for secrets, found it on May 14, 2026. A researcher said the most sensitive secrets were added in late April 2026. The repository came down about a day after the discovery, and Krebs on Security reported it on May 18.

In a review published in July, CISA said it had replaced all exposed credentials. It said it found no evidence that they were used outside its own environments, and that no customer or mission data was compromised. No attacker is known to have been involved.

## Technical Analysis

The repository belonged to the personal GitHub account of an employee of Nightwing, a government contractor. According to a researcher quoted by Krebs on Security, it was created on November 13, 2025. The contents included:

- a file of administrator credentials for three AWS GovCloud servers
- a spreadsheet of plaintext logins for dozens of internal systems
- credentials for the internal package repository that CISA uses to build software
- infrastructure and build code

Philippe Caturegli of the security firm Seralys confirmed that the AWS keys worked and gave high privileges in three accounts. TechCrunch reported that GitGuardian's researcher also tested some keys.

GitHub blocks known types of secrets from public repositories by default. Commit logs showed that the repository's owner had turned that protection off.

## Attack Chain

No attack has been confirmed. The stages below describe the exposure.

### Stage 1: Protection Disabled and Files Uploaded

The contractor's employee turned off GitHub's secret detection and pushed work files to a public repository.

### Stage 2: Warnings Unanswered

GitGuardian says nine email alerts went unanswered. Its researcher then wrote to the owner and used CISA's vulnerability reporting program, also without a reply.

### Stage 3: Removal

The researcher contacted Krebs on Security on May 15. The repository came down soon after CISA was told.

### Stage 4: Slow Key Replacement

The AWS keys still worked 48 hours after the account went offline. On May 20, another researcher found that an RSA private key was still valid. It gave full access to the repositories of CISA's IT organization on GitHub. That key appears to have been revoked after CISA was told.

## Impact Assessment

Anyone who copied the repository before mid-May 2026 could have reached agency cloud accounts and internal systems, including those used to build software. Dylan Ayrey, who created the secret-scanning tool TruffleHog, warned that attackers also watch GitHub's public feed.

CISA says its logs show this did not happen. That is the agency's own finding. The sources checked include no independent review.

The response had its own cost. CISA took a development environment offline until credentials were reset, and it replaced every credential in environments where the contractor's employee had administrator access.

## Attribution

There is no attacker to name. The exposure came from the actions of a contractor's employee, whom the sources do not name. Nightwing declined to comment and referred questions to CISA.

## Timeline

### 2025-11-13 — Repository Created

The "Private-CISA" repository is created, according to a researcher's review.

### 2026-05-14 — Found by GitGuardian

GitGuardian finds the data. It says the repository was down within 26 hours.

### 2026-05-15 — CISA Alerted

Krebs on Security and Seralys tell CISA about the repository.

### 2026-05-18 — Public Report

Krebs on Security publishes the first report. CISA says it is investigating and has no indication that sensitive data was compromised.

### 2026-05-19 — Lawmakers Ask for Briefings

Sen. Maggie Hassan and Reps. Bennie Thompson and Delia Ramirez, all Democrats, write to CISA's acting director, Nick Andersen.

### 2026-06-11 — Senate Judiciary Chairman Asks for Records

Sen. Charles Grassley asks how long the credentials were exposed, whether all were replaced, and what rules apply to contractors.

### 2026-07-09 — CISA Publishes Its Review

CISA describes what went wrong, including slow key replacement, an unclear way to report problems, and no response plan for GitHub or cloud incidents.

## Remediation & Mitigation

CISA said it removed the individual's access, limited users' ability to upload to public repositories, and used endpoint tools to monitor uploads. It also removed and replaced secrets found in its private repositories.

Other organizations can take these steps from the case:

- scan public GitHub for your organization's name and secrets, including the personal accounts of staff and contractors
- prevent users from turning off secret detection
- keep an inventory of keys and practice replacing them quickly
- publish a clear contact for reports about your own systems, and check that someone reads it
- write a response plan for a leaked cloud key before you need one

**Correction, December 24, 2026.** An earlier version said the leaders of the House Homeland Security Committee had asked for a briefing. The request came from two of its Democratic members. The page has also been updated with CISA's July review.

## Sources & References

- [Krebs on Security: CISA Admin Leaked AWS GovCloud Keys on Github](https://krebsonsecurity.com/2026/05/cisa-admin-leaked-aws-govcloud-keys-on-github/) — Krebs on Security, 2026-05-18
- [Krebs on Security: Lawmakers Demand Answers as CISA Tries to Contain Data Leak](https://krebsonsecurity.com/2026/05/22/lawmakers-demand-answers-as-cisa-tries-to-contain-data-leak/) — Krebs on Security, 2026-05-22
- [Krebs on Security: Lessons Learned from CISA's Recent GitHub Leak](https://krebsonsecurity.com/2026/07/lessons-learned-from-cisas-recent-github-leak/) — Krebs on Security, 2026-07-13
- [SC Media: CISA shares postmortem of GitHub credential leak](https://www.scworld.com/news/cisa-shares-postmortem-of-github-credential-leak) — SC Media, 2026-07-10
- [GitGuardian: What CISA Got Right After Its GitHub Leak: Lessons Every Organization Should Copy](https://blog.gitguardian.com/cisa-github-leak-incident-response-lessons/) — GitGuardian, 2026-07-12
- [U.S. Senate Committee on the Judiciary: Letter from Chairman Grassley to CISA on the GitHub Exposure](https://www.grassley.senate.gov/imo/media/doc/grassley_to_cisa_-_github_exposure.pdf) — U.S. Senate Committee on the Judiciary, 2026-06-11
- [House Homeland Security Committee Democrats: Thompson, Ramirez Demand Briefing After CISA Exposed Sensitive Government Credentials](https://democrats-homeland.house.gov/news/correspondence/thompson-ramirez-demand-briefing-after-cisa-exposed-sensitive-government-credentials) — House Homeland Security Committee Democrats, 2026-05-19
- [TechCrunch: US cyber agency CISA exposed reams of passwords and cloud keys to the open web](https://techcrunch.com/2026/05/19/us-cyber-agency-cisa-exposed-reams-of-passwords-and-cloud-keys-to-the-open-web/) — TechCrunch, 2026-05-19
- [Axios: Exclusive: Senator requests classified briefing on CISA credentials leak](https://www.axios.com/2026/05/19/congress-cisa-briefing-credentials-leak) — Axios, 2026-05-19
