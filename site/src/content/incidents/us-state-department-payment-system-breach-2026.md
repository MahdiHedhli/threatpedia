---
eventId: "TP-2026-0501"
title: "US State Department SHIFTS Payment System Breach, November–December 2026"
date: 2026-12-07
attackType: "Unauthorized Access"
severity: high
sector: "Government"
geography: "United States"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: C
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "nemesiis-iis-aspnet-mass-exploitation-2026"
tags:
  - "us-state-department"
  - "shifts"
  - "payment-system"
  - "federal-government"
  - "unclassified-system"
  - "embassies"
sources:
  - url: "https://content.govdelivery.com/accounts/USDHSCISA/bulletins/434989d"
    publisher: "CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-01"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.foxnews.com/us/state-department-global-vendor-payment-system-remains-two-weeks-cyber-breach"
    publisher: "Fox News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.washingtonexaminer.com/policy/technology/4825848/state-department-payment-system-hack/"
    publisher: "Washington Examiner"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/state-department-confirms-cyberattack-on-diplomat-payment-system"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.defenseone.com/threats/2026/12/state-dept-probes-hack-unclassified-diplomat-payment-system/417632/"
    publisher: "Defense One"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://federalnewsnetwork.com/cybersecurity/2026/12/state-department-probes-breach-of-global-payments-system/"
    publisher: "Federal News Network"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thenextweb.com/news/state-department-shifts-payment-system-hack"
    publisher: "The Next Web"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://breachnews.com/cyber-attacks/state-department-systems-offline-potential-security-incident/"
    publisher: "BreachNews"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.koreatimes.co.kr/world/20261218/us-state-department-takes-some-systems-offline-following-potential-security-incident-internal-memo-shows"
    publisher: "The Korea Times (Reuters)"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-18"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: possible
    evidence: "A State Department official said the vulnerability had been found and patched. The department has not said what the flaw was or whether the system faced the internet."
  - techniqueId: "T1566"
    techniqueName: "Phishing"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: possible
    evidence: "Fox News reported that an outside actor got in through a phishing-like attack. The department has not confirmed this in the sources cited."
---

## Summary

The US State Department confirmed on December 7, 2026 that someone had gained access to an unclassified system used to make payments overseas. NBC News first reported the breach that day and said the system had been taken offline about two weeks earlier. That places the event in late November, but no exact date has been published.

The system is called SHIFTS, short for Secure HTTP Internet File Transfer System. US embassies use it to handle payments such as housing, transportation, and payroll for staff abroad, along with payments to foreign vendors.

A department official said the breach was found quickly, the vulnerability was patched, and a workaround was keeping payments moving. The department has not said whether data was taken, who was responsible, or what kind of flaw was involved. As of December 8, no date for full restoration had been given, and no later statement on its return was found in the sources reviewed as of December 25.

## Technical Analysis

**The system.** The department describes SHIFTS as unclassified. Defense One reported that it also processes transactions for other federal agencies with staff abroad.

**How access was gained.** The public accounts differ:

- An official told The Record that the vulnerability behind the breach had been found and patched, which points to a software or configuration flaw. Other outlets quoted an official describing the patching as one of the steps under way.
- Fox News reported that an outside actor got in through a "phishing-like attack." The Washington Examiner also reported phishing and said the event did not appear to be the result of hacking.

The two are not necessarily exclusive, but the department has not reconciled them. No CVE identifier or product has been named.

**How long it was down.** NBC News and Fox News put the shutdown at about two weeks before December 7. Defense One said on December 8 that some of its sources described an outage of about a day. The sources reviewed do not explain the difference.

**AI tools.** Some reports placed the breach beside other December intrusions at federal agencies in which AI tools were reportedly used. Federal News Network said it was unclear whether that applied here, and no source reviewed shows that it did.

## Attack Chain

### Stage 1: Access

An unidentified party gained access to SHIFTS in or around late November 2026. The method is disputed, as set out above.

### Stage 2: Detection

The department says it noticed "potentially inappropriate activity" linked to the system. It has not said how, or how long the activity had been going on.

### Stage 3: Shutdown and patching

SHIFTS was taken offline. Officials said they fixed the vulnerability and were looking for others.

No public account describes what the intruder did inside the system.

## Impact Assessment

**Payments.** A department official said a workaround let processing continue at the speed required. The sources reviewed do not say whether any embassy missed payments. No source reviewed says that money was diverted, and The Next Web noted that this had not been confirmed either way.

