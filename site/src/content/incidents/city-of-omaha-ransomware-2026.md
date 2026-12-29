---
eventId: "TP-2026-0561"
title: "City of Omaha and Douglas County Ransomware Attack"
date: 2026-12-13
attackType: "Ransomware"
severity: high
sector: "Government"
geography: "United States"
threatActor: "INC Ransom (claimed)"
attributionConfidence: A4
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves:
  - "CVE-2026-142748"
relatedSlugs:
  - "nemesiis-iis-aspnet-mass-exploitation-2026"
  - "microsoft-dotnet-framework-cve-2026-142748"
  - "inc-ransom"
  - "foster-city-ransomware-2026"
  - "winona-county-ransomware-2026"
tags:
  - "omaha"
  - "douglas-county"
  - "nebraska"
  - "dotcomm"
  - "ransomware"
  - "inc-ransom"
  - "nemesiis"
  - "local-government"
  - "data-theft"
sources:
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-142748"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://nebraskapublicmedia.org/en/news/news-articles/fbi-investigating-cyberattack-on-omaha-douglas-county-it-systems/"
    publisher: "Nebraska Public Media"
    publisherType: media
    reliability: R1
    publicationDate: "2026-12-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ketv.com/article/omaha-officials-identify-source-of-cyberattack/74736860"
    publisher: "KETV"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://nebraskaexaminer.com/2026/12/22/omaha-and-douglas-county-confirm-data-stolen-and-ransom-demanded-in-criminal-cyberattack"
    publisher: "Nebraska Examiner"
    publisherType: media
    reliability: R1
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.wowt.com/2026/12/22/cyberattack-omaha-douglas-county-was-ransomware-attack-officials-say/"
    publisher: "WOWT"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thereader.com/2026/12/23/ransomware-group-takes-credit-for-cyberattack-on-omaha-city-county-systems/"
    publisher: "The Reader"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/omaha-cyberattack-ransomware-nebraska"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.wowt.com/2026/12/23/report-sources-omaha-douglas-county-ransomware-attack-dark-web-site/"
    publisher: "WOWT"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ketv.com/article/omahadouglas-county-cyberattack-update-whats-back-online-as-of-monday/74761318"
    publisher: "KETV"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.3newsnow.com/central-omaha/ransomware-group-claims-responsibility-for-omaha-cyberattack-demands-payment-deadline"
    publisher: "KMTV 3 News Now"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://breachnews.com/ransomware/inc-ransom-claims-douglas-county-nebraska-omaha-cyberattack/"
    publisher: "BreachNews"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-22"
    accessDate: "2026-12-29"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The chief information officer of the shared technology provider said attackers exploited the NemesIIS flaw in a Microsoft framework to enter the city and county network."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "The mayor and county board chairman confirmed a ransomware attack that took down shared systems. They have not said which systems were encrypted."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "INC Ransom listed Douglas County with a countdown and threatened to publish stolen data unless a ransom is paid. Officials confirmed data theft but not the group."
---

## Summary

A ransomware attack on December 13, 2026, knocked out computer and phone systems used by the City of Omaha and Douglas County, Nebraska. Both rely on the Douglas Omaha Technology Commission (DOTComm), a shared provider that supports 70 city and county entities, including the police and the health department.

On December 17, DOTComm said the attackers had entered through NemesIIS, a Microsoft .NET Framework flaw tracked as CVE-2026-142748. On December 22, Mayor John Ewing Jr. and County Board Chairman Roger Garcia confirmed that ransomware was used and that data was stolen. They did not say what kind of data or whose.

The [INC Ransom](/threat-actors/inc-ransom/) group listed Douglas County on its leak site the same day and started a seven-day countdown that was due to end on December 29. No report of published data was found as of 2026-12-29. Officials have declined to confirm the group's role, citing the criminal investigation.

Emergency calls kept working. As of December 23, public buildings were open but many services remained limited, and there was no date for a full recovery.

## Technical Analysis

### Entry through NemesIIS

