---
name: "ShinyHunters"
aliases:
  - "SH"
  - "UNC6240"
affiliation: "Cybercriminal"
motivation: "Financial"
status: active
country: "Unknown"
firstSeen: "2020"
lastSeen: "2026"
targetSectors:
  - "Technology"
  - "E-Commerce"
  - "Telecommunications"
  - "Financial Services"
  - "Healthcare"
  - "Education"
  - "Government"
targetGeographies:
  - "Global"
  - "United States"
  - "India"
  - "Europe"
tools:
  - "JSP web shells"
  - "SIDEEYE"
  - "Neo-reGeorg"
  - "MeshAgent"
  - "Chisel"
  - "Rclone"
  - "Modified AuraInspector"
mitreMappings:
  - techniqueId: "T1566.004"
    techniqueName: "Spearphishing Voice"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Sekoia describes callers posing as IT support who persuaded employees to authorize a malicious connected app in Salesforce, and later voice phishing against single sign-on accounts."
  - techniqueId: "T1078.004"
    techniqueName: "Cloud Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "BleepingComputer's sources said the 2026 Hims & Hers theft used a compromised Okta SSO account to reach the company's Zendesk instance, within a wider campaign against SSO accounts."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google reports that UNC6240 exploited Oracle PeopleSoft CVE-2026-35273 as a zero-day in May and June 2026 and resumed mass exploitation in September 2026."
  - techniqueId: "T1505.003"
    techniqueName: "Web Shell"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google found JSP web shells deployed on dozens of PeopleSoft systems in the September 2026 wave."
  - techniqueId: "T1213.003"
    techniqueName: "Code Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Sekoia, citing earlier research, describes the group searching company GitHub repositories for exposed credentials and API keys."
  - techniqueId: "T1213.004"
    techniqueName: "Customer Relationship Management Software"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Sekoia describes bulk export of Salesforce records through the API after victims authorized a malicious connected app."
  - techniqueId: "T1530"
    techniqueName: "Data from Cloud Storage"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Sekoia describes early access through misconfigured AWS S3 buckets, and the Department of Justice says stolen logins were used to reach victims' cloud storage."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The Department of Justice alleges that one defendant demanded more than $30 million from at least 30 victims and received more than $6.9 million."
attributionConfidence: A2
attributionRationale: "US prosecutors have convicted one early member and charged two more alleged members in an indictment unsealed on 2026-12-21. The FBI and Dutch police announced the September 2026 arrest of an alleged leader. Google tracks the current extortion cluster as UNC6240. The name is also used as a brand for intrusions by other crews, so individual claims need separate confirmation."
reviewStatus: "draft_ai"
generatedBy: "dangermouse-bot"
generatedDate: 2026-04-20
tags:
  - "cybercriminal"
  - "shinyhunters"
  - "unc6240"
  - "data-breach"
  - "cloud"
  - "extortion"
  - "voice-phishing"
  - "oracle-peoplesoft"
