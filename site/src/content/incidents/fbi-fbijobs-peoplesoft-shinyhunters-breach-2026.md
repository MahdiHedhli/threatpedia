---
eventId: "TP-2026-0383"
title: "FBI Personnel and Applicant Data Theft Through FBIJobs.gov (ShinyHunters, September 2026)"
date: 2026-09-22
attackType: "Data Breach"
severity: critical
sector: "Government"
geography: "United States"
threatActor: "ShinyHunters"
attributionConfidence: A1
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-23
cves:
  - "CVE-2026-35273"
relatedSlugs:
  - "shinyhunters"
  - "oracle-peoplesoft-enterprise-peopletools-cve-2026-35273"
  - "fbi-dcsnet-surveillance-breach-2026"
tags:
  - "fbi"
  - "fbijobs"
  - "shinyhunters"
  - "oracle-peoplesoft"
  - "cve-2026-35273"
  - "data-breach"
  - "personnel-records"
  - "third-party-risk"
  - "government"
sources:
  - url: "https://democrats-judiciary.house.gov/sites/evo-subsites/democrats-judiciary.house.gov/files/evo-media-document/2026-12-09-raskin-to-patel-fbi-re-cyber-breaches.pdf"
    publisher: "House Judiciary Committee Democrats"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-09"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.fbi.gov/video-repository/shinyhunters-arrested-092926.mp4/view"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-28"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.politie.nl/nieuws/2026/september/29/11-verdachte-aangehouden-in-onderzoek-naar-hackersgroep-shinyhunters.html"
    publisher: "Dutch National Police"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-29"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-35273"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-23"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/shinyhunters-renewed-mass-exploitation-campaign-targeting-oracle-peoplesoft"
    publisher: "Google Threat Intelligence Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-25"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/shinyhunters-claims-fbi-hack-data-theft-in-peoplesoft-zero-day-breach/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-22"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.nextgov.com/cybersecurity/2026/10/fbi-removes-accenture-contractor-after-missed-security-patch-led-breach/416441/"
    publisher: "Nextgov/FCW"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-06"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.nextgov.com/cybersecurity/2026/10/fbi-arrests-another-shinyhunters-suspect-after-massive-breach-employee-data/416532/"
    publisher: "Nextgov/FCW"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-09"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/shinyhunters-fbi-breach-exposed-sensitive-data-of-at-least-100-000-people/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-10"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.pbs.org/newshour/politics/fbi-portal-hack-compromised-personal-data-of-at-least-100000-people-lawmaker-says"
    publisher: "Associated Press via PBS News"
    publisherType: media
    reliability: R1
    publicationDate: "2026-12-10"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://tribune.com.pk/story/2631214/hacked-fbi-data-has-sensitive-information-about-employees-intelligence-roles"
    publisher: "Reuters via The Express Tribune"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-24"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.goodmorningamerica.com/news/story/extremely-sensitive-medical-data-fbi-agents-hacked-records-136765245"
    publisher: "ABC News via Good Morning America"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-25"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.nextgov.com/cybersecurity/2026/10/cybersecurity-executive-who-helped-hacking-victims-arrested-federal-extortion-charges/416545/"
    publisher: "Nextgov/FCW"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-10"
    accessDate: "2026-12-23"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The Raskin letter says the hackers breached FBIJobs.gov through a critical vulnerability in software used by the website, and the FBI attributed the intrusion to a security patch that was not applied."
  - techniqueId: "T1491.002"
    techniqueName: "External Defacement"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "BleepingComputer described a screenshot, supplied by ShinyHunters, of the FBI jobs application site replaced with the group's logo and a seizure message."
  - techniqueId: "T1530"
    techniqueName: "Data from Cloud Storage"
    tactic: "Collection"
    attack-version: "v19"
    confidence: possible
    evidence: "ShinyHunters claimed it moved into FBI-managed AWS GovCloud infrastructure where employee and applicant information was stored; the FBI has not confirmed that step."
---

## Summary

In September 2026 the extortion group ShinyHunters broke into the FBI's recruitment portal, FBIJobs.gov, and took personal data on bureau employees and applicants. The group announced the intrusion on September 22 and said it had used an Oracle PeopleSoft flaw. The FBI first said it was looking into claims of unauthorized activity affecting the site. In early October it attributed the breach to a contractor that had not applied a security patch on a platform managed by a third party.

