---
eventId: "TP-2026-0458"
title: "AI-Agent-Assisted Intrusions at Taiwanese Government Agencies"
date: 2026-08-13
attackType: "AI-Assisted Intrusion"
severity: high
sector: "Government"
geography: "Taiwan"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs: []
tags:
  - "taiwan"
  - "government"
  - "agentic-ai"
  - "ai-assisted-intrusion"
  - "data-breach"
  - "public-sector"
sources:
  - url: "https://moda.gov.tw/ACS/press/news/press/20394"
    publisher: "Administration for Cyber Security, moda"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://moda.gov.tw/ACS/press/report/20430"
    publisher: "Administration for Cyber Security, moda"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://moda.gov.tw/ACS/press/news/press/20572"
    publisher: "Administration for Cyber Security, moda"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ey.gov.tw/Page/9277F759E41CCD91/98acc7e5-743a-4756-9bca-c1a1e669b2c7"
    publisher: "Executive Yuan"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://focustaiwan.tw/society/202608130011"
    publisher: "Focus Taiwan"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.csoonline.com/article/4209210"
    publisher: "CSO Online"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ithome.com.tw/news/180535"
    publisher: "iThome"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-16"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1588.007"
    techniqueName: "Artificial Intelligence"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Taiwan's Administration for Cyber Security says the attackers combined manual operation with AI agent tools."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The administration's July 2026 monthly report says existing weaknesses in individual government websites were exploited, including SQL injection and path traversal."
---

## Summary

Taiwan's Ministry of Digital Affairs said on August 13, 2026, that attackers based overseas had used AI agent tools against government agencies. The ministry's Administration for Cyber Security said monitoring units detected the activity in July and that alerts were issued from July 20.

The administration described a mixed operation in which people directed the attack and AI agents assisted. It said the source, methods, and extent had been established and that the affected agencies had completed their response. It did not name the agencies, say how many there were, or identify a country or group.

Its monthly report for July added that the activity against government websites included compromised cloud services, which led to a data leak. Neither publication says what data was exposed or how much.

## Technical Analysis

**Mixed operation.** The administration says the attackers combined manual work with AI agent assistance. Its statement names OpenClaw as an example. The July report also names Hermes Agent and describes both as open source.

**Effect of the tools.** According to the administration, AI agents can link several attack methods quickly. It says this made the attacks fast, cheap, and large in scale.

**Systems involved.** The administration says the tools can use secondary systems, such as backup and test systems, as stepping stones. The July report separately mentions cloud services and existing weaknesses in individual websites. It gives SQL injection, path traversal, and arbitrary file download as examples of those weaknesses.

**What has not been published.** The statements do not say which systems were entered, how long access lasted, or how much of the activity ran without human direction. They give no indicators of compromise.

**Separate research.** The security company Dream published a report in August about AI agents used against government entities in Asia, without naming the country. News organizations linked that report to Taiwan. CSO Online noted that neither Dream nor the Taiwanese authorities had explicitly confirmed the link. None of the government statements reviewed confirms the figures in that report.

## Attack Chain

The administration has not published a step-by-step account. Its statements support only the outline below, and the order is not official.

### Stage 1: AI-Assisted Attacks on Government Websites

Operators outside Taiwan used AI agent tools, together with manual work, against government sites.

### Stage 2: Use of Secondary Systems

The administration describes backup and test systems as stepping stones in attacks of this kind. It does not say which systems were used.

### Stage 3: Data Exposure

Compromised cloud services led to a leak of data.

## Impact Assessment

**Agencies.** Government bodies were affected, but the administration has not listed or counted them.

**Data.** The July report confirms a leak through cloud services. It does not describe the records or say who they concern.

**July reporting totals.** The administration received 145 notifications of security incidents for July, of which 62 came from attack-and-defense exercises. The total covers all government reporting in the month. It is not a count of incidents in this operation.

