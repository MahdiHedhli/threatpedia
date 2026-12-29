---
eventId: TP-2026-0043
title: University of Mississippi Medical Center Medusa Ransomware Attack
date: 2026-02-19
attackType: ransomware
severity: critical
sector: Healthcare
geography: United States (Mississippi)
threatActor: Medusa (claimed)
attributionConfidence: A4
reviewStatus: under_review
confidenceGrade: C
generatedBy: kernel-k
generatedDate: 2026-04-29
cves: []
relatedSlugs:
  - "medusa"
  - "passaic-county-medusa-ransomware-2026"
  - "cegedim-sante-health-breach-2026"
  - "conduent-data-breach-2026"
  - "chipsoft-ransomware-dutch-healthcare-2026"
tags:
  - "ransomware"
  - "medusa"
  - "healthcare"
  - "mississippi"
  - "clinic-shutdown"
  - "epic-ehr"
  - "data-breach"
sources:
  - url: "https://www.umc.edu/Information-Security-Privacy/notices/Notification-of-Data-Security-Incident.html"
    publisher: "University of Mississippi Medical Center"
    publisherType: community
    reliability: R1
    publicationDate: "2026-11-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://umc.edu/news/VCNotes/2026/February/20.html"
    publisher: "University of Mississippi Medical Center"
    publisherType: community
    reliability: R1
    publicationDate: "2026-02-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://umc.edu/news/VCNotes/2026/February/27.html"
    publisher: "University of Mississippi Medical Center"
    publisherType: community
    reliability: R1
    publicationDate: "2026-02-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.hipaajournal.com/data-breaches-hca-healthcare-blossom-health/"
    publisher: "The HIPAA Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/medusa-ransomware-mississippi-cyber"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.wlbt.com/2026/05/22/ummc-may-have-violated-federal-privacy-law-after-ransomware-attack/"
    publisher: "WLBT"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.healthcaredive.com/news/UMMC-closes-clinics-amid-ransomware-attack/883469/"
    publisher: "Healthcare Dive"
    publisherType: media
    reliability: R2
    publicationDate: "2026-02-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.mississippifreepress.org/university-of-mississippi-medical-center-hit-by-ransomware-attack-closes-clinics/"
    publisher: "Mississippi Free Press"
    publisherType: media
    reliability: R2
    publicationDate: "2026-02-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2026/04/06/storm-1175-focuses-gaze-on-vulnerable-web-facing-assets-in-high-tempo-medusa-ransomware-operations/"
    publisher: "Microsoft Threat Intelligence"
    publisherType: research
    reliability: R1
    publicationDate: "2026-04-06"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    notes: "UMMC confirmed a ransomware attack that left its electronic health record and phone systems out of operation. It has not described the malware."
---

## Summary

On February 19, 2026, the University of Mississippi Medical Center (UMMC) was hit by a ransomware attack. Its electronic health record and phone systems stopped working, and UMMC shut down its network to limit the damage. It closed clinics across Mississippi and canceled elective procedures. Hospitals and emergency departments stayed open and worked on paper. Clinics reopened on March 2.

In March, the Medusa ransomware group claimed the attack and demanded $800,000. UMMC has not confirmed who was responsible.

**Patient data was involved.** UMMC says someone may have accessed or taken data from its systems between February 11 and February 19. It began mailing letters to affected people on November 2, more than eight months after the attack. The federal breach portal lists 912,898 people, according to The HIPAA Journal. UMMC says it has no evidence that the data has been misused.

## Technical Analysis

UMMC has not said how the attackers got in or which malware they used. Its November notice puts the first possible access on February 11, eight days before the attack was discovered.

UMMC's vice chancellor, LouAnn Woodward, confirmed on February 20 that it was a ransomware attack and that the health record and phone systems were down. All systems were taken offline for testing. The Mississippi Free Press reported that the attack also affected Mississippi MED-COM, the network that coordinates hospital transfers in the state. The FBI joined the response.

## Attack Chain

### Stage 1: Access

The attackers gained access by a route that UMMC has not disclosed. The period of possible access starts on February 11.

### Stage 2: Possible Data Theft

UMMC says data on the affected systems may have been accessed or acquired between February 11 and February 19.

### Stage 3: Ransomware

The ransomware attack was discovered on February 19. UMMC shut down its network and connected systems.

### Stage 4: Extortion

Woodward said in February that the attackers had contacted UMMC. In March, Medusa claimed the attack and threatened to publish stolen data by March 20 unless it was paid $800,000.

## Impact Assessment

UMMC runs more than 30 clinics. Healthcare Dive reported that all of them closed except one dialysis clinic. The Record reported that the outage lasted nine days. The Mississippi Free Press reported that chemotherapy was among the services canceled. Woodward said that patients whose treatment could not wait, including people on chemotherapy, were a particular concern.

