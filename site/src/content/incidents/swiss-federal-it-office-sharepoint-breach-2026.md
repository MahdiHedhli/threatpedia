---
eventId: "TP-2026-0455"
title: "Swiss Federal IT Office SharePoint Breach (July 2026)"
date: 2026-07-28
attackType: "Data Breach"
severity: "high"
sector: "Government"
geography: "Switzerland"
threatActor: "Unknown"
attributionConfidence: "A6"
reviewStatus: "draft_ai"
confidenceGrade: "B"
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs: []
tags:
  - "switzerland"
  - "foitt"
  - "bit"
  - "federal-administration"
  - "graubunden"
  - "microsoft"
  - "sharepoint-server"
  - "compromised-credentials"
  - "government"
sources:
  - url: "https://www.admin.ch/de/newnsb/1CjmpBBHQaMV82PjKEpcL"
    publisher: "Swiss Federal Council"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.gr.ch/DE/Medien/Mitteilungen/MMStaka/2026/Seiten/20260805010805.aspx"
    publisher: "Canton of Graubünden"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-05"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cert.europa.eu/publications/security-advisories/2026-009/"
    publisher: "CERT-EU"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.swissinfo.ch/eng/various/cyberattack-on-the-federal-office-for-information-technologys-sharepoint-server/91843136"
    publisher: "SWI swissinfo.ch"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/swiss-bit-foitt-hacked-possibly-sharepoint-vulnerabilities"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.inside-it.ch/die-mutmasslichen-einfallsore-fuer-den-angriff-auf-den-bund-20260806"
    publisher: "Inside IT"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-06"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/swiss-government-sharepoint-breach-compromised-200-accounts/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-06"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/from-edge-appliances-to-fileless-windows-residency-plume-castle-deploys-flashhill-bootkit-and-coldstart-memory-only-framework"
    publisher: "Google Threat Intelligence Group"
    publisherType: research
    reliability: R1
    publicationDate: "2026-12-10"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "The federal IT office presumes that the attackers got in through vulnerabilities in its SharePoint servers, which were reachable from the internet. It has not named a flaw."
---

## Summary

Attackers broke into SharePoint servers run by Switzerland's Federal Office of Information Technology, Systems and Telecommunication (FOITT, known in German as BIT). The office noticed irregularities on July 28, 2026, and disclosed the attack on August 4. Login details for about 200 accounts were compromised, including both user accounts and technical accounts.

FOITT said it had found no sign that other data was taken, but its analysis was still running when it said so. It presumes that previously unknown attackers used SharePoint vulnerabilities that Microsoft had published in mid-July. It has not said which one.

One day later the canton of Graubünden reported an attack on one of its own SharePoint servers. It said that first findings showed no stolen data and no compromised accounts.

No official update after August 5 was found in searches on December 25, 2026. The figures here therefore describe the state in early August.

## Technical Analysis

**What was attacked.** The servers were SharePoint systems that FOITT operates for the federal administration and that could be reached from the internet. According to FOITT, confidential information and particularly sensitive personal data may not be stored on the platform. That is a rule for users, not a finding about what the servers actually held.

**How the attackers got in.** FOITT's statement says only that they presumably used the vulnerabilities disclosed in mid-July. The Record noted that the office did not confirm the point of entry.

**No CVE has been tied to this case by an official source.** Press reports list candidates. BleepingComputer pointed to two flaws fixed in July and stressed that it is unclear whether either was used. Inside IT listed five, the same ones that CERT-EU had described as actively exploited in its advisory of July 22:

| Flaw | Type | Fixed |
|---|---|---|
| [CVE-2026-56164](/zero-days/microsoft-sharepoint-server-cve-2026-56164/) | Missing authentication | July 2026; exploited before the fix |
| [CVE-2026-58644](/zero-days/microsoft-sharepoint-server-cve-2026-58644/) | Remote code execution without a login | June 9, 2026; published by Microsoft on July 14 |
| CVE-2026-50522 | Remote code execution | July 2026 |
| [CVE-2026-45659](/zero-days/microsoft-sharepoint-server-cve-2026-45659/) | Remote code execution with an account | May 2026 |
| [CVE-2026-32201](/zero-days/microsoft-sharepoint-server-cve-2026-32201/) | Spoofing | April 2026 |

The table shows which SharePoint flaws were in use by attackers at the time. It is not a list of what was used against FOITT. Two of the five were fixed in July. A third, CVE-2026-58644, was announced in July, the month FOITT refers to, but Microsoft's June updates already contained its fix.

**When the servers were patched.** FOITT says it began installing Microsoft's updates immediately after they were published. The Record places the patching on the day the intrusion was noticed. Neither says when each affected server received its update, so it is not known whether the attackers arrived before or after the fixes were in place.

## Attack Chain

The public record covers only parts of the intrusion.

### Stage 1: Entry

The attackers gained access to FOITT's SharePoint servers, presumably through one or more software flaws. The date of first access has not been published.

### Stage 2: Account Compromise

Login details for about 200 user and technical accounts were compromised. FOITT has not explained how they were obtained or whether anyone used them.

### Stage 3: Discovery and Lockout

Specialists saw irregularities on July 28. Once the suspicion was confirmed, the office blocked outside access to SharePoint from the internet. It identified the affected accounts on July 31 and reset the passwords at once.

## Impact Assessment