**Later activity.** Minister of Digital Affairs Lin Yi-jing said in November that overseas attackers had been using AI agent tools against government agencies since July and had since widened their targets to other sectors, iThome reported. The ministry's count at that time was more than ten companies and platforms reporting harm, and more than 1 million affected personal records. Those figures concern the private-sector cases, not the July attacks on agencies.

## Attribution

The administration says the attacks showed clear signs of an overseas source. It has not named a country, a group, or an individual. Focus Taiwan noted that the ministry did not disclose where the attacks came from.

Some news reports suggest a link to China, based on private research. The government statements reviewed do not make that claim. No arrests or charges were found in searches on December 25, 2026.

## Timeline

### 2026-07 — Attacks Detected

Monitoring units notice abnormal attacks on government agencies. The administration gives no exact day.

### 2026-07-20 — Alerts Begin

The National Institute of Cyber Security begins issuing a series of alerts.

### 2026-08-13 — Public Confirmation

The Administration for Cyber Security publishes its statement and says the affected agencies have completed their response.

### 2026-08-17 — July Report Published

The monthly report refers to AI agent attacks on government websites and a data leak through cloud services.

### 2026-09-04 — AI Security Policy Released

The administration issues a government policy on cybersecurity risks from advanced AI.

### 2026-11-16 — Wider Targeting Reported

iThome reports the minister's comments that attacks have spread from government to other sectors.

### 2026-12-03 — Cabinet Presses Agencies to Act

Vice Premier Cheng Li-chiun asks agencies to carry out five protective measures recommended by the ministry.

## Remediation & Mitigation

**Government response.** The administration says it has issued protection guidelines for AI-related threats and is strengthening monitoring and information sharing among agencies. The September policy sets short-, medium-, and long-term work. The first stage aims to adjust existing mechanisms, bring in defensive tools, and shorten the time between finding a vulnerability and dealing with it. Later stages cover procurement, suppliers, and international cooperation.

**Priorities for agencies.** In December, the Executive Yuan asked agencies to follow five measures recommended by the ministry: reduce the attack surface, close vulnerabilities, manage accounts, strengthen monitoring, and maintain backups.

**Steps for other organizations.** The following is general advice based on the weaknesses the administration mentioned:

1. Keep an inventory of backup, test, and other secondary systems, and apply the same access rules and patches to them as to production.
2. Separate test and backup environments from production networks and credentials.
3. Remove internet access from systems that do not need it.
4. Review permissions and logs for cloud services that hold government or personal data.
5. Plan for faster attacks by shortening patching times and rehearsing how to isolate a system quickly.

## Sources & References

- [Administration for Cyber Security, moda: 境外駭客發動AI Agent攻擊政府機關 數發部啟動應變聯防強化資安防線](https://moda.gov.tw/ACS/press/news/press/20394) — Administration for Cyber Security, moda, 2026-08-13
- [Administration for Cyber Security, moda: 資通安全網路月報（115年7月）](https://moda.gov.tw/ACS/press/report/20430) — Administration for Cyber Security, moda, 2026-08-17
- [Administration for Cyber Security, moda: 因應先進AI資安新挑戰 資安署發布「政府因應先進AI資安風險政策」強化國家數位防護網](https://moda.gov.tw/ACS/press/news/press/20572) — Administration for Cyber Security, moda, 2026-09-04
- [Executive Yuan: 因應AI新型態資安威脅 鄭副院長：「以AI對抗AI」全面強化資安防護量能](https://www.ey.gov.tw/Page/9277F759E41CCD91/98acc7e5-743a-4756-9bca-c1a1e669b2c7) — Executive Yuan, 2026-12-03
- [Focus Taiwan: AI agents used in cyberattacks on Taiwan government websites: MODA](https://focustaiwan.tw/society/202608130011) — Focus Taiwan, 2026-08-13
- [CSO Online: AI agents wage near-autonomous cyberattack on Asian government networks](https://www.csoonline.com/article/4209210) — CSO Online, 2026-08-13
- [iThome: AI代理網攻波及臺灣十餘家企業，逾百萬份個資受影響](https://www.ithome.com.tw/news/180535) — iThome, 2026-11-16
