---
eventId: TP-2026-0334
title: Dutch Police and NCSC Take Botnet of 17 Million Devices Offline
date: 2026-05-28
attackType: Botnet
severity: high
sector: Cybercrime infrastructure / Proxy services
geography: Netherlands / Global
threatActor: Unknown
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: dangermouse-bot
generatedDate: 2026-06-11
cves: []
relatedSlugs: []
tags:
  - botnet
  - residential-proxy
  - proxylib
  - asocks
  - ncsc
  - police
  - botnet-infrastructure
sources:
  - url: https://www.politie.nl/nieuws/2026/mei/28/06-politie-en-ncsc-halen-groot-botnetwerk-offline.html
    publisher: Dutch National Police
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-28"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.ncsc.nl/nieuws/gezamenlijke-actie-politie-en-ncsc-legt-groot-botnetwerk-plat
    publisher: National Cyber Security Centre Netherlands
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-28"
    accessDate: "2026-12-24"
    archived: false
  - url: https://risky.biz/risky-bulletin-dutch-police-take-down-giant-botnet-of-17-million-devices
    publisher: Risky Business
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-29"
    accessDate: "2026-12-24"
    archived: false
  - url: https://nltimes.nl/2026/05/28/ncsc-dutch-police-disrupt-global-botnet-controlled-via-netherlands-based-servers
    publisher: NL Times
    publisherType: media
    reliability: R3
    publicationDate: "2026-05-28"
    accessDate: "2026-12-24"
    archived: false
  - url: https://thehackernews.com/2026/05/dutch-authorities-dismantle-botnet.html
    publisher: The Hacker News
    publisherType: media
    reliability: R3
    publicationDate: "2026-05-31"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.humansecurity.com/learn/blog/satori-threat-intelligence-alert-proxylib-and-lumiapps-transform-mobile-devices-into-proxy-nodes
    publisher: Human Security
    publisherType: research
    reliability: R2
    publicationDate: "2024-03-26"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1584.005
    techniqueName: Botnet
    tactic: Resource Development
    attack-version: "v19"
    confidence: probable
    evidence: Dutch police and the NCSC said at least 17 million infected computers, tablets, and smartphones formed a botnet used to carry out cyberattacks.
---

## Summary

On May 28, 2026, Dutch police and the Netherlands' National Cyber Security Centre (NCSC) announced that they had taken a botnet of at least 17 million infected devices offline. The devices included computers, tablets, and smartphones. The network was run from 200 servers located in the Netherlands.

Neither agency named the botnet, its operators, or the hosting provider. NL Times reported that it belonged to Asocks, a seller of residential proxy access. The authorities have not confirmed that.

## Technical Analysis

A security researcher reported the network to the NCSC, which passed the case to the police, and the two agencies investigated together. Police seized several of the servers at a hosting provider for examination. The provider then took the botnet offline because it was being used for criminal purposes.

The agencies said the botnet was used for cyberattacks and explained the case in the context of residential proxies, which route traffic through consumer devices. They published no malware names, infection method, indicators, or list of attacks. Risky Business reported that the botnet had been used for spam, phishing, and distributed denial-of-service attacks.

The possible link to Asocks rests on press reports. Risky Business noted a related older finding: in March 2024, Human Security described PROXYLIB, code found in 28 apps on Google Play that turned phones into proxy nodes without their owners' knowledge, and said it had evidence connecting PROXYLIB to Asocks. Google removed those apps. Nothing the agencies published says that PROXYLIB was used to build the 2026 botnet.

## Attack Chain

### Stage 1: Device Infection

Consumer devices were infected. The agencies did not say how.

### Stage 2: Central Control

Operators ran the network from 200 servers hosted in the Netherlands.

### Stage 3: Takedown

Police seized some of the servers, and the hosting provider took the botnet offline.

## Impact Assessment

Police and the NCSC put the network at 17 million devices or more worldwide. No country breakdown, victim count for the attacks, or financial loss was published.

Risky Business wrote on May 29, 2026, that the Asocks website was still online and that it was unclear whether parts of the botnet had survived. Taking the servers down does not remove malware from infected devices.

## Attribution

No operator has been named, and the police statement mentions no arrests. The Asocks link comes from NL Times and is repeated by other outlets on that basis. A search on December 24, 2026, found no official confirmation of it.

## Timeline

### 2024-03-26 — Human Security Describes PROXYLIB

The company reports 28 related apps and evidence of a link to Asocks.

### 2026-05-28 — Takedown Announced

Dutch police and the NCSC publish matching statements. The date of the seizure itself was not given.

## Remediation & Mitigation

The two agencies published the same general advice for owners of computers, phones, routers, and smart devices:

- Keep operating systems, routers, and apps up to date.
- Know which smart devices are on the network and check regularly which devices are connected.
- Install software only from trusted sources, and avoid suspicious links and attachments.
- Use strong, unique passwords with two-factor authentication, and change default passwords on routers and smart devices.
- Secure Wi-Fi with WPA2 or WPA3, and run security software.

## Sources & References

- [Dutch National Police: Politie en NCSC halen groot botnetwerk offline](https://www.politie.nl/nieuws/2026/mei/28/06-politie-en-ncsc-halen-groot-botnetwerk-offline.html) — Dutch National Police, 2026-05-28
- [National Cyber Security Centre Netherlands: Gezamenlijke actie politie en NCSC legt groot botnetwerk plat](https://www.ncsc.nl/nieuws/gezamenlijke-actie-politie-en-ncsc-legt-groot-botnetwerk-plat) — National Cyber Security Centre Netherlands, 2026-05-28
- [Risky Business: Risky Bulletin: Dutch police take down giant botnet of 17 million devices](https://risky.biz/risky-bulletin-dutch-police-take-down-giant-botnet-of-17-million-devices) — Risky Business, 2026-05-29
- [NL Times: NCSC and Dutch police disrupt global botnet controlled via Netherlands-based servers](https://nltimes.nl/2026/05/28/ncsc-dutch-police-disrupt-global-botnet-controlled-via-netherlands-based-servers) — NL Times, 2026-05-28
- [The Hacker News: Dutch Authorities Dismantle Botnet Linked to 17 Million Infected Devices](https://thehackernews.com/2026/05/dutch-authorities-dismantle-botnet.html) — The Hacker News, 2026-05-31
- [Human Security: Satori Threat Intelligence Alert: PROXYLIB and LumiApps Transform Mobile Devices into Proxy Nodes](https://www.humansecurity.com/learn/blog/satori-threat-intelligence-alert-proxylib-and-lumiapps-transform-mobile-devices-into-proxy-nodes) — Human Security, 2024-03-26
