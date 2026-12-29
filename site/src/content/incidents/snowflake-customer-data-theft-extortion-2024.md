---
eventId: "TP-2024-0004"
title: "Snowflake Customer Data Thefts and Extortion, 2024"
date: 2024-04-14
attackType: "Data Breach"
severity: critical
sector: "Technology"
geography: "Global"
threatActor: "UNC5537"
attributionConfidence: A1
reviewStatus: draft_ai
confidenceGrade: A
generatedBy: new-threat-intel
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "shinyhunters"
tags:
  - "snowflake"
  - "unc5537"
  - "data-theft"
  - "extortion"
  - "infostealer"
  - "stolen-credentials"
  - "multi-factor-authentication"
  - "cloud"
  - "att"
  - "ticketmaster"
sources:
  - url: "https://justice.gov/opa/pr/canadian-man-pleads-guilty-hacking-us-cloud-storage-provider-and-extorting-its-customers"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/usao-wdwa/united-states-vs-connor-riley-moucka-and-john-erin-binns"
    publisher: "US Attorney's Office, Western District of Washington"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://s3.documentcloud.org/documents/25288984/1-moucka_connor_indictment.pdf"
    publisher: "US District Court, Western District of Washington"
    publisherType: government
    reliability: R1
    publicationDate: "2024-10-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/former-us-soldier-sentenced-hacking-and-extortion-scheme-exposed-sensitive-data-us"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/unc5537-snowflake-data-theft-extortion"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-06-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://medium.com/snowflake/detecting-and-preventing-unauthorized-user-access-d67be8bd66f6"
    publisher: "Snowflake"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-06-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://docs.snowflake.com/en/user-guide/security-mfa-rollout?lang=us"
    publisher: "Snowflake"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://sec.gov/Archives/edgar/data/732717/000073271724000046/t-20240506.htm"
    publisher: "AT&T"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-07-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sec.gov/Archives/edgar/data/1335258/000133525824000081/lyv-20240520.htm"
    publisher: "Live Nation Entertainment"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-05-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/guilty-plea-snowflake-hack-connor-riley-moucka"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cyberscoop.com/connor-moucka-guilty-snowflake-attack-spree/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cyberscoop.com/cameron-wagenius-att-snowflake-attacks-sentenced/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://bankinfosecurity.com/att-settles-us-fcc-snowflake-breach-probe-for-90m-a-33771"
    publisher: "BankInfoSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1589.001"
    techniqueName: "Credentials"
    tactic: "Reconnaissance"
    attack-version: "v19"
    confidence: probable
    evidence: "Snowflake says the credentials used had been bought or harvested with infostealing malware. Mandiant found that at least 79.7 percent of the accounts used had prior credential exposure."
  - techniqueId: "T1078.004"
    techniqueName: "Cloud Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant and the Justice Department say the intruders signed in to customers' cloud instances with stolen login credentials. The accounts involved did not have multi-factor authentication enabled."
  - techniqueId: "T1213.006"
    techniqueName: "Databases"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant observed the intruders running queries against customer databases, staging the results, and downloading them."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The Justice Department says the conspirators threatened to publish stolen data and received more than $2.5 million in ransom payments."
---

## Summary

In 2024, a small group used stolen usernames and passwords to sign in to the Snowflake accounts of many companies, copy the data stored there, and demand payment to keep it private. The US Justice Department says that at least 165 customers of the cloud data provider were compromised between February and October 2024, and that information about at least 100 million people was involved.

The intruders entered accounts that belonged to Snowflake's customers. Snowflake said in 2024 that it had no evidence of a vulnerability, misconfiguration, or breach of its own product as the cause, and the incident response company Mandiant found no evidence of a breach of Snowflake's enterprise environment. The accounts that were entered relied on a password alone. Many of those passwords had been captured earlier by infostealer malware on other computers.

On August 5, 2026, Connor Riley Moucka, 26, of Kitchener, Ontario, pleaded guilty to four counts: conspiracy, computer fraud, wire fraud, and aggravated identity theft. A second man named in the indictment, John Erin Binns, is not in US custody, and the charges against him remain allegations.

## Technical Analysis

**Whose systems were entered.** Snowflake customers keep their data in separate instances. Mandiant traced each of the intrusions it handled to compromised customer credentials. The Justice Department's headline refers to hacking a cloud storage provider, but its description of the method matches Mandiant's: stolen logins were used to reach data belonging to the provider's customers. The department does not name Snowflake in its release.

Snowflake did disclose one intrusion affecting an account of its own staff. Someone used a former employee's personal credentials to enter that person's demo accounts. Snowflake said these held no sensitive data and had no connection to its production or corporate systems. Unlike those systems, the demo accounts were not behind multi-factor authentication.

**Why a password was enough.** Mandiant, which tracks the intruders as UNC5537, identified three conditions shared by the affected accounts:

- Multi-factor authentication was not enabled.
- The stolen passwords still worked, in some cases years after they had been taken.
- No network allow list limited sign-ins to trusted locations.

