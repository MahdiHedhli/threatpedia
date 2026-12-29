---
eventId: "TP-2026-0491"
title: "KEPCO Breach Exposes 1.52 Million Customer and Supplier Records and Restricted Military Files"
date: 2026-11-20
attackType: "Data Breach"
severity: high
sector: "Energy & Utilities"
geography: "South Korea"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "coupang-fined-over-breach-south-korea-2026"
  - "south-korea-diplomatic-academy-breach-2026"
tags:
  - "kepco"
  - "south-korea"
  - "electric-utility"
  - "data-breach"
  - "resident-registration-numbers"
  - "procurement-system"
  - "military-documents"
  - "pipc"
sources:
  - url: "https://www.sec.gov/Archives/edgar/data/887225/000119312526474870/d150579d6k.htm"
    publisher: "Korea Electric Power Corporation"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://pipc.go.kr/np/cop/bbs/selectBoardArticle.do?bbsId=BS074&amp=&mCode=C010010000&amp=&nttId=12664"
    publisher: "Personal Information Protection Commission (South Korea)"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://news.sbs.co.kr/english/article.do?news_id=N1008857930"
    publisher: "SBS News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.businesskorea.co.kr/news/articleView.html?idxno=281900"
    publisher: "BusinessKorea"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/south-koreas-power-giant-kepco-confirms-data-breach-impacting-15-million/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://news.mtn.co.kr/article/2026112416291053649"
    publisher: "MTN"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.boannews.com/news/articleView.html?idxno=148136"
    publisher: "Boannews"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.seoulfn.com/news/articleView.html?idxno=646780"
    publisher: "Seoul Finance"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://en.nocutnews.co.kr/news/6626608"
    publisher: "NoCut News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://greened.kr/news/articleView.html?idxno=358522"
    publisher: "Greened Economic News"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.kukinews.com/article/view/kuk202612240061"
    publisher: "Kukinews"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-29"
    archived: false
mitreMappings:
  - techniqueId: "T1213"
    techniqueName: "Data from Information Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "KEPCO presumes an external attacker entered its customer platform and electronic procurement system and took personal records, and it later confirmed that 466 files with military-related names also leaked. It has not described how the data was collected."
---

## Summary

Korea Electric Power Corporation (KEPCO), South Korea's state-owned power utility, confirmed on November 20, 2026, that data had been stolen from two of its online systems: KEPCO ON, its customer service platform, and SRM, its electronic procurement system. The company counts 650,487 affected electricity customers and 869,761 affected procurement users, or 1,520,248 in total.

Some of the customer records include resident registration numbers, bank account details, and card numbers. On December 23, KEPCO added that 466 files with military-related names had also leaked in the same November intrusion and that six of them were restricted from public release. A month earlier it had said that the military information shown to it as a sample was already public.

KEPCO presumes an outside attacker was responsible but has not said how the systems were entered. The Personal Information Protection Commission (PIPC), South Korea's privacy regulator, opened an investigation on November 23. None of the sources reviewed through December 25 describes findings from it, and none reports an effect on electricity supply.

## Technical Analysis

### What was exposed

The counts below come from KEPCO's November 24 filing with the US Securities and Exchange Commission (SEC). The descriptions of the data combine that filing with press reports of the company's announcement.

| System and group | Count | Data |
| --- | --- | --- |
| KEPCO ON: electricity customers | 650,487 | Twelve categories, including customer number, name, resident or foreigner registration number, phone, address, bank account, card number, and billing information |
| SRM: representatives of supplier companies | 426,827 | Four categories: name, registration number, email address, and company address |
| SRM: staff of KEPCO and its business partners | 442,934 | Six categories: name, affiliation, employee number, mobile number, email address, and company phone number |

Two points affect how these numbers should be read:

- **The SRM figure is an upper bound.** SBS News and BusinessKorea report that KEPCO could not determine exactly whose procurement data was taken, so it treated every SRM user as affected.
- **Customer exposure is a share of the user base.** SBS News puts the 650,487 customers at 7.1% of KEPCO ON's 9.2 million users.

