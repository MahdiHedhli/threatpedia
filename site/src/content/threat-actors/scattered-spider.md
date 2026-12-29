---
name: "Scattered Spider"
aliases:
  - "UNC3944"
  - "0ktapus"
  - "Roasted 0ktapus"
  - "Scatter Swine"
  - "Muddled Libra"
  - "Octo Tempest"
  - "Storm-0875"
  - "Star Fraud"
affiliation: "Cybercriminal (English-speaking)"
motivation: "Financial"
status: active
country: "United States / United Kingdom"
firstSeen: "2022"
lastSeen: "2025"
targetSectors:
  - "Telecommunications"
  - "Technology"
  - "Business Process Outsourcing"
  - "Hospitality"
  - "Financial Services"
  - "Retail"
  - "Transportation"
  - "Healthcare"
targetGeographies:
  - "United States"
  - "United Kingdom"
  - "Global"
tools:
  - "Phishing kits"
  - "BlackCat/ALPHV ransomware"
  - "DragonForce ransomware"
  - "RattyRAT"
  - "Raccoon Stealer"
  - "VIDAR Stealer"
  - "AnyDesk"
  - "Teleport.sh"
  - "ScreenConnect"
  - "TeamViewer"
  - "Tailscale"
  - "Ngrok"
  - "Mimikatz"
mitreMappings:
  - techniqueId: "T1566.002"
    techniqueName: "Spearphishing Link"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "U.S. prosecutors describe mass text messages that led employees to lookalike login pages, and Group-IB found the same method in the 0ktapus campaign."
  - techniqueId: "T1566.004"
    techniqueName: "Spearphishing Voice"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint FBI and CISA advisory describes phone calls to IT help desks to obtain password resets."
  - techniqueId: "T1684.001"
    techniqueName: "Impersonation"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint FBI and CISA advisory reports actors posing as employees to help desks, and as help desk staff to employees."
  - techniqueId: "T1621"
    techniqueName: "Multi-Factor Authentication Request Generation"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint FBI and CISA advisory lists repeated push notifications, known as MFA fatigue."
  - techniqueId: "T1556.006"
    techniqueName: "Multi-Factor Authentication"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint FBI and CISA advisory reports that help desk staff were persuaded to move a victim's MFA to a device the attackers control."
  - techniqueId: "T1136"
    techniqueName: "Create Account"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint FBI and CISA advisory reports new identities created inside victim environments."
  - techniqueId: "T1219"
    techniqueName: "Remote Access Tools"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint FBI and CISA advisory names AnyDesk, Teleport.sh, ScreenConnect, TeamViewer, and other legitimate remote access tools."
  - techniqueId: "T1567.002"
    techniqueName: "Exfiltration to Cloud Storage"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint FBI and CISA advisory reports data sent to MEGA and Amazon S3."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint FBI and CISA advisory reports encryption of VMware ESXi servers and use of DragonForce ransomware."
attributionConfidence: A1
attributionRationale: "Seven people have been sentenced in U.S. and UK cases tied to the group, after guilty pleas; the UK National Crime Agency calls two of them leading members. The U.S. Justice Department names the group in announcing charges against two people. A joint advisory by the FBI, CISA, and partners describes its methods. The name covers a loose set of people, so not every similar intrusion is theirs."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: 2026-04-16
tags:
  - "cybercriminal"
  - "scattered-spider"
  - "social-engineering"
  - "sim-swapping"
  - "ransomware"
  - "english-speaking"
sources:
  - url: "https://www.ic3.gov/CSA/2025/250729.pdf"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2025-07-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.nationalcrimeagency.gov.uk/news/two-sentenced-for-hacking-transport-for-london-in-uk-s-biggest-ever-cyber-crime-case"
    publisher: "UK National Crime Agency"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cps.gov.uk/national-news/news/cyberhackers-who-targeted-tfl-jailed-more-five-years-each"
    publisher: "UK Crown Prosecution Service"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/usao-cdca/pr/british-national-sentenced-6-years-federal-prison-hacking-companies-and-stealing-least"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/alleged-member-criminal-cyber-hacking-group-scattered-spider-arrested-finland-and-extradited"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/usao-nj/pr/united-kingdom-national-charged-connection-multiple-cyber-attacks-including-critical"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2025-09-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/usao-mdfl/pr/palm-coast-hacker-sentenced-10-years-prison"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2025-08-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/usao-cdca/pr/5-defendants-charged-federally-running-scheme-targeted-victim-companies-phishing-text"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2024-11-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nationalcrimeagency.gov.uk/news/retail-cyber-attacks-nca-arrest-four-for-attacks-on-m-s-co-op-and-harrods"
    publisher: "UK National Crime Agency"
    publisherType: government
    reliability: R1
    publicationDate: "2025-07-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2023/10/25/octo-tempest-crosses-boundaries-to-facilitate-extortion-encryption-and-destruction/"
    publisher: "Microsoft Security"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-10-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/last-of-five-defendants-sentenced-in-us-scattered-spider-hacking-case/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securityboulevard.com/2026/10/arachnophobia-how-fear-branding-and-bad-attribution-distorted-the-com/"
    publisher: "Security Boulevard"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/mgm-resorts-ransomware-attack-led-to-100-million-loss-data-theft/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2023-10-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/caesars-entertainment-confirms-ransom-payment-customer-data-theft/amp/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2023-09-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.helpnetsecurity.com/2022/08/25/0ktapus-twilio-cloudflare-phishers-targets/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2022-08-25"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