DOTComm's chief information officer, Derek Kruse, said the attackers used a critical flaw in a Microsoft framework to reach the network shared by the city and county. The National Vulnerability Database (NVD) records CVE-2026-142748 as a code injection flaw in the .NET Framework that lets an attacker run code over a network without logging in. It is rated 9.8 out of 10.

The dates leave little time for a defender:

- **December 8:** the NVD record is published, on the day Microsoft released its fix.
- **December 9:** the flaw enters the US catalog of known exploited vulnerabilities, with a deadline of December 12 for federal agencies.
- **December 13:** the outage begins in Omaha.

Officials have not said when the attackers first got in, whether the affected server had been updated by then, or how they moved from it to other systems. The flaw is covered in [CVE-2026-142748](/zero-days/microsoft-dotnet-framework-cve-2026-142748/), and the many attacks that used it in [NemesIIS mass exploitation](/campaigns/nemesiis-iis-aspnet-mass-exploitation-2026/).

### A shared provider

One provider served dozens of agencies, so one intrusion reached many of them. The Record reported that the attack took down government internet and phone networks and police department systems.

No malware sample, file extension, ransom note, or network indicator from this attack has been published in the sources reviewed.

## Attack Chain

### Stage 1: Initial access

The attackers exploited NemesIIS to enter the shared network. The date of entry is not public.

### Stage 2: Data theft

Officials say data was stolen. They have not said when, how much, or what kind.

### Stage 3: Ransomware

Systems failed on December 13. Officials later described the event as ransomware, without naming the malware or the systems it hit.

### Stage 4: Extortion

INC Ransom listed Douglas County on December 22 and threatened to publish data if an unspecified ransom was not paid. The Reader found no samples posted as of the morning of December 23. BreachNews, on a page last updated on December 28, also describes a listing with no samples and no stated data volume. It gives the deadline as December 29.

## Impact Assessment

**Emergency services.** Police Chief Todd Schmaderer said on December 15 that 911 was fully operational and that the problems were in supporting systems. Officers wrote reports by hand. The sheriff's office restored most of its systems on December 14, and more of its services returned on December 22.

**Public services.** In the first days, phones at city and county offices were down and the health department closed on December 14 and 15. The state of services as of December 23, according to KETV and WOWT:

| Service | Status |
| --- | --- |
| Public buildings | Open, limited services |
| Police online reports (non-emergency) | Available |
| Property tax payments | Online payment resumed on December 23 |
| Treasurer, assessor, and deeds offices | Open, limited services |
| New vehicle registrations | Unavailable |
| Office voicemail | Unavailable |
| Health department respiratory disease data | Many indicators unavailable |

**Data.** Theft is confirmed, but its scope is not. A forensic review is in progress, and the two governments say they will follow the required disclosure procedures. No count of affected people has been published. Figures of nearly 500,000 in some online reports match the city's population of about 488,000 and should not be read as a victim count.

**Ransom.** Neither the amount nor any payment has been disclosed. Asked whether the city had paid, the mayor's office told WOWT that everything was under investigation.

## Attribution

INC Ransom's claim is the only link to a named group. The Reader reported the listing on December 23. Spokespeople for the mayor and the county declined to confirm it to KMTV in a story published on December 24.

INC is a ransomware service whose affiliates carry out the intrusions, so a listing would not show which people were responsible even if it were accurate. No arrests or charges had been announced in the sources reviewed.

Many separate attackers used NemesIIS in the days after December 8. The entry method therefore does not point to INC or to anyone else. Kruse said the attack was part of a broader wave against government bodies, and the Nebraska Examiner put the number of federal, state, and local targets at more than 80.

## Timeline

### 2026-12-08 — Flaw published
The NVD publishes CVE-2026-142748.

### 2026-12-09 — Exploitation confirmed
The flaw is added to the US catalog of known exploited vulnerabilities.

### 2026-12-13 — Outage begins
DOTComm discovers the attack on a Sunday morning. City and county systems go down.

### 2026-12-15 — Cyberattack confirmed
Officials say a cyberattack caused the outage. The FBI, the Nebraska State Patrol, Omaha police, and the county sheriff are investigating.