SBS News gives the last SRM group as 444,934. The SEC filing says 442,934, which is also the figure that matches the SRM total of 869,761.

### How the attacker got in

KEPCO says it is still working with authorities and outside experts to establish the access route. Its public statement referred to attacks that use technologies such as AI. BleepingComputer notes that the company did not explain the initial access or the steps that followed, so the comment about AI should not be read as a finding about this breach.

### The restricted military files

Seoul Finance reports that the 466 files had words such as "Air Force" or "unit" in their names. KEPCO's breakdown is:

- **Six restricted files** from a power project run jointly by KEPCO and the Air Force: five layout drawings of power receiving facilities and one electrical design drawing.
- **460 general bidding files** for work to upgrade aging power facilities at military sites, such as notices, purchase specifications, and qualification documents.

The reports describe the six files as not open to the public. The coverage reviewed does not give a formal classification level.

## Attack Chain

Only the outline is public. KEPCO has not published technical details.

### Stage 1: Entry to two online systems

An external attacker is presumed to have gained unauthorized access to KEPCO ON and SRM. The method and the date of first access are not public.

### Stage 2: Data theft

Customer, supplier, and staff records were taken, along with bidding files from KEPCO's procurement work.

### Stage 3: Contact and online posting

A hacker emailed KEPCO at 5 p.m. on November 19 to claim the theft, according to MTN. The PIPC describes the message as extortion. On the same day, BleepingComputer reports, a user called "Noiem" advertised KEPCO user data, supplier records, and bidding and contract documents on a hacker forum.

## Impact Assessment

**Customers and suppliers.** The mix of national identity numbers, contact details, and bank or card data raises the risk of identity theft and targeted phishing. BusinessKorea reported on November 23 that KEPCO had seen no secondary damage since it put its countermeasures in place.

**Military information.** The leak of restricted drawings came to light on December 23, more than a month after the breach was confirmed. Greened Economic News says it is unclear when KEPCO first learned of it. Seoul Finance's report includes no statement from the Air Force or the Ministry of National Defense.

**Services.** KEPCO blocked access from external IP addresses and suspended the affected services.

**Financial and legal exposure.** In its SEC filing, KEPCO said it could not yet reasonably estimate the financial effect and that affected people may claim damages under the Personal Information Protection Act. The PIPC is examining whether KEPCO met its duties to protect data and to report the leak, and says it will impose sanctions if it finds violations.

**An earlier leak.** The breach followed a separate exposure confirmed on October 1, 2026. BusinessKorea puts that one at 35,528 people, including current and former employees and partner staff, with facial recognition data for some employees.

## Attribution

No official source has named the attacker. "Noiem" is a forum alias. BleepingComputer describes the link to that user as unconfirmed, and the PIPC statement does not mention the name. Boannews goes further. It reports that KEPCO acknowledged the claim in the forum post as true when it disclosed the intrusion.

Boannews also reports that the same user claimed on December 19 to have taken about 200,000 internal files from K-water, the state water company. K-water had said two days earlier that an outside party accessed one of its online human resources services on December 14 and that employee data was exposed. Kukinews reported on December 24 that K-water had found confirmed or suspected leaks from three systems, covering about 16,600 customers and employees. About 100 drawings of water facilities were also reported leaked. K-water says those files are encrypted and hard to open. The user's claim of responsibility and the count of 200,000 files have not been confirmed.

MTN reports that KEPCO denied negotiating with the hacker. The company said it made contact only to check whether the data was real.

## Timeline

### 2026-10-01 — Earlier leak confirmed
KEPCO confirms a separate exposure that is later put at 35,528 people.

### 2026-11-19 — Hacker makes contact
An email claims that KEPCO data has been stolen, and a forum user advertises the data.

### 2026-11-20 — Theft confirmed
KEPCO checks sample data and confirms the leak at 2:57 p.m. It blocks external access and suspends the affected services.

### 2026-11-22 — Public disclosure
KEPCO reports the leak to the PIPC at about 6 p.m., announces it, apologizes, and begins to notify affected people.

### 2026-11-23 — Regulator steps in
The PIPC opens an investigation and forms a team for on-site inspections.

