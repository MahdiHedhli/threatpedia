---
eventId: TP-2026-0334
title: "Scam Disruption Week Industrial Scam Crackdown"
date: 2026-05-18
attackType: Financial
severity: high
sector: Multiple Sectors
geography: "United States; Southeast Asia; Global"
threatActor: "Unknown"
attributionConfidence: A4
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
  - "financial-fraud"
  - "scam-centers"
  - "cryptocurrency"
  - "law-enforcement"
  - "southeast-asia"
sources:
  - url: "https://www.justice.gov/opa/pr/scam-center-strike-force-announces-results-us-private-industry-disruption-week"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://about.fb.com/news/2026/06/leading-tech-companies-law-enforcement-disrupt-criminal-scam-networks-in-southeast-asia/"
    publisher: "Meta"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/over-1-4-million-accounts-disrupted-in-cybercrime-crackdown/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cyberscoop.com/west-african-scammers-international-scam-crackdown-joint-disruption-week/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/usao-dc/pr/us-attorney-pirro-announces-contribution-largest-enforcement-surge-against-cyber-enabled"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://about.fb.com/news/2026/12/disrupting-the-connectivity-behind-myanmar-based-scam-center/"
    publisher: "Meta"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-16"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1585.001"
    techniqueName: "Social Media Accounts"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The Justice Department reported disrupting more than 1.4 million social media and email accounts used by scam networks, and Meta reported disabling accounts, pages and groups on Facebook and Instagram."
  - techniqueId: "T1583.004"
    techniqueName: "Server"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: "probable"
    evidence: "The Justice Department reported that servers, colocation environments and hosting infrastructure linked to Southeast Asian scam networks were decommissioned."
---

## Summary

From May 18 to 21, 2026, the U.S. Justice Department's Scam Center Strike Force brought investigators, foreign police and technology companies together in Washington, D.C., for "Disruption Week," an operation against scam centers in Southeast Asia. The results were published on June 3.

The Justice Department reported more than 1.4 million social media and email accounts disrupted, more than $3.8 million in cryptocurrency voluntarily frozen by companies, scam-linked servers taken out of service and seven arrests in Thailand. Meta's account of the same operation gives 63 arrests, a figure SecurityWeek also reported. None of these sources explains the difference.

Similar joint weeks followed: one against West African scam centers, with results announced in October 2026, and one against centers in Myanmar in December 2026.

## Technical Analysis

The operation went after the services that scam centers depend on, not a malware family or a software flaw. The FBI, U.S. Secret Service and Homeland Security Investigations shared information about targets in Southeast Asia with the companies, which acted on their own platforms.

The Justice Department named nine participating companies: Apple, Coinbase, Google, Meta, Microsoft, Silent Push, SpaceX, TRM Labs and Zenlayer. Foreign partners were the Australian Federal Police, Canadian Anti-Fraud Centre, New Zealand Police, Royal Thai Police and UK National Crime Agency.

### Reported results

| Result | Justice Department | Meta |
|---|---|---|
| Accounts | More than 1.4 million social media and email accounts disrupted | More than 1.4 million Facebook and Instagram accounts, pages and groups disabled; about 20,000 Microsoft accounts suspended |
| Cryptocurrency | More than $3.8 million frozen by companies | More than $3 million frozen by Coinbase |
| Connectivity | Malicious IP traffic and network connections interrupted | Thousands of Starlink kits cut off |
| Hosting | Servers, colocation and hosting decommissioned | Not stated |
| Arrests | Seven, by Thai police | 63 |

The two sets of figures describe one operation and should not be added together.

## Attack Chain

The stages below describe how the Justice Department says these scams work.

### Stage 1: Recruitment by deception

Criminal syndicates lure workers to Thailand with offers of well-paid technical jobs, take their identity documents and move them to compounds, where they are made to run scams under threat of violence.

### Stage 2: Contact and grooming

Workers build a relationship with a victim online over time, a scheme often called pig butchering.

### Stage 3: Fake investment

The victim is persuaded to deposit money into a fraudulent platform that appears to show large returns. The money goes straight to the scammers.

### Stage 4: Cutoff

