---
eventId: TP-2024-0001
title: "CrowdStrike Falcon Global BSOD Outage"
date: 2024-07-19
attackType: "Vendor error (not an attack)"
severity: critical
sector: Cross-sector
geography: Global
threatActor: "N/A — Vendor Error"
attributionConfidence: A1
reviewStatus: "under_review"
confidenceGrade: A
generatedBy: ai_ingestion
generatedDate: 2026-04-14
cves: []
relatedSlugs: []
tags:
  - crowdstrike
  - bsod
  - vendor-error
  - critical-infrastructure
  - global-outage
  - falcon-sensor
  - windows
sources:
  - url: "https://crowdstrike.com/wp-content/uploads/2024/08/Channel-File-291-Incident-Root-Cause-Analysis-08.06.2024.pdf"
    publisher: "CrowdStrike"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-08-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://crowdstrike.com/blog/statement-on-windows-sensor-update"
    publisher: "CrowdStrike"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-08-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.crowdstrike.com/en-us/blog/falcon-sensor-issue-use-to-target-crowdstrike-customers/"
    publisher: "CrowdStrike"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-07-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.crowdstrike.com/en-us/blog/likely-ecrime-actor-capitalizing-on-falcon-sensor-issues/"
    publisher: "CrowdStrike"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-07-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.crowdstrike.com/en-us/blog/reflecting-on-building-resilience-by-design/"
    publisher: "CrowdStrike"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-07-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blogs.microsoft.com/blog/2024/07/20/helping-our-customers-through-the-crowdstrike-outage/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-07-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://support.microsoft.com/en-us/help/5042421"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://support.microsoft.com/en-us/help/5042429"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-07-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.govinfo.gov/content/pkg/CHRG-118hhrg60030/html/CHRG-118hhrg60030.htm"
    publisher: "U.S. House of Representatives"
    publisherType: government
    reliability: R1
    publicationDate: "2024-09-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://uk.finance.yahoo.com/news/banks-airlines-media-outlets-hit-071815572.html"
    publisher: "The Guardian"
    publisherType: media
    reliability: R2
    publicationDate: "2024-07-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.npr.org/2024/07/19/g-s1-12222/microsoft-outage-banks-airlines-broadcasters"
    publisher: "NPR"
    publisherType: media
    reliability: R2
    publicationDate: "2024-07-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cybersecuritydive.com/news/crowdstrike-cost-fortune-500-losses-cyber-insurance/722396/"
    publisher: "Cybersecurity Dive"
    publisherType: media
    reliability: R2
    publicationDate: "2024-07-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thousandeyes.com/blog/internet-report-crowdstrike-update-azure-outage"
    publisher: "ThousandEyes"
    publisherType: vendor
    reliability: R2
    publicationDate: "2024-07-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.fox5atlanta.com/news/delta-allowed-proceed-lawsuit-against-crowdstrike-over-outage"
    publisher: "FOX 5 Atlanta"
    publisherType: media
    reliability: R2
    publicationDate: "2025-05-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/investor-lawsuit-over-crowdstrike-outage-dismissed/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-01-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.jdsupra.com/legalnews/western-district-of-texas-dismisses-4606570/"
    publisher: "JD Supra"
    publisherType: media
    reliability: R2
    publicationDate: "2026-01-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://ir.crowdstrike.com/static-files/150de1a0-f759-4b2b-8383-cc82d8b1c32f"
    publisher: "CrowdStrike"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ktmc.com/new-cases/crowdstrike-holdings-inc/"
    publisher: "Kessler Topaz Meltzer & Check"
    publisherType: research
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1583.001"
    techniqueName: "Domains"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "This maps criminal activity that followed the outage, not the outage itself. CrowdStrike listed domains that imitated its brand after the update failed."
  - techniqueId: "T1204.002"
    techniqueName: "Malicious File"
    tactic: "Execution"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "This maps criminal activity that followed the outage, not the outage itself. CrowdStrike described a fake hotfix archive that loaded Remcos when a user ran it."
---

## Summary

