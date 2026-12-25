---
eventId: TP-2026-0567
title: "HMRC Theft of 8.5 Million Customer Contact Records (2023)"
date: 2023-09-01
attackType: Data Breach / Vulnerability Exploitation
severity: high
sector: Government
geography: United Kingdom
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves:
  - "CVE-2017-10271"
  - "CVE-2020-2555"
relatedSlugs:
  - "uk-dwp-cyberattack-2026"
tags:
  - "hmrc"
  - "data-breach"
  - "united-kingdom"
  - "government"
  - "oracle-weblogic"
  - "unpatched-vulnerability"
  - "legacy-systems"
  - "regulatory-reprimand"
sources:
  - url: "https://www.gov.uk/government/publications/hmrcs-response-to-the-information-commission-report/hmrcs-response-to-the-information-commission-report-on-a-2023-data-incident"
    publisher: "HM Revenue & Customs"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2017-10271"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/british-tax-agency-hacked-and-never-told-victims"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/british-tax-agency-data-breach-impacts-8-5-million/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.yahoo.com/news/world/articles/hmrc-denies-covering-hack-stealing-075609652.html"
    publisher: "BBC News"
    publisherType: media
    reliability: R1
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/hmrc-denies-cover-up-amid-breach-criticism"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://civilserviceworld.com/news/article/hmrc-has-fixed-issues-behind-breach-of-85-million-records"
    publisher: "Civil Service World"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ukauthority.com/articles/hmrc-reprimanded-after-delayed-datacentre-exit-left-data-exposed"
    publisher: "UKAuthority"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.lbc.co.uk/article/mps-investigate-hmrc-cover-up-hack-taxpayers-5Hjdppc_2/"
    publisher: "LBC"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "The regulator's reprimand, as reported by SecurityWeek and The Record, says the attacker entered through an unpatched Oracle WebLogic server flaw, CVE-2017-10271. The coverage does not say outright that the server faced the internet."
  - techniqueId: "T1059"
    techniqueName: "Command and Scripting Interpreter"
    tactic: "Execution"
    attack-version: "v19"
    confidence: probable
    evidence: "BBC News and SecurityWeek, citing the reprimand, report that the attacker ran malicious scripts to take personal data on several occasions."
  - techniqueId: "T1210"
    techniqueName: "Exploitation of Remote Services"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: probable
    evidence: "SecurityWeek reports that the attacker tried CVE-2020-2555, an Oracle Coherence flaw, to move further into the network. The attempt failed."
---

## Summary

His Majesty's Revenue and Customs (HMRC), the United Kingdom's tax authority, disclosed on December 18, 2026 that a third party took 8.5 million customer contact records from it in late 2023. The records held names, addresses, and details of when customers had contacted HMRC. HMRC says no personal or business tax accounts were accessed and that it has found no evidence of fraud or financial loss linked to the theft.

The disclosure came with a reprimand from the Information Commission, the data protection regulator formerly known as the Information Commissioner's Office. As reported, the regulator found that an attacker entered on September 1, 2023 through an Oracle WebLogic server flaw. A fix had been available since October 2017, and HMRC had been warned about the flaw in March 2023 and chose not to patch it.

HMRC did not tell the people affected and says it will not contact them now. The regulator found the decision not to tell them reasonable and made no finding that notification was required, Civil Service World reported. HMRC rejects accusations of a cover-up. The attacker has not been identified publicly.

## Technical Analysis

**The flaw used.** CVE-2017-10271 affects Oracle WebLogic Server, software that runs business applications. The National Vulnerability Database describes it as easy to exploit without a login. The US Cybersecurity and Infrastructure Security Agency added it to its list of exploited vulnerabilities on February 10, 2022, more than a year before HMRC was warned.

**The decision not to patch.** A third party reported the flaw to HMRC in March 2023. HMRC judged the risk acceptable because it expected to leave the data center that housed the server by December 2023. The move slipped. HMRC told the regulator that patching needed much planning and could interrupt services for customers. The regulator concluded that the risk outweighed the cost and difficulty of the fix.

HMRC's own policy called for high-risk fixes within 30 days, The Record reported. Cyber Essentials, the UK government's baseline scheme, asks for 14.

**Second attempt.** The attacker also tried CVE-2020-2555, a critical Oracle Coherence flaw, to move deeper into the network. That failed.

**No detection.** HMRC saw neither the break-in nor the data leaving. It had not run vulnerability scans or penetration tests on the affected systems beforehand, according to the reprimand as reported by The Record and SecurityWeek. HMRC learned of the attack from the National Cyber Security Centre (NCSC) in January 2024. How the NCSC knew has not been explained.

## Attack Chain

### Stage 1: Entry through an unpatched server

On September 1, 2023 the attacker used CVE-2017-10271 against a WebLogic server in a legacy data center.

### Stage 2: Collection and theft

Malicious scripts were used to take customer contact records on several occasions.

### Stage 3: Failed move into the network

The attacker tried a second Oracle flaw. The attempt did not succeed.

### Stage 4: Activity ends unnoticed

The last recorded activity was on October 25, 2023. HMRC was alerted about three months later.

## Impact Assessment

### What was taken

HMRC's statement counts 8.5 million customer contact records. The regulator and most news reports speak of 8.5 million people. No source reviewed explains whether one person can have more than one record, so the two counts may not be the same.

For one person, more was taken, including a National Insurance number, BBC News and Civil Service World reported. The regulator said this created a risk of identity fraud for that person. HMRC's public statement does not mention the case.

### Risk to people