| Area | Reported state in early August 2026 |
|---|---|
| Accounts | About 200, both user and technical |
| Other data | No evidence of theft so far; analysis ongoing |
| Access from outside | Blocked for people outside the federal administration until the work was finished |
| Work inside the administration | Staff could still reach documents and use other channels |
| Servers | Being rebuilt as a precaution |

**Why technical accounts matter.** Such accounts are often used by software and services rather than by people, and they can hold broad rights. FOITT has not said what the affected ones could reach.

**Graubünden.** The affected SharePoint environment supports the canton's public website. The canton planned an emergency update for the evening of August 5 and expected the site to be offline for several hours. Its online portal and specialist applications were not affected. The canton noted the similar federal case but did not say that the same attackers were responsible.

## Attribution

Nobody has been identified. FOITT speaks of previously unknown actors, and no ransomware or extortion group had claimed the attack by August 6, according to BleepingComputer.

The timing overlaps with wide exploitation of SharePoint servers by several parties. In December 2026, Google tied use of CVE-2026-56164 in May 2026, before the fix, to a suspected Chinese espionage group that it calls Plume Castle. Google's report does not mention Switzerland, and none of the sources cited here connects that group, or any other, to the Swiss case.

## Timeline

### 2026-07-14 — SharePoint Updates Released

Microsoft publishes its July updates, which fix several SharePoint vulnerabilities. FOITT later says that it started installing them immediately.

### 2026-07-22 — CERT-EU Warning

CERT-EU lists five SharePoint flaws as actively exploited and urges organizations to update, rotate credentials, and check for compromise.

### 2026-07-28 — Attack Detected

FOITT specialists notice irregularities on the SharePoint servers. As soon as the suspicion is confirmed, the office blocks access from the internet. Its statement gives no separate date for that step.

### 2026-07-31 — Compromised Accounts Found

Analysis shows that login details for about 200 accounts are compromised. The passwords are reset.

### 2026-08-04 — Public Disclosure

The federal government publishes a statement. FOITT is working with the Federal Office for Cybersecurity (BACS) and Microsoft.

### 2026-08-05 — Graubünden Reports a Similar Attack

The canton discloses an attack on a SharePoint server and schedules an emergency update.

## Remediation & Mitigation

**What FOITT did:**

- Blocked SharePoint access from the internet and reset the affected passwords.
- Began rebuilding the affected servers as a precaution.
- Reported the case to BACS and to the State Secretariat for Security Policy, as the Information Security Act requires.
- Shared technical indicators with operators of critical infrastructure through a BACS platform. The indicators have not been made public.

**For organizations that run their own SharePoint servers:**

- **Update, then investigate.** CERT-EU advises immediate updates, a compromise assessment, and new credentials for systems that were exposed to the internet.
- **Replace machine keys.** The Record reports that CISA warned of attackers stealing the keys that the web server uses to validate sessions. A stolen key keeps working after a patch, so CISA advised rotating keys and restarting the web server service.
- **Reconsider direct exposure.** CERT-EU recommends rethinking any SharePoint server that faces the internet directly.
- **Include technical accounts.** Reset them along with user accounts, and review where else their credentials are used (general advice).
- **Check the individual flaws.** The linked pages list fixed versions and detection steps, including those for the exploitation of CVE-2026-56164 before a fix existed.

## Sources & References

- [Swiss Federal Council: Cyberangriff auf SharePoint-Server](https://www.admin.ch/de/newnsb/1CjmpBBHQaMV82PjKEpcL) — Swiss Federal Council, 2026-08-04
- [Canton of Graubünden: Cyberangriff auf SharePoint-Server des Kantons](https://www.gr.ch/DE/Medien/Mitteilungen/MMStaka/2026/Seiten/20260805010805.aspx) — Canton of Graubünden, 2026-08-05
- [CERT-EU: Critical Vulnerabilities in Microsoft SharePoint](https://cert.europa.eu/publications/security-advisories/2026-009/) — CERT-EU, 2026-07-22
- [SWI swissinfo.ch: Swiss federal IT office hit by cyberattack](https://www.swissinfo.ch/eng/various/cyberattack-on-the-federal-office-for-information-technologys-sharepoint-server/91843136) — SWI swissinfo.ch, 2026-08-04
- [The Record: Swiss IT agency hacked, 200 accounts compromised, SharePoint vulns suspected](https://therecord.media/swiss-bit-foitt-hacked-possibly-sharepoint-vulnerabilities) — The Record, 2026-08-04
- [Inside IT: Die mutmasslichen Einfallstore für den Angriff auf den Bund](https://www.inside-it.ch/die-mutmasslichen-einfallsore-fuer-den-angriff-auf-den-bund-20260806) — Inside IT, 2026-08-06
- [BleepingComputer: Swiss government SharePoint breach compromised 200 accounts](https://www.bleepingcomputer.com/news/security/swiss-government-sharepoint-breach-compromised-200-accounts/) — BleepingComputer, 2026-08-06
- [Google Threat Intelligence Group: From Edge Appliances to Fileless Windows Residency: PLUME CASTLE Deploys FLASHHILL Bootkit and COLDSTART Memory-Only Framework](https://cloud.google.com/blog/topics/threat-intelligence/from-edge-appliances-to-fileless-windows-residency-plume-castle-deploys-flashhill-bootkit-and-coldstart-memory-only-framework) — Google Threat Intelligence Group, 2026-12-10