On July 19, 2024, a faulty content update for CrowdStrike's Falcon security software crashed about 8.5 million Windows devices, by Microsoft's estimate. That was less than one percent of all Windows machines. They included systems at airlines, hospitals, broadcasters, and emergency services, so the effects were felt worldwide.

It was not a cyberattack. CrowdStrike traced the crash to a mismatch in its own software and to checks that failed to catch it. The company withdrew the update after 78 minutes, but many devices had to be repaired by hand. Criminals used the confusion to spread malware and register lookalike domains.

## Technical Analysis

Falcon receives two kinds of updates. New sensor versions are full software releases. Rapid Response Content is configuration data that changes what the sensor looks for, and it is delivered through files called channel files.

Channel File 291 controls how the sensor examines named pipes, which Windows programs use to talk to each other. In February 2024, sensor version 7.11 added a new template type for this. The definition listed 21 input fields, but the sensor code supplied only 20 values.

The gap went unnoticed because tests and earlier updates used a wildcard for the 21st field, so the sensor never needed to read it. The July 19 update was the first to include a specific matching rule for that field. The sensor tried to read a 21st value that did not exist, went past the end of the list, and crashed Windows. CrowdStrike's crash analysis shows the stop error `PAGE_FAULT_IN_NONPAGED_AREA` (0x50). Microsoft lists 0x50 and 0x7E.

CrowdStrike named several failures behind this:

- The number of fields was not checked when the sensor was compiled.
- The sensor did not check the bounds of the input list while running.
- Testing did not cover a specific rule in the 21st field.
- A logic error in the Content Validator let the bad update pass.
- The update was not tested in the component that would interpret it.
- The update went out without a staged rollout.

CrowdStrike says the flaw did not allow writing to arbitrary memory.

## Attack Chain

There was no attack chain, because no attacker caused the outage. The stages below describe how the failure spread.

### Stage 1: Release

CrowdStrike released the update at 04:09 UTC. It reached Windows devices that ran sensor version 7.11 or later and were online before the update was withdrawn at 05:27 UTC. Mac and Linux devices were not affected.

### Stage 2: Crash and Restart Loop

The sensor's driver, `csagent.sys`, runs inside the Windows kernel, so its failure stopped the whole system. Microsoft described devices stuck in a continual restart loop.

### Stage 3: Manual Repair

CrowdStrike told customers to restart first, because a device that stayed up long enough could download the corrected file. Others needed someone to delete the bad file, often after entering a BitLocker recovery key.

### Stage 4: Criminal Follow-Up

CrowdStrike reported phishing emails and phone calls from people posing as its staff, and offers of scripts that claimed to automate recovery. One campaign, probably aimed at customers in Latin America, offered a fake hotfix that installed the Remcos remote access tool.

## Impact Assessment

- **Aviation:** The analytics firm Cirium counted 5,078 cancelled flights worldwide on July 19, or 4.6 percent of those scheduled. Delta Air Lines cancelled more than 7,000 flights in all.
- **Health care:** Some German hospitals cancelled non-emergency operations. Israel's health ministry said 16 hospitals were affected. In the UK, family doctors could not open patient records or book appointments.
- **Emergency services:** 911 lines failed in some U.S. states, including Alaska and Ohio.
- **Government:** The chairman of a House hearing named the Social Security Administration, Customs and Border Protection, and CISA among the affected federal agencies.
- **Broadcasting:** Sky News went off the air for a time in the UK.

The insurer Parametrix estimated at least $5.4 billion in direct losses for Fortune 500 companies, excluding Microsoft. It put health care at $1.94 billion and banking at $1.15 billion, and expected cyber insurance to cover 10 to 20 percent of the total.

CrowdStrike said about 99 percent of Windows sensors were back online by July 29, measured against the level before the update.

A Microsoft Azure outage in the Central US region overlapped with this event. It began on July 18, before the update was released. ThousandEyes found the two were unrelated.

## Attribution

CrowdStrike accepted responsibility and said this was not a cyberattack. Adam Meyers, a senior vice president, apologized to a House subcommittee on September 24, 2024.

Three groups of lawsuits show how the question of liability has developed:

- **Delta** says the outage cost it about $550 million, less some $50 million saved on fuel. In May 2025, a Georgia judge let it pursue claims of gross negligence and computer trespass and a limited fraud claim. CrowdStrike says any damages would be capped by contract in the single-digit millions of dollars. CrowdStrike's quarterly report of November 2026 says evidence gathering is still under way.
- **Shareholders** had their case dismissed in January 2026. A federal judge in Austin, Texas, found that they had not shown an intent to defraud, but left them free to amend their complaint. The law firm Kessler Topaz says the lead plaintiff chose not to, and that the case has concluded.
- **Airline passengers** lost their proposed class action in June 2025, and a federal appeals court upheld that result in May 2026. They asked the U.S. Supreme Court to take the case in September 2026. CrowdStrike's November report says that request is pending.

## Timeline

### 2024-02 — Mismatch Introduced

Sensor version 7.11 ships with the new template type.

### 2024-07-19 04:09 UTC — Faulty Update Released

Windows devices begin to receive the update and crash.

### 2024-07-19 05:27 UTC — Update Withdrawn

CrowdStrike reverts the file. Devices that come online later are not affected.

### 2024-07-20 — Microsoft Gives Device Count

Microsoft estimates that 8.5 million devices were affected.

### 2024-07-22 — Recovery Tool Documented

Microsoft's support page for its USB recovery tool carries this date.

### 2024-07-25 — Bounds Check Added

CrowdStrike adds the missing runtime check to the sensor code.

### 2024-08-06 — Root Cause Analysis Published

CrowdStrike publishes its full technical report.

### 2024-09-24 — House Hearing

CrowdStrike testifies before a House Homeland Security subcommittee.

### 2025-05 — Delta Case Proceeds

A Georgia judge allows part of Delta's lawsuit to continue.

### 2026-01-12 — Shareholder Case Dismissed

A federal court dismisses the investor lawsuit, with leave to amend.

### 2026-05-20 — Passenger Case Rejected on Appeal

The Fifth Circuit upholds the dismissal of the airline passengers' suit.

## Remediation & Mitigation

The corrected file has been in place since July 19, 2024. A device that was left broken can be repaired this way:

1. Restart it first. It may download the corrected file.
2. If it still crashes, start it in Safe Mode or the Windows Recovery Environment. A BitLocker recovery key may be needed.
3. Open `C:\Windows\System32\drivers\CrowdStrike` and delete files that match `C-00000291*.sys`. The faulty version has a timestamp of 04:09 UTC on July 19, 2024.
4. Restart normally.

Microsoft's recovery tool can do this from a USB drive or over the network. For cloud virtual machines, CrowdStrike also suggested going back to a snapshot from before the update.

CrowdStrike has since added field-count and bounds checks, wider testing, and staged releases. It says customers can now set their own schedule for content updates or stay on a chosen version, and that sensors can detect a crash loop and move the system into safe mode.

Other organizations can take some general steps:

- Check whether security tools with kernel access send content updates outside your normal change process, and use staged rollout settings if they exist.
- Keep BitLocker recovery keys somewhere that does not depend on the devices they unlock.
- Plan for a failure that stops many computers at once, including those used for recovery.

CrowdStrike published these indicators of the criminal activity that followed. They date from July 2024, and it said some of the domains were not serving malicious content at the time:

- Domains, from a longer list: `crowdstrike-bsod[.]com`, `crowdstrikefix[.]com`, `crowdstrike-helpdesk[.]com`, `fix-crowdstrike-bsod[.]com`
- Fake hotfix `crowdstrike-hotfix.zip`, SHA-256: `c44506fe6e1ede5a104008755abf5b6ace51f1a84ad656a2dccc7f2c39c0eca2`
- Remcos command server: `213.5.130[.]58`, port 443 in CrowdStrike's indicator table (its text says 433)

## Sources & References

