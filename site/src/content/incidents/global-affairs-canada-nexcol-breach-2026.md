---
eventId: TP-2026-0436
title: "Global Affairs Canada NEXCOL Export-Permit System Breach"
date: 2026-11-25
attackType: Data Breach
severity: high
sector: Government
geography: Canada
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-24
cves: []
relatedSlugs: []
tags:
  - "global-affairs-canada"
  - "nexcol"
  - "export-controls"
  - "canada"
  - "government-breach"
  - "defense-trade"
  - "ai-enabled-tools"
sources:
  - url: "https://www.canada.ca/en/global-affairs/news/2026/11/statement-by-minister-of-foreign-affairs-on-cyber-security-breach.html"
    publisher: "Global Affairs Canada"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.canada.ca/en/global-affairs/news/2026/12/update-on-the-global-affairs-canada-cyber-security-breach.html"
    publisher: "Global Affairs Canada"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cyber.gc.ca/en/news-events/update-canadas-cyber-security-environment"
    publisher: "Canadian Centre for Cyber Security"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://wawa-news.com/index.php/2026/12/01/statement-from-the-office-of-the-chief-information-officer-of-the-government-of-canada-on-cyber-threat-activity/"
    publisher: "Wawa-news.com"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.canadaregulatoryreview.com/global-affairs-canada-confirms-nexcol-cybersecurity-breach-what-exporters-need-to-know/"
    publisher: "Dentons Canada Regulatory Review"
    publisherType: research
    reliability: R2
    publicationDate: "2026-12-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cp24.com/news/canada/2026/12/01/more-than-125000-files-compromised-in-global-affairs-cyberattack-anand"
    publisher: "CP24"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/canada-confirms-government-data-stolen-in-cyberattack-as-carney-warns-of-ai-threat/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehub.ca/2026/12/03/ottawa-wont-say-how-many-departments-were-hit-in-ai-assisted-cyberattack/"
    publisher: "The Hub"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cp24.com/news/canada/2026/12/07/immigration-department-says-personal-data-of-about-18000-people-hit-by-cyberattack/"
    publisher: "CP24"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cp24.com/news/canada/2026/12/09/pm-carney-says-suspicious-cyber-activity-at-other-federal-departments-contained/"
    publisher: "CP24"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-09"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1213"
    techniqueName: "Data from Information Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: possible
    evidence: "Global Affairs Canada says about 125,000 documents were affected through the breach of its online export-permit system. It has not said whether they were viewed, copied, or removed, or how access was gained."
---

## Summary

Global Affairs Canada, the country's foreign ministry, says that its export-permit system was breached. The system is called New Export Controls Online (NEXCOL). Companies use it to apply for permits to export controlled goods.

The ministry became aware of the breach on November 25, 2026, took NEXCOL offline, and restored it on November 28. It disclosed the breach on November 30. A follow-up statement said that about 125,000 documents and about 4,600 people or organizations were affected, and that all of them had been contacted directly.

The ministry has not said what was in the documents, how the intruders got in, or whether files were copied. The government linked the wider activity on its networks to attackers using "AI-enabled tools" but has named no one.

## Technical Analysis

Little technical information is public. The Office of the Chief Information Officer said on November 30 that unauthorized activity had been detected on federal networks over several weeks. It appeared to come from malicious actors using AI-enabled tools, and other organizations in Canada and abroad had seen similar incidents. The office warned that some public web pages and services might be taken offline while security patches were applied.

The minister's statement of the same day used the same phrase about AI-enabled tools. Neither statement says what the tools were or what they did in this case. The follow-up on NEXCOL and the Canadian Centre for Cyber Security's update of December 3 do not explain how access was gained. No vulnerability has been named. The mention of patches is not evidence that a particular flaw was used against NEXCOL.

NEXCOL is the required route for permit applications under the Export and Import Permits Act, according to the law firm Dentons. It received more than 5,700 applications in 2025.

## Attack Chain

Officials have confirmed only the outline below.

### Stage 1: Unauthorized activity on federal networks

Activity was detected over several weeks before the disclosure of November 30.

### Stage 2: Breach of NEXCOL

The ministry learned on November 25 that NEXCOL had been breached. The date on which access began has not been published.

### Stage 3: Documents affected

About 125,000 documents were affected. The ministry has not said whether they were viewed, copied, or taken.

## Impact Assessment

| Figure | What it counts | Source |
|---|---|---|
| About 125,000 | Documents affected | Global Affairs Canada |
| About 4,600 | People or organizations affected | Global Affairs Canada |

**"Affected" or "stolen."** The ministry uses the word "affected." Some news coverage, including SecurityWeek's headline, says that data was stolen. Prime Minister Mark Carney confirmed "some data compromise," CP24 reported. No official statement reviewed says that the documents were copied or removed.

**What the documents may contain.** The ministry has not listed the types of data. Dentons set out what permit files can hold, and stressed that the contents of the affected documents are not known:

- Names and addresses of applicants, buyers, and end users
- Descriptions, quantities, values, and intended use of goods
- Specifications, engineering drawings, source code, and manuals
- Compliance records, including voluntary disclosures of violations

If files of this kind were taken, they could show who buys sensitive goods and how those goods work. That is a possible risk, not a confirmed result.

**Other departments.** Defence Minister David McGuinty said that "a few" departments were affected, including National Defence, CP24 reported. He did not give a number. The armed forces' recruitment portal was taken offline. The Canadian Centre for Cyber Security said on December 3 that this was a precaution, that no breach of data was found there, and that no other incident had compromised data. It described the NEXCOL breach as serious and quickly contained.

