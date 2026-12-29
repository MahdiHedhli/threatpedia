---
eventId: TP-2010-0001
title: "Stuxnet Attack on Iranian Nuclear Facilities"
date: 2010-06-17
attackType: Sabotage
severity: critical
sector: Energy & Utilities
geography: Iran
threatActor: Unknown (suspected U.S.-Israeli operation)
attributionConfidence: A4
reviewStatus: "under_review"
confidenceGrade: A
generatedBy: dangermouse-bot
generatedDate: 2026-04-16
cves:
  - CVE-2010-2568
  - CVE-2010-2729
  - CVE-2010-2743
  - CVE-2010-3338
relatedSlugs:
  - stuxnet-lnk-shortcut-cve-2010-2568
  - equation-group
tags:
  - sabotage
  - ics
  - scada
  - nuclear
  - iran
  - zero-day
  - worm
  - nation-state
  - olympic-games
  - stuxnet
sources:
  - url: "https://www.cs.umd.edu/class/fall2023/cmsc614/papers/stuxnet-dossier.pdf"
    publisher: "Symantec"
    publisherType: vendor
    reliability: R1
    publicationDate: "2011-02-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nsarchive.gwu.edu/sites/default/files/documents/2700175/Document-88.pdf"
    publisher: "Symantec"
    publisherType: vendor
    reliability: R1
    publicationDate: "2013-02-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://icscsi.org/library/Documents/Cyber_Events/Langner%20-%20To%20Kill%20a%20Centrifuge.pdf"
    publisher: "The Langner Group"
    publisherType: research
    reliability: R1
    publicationDate: "2013-11-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.isis-online.org/uploads/isis-reports/documents/stuxnet_FEP_22Dec2010.pdf"
    publisher: "Institute for Science and International Security"
    publisherType: research
    reliability: R1
    publicationDate: "2010-12-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securelist.com/a-fanny-equation-i-am-your-father-stuxnet/68787"
    publisher: "Kaspersky"
    publisherType: vendor
    reliability: R1
    publicationDate: "2015-02-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://eugene.kaspersky.com/2011/11/02/the-man-who-found-stuxnet-sergey-ulasen-in-the-spotlight/"
    publisher: "Kaspersky"
    publisherType: vendor
    reliability: R2
    publicationDate: "2011-11-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securelist.com/patch-tuesday-march-2015-stuxnet-lnk-0day-fixed/69189/"
    publisher: "Kaspersky"
    publisherType: vendor
    reliability: R2
    publicationDate: "2015-03-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2010-2743"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2010-3338"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.controleng.com/siemens-update-on-stuxnet-virus-simatic-wincc-scada-systems"
    publisher: "Control Engineering"
    publisherType: media
    reliability: R2
    publicationDate: "2010-09-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://csmonitor.com/USA/2010/1130/Stuxnet-Ahmadinejad-admits-cyberweapon-hit-Iran-nuclear-program"
    publisher: "The Christian Science Monitor"
    publisherType: media
    reliability: R2
    publicationDate: "2010-11-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.computerworld.com/article/2727284/report--obama-ordered-stuxnet-attacks-on-iran.html"
    publisher: "Computerworld"
    publisherType: media
    reliability: R2
    publicationDate: "2012-06-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.nbcnews.com/news/amp/wbna47647550"
    publisher: "NBC News"
    publisherType: media
    reliability: R2
    publicationDate: "2012-06-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/dutch-engineer-used-water-pump-to-get-billion-dollar-stuxnet-malware-into-iranian-nuclear-facility-report/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2024-01-10"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1091
    techniqueName: "Replication Through Removable Media"
    tactic: Initial Access
    attack-version: "v19"
    confidence: confirmed
    evidence: "Symantec describes Stuxnet variants that spread on USB drives through crafted shortcut files."
  - techniqueId: T1203
    techniqueName: "Exploitation for Client Execution"
    tactic: Execution
    attack-version: "v19"
    confidence: confirmed
    evidence: "Symantec says the shortcut flaw, CVE-2010-2568, let Stuxnet run when a folder on the drive was viewed."
  - techniqueId: T1210
    techniqueName: "Exploitation of Remote Services"
    tactic: Lateral Movement
    attack-version: "v19"
    confidence: confirmed
    evidence: "Symantec says Stuxnet spread between computers through the Print Spooler flaw fixed by MS10-061 and the Server service flaw fixed by MS08-067."
  - techniqueId: T1068
    techniqueName: "Exploitation for Privilege Escalation"
    tactic: Privilege Escalation
    attack-version: "v19"
    confidence: confirmed
    evidence: "Symantec lists two previously unknown Windows flaws that Stuxnet used to gain higher privileges."
---

## Summary

Stuxnet was a computer worm built to sabotage uranium enrichment at Natanz in Iran. It spread through Windows computers, but its damaging code acted only on certain Siemens industrial controllers. There it interfered with the machines that ran the centrifuges and hid what it was doing. The antivirus company VirusBlokAda reported it on June 17, 2010.

