---
eventId: TP-2026-0498
title: "Munich Re Group Cyberattacks and Worldwide Online Shutdown (December 2026)"
date: 2026-12-04
attackType: Cyberattack / Service Disruption
severity: high
sector: Insurance and Reinsurance
geography: Germany / Global
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs: []
tags:
  - "munich-re"
  - "ergo"
  - "dkv"
  - "meag"
  - "insurance"
  - "reinsurance"
  - "service-outage"
  - "germany"
sources:
  - url: "https://www.munichre.com/en/company/media-relations/statements/2026/statement-2026-12-07.html"
    publisher: "Munich Re"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.munichre.com/de/unternehmen/media-relations/statements/2026/statement-2026-12-07.html"
    publisher: "Munich Re"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/munich-re-cyber-insurance-offline"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.insurancejournal.com/news/international/2026/12/08/894855.htm"
    publisher: "Insurance Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/cyberattacks-hit-several-munich-re-group-companies/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.reinsurancene.ws/munich-re-cyber-attacks-will-not-impact-jan-renewals-cfo/"
    publisher: "Reinsurance News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.it-finanzmagazin.de/munich-re-cyberangriffe-systeme-neustart-255776/"
    publisher: "IT Finanzmagazin"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.cio.de/article/4257861/nach-hackerangriffen-munich-re-und-toechter-fahren-systeme-weiter-hoch.html"
    publisher: "CIO"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.handelsblatt.com/finanzen/banken-versicherungen/versicherer/versicherung-nach-hackerangriff-internetauftritt-von-ergo-deutschland-bleibt-abgeschaltet/100278052.html"
    publisher: "Handelsblatt"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.reinsurancene.ws/munich-re-attack-shows-that-cyber-risks-extend-to-even-the-most-experienced-underwriters-fitch/"
    publisher: "Reinsurance News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://versicherungswirtschaft-heute.de/unternehmen-und-management/2026-12-23/ergo-wieder-online-signal-iduna-schaltet-ab-vaudoise-gehackt/"
    publisher: "Versicherungswirtschaft-heute"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1005"
    techniqueName: "Data from Local System"
    tactic: "Collection"
    attack-version: "v19"
    confidence: possible
    evidence: "Bloomberg, in Insurance Journal, reported that Munich Re was evaluating whether client data had been accessed. The company has not confirmed any access or theft, and it has published no detail on the attackers' methods."
---

## Summary

Munich Re, a German reinsurer that also sells cyber insurance, said on December 7, 2026 that several companies in its group had been attacked during the previous week. As a precaution it took every internet-facing system offline around the world. The shutdown covered Munich Re itself, the primary insurer ERGO, and the asset manager MEAG.

A staged restart began the same day. Reinsurance operations and MEAG were fully restored by December 15. ERGO customers in Germany waited longer: the websites of ERGO and its health insurance brand DKV were back by December 23, with some digital services still not working.

Munich Re has not said which companies were attacked, how the attackers got in, or whether ransomware was involved. As of mid-December it was not known whether customer data had been taken. Prosecutors and police in Bavaria are investigating, and no attacker has been named.

## Technical Analysis

The company's own statement is short. It refers to several attacks on several group entities, which it says it detected and managed. It gives no entry route, malware name, or list of affected systems.

It is useful to separate the attacks from the outage. The outage was a decision by Munich Re to disconnect its systems. The company has not said that the attackers disrupted or encrypted anything.

Three questions remained open in the sources reviewed as of December 25, 2026:

- whether the attacks were linked to one another or the work of different groups
- whether any client, partner, or employee data was accessed
- which group companies were the original targets

ERGO and MEAG are named as affected by the shutdown. That does not show that they were the companies attacked.

## Attack Chain

### Stage 1: Attacks on group companies

Munich Re detected attacks on several entities in the week before December 7. The method has not been disclosed.

### Stage 2: Precautionary shutdown

All internet-facing systems were taken offline worldwide. A reader told Borns IT-Blog that the ERGO website had been unreachable since midday on Friday, December 4, according to IT Finanzmagazin. Munich Re has not published a time for the shutdown.

### Stage 3: Controlled restart

From December 7, services returned in stages, with the most important business systems first.

## Impact Assessment

### Status by business

| Business | Status | As of |
|---|---|---|
| Reinsurance | Fully restored | December 15 |
| MEAG | Fully restored | December 15 |
| Munich Re Specialty | Most systems restored | December 15 |
| ERGO Group | Most systems restored, but German website, customer portal, and app unavailable | December 15 |
| ERGO and DKV websites in Germany | Back online, with faults in some digital services | December 23 |

### Customers

ERGO said that phone and email kept working and that it continued to process claims. Settlement statements were sent by post while the portal was down. Online sales were restricted, though other sales channels stayed open. On December 11 the ERGO and DKV sites showed only a maintenance notice that did not mention a cyberattack, IT Finanzmagazin reported.

### Data

Handelsblatt reported on December 15 that it was not known whether customer data had left the company, and that Munich Re would comment once its forensic work was finished. No later answer was found in the sources reviewed.

### Business and finances

