---
eventId: "TP-2026-0023"
title: "Die Linke Political Party Hit by Qilin Ransomware"
date: 2026-03-26
attackType: "Ransomware"
severity: high
sector: "Government"
geography: "Germany"
threatActor: "Qilin"
attributionConfidence: A4
reviewStatus: "under_review"
confidenceGrade: C
generatedBy: "dangermouse-bot"
generatedDate: 2026-04-16
cves: []
relatedSlugs:
  - "qilin"
tags:
  - "ransomware"
  - "qilin"
  - "political-party"
  - "germany"
  - "extortion"
  - "democratic-institutions"
mitreMappings:
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "Qilin listed the party on its leak site on April 1, 2026, and threatened to publish data it says it stole, according to Security Affairs. Cybernews describes the threat as conditional on a ransom."
sources:
  - url: "https://www.die-linke.de/start/presse/detail/news/cyberangriff-auf-die-partei-die-linke/"
    publisher: "Die Linke"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/die-linke-german-political-party-confirms-data-stolen-by-qilin-ransomware/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securityaffairs.com/190348/cyber-crime/qilin-ransomware-group-claims-the-hack-of-german-political-party-die-linke.html"
    publisher: "Security Affairs"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cybernews.com/de/sicherheit/qilin-cyberangriff-auf-partei-die-linke/"
    publisher: "Cybernews"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.zdfheute.de/politik/hackergruppe-qilin-nordrhein-westfalen-japan-100.html"
    publisher: "ZDFheute"
    publisherType: media
    reliability: R1
    publicationDate: "2026-10-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.hhs.gov/sites/default/files/qilin-threat-profile-tlpclear.pdf"
    publisher: "HHS"
    publisherType: government
    reliability: R1
    publicationDate: "2024-06-18"
    accessDate: "2026-12-24"
    archived: false
---

## Summary

Die Linke (The Left), a party in the German Bundestag, detected a serious cyberattack on its IT network on March 26, 2026, and disclosed it the next day. The party took parts of its IT infrastructure offline as a precaution and filed a criminal complaint. It said it had indications that the attack was ransomware from the Qilin group.

Qilin added the party to its leak site on April 1 and threatened to publish stolen data. It posted no samples as proof. The party said the attackers appeared to want to publish sensitive internal data and personal information about staff at its headquarters, but that it could not tell whether they had obtained it or how much. It said its membership database was not affected and that no member data was taken.

BleepingComputer's headline says the party confirmed that data was stolen. The party's own statement stops short of that and speaks of a risk. No public confirmation of the amount or content of any stolen data was found in searches on December 24, 2026.

## Technical Analysis

No technical account of the intrusion has been published in the sources cited here. The entry point, the time the attackers spent in the network, the tools they used, and whether any systems were encrypted are all undisclosed. The party described a ransomware attack but did not say that files had been encrypted.

Qilin, also known as Agenda, is a ransomware-as-a-service operation that has been active since 2022, according to a 2024 profile by the U.S. Department of Health and Human Services (HHS). Affiliates carry out attacks with the group's tools in return for a share of the proceeds. HHS says they usually steal data as well as encrypt it, and that they get in through phishing, exposed applications, and remote access services such as Citrix and Remote Desktop Protocol. That describes the group in general. It does not show how Die Linke was attacked.

## Attack Chain

Only three points are documented.

### Stage 1: Network Attack Detected

The party noticed the attack on March 26, 2026. How the attackers got in has not been disclosed.

### Stage 2: Claimed Data Theft

Qilin says it stole data from the party. The party said it could not determine whether the attackers had succeeded in this.

### Stage 3: Extortion Through the Leak Site

Qilin listed the party on April 1 and threatened to release data. Cybernews reported on April 8 that the group had set no deadline and shown no samples.

## Impact Assessment

Parts of the party's IT were offline after the attack, and the party said it was working with the authorities and independent IT experts to restore full operation. No date for full recovery was found.