**Data.** The department says it acted to protect sensitive information, but it has not said whether any was viewed or copied. Fox News was told that national security was not compromised because the system does not process classified material. Unclassified payment records can still be sensitive, and Defense One noted that personnel data could expose overseas staff to fraud or targeting.

**Scale.** No number of affected people, vendors, or transactions has been published.

## Attribution

Unknown. The department did not answer The Record's question about who was responsible, and no group had claimed the breach in the sources reviewed as of December 25, 2026.

Press reports have linked several other federal intrusions from the same period to China-linked hackers. Those reports do not extend that finding to SHIFTS. CISA said on December 1 that it had responded to numerous incidents involving AI-driven attack frameworks at federal civilian agencies and elsewhere. Its bulletin does not mention the State Department.

**The December 17 shutdown.** Reuters reported on December 17 that an internal memo described a "potential security incident" and said some State Department systems in Washington had been taken offline. Reuters noted the earlier SHIFTS report but did not say the two were connected. BreachNews reported that a spokesperson later tied the shutdowns to the flaw known as [NemesIIS](/campaigns/nemesiis-iis-aspnet-mass-exploitation-2026/), and that an official told ABC News no data appeared to have been improperly accessed. The department had not confirmed a breach in that case. It is treated here as a separate event.

## Timeline

### 2026-11 (late) — Breach and shutdown

SHIFTS is breached and taken offline about two weeks before December 7, according to NBC News and Fox News.

### 2026-12-07 — First report and confirmation

NBC News publishes its report. The department confirms activity on an unclassified system and says it moved to protect sensitive information.

### 2026-12-08 — More detail from officials

Officials say the vulnerability is patched and a workaround is in place. The system is still described as offline.

### 2026-12-17 — Separate shutdown reported

Reuters reports the memo about other systems. No link to SHIFTS is stated.

## Remediation & Mitigation

The department says it patched the flaw, is searching for others, and is adding monitoring, faster patching, and network segmentation. It has published no indicators of compromise or guidance for people who are paid through the system.

As general practice for organizations that run payment or file transfer systems:

- Limit who can reach the system, and place it on a separate network segment.
- Require phishing-resistant multifactor authentication, especially for staff who can create or change payments.
- Check recent changes to payee and bank details after any suspected intrusion, using a contact method already on file.
- Keep a tested alternative way to pay, so the main system can be shut down quickly.
- Hold only the personal data that payments require, and remove old transfer files on a schedule.

Vendors and staff who receive payments should confirm any request to change bank details through a known contact, and be wary of messages that mention the outage.

## Sources & References

- [CISA: Defending Against Malicious Use of Agentic Offensive Frameworks](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/434989d) — CISA, 2026-12-01
- [Fox News: State Department global vendor payment system remains down two weeks after cyber breach](https://www.foxnews.com/us/state-department-global-vendor-payment-system-remains-two-weeks-cyber-breach) — Fox News, 2026-12-07
- [Washington Examiner: State Department says payment system breached, implements workaround](https://www.washingtonexaminer.com/policy/technology/4825848/state-department-payment-system-hack/) — Washington Examiner, 2026-12-07
- [The Record: State Department confirms cyberattack on diplomat payment system](https://therecord.media/state-department-confirms-cyberattack-on-diplomat-payment-system) — The Record, 2026-12-08
- [Defense One: State Department probes hack of unclassified global payment system](https://www.defenseone.com/threats/2026/12/state-dept-probes-hack-unclassified-diplomat-payment-system/417632/) — Defense One, 2026-12-08
- [Federal News Network: State Department probes breach of global payments system](https://federalnewsnetwork.com/cybersecurity/2026/12/state-department-probes-breach-of-global-payments-system/) — Federal News Network, 2026-12-08
- [The Next Web: State Department shuts embassy payment system after hack](https://thenextweb.com/news/state-department-shifts-payment-system-hack) — The Next Web, 2026-12-08
- [BreachNews: State Department Takes Some Systems Offline After 'Potential Security Incident'](https://breachnews.com/cyber-attacks/state-department-systems-offline-potential-security-incident/) — BreachNews, 2026-12-17
- [The Korea Times (Reuters): US State Department takes some systems offline following 'potential security incident,' internal memo shows](https://www.koreatimes.co.kr/world/20261218/us-state-department-takes-some-systems-offline-following-potential-security-incident-internal-memo-shows) — The Korea Times (Reuters), 2026-12-18
