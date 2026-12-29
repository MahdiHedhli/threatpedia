---
eventId: TP-2026-0483
title: "Attack Wipes Cloud Infrastructure of Russian Hosting Provider Beget"
date: 2026-11-02
attackType: "Destructive Attack"
severity: critical
sector: "Technology"
geography: "Russia"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "idc-frontier-idcf-cloud-ransomware-2026"
tags:
  - "beget"
  - "russia"
  - "web-hosting"
  - "cloud"
  - "wiper"
  - "data-destruction"
  - "backups"
  - "domain-registrar"
sources:
  - url: "https://beget.com/ru/news/2026/beget-recovery"
    publisher: "Beget"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-27"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://t.me/beget_official/573"
    publisher: "Beget"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://beget.com/ru/news/2026/billing-resumption"
    publisher: "Beget"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-26"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cctld.ru/media/news/kc/41340/"
    publisher: "Coordination Center for TLD .RU/.РФ"
    publisherType: community
    reliability: R1
    publicationDate: "2026-11-06"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/russia-cyberattack-beget-cloud"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/russian-cloud-firm-beget-rebuilds-from-scratch-after-data-wiper-attack/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://xakep.ru/2026/11/06/beget-after/"
    publisher: "Xakep"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.kommersant.ru/doc/9080025"
    publisher: "Kommersant"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.cnews.ru/news/top/2026-11-16_obnulennyj_hakerami_rossijskij"
    publisher: "CNews"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-16"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1485"
    techniqueName: "Data Destruction"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Beget says the attackers reached its management servers and launched malware that deleted data."
  - techniqueId: "T1490"
    techniqueName: "Inhibit System Recovery"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "Beget reported that all binary backups of its virtual servers were lost in the attack. It has not said whether they were targeted separately."
---

## Summary

On the night of November 1 to 2, 2026, a cyberattack wiped the cloud infrastructure of Beget, one of Russia's largest web hosting companies and domain registrars. Beget says attackers reached the servers that manage its systems and ran software that erased data. According to the company, data on its virtual servers, cloud storage, and Kubernetes services was destroyed, and it had to rebuild its cloud from scratch.

Beget says full images of customers' virtual servers, kept as backups, were lost too. It said file-level backups would be available to only about half of its virtual server customers. Ordinary shared hosting fared better, and the company says it had restored about 225,000 websites from backups by November 16.

Beget says it has found no sign that customer data was downloaded. That is the company's own preliminary finding, and no outside report has been published.

It is not known who carried out the attack. No claim of responsibility was found, and Beget has not explained how the attackers got in.

## Technical Analysis

**What Beget says happened.** The company's account is the main source for the technical facts. It says the attackers gained access around 02:00 Moscow time on November 2 to the management layer that controls its whole architecture. They then launched scripts that wiped data. Beget says it disconnected all servers from the network early that morning to stop the spread.

**What was lost, according to Beget:**

- data on virtual private servers (VPS), in S3-compatible storage, and on the Kubernetes platform
- content delivery settings and IP address settings
- all binary backups of virtual servers, meaning complete images that could have been switched back on
- some records that linked customer accounts to their services, according to Xakep, which made it slow to match surviving backups to their owners

**What survived.** File-level backups remained for shared hosting and for part of the virtual servers. Dedicated servers that customers ran themselves were back within the first day.

**What is not known.** Beget has not described the entry point, the malware, or how long the attackers were inside. The Record reported that the company cited security and the continuing investigation. No indicators or malware analysis had been published in the sources consulted.

## Attack Chain

### Stage 1: Initial Access

Not disclosed.

### Stage 2: Control of the Management Layer

Beget says the attackers reached the servers used to run its infrastructure. By its account, that layer controlled the whole architecture, and the damage was not limited to one product.

### Stage 3: Wiping

According to Beget, scripts erased data across the cloud services, and the virtual server images kept as backups were lost.

### Stage 4: Shutdown by the Company

Beget says it cut all servers off from the network. It said more than 1,000 then had to be checked by hand for hidden scripts and weaknesses before they could return.

## Impact Assessment

**Scale.** BleepingComputer puts Beget's customer base at more than 200,000. Kommersant counted more than 330,000 active sites on Russian domains. These figures describe the company's size, not the number of customers who lost data.

**Services that failed.** The Record and Russian media reported disruption at businesses, government bodies, and research institutions. They named:

- the website of the Naryan-Mar city administration
- a space weather site run by the Russian Academy of Sciences
- the national product labeling system, Chestny Znak
- BelkaCar, a car-sharing service whose customers could not complete rentals

**Permanent loss.** On November 6, Beget said file backups would exist for about half of virtual server users. Customers without their own copy elsewhere may have lost everything on those servers. The company has not published a count.

**Domain business.** The body that runs the .RU and .РФ domains suspended Beget's accreditation as a registrar from November 3. Beget could not register new names or accept transfers from other registrars, but had to keep serving existing domains. Accreditation was restored on November 25, according to Beget.

**Money.** Beget declared force majeure, a legal ground for not meeting contracts. It paused most charges from November 2 to 26 and later offered free or discounted cloud services. It has not published its own estimate of losses.

## Attribution

