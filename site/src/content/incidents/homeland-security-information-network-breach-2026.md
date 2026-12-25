---
eventId: "TP-2026-0415"
title: "Homeland Security Information Network (HSIN) Breach, May–June 2026"
date: 2026-06-04
attackType: "Unauthorized Access"
severity: high
sector: "Government"
geography: "United States"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "cisa-contractor-aws-govcloud-key-exposure-2026"
  - "fbi-dcsnet-surveillance-breach-2026"
  - "defense-manpower-data-center-breach-2026"
tags:
  - "dhs"
  - "hsin"
  - "homeland-security-information-network"
  - "government"
  - "information-sharing"
  - "sharepoint"
  - "credential-theft"
  - "missed-alerts"
  - "gao"
sources:
  - url: "https://www.warner.senate.gov/?p=36635"
    publisher: "Office of U.S. Senator Mark R. Warner"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.dhs.gov/homeland-security-information-network-hsin"
    publisher: "U.S. Department of Homeland Security"
    publisherType: government
    reliability: R1
    publicationDate: "2024-09-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.brennancenter.org/media/14407/download/dhs-2023-03-report-and-mitigation.pdf?inline=1"
    publisher: "Brennan Center for Justice"
    publisherType: research
    reliability: R1
    publicationDate: "2024-02-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.nextgov.com/cybersecurity/2026/07/dhs-network-intrusion-was-twice-ruled-false-positive-breach-confirmed/414724/"
    publisher: "Nextgov/FCW"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.nextgov.com/cybersecurity/2026/10/watchdog-examine-summertime-hack-dhs-information-network-other-incidents/416509/"
    publisher: "Nextgov/FCW"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.nextgov.com/cybersecurity/2026/07/house-homeland-committee-seeks-briefing-dhs-network-hack/414633/"
    publisher: "Nextgov/FCW"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.nextgov.com/cybersecurity/2026/06/hackers-breached-dhs-information-sharing-network-people-familiar-say/414534/"
    publisher: "Nextgov/FCW"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://techcrunch.com/2026/07/02/us-government-says-it-got-hacked-again/"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.pymnts.com/cybersecurity/2026/sen-warner-demands-doj-probe-into-homeland-security-network-breach/"
    publisher: "PYMNTS"
    publisherType: media
    reliability: R3
    publicationDate: "2026-07-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bankinfosecurity.com/hackers-breach-sensitive-dhs-information-sharing-network-a-32164"
    publisher: "BankInfoSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-06"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1070"
    techniqueName: "Indicator Removal"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: probable
    evidence: "Nextgov/FCW, describing an internal DHS readout, reports that the intruders deleted activity logs."
  - techniqueId: "T1552.001"
    techniqueName: "Credentials In Files"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: probable
    evidence: "The readout described by Nextgov/FCW says credential files were stolen around June 4, 2026. The type of file has not been made public."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: possible
    evidence: "DHS says it mitigated a vulnerability after the incident but has not identified it or said that it was the way in."
---

## Summary

Unknown intruders gained access to the Homeland Security Information Network (HSIN), the platform that the US Department of Homeland Security (DHS) runs for sharing sensitive but unclassified information with federal, state, local, tribal, territorial, international, and private-sector partners. Nextgov/FCW first reported the intrusion on June 30, 2026, and DHS then confirmed a cyber incident affecting what it called an unclassified legacy information-sharing environment.

An internal incident readout seen by Nextgov/FCW says suspicious activity was noticed from May 15 and twice judged harmless. Staff declared an active breach on June 4, after the intruders had installed backdoors and taken credential data. DHS says it isolated the affected systems, that nothing indicates classified networks were touched, and that HSIN stayed available to partners.

Two central questions were still open in the latest reporting found, from October 8, 2026: who was responsible, and whether any documents were copied. The Government Accountability Office (GAO) is auditing HSIN and will cover this intrusion along with two earlier incidents caused by staff and contractor errors.

## Technical Analysis

