---
name: "REvil / Sodinokibi"
aliases:
  - "REvil"
  - "Sodinokibi"
  - "GOLD SOUTHFIELD"
  - "Pinchy Spider"
affiliation: "Cybercriminal"
motivation: "Financial / Ransomware Extortion"
status: "inactive"
country: "Unknown"
firstSeen: "2019"
lastSeen: "2022"
targetSectors:
  - "Information Technology"
  - "Managed Service Providers"
  - "Food and Agriculture"
  - "Government"
tools:
  - "REvil ransomware"
  - "ConnectWise Control"
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE lists exploitation of Oracle WebLogic flaws."
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE describes software installers that were altered to deliver the ransomware through a site hosting the Italian version of WinRAR."
  - techniqueId: "T1199"
    techniqueName: "Trusted Relationship"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE describes breaches of managed service providers that were used to reach their customers."
  - techniqueId: "T1566"
    techniqueName: "Phishing"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE lists malicious spam campaigns."
  - techniqueId: "T1059.001"
    techniqueName: "PowerShell"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE describes PowerShell scripts being staged and run on compromised computers."
  - techniqueId: "T1219"
    techniqueName: "Remote Access Tools"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE describes ConnectWise Control being used to deploy the ransomware."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The U.S. Justice Department describes encrypted victim computers and ransom notes."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The U.S. Justice Department says victims were threatened with the release or sale of stolen data."
attributionConfidence: "A1"
attributionRationale: "A Ukrainian affiliate pleaded guilty in the United States and was sentenced in 2024. German authorities have named two Russian nationals whom they suspect of leading the group and writing its malware. The case against those two is an allegation. No source reviewed shows state control."
reviewStatus: "draft_ai"
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-12
tags:
  - "ransomware"
  - "raas"
  - "revil"
  - "sodinokibi"
  - "gandcrab"
  - "supply-chain"
  - "kaseya"
sources:
  - url: "https://www.justice.gov/opa/pr/ukrainian-arrested-and-charged-ransomware-attack-kaseya"
    publisher: "U.S. Department of Justice"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2021-11-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/archives/opa/pr/sodinokibirevil-affiliate-sentenced-role-700m-ransomware-scheme"
    publisher: "U.S. Department of Justice"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2024-05-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.fbi.gov/wanted/cyber/yevgeniy-igorevich-polyanin/"
    publisher: "FBI"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2021-11-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://europol.europa.eu/media-press/newsroom/news/five-affiliates-to-sodinokibi/revil-unplugged"
    publisher: "Europol"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2021-11-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://generalstaatsanwaltschaft-karlsruhe.justiz-bw.de/pb/,Lde/Startseite/Presse/PM+vom+30_03_2026/?LISTPAGE=1222232"
    publisher: "Generalstaatsanwaltschaft Karlsruhe"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2026-03-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://landgericht-stuttgart.justiz-bw.de/pb/,Lde/26224022/?LISTPAGE=1195716"
    publisher: "Landgericht Stuttgart"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2026-01-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G0115/"
    publisher: "MITRE ATT&CK"
    publisherType: "research"
    reliability: "R1"
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/04/bka-identifies-revil-leaders-behind-130.html"
    publisher: "The Hacker News"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2026-04-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/revil-cybercrime-gang-members-released-russia"
    publisher: "The Record"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2025-06-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/fbi-jbs-ransomware-attack-was-carried-out-by-revil/"
    publisher: "The Record"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2021-06-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/new-malware-samples-indicate-return-revil-ransomware"
    publisher: "SecurityWeek"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2022-05-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cbsnews.com/news/jbs-ransom-11-million"
    publisher: "CBS News"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2021-06-10"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

REvil, also called Sodinokibi, was a ransomware service that operated from 2019 to 2021. Its operators supplied the malware and the payment sites, and affiliates carried out the attacks. They also stole data and threatened to publish it. Its best-known attacks hit the meat company JBS and the software company Kaseya in 2021.

