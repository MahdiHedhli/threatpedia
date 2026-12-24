---
eventId: TP-2020-0002
title: "Twitter High-Profile Account Takeover via Social Engineering"
date: 2020-07-15
attackType: Financial
severity: high
sector: Technology
geography: United States
threatActor: "Cryptocurrency scammers (four people charged)"
attributionConfidence: A1
reviewStatus: under_review
confidenceGrade: A
generatedBy: dangermouse-bot
generatedDate: 2026-04-16
cves: []
relatedSlugs: []
tags:
  - social-engineering
  - account-takeover
  - cryptocurrency
  - twitter
  - financial-fraud
  - vishing
sources:
  - url: https://blog.x.com/en/company/an-update-on-our-security-incident
    publisher: Twitter
    publisherType: vendor
    reliability: R1
    publicationDate: "2020-07-30"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.justice.gov/usao-ndca/pr/three-individuals-charged-alleged-roles-twitter-hack
    publisher: U.S. Department of Justice
    publisherType: government
    reliability: R1
    publicationDate: "2020-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.dfs.ny.gov/Twitter_Report
    publisher: New York State Department of Financial Services
    publisherType: government
    reliability: R1
    publicationDate: "2020-10-14"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.dfs.ny.gov/reports_and_publications/press_releases/pr202010141
    publisher: New York State Department of Financial Services
    publisherType: government
    reliability: R1
    publicationDate: "2020-10-14"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.wusf.org/courts-law/2021-03-16/tampa-twitter-hacker-sentenced-to-three-years-in-prison-three-years-probation
    publisher: WUSF
    publisherType: media
    reliability: R2
    publicationDate: "2021-03-16"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.justice.gov/usao-sdny/pr/uk-citizen-sentenced-five-years-prison-cybercrime-offenses
    publisher: U.S. Department of Justice
    publisherType: government
    reliability: R1
    publicationDate: "2023-06-23"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.cps.gov.uk/cps/news/twitter-hacker-ordered-pay-back-ps41m-worth-bitcoin
    publisher: Crown Prosecution Service
    publisherType: government
    reliability: R1
    publicationDate: "2025-11-17"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1566.004
    techniqueName: Spearphishing Voice
    tactic: Initial Access
    attackVersion: v19.0
    confidence: confirmed
    evidence: New York's financial regulator said callers posing as Twitter's IT help desk directed employees to a fake VPN login page. Twitter also described a phone spearphishing attack.
  - techniqueId: T1078
    techniqueName: Valid Accounts
    tactic: Initial Access
    attackVersion: v19.0
    confidence: confirmed
    evidence: The callers used credentials obtained from employees to enter Twitter's internal systems.
  - techniqueId: T1098
    techniqueName: Account Manipulation
    tactic: Persistence
    attackVersion: v19.0
    confidence: probable
    evidence: Twitter said the attackers initiated password resets for 45 accounts, and the regulator said the internal tools could change email addresses and multi-factor settings.
  - techniqueId: T1657
    techniqueName: Financial Theft
    tactic: Impact
    attackVersion: v19.0
    confidence: confirmed
    evidence: The regulator said the scam took about $118,000 worth of bitcoin.
---

## Summary

On July 15, 2020 attackers took over Twitter accounts belonging to some of the best-known people and companies in the world and used them to run a bitcoin scam. The accounts included those of Barack Obama, Joe Biden, Elon Musk, Bill Gates, Jeff Bezos, Apple, and Uber.

The attackers had telephoned Twitter employees, posed as the company's IT help desk, and collected their login details through a fake page. That gave them access to an internal support tool that could change account settings.

Twitter said 130 accounts were targeted and 45 were used to send tweets. The scam brought in about $118,000 worth of bitcoin. Four people were charged. One of them, a British man, was sentenced to five years in a U.S. prison in 2023, and another, who was 17 at the time of the hack, received three years in Florida in 2021.

## Technical Analysis

The New York State Department of Financial Services (NYDFS), which regulates several cryptocurrency companies, investigated and published its findings on October 14, 2020.

The calls began on the afternoon of July 14. The callers said they were responding to problems with the company's virtual private network, which were common because staff had moved to working from home. They sent employees to a page that looked like Twitter's VPN login. The false login triggered a multi-factor prompt, which some employees approved. Four employees gave up their credentials.

The first employee compromised had no access to the account tools. The attackers used that login to read internal pages explaining how to reach other applications, and on July 15 they called employees who did have the access they wanted.

Those tools showed each account's email address, phone number, and login address. Authorized staff could use them to change the email address, reset the password, and turn multi-factor authentication on or off. After the attack Twitter restricted the tools, but more than 1,000 employees still had access for a time.

NYDFS also noted that Twitter had been without a chief information security officer since December 2019.

## Attack Chain

### Stage 1: Phone Calls to Employees

Callers posing as IT staff sent employees to a fake VPN login page.

### Stage 2: Internal Research

The first stolen login was used to learn how internal systems worked and who could use the account tools.

### Stage 3: Access to the Support Tools

Employees with the right access were called and tricked in the same way.

### Stage 4: Sale of Short Usernames

The attackers first discussed taking over and selling rare short usernames, and hijacked several of them just before 2:00 p.m. Eastern time on July 15.

### Stage 5: Bitcoin Scam