When the victim runs out of money or realizes what has happened, contact stops.

## Impact Assessment

Reported U.S. losses to cryptocurrency investment fraud rose from $3.96 billion in 2023 to $5.8 billion in 2024 and more than $7.2 billion in 2025, according to FBI Internet Crime Complaint Center (IC3) figures cited by the Justice Department. IC3 says many victims never report, so real losses are likely higher.

Against that, the $3.8 million frozen in May is small. The published results do not say how long the disruption lasted.

### Later operations

- **October 2026:** Results were announced on October 13 for a joint week hosted in London and focused on West Africa: 28 arrests, 117 trafficking victims rescued and more than 3.7 million Facebook and Instagram accounts, groups and pages removed. CyberScoop reported that raids in Ghana began in September.
- **November 24, 2026:** The U.S. Attorney's Office in Washington said the Strike Force had traced and restrained about $1.08 billion in cryptocurrency stolen from U.S. victims.
- **December 2 to 4, 2026:** Meta described a week in Bangkok as the fifth it had helped lead. It reported 50 arrests, more than 245,000 accounts removed, about $6.8 million in digital assets frozen, and connections cut to more than 18,000 IP addresses serving 40 scam centers.

## Attribution

The Justice Department attributes the scam centers to Chinese organized crime groups and says many operate from large compounds in Cambodia, Laos and Burma (Myanmar) along the Thai border. Its Disruption Week release does not tie the disrupted accounts or infrastructure to one named group, so the actor is listed here as unknown.

## Timeline

### 2025-11 — Strike Force launched

The Justice Department creates the Scam Center Strike Force.

### 2026-05-18 — Disruption Week begins

Four days of meetings start in Washington, D.C.

### 2026-06-03 — Results published

The Justice Department and Meta release their figures.

### 2026-10-13 — West Africa results announced

Results are announced for a joint week against West African scam centers.

### 2026-12-16 — Myanmar results published

Meta publishes results of the December 2 to 4 week in Bangkok.

## Remediation & Mitigation

The sources report enforcement results and give no technical guidance. General steps that fit this type of fraud:

- Treat investment advice from someone met online as a warning sign, however long the contact has lasted.
- Do not trust a balance shown on an unfamiliar trading site. These platforms can display false returns.
- People in the United States can report losses to IC3, and should contact their bank or cryptocurrency exchange quickly.
- Platforms and exchanges should preserve evidence when they remove scam accounts, and share it with law enforcement.

## Sources & References

- [U.S. Department of Justice: Scam Center Strike Force Announces Results of U.S. & Private Industry "Disruption Week"](https://www.justice.gov/opa/pr/scam-center-strike-force-announces-results-us-private-industry-disruption-week) — U.S. Department of Justice, 2026-06-03
- [Meta: Leading Tech Companies and Law Enforcement Join Forces to Disrupt Criminal Scam Networks in Southeast Asia](https://about.fb.com/news/2026/06/leading-tech-companies-law-enforcement-disrupt-criminal-scam-networks-in-southeast-asia/) — Meta, 2026-06-03
- [SecurityWeek: Over 1.4 Million Accounts Disrupted in Cybercrime Crackdown](https://www.securityweek.com/over-1-4-million-accounts-disrupted-in-cybercrime-crackdown/) — SecurityWeek, 2026-06-04
- [CyberScoop: West African scammers targeted in joint international government-industry operation](https://cyberscoop.com/west-african-scammers-international-scam-crackdown-joint-disruption-week/) — CyberScoop, 2026-10-13
- [U.S. Department of Justice: U.S. Attorney Pirro Announces Contribution to Largest Enforcement Surge Against Cyber-Enabled Scams in History](https://www.justice.gov/usao-dc/pr/us-attorney-pirro-announces-contribution-largest-enforcement-surge-against-cyber-enabled) — U.S. Department of Justice, 2026-11-24
- [Meta: Disrupting the Connectivity Behind Myanmar-Based Scam Centers](https://about.fb.com/news/2026/12/disrupting-the-connectivity-behind-myanmar-based-scam-center/) — Meta, 2026-12-16
