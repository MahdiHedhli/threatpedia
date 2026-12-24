---
eventId: TP-2014-0001
title: "Yahoo 2014 FSB Data Breach"
date: 2014-01-01
attackType: Espionage
severity: critical
sector: Technology
geography: United States
threatActor: "FSB-directed actors"
attributionConfidence: A1
attributionRationale: "A U.S. indictment announced in March 2017 alleges that FSB officers Dmitry Dokuchaev and Igor Sushchin directed the operation, that Alexsey Belan breached Yahoo, and that Karim Baratov hacked accounts at other providers. Baratov pleaded guilty to conspiracy and aggravated identity theft."
reviewStatus: "under_review"
confidenceGrade: A
generatedBy: penfold-bot
generatedDate: 2026-04-19
cves: []
relatedSlugs:
  - "yahoo-data-breach-2013"
tags:
  - data-breach
  - russia
  - fsb
  - email
  - cookies
  - state-sponsored
sources:
  - url: "https://www.justice.gov/archives/opa/pr/us-charges-russian-fsb-officers-and-their-criminal-conspirators-hacking-yahoo-and-millions"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2017-03-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/archives/opa/pr/international-hacker-hire-who-conspired-and-aided-russian-fsb-officers-sentenced-60-months"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2018-05-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sec.gov/news/press-release/2018-71"
    publisher: "U.S. Securities and Exchange Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2018-04-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.fbi.gov/wanted/cyber/alexsey-belan"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.oag.ca.gov/system/files/Yahoo%20-%20V2%20Consumer%20Notification%20Materials-c_0.pdf"
    publisher: "Yahoo"
    publisherType: vendor
    reliability: R1
    publicationDate: "2016-09-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://sec.gov/Archives/edgar/data/1011006/000119312517065791/d293630d10k.htm"
    publisher: "Yahoo"
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-03-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://fortune.com/2017/03/01/yahoo-forged-cookies-used-to-hack-32-million-accounts/"
    publisher: "Fortune"
    publisherType: media
    reliability: R2
    publicationDate: "2017-03-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.csoonline.com/article/560623/inside-the-russian-hack-of-yahoo-how-they-didit.html"
    publisher: "CSO Online"
    publisherType: media
    reliability: R2
    publicationDate: "2017-10-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://rferl.org/a/former-fsb-employee-jailed-for-six-years-in-high-profile-treason-case/29873008.html"
    publisher: "RFE/RL"
    publisherType: media
    reliability: R2
    publicationDate: "2019-04-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://meduza.io/news/2021/05/13/sud-dosrochno-osvobodil-byvshego-sotrudnika-fsb-dmitriya-dokuchaeva-osuzhdennogo-za-gosizmenu"
    publisher: "Meduza"
    publisherType: media
    reliability: R2
    publicationDate: "2021-05-13"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1566"
    techniqueName: "Phishing"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "probable"
    evidence: "CSO Online, citing the FBI's account, says the hack began with a spearphishing email to a Yahoo employee in early 2014."
  - techniqueId: "T1606.001"
    techniqueName: "Web Cookies"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The Justice Department alleges that the defendants used stolen Yahoo data to mint authentication cookies and open accounts without permission."
  - techniqueId: "T1114.002"
    techniqueName: "Remote Email Collection"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The Justice Department alleges access to the contents of at least 6,500 Yahoo accounts, including those of journalists and officials."
---

## Summary

In late 2014, intruders stole a copy of account data for at least 500 million Yahoo users. Yahoo disclosed the theft on September 22, 2016, and blamed a state-sponsored actor.

In March 2017, the U.S. Department of Justice announced charges against two officers of Russia's Federal Security Service (FSB) and two hackers. It alleges that the officers protected, directed, and paid the hackers. According to the department, the group used the stolen data to forge login cookies and open at least 6,500 accounts. One defendant, Karim Baratov, pleaded guilty. The case against the other three rests on allegations that have not been tested at trial.

This breach is separate from the [2013 Yahoo breach](/incidents/yahoo-data-breach-2013/).