At least 79.7 percent of the accounts used had an earlier credential exposure, according to Mandiant and Snowflake. The oldest infostealer infection linked to one of the credentials dated from November 2020. Mandiant named VIDAR, RISEPRO, REDLINE, RACOON STEALER, LUMMA, and METASTEALER as sources. In several cases the infected machine was a contractor's computer that was also used for games and pirated software.

**Tools.** The intruders used a reconnaissance utility that they called "rapeflake" and that Mandiant tracks as FROSTBITE. They also used DBeaver Ultimate, a legitimate database manager, to run queries. They connected through commercial VPN services and stored stolen data on rented servers and the MEGA file service.

## Attack Chain

### Stage 1: Collecting credentials

Passwords for Snowflake accounts came from infostealer infections or were bought. Mandiant saw no sign that they had come from Snowflake.

### Stage 2: Signing in

The intruders logged in as valid users. With no second factor and no network restriction, nothing else was needed.

### Stage 3: Finding and copying data

They listed the available tables, ran queries, placed results in temporary storage inside the customer's instance, and downloaded them.

### Stage 4: Extortion and sale

Victims were told that their data would be published unless they paid. The Justice Department says stolen data was also advertised on BreachForums, Exploit.in, XSS.is, and Telegram.

### Stage 5: Repeat extortion

In at least one case, Moucka threatened a victim a second time, using data about a government officer and relatives of a former officer.

## Impact Assessment

**Scale.** Mandiant said in June 2024 that it and Snowflake had notified about 165 potentially exposed organizations. The 2026 Justice Department release describes at least 165 customers as compromised. It puts the companies' actual losses above $9.5 million, ransom payments above $2.5 million, and Moucka's own proceeds at $495,000 or more.

**Data.** The stolen records included call and text histories, banking and payroll information, and passport, driver's license, Social Security, and Drug Enforcement Administration registration numbers.

**Named victims.** The Justice Department identifies no customer by name. Companies that press reports link to the thefts include:

- **AT&T**, which told regulators that files were taken from a third-party cloud platform between April 14 and 25, 2024. They held call and text records from May to October 2022 and from January 2, 2023, for nearly all of its wireless customers. The files did not contain the content of calls or texts, or customer names.
- **Ticketmaster**, whose parent Live Nation reported unauthorized activity in a third-party cloud database on May 20, 2024. A criminal offered what was claimed to be its user data for sale on May 27.
- **Santander, Advance Auto Parts, Neiman Marcus, and LendingTree**, all listed by The Record.

Neither regulatory filing names Snowflake.

**Regulatory cost.** In December 2026, AT&T settled a Federal Communications Commission (FCC) investigation of its breach. BankInfoSecurity reports that it will pay $15 million and spend $75 million on security. According to that report, the FCC found that multi-factor authentication had not been enabled and that a misconfiguration had left the company's limit on source IP addresses switched off.

## Attribution

**Convicted by plea.** Moucka admitted to conspiracy, computer fraud, wire fraud, and aggravated identity theft. The indictment lists "judische," "catist," and "waif" among his aliases.

**Charged.** The October 2024 indictment brought 20 counts against Moucka and Binns, who was then living in Turkey. It alleges that at least three victims paid a total of about 36 bitcoin. The case page of the US Attorney's Office, last updated on August 7, 2026, says that Binns is not in US custody. Allegations that go beyond Moucka's plea have not been proven in court.

**Related case.** Cameron John Wagenius, a former US soldier who pleaded guilty in 2025, was sentenced to 70 months in prison in September 2026 for hacking and extorting telecommunications companies. CyberScoop describes Moucka as one of his co-conspirators. The Justice Department's sentencing release does not mention Moucka or the cloud data thefts.

**Vendor view.** In June 2024, Mandiant assessed with moderate confidence that UNC5537's members were based in North America, with one collaborator in Turkey. The cluster should not be treated as another name for [ShinyHunters](/threat-actors/shinyhunters/).

## Timeline

### 2024-02 — Start of the admitted conduct

The Justice Department dates the thefts from February to October 2024. The indictment alleges that the conspiracy began by November 2023.

### 2024-04-14 — AT&T files begin to be taken

AT&T gives April 14 to 25 as the period of theft and says it learned of the claim on April 19.

### 2024-05-30 — Snowflake publishes guidance

Snowflake issues detection and hardening advice for customers.

### 2024-06-10 — Mandiant publishes its findings

The company describes UNC5537, the three shared weaknesses, and about 165 notified organizations.

### 2024-07-12 — AT&T discloses

The Justice Department had twice determined that public disclosure should be delayed.

### 2024-10-10 — Indictment filed

Moucka and Binns are charged in the Western District of Washington.

### 2024-10-30 — Moucka arrested

He is detained in Kitchener, Ontario, at the request of the United States, according to CyberScoop.

### 2025-07-03 — First US court appearance

