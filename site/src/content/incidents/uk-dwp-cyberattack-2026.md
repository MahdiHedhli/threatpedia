---
eventId: "TP-2026-0418"
title: "UK Department for Work and Pensions Cyberattack, November 2026"
date: 2026-11-26
attackType: "Unauthorized Access"
severity: high
sector: "Government"
geography: "United Kingdom"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: A
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
cves: []
relatedSlugs: []
tags:
  - "dwp"
  - "united-kingdom"
  - "government"
  - "universal-credit"
  - "service-disruption"
  - "credential-access"
  - "ai-enabled-attack"
  - "ncsc"
sources:
  - url: "https://www.gov.uk/government/news/temporary-disruption-to-some-dwp-online-services"
    publisher: "Department for Work and Pensions"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://hansard.parliament.uk/Commons/2026-11-30/debates/4D6FC562-14F0-41C9-AB72-C30012F1A274/Cyber-IncidentDepartmentForWorkAndPensions"
    publisher: "UK Parliament"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://hansard.parliament.uk/Lords/2026-11-30/debates/BC3B05DE-80E0-461D-9DAC-121D8E06D0D1/DWPCyberAttack"
    publisher: "UK Parliament"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.gov.uk/government/news/government-to-make-uk-hardest-place-in-the-world-to-conduct-ransomware-cyber-attacks-by-introducing-first-of-its-kind-ban"
    publisher: "Cabinet Office"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://questions-statements.parliament.uk/written-questions/detail/2026-12-09/51594"
    publisher: "UK Parliament"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/uk-department-work-pensions-cyber-incident"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/cyberattack-on-dwp-was-AI-enabled-says-PM"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-01"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1588.007"
    techniqueName: "Artificial Intelligence"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: probable
    evidence: "The Department for Work and Pensions describes the attack as enabled by AI tools, and the prime minister told a parliamentary committee the same on November 30, 2026. The tools and their role have not been disclosed."
---

## Summary

The UK Department for Work and Pensions (DWP), which pays the state pension and most working-age benefits, took several online services offline on November 26, 2026 after its monitoring detected suspicious activity. The government confirmed a deliberate cyberattack and says it was enabled by artificial intelligence (AI) tools. The department's investigation found that the attacker had accessed some back-end digital credentials.

Millions of people depend on DWP payments. The department says regular benefit and pension payments continued as normal, but people could not use online accounts, make online claims, or report changes. Online access to Universal Credit returned on December 2. By December 18, DWP said that the vast majority of its public-facing services were back.

As of the December 18 update, DWP reported no evidence that customer data had been lost, while noting that the investigation was still establishing whether any information was accessed or removed. The government has not named a suspect. The Cabinet Office said on December 3 that the incident was not thought to be a ransomware attack.

## Technical Analysis

**What is confirmed.** DWP says that the incident was a deliberate attack, identified jointly with the National Cyber Security Centre (NCSC) and the Government Cyber Coordination Centre. The attacker reached some back-end digital credentials. The department has not said what they unlocked, how many were involved, or whether they were used. It says that its investigation and response measures have shown no further activity and that extra controls are in place.

**The role of AI.** Officials have linked the assessment to how the attack behaved. Downing Street said its speed and nature suggested that AI tools were used. Prime Minister Andy Burnham told the House of Commons Liaison Committee on November 30 that the government was confirming an AI-enabled attack. The Record noted that he did not explain what the attack consisted of, or whether AI assisted human attackers or acted with more autonomy. No tool has been named and no technical evidence has been published.

**What is being withheld.** Work and Pensions Secretary Pat McFadden told the Commons on November 30 that the access route was still being investigated. He also said that he would not publish anything that could show exactly how the attack was carried out, because that might help others. No vulnerability, malware, or indicator of compromise had been released in the sources reviewed.

**Cause of the outage.** The services were taken down by DWP as a protective step. Government statements do not describe the attacker disabling them.

## Attack Chain

### Stage 1: Initial access

Not public. DWP described an unauthorized attempt to access its systems and said that the route was under investigation.

### Stage 2: Access to credentials

The attacker accessed some back-end digital credentials. Any later use of them has not been described.

### Stage 3: Detection

DWP's threat monitoring flagged suspicious activity on Thursday, November 26.

### Stage 4: Shutdown and phased return

DWP took affected services offline, investigated with the NCSC and outside specialists, and restored services in stages after security checks.

## Impact Assessment

**Services.** While systems were offline, people could not use online accounts, submit claims or evidence, or report changes online. The outage lasted six days for Universal Credit and longer for other services. DWP announced these restorations:

- **December 2:** Universal Credit online access
- **December 4:** State Pension and Child Maintenance online services, with Pension Credit applications available
- **December 18:** Tell Us Once, the service for reporting a death to several government bodies

Personal Independence Payment, Access to Work, Attendance Allowance, and Bereavement Support Payment were also among the services covered by the department's updates.

