---
eventId: "TP-2026-0540"
title: "CAPCOM ID Data Breach Exposes 11.77 Million Account Records"
date: 2026-10-19
attackType: "Data Breach"
severity: medium
sector: "Gaming & Entertainment"
geography: "Global (company based in Japan)"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs: []
tags:
  - "capcom"
  - "capcom-id"
  - "data-breach"
  - "gaming"
  - "email-addresses"
  - "account-takeover"
  - "phishing-risk"
  - "japan"
sources:
  - url: "https://www.capcom.co.jp/ir/english/news/html/e261022.html"
    publisher: "Capcom"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.capcom.co.jp/ir/english/news/html/e261023.html"
    publisher: "Capcom"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.capcom.co.jp/ir/english/news/html/e210413.html"
    publisher: "Capcom"
    publisherType: vendor
    reliability: R1
    publicationDate: "2021-04-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/capcom-confirms-data-breach-affecting-117-million-accounts/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.helpnetsecurity.com/2026/10/23/capcom-id-data-breach-11-million-records-exposed/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.itmedia.co.jp/news/article/2610/22/2000002523/"
    publisher: "ITmedia NEWS"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.gamebusiness.jp/article/2026/11/06/28576.html"
    publisher: "GameBusiness.jp"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-06"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1098"
    techniqueName: "Account Manipulation"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: probable
    evidence: "Capcom says login passwords were changed without authorization on 196 CAPCOM ID accounts, and that the intruder opened the online store pages of 19 of them. It has not explained the purpose of the changes."
---

## Summary

In October 2026, an intruder gained access to customer data held in CAPCOM ID, the account system that the Japanese game publisher Capcom uses for its web services and some online games. Capcom counts 11,774,247 affected records worldwide. Each holds an email address and basic account data, such as the last login time and the IP address used for it.

A small number of customers were affected more seriously. The intruder changed the passwords on 196 accounts. For 19 of those, all in Japan, the intruder also opened the customer's page on e-Capcom, the company's online store. Those pages showed details such as name, address, telephone number, and purchase history.

Capcom says that no credit card data was involved. It has not confirmed any leak of passwords that customers chose themselves. The company says it has identified and dealt with the method used, but it has not described that method.

**This is a separate event from the 2020 ransomware attack on Capcom.** None of the sources reviewed links the two.

## Technical Analysis

Capcom has not said how the intruder got in, which weakness was used, or when the access began. It noticed suspicious activity on October 19, 2026, and blocked the access that day.

The affected data falls into four overlapping groups. The three smaller groups are part of the first.

| Group | Size | Data |
|---|---|---|
| All affected records | 11,774,247 | Email address, account creation time, last login time, number of logins, and IP address at last login |
| Records with profile data | 43 | Date of birth, gender, country or region, and nickname |
| Accounts with changed passwords | 196 | Login password replaced without permission |
| Accounts with store pages opened | 19 (of the 196) | Name, telephone number, address, gender, date of birth, purchase history, inquiry history, and saved address book entries |

Capcom found no sign that information was taken through the other 177 accounts whose passwords were changed.

The company has not said how someone could change passwords without knowing the originals. Any explanation, such as a flaw in the reset process, would be a guess.

## Attack Chain

### Stage 1: Access to CAPCOM ID

The intruder reached customer data in the account system. The method and start date are not public.

### Stage 2: Exposure of Account Records

About 11.77 million email addresses and related account data were accessed. For 43 records, this included profile data.

### Stage 3: Password Changes

The passwords on 196 accounts were changed without authorization.

### Stage 4: Access to Store Pages

With 19 of those accounts, the intruder opened customer pages on e-Capcom.

## Impact Assessment

- **Most customers:** The main risk is fraud by email. A list of addresses known to belong to Capcom players is useful for convincing fake messages. Capcom warned that the data could be used to impersonate the company or its partners.
- **The 19 store customers:** Their contact details, dates of birth, and purchase history were exposed. Fraudulent messages or calls to them could be much more specific.
- **Services:** Games and services that use CAPCOM ID stayed available.
- **Business:** In its earnings call for the second quarter, Capcom said it expected only a limited effect on results for now. GameBusiness.jp reported on November 6 that the company did not disclose the cost of its response.