### 2026-12-17 — Entry point named
The city and DOTComm say NemesIIS was used.

### 2026-12-22 — Ransomware and theft confirmed
The mayor and the county board chairman confirm both. INC Ransom lists Douglas County.

### 2026-12-23 — Partial recovery
Online property tax payments resume. The county health department's disease reporting and vehicle registration are still affected.

### 2026-12-24 — Claim not confirmed
City and county spokespeople decline to say whether INC Ransom was involved.

## Remediation & Mitigation

DOTComm is restoring systems in stages, with public safety first. No full technical account has been released.

**For residents:**

- Watch official city and county channels for a breach notice. None had been found in the sources reviewed as of December 25.
- Treat calls, texts, or emails about the attack, taxes, or fines with suspicion, and confirm them through a known official number.
- Consider a free credit freeze if you have given either government sensitive identity data.

**For governments and shared providers**, as general practice:

- Install Microsoft's fix for CVE-2026-142748, then check the server for earlier compromise. Replace ASP.NET machine keys as well, because an update does not cancel stolen ones.
- Separate the agencies that share a provider, so that one web server does not open a path to police, health, and tax systems.
- Keep offline backups and test restoring the most urgent services first.
- Keep paper or independent procedures ready for police reports, permits, and payments.
- Monitor for large outbound transfers and new administrator accounts, which can precede encryption.

## Sources & References

- [National Vulnerability Database: CVE-2026-142748](https://nvd.nist.gov/vuln/detail/CVE-2026-142748) — National Vulnerability Database, 2026-12-17
- [Nebraska Public Media: FBI investigating cyberattack on Omaha, Douglas County IT systems](https://nebraskapublicmedia.org/en/news/news-articles/fbi-investigating-cyberattack-on-omaha-douglas-county-it-systems/) — Nebraska Public Media, 2026-12-15
- [KETV: Omaha officials identify source of cyberattack causing metro outages](https://www.ketv.com/article/omaha-officials-identify-source-of-cyberattack/74736860) — KETV, 2026-12-17
- [Nebraska Examiner: Omaha and Douglas County confirm data stolen and ransom demanded in criminal cyberattack](https://nebraskaexaminer.com/2026/12/22/omaha-and-douglas-county-confirm-data-stolen-and-ransom-demanded-in-criminal-cyberattack) — Nebraska Examiner, 2026-12-22
- [WOWT: Cyberattack on Omaha, Douglas County was ransomware attack, officials say](https://www.wowt.com/2026/12/22/cyberattack-omaha-douglas-county-was-ransomware-attack-officials-say/) — WOWT, 2026-12-22
- [The Reader: Ransomware group takes credit for cyberattack on Omaha city, county systems](https://thereader.com/2026/12/23/ransomware-group-takes-credit-for-cyberattack-on-omaha-city-county-systems/) — The Reader, 2026-12-23
- [The Record: City of Omaha confirms ransomware attack as states declare cyber emergencies](https://therecord.media/omaha-cyberattack-ransomware-nebraska) — The Record, 2026-12-23
- [WOWT: Report sources Omaha-Douglas County ransomware attack to dark web site](https://www.wowt.com/2026/12/23/report-sources-omaha-douglas-county-ransomware-attack-dark-web-site/) — WOWT, 2026-12-23
- [KETV: Omaha/Douglas County cyberattack update: What's back online as of Wednesday](https://www.ketv.com/article/omahadouglas-county-cyberattack-update-whats-back-online-as-of-monday/74761318) — KETV, 2026-12-23
- [KMTV 3 News Now: Ransomware group claims responsibility for Omaha cyberattack, demands payment deadline](https://www.3newsnow.com/central-omaha/ransomware-group-claims-responsibility-for-omaha-cyberattack-demands-payment-deadline) — KMTV 3 News Now, 2026-12-24
- [BreachNews: INC Ransom Claims Attack on Douglas County, Nebraska After Confirmed Omaha Cyberattack](https://breachnews.com/ransomware/inc-ransom-claims-douglas-county-nebraska-omaha-cyberattack/) — BreachNews, 2026-12-22
