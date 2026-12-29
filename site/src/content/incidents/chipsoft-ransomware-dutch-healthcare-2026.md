---
eventId: "TP-2026-0041"
title: "ChipSoft Ransomware Attack Disrupts Dutch Healthcare Infrastructure"
date: 2026-04-07
attackType: "Ransomware"
severity: critical
sector: "Healthcare"
geography: "Netherlands"
threatActor: "Embargo (claimed)"
attributionConfidence: A4
reviewStatus: "under_review"
confidenceGrade: C
generatedBy: "dangermouse-bot"
generatedDate: 2026-04-16
cves: []
relatedSlugs:
  - "cegedim-sante-health-breach-2026"
  - "mydr-poland-medical-platform-breach-2026"
  - "carecloud-healthcare-breach-2026"
tags:
  - "ransomware"
  - "healthcare"
  - "netherlands"
  - "patient-records"
  - "data-theft"
  - "embargo"
  - "z-cert"
  - "third-party-risk"
sources:
  - url: "https://informatie.chipsoft.com/chip-soft-informatiepagina-ransomware-incident/"
    publisher: "ChipSoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://informatie.chipsoft.com/chip-soft-informatiepagina-ransomware-incident/veelgestelde-vragen"
    publisher: "ChipSoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://z-cert.nl/actueel/nieuws/ransomware-incident-chipsoft-nieuwe-informatie-17-april"
    publisher: "Z-CERT"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://zoek.officielebekendmakingen.nl/kst-32761-337.html"
    publisher: "Tweede Kamer"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://zoek.officielebekendmakingen.nl/kst-32761-339.html"
    publisher: "Tweede Kamer"
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://dewaagnederland.nl/nieuws/de-forensische-zorgspecialisten/afsluitende-update-chipsoft/"
    publisher: "De Waag"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-07-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nos.nl/l/2609548"
    publisher: "NOS"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/chipsoft-ransomware-attack-disrupts-dutch-hospitals"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.skipr.nl/nieuws/ap-66-meldingen-datalek-na-chipsoft-hack-ook-van-bedrijf-zelf/"
    publisher: "Skipr"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.agconnect.nl/maatschappij/security/gegevens-van-218000-mensen-buitgemaakt-bij-chipsoft-hack"
    publisher: "AG Connect"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nos.nl/artikel/2611703-hackersgroep-dreigde-patientgegevens-van-chipsoft-te-publiceren"
    publisher: "NOS"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nos.nl/artikel/2612332-chipsoft-alle-gestolen-data-van-ransomware-aanval-vernietigd"
    publisher: "NOS"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.lhv.nl/nieuws/cyberincident-bij-chipsoft-dit-weten-we-nu/"
    publisher: "Landelijke Huisartsen Vereniging"
    publisherType: community
    reliability: R2
    publicationDate: "2026-04-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.rdi.nl/actueel/nieuws/2026/07/13/rdi-onderzoekt-beveiligingsmaatregelen-chipsoft-naar-aanleiding-van-ransomware-aanval"
    publisher: "Rijksinspectie Digitale Infrastructuur"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-13"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: possible
    evidence: "ChipSoft and Z-CERT call the event a ransomware attack, but neither says which systems, if any, were encrypted."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "NOS reports that Embargo threatened to publish the stolen data and that ChipSoft confirmed negotiating with the criminals."
---

## Summary

ChipSoft, a Dutch supplier of electronic patient record software, was hit by a ransomware attack on April 7, 2026. NOS and The Record estimate that about 70 percent of Dutch hospitals use its HiX system. ChipSoft shut off its hosted patient portals, mobile apps and data exchange platform as a precaution.

On April 16, ChipSoft confirmed that the attackers had stolen personal data, including medical data, belonging to patients of some Dutch customers. The Dutch government says data was taken from a substantial number of care providers that use ChipSoft's cloud environment: general practitioners, pharmacies, rehabilitation centers, an eye hospital and a forensic care provider. Institutions that run the software themselves, or have another company manage it, were not affected.

A ransomware group called Embargo claimed to hold 100 GB of ChipSoft data and threatened to publish it. On April 28, ChipSoft said the stolen data had been destroyed. It has not said whether it paid. The responsible minister told parliament that complete destruction can never be established with full certainty.

A Dutch regulator opened an investigation in July. No published outcome was found as of December 24, 2026.

## Technical Analysis

