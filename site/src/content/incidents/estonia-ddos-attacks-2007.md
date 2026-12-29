---
eventId: TP-2007-0001
title: Estonia DDoS Attacks
date: 2007-04-27
attackType: Distributed Denial of Service
severity: high
sector: Government, Financial Services, Media
geography: Estonia
threatActor: Russia-based politically motivated actors (suspected)
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: A
generatedBy: kernel-k
generatedDate: 2026-04-30
cves: []
relatedSlugs: []
tags:
  - estonia
  - ddos
  - denial-of-service
  - nato
  - ccdcoe
  - banks
  - government
  - media
  - dns
  - russian-language-forums
sources:
  - url: https://ccdcoe.org/uploads/2018/10/legalconsiderations_0.pdf
    publisher: NATO Cooperative Cyber Defence Centre of Excellence
    publisherType: research
    reliability: R1
    publicationDate: "2010-01-01"
    accessDate: "2026-12-24"
    archived: false
  - url: https://ccdcoe.org/uploads/2018/10/Ottis2008_AnalysisOf2007FromTheInformationWarfarePerspective.pdf
    publisher: NATO Cooperative Cyber Defence Centre of Excellence
    publisherType: research
    reliability: R1
    publicationDate: "2008-01-01"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.europarl.europa.eu/meetdocs/2009_2014/documents/sede/dv/sede150611natocyberattacks_/sede150611natocyberattacks_en.pdf
    publisher: European Parliament
    publisherType: government
    reliability: R1
    publicationDate: "2011-06-15"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.cfr.org/cyber-operations/estonian-denial-of-service-incident
    publisher: Council on Foreign Relations
    publisherType: research
    reliability: R2
    publicationDate: "2007-05-01"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.computerworld.com/article/1549581/estonia-blamed-russia-for-backing-2007-cyberattacks-says-leaked-cable.html
    publisher: Computerworld
    publisherType: media
    reliability: R2
    publicationDate: "2010-12-09"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.rferl.org/a/Kremlin_Loyalist_Says_Launched_Estonia_Cyberattack/1508923.html
    publisher: Reuters
    publisherType: media
    reliability: R2
    publicationDate: "2009-03-12"
    accessDate: "2026-12-24"
    archived: false
  - url: https://news.postimees.ee/8091429/estonia-names-russia-s-military-intelligence-in-first-ever-attribution-of-cyberattacks
    publisher: Postimees
    publisherType: media
    reliability: R2
    publicationDate: "2024-09-06"
    accessDate: "2026-12-24"
    archived: false
  - url: https://ria.ee/en/cert-ee-20-years-protecting-estonias-cyberspace
    publisher: Estonian Information System Authority
    publisherType: government
    reliability: R1
    publicationDate: "2026-02-11"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1498
    techniqueName: "Network Denial of Service"
    tactic: Impact
    attack-version: "v19"
    confidence: confirmed
    evidence: "CCDCOE studies describe ping floods, UDP floods, and botnet attacks against Estonian networks."
    notes: Targets included government, bank, media, and Internet infrastructure services.
  - techniqueId: T1499
    techniqueName: "Endpoint Denial of Service"
    tactic: Impact
    attack-version: "v19"
    confidence: confirmed
    evidence: "The 2008 CCDCOE paper lists malformed web queries among the methods used."
    notes: Aimed at the servers themselves instead of their network links.
---

## Summary

From April 27 to May 18, 2007, Estonia's government, banks, news media, and Internet providers were hit by waves of denial-of-service attacks. They began as the government moved a Soviet-era war memorial, the Bronze Soldier, from central Tallinn to a military cemetery. The move led to riots in the city and a dispute with Russia.

The first attacks were simple and were encouraged by instructions on Russian-language websites. From April 30 they became larger and better coordinated, and some used botnets. Websites and online banking were interrupted, in most cases for hours at a time. No lasting damage to systems is described in the studies cited here.

One conviction is on record: Dmitri Galushkevich, a student living in Estonia, was fined 17,500 kroons in December 2007. Estonia suspected the Russian state, which denied involvement, and no public evidence has settled the question.

## Technical Analysis

The attackers used well-known methods. A 2008 paper by Rain Ottis of the NATO-accredited Cooperative Cyber Defence Centre of Excellence (CCDCOE) lists ping floods, UDP floods, malformed web queries, and email spam. It also mentions a few attempts at SQL injection, some of which worked against less important sites. CCDCOE's 2010 legal study adds website defacement, attacks on domain name servers, and mass comment spam.

The legal study divides the campaign into two phases:

- **April 27 to 29.** Attacks were driven by emotion and fairly simple. Russian-language forums told readers what to attack, when, and how.
- **April 30 to May 18.** Four waves showed more coordination. One, timed for Russia's Victory Day on May 9, began shortly after 11:00 p.m. on May 8 in Estonia, which was midnight in Moscow. Another, on May 15, used a botnet that CERT-EE, Estonia's incident response team, put at about 85,000 hijacked computers.

At the peak, traffic from abroad aimed at government institutions was nearly 400 times its normal level. Computers in 178 countries were involved.

## Attack Chain

### Stage 1: Call to Action

Instructions and target lists were posted on Russian-language forums and websites after the memorial was moved.

### Stage 2: Simple Floods

People who followed the instructions sent floods of pings and web requests to Estonian sites.

### Stage 3: Coordinated Waves

Botnets and timed attacks reached banks, Internet providers, and domain name servers.

### Stage 4: Filtering

Defenders added capacity and blocked traffic. Some of the blocking also cut off legitimate users abroad.

## Impact Assessment

The legal study reports that up to 58 sites were shut down at once on May 9. It gives these outages for the two largest banks:

- **Hansapank:** about 1.5 hours on May 9 and about two hours on May 10.
- **SEB Eesti Uhispank:** about 1.5 hours on May 15.

Banks mattered because about 95 to 97 percent of banking transactions in Estonia were electronic in 2007. Ottis notes that most attacks were aimed at services that were not critical, with exceptions such as online banking and the domain name system. The Council on Foreign Relations (CFR) records that Estonia briefly blocked international web traffic to limit the damage.

The political effect lasted longer. NATO reviewed its approach to cyber defense, reported to ministers in October 2007, and approved its first policy on the subject in January 2008. CCDCOE, based in Tallinn, was accredited as a NATO center in 2008.

## Attribution

**Individuals.** According to the legal study, Galushkevich, an IT student living in Estonia, was still the only person convicted as of summer 2009. The Harju County Court ruled on December 13, 2007 that he had launched ping floods against the website of the Estonian Reform Party, and fined him 17,500 kroons, about 1,120 euros. In March 2009 Konstantin Goloskokov, an activist of the pro-Kremlin youth group Nashi, told Reuters that he had organized people to flood Estonian sites with requests, which he called civil disobedience. Nashi said it had nothing to do with it.

**The Russian state.** Some attacking addresses were Russian, including some that belonged to state institutions. An address alone does not show who controlled the computer. Russian authorities denied involvement. In June 2008 Russia refused Estonia's formal request for legal assistance, saying that the treaty between the two countries did not cover the action requested.

Assessments differ in strength:

- Ottis saw some direct and many indirect signs of state support. He concluded that a Russian information operation could explain the events, but wrote that his analysis did not prove one.
- A U.S. embassy cable of June 2007, reported by Computerworld in 2010, said the Estonian government believed it had enough circumstantial evidence to link Moscow to the attacks.
- CFR's tracker lists the Russian Federation as the suspected sponsor.

Estonia did not make a formal public attribution to a state at the time. When it blamed Russian military intelligence in September 2024 for attacks in 2020, Postimees reported that this was the first time it had attributed cyberattacks against the state.

## Timeline

### 2007-04-27 — Attacks Begin

Simple attacks on government and media sites started late that day.

### 2007-04-30 — Second Phase

Attacks became larger and more coordinated.

### 2007-05-08 — Victory Day Wave

A major wave began shortly after 11:00 p.m. Estonian time.

### 2007-05-09 — Up to 58 Sites Down

Government sites and Hansapank's online bank were interrupted.

### 2007-05-15 — Botnet Attack

A botnet of about 85,000 computers was used, and SEB Eesti Uhispank's online bank was unavailable for about 1.5 hours.

### 2007-05-18 — Main Campaign Ends

The CCDCOE studies give this as the end date. The legal study adds that weaker attacks went on until the end of May.

### 2007-12-13 — Student Convicted

Harju County Court convicted and fined Dmitri Galushkevich.

### 2008-01 — NATO Policy

NATO members approved a cyber defense policy.

### 2008-06-28 — Russia Refuses Legal Assistance

Russia answered Estonia's request, saying it fell outside the treaty.

## Remediation & Mitigation

CERT-EE, then a team of two, coordinated the response with banks, Internet providers, and partners abroad. The legal study describes the main measures: more bandwidth and servers, filtering of hostile traffic, security patches, and simplified versions of websites. Both of the large banks that were attacked restricted access for customers abroad.

Useful lessons for organizations facing politically timed attacks are:

- Arrange denial-of-service protection with providers before it is needed.
- Prepare a lightweight version of important sites.
- Decide in advance which foreign traffic can be limited, and who has to approve it.
- Expect attacks around political events and anniversaries.
- Keep contacts with the national incident response team and with peers in the same sector.

## Sources & References

- [NATO Cooperative Cyber Defence Centre of Excellence: International Cyber Incidents: Legal Considerations](https://ccdcoe.org/uploads/2018/10/legalconsiderations_0.pdf) — NATO Cooperative Cyber Defence Centre of Excellence, 2010-01-01
- [NATO Cooperative Cyber Defence Centre of Excellence: Analysis of the 2007 Cyber Attacks against Estonia from the Information Warfare Perspective](https://ccdcoe.org/uploads/2018/10/Ottis2008_AnalysisOf2007FromTheInformationWarfarePerspective.pdf) — NATO Cooperative Cyber Defence Centre of Excellence, 2008-01-01
- [European Parliament: Defending against cyber attacks](https://www.europarl.europa.eu/meetdocs/2009_2014/documents/sede/dv/sede150611natocyberattacks_/sede150611natocyberattacks_en.pdf) — European Parliament, 2011-06-15
- [Council on Foreign Relations: Estonian denial of service incident](https://www.cfr.org/cyber-operations/estonian-denial-of-service-incident) — Council on Foreign Relations, 2007-05-01
- [Computerworld: Estonia blamed Russia for backing 2007 cyberattacks, says leaked cable](https://www.computerworld.com/article/1549581/estonia-blamed-russia-for-backing-2007-cyberattacks-says-leaked-cable.html) — Computerworld, 2010-12-09
- [Reuters: Kremlin Loyalist Says Launched Estonia Cyberattack](https://www.rferl.org/a/Kremlin_Loyalist_Says_Launched_Estonia_Cyberattack/1508923.html) — Reuters, 2009-03-12
- [Postimees: Estonia names Russia's military intelligence in first-ever attribution of cyberattacks](https://news.postimees.ee/8091429/estonia-names-russia-s-military-intelligence-in-first-ever-attribution-of-cyberattacks) — Postimees, 2024-09-06
- [Estonian Information System Authority: CERT-EE: 20 years of protecting Estonia's cyberspace](https://ria.ee/en/cert-ee-20-years-protecting-estonias-cyberspace) — Estonian Information System Authority, 2026-02-11