The FBI has told Congress that the personal information of at least 100,000 people was compromised and that the final number will probably be much higher. That figure became public on December 9, 2026, in a letter from Representative Jamie Raskin, the ranking member of the House Judiciary Committee, to FBI Director Kash Patel. According to the letter, the exposed records include personnel files of FBI agents and other officers, and security clearance investigation material on White House personnel, federal judges, and congressional staff.

The FBI has linked the intrusion to ShinyHunters and announced arrests of suspected members in the weeks that followed. The official statements available on December 23, 2026 do not describe a charge that specifically covers the FBI intrusion.

## Technical Analysis

The FBI and ShinyHunters disagree about how the attackers got in.

**The FBI's account.** Brett Leatherman, who leads the FBI's Cyber Division, said a contractor failed to install a patch that had been issued to secure the platform. A person familiar with the matter told Nextgov/FCW that Oracle PeopleSoft was the first point of access and that Oracle's available patches had not been integrated. The same person said Accenture handled software patching for the bureau. The FBI removed the contractor. Accenture said it was proud to support the FBI's mission and would continue to do so.

**The group's account.** ShinyHunters told BleepingComputer it had used a new, unpatched PeopleSoft vulnerability that allows remote code execution. No source reviewed confirms a second PeopleSoft zero-day.

The December letter adds detail that supports the missed-patch explanation. It says Oracle released a warning and a patch in June 2026, and that CISA ordered federal agencies to fix the flaw within three days. The FBI and its contractor took the affected systems offline quickly. About a month later they brought them back on a different software version that was still vulnerable and lacked the patch. The flaw remained open until the FBI found that it had been hacked.

The letter does not print a CVE number, but one of its footnotes cites a report on a PeopleSoft PeopleTools flaw. Its description matches CVE-2026-35273, a missing-authentication flaw in PeopleSoft Enterprise PeopleTools 8.61 and 8.62 rated 9.8. The National Vulnerability Database shows that the flaw entered the CISA Known Exploited Vulnerabilities catalog on June 12, 2026, with a June 15 deadline.

Google offers a possible explanation for the zero-day claim. On September 25 it reported that the cluster it tracks as UNC6240 (ShinyHunters) had resumed mass exploitation of CVE-2026-35273. The attackers had altered their exploit to slip past web application firewall rules at organizations that relied on those rules instead of patching. Google's post does not mention the FBI, and it is not known whether the bureau used such rules.

## Attack Chain

### Stage 1: Entry through the recruitment portal

The attackers exploited a critical vulnerability in software used by FBIJobs.gov. ShinyHunters dated the attack to the night of Monday, September 21, 2026. The FBI has not published an intrusion date.

### Stage 2: Claimed movement into cloud systems

ShinyHunters said it moved from the portal into AWS GovCloud infrastructure managed by the FBI, where employee and applicant data was held. It also claimed to have reached criminal justice, human resources, and medical services. These statements come from the group and have not been confirmed by the FBI.

### Stage 3: Data theft

The group claimed 2 to 3 terabytes of data. It gave reporters a sample of about 5,000 entries. Nextgov/FCW said the sample it received contained names, home addresses, phone numbers, and information about relatives, and identified staff in intelligence and surveillance roles.

### Stage 4: Defacement and pressure

ShinyHunters shared a screenshot of the FBI's job application site bearing its logo and a seizure message. The group said it had also tried to erase traces of its activity from the servers. It described the attack as retaliation for an FBI alert about the group issued in May 2026 and gave the bureau a week to correct or withdraw it. It later said it would not publish the FBI data.

## Impact Assessment

**People affected.** The only official count is the FBI's figure of at least 100,000, relayed by the December letter. The sample of about 5,000 records and the 2 to 3 terabytes are different measures: the first is what reporters were shown, and the second is the group's own claim.