**What is known.** ChipSoft, Z-CERT and the government all describe a ransomware attack with data theft. ChipSoft switched off connections to three services: Zorgportaal (patient portals), HiX Mobile and Zorgplatform (data exchange between providers). HiX itself stayed usable for patient care, according to the company.

**What is not public.** ChipSoft has not said how the attackers got in, how long they had access, or which systems were encrypted. Its April 13 answer on the cause was that the investigation still had to show it. No indicators of compromise appear in the sources cited here.

**Scope of the theft.** The line runs between hosting models. Data was taken from customers that use ChipSoft's cloud environment, not from customers with their own or third-party hosting. ChipSoft says institutions that host their patient portal with it were not affected either, and that no patient data from Belgian institutions was stolen.

## Attack Chain

Only the broad order of events is public.

### Stage 1: Intrusion

Attackers gained access to ChipSoft systems by a method that has not been disclosed.

### Stage 2: Data theft

Patient data was taken from the cloud environment ChipSoft runs for part of its customers. Embargo claimed 100 GB of ChipSoft data.

### Stage 3: Ransomware

The attack came to light on April 7. ChipSoft blocked access to systems that might be affected.

### Stage 4: Extortion

Embargo listed ChipSoft on its dark web site with two countdown clocks. The threat was gone by April 23, when ChipSoft confirmed it was negotiating with the criminals.

## Impact Assessment

**Hospitals.** NOS counted 11 hospitals that took their patient portals offline, at least nine of them with closer ties to ChipSoft systems than most. Z-CERT said the problems were mainly logistical and that no critical care process had stopped. Hospitals added staff at service desks and relied more on the telephone. The minister's list of providers whose data was taken includes an eye hospital but no general hospital.

**General practices.** The national GP association, LHV, says a small share of practices use a ChipSoft record system. Skipr reported that dozens were affected, most of them in northern Limburg.

**Patients.** ChipSoft has not published a number. Gijs Roeffen, a security chief at the company Castor, estimated about 218,000 people from public sources, covering more than 15 organizations. That is an outside estimate from April, not an official count.

**Data.** AG Connect lists names, addresses, dates of birth and information on treatments and diagnoses. De Waag, a forensic care provider, said in July that ChipSoft had not specified which data was involved, so it assumes all of its data may have been.

**Breach reports.** By April 16, the Dutch data protection authority had received 66 reports linked to the attack, one of them from ChipSoft. Some hospitals reported only as a precaution, so the figure is not a count of confirmed thefts.

**Recovery.** ChipSoft said on April 24 that most institutions could use Zorgplatform again and that portal connections had been reactivated. By May 12, nearly all institutions had their portals and Zorgplatform connections back. Work on HiX Mobile continued into June.

## Attribution

The link to Embargo rests on the group's own claim, posted on its dark web site and reported by NOS. ChipSoft and Z-CERT refer only to cybercriminals, and the government letters do not name a group. No arrests or government attribution were found.

ChipSoft confirmed negotiations but declined to say whether money changed hands. An ESET analyst told NOS that such threats are often removed after a payment, but that removal can also be part of the talks.

## Timeline

### 2026-04-07 — Attack
ChipSoft is hit by ransomware. Healthcare institutions are advised to cut their VPN connections to the company.

### 2026-04-08 — Services switched off
ChipSoft says Zorgportaal, HiX Mobile and Zorgplatform have been disconnected since this date.

### 2026-04-16 — Data theft confirmed
ChipSoft says patient data, including medical data, was stolen from some Dutch customers.

### 2026-04-21 — Minister informs parliament
A letter lists the types of care provider whose data was taken.

### 2026-04-23 — Extortion reported
NOS reports Embargo's claim and ChipSoft's confirmation of negotiations.

### 2026-04-28 — ChipSoft says data destroyed
The company says its cybersecurity experts confirmed that the destruction was technically sound.

### 2026-05-18 — Minister adds a caution
A second letter says full destruction can never be verified with certainty. Z-CERT keeps watching for the data.

### 2026-07-13 — Regulator opens investigation
The digital infrastructure authority, RDI, announces an inquiry into what happened, the circumstances and the impact. It supervises ChipSoft under the Dutch network and information systems security act, which requires suitable security measures.

### 2026-07-16 — De Waag closes its updates
De Waag says ChipSoft has finished its own investigation and will share no more information.

## Remediation & Mitigation

**For affected care providers.** LHV advised practices to check whether they are on ChipSoft's list, report to the data protection authority, inform patients where there is a risk to them, and document each decision. A practice with its own breach has 72 hours to report it.

