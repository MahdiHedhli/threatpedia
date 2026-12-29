---
eventId: "TP-2026-0468"
title: "Japan Digital Agency Government Network Breaches (2026)"
date: 2026-06-25
attackType: "Data Breach"
severity: "high"
sector: "Government"
geography: "Japan"
threatActor: "Unknown"
attributionConfidence: "A6"
reviewStatus: "draft_ai"
confidenceGrade: "A"
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs: []
tags:
  - "japan"
  - "digital-agency"
  - "government-solution-service"
  - "government"
  - "vpn"
  - "unpatched-vulnerability"
  - "file-sharing"
  - "personal-data"
sources:
  - url: "https://www.digital.go.jp/en/news/2026-0911-01"
    publisher: "Digital Agency, Japan"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.digital.go.jp/en/press/5fc99139-a4e2-4b7b-8b0c-d475e926143f"
    publisher: "Digital Agency, Japan"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.digital.go.jp/speech/minister-260911-01"
    publisher: "Digital Agency, Japan"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.digital.go.jp/speech/minister-260915-01"
    publisher: "Digital Agency, Japan"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.digital.go.jp/press/a966ee61-478c-4194-8f13-f97599fae986"
    publisher: "Digital Agency, Japan"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.digital.go.jp/speech/minister-261124-01"
    publisher: "Digital Agency, Japan"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.digital.go.jp/speech/minister-261222-01"
    publisher: "Digital Agency, Japan"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.digital.go.jp/press/20261225_01"
    publisher: "Digital Agency, Japan"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://asianews.network/japan-government-system-hit-by-cyberattack-246000-personal-records-may-have-been-leaked/"
    publisher: "Asia News Network"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.itmedia.co.jp/news/article/2611/20/2000003381/"
    publisher: "ITmedia NEWS"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-20"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The Digital Agency says a third party exploited a vulnerability in a VPN device to gain unauthorized access."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The Digital Agency says many files on a server were accessed with an account used for maintenance and operations."
---

## Summary

Japan's Digital Agency disclosed two cases of unauthorized access in 2026 to the Government Solution Service (GSS), a shared IT platform used by ministries and other public bodies.

**First case, disclosed September 11.** An intruder exploited a flaw in a VPN device and used a maintenance account to open a large number of files. About 246,000 personal records may have leaked. Most concern government staff.

**Second case, disclosed November 20.** Someone other than the intended recipients had access to files on the GSS file sharing service between July 30 and November 12. The agency has not said how many files or people are affected.

**It is not known whether the cases are connected.** On November 24, the digital minister said that both were still under investigation and declined to say whether they had the same cause.

The agency speaks of a possible leak in both cases. It has not confirmed any misuse of the data, and it has not identified an attacker. No later findings on either GSS case were found in searches on December 25, 2026.

## Technical Analysis

**The platform.** GSS provides a common network and work environment for government bodies. The Yomiuri Shimbun reported that about 154,000 people in 23 organizations used it at the end of July. The agency declined to name the organizations affected by the first case.

**A known flaw that had not been patched.** The agency says the VPN vulnerability had been made public before the attack was confirmed and that its fix had not yet been installed. The first published assessment rated the flaw as medium. The minister said it was therefore being handled in normal order, and the attack came in the meantime.

The agency has not named the VPN product or the vulnerability, for security reasons. No CVE is listed here for that reason. Guesses in blogs and social media are not official findings.

**Use of a maintenance account.** The intruder worked through an account meant for maintenance and operations. The agency has not explained how the intruder gained control of it.

**The file sharing service.** Government bodies use this part of GSS to exchange large files, including with companies and other outside parties. The agency has not described the weakness involved, and it says the exact period of access is still being examined.

## Attack Chain

### Stage 1: Entry Through a VPN Device

A third party exploited the unpatched flaw. The Yomiuri Shimbun reported that the attack began in May, citing the digital minister. The agency's announcement, its questions and answers, and the two September press conference records cited here give no start date.

### Stage 2: Access to Files

The maintenance account was used to open many files on a server. The agency detected this on June 25 but did not yet know whether the access was legitimate.

### Stage 3: Containment of the First Case

On July 9, the agency established that it was an intrusion. It suspended the account the same day and cut the affected devices off from outside networks.

### Stage 4: Access to Shared Files

Access to the file sharing service began by July 30, three weeks after that containment. It was detected on November 12, and the service was stopped the same day. Nothing published shows that the same intruder was responsible.

## Impact Assessment

**First case: possibly leaked records**

| Group | Records |
|---|---|
| Staff and officials of bodies that use GSS | About 189,000 |
| Businesses and individuals involved in their work | About 57,000 |
| Total | About 246,000 |

| Data type | Records |
|---|---|
| Names | About 236,000 |
| Email addresses | About 231,000 |
| Phone numbers | About 94,000 |
| Postal addresses | About 1,000 |

The agency counts cases, not unique people. One record can hold several types of data, so the second table does not add up to the total. The agency says that most of the phone numbers and addresses belong to government offices.

The agency says the files held no information about the general public. They also held no My Number identifiers, bank account details, or pension numbers. It found no damage to other systems and no disruption to government work.

**Second case.** The shared files may include personal information. ITmedia NEWS described meeting materials as an example of what the service carries. The agency has published no list of data types and no count.

**Main risk.** Names, work email addresses, and phone numbers can make fraudulent messages to officials and suppliers more convincing. The agency warned about messages and calls that claim to come from it.

## Attribution

No person, group, or country has been named. The agency refers only to a third party. The minister said on September 15 that police had been informed of the first case. The agency is working with police and outside specialists on the second. No claim of responsibility was found.

