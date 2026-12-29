---
eventId: TP-2000-0001
title: ILOVEYOU Worm Outbreak
date: 2000-05-04
attackType: Email Worm
severity: high
sector: Cross-Sector
geography: Global
threatActor: Onel de Guzman
attributionConfidence: A1
reviewStatus: draft_ai
confidenceGrade: A
generatedBy: kernel-k
generatedDate: 2026-04-29
cves: []
relatedSlugs:
  - melissa-macro-virus-outbreak-1999
tags:
  - iloveyou
  - love-letter
  - email-worm
  - vbscript
  - microsoft-outlook
  - mirc
  - social-engineering
  - file-overwrite
  - philippines
sources:
  - url: https://www.govinfo.gov/content/pkg/GAOREPORTS-T-AIMD-00-181/html/GAOREPORTS-T-AIMD-00-181.htm
    publisher: U.S. Government Accountability Office
    publisherType: government
    reliability: R1
    publicationDate: "2000-05-18"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.govinfo.gov/content/pkg/GAOREPORTS-T-AIMD-00-171/html/GAOREPORTS-T-AIMD-00-171.htm
    publisher: U.S. Government Accountability Office
    publisherType: government
    reliability: R1
    publicationDate: "2000-05-10"
    accessDate: "2026-12-24"
    archived: false
  - url: https://archives.fbi.gov/archives/news/testimony/cyber-security
    publisher: FBI
    publisherType: government
    reliability: R1
    publicationDate: "2001-08-29"
    accessDate: "2026-12-24"
    archived: false
  - url: https://threats.kaspersky.com/en/threat/LoveLetter
    publisher: Kaspersky
    publisherType: vendor
    reliability: R1
    publicationDate: "2000-05-05"
    accessDate: "2026-12-24"
    archived: false
  - url: https://csrc.nist.gov/csrc/media/publications/shared/documents/itl-bulletin/itlbul2000-06.pdf
    publisher: NIST
    publisherType: government
    reliability: R1
    publicationDate: "2000-06-01"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.computerweekly.com/news/252481937/Revealed-The-man-behind-the-first-major-computer-virus-pandemic
    publisher: Computer Weekly
    publisherType: media
    reliability: R2
    publicationDate: "2020-04-21"
    accessDate: "2026-12-24"
    archived: false
  - url: https://vuls.cert.org/confluence/x/hwDKBQ
    publisher: CERT/CC
    publisherType: research
    reliability: R1
    publicationDate: "2000-05-09"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1566.001
    techniqueName: "Spearphishing Attachment"
    tactic: Initial Access
    attack-version: "v19"
    confidence: confirmed
    evidence: "GAO describes email carrying an attachment named LOVE-LETTER-FOR-YOU.TXT.VBS."
    notes: The mailing was indiscriminate, sent to every address book entry, rather than targeted.
  - techniqueId: T1204.002
    techniqueName: "Malicious File"
    tactic: Execution
    attack-version: "v19"
    confidence: confirmed
    evidence: "GAO states that systems were not affected unless the recipient ran the attached file."
    notes: Infection depended on the recipient opening the attached script.
  - techniqueId: T1059.005
    techniqueName: "Visual Basic"
    tactic: Execution
    attack-version: "v19"
    confidence: confirmed
    evidence: "Kaspersky describes a VBS worm that runs only where Windows Scripting Host is installed."
    notes: The worm was a Visual Basic Script file.
  - techniqueId: T1547.001
    techniqueName: "Registry Run Keys / Startup Folder"
    tactic: Persistence
    attack-version: "v19"
    confidence: confirmed
    evidence: "Kaspersky reports that the worm registered its files under the local machine Run keys."
    notes: The entries restarted the worm at each Windows boot.
  - techniqueId: T1485
    techniqueName: "Data Destruction"
    tactic: Impact
    attack-version: "v19"
    confidence: confirmed
    evidence: "GAO and Kaspersky report that the worm overwrote victims' files with its own code."
    notes: Script and image files were overwritten; MP2 and MP3 originals were hidden instead.