The figure of 11,774,247 counts records. Capcom does not say how many individual people they represent.

## Attribution

Unknown. Capcom refers only to an unauthorized third party. Help Net Security noted on October 23 that no group had claimed responsibility. Searches up to December 25, 2026, found no later claim, arrest, or official attribution.

The 2020 attack was a different kind of event. In that case, attackers entered through an old backup VPN device at Capcom's US subsidiary and used ransomware against internal systems. The group called itself Ragnar Locker. Capcom's final report in April 2021 confirmed that the information of 15,649 people had been compromised, and it said that online game systems were not involved.

## Timeline

### 2026-10-19 — Suspicious Activity Found

Capcom detects signs of unauthorized access to CAPCOM ID, blocks it, and confirms the intrusion.

### 2026-10-20 — Exposure Confirmed

Capcom confirms that customer data was affected and that passwords were changed. It sets up an incident response headquarters and informs its outside security oversight committee.

### 2026-10-21 — Authorities Told

Capcom reports the incident to the Osaka Prefectural Police and Japan's Personal Information Protection Commission.

### 2026-10-22 — Public Notice

Capcom publishes the number of affected records and apologizes.

### 2026-10-23 — Store Access Disclosed

Capcom adds that the e-Capcom pages of 19 accounts were opened. It says its investigation into the scope of the incident is complete.

### 2026-11-06 — Business Impact Reported

GameBusiness.jp reports Capcom's earnings call comments on the limited effect on results.

## Remediation & Mitigation

Capcom blocked the access, addressed the method used, and reset the 196 changed passwords. It said it would notify affected customers and continue to monitor CAPCOM ID and related services.

For people with a CAPCOM ID:

- Be wary of messages that claim to come from Capcom, especially those that ask you to log in, confirm details, or open an attachment. Go to the official site directly instead of following a link.
- If you cannot log in, or you receive a reset notice, use Capcom's support channels listed in its notice.
- Changing your password is a sensible precaution, although Capcom has not confirmed that any original passwords leaked. Do not reuse a password from another site (general advice).
- If your store page was among the 19, expect that callers or senders may know your address and past purchases.

For companies that run customer account systems (general advice):

- Alert on bulk reads of account records and on groups of password changes from unusual sources.
- Require a fresh check, such as a code sent to the customer, before a password or email address can be changed.
- Ask for the password again before showing addresses and order history.

## Sources & References

- [Capcom: Notice and Apology Regarding Customer Information Affected Through Unauthorized Access](https://www.capcom.co.jp/ir/english/news/html/e261022.html) — Capcom, 2026-10-22
- [Capcom: Update to Notice and Apology Regarding Customer Information Affected Through Unauthorized Access](https://www.capcom.co.jp/ir/english/news/html/e261023.html) — Capcom, 2026-10-23
- [Capcom: 4th Update Regarding Data Security Incident Due to Unauthorized Access: Investigation Results](https://www.capcom.co.jp/ir/english/news/html/e210413.html) — Capcom, 2021-04-13
- [BleepingComputer: Capcom confirms data breach affecting 11.7 million accounts](https://www.bleepingcomputer.com/news/security/capcom-confirms-data-breach-affecting-117-million-accounts/) — BleepingComputer, 2026-10-22
- [Help Net Security: Capcom data breach exposes 11.7 million account records](https://www.helpnetsecurity.com/2026/10/23/capcom-id-data-breach-11-million-records-exposed/) — Help Net Security, 2026-10-23
- [ITmedia NEWS: カプコン、1177万件漏えい 不正アクセスで](https://www.itmedia.co.jp/news/article/2610/22/2000002523/) — ITmedia NEWS, 2026-10-22
- [GameBusiness.jp: カプコン、約「1,177万件」の情報漏えいも業績への影響は「限定的」。決算説明で回答、対策費用の規模は明かさず](https://www.gamebusiness.jp/article/2026/11/06/28576.html) — GameBusiness.jp, 2026-11-06