Scattered Spider is a loose group of English-speaking cybercriminals, many of them teenagers or in their early twenties when they were charged. Vendors also track it as UNC3944, Octo Tempest, and Muddled Libra. It breaks into large companies by deceiving people: employees receive fake login links by text message, and IT help desks receive calls from someone posing as a colleague who needs a password reset. The group then steals data, demands payment, and in some cases encrypts servers.

It is best known for the 2023 attacks on MGM Resorts and Caesars Entertainment. Since then the courts have caught up with several members. In July 2026 two men were each sentenced in London to five and a half years for the 2024 attack on Transport for London (TfL). By November 2026 all five defendants in a U.S. case linked to the group had been sentenced, with terms from two to ten years. Another suspect was extradited from Finland to Chicago in June 2026 and is presumed innocent.

The UK National Crime Agency (NCA) says that arresting the two men sentenced in London in effect stopped the group's activity. One security researcher wrote in October 2026 that activity under the name had largely gone quiet after the arrests, while the same methods and many of the same people carried on under other names.

## Notable Campaigns

### 2022: 0ktapus Phishing

A text message campaign sent employees to copies of their own company's Okta login page. Group-IB found 9,931 stolen user credentials and identified 136 victim organizations, 114 of them in the United States. Twilio and Cloudflare were among the targets. Most victims provided IT, software, or cloud services.

### 2023: MGM Resorts and Caesars Entertainment

Microsoft says the group became an affiliate of the [BlackCat/ALPHV](/threat-actors/blackcat-alphv/) ransomware service in mid-2023. In September, MGM Resorts was hit by an attack that encrypted more than 100 ESXi servers, according to BleepingComputer. MGM told investors that it expected the incident to reduce earnings by about $100 million.

Caesars Entertainment disclosed a theft of customer data the same month. The Wall Street Journal reported that Caesars paid about $15 million, half of the original demand. The company's filing implied a payment but gave no amount and named no attacker; Bloomberg reported that Scattered Spider was responsible.

### 2024: Transport for London

Attackers were inside TfL's network from 2024-08-31 to 2024-09-03. The NCA says 148 systems became inoperable and all 27,000 employees had to attend an office to reset their passwords. Data from the Oyster card refund system was accessed. TfL put its losses and recovery costs at £29 million.

### 2025: Retailers and Other Companies

The [Marks & Spencer](/incidents/marks-spencer-scattered-spider-2025/), Co-op, and Harrods attacks took place in April 2025. Security researcher Jon DiMaggio ties that wave to Scattered Spider and the [DragonForce](/threat-actors/dragonforce/) ransomware service. M&S has not confirmed the Scattered Spider link. The NCA arrested four people aged 17 to 20 on 2025-07-10. Its statement did not name them or the group, and no report of charges was found as of 2026-12-24.

A U.S. complaint alleges that the group stole data from a luxury jewelry retailer in May 2025 and demanded about $8 million in cryptocurrency. According to the Justice Department, the retailer did not pay but lost at least $2 million.

Scattered Lapsus$ Hunters, a brand formed in 2025, combines the names of Scattered Spider, [Lapsus$](/threat-actors/lapsus/), and [ShinyHunters](/threat-actors/shinyhunters/). DiMaggio treats that brand as a coordination layer, not as a separate intrusion group.

## Technical Capabilities

The joint advisory by the FBI, CISA, and partners in Canada, Australia, and the United Kingdom was last updated on 2025-07-29. It draws on FBI investigations up to June 2025.