---

## Summary

The ILOVEYOU worm, also called Love Letter and the Love Bug, spread around the world on May 4, 2000. It arrived as an email with the subject line "ILOVEYOU" and an attachment named `LOVE-LETTER-FOR-YOU.TXT.VBS`. Opening the attachment ran a script that mailed the worm to everyone in the victim's Microsoft Outlook address books and overwrote files on the computer.

The U.S. General Accounting Office (GAO, since renamed the Government Accountability Office) told Congress that by 6:00 p.m. that day the CERT Coordination Center had received more than 400 direct reports involving more than 420,000 Internet hosts. By May 8, CERT/CC's own count was more than 500,000 affected systems at more than 650 sites. GAO said the worm hit most U.S. federal agencies as well as large companies, the International Monetary Fund, and the British Parliament.

The FBI traced the worm to the Philippines within 24 hours. Onel de Guzman was charged there in June 2000, but the charges were dropped in August because the country had no computer crime law that fit. In an interview published in April 2020 he admitted that he wrote and released it.

## Technical Analysis

The worm was a Visual Basic Script file. Kaspersky's entry says it ran only on systems with Windows Scripting Host, which came by default with Windows 98 and Windows 2000, and that its mailing routine worked only with Outlook 98 or Outlook 2000. GAO noted that recipients who did not run the attachment were not affected.

Once running, the worm did four things:

- **Mailed itself.** It sent copies to all entries in the victim's Outlook address books. GAO contrasted this with the Melissa virus of 1999, which used only the first 50.
- **Spread through chat.** Where it found the mIRC chat client, it wrote a new `SCRIPT.INI` file that sent the worm to people joining the same channel.
- **Overwrote files.** Copies on shared network drives could infect other people who opened them, according to CERT/CC. Kaspersky reports that `.vbs` and `.vbe` files were replaced with the worm's code. Files of types `.js`, `.jse`, `.css`, `.wsh`, `.sct`, and `.hta` were overwritten and renamed to `.vbs`. JPEG images were overwritten and given an added `.vbs` extension. For MP2 and MP3 files, the worm placed a `.vbs` copy beside each one and hid the original.
- **Tried to steal passwords.** It changed the Internet Explorer start page so that the browser would fetch a password-stealing program, `WIN-BUGSFIX.EXE`, from one of four web addresses.

It also added registry entries so that it restarted with Windows.

## Attack Chain

### Stage 1: Delivery

The victim received an email with the subject "ILOVEYOU," often from someone they knew, because the worm mailed from infected users' address books.

### Stage 2: Execution

The victim opened the attachment, which ran through Windows Scripting Host.

### Stage 3: Spread

The worm mailed itself to all Outlook address book entries and set up mIRC to pass it on to other chat users.

### Stage 4: Damage

It overwrote script and image files, hid music files, and tried to download the password-stealing program. The volume of mail overloaded email systems.

## Impact Assessment

GAO named AT&T, TWA, and Ford Motor Company among the large corporations affected, and listed the International Monetary Fund, the British Parliament, and Belgium's banking system among those hit abroad. GAO testimony of May 10, 2000 said the worm had reportedly penetrated at least 14 U.S. federal agencies, including the Department of Defense, the Social Security Administration, and the Central Intelligence Agency. An FBI official gave the same count in 2001.

There is no reliable total for the damage. GAO said early estimates ran from $100 million to more than $10 billion worldwide, did not say who had made them, and said it had no basis for commenting on the overall loss. A figure of 45 million infected machines in 24 hours is often repeated; the 2020 Computer Weekly report that includes it gives no source. The same report notes that much of the disruption came from organizations cutting off their own networks.

## Attribution

An FBI official testified in August 2001 that the bureau's New York Field Office, with the National Infrastructure Protection Center, traced the worm to the Philippines within 24 hours and worked with the Philippine National Bureau of Investigation to identify the person responsible. Onel de Guzman was charged on June 29, 2000 with fraud, theft, malicious mischief, and violation of the Devices Regulation Act. Philippine judicial authorities dropped the charges in August 2000. The FBI said the prosecution was hampered by the lack of a specific computer crime statute. Nobody was convicted.