Iran replaced about 1,000 centrifuges at Natanz in late 2009 or early 2010. The Institute for Science and International Security called Stuxnet a reasonable explanation but could not confirm it. In November 2010 Iran's president said that attackers had caused problems for a "limited number" of centrifuges, without naming Stuxnet.

The New York Times reported in 2012 that the United States and Israel were behind the worm, in an operation code-named Olympic Games. The report relied on anonymous sources.

## Technical Analysis

There were two main generations, with different targets inside the plant.

**Stuxnet 0.5.** This is the oldest version known. It spread only by infecting project files for Siemens Step 7, the software used to program the controllers. It targeted S7-417 controllers and closed valves so that pressure would build up in the centrifuges. It recorded 21 seconds of normal readings and replayed them, so operators saw nothing wrong.

**Stuxnet 1.x.** These versions, seen from June 2009, spread more aggressively and attacked rotor speed instead. They looked for S7-315-2 controllers connected to frequency converter drives from two makers. According to Symantec, they set the drives to 1,410 Hz, then 2 Hz, then 1,064 Hz. The last figure is close to the centrifuges' normal speed. They also hid the changed controller code from engineers who looked at it. Industrial security specialist Ralph Langner found that this attack, unlike the earlier one, did not replay recorded readings.

**Windows flaws.** Symantec counted four that were unpatched when Stuxnet used them:

| Flaw | Use |
|---|---|
| CVE-2010-2568, Windows shortcut files | Spreading by USB drive |
| CVE-2010-2729, Print Spooler | Spreading across a network |
| CVE-2010-2743, keyboard layout loading | Higher privileges |
| CVE-2010-3338, Task Scheduler | Higher privileges |

It also used an older flaw, fixed by MS08-067. The [shortcut flaw page](/zero-days/stuxnet-lnk-shortcut-cve-2010-2568/) has patch details and indicators of compromise.

**Stolen certificates.** Its drivers were signed with certificates belonging to Realtek and JMicron. Both were revoked in July 2010.

## Attack Chain

These stages describe Stuxnet 1.x.

### Stage 1: Reach Outside Organizations

Symantec traced about 12,000 infections to five organizations with a presence in Iran, attacked in waves from June 2009 to May 2010. Langner argued that contractors who worked at Natanz were the likely way in, because their laptops and USB drives entered the site.

### Stage 2: Spread

The worm moved by USB drive, across networks, and in Step 7 project files, so it did not need an internet connection.

### Stage 3: Find the Target

It checked each controller's type and the equipment connected to it. If they did not match, it left the controller alone.

### Stage 4: Change the Controller Code

It replaced a Step 7 library with its own version, added code to the controller, and concealed it.

### Stage 5: Disrupt the Centrifuges

Speed changes ran at long intervals. Langner put them at about once a month and argued that the aim was to wear centrifuges out over time, not to destroy them all at once.

## Impact Assessment

**At Natanz.** An International Atomic Energy Agency (IAEA) report of February 18, 2010 showed 11 of 18 cascades in one module disconnected. The institute dated the trouble to between November 2009 and late January 2010. It also discussed other causes, such as manufacturing faults. Langner estimated in 2013 that Stuxnet delayed Iran's program by about two years.

**Elsewhere.** Symantec counted about 100,000 infected computers by September 29, 2010, in more than 155 countries. About 60% were in Iran. Siemens said that month that Stuxnet had been found at 15 industrial plants, about a third of them in Germany.

## Attribution

None of the sources reviewed shows a government claiming responsibility.

- **Press reporting.** The New York Times reported on June 1, 2012 that the operation began under President George W. Bush and was accelerated under President Barack Obama. It said Israel took part. Computerworld and NBC News summarized the report, which relied on anonymous sources.
- **Technical evidence.** Symantec found possible clues in the code but warned against drawing conclusions about who wrote it. Langner said the work required a nation-state's resources.
- **Links to the [Equation Group](/threat-actors/equation-group/).** Kaspersky found that Fanny, a worm from that group, used two of the same exploits before Stuxnet did. It did not say that the same people were behind both.
- **Dutch reporting.** In January 2024 the newspaper de Volkskrant reported that a Dutch engineer recruited by the Netherlands' intelligence service had helped bring the malware into Natanz, possibly on a water pump. Langner disputed that a pump could carry it.

## Timeline

### 2005-11 — Earliest Sign of Activity

The control server domains for Stuxnet 0.5 are registered.

### 2007-11-15 — First Known Sample

A copy of version 0.5 is submitted to a public malware scanning service.

### 2009-06 — Version 1.x Appears

The first known sample does not yet use the shortcut flaw.

### 2010-03 — Shortcut Exploit Added

A new version spreads through USB drives when a user views the folder.

### 2010-06-17 — Reported by VirusBlokAda

Analyst Sergey Ulasen had been investigating crashes and reboots on a customer's computers in Iran.

### 2010-08-02 — Shortcut Flaw Fixed

Microsoft releases MS10-046. Fixes for the other flaws follow.