The people most exposed are staff at the party's headquarters, whose personal information the party named as a likely target. The party said such attacks can be used to intimidate, harass, or discredit those affected. BleepingComputer put the party's membership at about 123,000, with 64 members of the Bundestag, but the party said membership data was not taken.

## Attribution

Qilin claimed the attack, and the party had already named the group in its March 27 statement on the basis of indications it did not describe. The party called Qilin a presumably Russian-speaking cybercrime organization. BleepingComputer reported the party's view that the group's motives are both financial and political. The party also said ransomware attacks can form part of hybrid warfare and that the targeting did not appear to be a coincidence.

That is the party's assessment. No source reviewed presents evidence that a government directed or supported this attack.

In a separate case, ZDF reported on October 7, 2026, that a 28-year-old Russian national suspected of being a leading figure in Qilin had been arrested in Japan in May and extradited to Germany. Investigators in North Rhine-Westphalia are handling the case, which concerns a September 2024 attack on a company in that state. ZDF mentions the attack on Die Linke as background and does not say it is part of the case.

## Timeline

### 2026-03-26 — Attack Detected

Die Linke notices the attack and takes parts of its IT infrastructure offline.

### 2026-03-27 — Public Disclosure

The party publishes a statement by its federal managing director, names Qilin as the suspected group, and says it has filed a criminal complaint.

### 2026-04-01 — Qilin Claim

Qilin adds the party to its leak site without publishing samples.

### 2026-10-07 — Extradition Reported

ZDF reports the extradition from Japan of an alleged leading Qilin member in connection with a different attack.

## Remediation & Mitigation

Current and former staff at the party's headquarters should be alert to messages that use internal details or personal information, and should verify unexpected requests through a known contact.

HHS recommends these general defenses against Qilin:

- Keep offline, password-protected backups that are separated from the network.
- Segment networks and limit administrator rights to what each role needs.
- Use multifactor authentication where possible.
- Patch operating systems, software, and firmware promptly.
- Disable unused remote access and Remote Desktop Protocol ports, and monitor remote access logs.
- Check domain controllers, Active Directory, and scheduled tasks for unrecognized accounts or actions.

On December 24, 2026, a list of stolen document types, an intrusion sequence, and suggestions of state coordination were removed because no source reviewed supports them. A stolen-data volume of 1.5 TB was removed as well. Some secondary websites attribute that figure to Qilin, but none of those checked shows where it came from, and the sources cited here do not give it.

## Sources & References

- [Die Linke: Cyberangriff auf die Partei Die Linke](https://www.die-linke.de/start/presse/detail/news/cyberangriff-auf-die-partei-die-linke/) — Die Linke, 2026-03-27
- [BleepingComputer: Die Linke German political party confirms data stolen by Qilin ransomware](https://www.bleepingcomputer.com/news/security/die-linke-german-political-party-confirms-data-stolen-by-qilin-ransomware/) — BleepingComputer, 2026-04-03
- [Security Affairs: Qilin ransomware group claims the hack of German political party Die Linke](https://securityaffairs.com/190348/cyber-crime/qilin-ransomware-group-claims-the-hack-of-german-political-party-die-linke.html) — Security Affairs, 2026-04-04
- [Cybernews: Qilin-Hacker melden Angriff auf Die Linke und drohen mit Datenleck](https://cybernews.com/de/sicherheit/qilin-cyberangriff-auf-partei-die-linke/) — Cybernews, 2026-04-08
- [ZDFheute: NRW gelingt Erfolg gegen russische Hackergruppe "Qilin"](https://www.zdfheute.de/politik/hackergruppe-qilin-nordrhein-westfalen-japan-100.html) — ZDFheute, 2026-10-07
- [HHS: Qilin, aka Agenda Ransomware (HC3 Threat Profile)](https://www.hhs.gov/sites/default/files/qilin-threat-profile-tlpclear.pdf) — HHS, 2024-06-18
