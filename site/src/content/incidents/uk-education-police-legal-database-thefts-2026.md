---
eventId: "TP-2026-0517"
title: "UK Department for Education and Police National Legal Database Data Thefts"
date: 2026-07-26
attackType: "Data Breach"
severity: high
sector: "Government"
geography: "United Kingdom"
threatActor: "ExfilSquad (claimed)"
attributionConfidence: A4
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs: []
tags:
  - "united-kingdom"
  - "department-for-education"
  - "police-national-legal-database"
  - "exfilsquad"
  - "data-extortion"
  - "contact-data"
  - "microsoft-power-pages"
sources:
  - url: "https://customerhelp.education.gov.uk/hc/en-gb/articles/37603058079122-Data-security-incident-information-Updated-200826-at-14-04"
    publisher: "UK Department for Education"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.pnld.co.uk/article/?id=7ebf3c0e-598e-f111-8077-7ced8d3aa78f"
    publisher: "Police National Legal Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/united-kingdom-ransomware-education"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.itpro.com/security/data-breaches/head-teacher-data-accessed-in-department-for-education-cyber-attack"
    publisher: "ITPro"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/exfilsquad-hackers-leak-info-of-over-100-000-uk-police-officers-staff/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thehackernews.com/2026/08/pnld-breach-exposes-uk-police-and.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ukauthority.com/articles/pnld-breach-widens-to-include-mod-and-home-office"
    publisher: "UKAuthority"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://venarix.com/blog/exfilsquad-targets-misconfigured-microsoft-power-pages-portals"
    publisher: "VenariX"
    publisherType: research
    reliability: R3
    publicationDate: "2026-08-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.cuinfosecurity.com/exfiltration-focused-exfilsquad-starts-leaking-stolen-data-a-32494"
    publisher: "CUInfoSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-10"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "The Record and BleepingComputer report that ExfilSquad demanded a ransom in exchange for not releasing the data. The technique covers extortion over stolen data."
---

## Summary

Contact data held by two British public bodies was stolen in incidents that came to light in July 2026. The Department for Education (DfE) said the theft affected its Customer Help Portal and its portal for the Turing Scheme, a program for study and work placements abroad. The Police National Legal Database (PNLD) said names, organizations, and work email addresses of police officers, criminal justice staff, and partners had been published on the dark web. Some members of the public who had sent questions to the Ask the Police website were also affected.

A new extortion group calling itself ExfilSquad listed both bodies on July 26, 2026. It claimed more than 600,000 records from the DfE and about 135,000 from PNLD. The DfE said its figure counts lines of data and not people. PNLD has not published a number and has not named the group.

Neither body has said how the data was taken. Outside researchers suspect web portals that let anonymous visitors read too much, but that theory has not been confirmed for either case.

## Technical Analysis

The official statements and the claims of the group differ in scope, so they are set apart here.

**What the DfE has said.** The department became aware of the problem after claims appeared over the weekend of July 25 and 26. Only people who had contacted it directly through the two portals are affected, and no other DfE data is involved. The data consists of names and, where a person supplied them, job titles, email addresses, phone numbers, and the business address of an organization. The department says it found the underlying vulnerability and repaired it, without describing it. Both portals were taken offline and have since returned.

**What PNLD has said.** The incident was identified on July 26. PNLD found no evidence that passwords or other security credentials were compromised. UKAuthority notes that this has not been independently confirmed and that one report suggests passwords for the site were also taken. PNLD says it holds no confidential information about victims, witnesses, or offenders. PNLD also hosts Ask the Police, and some names and email addresses of people who had submitted questions there were published.

**What ExfilSquad claims.** The group claimed more than 600,000 pieces of DfE data, and about 135,000 records in 1.9 GB from PNLD. BleepingComputer lists the PNLD claim as 114,000 subscribers and 21,000 Ask the Police users. UKAuthority attributes the same two figures to police sources. PNLD has confirmed neither.

**What researchers infer.** VenariX reviewed samples tied to 11 of the 15 organizations that the group named. It judged them most consistent with public Microsoft Power Pages portals that allowed anonymous reading of tables in Dataverse, the data store behind them. It found no sign of malware, ransomware, or an exploited software flaw. VenariX says this does not prove that every victim was reached in the same way. The Hacker News notes that the idea remains untested for PNLD. ExfilSquad itself said it had used badly configured Dataverse permissions, but that remark concerned Frontier Airlines.

## Attack Chain

### Stage 1: Access to Public Services

An intruder obtained data from two DfE portals and from PNLD. The access route, the start date, and the duration have not been published.

### Stage 2: Data Theft

Contact records were copied. The Record reports that the group did not claim to have encrypted any system.

### Stage 3: Extortion

ExfilSquad listed the organizations on July 26 and demanded payment for not releasing the data.

### Stage 4: Publication

PNLD confirmed by August 2 that its data had been published on the dark web. ITPro, citing The Times, reported on July 30 that DfE data had been released as well.

## Impact Assessment

For the DfE, the 607,000 figure in press reports refers to records. The department said separate sets in the help desk data cannot be linked to each other, and that the risk to individuals is not considered high. ITPro reported that the data covers thousands of head teachers, university staff, and government officials.