Chief financial officer Andrew Buchanan said that the shutdown would not affect the January 1 reinsurance renewals, a main contract date for the industry. He also said that it was too early to estimate losses, Reinsurance News reported on December 10. Fitch Ratings said that the incident was unlikely to affect the group's ratings in the near term, while noting that the severity was still unclear.

## Attribution

Unknown. SecurityWeek reported that no group had claimed the attacks by the morning of December 9, and no claim appeared in the later sources reviewed.

The cybercrime center at the Bamberg public prosecutor's office and the Bavarian State Criminal Police Office have opened investigations, according to the news agency dpa. The Record reported that there was no evidence that Munich Re's cyber insurance business was the motive. Munich Re declined to tell the outlet whether it had informed Germany's financial regulator.

## Timeline

### Week before 2026-12-07 — Attacks detected

Munich Re does not give an exact date.

### 2026-12-04 — ERGO website reported offline

This is the earliest dated sign of the shutdown in the sources reviewed, and it comes from a reader's report.

### 2026-12-07 — Public statement and restart

Munich Re confirms the attacks and begins to bring systems back.

### 2026-12-10 — Finance chief gives an update

Buchanan says that numerous applications are back online.

### 2026-12-15 — Core operations restored

Munich Re reports reinsurance and MEAG as fully restored. ERGO's online services in Germany stay down.

### 2026-12-23 — ERGO and DKV websites back

Versicherungswirtschaft-heute reports that the sites are available again and that a few digital services still have problems.

## Remediation & Mitigation

Munich Re says that it is investigating, is in close contact with the authorities, and puts security and care ahead of speed in the restart. It has published no technical indicators.

For ERGO and DKV customers:

- Check that any claim or document sent electronically in early December was received.
- Treat messages about the attack with caution. Contact the insurer through a number or address from your policy documents, not through a link.
- Watch for a notice from the insurer in case the investigation finds that data was taken.

For brokers and business partners, as general guidance:

- Ask for written confirmation of which connections have been checked before restoring data links.
- Replace passwords and keys shared with a partner that has reported an intrusion.

For large groups with shared networks, as general guidance:

- Decide in advance who may order a worldwide disconnection, and rehearse it.
- Rank services by business importance before an incident, so the restart order is already agreed.
- Keep phone, email, and postal workarounds that do not depend on the same systems as the customer portal.

## Sources & References

- [Munich Re: Munich Re Group begins restoring online services](https://www.munichre.com/en/company/media-relations/statements/2026/statement-2026-12-07.html) — Munich Re, 2026-12-07
- [Munich Re: Munich Re Gruppe nimmt Online-Dienste stufenweise wieder in Betrieb](https://www.munichre.com/de/unternehmen/media-relations/statements/2026/statement-2026-12-07.html) — Munich Re, 2026-12-07
- [The Record: Cyber insurance giant Munich Re goes offline worldwide after attacks](https://therecord.media/munich-re-cyber-insurance-offline) — The Record, 2026-12-08
- [Insurance Journal: Munich Re Took Systems Offline Last Week After Cyberattacks](https://www.insurancejournal.com/news/international/2026/12/08/894855.htm) — Insurance Journal, 2026-12-08
- [SecurityWeek: Cyberattacks Hit Several Munich Re Group Companies](https://www.securityweek.com/cyberattacks-hit-several-munich-re-group-companies/) — SecurityWeek, 2026-12-09
- [Reinsurance News: Munich Re cyber attacks will not impact Jan renewals: CFO](https://www.reinsurancene.ws/munich-re-cyber-attacks-will-not-impact-jan-renewals-cfo/) — Reinsurance News, 2026-12-10
- [IT Finanzmagazin: Munich Re fährt Systeme nach Cyberangriffen wieder hoch, ergo.de zeigt weiter nur „Wartungsarbeiten“](https://www.it-finanzmagazin.de/munich-re-cyberangriffe-systeme-neustart-255776/) — IT Finanzmagazin, 2026-12-11
- [CIO: Nach Hackerangriffen: Munich Re und Töchter fahren Systeme weiter hoch](https://www.cio.de/article/4257861/nach-hackerangriffen-munich-re-und-toechter-fahren-systeme-weiter-hoch.html) — CIO, 2026-12-15
- [Handelsblatt: Versicherung: Nach Hackerangriff - Internetauftritt von Ergo Deutschland bleibt abgeschaltet](https://www.handelsblatt.com/finanzen/banken-versicherungen/versicherer/versicherung-nach-hackerangriff-internetauftritt-von-ergo-deutschland-bleibt-abgeschaltet/100278052.html) — Handelsblatt, 2026-12-15
- [Reinsurance News: Munich Re attack shows that cyber risks extend to even the most experienced underwriters: Fitch](https://www.reinsurancene.ws/munich-re-attack-shows-that-cyber-risks-extend-to-even-the-most-experienced-underwriters-fitch/) — Reinsurance News, 2026-12-16
- [Versicherungswirtschaft-heute: Ergo wieder online, Signal Iduna schaltet ab, Vaudoise gehackt](https://versicherungswirtschaft-heute.de/unternehmen-und-management/2026-12-23/ergo-wieder-online-signal-iduna-schaltet-ab-vaudoise-gehackt/) — Versicherungswirtschaft-heute, 2026-12-23