**Type of data.** Home addresses, details of family members, and sensitive assignments create a personal safety risk for FBI staff. Reuters said the 5,000-line spreadsheet it reviewed also listed dates of birth, Social Security numbers, and emergency contacts. It verified details for more than 22 people but could not authenticate the whole file. Clearance investigation files can contain extensive personal history. ABC News, citing the BBC, reported that samples also included results of medical examinations of agents. The FBI has not publicly confirmed that medical data was taken.

**Notification.** When the FBI briefed Congress, weeks after the incident, tens of thousands of affected people had not been told, according to the letter. BleepingComputer asked the FBI in December whether everyone had since been notified and received no answer.

**Future exposure.** Nextgov/FCW noted that the data could still be sold to foreign intelligence services or other buyers despite the group's promise not to publish it.

**Oversight.** Raskin asked Patel to testify before the end of 2026. The FBI replied on X that Raskin may be misinformed and that it is required by law to inform Congress of such incidents.

The letter also covers a separate intrusion into the FBI's National Crime Information Center, reported in November 2026. BleepingComputer found no indication that it is connected to ShinyHunters or to the September breach.

## Attribution

ShinyHunters claimed the breach and supplied data samples. Patel described the group as believed to be responsible for the FBIJobs.gov incident when he announced an arrest on October 9.

Several arrests have been connected to the group, but the public record does not tie each suspect to the FBI intrusion:

- **Netherlands.** Dutch police arrested a 24-year-old man from Amsterdam on September 15, 2026, and announced it on September 29. The FBI called him one of the alleged leaders of ShinyHunters. The arrest came about a week before the group announced the FBI breach, and the Dutch statement does not mention the bureau's systems.
- **Jordan.** Reuters, as cited by Nextgov/FCW, reported on October 3 that a suspected member had been detained and was cooperating with the FBI.
- **United States.** On October 9 Patel announced the arrest of another suspected co-conspirator, without giving a name, location, or charges. The New York Times reported that the person was a Canadian man detained in Pennsylvania. Nextgov/FCW separately reported that a cybersecurity executive had appeared in federal court in Philadelphia on two extortion-related charges and was to be transferred to the Eastern District of Texas. The complaint was sealed, and any role in the FBI intrusion had not been publicly established.

All of these people are suspects and have not been convicted in connection with the breach.

## Timeline

### 2026-06-10 — Oracle issues an emergency alert

Oracle publishes an out-of-band security alert for CVE-2026-35273, which ShinyHunters had already been exploiting against other organizations.

### 2026-06-12 — Flaw added to the federal exploited list

CISA adds CVE-2026-35273 to its catalog and sets a June 15 deadline. The FBI and its contractor take the affected systems offline in June, then restore them about a month later without the fix.

### 2026-09-15 — Arrest in the Netherlands

Dutch police arrest a suspected ShinyHunters member. The arrest is made public two weeks later.

### 2026-09-21 — Intrusion date given by the group

ShinyHunters says it used its PeopleSoft exploit against the FBI on Monday night.

### 2026-09-22 — Breach claim becomes public

The group claims 2 to 3 terabytes of FBI data. The FBI says it is aware of the claims and investigating.

### 2026-09-25 — Google warns of renewed exploitation

Google reports a new wave of PeopleSoft attacks by the same group and urges organizations to patch.

### 2026-10-06 — FBI cites a missed patch

Nextgov/FCW publishes Leatherman's statement that a contractor failed to apply a security patch and has been removed.

### 2026-10-09 — FBI announces another arrest

Patel says agents have arrested another suspected co-conspirator of the group.

### 2026-12-09 — Minimum number of victims disclosed

Raskin's letter reveals the FBI's report to Congress that at least 100,000 people were affected.

## Remediation & Mitigation

The FBI said it removed the contractor and took steps to limit the risk to its workforce. It has not published technical guidance specific to this breach.

For organizations that run PeopleSoft, Google's recommendations for CVE-2026-35273 include:

- Install Oracle's fix. Web application firewall rules do not replace it.
- Disable the Environment Management Hub service, or remove its application in single-server deployments.
- Search web server logs for requests to the hub path, including percent-encoded variants, and check the application directories for unexpected script files.
- Treat any server with a web shell as compromised, and rotate database, integration, and reachable cloud credentials.

