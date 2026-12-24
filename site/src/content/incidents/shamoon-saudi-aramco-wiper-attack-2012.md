---
eventId: TP-2012-0001
title: Shamoon / Saudi Aramco Wiper Attack
date: 2012-08-15
attackType: Sabotage / Wiper
severity: critical
sector: Energy / Oil and Gas
geography: Saudi Arabia, Qatar
threatActor: Cutting Sword of Justice (claimed)
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: A
generatedBy: kernel-k
generatedDate: 2026-04-30
cves: []
relatedSlugs: []
tags:
  - shamoon
  - disttrack
  - saudi-aramco
  - rasgas
  - wiper
  - data-destruction
  - energy-sector
  - cutting-sword-of-justice
sources:
  - url: https://www.spa.gov.sa/1024835
    publisher: Saudi Press Agency
    publisherType: government
    reliability: R1
    publicationDate: "2012-08-27"
    accessDate: "2026-12-24"
    archived: false
  - url: https://content.govdelivery.com/accounts/USDOD/bulletins/571813
    publisher: U.S. Department of Defense
    publisherType: government
    reliability: R1
    publicationDate: "2012-10-11"
    accessDate: "2026-12-24"
    archived: false
  - url: https://attack.mitre.org/software/S0140/
    publisher: MITRE ATT&CK
    publisherType: research
    reliability: R1
    publicationDate: "2024-11-17"
    accessDate: "2026-12-24"
    archived: false
  - url: https://securelist.com/shamoon-the-wiper-further-details-part-ii/57784/
    publisher: Kaspersky
    publisherType: vendor
    reliability: R1
    publicationDate: "2012-09-11"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.cfr.org/cyber-operations/compromise-of-saudi-aramco-and-rasgas
    publisher: Council on Foreign Relations
    publisherType: research
    reliability: R2
    publicationDate: "2012-08-01"
    accessDate: "2026-12-24"
    archived: false
  - url: https://cyberlaw.ccdcoe.org/wiki/Shamoon_%282012%29
    publisher: NATO CCDCOE
    publisherType: research
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.computerworld.com/article/2491501/malware-vulnerabilities/kill-timer-found-in-shamoon-malware-suggests-possible-connection-to-saudi-ar.html
    publisher: Computerworld
    publisherType: media
    reliability: R2
    publicationDate: "2012-08-23"
    accessDate: "2026-12-24"
    archived: false
  - url: https://phys.org/news/2012-09-virus-gulf.pdf
    publisher: Associated Press
    publisherType: media
    reliability: R2
    publicationDate: "2012-09-04"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.mprnews.org/story/2012/10/12/iran-hackers-behind-gulf-oil-cyberattacks-us-says
    publisher: Associated Press
    publisherType: media
    reliability: R2
    publicationDate: "2012-10-12"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1485
    techniqueName: Data Destruction
    tactic: Impact
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK says Shamoon overwrites operating system files with image data."
  - techniqueId: T1561.002
    techniqueName: Disk Structure Wipe
    tactic: Impact
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK says Shamoon overwrites disk structures such as the master boot record."
  - techniqueId: T1021.002
    techniqueName: SMB/Windows Admin Shares
    tactic: Lateral Movement
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK says Shamoon copies itself to other computers through network shares."
  - techniqueId: T1529
    techniqueName: System Shutdown/Reboot
    tactic: Impact
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK says Shamoon restarts the system after wiping."
---

## Summary

On August 15, 2012, a destructive virus hit the office network of Saudi Aramco, Saudi Arabia's state oil company. The company said about 30,000 workstations were affected. The Council on Foreign Relations gives a figure of about 35,000. Oil production continued because the systems that run it were on separate networks.

The malware is known as Shamoon or Disttrack. It overwrites files with part of a picture of a burning U.S. flag and leaves computers unable to start. A group calling itself the Cutting Sword of Justice claimed the attack. Unnamed U.S. intelligence sources blamed Iran.

On August 27, a virus also hit the office computers of RasGas, a gas producer in Qatar.

## Technical Analysis

Kaspersky described three main parts: a program that installs the others, a communication module, and a wiper. The wiper uses a commercial disk driver, Eldos RawDisk, to write directly to the disk. It ran on a trial license key, so the malware first set the computer's clock to a day between August 1 and 20, 2012, to keep the trial valid.

The malware checks for a fixed start time, August 15, 2012 at 08:08 UTC. That matches the start of the Aramco attack given by the group that claimed it, 11:08 a.m. in Saudi Arabia. MITRE ATT&CK says Shamoon copies itself to other computers over network shares and restarts each one after wiping it.

Kaspersky found several mistakes in the code and called its authors skillful amateurs.