sources:
  - url: "https://www.justice.gov/usao-wdwa/pr/two-members-shinyhunters-hacking-group-and-founders-breachforums-indicted"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-21"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.justice.gov/usao-wdwa/pr/member-notorious-international-hacking-crew-sentenced-prison"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2024-01-09"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.justice.gov/usao-wdwa/pr/canadian-pleads-guilty-hacking-us-cloud-storage-provider-and-extorting-its-customers"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-05"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.ic3.gov/PSA/2026/PSA260515"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-15"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.fbi.gov/video-repository/shinyhunters-arrested-092926.mp4/view"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-28"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.politie.nl/nieuws/2026/september/29/11-verdachte-aangehouden-in-onderzoek-naar-hackersgroep-shinyhunters.html"
    publisher: "Dutch National Police"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-29"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://cert.europa.eu/blog/european-commission-cloud-breach-trivy-supply-chain"
    publisher: "CERT-EU"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-02"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/shinyhunters-renewed-mass-exploitation-campaign-targeting-oracle-peoplesoft"
    publisher: "Google Threat Intelligence Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-25"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.sekoia.com/blog/gotta-breach-em-all-the-journey-of-shinyhunters"
    publisher: "Sekoia"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-10-01"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://krebsonsecurity.com/2026/12/alleged-shinyhunters-members-indicted-as-murder-for-hire-details-emerge/"
    publisher: "KrebsOnSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/shinyhunters-fbi-breach-exposed-sensitive-data-of-at-least-100-000-people/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-10"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.nextgov.com/cybersecurity/2026/10/fbi-arrests-another-shinyhunters-suspect-after-massive-breach-employee-data/416532/"
    publisher: "Nextgov/FCW"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-09"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/shinyhunters-hacked-clop-leak-site-using-grav-cms-path-traversal-flaw/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-25"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/mckesson-discloses-breach-after-shinyhunters-claims-patient-data-theft/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-28"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/hims-and-hers-warns-of-data-breach-after-zendesk-support-ticket-breach/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-03"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/unc5537-snowflake-data-theft-extortion"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-06-10"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.nextgov.com/cybersecurity/2026/10/cybersecurity-executive-who-helped-hacking-victims-arrested-federal-extortion-charges/416545/"
    publisher: "Nextgov/FCW"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-10"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://haveibeenpwned.com/Breach/McKesson"
    publisher: "Have I Been Pwned"
    publisherType: community
    reliability: R2
    publicationDate: "2026-09-10"
    accessDate: "2026-12-23"
    archived: false
---

## Executive Summary

ShinyHunters is a cybercriminal name associated with large-scale data theft and extortion since 2020. The group first sold stolen databases on criminal forums. It later moved to extortion, ran the BreachForums marketplace, and in 2025 and 2026 combined voice phishing, abuse of cloud and software-as-a-service accounts, and exploitation of Oracle PeopleSoft.

The name covers more than one set of people. Google tracks the extortion cluster that has consistently used it in 2025 and 2026 as UNC6240. Sekoia describes ShinyHunters as a brand that often monetizes data taken by other crews, so a claim made under the name does not show that one team carried out the whole intrusion.

In September 2026 the group breached the FBI's recruitment portal. The same month Dutch police arrested a man the FBI calls one of its alleged leaders, and in October the FBI announced a further arrest. On December 21, 2026, the US Department of Justice unsealed charges against two French nationals over earlier activity. New intrusions and extortion were still being reported in the autumn of 2026.

## Notable Campaigns

### Database thefts, 2020 to 2021

US prosecutors allege that the group formed by January 2020, was based in France, and stole data from more than 60 companies in 2020 and 2021. The Justice Department says the data was offered for sale on dark web forums. Sekoia lists Tokopedia, with about 91 million records, and Wattpad, with roughly 270 million, among the 2020 victims.

### BreachForums, 2023 to 2025

US prosecutors allege that two French nationals ran BreachForums from June 2023 to June 2025. The forum had more than 292,000 members by March 2025, according to the Justice Department.

### Snowflake customer data, 2024

Attackers used stolen credentials to enter Snowflake customer accounts that lacked multi-factor authentication. Mandiant tracks the intruders as UNC5537, a cluster it assesses to be based mainly in North America. UNC5537 is not another name for ShinyHunters: Sekoia says the people behind those intrusions were not part of the group's historic core. In its account, ShinyHunters served mainly as a brand, data broker, and extortion outlet, including for an advertised set of 560 million Ticketmaster records.

Connor Riley Moucka of Canada pleaded guilty in August 2026 to four US counts over the thefts. The Justice Department said the conspiracy compromised more than 165 organizations and collected over $2.5 million in ransom. Its release refers to the provider only as a US software-as-a-service company, and it does not describe Moucka as a ShinyHunters member.

### Salesforce data theft, 2025

Callers posing as IT support persuaded employees to authorize a malicious application in their company's Salesforce environment, which allowed bulk export of customer records. KrebsOnSecurity names Google, Cisco, Adidas, Qantas, and Allianz Life among those affected. In August 2025 a Telegram channel announced an alliance of ShinyHunters, Scattered Spider, and Lapsus$ under the name Scattered Lapsus$ Hunters. Interviews cited by Sekoia dispute how close that relationship was.