From about 2:16 p.m. they posted scam messages, first from accounts linked to cryptocurrency companies and then, from 4:17 p.m., from celebrities, politicians, and large companies. The messages promised to send back double any bitcoin received.

## Impact Assessment

Twitter's final figures, updated on July 30, 2020, were:

- 130 accounts targeted.
- 45 accounts used to send tweets after a password reset.
- Up to 36 accounts whose direct message inboxes were opened, including that of an elected official in the Netherlands.
- 7 accounts whose full data archive was downloaded. An earlier version of the statement had said up to eight.

NYDFS put the scam's takings at about $118,000. The U.S. Justice Department said the address received more than 400 transfers worth over $100,000. Several cryptocurrency companies blocked payments to the scam addresses, which limited losses.

Twitter stopped many verified accounts from tweeting or changing passwords while it responded, and it cut employees' access to internal systems, which slowed its support work.

## Attribution

The attackers were private individuals, not a state group.

- **Joseph James O'Connor**, a U.K. citizen known online as "PlugwalkJoe," pleaded guilty in May 2023 to charges that included his part in the Twitter intrusions. He was sentenced on June 23, 2023 to five years in prison and ordered to forfeit $794,012.64. The Justice Department said he had agreed to pay $10,000 for unauthorized access to one account. The sentence also covered other crimes. In November 2025 British prosecutors obtained a civil recovery order for about 42 bitcoin and other cryptocurrency held by O'Connor, worth around £4.1 million.
- **Mason Sheppard**, of the United Kingdom, and **Nima Fazeli**, of Florida, were charged in federal criminal complaints on July 31, 2020. Those are allegations, and a search on 2026-12-24 found no reliable report of how either case ended.
- **A third defendant in 2020** was a juvenile. The Justice Department did not name them and referred the case to the state attorney in Tampa. The defendant took a plea deal on March 16, 2021 for three years in a juvenile facility and three years of probation, the maximum under Florida's youthful offender law. The name is left out here because the person was a minor at the time.

## Timeline

### 2020-07-14 — Calls Begin

Employees received calls from people posing as the IT help desk.

### 2020-07-15 — Accounts Hijacked

The attackers reached the support tools and posted the scam. At 6:18 p.m. Eastern time Twitter confirmed that it was limiting verified accounts.

### 2020-07-18 — First Detailed Statement

Twitter published its initial account of the incident.

### 2020-07-30 — Statement Updated

Twitter confirmed the phone attack and gave final figures.

### 2020-07-31 — Three People Charged

The Justice Department announced two complaints and a referral.

### 2020-10-14 — Regulator's Report

NYDFS published its investigation.

### 2021-03-16 — Plea in Florida

The youngest defendant was sentenced under a plea agreement.

### 2023-06-23 — O'Connor Sentenced

A federal judge in New York sentenced O'Connor to five years.

### 2025-11-14 — Bitcoin Recovery Order

A civil recovery order covering O'Connor's cryptocurrency was made in the United Kingdom.

## Remediation & Mitigation

Twitter made every employee change their password on a video call with a supervisor, limited access to internal tools, increased training, hired a new chief information security officer, and began to replace app-based multi-factor authentication with hardware keys. NYDFS said hardware keys would have stopped this attack.

For other organizations:

- Use phishing-resistant authentication, such as hardware security keys, for all staff and first of all for those with access to customer accounts.
- Give powerful support tools to as few people as possible, and require a second person to approve changes to high-risk accounts.
- Tell staff how the real help desk will contact them, and have them call back on a known number.
- Practice responding to phone-based attacks as well as email ones.

An earlier version included a share price figure and details of how employees were researched. They were removed on 2026-12-24 because no source cited here supports them.

## Sources & References

- [Twitter: An update on our security incident](https://blog.x.com/en/company/an-update-on-our-security-incident) — Twitter, 2020-07-30
- [U.S. Department of Justice: Three Individuals Charged For Alleged Roles In Twitter Hack](https://www.justice.gov/usao-ndca/pr/three-individuals-charged-alleged-roles-twitter-hack) — U.S. Department of Justice, 2020-07-31
- [New York State Department of Financial Services: Twitter Investigation Report](https://www.dfs.ny.gov/Twitter_Report) — New York State Department of Financial Services, 2020-10-14
- [New York State Department of Financial Services: Department of Financial Services Calls for Regulation of Social Media Giants after Twitter Hack Investigation](https://www.dfs.ny.gov/reports_and_publications/press_releases/pr202010141) — New York State Department of Financial Services, 2020-10-14
- [WUSF: Tampa Twitter Hacker Sentenced To Three Years In Prison, Three Years Probation](https://www.wusf.org/courts-law/2021-03-16/tampa-twitter-hacker-sentenced-to-three-years-in-prison-three-years-probation) — WUSF, 2021-03-16
- [U.S. Department of Justice: U.K. Citizen Sentenced To Five Years In Prison For Cybercrime Offenses](https://www.justice.gov/usao-sdny/pr/uk-citizen-sentenced-five-years-prison-cybercrime-offenses) — U.S. Department of Justice, 2023-06-23
- [Crown Prosecution Service: Twitter hacker ordered to pay back £4.1m worth of Bitcoin](https://www.cps.gov.uk/cps/news/twitter-hacker-ordered-pay-back-ps41m-worth-bitcoin) — Crown Prosecution Service, 2025-11-17