At first the link to Aramco was not certain. In September 2012, Kaspersky said it could not definitively confirm that Shamoon was responsible. In October, U.S. Defense Secretary Leon Panetta said publicly that Shamoon had infected Aramco's computers.

## Attack Chain

### Stage 1: Access

How the attackers got in has not been officially explained. A summary by NATO's cyber defense center, drawn from press reports, says an insider with privileged access released the malware.

### Stage 2: Spread and Wiping

The malware spread across the office network and began wiping at the set time.

### Stage 3: Isolation

Aramco cut its systems off from outside access for several days.

### Stage 4: Further Posts

NATO's cyber defense center says the attackers posted Aramco account details online on August 29, including the chief executive's, to show that they still had access.

## Impact Assessment

Saudi Aramco said on August 27 that it had restored its main internal network services and had cleaned the affected workstations and returned them to use. Panetta gave a harsher account. He said that more than 30,000 computers were made useless and had to be replaced.

Exploration and production were not affected. At RasGas, technicians were still repairing office systems more than a week after the attack there, but gas production continued. The Associated Press reported in September 2012 that experts suspected Shamoon at both companies but that evidence was limited.

New versions of Shamoon appeared in 2016 and 2018.

## Attribution

The Cutting Sword of Justice described the attack as retaliation against the Saudi royal family. Nothing public shows who its members were. MITRE ATT&CK describes it as an Iranian group.

In October 2012, a former U.S. official told the Associated Press that U.S. authorities believed Iranian hackers were responsible, probably with support from the government in Tehran. A serving official said a state was behind the attacks but did not name it. Neither offered evidence. Panetta spoke about Iran's cyber activity in the same speech but did not directly blame it for these attacks.

The sources reviewed contain no indictment or formal government attribution for this attack.

## Timeline

### 2012-08-15 — Saudi Aramco Hit

The virus disrupts the office network, and the company disconnects it from outside access.

### 2012-08-27 — Recovery Announced and RasGas Hit

Saudi Aramco says its main network services are working again. A virus strikes RasGas the same day.

### 2012-09-11 — Kaspersky Analysis

Kaspersky publishes details of the wiper and the flag image.

### 2012-10-11 — Panetta Speech

The U.S. defense secretary names Shamoon as the malware used at Aramco.

## Remediation & Mitigation

Saudi Aramco's production kept running because its operating systems were isolated from the office network. Other steps that follow from how Shamoon works:

- Restrict connections between workstations, especially administrative network shares.
- Limit the use of domain administrator accounts, and do not reuse local administrator passwords.
- Keep offline backups and clean system images, and practice rebuilding large numbers of computers at once.
- Alert on unexpected disk drivers, new Windows services, and changes to the system clock.
- Prepare a way to disconnect parts of the network quickly.

## Sources & References

- [Saudi Press Agency: Saudi Aramco Restarts All Main Internal Network Services Impacted By A Malicious Virus](https://www.spa.gov.sa/1024835) — Saudi Press Agency, 2012-08-27
- [U.S. Department of Defense: Remarks by Secretary Panetta on Cybersecurity to the Business Executives for National Security, New York City](https://content.govdelivery.com/accounts/USDOD/bulletins/571813) — U.S. Department of Defense, 2012-10-11
- [MITRE ATT&CK: Shamoon (S0140)](https://attack.mitre.org/software/S0140/) — MITRE ATT&CK, 2024-11-17
- [Kaspersky: Shamoon The Wiper: Further Details (Part II)](https://securelist.com/shamoon-the-wiper-further-details-part-ii/57784/) — Kaspersky, 2012-09-11
- [Council on Foreign Relations: Compromise of Saudi Aramco and RasGas](https://www.cfr.org/cyber-operations/compromise-of-saudi-aramco-and-rasgas) — Council on Foreign Relations, 2012-08-01
- [NATO CCDCOE: Shamoon (2012)](https://cyberlaw.ccdcoe.org/wiki/Shamoon_%282012%29) — NATO CCDCOE, 2026-12-24
- [Computerworld: Kill timer found in Shamoon malware suggests possible connection to Saudi Aramco attack](https://www.computerworld.com/article/2491501/malware-vulnerabilities/kill-timer-found-in-shamoon-malware-suggests-possible-connection-to-saudi-ar.html) — Computerworld, 2012-08-23
- [Associated Press: Virus origin in Gulf computer attacks in question](https://phys.org/news/2012-09-virus-gulf.pdf) — Associated Press, 2012-09-04
- [Associated Press: Iran hackers behind Gulf oil cyberattacks, U.S. says](https://www.mprnews.org/story/2012/10/12/iran-hackers-behind-gulf-oil-cyberattacks-us-says) — Associated Press, 2012-10-12