**For patients and staff.** Z-CERT warned of more phishing after an incident like this. Treat unexpected messages that mention care, appointments or medical details with caution, even though ChipSoft says the data was destroyed.

**For institutions using HiX Mobile.** ChipSoft's June 17 notice says a new app version supports new HAS Relay certificates, and that institutions connecting through HAS Relay must create new enrollments.

**General measures for suppliers of hosted patient records.** These are common good practice, not findings from the investigation:

- Limit supplier VPN access to named systems, and be able to cut it quickly.
- Keep a tested way to work without portals and electronic referrals.
- Agree in advance how a supplier will report which patients and data fields are affected.

On December 24, 2026, earlier advice to disconnect all ChipSoft VPN links immediately was removed because it dates from the first days of the attack. ChipSoft said on April 17 that systems had been checked with outside experts and Z-CERT and cleared for reconnection.

## Sources & References

- [ChipSoft: Wat is er aan de hand? - ChipSoft Informatiepagina ransomware-incident](https://informatie.chipsoft.com/chip-soft-informatiepagina-ransomware-incident/) — ChipSoft, 2026-06-04
- [ChipSoft: Veelgestelde vragen - ChipSoft Informatiepagina ransomware-incident](https://informatie.chipsoft.com/chip-soft-informatiepagina-ransomware-incident/veelgestelde-vragen) — ChipSoft, 2026-06-17
- [Z-CERT: Ransomware-incident ChipSoft – nieuwe informatie (UPDATE vrijdag 17 april)](https://z-cert.nl/actueel/nieuws/ransomware-incident-chipsoft-nieuwe-informatie-17-april) — Z-CERT, 2026-04-17
- [Tweede Kamer: Hack bij het bedrijf Chipsoft (Kamerstuk 32761, nr. 337)](https://zoek.officielebekendmakingen.nl/kst-32761-337.html) — Tweede Kamer, 2026-04-21
- [Tweede Kamer: Update incident ChipSoft (Kamerstuk 32761, nr. 339)](https://zoek.officielebekendmakingen.nl/kst-32761-339.html) — Tweede Kamer, 2026-05-18
- [De Waag: Afsluitende update ChipSoft](https://dewaagnederland.nl/nieuws/de-forensische-zorgspecialisten/afsluitende-update-chipsoft/) — De Waag, 2026-07-16
- [NOS: Bedrijf dat software levert voor patiëntendossiers aangevallen door hackers](https://nos.nl/l/2609548) — NOS, 2026-04-07
- [The Record: Dutch hospitals face disruptions after ransomware attack on software provider ChipSoft](https://therecord.media/chipsoft-ransomware-attack-disrupts-dutch-hospitals) — The Record, 2026-04-09
- [Skipr: AP: 66 meldingen datalek na ChipSoft-hack, ook van bedrijf zelf](https://www.skipr.nl/nieuws/ap-66-meldingen-datalek-na-chipsoft-hack-ook-van-bedrijf-zelf/) — Skipr, 2026-04-16
- [AG Connect: Gegevens van 218.000 mensen buitgemaakt bij ChipSoft-hack](https://www.agconnect.nl/maatschappij/security/gegevens-van-218000-mensen-buitgemaakt-bij-chipsoft-hack) — AG Connect, 2026-04-22
- [NOS: Hackersgroep dreigde patiëntgegevens van ChipSoft te publiceren](https://nos.nl/artikel/2611703-hackersgroep-dreigde-patientgegevens-van-chipsoft-te-publiceren) — NOS, 2026-04-23
- [NOS: Chipsoft: alle gestolen data van ransomware-aanval vernietigd](https://nos.nl/artikel/2612332-chipsoft-alle-gestolen-data-van-ransomware-aanval-vernietigd) — NOS, 2026-04-28
- [Landelijke Huisartsen Vereniging: Cyberincident bij ChipSoft: lees de laatste update](https://www.lhv.nl/nieuws/cyberincident-bij-chipsoft-dit-weten-we-nu/) — Landelijke Huisartsen Vereniging, 2026-04-29
- [Rijksinspectie Digitale Infrastructuur: RDI onderzoekt beveiligingsmaatregelen ChipSoft naar aanleiding van ransomware-aanval](https://www.rdi.nl/actueel/nieuws/2026/07/13/rdi-onderzoekt-beveiligingsmaatregelen-chipsoft-naar-aanleiding-van-ransomware-aanval) — Rijksinspectie Digitale Infrastructuur, 2026-07-13