**What was reached.** A person familiar with the matter told Nextgov/FCW that the intruders targeted HSIN servers and a SharePoint system used for collaboration. DHS has not named the affected product or component. Its description of a specific legacy environment suggests that only part of the platform was involved, but the department has not set out the boundary.

**What the intruders did.** The readout, as described by Nextgov/FCW, lists these actions:

- changing files on both test and live servers
- running malicious code through a legitimate web-server program
- deleting activity logs
- installing hidden backdoors
- stealing credential files

According to that account, the methods helped the activity pass as normal. The theft of credentials points to an attempt to go further than the initial access allowed.

**What has not been explained.** DHS says it mitigated a vulnerability, but it has not identified the flaw or said whether it was the entry point. No CVE, malware name, or indicator of compromise had been published in the sources reviewed. Any link to a particular SharePoint vulnerability would be speculation.

## Attack Chain

### Stage 1: First activity and first dismissal

Between May 15 and May 24, analysts at the Federal Emergency Management Agency (FEMA), a DHS component, detected altered files, malicious code run through a web-server program, and deleted logs. The activity was classed as a false positive.

### Stage 2: Further alerts

Between May 25 and June 3, similar methods set off more alerts. These were also dismissed as benign.

### Stage 3: Backdoors and credential theft

On June 4 the intruders installed backdoors and took credential data. Personnel declared an active breach.

### Stage 4: Containment

DHS says it isolated the affected systems, mitigated the vulnerability, and opened a forensic investigation. It has not said when each step was completed or whether the stolen credentials were used elsewhere.

## Impact Assessment

**Data.** It is not known what was copied, if anything. DHS describes HSIN as its official system for sharing sensitive but unclassified information. BankInfoSecurity reports that the material on it can include event security plans, suspicious activity reports, alerts, and information on persons of interest. Nextgov/FCW reported that the DHS Office of Intelligence and Analysis carried out a damage assessment. No published results were found.

**Partners.** A person familiar with the matter told Nextgov/FCW in October that some staff at fusion centers, the state and local hubs for threat information, did not know whether their files had been accessed in this or the earlier incidents. No public count of affected users, records, or organizations was found.

**Timing.** HSIN was supporting security for the FIFA World Cup and the America250 events in the summer of 2026. Senator Mark Warner, vice chair of the Senate Intelligence Committee, said that the information is highly sensitive even though it is not classified, and that its exposure puts national security at risk.

**Detection.** By the readout's dates, about three weeks passed between the first alert and the breach declaration. DHS's public statement says that it acted immediately to isolate the systems. It does not address the earlier alerts.

**Earlier incidents.** HSIN has exposed information before:

- In 2009, DHS confirmed that intruders had twice entered the platform through a compromised account and reached files with contact details of state and federal personnel, according to BankInfoSecurity.
- From March 15 to May 11, 2023, a contract developer's permissions change opened the restricted intelligence section to other HSIN users. An internal DHS inquiry found that 439 intelligence products were improperly viewed 1,525 times, including 518 views by private-sector users and 46 by non-US citizens.
- A similar error occurred in 2025, Nextgov/FCW reported.

The 2023 and 2025 cases were mistakes, not intrusions, and no source reviewed connects them to the 2026 breach.

## Attribution

No person, group, or country has been publicly blamed. Nextgov/FCW reported in July that DHS investigators had not determined the intruders' affiliation, and its October 8 report still described the actor as unknown. No claim of responsibility was found in the sources reviewed.

## Timeline

### 2026-05-15 — First suspicious activity

FEMA analysts detect activity on HSIN systems over the following days. It is ruled a false positive.

### 2026-05-25 — More alerts begin

Similar activity through June 3 triggers further alerts, which are also dismissed.

### 2026-06-04 — Breach declared

Backdoors are installed and credential data is stolen. Staff declare an active breach.

### 2026-06-30 — First public report

Nextgov/FCW reports the intrusion, citing people familiar with it. DHS confirms a cyber incident in response to press questions.

### 2026-07-01 — Call for an investigation

Senator Warner asks DHS and the Department of Justice to establish who was responsible and what was accessed.

### 2026-07-07 — House committee request reported