HMRC quotes the regulator's view that the information is low risk and may already have been public. The regulator found no evidence of actual harm. It also said that an absence of complaints does not prove an absence of harm, and that people who were not told may have been unable to link a later problem to the breach, The Record reported.

A list showing who contacted the tax office, and when, could make a scam call more convincing. HMRC's own breach report said those affected could become targets of phishing, according to The Record.

### Regulatory outcome

The Information Commission issued a reprimand and not a fine. UKAuthority reports that it weighed HMRC's aging systems, the low sensitivity of the data, the lack of proven harm, and progress since an earlier reprimand in 2022. The failings ran from 2018, when the current law took effect, until 2024, The Record reported.

### Political reaction

Robert Jenrick, a Reform UK member of Parliament, accused officials and ministers of a cover-up and asked for an independent inquiry. HMRC says the claim is untrue and that it reported the incident to the regulator soon after learning of it. The sources reviewed do not establish which ministers were told, or when.

The House of Commons Treasury Committee said it has concerns about the attack and about the evidence HMRC gave it afterward, and plans to ask HMRC for more information early in 2027, LBC reported. HMRC's leaders had answered the committee's questions about cyberattacks some 16 months after the theft was confirmed and did not mention it, according to LBC. That hearing dealt with a separate phishing fraud.

The reason HMRC gives for not telling people is its assessment of low risk.

## Attribution

No attacker has been named. The reprimand does not identify one, and HMRC declined to tell The Record who was responsible or whether the attack was part of a wider campaign.

## Timeline

### 2017-10 — Oracle fixes CVE-2017-10271

### 2023-03 — HMRC is warned

A third party reports the unpatched flaw. HMRC accepts the risk pending a data center move.

### 2023-09-01 — Attacker gains access

### 2023-10-25 — Last recorded activity

The attacker had been active until at least this date.

### 2024-01 — NCSC alerts HMRC

SecurityWeek reports that HMRC found signs of data theft on January 30.

### 2024-02 — Theft confirmed and reported

HMRC confirms on February 5 that personal information was taken, SecurityWeek reported. HMRC says it told the regulator that month. Patching begins the same month, according to The Record.

### 2024-12 — Patching complete

UKAuthority gives the date as December 13.

### 2026-12-18 — Public disclosure

The Information Commission announces the reprimand, and HMRC publishes a response accepting the findings in full.

### 2026-12-22 — HMRC denies a cover-up

## Remediation & Mitigation

HMRC says it removed the specific risk in the legacy data center during 2024 and has added protections for customer data. It plans to close its remaining legacy data centers by the end of 2028 and to report progress to Parliament each year.

For people who dealt with HMRC before late 2023:

- HMRC says there is no need to contact it about this incident.
- Be wary of calls, letters, or messages that mention a past contact with HMRC as proof that they are genuine.
- Check any request by signing in to the official tax account or by using contact details on GOV.UK.

For organizations with legacy systems, as general guidance:

- Do not treat a planned migration as a reason to leave a known exploited flaw open. Set a date after which the fix is applied whether or not the move has happened.
- If a fix truly cannot be applied, isolate the system and limit who can reach it, and record who accepted the risk and when it will be reviewed.
- Include systems due for retirement in vulnerability scans and penetration tests.
- Monitor outbound traffic from servers that hold bulk personal data. In this case the theft went unseen until an outside agency gave warning.
- Check WebLogic servers for CVE-2017-10271 and CVE-2020-2555, and review older servers for past compromise as well as for missing patches.

## Sources & References

- [HM Revenue & Customs: HMRC's response to the Information Commission report on a 2023 data incident](https://www.gov.uk/government/publications/hmrcs-response-to-the-information-commission-report/hmrcs-response-to-the-information-commission-report-on-a-2023-data-incident) — HM Revenue & Customs, 2026-12-18
- [National Vulnerability Database: CVE-2017-10271 Detail](https://nvd.nist.gov/vuln/detail/CVE-2017-10271) — National Vulnerability Database, 2026-08-13
- [The Record: British tax agency was hacked and never told 8.5 million people their data was stolen](https://therecord.media/british-tax-agency-hacked-and-never-told-victims) — The Record, 2026-12-18
- [SecurityWeek: British Tax Agency Data Breach Impacts 8.5 Million](https://www.securityweek.com/british-tax-agency-data-breach-impacts-8-5-million/) — SecurityWeek, 2026-12-21
- [BBC News: HMRC denies 'covering up' hack stealing 8.5 million people's data](https://www.yahoo.com/news/world/articles/hmrc-denies-covering-hack-stealing-075609652.html) — BBC News, 2026-12-22
- [The Record: British tax agency rejects hack 'cover-up' claims after 8.5 million people's data stolen](https://therecord.media/hmrc-denies-cover-up-amid-breach-criticism) — The Record, 2026-12-22
- [Civil Service World: HMRC says it has 'fixed' issues behind breach of 8.5 million people's data](https://civilserviceworld.com/news/article/hmrc-has-fixed-issues-behind-breach-of-85-million-records) — Civil Service World, 2026-12-22
- [UKAuthority: HMRC reprimanded after delayed datacentre exit left data exposed](https://www.ukauthority.com/articles/hmrc-reprimanded-after-delayed-datacentre-exit-left-data-exposed) — UKAuthority, 2026-12-24
- [LBC: MPs to investigate whether HMRC 'covered up' hack of 8.5 million taxpayers' details](https://www.lbc.co.uk/article/mps-investigate-hmrc-cover-up-hack-taxpayers-5Hjdppc_2/) — LBC, 2026-12-22