## Technical Analysis

Two Yahoo systems matter in this case:

- **The User Database (UDB)** held subscriber details such as names, recovery email addresses, and phone numbers. It also held the values needed to create, or "mint," authentication cookies for more than 500 million accounts. The Justice Department says Alexsey Belan stole at least part of it.
- **The Account Management Tool (AMT)** was the internal system Yahoo used to change user accounts and log those changes. Belan is alleged to have gained access to it.

A minted cookie opened a mailbox without the user's password. CSO Online reports that the cookie values were called nonces, and that the attackers ran a script on a Yahoo server to turn them into cookies.

Yahoo said the stolen data may have included names, email addresses, phone numbers, dates of birth, hashed passwords (most of them protected with bcrypt), and, for some accounts, security questions and answers. Some of those answers were not encrypted. Yahoo said the data did not include unprotected passwords, payment card data, or bank details.

Yahoo reported a further figure in March 2017. It said intruders had used forged cookies to get into about 32 million accounts over two years, after studying Yahoo's own code to learn how. It tied some of that activity to the actor behind the 2014 theft. This number and the Justice Department's 6,500 come from different sources and may not count the same thing.

## Attack Chain

### Stage 1: Initial Access

The Justice Department's announcement does not say how the attackers got in. CSO Online, citing the FBI's account, says the hack began with a spearphishing email to a Yahoo employee in early 2014.

### Stage 2: Internal Access

According to CSO Online, Belan searched the network for the user database and the AMT and put a backdoor on a Yahoo server to keep access.

### Stage 3: Data Theft

CSO Online says Belan copied a backup of the user database to his own computer in December. The U.S. Securities and Exchange Commission (SEC) also places the breach in December 2014.

### Stage 4: Forged Cookies

The group is alleged to have used the stolen data and the AMT to find accounts of interest and mint cookies for them. CSO Online says cookies were generated many times in 2015 and 2016.

### Stage 5: Accounts at Other Providers

When a target used another email service, the officers are alleged to have paid Baratov to break into that account. He was given more than 80 such targets, Google accounts among them. Prosecutors say he used spearphishing.

## Impact Assessment

The Justice Department says the targets included Russian journalists, Russian and U.S. government officials, and employees of a Russian cybersecurity firm. Others worked for financial, transport, and other companies in several countries.

Belan is also accused of using the access for his own profit. The alleged schemes include searching mail for credit card and gift card numbers, redirecting some Yahoo search traffic to earn commissions, and taking contacts from more than 30 million accounts for a spam campaign.

Verizon paid $350 million less for Yahoo's operating business after the 2013 and 2014 breaches came to light. In April 2018, Altaba, the company left after that sale, agreed to pay $35 million to settle SEC charges. The SEC said Yahoo's security team knew within days of the December 2014 breach that Russian hackers had taken the data, but investors were not told for more than two years. The company neither admitted nor denied the findings.

## Attribution

The indictment names four people. The charges against the first three are allegations, and those defendants are presumed innocent unless proven guilty:

- **Dmitry Dokuchaev**, an FSB officer. A Moscow military court sentenced him to six years for treason in April 2019, and RFE/RL, which also mentions the U.S. charges, does not say that the treason case concerned Yahoo. In May 2021 Meduza reported that a court had approved his early release, a decision that had not yet taken effect.
- **Igor Sushchin**, an FSB officer and Dokuchaev's superior.
- **Alexsey Belan**, a Latvian-born Russian national. He was arrested in Europe in June 2013 on earlier U.S. charges and escaped to Russia before he could be extradited. The FBI lists him as wanted, with a reward of up to $100,000.
- **Karim Baratov**, a Canadian national. He was arrested in Canada on March 14, 2017, pleaded guilty in November 2017 to conspiracy and aggravated identity theft, and was sentenced to five years in prison on May 29, 2018. The Justice Department says his part was to break into webmail accounts and send the passwords to Dokuchaev for money. He admitted hacking more than 11,000 accounts between about 2010 and his arrest.

## Timeline