The sequence in the December letter points to two further checks. Before a system returns to service after an emergency shutdown, confirm that the exact version being restored contains the fix. Where a contractor handles patching, verify its work independently instead of relying on a report that the work is complete.

People who applied to or worked for the FBI can reduce risk by freezing their credit and by treating unexpected calls or messages that cite application, clearance, or family details as suspicious.

## Sources & References

- [House Judiciary Committee Democrats: Letter from Ranking Member Raskin to FBI Director Patel on Cyber Breaches](https://democrats-judiciary.house.gov/sites/evo-subsites/democrats-judiciary.house.gov/files/evo-media-document/2026-12-09-raskin-to-patel-fbi-re-cyber-breaches.pdf) — House Judiciary Committee Democrats, 2026-12-09
- [FBI: FBI Announces ShinyHunters Arrest](https://www.fbi.gov/video-repository/shinyhunters-arrested-092926.mp4/view) — FBI, 2026-09-28
- [Dutch National Police: Verdachte aangehouden in onderzoek naar hackersgroep ShinyHunters](https://www.politie.nl/nieuws/2026/september/29/11-verdachte-aangehouden-in-onderzoek-naar-hackersgroep-shinyhunters.html) — Dutch National Police, 2026-09-29
- [National Vulnerability Database: CVE-2026-35273](https://nvd.nist.gov/vuln/detail/CVE-2026-35273) — National Vulnerability Database, 2026-07-23
- [Google Threat Intelligence Group: ShinyHunters Renewed Mass Exploitation Campaign Targeting Oracle PeopleSoft](https://cloud.google.com/blog/topics/threat-intelligence/shinyhunters-renewed-mass-exploitation-campaign-targeting-oracle-peoplesoft) — Google Threat Intelligence Group, 2026-09-25
- [BleepingComputer: ShinyHunters Claims FBI Hack, Data Theft in PeopleSoft Zero-Day Breach](https://www.bleepingcomputer.com/news/security/shinyhunters-claims-fbi-hack-data-theft-in-peoplesoft-zero-day-breach/) — BleepingComputer, 2026-09-22
- [Nextgov/FCW: FBI Removes Accenture Contractor After Missed Security Patch Led to Breach](https://www.nextgov.com/cybersecurity/2026/10/fbi-removes-accenture-contractor-after-missed-security-patch-led-breach/416441/) — Nextgov/FCW, 2026-10-06
- [Nextgov/FCW: FBI Arrests Another ShinyHunters Suspect After Massive Breach of Employee Data](https://www.nextgov.com/cybersecurity/2026/10/fbi-arrests-another-shinyhunters-suspect-after-massive-breach-employee-data/416532/) — Nextgov/FCW, 2026-10-09
- [BleepingComputer: ShinyHunters FBI Breach Exposed Sensitive Data of at Least 100,000 People](https://www.bleepingcomputer.com/news/security/shinyhunters-fbi-breach-exposed-sensitive-data-of-at-least-100-000-people/) — BleepingComputer, 2026-12-10
- [Associated Press via PBS News: FBI Portal Hack Compromised Personal Data of at Least 100,000 People, Lawmaker Says](https://www.pbs.org/newshour/politics/fbi-portal-hack-compromised-personal-data-of-at-least-100000-people-lawmaker-says) — Associated Press via PBS News, 2026-12-10
- [Reuters via The Express Tribune: Hacked FBI Data Has Sensitive Information About Employees' Intelligence Roles](https://tribune.com.pk/story/2631214/hacked-fbi-data-has-sensitive-information-about-employees-intelligence-roles) — Reuters via The Express Tribune, 2026-09-24
- [ABC News via Good Morning America: 'Extremely Sensitive Medical Data' for FBI Agents Among Hacked Records: Report](https://www.goodmorningamerica.com/news/story/extremely-sensitive-medical-data-fbi-agents-hacked-records-136765245) — ABC News via Good Morning America, 2026-09-25
- [Nextgov/FCW: Cybersecurity Executive Who Helped Hacking Victims Arrested on Federal Extortion Charges](https://www.nextgov.com/cybersecurity/2026/10/cybersecurity-executive-who-helped-hacking-victims-arrested-federal-extortion-charges/416545/) — Nextgov/FCW, 2026-10-10