### 2026-11-24 — SEC filing and first statement on military data
KEPCO files details with the SEC. It also says that sample files on military and government facilities matched public records of contractors barred from bidding.

### 2026-12-23 — Restricted files acknowledged
KEPCO says that six of 466 files with military-related names taken in the November intrusion were restricted. It apologizes for weak security review in its bidding work.

## Remediation & Mitigation

**What KEPCO says it has done or plans**

- Blocked access from outside IP addresses, and later cut off overseas IP access to the procurement system.
- Separated the storage of key personal information and added two-factor authentication and encryption to the bidding process, according to NoCut News.
- Introduced a system to detect and block abnormal activity in real time, according to Seoul Finance.
- Asked government and financial authorities to watch for unusual transactions.
- Plans to tighten checks on sensitive information and to overhaul its information security framework.

**For affected people**

- Check bank and card statements, and report anything unfamiliar to the bank or card issuer.
- Treat calls or messages that claim to be from KEPCO with caution. The PIPC advises particular care with requests for authentication, unknown links, and app installations.
- KEPCO takes questions and damage reports through its customer center on 123.

**General measures for utilities and procurement portals.** These are common practice and are not based on findings about this breach:

- Keep national identity numbers and payment data separate from public-facing portals, encrypt them, and delete them when they are no longer needed.
- Review tender attachments for sensitive drawings before upload, and restrict access to those that must be shared.
- Set alerts for bulk reads and unusual download volumes on customer and supplier systems.
- When a leak includes documents as well as personal data, review the full file list before stating that the content is public.

## Sources & References

- [Korea Electric Power Corporation: Form 6-K](https://www.sec.gov/Archives/edgar/data/887225/000119312526474870/d150579d6k.htm) — Korea Electric Power Corporation, 2026-11-24
- [Personal Information Protection Commission (South Korea): 개인정보위, 한전 개인정보 유출사고 조사 착수](https://pipc.go.kr/np/cop/bbs/selectBoardArticle.do?bbsId=BS074&amp=&mCode=C010010000&amp=&nttId=12664) — Personal Information Protection Commission (South Korea), 2026-11-23
- [SBS News: KEPCO Suffers Leak of 1.52 Million Personal Data Records, Including Resident Registration and Account Numbers](https://news.sbs.co.kr/english/article.do?news_id=N1008857930) — SBS News, 2026-11-22
- [BusinessKorea: KEPCO Data Breach Exposes Personal Information of 1.52 Million](https://www.businesskorea.co.kr/news/articleView.html?idxno=281900) — BusinessKorea, 2026-11-23
- [BleepingComputer: South Korea's power giant KEPCO confirms data breach impacting 1.5 million](https://www.bleepingcomputer.com/news/security/south-koreas-power-giant-kepco-confirms-data-breach-impacting-15-million/) — BleepingComputer, 2026-11-23
- [MTN: 한전, 추가 정보 유출 의혹 일축…"군·정부시설 정보는 공개자료"](https://news.mtn.co.kr/article/2026112416291053649) — MTN, 2026-11-24
- [Boannews: 한전 해킹한 해커, 한국수자원공사 내부 데이터 탈취 주장](https://www.boannews.com/news/articleView.html?idxno=148136) — Boannews, 2026-12-21
- [Seoul Finance: 152만명 정보 털린 한전, 비공개 군사자료도 유출](https://www.seoulfn.com/news/articleView.html?idxno=646780) — Seoul Finance, 2026-12-24
- [NoCut News: KEPCO Says "6 Undisclosed Military Documents Leaked in Hacking... Deeply Apologize"](https://en.nocutnews.co.kr/news/6626608) — NoCut News, 2026-12-24
- [Greened Economic News: 공개 자료라던 한전, 29일 만에 비공개 군사정보 유출 인정](https://greened.kr/news/articleView.html?idxno=358522) — Greened Economic News, 2026-12-24
- [Kukinews: ‘전기·물·원전’ 국가 핵심 인프라 보안 비상…줄줄 새는 내부정보](https://www.kukinews.com/article/view/kuk202612240061) — Kukinews, 2026-12-24