### 2010-09-30 — Symantec Publishes Its Analysis

The company releases a comprehensive analysis of the worm.

### 2010-11-29 — Iran Acknowledges Centrifuge Problems

President Mahmoud Ahmadinejad says that attackers affected some centrifuges.

### 2012-06-01 — New York Times Report

The newspaper describes a joint U.S. and Israeli operation.

### 2012-06-24 — Built-In End Date

The configuration in Stuxnet 1.x tells it to exit instead of infecting a computer from this day on.

### 2013-02-26 — Version 0.5 Described

Symantec publishes its findings on the older version.

## Remediation & Mitigation

For any old Windows or Siemens system that may still be affected:

1. Install Microsoft's fixes, including the March 2015 update. Kaspersky reported that MS10-046 had not closed every path to the shortcut flaw.
2. Check engineering computers with current antivirus software. In 2010 Siemens offered a tool to find and remove the worm.
3. If its code is found in a controller, restore the plant control system to its original state, as Siemens advised.

As general practice for industrial sites:

- Control USB drives and contractors' laptops, and scan them before use. A network with no internet connection can still be infected.
- Compare controller code with a trusted copy, using a computer that is not part of the plant network.
- Do not rely only on operator screens. Keep an independent way to measure critical values such as speed and pressure.
- Separate engineering computers from office networks and allow only approved programs on them.

Correction, 2026-12-24: until this date the page said that Microsoft fixed the shortcut flaw on July 16, 2010. That was the date of its first advisory, and the fix came on August 2. The page also listed CVE-2010-3888, a record with no technical detail that may duplicate others, in place of CVE-2010-2743.

## Sources & References

- [Symantec: W32.Stuxnet Dossier, Version 1.4](https://www.cs.umd.edu/class/fall2023/cmsc614/papers/stuxnet-dossier.pdf) — Symantec, 2011-02-01
- [Symantec: Stuxnet 0.5: The Missing Link](https://nsarchive.gwu.edu/sites/default/files/documents/2700175/Document-88.pdf) — Symantec, 2013-02-26
- [The Langner Group: To Kill a Centrifuge: A Technical Analysis of What Stuxnet's Creators Tried to Achieve](https://icscsi.org/library/Documents/Cyber_Events/Langner%20-%20To%20Kill%20a%20Centrifuge.pdf) — The Langner Group, 2013-11-01
- [Institute for Science and International Security: Did Stuxnet Take Out 1,000 Centrifuges at the Natanz Enrichment Plant?](https://www.isis-online.org/uploads/isis-reports/documents/stuxnet_FEP_22Dec2010.pdf) — Institute for Science and International Security, 2010-12-22
- [Kaspersky: A Fanny Equation: 'I am your father, Stuxnet'](https://securelist.com/a-fanny-equation-i-am-your-father-stuxnet/68787) — Kaspersky, 2015-02-17
- [Kaspersky: The Man Who Found Stuxnet – Sergey Ulasen in the Spotlight](https://eugene.kaspersky.com/2011/11/02/the-man-who-found-stuxnet-sergey-ulasen-in-the-spotlight/) — Kaspersky, 2011-11-02
- [Kaspersky: Patch Tuesday March 2015 – Stuxnet LNK 0day Fixed](https://securelist.com/patch-tuesday-march-2015-stuxnet-lnk-0day-fixed/69189/) — Kaspersky, 2015-03-11
- [National Vulnerability Database: CVE-2010-2743](https://nvd.nist.gov/vuln/detail/CVE-2010-2743) — National Vulnerability Database, 2026-06-16
- [National Vulnerability Database: CVE-2010-3338](https://nvd.nist.gov/vuln/detail/CVE-2010-3338) — National Vulnerability Database, 2026-06-16
- [Control Engineering: Siemens: Update on Stuxnet virus, Simatic WinCC SCADA systems](https://www.controleng.com/siemens-update-on-stuxnet-virus-simatic-wincc-scada-systems) — Control Engineering, 2010-09-22
- [The Christian Science Monitor: Stuxnet: Ahmadinejad admits cyberweapon hit Iran nuclear program](https://csmonitor.com/USA/2010/1130/Stuxnet-Ahmadinejad-admits-cyberweapon-hit-Iran-nuclear-program) — The Christian Science Monitor, 2010-11-30
- [Computerworld: Report: Obama ordered Stuxnet attacks on Iran](https://www.computerworld.com/article/2727284/report--obama-ordered-stuxnet-attacks-on-iran.html) — Computerworld, 2012-06-01
- [NBC News: Obama, Bush Behind Stuxnet Worm, Report Says](https://www.nbcnews.com/news/amp/wbna47647550) — NBC News, 2012-06-01
- [SecurityWeek: Dutch Engineer Used Water Pump to Get Billion-Dollar Stuxnet Malware Into Iranian Nuclear Facility: Report](https://www.securityweek.com/dutch-engineer-used-water-pump-to-get-billion-dollar-stuxnet-malware-into-iranian-nuclear-facility-report/) — SecurityWeek, 2024-01-10