The group stopped in October 2021 after a law enforcement operation made its leak site unreachable. New samples and a new leak site appeared in the spring of 2022. No source reviewed shows REvil attacks after that, and the brand is considered inactive as of December 2026.

Criminal cases continue. In March 2026 German authorities named two Russian nationals whom they suspect of leading REvil and writing its malware.

## Notable Campaigns

### 2021 -- Kaseya VSA

On July 2, 2021, attackers spread REvil through [Kaseya VSA](/incidents/kaseya-vsa-supply-chain-attack-2021/), a product that IT service providers use to manage their customers' computers. The ransomware reached businesses through their service providers. The U.S. Justice Department later charged Yaroslav Vasinskyi, a Ukrainian national, over the attack.

### 2021 -- JBS

Ransomware stopped work at plants of the meat company [JBS](/incidents/jbs-foods-ransomware-2021/) in the United States, Canada, and Australia from May 30, 2021. On June 2 the FBI attributed the attack to REvil and Sodinokibi. JBS later said it had paid $11 million.

### 2019 -- Texas

On or about August 16, 2019, REvil hit businesses and government bodies in Texas. Yevgeniy Polyanin, a Russian national, is charged over these attacks.

## Technical Capabilities

**Getting in.** MITRE lists several methods used by the group and its affiliates: flaws in Oracle WebLogic, exposed Remote Desktop and remote management servers, malicious spam, and breaches of managed service providers. In one case installers on an Italian WinRAR site were altered to carry the ransomware.

**Inside the network.** Affiliates ran encoded PowerShell scripts and used ConnectWise Control, a legitimate remote support tool, to deploy REvil.

**Extortion.** A text file on each computer gave addresses on Tor and on the public web, where victims found the price. Those who paid received a decryption key. The attackers usually published the data of those who did not, or claimed to have sold it.

### Lessons for defenders

REvil itself is inactive, but other groups use the same methods. These are general steps.

- Keep remote management and Remote Desktop servers off the public internet.
- Require multifactor authentication for administrators and service providers.
- Keep offline backups that do not depend on a service provider.

## Attribution

**Origins.** German prosecutors suspect that several members of an earlier group, GandCrab, founded REvil in 2019. MITRE tracks the operators as GOLD SOUTHFIELD, also known as Pinchy Spider.

**Shutdown and return.** REvil's sites went offline in mid-July 2021 and came back about two months later. They closed again in October 2021 after a law enforcement operation. In May 2022 Secureworks said that new samples came from someone who probably had the original source code. A new leak site listed more than 250 organizations, many of them former REvil victims.

**Legal cases.** The status below is as of December 24, 2026. People who have been charged but not convicted are presumed innocent.

| Person or group | Status |
|---|---|
| Yaroslav Vasinskyi, Ukrainian | Pleaded guilty in Texas. Sentenced on May 1, 2024, to 13 years and seven months and ordered to pay more than $16 million. The U.S. Justice Department counted more than 2,500 attacks and more than $700 million in ransom demands. |
| Yevgeniy Polyanin, Russian | Charged in Texas in 2021. The U.S. seized $6.1 million. The FBI still lists Polyanin as wanted and believed to be in Russia. |
| Daniil Shchukin and Anatoly Kravchuk, Russian | Named by German authorities on March 30, 2026, as the suspected leader and the suspected programmer. Arrest warrants have been issued and both are on the EU's most wanted list. Police link them to 130 attacks in Germany, 25 of which led to payments totaling €1.9 million. |
| A Ukrainian national, 46, not named by the court | Sentenced in Stuttgart on January 30, 2026, to seven years for six completed and 16 attempted extortions, including one in 2019 against the city's state theater. The court said the judgment was not final and did not name the malware. Prosecutors link the case to their GandCrab and REvil investigation and describe the person as an affiliate. |
| Two people arrested in Romania | Arrested on November 4, 2021, as suspected affiliates. Europol linked them to 5,000 infections. |
| Eight people in Russia | Tried after Russia said in January 2022 that it had broken up REvil. Four were sentenced in 2024 to terms of up to six and a half years. Four more received five years in June 2025, over payment card fraud, and were released because of time already served. |