**Later attack on another system.** On December 19, the agency detected unauthorized access to two online application systems that can be reached through Mynaportal, the government's citizen portal. They handle applications to local governments and company registrations. The agency stopped both the same day.

On December 25, the agency said data on about 300,000 people may have leaked from those two systems. For some applicants this includes My Number identifiers (about 9,000) and bank account numbers (about 11,000). It said the figures may change and that no misuse had been confirmed. These numbers are separate from the 246,000 records in the first GSS case. The announcement gives no cause and does not mention GSS, and no source cited here links the events.

## Timeline

### 2026-05 — Reported Start of the First Intrusion

The Yomiuri Shimbun gives this month, citing the minister. The official pages cited here do not confirm it.

### 2026-06-25 — Unusual File Access Detected

The agency notices that many files were opened with a maintenance account.

### 2026-07-09 — Intrusion Confirmed

The agency links the access to a VPN flaw, suspends the account, and cuts outside connections.

### 2026-07-15 — Regulator Notified

The agency reports the case to the Personal Information Protection Commission.

### 2026-07-30 — Earliest Confirmed Access to Shared Files

This is the start of the period that the agency has confirmed for the second case.

### 2026-09-11 — First Case Disclosed

The agency announces that about 246,000 records may have leaked.

### 2026-09-15 — Minister Explains the Delay

The minister says the agency first had to check whether the access was legitimate. The minister adds that an early announcement would have shown attackers how far the investigation had come.

### 2026-11-12 — Second Case Detected

The agency finds signs of access by unintended parties and stops the file sharing service.

### 2026-11-20 — Second Case Disclosed

The agency publishes the access period and says that it has informed the privacy regulator.

### 2026-11-24 — Link Between Cases Left Open

The new minister says both investigations continue and gives no details on causes.

### 2026-12-19 — Separate Attack on Application Systems

The agency detects unauthorized access to two systems linked to Mynaportal and stops them. No link to the GSS cases has been reported.

### 2026-12-25 — Possible Leak From Those Systems Disclosed

The agency says data on about 300,000 people may have leaked from the application systems.

## Remediation & Mitigation

**What the agency did:**

- Installed the missing fix and changed the credentials of affected accounts.
- Stopped the file sharing service and blocked outside access to it.
- Set up a contact point and said it would inform affected people individually.
- Promised to review how it handles vulnerabilities, outside connections, access rights, and monitoring.

**Lessons for other organizations** (general advice):

- **Do not rank fixes by score alone.** A medium rating on a device that faces the internet can matter more than a high rating on an internal system. Check whether attackers are already using the flaw.
- **Limit maintenance accounts.** Require phishing-resistant sign-in, restrict them to set times and systems, and alert when they open many files.
- **Decide in advance who may suspend an account.** The agency took two weeks to establish that the access was an intrusion.
- **Review connected services after an intrusion.** Check file sharing systems, tokens, and shared links, even if no connection is evident.
- **Remove shared files quickly.** Short expiration periods reduce what an intruder can collect.

**For officials and suppliers that used GSS:**

- Treat unexpected messages about past projects with care, even if they contain correct names or details.
- The agency says it will never ask for passwords or payment card details by email or phone.
- Review which files were shared through the service between July 30 and November 12, and replace any credentials they contained (general advice).

## Sources & References

- [Digital Agency, Japan: Possibility of Leakage of Personal Information of Employees, etc. by Unauthorized Access to Government Solution Services](https://www.digital.go.jp/en/news/2026-0911-01) — Digital Agency, Japan, 2026-09-11
- [Digital Agency, Japan: Q & A on "Possibility of Leakage of Personal Information of Employees, etc., through Unauthorized Access to Government Solution Services"](https://www.digital.go.jp/en/press/5fc99139-a4e2-4b7b-8b0c-d475e926143f) — Digital Agency, Japan, 2026-09-12
- [Digital Agency, Japan: 松本大臣記者会見（令和8年9月11日）](https://www.digital.go.jp/speech/minister-260911-01) — Digital Agency, Japan, 2026-09-11
- [Digital Agency, Japan: 松本大臣記者会見（令和8年9月15日）](https://www.digital.go.jp/speech/minister-260915-01) — Digital Agency, Japan, 2026-09-15
- [Digital Agency, Japan: ガバメントソリューションサービスで提供しているファイル共有サービス上のファイルの漏えいの可能性について](https://www.digital.go.jp/press/a966ee61-478c-4194-8f13-f97599fae986) — Digital Agency, Japan, 2026-11-20
- [Digital Agency, Japan: 古川大臣記者会見（令和8年11月24日）](https://www.digital.go.jp/speech/minister-261124-01) — Digital Agency, Japan, 2026-11-24
- [Digital Agency, Japan: 古川大臣記者会見（令和8年12月22日）](https://www.digital.go.jp/speech/minister-261222-01) — Digital Agency, Japan, 2026-12-22
- [Digital Agency, Japan: マイナポータルを利用した電子申請システム及び法人設立等ワンストップサービスへの不正アクセスによる個人情報の漏えいの可能性について](https://www.digital.go.jp/press/20261225_01) — Digital Agency, Japan, 2026-12-25
- [Asia News Network: Japan government system hit by cyberattack; 246,000 personal records may have been leaked](https://asianews.network/japan-government-system-hit-by-cyberattack-246000-personal-records-may-have-been-leaked/) — Asia News Network, 2026-09-14
- [ITmedia NEWS: デジ庁、政府機関向けファイル共有サービスで漏えいか　7月末から第三者がアクセス](https://www.itmedia.co.jp/news/article/2611/20/2000003381/) — ITmedia NEWS, 2026-11-20
