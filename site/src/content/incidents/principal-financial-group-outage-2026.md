---
eventId: TP-2026-0497
title: "Principal Financial Group Cyberattack and 12-Day Retirement Account Outage"
date: 2026-12-02
attackType: Cyberattack / Service Disruption
severity: high
sector: Financial Services / Retirement and Insurance
geography: United States
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "us-insurer-cyberattacks-december-2026"
tags:
  - "principal-financial-group"
  - "retirement"
  - "401k"
  - "insurance"
  - "service-outage"
  - "blackout-period"
  - "sec-filing"
  - "united-states"
sources:
  - url: "https://www.sec.gov/Archives/edgar/data/1126328/000110465926136587/tm2631756d2_8k.htm"
    publisher: "U.S. Securities and Exchange Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://investors.principal.com/static-files/f3554c44-9b6a-473b-b8a1-7413caa05373"
    publisher: "Principal Financial Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/principal-financial-group-cyberattack-forces-systems-offline/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-06"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/principal-investments-cyberattack-disruption-for-customers"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.asppa-net.org/news/2026/12/cyber-attacks-aftermath-retirement-plan-providers-act/"
    publisher: "American Society of Pension Professionals & Actuaries"
    publisherType: community
    reliability: R2
    publicationDate: "2026-12-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.insurancejournal.com/news/national/2026/12/15/895965.htm"
    publisher: "Insurance Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://qz.com/principal-financial-ceo-ai-cyberattack-outage-121626"
    publisher: "Quartz"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.napa-net.org/news/2026/12/access-returns-as-cyber-concerns-shift-to-data-damages/?ite=53109&amp=&ito=1468"
    publisher: "National Association of Plan Advisors"
    publisherType: community
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thenextweb.com/news/principal-cyberattack-401k-blackout-amex-mccormick"
    publisher: "The Next Web"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.asppa-net.org/news/2026/12/in-aftermath-of-cyber-incidents-concerns-shift/"
    publisher: "American Society of Pension Professionals & Actuaries"
    publisherType: community
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1588.007"
    techniqueName: "Artificial Intelligence"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: possible
    evidence: "Quartz reports that Principal's chief executive said there were signs that AI was involved in the attack. No technical detail or independent confirmation has been published."
---

## Summary

Principal Financial Group, a U.S. retirement, insurance, and investment company, found suspicious activity in its technology environment late on December 2, 2026. It took customer-facing systems offline the next day. For 12 days many customers could not use their accounts, and people in some workplace retirement plans could not change investments, take loans, or request withdrawals.

Principal said on December 15 that all customers could log in again and that retirement customers could make transactions. Some functions were still being restored. In filings with the U.S. Securities and Exchange Commission, the company said it believes that the activity was contained and that the effect on its finances is not material.

The filings speak of suspicious activity. On December 16 the chief executive, Deanna Strable, called it a cyberattack in a CNBC interview, according to the National Association of Plan Advisors (NAPA). She also said that some customers' personal information was likely compromised. The company had not confirmed the extent of any exposure as of December 23, according to the American Society of Pension Professionals & Actuaries (ASPPA). No attacker has been named.

## Technical Analysis

Principal has not said how the intruder got in, which systems were reached, or whether malware was used. It hired outside cybersecurity experts for a forensic investigation.

The outage itself was a defensive step. Principal says it chose to take systems offline to protect customer information. No source reviewed says that the attacker disabled or encrypted them.

Strable said there were signs that artificial intelligence was involved, Quartz reported. The company has given no evidence or detail for this, and no outside investigator has confirmed it.

### Changing statements about data

| Date | What the company said | Source |
|---|---|---|
| December 6 | The investigation had found no effect on customer data or accounts | Statement to BleepingComputer |
| December 11 | The scope was still being investigated, and affected people and regulators would be notified as required | SEC filing |
| December 16 | Some customers' personal information was likely compromised | Chief executive on CNBC, reported by NAPA |
| December 21 | The investigation into whether personal information was affected was continuing | Company position, reported by NAPA |

## Attack Chain

### Stage 1: Unauthorized activity

Suspicious activity took place in Principal's technology environment. Its start date and origin are not public.

### Stage 2: Detection

The company noticed the activity late on December 2.

### Stage 3: Shutdown

Back-end systems came down first, and customer-facing systems followed on December 3, The Record reported.

### Stage 4: Phased return

Services came back in steps until account access was restored on December 15.

## Impact Assessment

### Customers

The Record puts Principal's customer base at 84 million, and BleepingComputer at about 83 million. These are totals for the whole company, not counts of people harmed by the outage. The website, customer portals, mobile app, and call centers were disrupted.

The effects reported by December 11 included:

- no processing of retirement account transactions
- delayed insurance claims
- delayed paper checks for annuities and pensions, because they could not be printed or mailed

Principal said that retirement savings were safe and stayed invested throughout. Quartz reported that, according to Strable, no money left the company.

### Employers