None of these cases, as described in the sources reviewed, shows that a government directed the group.

## MITRE ATT&CK Profile

### Initial Access

T1190 - Exploit Public-Facing Application: Oracle WebLogic flaws were used.

T1195.002 - Supply Chain Compromise: Compromise Software Supply Chain: Altered software installers carried the ransomware.

T1199 - Trusted Relationship: Service providers were breached to reach their customers.

T1566 - Phishing: Malicious spam was one way in.

### Execution

T1059.001 - Command and Scripting Interpreter: PowerShell: Scripts were staged and run on victims' computers.

### Command and Control

T1219 - Remote Access Tools: ConnectWise Control was used to deploy the ransomware.

### Impact

T1486 - Data Encrypted for Impact: Victims' computers were encrypted.

T1657 - Financial Theft: Victims were pressed to pay under threat of publication or sale of their data.

## Sources & References

- [U.S. Department of Justice: Ukrainian Arrested and Charged with Ransomware Attack on Kaseya](https://www.justice.gov/opa/pr/ukrainian-arrested-and-charged-ransomware-attack-kaseya) — U.S. Department of Justice, 2021-11-08
- [U.S. Department of Justice: Sodinokibi/REvil Affiliate Sentenced for Role in $700M Ransomware Scheme](https://www.justice.gov/archives/opa/pr/sodinokibirevil-affiliate-sentenced-role-700m-ransomware-scheme) — U.S. Department of Justice, 2024-05-01
- [FBI: Yevgeniy Igorevich Polyanin](https://www.fbi.gov/wanted/cyber/yevgeniy-igorevich-polyanin/) — FBI, 2021-11-04
- [Europol: Five affiliates to Sodinokibi/REvil unplugged](https://europol.europa.eu/media-press/newsroom/news/five-affiliates-to-sodinokibi/revil-unplugged) — Europol, 2021-11-08
- [Generalstaatsanwaltschaft Karlsruhe: Mutmaßlicher Kopf und mutmaßlicher Programmierer der Ransomware-Gruppen GandCrab und REvil identifiziert](https://generalstaatsanwaltschaft-karlsruhe.justiz-bw.de/pb/,Lde/Startseite/Presse/PM+vom+30_03_2026/?LISTPAGE=1222232) — Generalstaatsanwaltschaft Karlsruhe, 2026-03-30
- [Landgericht Stuttgart: Verurteilung im Zusammenhang mit dem Cyberangriff auf das Staatstheater im Jahr 2019](https://landgericht-stuttgart.justiz-bw.de/pb/,Lde/26224022/?LISTPAGE=1195716) — Landgericht Stuttgart, 2026-01-30
- [MITRE ATT&CK: GOLD SOUTHFIELD](https://attack.mitre.org/groups/G0115/) — MITRE ATT&CK, 2026-07-31
- [The Hacker News: BKA Identifies REvil Leaders Behind 130 German Ransomware Attacks](https://thehackernews.com/2026/04/bka-identifies-revil-leaders-behind-130.html) — The Hacker News, 2026-04-06
- [The Record: Russia releases REvil members after convictions for payment card fraud](https://therecord.media/revil-cybercrime-gang-members-released-russia) — The Record, 2025-06-24
- [The Record: FBI: JBS ransomware attack was carried out by REvil](https://therecord.media/fbi-jbs-ransomware-attack-was-carried-out-by-revil/) — The Record, 2021-06-02
- [SecurityWeek: New Malware Samples Indicate Return of REvil Ransomware](https://www.securityweek.com/new-malware-samples-indicate-return-revil-ransomware) — SecurityWeek, 2022-05-10
- [CBS News: JBS paid $11 million ransom after cyberattack](https://www.cbsnews.com/news/jbs-ransom-11-million) — CBS News, 2021-06-10