Nextgov/FCW reports that House Homeland Security Committee staff have asked DHS for a briefing.

### 2026-07-13 — Missed alerts reported

Nextgov/FCW publishes the sequence of dismissed alerts from the internal readout.

### 2026-10-08 — GAO audit reported

GAO confirms that it is auditing HSIN under a directive in the fiscal 2025 defense policy legislation. No release date for the report is set. Nextgov/FCW says it is expected to note that DHS was slow to inform Congress.

## Remediation & Mitigation

DHS says it has isolated the affected systems and mitigated the vulnerability. It had published no technical guidance for partners in the sources reviewed.

Organizations that use HSIN can take general precautions:

- Ask DHS or their HSIN community manager whether their documents or accounts were on the affected systems.
- Change any password that was also used for HSIN, and review sign-ins to accounts that share an email address with an HSIN account.
- Treat unexpected messages that cite HSIN content, event plans, or known contacts with caution, and confirm them through a separate channel.
- Review what they have posted, and ask for outdated operational documents to be removed.

The reported sequence also holds general lessons for operators of web and collaboration servers:

- Send logs to a separate system, so that deleting them on the server does not erase the record.
- Treat unexplained file changes, missing logs, and code started by a web-server process as related signals. Require a second review before closing repeated alerts on the same host.
- Limit the credentials stored on collaboration servers, and replace them when a compromise is suspected.
- Retire legacy environments, or separate them from systems that are still supported.

## Sources & References

- [Office of U.S. Senator Mark R. Warner: Senate Intel Vice Chair Warner Statement on Breach of DHS Information-Sharing Network](https://www.warner.senate.gov/?p=36635) — Office of U.S. Senator Mark R. Warner, 2026-07-01
- [U.S. Department of Homeland Security: Homeland Security Information Network (HSIN)](https://www.dhs.gov/homeland-security-information-network-hsin) — U.S. Department of Homeland Security, 2024-09-26
- [Brennan Center for Justice: DHS I&A Factual Findings & Compliance Determination, Preliminary Inquiry No. 2023-03](https://www.brennancenter.org/media/14407/download/dhs-2023-03-report-and-mitigation.pdf?inline=1) — Brennan Center for Justice, 2024-02-28
- [Nextgov/FCW: DHS network intrusion was twice ruled a false positive before breach confirmed](https://www.nextgov.com/cybersecurity/2026/07/dhs-network-intrusion-was-twice-ruled-false-positive-breach-confirmed/414724/) — Nextgov/FCW, 2026-07-13
- [Nextgov/FCW: Watchdog to examine summertime hack of DHS information network, other incidents](https://www.nextgov.com/cybersecurity/2026/10/watchdog-examine-summertime-hack-dhs-information-network-other-incidents/416509/) — Nextgov/FCW, 2026-10-08
- [Nextgov/FCW: House Homeland committee seeks briefing on DHS network hack](https://www.nextgov.com/cybersecurity/2026/07/house-homeland-committee-seeks-briefing-dhs-network-hack/414633/) — Nextgov/FCW, 2026-07-07
- [Nextgov/FCW: Hackers breached DHS information-sharing network, people familiar say](https://www.nextgov.com/cybersecurity/2026/06/hackers-breached-dhs-information-sharing-network-people-familiar-say/414534/) — Nextgov/FCW, 2026-06-30
- [TechCrunch: US government says it got hacked — again](https://techcrunch.com/2026/07/02/us-government-says-it-got-hacked-again/) — TechCrunch, 2026-07-02
- [PYMNTS: Sen. Warner Demands DOJ Probe Into Homeland Security Network Breach](https://www.pymnts.com/cybersecurity/2026/sen-warner-demands-doj-probe-into-homeland-security-network-breach/) — PYMNTS, 2026-07-02
- [BankInfoSecurity: Hackers Breach Sensitive DHS Information-Sharing Network](https://www.bankinfosecurity.com/hackers-breach-sensitive-dhs-information-sharing-network-a-32164) — BankInfoSecurity, 2026-07-06