For PNLD, the exposed details identify where people in policing and criminal justice work. The National Crime Agency told reporters that limited personal details of a number of its own officers may have been published. According to UKAuthority, police sources also said the data includes staff of the Crown Prosecution Service, the Home Office, and the Ministry of Defence.

Such a list can support targeted phishing and impersonation, even without passwords. Members of the public who wrote to Ask the Police may also receive messages that pretend to come from the police.

## Attribution

ExfilSquad claimed both thefts. The PNLD statement does not name a group, and neither does the DfE information page. The Hacker News stresses that only the group's own listing ties it to PNLD. Sophos, cited by UKAuthority, said samples appeared genuine, which supports the authenticity of the data but does not identify the people behind the name.

The group describes itself as new and says it has no ties to [ShinyHunters](/threat-actors/shinyhunters/). One researcher quoted by CUInfoSecurity sees signs of a link to the loose criminal community known as the Com. Neither statement has been verified.

The National Crime Agency is working on both cases. A regional organized crime unit in North East England has also confirmed an investigation, according to UKAuthority, which cites The Register. Searches on December 25, 2026 found no report of an arrest.

## Timeline

### 2026-07-26 — Incidents Identified

PNLD identifies its incident. The DfE learns of the claims against it during the same weekend. ExfilSquad lists 15 organizations.

### 2026-07-28 — DfE Publishes Information Page

The department opens a public page about the incident on its help site.

### 2026-07-30 — DfE Breach Widely Reported

The Record and ITPro report the DfE's confirmation and its explanation that the count refers to lines of data.

### 2026-08-02 — PNLD Confirms Publication

PNLD publishes a statement on its own data and on Ask the Police.

### 2026-08-04 — Crime Agency Comments

UKAuthority reports the National Crime Agency's statement on its own officers.

### 2026-08-20 — DfE Updates Its Page

The title of the department's information page carries this date. The page later shows November 27, 2026 as its last update, with both portals back online.

## Remediation & Mitigation

Both bodies reported the incidents to the Information Commissioner's Office. PNLD contacted the affected organizations and emailed affected users of Ask the Police. The DfE published an information page and advises people to be careful with unexpected emails, texts, and websites.

People and organizations whose details may be included can take these steps:

- Treat unexpected messages that mention the DfE, the Turing Scheme, PNLD, or Ask the Police with caution, and contact the sender through a known address or number.
- Warn help desks and front-line staff that callers may know correct names, roles, and work addresses.
- Report suspected phishing through the usual internal channel.

Organizations that run Power Pages sites can check for the weakness that VenariX describes, whether or not it applies here:

- Save the current configuration and logs before making changes.
- Turn on the setting that blocks anonymous access to Dataverse data, and remove read, update, and delete rights from the Anonymous Users role.
- Disable the Power Pages Web API and legacy OData feeds for tables that do not need them, and limit the rest to named fields.
- Test from a private browser session without a login.
- Search the logs for bulk reads and high-volume downloads.

## Sources & References

- [UK Department for Education: Data security incident information](https://customerhelp.education.gov.uk/hc/en-gb/articles/37603058079122-Data-security-incident-information-Updated-200826-at-14-04) — UK Department for Education, 2026-11-27
- [Police National Legal Database: IMPORTANT: PNLD Data Breach](https://www.pnld.co.uk/article/?id=7ebf3c0e-598e-f111-8077-7ced8d3aa78f) — Police National Legal Database, 2026-08-02
- [The Record: Cyber extortionists steal data from UK Department for Education](https://therecord.media/united-kingdom-ransomware-education) — The Record, 2026-07-30
- [ITPro: Head teacher data accessed in Department for Education cyber attack](https://www.itpro.com/security/data-breaches/head-teacher-data-accessed-in-department-for-education-cyber-attack) — ITPro, 2026-07-30
- [BleepingComputer: ExfilSquad hackers leak info of over 100,000 UK police officers, staff](https://www.bleepingcomputer.com/news/security/exfilsquad-hackers-leak-info-of-over-100-000-uk-police-officers-staff/) — BleepingComputer, 2026-08-03
- [The Hacker News: PNLD Breach Exposes U.K. Police and Government Contact Details on Dark Web](https://thehackernews.com/2026/08/pnld-breach-exposes-uk-police-and.html) — The Hacker News, 2026-08-03
- [UKAuthority: PNLD breach widens to include MoD and Home Office](https://www.ukauthority.com/articles/pnld-breach-widens-to-include-mod-and-home-office) — UKAuthority, 2026-08-04
- [VenariX: ExfilSquad Targets Misconfigured Microsoft Power Pages Portals](https://venarix.com/blog/exfilsquad-targets-misconfigured-microsoft-power-pages-portals) — VenariX, 2026-08-10
- [CUInfoSecurity: Exfiltration-Focused ExfilSquad Starts Leaking Stolen Data](https://www.cuinfosecurity.com/exfiltration-focused-exfilsquad-starts-leaking-stolen-data-a-32494) — CUInfoSecurity, 2026-08-10