In 2000, de Guzman said only that it was possible he had released the worm by accident. In an interview with journalist Geoff White, published by Computer Weekly on April 21, 2020, he said he had created and released it. He described it as a reworked version of an earlier program for stealing dial-up Internet passwords, which he wanted because he could not afford access. He said he had not meant it to spread worldwide and regretted the damage. He also said that he was the only author and that a fellow student who had come under suspicion had nothing to do with it.

## Timeline

### 2000-05-04 — Worm Spreads Worldwide

By 6:00 p.m., the CERT Coordination Center had more than 400 direct reports involving more than 420,000 Internet hosts, according to GAO.

### 2000-05-08 — CERT/CC Updates Its Count

Reports to CERT/CC now covered more than 650 sites and more than 500,000 systems.

### 2000-05-10 and 2000-05-18 — GAO Testifies to Congress

GAO described the effect on federal agencies and called for better alerts and coordination.

### 2000-06-14 — Philippines Approves E-Commerce Act

The act made hacking and spreading viruses crimes, according to the FBI testimony.

### 2000-06-29 — De Guzman Charged

Philippine authorities charged Onel de Guzman under existing laws.

### 2000-08 — Charges Dropped

Philippine judicial authorities dropped the case.

### 2020-04-21 — De Guzman Admits Authorship

Computer Weekly published the interview in which he said he had created and released the worm.

## Remediation & Mitigation

At the time, GAO advised agencies to keep antivirus software current, improve intrusion detection, and train users to be careful with email attachments. CERT/CC recommended disabling Windows Scripting Host where possible and turning off automatic file reception in chat clients. NIST reported in June 2000 that Microsoft had released an Outlook patch to stop worms from mailing themselves to address book contacts.

The same general measures still apply to script-based email threats:

- Block script attachments such as `.vbs`, `.js`, and `.hta` at the mail gateway.
- Disable Windows Script Host and VBScript where they are not needed.
- Show file extensions, so that a name ending in `.TXT.VBS` is not mistaken for a text file.
- Keep offline backups, because overwritten files cannot be recovered by removing the malware.

## Sources & References

- [U.S. Government Accountability Office: Critical Infrastructure Protection: "ILOVEYOU" Computer Virus Highlights Need for Improved Alert and Coordination Capabilities](https://www.govinfo.gov/content/pkg/GAOREPORTS-T-AIMD-00-181/html/GAOREPORTS-T-AIMD-00-181.htm) — U.S. Government Accountability Office, 2000-05-18
- [U.S. Government Accountability Office: Information Security: "ILOVEYOU" Computer Virus Emphasizes Critical Need for Agency and Governmentwide Improvements](https://www.govinfo.gov/content/pkg/GAOREPORTS-T-AIMD-00-171/html/GAOREPORTS-T-AIMD-00-171.htm) — U.S. Government Accountability Office, 2000-05-10
- [FBI: Cyber Security](https://archives.fbi.gov/archives/news/testimony/cyber-security) — FBI, 2001-08-29
- [Kaspersky: LoveLetter](https://threats.kaspersky.com/en/threat/LoveLetter) — Kaspersky, 2000-05-05
- [NIST: Mitigating Emerging Hacker Threats](https://csrc.nist.gov/csrc/media/publications/shared/documents/itl-bulletin/itlbul2000-06.pdf) — NIST, 2000-06-01
- [Computer Weekly: Revealed: The man behind the first major computer virus pandemic](https://www.computerweekly.com/news/252481937/Revealed-The-man-behind-the-first-major-computer-virus-pandemic) — Computer Weekly, 2020-04-21
- [CERT/CC: CERT Advisory CA-2000-04 Love Letter Worm](https://vuls.cert.org/confluence/x/hwDKBQ) — CERT/CC, 2000-05-09