- [CrowdStrike: External Technical Root Cause Analysis: Channel File 291](https://crowdstrike.com/wp-content/uploads/2024/08/Channel-File-291-Incident-Root-Cause-Analysis-08.06.2024.pdf) — CrowdStrike, 2024-08-06
- [CrowdStrike: Remediation and Guidance Hub: Channel File 291 Incident](https://crowdstrike.com/blog/statement-on-windows-sensor-update) — CrowdStrike, 2024-08-06
- [CrowdStrike: Falcon Sensor Content Issue from July 19, 2024, Likely Used to Target CrowdStrike Customers](https://www.crowdstrike.com/en-us/blog/falcon-sensor-issue-use-to-target-crowdstrike-customers/) — CrowdStrike, 2024-07-26
- [CrowdStrike: Likely eCrime Actor Uses Filenames Capitalizing on July 19, 2024, Falcon Sensor Content Issues in Operation Targeting LATAM-Based CrowdStrike Customers](https://www.crowdstrike.com/en-us/blog/likely-ecrime-actor-capitalizing-on-falcon-sensor-issues/) — CrowdStrike, 2024-07-20
- [CrowdStrike: One Year Later: Reflecting on Building Resilience by Design](https://www.crowdstrike.com/en-us/blog/reflecting-on-building-resilience-by-design/) — CrowdStrike, 2025-07-14
- [Microsoft: Helping our customers through the CrowdStrike outage](https://blogs.microsoft.com/blog/2024/07/20/helping-our-customers-through-the-crowdstrike-outage/) — Microsoft, 2024-07-20
- [Microsoft: KB5042421: CrowdStrike issue impacting Windows endpoints causing an 0x50 or 0x7E error message on a blue screen](https://support.microsoft.com/en-us/help/5042421) — Microsoft, 2026-09-17
- [Microsoft: KB5042429: New recovery tool to help with CrowdStrike issue impacting Windows devices](https://support.microsoft.com/en-us/help/5042429) — Microsoft, 2024-07-22
- [U.S. House of Representatives: House Hearing 118-60030: An Outage Strikes: Assessing the Global Impact of CrowdStrike's Faulty Software Update](https://www.govinfo.gov/content/pkg/CHRG-118hhrg60030/html/CHRG-118hhrg60030.htm) — U.S. House of Representatives, 2024-09-24
- [The Guardian: Slow recovery from IT outage begins as experts warn of future risks](https://uk.finance.yahoo.com/news/banks-airlines-media-outlets-hit-071815572.html) — The Guardian, 2024-07-19
- [NPR: CrowdStrike update glitch disrupts flights and banking around the world](https://www.npr.org/2024/07/19/g-s1-12222/microsoft-outage-banks-airlines-broadcasters) — NPR, 2024-07-19
- [Cybersecurity Dive: CrowdStrike disruption direct losses to reach $5.4B for Fortune 500, study finds](https://www.cybersecuritydive.com/news/crowdstrike-cost-fortune-500-losses-cyber-insurance/722396/) — Cybersecurity Dive, 2024-07-25
- [ThousandEyes: Unpacking the CrowdStrike Update, Azure Outage, & More](https://thousandeyes.com/blog/internet-report-crowdstrike-update-azure-outage) — ThousandEyes, 2024-07-25
- [FOX 5 Atlanta: Delta allowed to proceed with lawsuit against CrowdStrike over outage](https://www.fox5atlanta.com/news/delta-allowed-proceed-lawsuit-against-crowdstrike-over-outage) — FOX 5 Atlanta, 2025-05-20
- [SecurityWeek: Investor Lawsuit Over CrowdStrike Outage Dismissed](https://www.securityweek.com/investor-lawsuit-over-crowdstrike-outage-dismissed/) — SecurityWeek, 2026-01-14
- [JD Supra: Western District Of Texas Dismisses Putative Securities Class Action Against Cybersecurity Company](https://www.jdsupra.com/legalnews/western-district-of-texas-dismisses-4606570/) — JD Supra, 2026-01-21
- [CrowdStrike: Form 10-Q for the quarter ended October 31, 2026](https://ir.crowdstrike.com/static-files/150de1a0-f759-4b2b-8383-cc82d8b1c32f) — CrowdStrike, 2026-11-23
- [Kessler Topaz Meltzer & Check: CrowdStrike Holdings, Inc. (NASDAQ: CRWD) Securities Fraud Class Action](https://www.ktmc.com/new-cases/crowdstrike-holdings-inc/) — Kessler Topaz Meltzer & Check, 2026-12-24