- **Getting in.** Callers first learn what a help desk asks for before it resets a password. They then pose as an employee, obtain the reset, and have the multifactor login moved to their own device. Other routes are text message phishing, repeated login prompts, SIM swaps, bought credentials, and access through trusted suppliers.
- **Staying in.** The group creates new accounts, backed at times by fake social media profiles, and installs legitimate remote access tools such as AnyDesk, Teleport.sh, and ScreenConnect. Microsoft has also seen it use the accounts of security staff to switch off security products.
- **Watching the response.** Members search Slack, Microsoft Teams, and Exchange for signs that they have been noticed, and join incident response calls.
- **Taking data.** Stolen files go to MEGA or Amazon S3. Where a victim uses Snowflake, the attackers use that access to extract large volumes quickly.
- **Encrypting.** The advisory names DragonForce and reports encryption of VMware ESXi servers.

Microsoft adds that the group has sometimes used threats of physical harm, citing home addresses and family names, to force people to hand over credentials.

### Defensive priorities

- Require help desks to verify callers through a second, known channel before any password or MFA reset.
- Use phishing-resistant MFA, and alert on newly enrolled devices and risky logins.
- Allow only approved remote access tools.
- Hold incident calls on a separate channel and confirm who has joined.

## Attribution

Scattered Spider is a name given by CrowdStrike to a pattern of intrusions, not a gang with a fixed membership. DiMaggio describes it as one cluster within The Com, a decentralized online criminal ecosystem. DiMaggio warns against assigning an attack to the group only because a help desk was called.

### Convictions

| Person | Court | Outcome |
| --- | --- | --- |
| Thalha Jubair | Woolwich Crown Court, UK | Five years six months, 2026-07-16, for the TfL attack |
| Owen Flowers | Woolwich Crown Court, UK | Five years six months, 2026-07-16, for the TfL attack and offenses against two U.S. health systems |
| Noah Michael Urban | U.S. federal court, Florida | Ten years and $13 million in restitution, August 2025 |
| Joel Martin Evans | U.S. federal court | Two years |
| Evans Onyeaka Osiebo | U.S. federal court, California | 45 months, 2026-08-14 |
| Ahmed Hossam Eldin Elbadawy | U.S. federal court, California | 45 months, 2026-09-18 |
| Tyler Robert Buchanan | U.S. federal court, California | Six years, 2026-11-17 |

All seven pleaded guilty. The NCA calls Jubair and Flowers leading members of Scattered Spider. The UK Crown Prosecution Service (CPS) says that both claimed at various points to belong to it. Flowers also admitted a conspiracy and an attempt to impair computer systems belonging to SSM Health and Sutter Health. The CPS says Flowers launched attacks on the two providers on 2024-09-06 but was caught before completing them, while the NCA says both networks had been infiltrated and damaged.

The five U.S. defendants were charged in November 2024 over a scheme that ran from September 2021 to April 2023. It used phishing texts and SIM swaps against at least a dozen companies and stole at least $11.6 million in cryptocurrency. The Justice Department releases on that case do not use the name Scattered Spider; SecurityWeek and other media make the link. Buchanan, a British national, has been in U.S. custody since April 2025.

### Pending cases

These are allegations, and both defendants are presumed innocent.

- **Illinois.** A U.S. and Estonian citizen was arrested in Finland in April 2026 and extradited to the United States in late June to face charges in Chicago. The complaint alleges membership in Scattered Spider and charges conspiracy, computer intrusion, and fraud. In announcing the case, the Justice Department credited the group as a whole with more than 100 intrusions and over $100 million in ransom payments.
- **New Jersey.** Charges against a British national were announced in September 2025. Prosecutors allege a part in about 120 intrusions affecting at least 47 U.S. organizations, with more than $115 million paid. They also allege access to the networks of the U.S. Courts. No report of an extradition was found as of 2026-12-29.

The last-seen year above reflects the latest activity that prosecutors describe, in September 2025. DiMaggio says people kept using the name into early 2026.

## MITRE ATT&CK Profile

### Initial Access

T1566.002 (Spearphishing Link) covers the texted links to fake login pages. T1566.004 (Spearphishing Voice) covers the help desk calls.

### Stealth

T1684.001 (Impersonation): callers pose as employees, and at other times as IT staff.

### Credential Access

T1621 (Multi-Factor Authentication Request Generation): repeated prompts wear a user down until one is approved.

### Persistence

T1556.006 (Multi-Factor Authentication) covers MFA moved to an attacker's device. T1136 (Create Account) covers new identities in the victim's environment.

### Command and Control

T1219 (Remote Access Tools): legitimate support tools keep the connection open.