### Leak-site extortion, early 2026

On March 28, 2026, ShinyHunters published data stolen from the [European Commission's cloud environment](/incidents/european-commission-trivy-breach-2026/). CERT-EU linked the initial access to the Trivy supply-chain compromise, which has been publicly attributed to [TeamPCP](/threat-actors/teampcp/), and described ShinyHunters as the group that released the data. BleepingComputer also connected the group to the theft of [Hims & Hers support tickets](/incidents/hims-hers-shinyhunters-breach-2026/) through a compromised single sign-on account.

### Canvas learning platform, May 2026

The FBI issued a public alert on May 15, 2026, after ShinyHunters claimed an attack on a learning management system. KrebsOnSecurity reported that the [Instructure Canvas breach](/incidents/instructure-canvas-free-for-teacher-account-compromise-2026/) involved 275 million records from more than 8,800 educational institutions, and that Instructure acknowledged paying an undisclosed amount.

### Oracle PeopleSoft, May to September 2026

Google says UNC6240 exploited [CVE-2026-35273](/zero-days/oracle-peoplesoft-enterprise-peopletools-cve-2026-35273/) as a zero-day between May 27 and June 9, 2026, mostly against higher education. A second wave, reported on September 25, used a modified exploit to pass web application firewall rules at organizations that had not patched. Google found web shells on dozens of systems in several sectors, including healthcare and government.

### McKesson, August 2026

McKesson said it discovered on August 25, 2026, that data had been taken through third-party applications. ShinyHunters claimed about 284 million patient-related records and demanded roughly $55 million. The group said that number counts database rows, not people. McKesson did not say which data was stolen when it disclosed the incident. The group later published a large data set, in which Have I Been Pwned counted 6.4 million unique email addresses along with names, contact details, and health data.

### Clop leak site, September 2026

ShinyHunters broke into the leak site of the [Clop extortion group](/threat-actors/cl0p-group/) through CVE-2026-42608, a path traversal flaw in the Grav content management system, and demanded payment. It claimed to have taken source code, server logs, and the private keys of the site's Tor address. Clop confirmed that its software was not fully updated, moved to a new address, and said the server held only website content.

### FBI recruitment portal, September 2026

On September 22, 2026, the group claimed the theft of 2 to 3 terabytes of data after [breaching FBIJobs.gov](/incidents/fbi-fbijobs-peoplesoft-shinyhunters-breach-2026/). The FBI later told Congress that at least 100,000 people were affected. ShinyHunters said it had used a new PeopleSoft zero-day, while the FBI blamed a contractor that had not installed an available patch.

## Technical Capabilities

**Access to accounts.** Early members built fake login pages and sent phishing emails to company employees, according to the Justice Department. Later operations relied on credentials from infostealer malware, and then on phone calls that impersonate IT support to capture single sign-on access or have a malicious application approved.

**Searching for secrets.** The group has looked for exposed tokens and keys in GitHub repositories, misconfigured cloud storage, support tickets, and customer records. It uses what it finds to enter further systems.

**Exploitation of software flaws.** The PeopleSoft campaigns show that the group also uses vulnerabilities, including one unknown to the vendor at the time. Google observed JSP web shells, the SIDEEYE backdoor on Windows servers, the Neo-reGeorg tunneling tool, and MeshAgent for remote access. About a quarter of the attackers' commands ran with the highest system privileges.

**Data theft.** Sekoia reports bulk export through application interfaces and use of Rclone to move files.

**Pressure on victims.** The FBI says the group sends extortion emails, makes threatening calls and texts to victims and their relatives, and uses swatting. It may also claim to hold compromising material that does not exist. Stolen data is posted on successive versions of a Tor leak site. Sekoia reported no confirmed victims of the group's announced ransomware, shinysp1d3r, as of mid-2026.

## Attribution

The people charged or convicted so far come from different periods and countries, and no official source assigns the current group to one country.

**Convicted.** Sebastien Raoult, a French national, was arrested in Morocco in 2022 and extradited to the United States in January 2023. On January 9, 2024, Raoult was sentenced to three years in prison and ordered to pay more than $5 million in restitution for conspiracy to commit wire fraud and aggravated identity theft.

**Charged in the United States.** An indictment returned in December 2025 and unsealed on December 21, 2026, names two French nationals:

- Adel Zohair El Mainy is charged with conspiracy, conspiracy to commit wire fraud, wire fraud, and aggravated identity theft. Prosecutors allege that El Mainy extorted at least 30 organizations between July 2023 and June 2025, demanding more than $30 million and receiving more than $6.9 million.
- Rafael Lenoir is charged with conspiracy and conspiracy to commit wire fraud.

Both are in custody in France, where they also face prosecution. The Justice Department says El Mainy was arrested in June 2025 and Lenoir in September 2025. KrebsOnSecurity gives June 2025 for both, spells Lenoir's first name Raphael, and lists Lenoir as a year older than the Justice Department does. The charges are allegations, and the release does not connect either defendant to the 2026 intrusions.

**Suspect held in the Netherlands.** Dutch police arrested a 24-year-old man on September 15, 2026, on suspicion of taking part in a criminal organization. They did not name him. The FBI said he is one of the alleged leaders, and that the suspect and associates allegedly breached more than 140 organizations and took at least $70 million in extortion payments. He is also suspected of trying to arrange two killings abroad, which police describe as separate from the ShinyHunters investigation. At a hearing on December 21, prosecutors alleged that he led the group from March 2025 to September 2026, KrebsOnSecurity reported. He denied the murder-for-hire allegations and described his work for the group as server maintenance. The court kept him in custody.

**Other arrests.** FBI Director Kash Patel announced on October 9, 2026, that another suspected co-conspirator had been arrested, without giving a name or charges. Nextgov/FCW reported that a cybersecurity executive had been charged with two extortion-related offenses. The complaint was sealed, and officials had not publicly tied that case to ShinyHunters. Reuters, as cited by Nextgov/FCW, reported that another suspected member had been detained in Jordan and was cooperating with investigators.

## MITRE ATT&CK Profile

### Initial Access

T1566.004 - Phishing: Spearphishing Voice: Callers pose as IT support to obtain single sign-on access or approval of a malicious application.

T1078.004 - Valid Accounts: Cloud Accounts: Compromised single sign-on accounts give access to cloud data platforms and support systems.

T1190 - Exploit Public-Facing Application: UNC6240 exploited CVE-2026-35273 in internet-facing PeopleSoft servers.

### Persistence

T1505.003 - Server Software Component: Web Shell: JSP web shells were placed on compromised PeopleSoft servers.

### Collection

T1213.003 - Data from Information Repositories: Code Repositories: Company repositories are searched for credentials and API keys.

T1213.004 - Data from Information Repositories: Customer Relationship Management Software: Salesforce records are exported in bulk.

T1530 - Data from Cloud Storage: Data is taken from misconfigured or credential-accessible cloud storage.

### Impact

T1657 - Financial Theft: Victims are extorted under threat of publication, and stolen data is sold.

## Sources & References

- [U.S. Department of Justice: Two Members of ShinyHunters Hacking Group and Founders of BreachForums Indicted](https://www.justice.gov/usao-wdwa/pr/two-members-shinyhunters-hacking-group-and-founders-breachforums-indicted) — U.S. Department of Justice, 2026-12-21
- [U.S. Department of Justice: Member of Notorious International Hacking Crew Sentenced to Prison](https://www.justice.gov/usao-wdwa/pr/member-notorious-international-hacking-crew-sentenced-prison) — U.S. Department of Justice, 2024-01-09
- [U.S. Department of Justice: Canadian Pleads Guilty to Hacking U.S. Cloud Storage Provider and Extorting Its Customers](https://www.justice.gov/usao-wdwa/pr/canadian-pleads-guilty-hacking-us-cloud-storage-provider-and-extorting-its-customers) — U.S. Department of Justice, 2026-08-05
- [FBI: ShinyHunters: Cyber Criminal Group Attacks Learning Management System](https://www.ic3.gov/PSA/2026/PSA260515) — FBI, 2026-05-15
- [FBI: FBI Announces ShinyHunters Arrest](https://www.fbi.gov/video-repository/shinyhunters-arrested-092926.mp4/view) — FBI, 2026-09-28
- [Dutch National Police: Verdachte aangehouden in onderzoek naar hackersgroep ShinyHunters](https://www.politie.nl/nieuws/2026/september/29/11-verdachte-aangehouden-in-onderzoek-naar-hackersgroep-shinyhunters.html) — Dutch National Police, 2026-09-29
- [CERT-EU: European Commission Cloud Breach: A Supply-Chain Compromise](https://cert.europa.eu/blog/european-commission-cloud-breach-trivy-supply-chain) — CERT-EU, 2026-04-02
- [Google Threat Intelligence Group: ShinyHunters Renewed Mass Exploitation Campaign Targeting Oracle PeopleSoft](https://cloud.google.com/blog/topics/threat-intelligence/shinyhunters-renewed-mass-exploitation-campaign-targeting-oracle-peoplesoft) — Google Threat Intelligence Group, 2026-09-25
- [Sekoia: Gotta Breach 'Em All! The Journey of ShinyHunters](https://www.sekoia.com/blog/gotta-breach-em-all-the-journey-of-shinyhunters) — Sekoia, 2026-10-01
- [KrebsOnSecurity: Alleged ShinyHunters Members Indicted as Murder-for-Hire Details Emerge](https://krebsonsecurity.com/2026/12/alleged-shinyhunters-members-indicted-as-murder-for-hire-details-emerge/) — KrebsOnSecurity, 2026-12-21
- [BleepingComputer: ShinyHunters FBI Breach Exposed Sensitive Data of at Least 100,000 People](https://www.bleepingcomputer.com/news/security/shinyhunters-fbi-breach-exposed-sensitive-data-of-at-least-100-000-people/) — BleepingComputer, 2026-12-10
- [Nextgov/FCW: FBI Arrests Another ShinyHunters Suspect After Massive Breach of Employee Data](https://www.nextgov.com/cybersecurity/2026/10/fbi-arrests-another-shinyhunters-suspect-after-massive-breach-employee-data/416532/) — Nextgov/FCW, 2026-10-09
- [BleepingComputer: ShinyHunters Hacked Clop Leak Site Using Grav CMS Path Traversal Flaw](https://www.bleepingcomputer.com/news/security/shinyhunters-hacked-clop-leak-site-using-grav-cms-path-traversal-flaw/) — BleepingComputer, 2026-09-25
- [BleepingComputer: McKesson Discloses Breach After ShinyHunters Claims Patient Data Theft](https://www.bleepingcomputer.com/news/security/mckesson-discloses-breach-after-shinyhunters-claims-patient-data-theft/) — BleepingComputer, 2026-08-28
- [BleepingComputer: Hims & Hers Warns of Data Breach](https://www.bleepingcomputer.com/news/security/hims-and-hers-warns-of-data-breach-after-zendesk-support-ticket-breach/) — BleepingComputer, 2026-04-03
- [Mandiant: UNC5537 Targets Snowflake Customer Instances for Data Theft and Extortion](https://cloud.google.com/blog/topics/threat-intelligence/unc5537-snowflake-data-theft-extortion) — Mandiant, 2024-06-10
- [Nextgov/FCW: Cybersecurity Executive Who Helped Hacking Victims Arrested on Federal Extortion Charges](https://www.nextgov.com/cybersecurity/2026/10/cybersecurity-executive-who-helped-hacking-victims-arrested-federal-extortion-charges/416545/) — Nextgov/FCW, 2026-10-10
- [Have I Been Pwned: McKesson Data Breach](https://haveibeenpwned.com/Breach/McKesson) — Have I Been Pwned, 2026-09-10