Moucka, who had consented to extradition in March, pleads not guilty and stays in custody.

### 2026-08-05 — Guilty plea

He pleads guilty to four counts. Sentencing was set for October 27, 2026. Aggravated identity theft carries a mandatory minimum of two years, and the other counts carry a combined maximum of 30. No report of a sentence for Moucka, or of a new hearing date, was found as of December 24, 2026.

### 2026-09-25 — Wagenius sentence announced

The 70-month term comes with $294,978 in restitution.

### 2026-12 — AT&T settles with the FCC

The settlement covers the 2024 theft of call and text records.

## Remediation & Mitigation

Snowflake has since been phasing out password-only sign-ins. Its published schedule required a second factor for people signing in to its web interface with a password between September 2025 and January 2026. A final phase, dated August to October 2026, ends password-only access for all human users and moves older service accounts away from passwords. The dates are estimates and apply account by account. Reader and trial accounts are excluded.

For organizations that use Snowflake or a similar cloud data service:

- Require multi-factor authentication or single sign-on for every person, and use keys or tokens in place of passwords for automated accounts.
- Restrict sign-ins with network policies so that a stolen credential does not work from an unknown address.
- Rotate credentials on a schedule, and at once when one appears in infostealer data. Include contractors' accounts, demo accounts, and those of former staff.
- Review login and query history for unfamiliar client programs, new source addresses, broad table listings, and large exports. Mandiant and Snowflake have published hunting queries and indicators for this campaign.
- Keep only the data that is needed, and separate the most sensitive tables from general access.

A cloud provider's own security does not protect an account whose password has already been stolen. Under the shared model these services use, the customer must turn on and enforce the controls for its own users.

## Sources & References

- [U.S. Department of Justice: Canadian Man Pleads Guilty to Hacking U.S. Cloud Storage Provider and Extorting Its Customers for Millions](https://justice.gov/opa/pr/canadian-man-pleads-guilty-hacking-us-cloud-storage-provider-and-extorting-its-customers) — U.S. Department of Justice, 2026-08-05
- [US Attorney's Office, Western District of Washington: United States vs. Connor Riley Moucka and John Erin Binns](https://www.justice.gov/usao-wdwa/united-states-vs-connor-riley-moucka-and-john-erin-binns) — US Attorney's Office, Western District of Washington, 2026-08-07
- [US District Court, Western District of Washington: Indictment, United States v. Moucka and Binns, No. CR24-180 LK](https://s3.documentcloud.org/documents/25288984/1-moucka_connor_indictment.pdf) — US District Court, Western District of Washington, 2024-10-10
- [U.S. Department of Justice: Former U.S. Soldier Sentenced for Hacking and Extortion Scheme That Exposed Sensitive Data of U.S. Government Official](https://www.justice.gov/opa/pr/former-us-soldier-sentenced-hacking-and-extortion-scheme-exposed-sensitive-data-us) — U.S. Department of Justice, 2026-09-25
- [Mandiant: UNC5537 Targets Snowflake Customer Instances for Data Theft and Extortion](https://cloud.google.com/blog/topics/threat-intelligence/unc5537-snowflake-data-theft-extortion) — Mandiant, 2024-06-10
- [Snowflake: Detecting and Preventing Unauthorized User Access](https://medium.com/snowflake/detecting-and-preventing-unauthorized-user-access-d67be8bd66f6) — Snowflake, 2024-06-10
- [Snowflake: Planning for the deprecation of single-factor password sign-ins](https://docs.snowflake.com/en/user-guide/security-mfa-rollout?lang=us) — Snowflake, 2026-12-24
- [AT&T: Form 8-K, Item 1.05 Material Cybersecurity Incidents](https://sec.gov/Archives/edgar/data/732717/000073271724000046/t-20240506.htm) — AT&T, 2024-07-12
- [Live Nation Entertainment: Form 8-K, Item 8.01 Other Events](https://www.sec.gov/Archives/edgar/data/1335258/000133525824000081/lyv-20240520.htm) — Live Nation Entertainment, 2024-05-31
- [The Record: Canadian man pleads guilty to Snowflake hacks that led to 165 breaches](https://therecord.media/guilty-plea-snowflake-hack-connor-riley-moucka) — The Record, 2026-08-05
- [CyberScoop: Snowflake hacker pleads guilty, faces up to 32 years in prison](https://cyberscoop.com/connor-moucka-guilty-snowflake-attack-spree/) — CyberScoop, 2026-08-05
- [CyberScoop: Army soldier sentenced for spree of attacks on AT&T, Snowflake and other major companies](https://cyberscoop.com/cameron-wagenius-att-snowflake-attacks-sentenced/) — CyberScoop, 2026-09-25
- [BankInfoSecurity: AT&T Settles US FCC Snowflake Breach Probe for $90M](https://bankinfosecurity.com/att-settles-us-fcc-snowflake-breach-probe-for-90m-a-33771) — BankInfoSecurity, 2026-12-21