UMMC says the affected systems held the following kinds of information. Not every item applies to every person.

- Names and dates of birth
- Social Security, driver's license, passport, and military or other federal ID numbers
- Diagnoses, medications, lab results, and other medical information, including record numbers
- Health insurance details
- Payment card and financial account numbers
- Usernames and passwords
- Employment information

The timing of the notices has been questioned. In May, WLBT reported that UMMC had no records showing that it had told the federal government or patients within the 60 days that federal health privacy rules allow. UMMC said then that it was still analyzing what data had been accessed. It says it confirmed on October 20 that personal and health information was involved.

The HIPAA Journal reported that no ransom was paid.

## Attribution

Medusa claimed the attack in March 2026. UMMC called the event a ransomware attack and declined to comment on the group's demand. The sources cited here contain no official statement naming the attacker, so the link to Medusa rests on the group's own claim.

## Timeline

### 2026-02-11 — Start of Possible Access

UMMC later gives this as the earliest date on which its systems may have been accessed.

### 2026-02-19 — Attack Discovered

UMMC shuts down its network, closes clinics, and cancels elective procedures.

### 2026-02-20 — Ransomware Confirmed

Woodward confirms that it was a ransomware attack.

### 2026-02-27 — Recovery Underway

UMMC says clinics have begun seeing patients with urgent needs and that it hopes to return partly to normal schedules the following Monday.

### 2026-03-02 — Clinics Reopen

UMMC reopens its clinics.

### 2026-03-17 — Medusa Claim Reported

The Record reports Medusa's claim, its $800,000 demand, and its March 20 deadline.

### 2026-10-20 — Personal Data Confirmed

UMMC determines that the affected systems contained personal or health information.

### 2026-11-02 — Letters Sent

UMMC begins notifying affected people. The breach is later listed on the federal portal with 912,898 people affected.

## Remediation & Mitigation

For patients and staff who receive a letter:

- Use the free credit monitoring if UMMC offers it. It is available to people whose Social Security numbers were affected.
- Watch bank, card, and health insurance statements for activity you do not recognize.
- Change any password that you used with UMMC and also use elsewhere.

For healthcare organizations, UMMC's experience shows the value of practicing work on paper before it is needed. Microsoft's advice on defending against Medusa ransomware, published in April 2026, does not mention UMMC. It includes these steps:

- Find and protect systems that face the internet, for example behind a VPN or a web application firewall.
- Require multi-factor authentication on approved remote management tools.
- Turn on tamper protection so that attackers cannot disable security software.
- Block the theft of credentials from Windows memory.

Correction, 2026-12-24: this page used to say that no theft of data had been confirmed. UMMC has since said that personal and health information was involved.

## Sources & References

- [University of Mississippi Medical Center: Notification of Data Security Incident](https://www.umc.edu/Information-Security-Privacy/notices/Notification-of-Data-Security-Incident.html) — University of Mississippi Medical Center, 2026-11-02
- [University of Mississippi Medical Center: We Press On](https://umc.edu/news/VCNotes/2026/February/20.html) — University of Mississippi Medical Center, 2026-02-20
- [University of Mississippi Medical Center: #UMMCStrong, Always](https://umc.edu/news/VCNotes/2026/February/27.html) — University of Mississippi Medical Center, 2026-02-27
- [The HIPAA Journal: Data Breaches Announced by HCA Healthcare; Blossom Health](https://www.hipaajournal.com/data-breaches-hca-healthcare-blossom-health/) — The HIPAA Journal, 2026-11-04
- [The Record: Medusa ransomware gang claims attacks on prominent Mississippi hospital, New Jersey county](https://therecord.media/medusa-ransomware-mississippi-cyber) — The Record, 2026-03-17
- [WLBT: UMMC may have violated federal privacy law after ransomware attack](https://www.wlbt.com/2026/05/22/ummc-may-have-violated-federal-privacy-law-after-ransomware-attack/) — WLBT, 2026-05-22
- [Healthcare Dive: UMMC reopens clinics following ransomware attack](https://www.healthcaredive.com/news/UMMC-closes-clinics-amid-ransomware-attack/883469/) — Healthcare Dive, 2026-02-20
- [Mississippi Free Press: Surgeries Canceled, Clinics Closed After University of Mississippi Medical Center Hit by Ransomware Attack](https://www.mississippifreepress.org/university-of-mississippi-medical-center-hit-by-ransomware-attack-closes-clinics/) — Mississippi Free Press, 2026-02-19
- [Microsoft Threat Intelligence: Storm-1175 focuses gaze on vulnerable web-facing assets in high-tempo Medusa ransomware operations](https://www.microsoft.com/en-us/security/blog/2026/04/06/storm-1175-focuses-gaze-on-vulnerable-web-facing-assets-in-high-tempo-medusa-ransomware-operations/) — Microsoft Threat Intelligence, 2026-04-06