On December 7, the immigration department confirmed a separate cyberattack that affected the personal data of about 18,000 people who hold its access cards. It said that this was not related to the incident reported the week before. On December 9, Prime Minister Carney told the House of Commons that suspicious activity found at other federal agencies had been contained. He gave no details.

## Attribution

No person, group, or country had been publicly blamed in the sources reviewed as of December 24, 2026. McGuinty said that it was hard to assign a motive, that state actors or criminals could be responsible, and that officials might never name them in public, The Hub reported on December 3.

The government's remark about AI-enabled tools describes a method. It does not point to a particular attacker.

## Timeline

### 2026-11-25 — Breach discovered

Global Affairs Canada becomes aware of the breach. It takes NEXCOL offline for a time while protective measures and testing are completed.

### 2026-11-28 — NEXCOL restored

### 2026-11-30 — Public disclosure

The foreign minister, Anita Anand, confirms the breach and tells officials to contact affected users. The Office of the Chief Information Officer describes activity across federal networks.

### 2026-12-01 — Scale given

Anand gives the figures of 125,000 documents and 4,600 people or organizations, CP24 reports. The ministry's written update carries the date December 2.

### 2026-12-03 — Cyber centre update

The Canadian Centre for Cyber Security says that no other incident has compromised data and that the export system is running as usual.

### 2026-12-04 — Advice for exporters

Dentons publishes a review of what is known and what companies should check.

### 2026-12-07 — Separate breach at the immigration department

The department confirms an attack affecting about 18,000 people and says that it is unrelated.

### 2026-12-09 — Prime minister's update

Carney says that suspicious activity at other federal agencies has been contained.

## Remediation & Mitigation

Global Affairs Canada says that it continues to work with the Canadian Centre for Cyber Security to protect its networks and will share more when it can.

For companies and people who have used NEXCOL:

- Do not assume that no notice means no exposure. Dentons advises contacting the ministry through the details on the official NEXCOL website.
- List what was submitted, including drawings, source code, customer names, and end-use statements, and judge the harm if each became public.
- Check contracts and legal duties. Controlled goods, privacy rules, and customer agreements may each require a report.
- Be careful with messages that mention a real permit, shipment, or customer. Confirm them through a known contact.
- As a precaution, change the NEXCOL password and any other password that reuses it, as Dentons advises. No official source says that NEXCOL passwords were exposed.

For agencies that run similar portals, as general guidance:

- Move completed applications and attachments to storage that the public web system cannot reach.
- Set alerts for one account or server reading an unusual number of documents.
- Keep detailed access logs away from the application, so that investigators can tell which files were opened or copied.
- Shorten the time between a patch being released and installed on public-facing systems.

## Sources & References

- [Global Affairs Canada: Statement by Minister of Foreign Affairs on cyber security breach](https://www.canada.ca/en/global-affairs/news/2026/11/statement-by-minister-of-foreign-affairs-on-cyber-security-breach.html) — Global Affairs Canada, 2026-11-30
- [Global Affairs Canada: Update on the Global Affairs Canada Cyber Security Breach](https://www.canada.ca/en/global-affairs/news/2026/12/update-on-the-global-affairs-canada-cyber-security-breach.html) — Global Affairs Canada, 2026-12-02
- [Canadian Centre for Cyber Security: Update on Canada's Cyber Security Environment](https://cyber.gc.ca/en/news-events/update-canadas-cyber-security-environment) — Canadian Centre for Cyber Security, 2026-12-03
- [Wawa-news.com: Statement from the Office of the Chief Information Officer of the Government of Canada on cyber threat activity](https://wawa-news.com/index.php/2026/12/01/statement-from-the-office-of-the-chief-information-officer-of-the-government-of-canada-on-cyber-threat-activity/) — Wawa-news.com, 2026-12-01
- [Dentons Canada Regulatory Review: Global Affairs Canada confirms NEXCOL cybersecurity breach: What exporters need to know](https://www.canadaregulatoryreview.com/global-affairs-canada-confirms-nexcol-cybersecurity-breach-what-exporters-need-to-know/) — Dentons Canada Regulatory Review, 2026-12-04
- [CP24: More than 125,000 files compromised in Global Affairs cyberattack: Anand](https://cp24.com/news/canada/2026/12/01/more-than-125000-files-compromised-in-global-affairs-cyberattack-anand) — CP24, 2026-12-01
- [SecurityWeek: Canada Confirms Government Data Stolen in Cyberattack as Carney Warns of AI Threat](https://www.securityweek.com/canada-confirms-government-data-stolen-in-cyberattack-as-carney-warns-of-ai-threat/) — SecurityWeek, 2026-12-02
- [CP24: Immigration department says personal data of about 18,000 people hit by cyberattack](https://www.cp24.com/news/canada/2026/12/07/immigration-department-says-personal-data-of-about-18000-people-hit-by-cyberattack/) — CP24, 2026-12-07
- [CP24: Can Canada handle more cyberattacks? Ottawa says preparations are in the works](https://www.cp24.com/news/canada/2026/12/09/pm-carney-says-suspicious-cyber-activity-at-other-federal-departments-contained/) — CP24, 2026-12-09
- [The Hub: Ottawa won't say how many departments were hit in AI-assisted cyberattack](https://thehub.ca/2026/12/03/ottawa-wont-say-how-many-departments-were-hit-in-ai-assisted-cyberattack/) — The Hub, 2026-12-03