The outage caused "blackout periods," when plan members cannot manage their accounts. Principal's own employee savings plan was in blackout from December 3 to December 15. Its directors and executive officers were barred from most trades in company stock during that time, as U.S. rules require. McCormick, Lowe's, and Penske Automotive reported blackouts for their plans, which also ended on December 15. American Express disclosed one on December 10, according to The Next Web, which cited Bloomberg in linking it to Principal.

### Regulators, courts, and investors

The U.S. Department of Labor confirmed an active investigation on December 11, according to NAPA. By December 21, at least five lawsuits had been filed. Some concern lost access to funds, and others allege that personal data was exposed. These are allegations.

Fitch Ratings said that the incident could weigh on the company's ratings if data exposure, large costs, or weak controls come to light, Insurance Journal reported.

## Attribution

Unknown. Principal did not tell The Record whether the attackers had identified themselves. No claim of responsibility appeared in the sources reviewed as of December 25, 2026. Several other U.S. retirement and insurance companies reported incidents in the same weeks. No source reviewed shows that the same people were responsible.

## Timeline

### 2026-12-02 — Suspicious activity found

### 2026-12-03 — Customer systems taken offline

The blackout for Principal's own savings plan begins.

### 2026-12-06 — Security incident confirmed

Principal confirms the incident to BleepingComputer. Its earlier outage notice had not mentioned a security problem.

### 2026-12-11 — First SEC filing

A Form 8-K describes the activity and says that the company does not expect a material effect. The Department of Labor confirms its investigation.

### 2026-12-12 — Partial recovery

Call centers are open and automated payments resume for annuities and some pensions. Account access and retirement transactions remain limited, according to ASPPA.

### 2026-12-15 — Access restored

A second Form 8-K says that all customers can log in and see balances, and that the savings plan blackout has ended.

### 2026-12-16 — Chief executive describes a cyberattack

### 2026-12-18 — Latest service update reviewed

Processing has resumed for most clients. Support teams are giving priority to urgent requests.

## Remediation & Mitigation

Principal says that it is still restoring full service and will contact people if it finds that their information was affected.

For customers and plan members:

- Check balances, contributions, contact details, and bank details, and compare them with statements from before December 2.
- Resubmit or confirm any loan, withdrawal, or rollover that was in progress when the systems went down.
- Open the official website or app directly, and do not give a password or security code to anyone who calls or writes about the outage.
- Consider a credit freeze as a precaution while the data review continues.

For employers that rely on an outside plan administrator, as general guidance:

- Keep a current copy of member and contribution data that can be used if the administrator goes offline.
- Prepare blackout notices and hardship procedures in advance.
- Ask for written confirmation of containment before reconnecting automated data feeds.
- Set contract terms for how soon the administrator must report a security incident, even when the first sign is only an outage.

## Sources & References

- [U.S. Securities and Exchange Commission: Principal Financial Group Form 8-K, Item 8.01](https://www.sec.gov/Archives/edgar/data/1126328/000110465926136587/tm2631756d2_8k.htm) — U.S. Securities and Exchange Commission, 2026-12-11
- [Principal Financial Group: Form 8-K, Items 5.04 and 8.01](https://investors.principal.com/static-files/f3554c44-9b6a-473b-b8a1-7413caa05373) — Principal Financial Group, 2026-12-15
- [BleepingComputer: Principal Financial Group hit by cyberattack, takes systems offline](https://www.bleepingcomputer.com/news/security/principal-financial-group-cyberattack-forces-systems-offline/) — BleepingComputer, 2026-12-06
- [The Record: Cyberattack on investment giant Principal bars millions from accessing retirement accounts](https://therecord.media/principal-investments-cyberattack-disruption-for-customers) — The Record, 2026-12-11
- [American Society of Pension Professionals & Actuaries: Cyber Attacks Aftermath: Retirement Plan Providers Act](https://www.asppa-net.org/news/2026/12/cyber-attacks-aftermath-retirement-plan-providers-act/) — American Society of Pension Professionals & Actuaries, 2026-12-14
- [Insurance Journal: Principal Financial Restores Systems After Nearly Two-Week Cyber Disruption](https://www.insurancejournal.com/news/national/2026/12/15/895965.htm) — Insurance Journal, 2026-12-15
- [Quartz: Principal Financial CEO says there are signs of AI in cyberattack behind 12-day outage](https://qz.com/principal-financial-ceo-ai-cyberattack-outage-121626) — Quartz, 2026-12-16
- [National Association of Plan Advisors: Access Returns as Cyber Concerns Shift to Data, Damages: UPDATED](https://www.napa-net.org/news/2026/12/access-returns-as-cyber-concerns-shift-to-data-damages/?ite=53109&amp=&ito=1468) — National Association of Plan Advisors, 2026-12-21
- [The Next Web: Principal cyberattack leaves Amex and McCormick staff locked out of 401(k)s](https://thenextweb.com/news/principal-cyberattack-401k-blackout-amex-mccormick) — The Next Web, 2026-12-11
- [American Society of Pension Professionals & Actuaries: In Aftermath of Cyber Incidents, Concerns Shift](https://www.asppa-net.org/news/2026/12/in-aftermath-of-cyber-incidents-concerns-shift/) — American Society of Pension Professionals & Actuaries, 2026-12-23