### Exfiltration and Impact

T1567.002 (Exfiltration to Cloud Storage) covers uploads to MEGA and Amazon S3. T1486 (Data Encrypted for Impact) covers encrypted ESXi servers.

## Sources & References

- [FBI: Product ID AA23-320A: Scattered Spider](https://www.ic3.gov/CSA/2025/250729.pdf) — FBI, 2025-07-29
- [UK National Crime Agency: Two sentenced for hacking Transport for London in UK's biggest ever cyber crime case](https://www.nationalcrimeagency.gov.uk/news/two-sentenced-for-hacking-transport-for-london-in-uk-s-biggest-ever-cyber-crime-case) — UK National Crime Agency, 2026-07-16
- [UK Crown Prosecution Service: Cyberhackers who targeted TfL jailed for more than five years each](https://www.cps.gov.uk/national-news/news/cyberhackers-who-targeted-tfl-jailed-more-five-years-each) — UK Crown Prosecution Service, 2026-07-16
- [U.S. Department of Justice: British National Sentenced to 6 Years in Federal Prison for Hacking into Companies and Stealing at Least $11 Million in Virtual Currency](https://www.justice.gov/usao-cdca/pr/british-national-sentenced-6-years-federal-prison-hacking-companies-and-stealing-least) — U.S. Department of Justice, 2026-11-17
- [U.S. Department of Justice: Alleged Member of Criminal Cyber Hacking Group "Scattered Spider" Arrested in Finland and Extradited to the United States](https://www.justice.gov/opa/pr/alleged-member-criminal-cyber-hacking-group-scattered-spider-arrested-finland-and-extradited) — U.S. Department of Justice, 2026-07-01
- [U.S. Department of Justice: United Kingdom National Charged in Connection with Multiple Cyber Attacks, Including on Critical Infrastructure](https://www.justice.gov/usao-nj/pr/united-kingdom-national-charged-connection-multiple-cyber-attacks-including-critical) — U.S. Department of Justice, 2025-09-18
- [U.S. Department of Justice: Palm Coast Hacker Sentenced To 10 Years In Prison](https://www.justice.gov/usao-mdfl/pr/palm-coast-hacker-sentenced-10-years-prison) — U.S. Department of Justice, 2025-08-21
- [U.S. Department of Justice: 5 Defendants Charged Federally with Running Scheme that Targeted Victim Companies via Phishing Text Messages](https://www.justice.gov/usao-cdca/pr/5-defendants-charged-federally-running-scheme-targeted-victim-companies-phishing-text) — U.S. Department of Justice, 2024-11-20
- [UK National Crime Agency: Retail cyber attacks: NCA arrest four for attacks on M&S, Co-op and Harrods](https://nationalcrimeagency.gov.uk/news/retail-cyber-attacks-nca-arrest-four-for-attacks-on-m-s-co-op-and-harrods) — UK National Crime Agency, 2025-07-10
- [Microsoft Security: Octo Tempest crosses boundaries to facilitate extortion, encryption, and destruction](https://www.microsoft.com/en-us/security/blog/2023/10/25/octo-tempest-crosses-boundaries-to-facilitate-extortion-encryption-and-destruction/) — Microsoft Security, 2023-10-25
- [SecurityWeek: Last of Five Defendants Sentenced in US Scattered Spider Hacking Case](https://www.securityweek.com/last-of-five-defendants-sentenced-in-us-scattered-spider-hacking-case/) — SecurityWeek, 2026-11-18
- [Security Boulevard: Arachnophobia: How Fear, Branding, and Bad Attribution Distorted The Com](https://securityboulevard.com/2026/10/arachnophobia-how-fear-branding-and-bad-attribution-distorted-the-com/) — Security Boulevard, 2026-10-20
- [BleepingComputer: MGM Resorts ransomware attack led to $100 million loss, data theft](https://bleepingcomputer.com/news/security/mgm-resorts-ransomware-attack-led-to-100-million-loss-data-theft/) — BleepingComputer, 2023-10-06
- [BleepingComputer: Caesars Entertainment confirms ransom payment, customer data theft](https://www.bleepingcomputer.com/news/security/caesars-entertainment-confirms-ransom-payment-customer-data-theft/amp/) — BleepingComputer, 2023-09-14
- [Help Net Security: 0ktapus: Twilio, Cloudflare phishers targeted 130+ organizations](https://www.helpnetsecurity.com/2022/08/25/0ktapus-twilio-cloudflare-phishers-targets/) — Help Net Security, 2022-08-25