**Payments.** McFadden told the Commons that DWP makes about 2.5 million payments each working day and that regular payments were continuing. DWP says it has seen no sign that reported payment delays were caused by the attack.

**Claimants.** DWP said new claims delayed by the outage could be backdated. It first said that nobody would be penalized for online steps that they could not complete. That guidance was revised on December 3, after Universal Credit returned, and normal requirements apply again. About 1,400 extra staff had been moved to phone lines by November 30, according to McFadden.

**Personal data.** DWP notified the Information Commissioner on November 27 as a precaution, because some affected systems hold personal data. On December 18 its page still said there was no evidence that customer data or passwords had been accessed. This is a statement of what had been found so far, not a final conclusion.

**Government response.** Three reviews were announced on November 30: one of the attack and the response to it, an expert-led study of the resilience of DWP's digital services, and a rapid review of cyber defenses across all departments.

## Attribution

The attacker has not been identified in public. In the House of Lords on November 30, Baroness Sherlock, a DWP minister, said that it would be wrong to speculate during the investigation. McFadden called attribution highly complex.

In a written answer dated December 14, the government said that the NCSC is responsible for identifying the threat actor and its motives. DWP is working with the NCSC and a specialist incident response provider, and the National Crime Agency is handling law enforcement work.

No claim of responsibility and no arrest connected to the attack were found in the sources reviewed as of December 24, 2026. The government's description of the attack as AI-enabled refers to method and does not indicate who was behind it.

## Timeline

### 2026-11-26 — Suspicious activity detected

DWP's monitoring raises an alert and the department takes services offline.

### 2026-11-27 — Public notice

DWP announces the disruption and notifies the Information Commissioner.

### 2026-11-30 — Statements to Parliament

The prime minister and DWP ministers describe a deliberate attack enabled by AI tools. Three reviews are announced.

### 2026-12-02 — Universal Credit returns

Online access to Universal Credit is restored.

### 2026-12-03 — Ransomware considered unlikely

The Cabinet Office says the incident is not thought to be a ransomware attack. DWP explains why it considers it safe to restore services.

### 2026-12-04 — More services restored

Online State Pension and Child Maintenance services return.

### 2026-12-14 — Attribution work continues

A written answer to Parliament says that the investigation is ongoing under NCSC lead for attribution.

### 2026-12-18 — Most services back

DWP says that Tell Us Once has been restored and that the vast majority of public-facing services are available.

## Remediation & Mitigation

DWP says it has added controls and that independent experts supported the checks made before services returned. Restoration followed technical dependencies, so some services came back earlier than others.

DWP advises its customers to:

- Watch for scams. The department says it never asks for personal or financial information by text or email.
- Call the usual benefit helpline about a missing payment or urgent hardship.
- Keep Universal Credit appointments and report changes as usual now that the service is back.

As general practice, public bodies and other operators of large citizen services can:

- Inventory service accounts, keys, and other back-end credentials, and be able to replace them quickly.
- Limit what each credential can reach, and alert on use from unexpected systems or at unusual speed.
- Decide in advance which services can be disconnected, who may order it, and how people will be served by phone or in person.
- Map the dependencies between services so that restoration can follow a planned order.

## Sources & References

- [Department for Work and Pensions: Temporary disruption to some DWP online services](https://www.gov.uk/government/news/temporary-disruption-to-some-dwp-online-services) — Department for Work and Pensions, 2026-12-18
- [UK Parliament: Cyber-incident: Department for Work and Pensions (Commons Hansard)](https://hansard.parliament.uk/Commons/2026-11-30/debates/4D6FC562-14F0-41C9-AB72-C30012F1A274/Cyber-IncidentDepartmentForWorkAndPensions) — UK Parliament, 2026-11-30
- [UK Parliament: DWP Cyber Attack (Lords Hansard)](https://hansard.parliament.uk/Lords/2026-11-30/debates/BC3B05DE-80E0-461D-9DAC-121D8E06D0D1/DWPCyberAttack) — UK Parliament, 2026-11-30
- [Cabinet Office: Government to make UK hardest place in the world to conduct ransomware cyber attacks by introducing first-of-its-kind ban](https://www.gov.uk/government/news/government-to-make-uk-hardest-place-in-the-world-to-conduct-ransomware-cyber-attacks-by-introducing-first-of-its-kind-ban) — Cabinet Office, 2026-12-03
- [UK Parliament: Written question 51594, Department for Work and Pensions](https://questions-statements.parliament.uk/written-questions/detail/2026-12-09/51594) — UK Parliament, 2026-12-14
- [The Record: British government takes services offline following 'cyber incident'](https://therecord.media/uk-department-work-pensions-cyber-incident) — The Record, 2026-11-27
- [The Record: Cyberattack on British government was AI-enabled, Prime Minister says](https://therecord.media/cyberattack-on-dwp-was-AI-enabled-says-PM) — The Record, 2026-12-01