No attacker has been identified. The Record reported on November 4 that no group had claimed the attack, BleepingComputer named none on November 9, and CNews mentioned no claim on November 16. Searches in English, Russian, and Ukrainian through December 25, 2026 found none.

Beget describes the attack as large and targeted, and says the likely aim was to disrupt its infrastructure and destroy data. That is the company's reading, and it names no suspect.

**Context that is not evidence of origin.** The Record noted that the European Union sanctioned Beget and one of its co-owners earlier in 2026, for providing digital infrastructure to Russian authorities in occupied parts of Ukraine and to defense-related entities. It also listed other strikes and attacks on Russian data centers and hosting firms. No source consulted presents proof that these are connected to the wiping of Beget.

**The later flood of traffic.** On November 15, Beget reported a distributed denial-of-service attack, which CNews says grew from 850 gigabits to 2.1 terabits per second. Beget said it believed the goal was to disrupt recovery. Whether the same people were behind both attacks is unknown.

## Timeline

### 2026-11-02 — Infrastructure Wiped

By Beget's account, attackers got in around 02:00 Moscow time and it then disconnected its servers. Customer-run dedicated servers and name servers returned the same day.

### 2026-11-03 — Loss Confirmed

Beget said cloud data and binary backups were gone, and told customers to change passwords and keys. Its registrar accreditation was suspended from this date.

### 2026-11-05 — First Large Recovery Figures

Beget reported 60% of shared hosting servers and 40% of dedicated servers restored.

### 2026-11-06 — Cloud Declared Destroyed

The company said it was rebuilding the cloud from scratch and that about half of virtual server users would have file backups.

### 2026-11-13 — Most Hosting Servers Back

Beget reported 95% of shared hosting servers and 94% of dedicated servers in operation.

### 2026-11-15 — Denial-of-Service Attack

A large traffic flood hit Beget's network. The company said recovery work was not affected.

### 2026-11-16 — Sites Restored From Backups

Beget's count reached about 225,000 websites. Russian media had reported 215,000 a day earlier.

### 2026-11-19 — Cloud Services Reopen

Customers could again create virtual servers and use S3 storage.

### 2026-11-25 — Accreditation Restored

Registration and transfer of domains reopened on November 27.

### 2026-12-23 — Recovery in Final Stage

Beget's status page still described recovery as being in its final stage and gave no cause for the breach.

## Remediation & Mitigation

**For Beget customers:**

1. Change every password, access key, and token that was stored on a Beget server or used to reach one. The company advised this even though it saw no sign of theft.
2. Check restored sites and servers for unknown files, accounts, and scheduled tasks before relying on them.
3. Confirm that domain names, DNS records, and certificates are correct, and that renewals during the outage went through.
4. Make a fresh backup and store it with a different provider.

**For anyone who rents hosting or cloud services:**

- Keep at least one full backup outside the provider, under an account the provider does not control. Backups held by the same company can be lost in the same attack.
- Test a full restore, including server settings and not only files.
- Keep domain registration separate from hosting, so that DNS can be pointed elsewhere if the host fails.
- Read the contract for liability limits and force majeure terms before an outage.

**For hosting and cloud operators:**

- Divide the management layer, so that one compromised system cannot reach every service and region.
- Store backups where production administrators cannot erase them, for example in write-once storage or offline, with separate credentials.
- Require multi-factor authentication and a second approval for bulk deletion.
- Set alerts for mass overwriting of disks and rehearse how to cut off the management network quickly.
- Keep a separate copy of the records that link customers to their data. Without it, surviving backups are hard to return.

The advice for operators is general. Beget has not said which of these controls it had.

## Sources & References

- [Beget: Восстановительные работы после инцидента 2 ноября](https://beget.com/ru/news/2026/beget-recovery) — Beget, 2026-11-27
- [Beget: Разбор текущей ситуации](https://t.me/beget_official/573) — Beget, 2026-11-03
- [Beget: Возобновляем тарификацию](https://beget.com/ru/news/2026/billing-resumption) — Beget, 2026-11-26
- [Coordination Center for TLD .RU/.РФ: Аккредитация регистратора ООО «Бегет» приостановлена](https://cctld.ru/media/news/kc/41340/) — Coordination Center for TLD .RU/.РФ, 2026-11-06
- [The Record: Cyberattack wipes cloud data at major Russian hosting provider Beget](https://therecord.media/russia-cyberattack-beget-cloud) — The Record, 2026-11-04
- [BleepingComputer: Russian cloud firm Beget rebuilds from scratch after data wiper attack](https://www.bleepingcomputer.com/news/security/russian-cloud-firm-beget-rebuilds-from-scratch-after-data-wiper-attack/) — BleepingComputer, 2026-11-09
- [Xakep: Хостинг-провайдер Beget сообщил об уничтожении облачной инфраструктуры после кибератаки](https://xakep.ru/2026/11/06/beget-after/) — Xakep, 2026-11-06
- [Kommersant: Кибератака на Beget — что произошло с сайтами и как идет восстановление](https://www.kommersant.ru/doc/9080025) — Kommersant, 2026-11-03
- [CNews: Обнуленный хакерами российский хостинг-провайдер подвергся мощнейшей DDoS-атаке](https://www.cnews.ru/news/top/2026-11-16_obnulennyj_hakerami_rossijskij) — CNews, 2026-11-16