### 2014-01 — Alleged Conspiracy Begins

The Justice Department dates the start of the conspiracy to January 2014.

### 2014-12 — User Data Stolen

The SEC dates the breach to December 2014. Yahoo says late 2014.

### 2016-09-22 — Breach Disclosed

Yahoo says at least 500 million accounts were affected.

### 2017-03-01 — Forged Cookie Figure Published

Yahoo says about 32 million accounts were opened with forged cookies.

### 2017-03-15 — Charges Announced

The Justice Department announces the indictment, one day after Baratov's arrest.

### 2018-04-24 — SEC Settlement

Altaba agrees to pay $35 million.

### 2018-05-29 — Baratov Sentenced

Baratov receives a five-year sentence and a fine that covers all his remaining assets.

## Remediation & Mitigation

Yahoo cancelled the unencrypted security questions and answers, asked affected users to change their passwords, and later invalidated the forged cookies. It advised users to change any other account that shared the same password or security answers. Anyone who still reuses an old Yahoo password or answer should do the same.

For companies that run login systems, the case suggests some general steps:

- Store the secrets behind session cookies away from the user database, and be able to replace them quickly. A password reset alone may not stop forged cookies.
- Limit and log access to internal account management tools and database backups.
- Look for sessions that have no matching login event.
- Tell legal and disclosure teams early when user data is known to be stolen.

## Sources & References

- [U.S. Department of Justice: U.S. Charges Russian FSB Officers and Their Criminal Conspirators for Hacking Yahoo and Millions of Email Accounts](https://www.justice.gov/archives/opa/pr/us-charges-russian-fsb-officers-and-their-criminal-conspirators-hacking-yahoo-and-millions) — U.S. Department of Justice, 2017-03-15
- [U.S. Department of Justice: International Hacker-For-Hire Who Conspired With and Aided Russian FSB Officers Sentenced to 60 Months in Prison](https://www.justice.gov/archives/opa/pr/international-hacker-hire-who-conspired-and-aided-russian-fsb-officers-sentenced-60-months) — U.S. Department of Justice, 2018-05-29
- [U.S. Securities and Exchange Commission: Altaba, Formerly Known as Yahoo!, Charged With Failing to Disclose Massive Cybersecurity Breach; Agrees To Pay $35 Million](https://www.sec.gov/news/press-release/2018-71) — U.S. Securities and Exchange Commission, 2018-04-24
- [FBI: Alexsey Belan](https://www.fbi.gov/wanted/cyber/alexsey-belan) — FBI, 2026-12-24
- [Yahoo: An Important Message About Yahoo User Security](https://www.oag.ca.gov/system/files/Yahoo%20-%20V2%20Consumer%20Notification%20Materials-c_0.pdf) — Yahoo, 2016-09-22
- [Yahoo: Form 10-K for 2016](https://sec.gov/Archives/edgar/data/1011006/000119312517065791/d293630d10k.htm) — Yahoo, 2017-03-01
- [Fortune: Yahoo: 'Forged Cookies' Used to Hack 32 Million Accounts](https://fortune.com/2017/03/01/yahoo-forged-cookies-used-to-hack-32-million-accounts/) — Fortune, 2017-03-01
- [CSO Online: Inside the Russian hack of Yahoo: How they did it](https://www.csoonline.com/article/560623/inside-the-russian-hack-of-yahoo-how-they-didit.html) — CSO Online, 2017-10-04
- [RFE/RL: Former FSB Employee Jailed For Six Years In High-Profile Treason Case](https://rferl.org/a/former-fsb-employee-jailed-for-six-years-in-high-profile-treason-case/29873008.html) — RFE/RL, 2019-04-10
- [Meduza: Court grants early release to former FSB officer Dmitry Dokuchaev, convicted of treason (in Russian)](https://meduza.io/news/2021/05/13/sud-dosrochno-osvobodil-byvshego-sotrudnika-fsb-dmitriya-dokuchaeva-osuzhdennogo-za-gosizmenu) — Meduza, 2021-05-13
