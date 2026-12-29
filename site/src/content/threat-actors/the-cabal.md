---
name: "The Cabal"
aliases:
  - "The CABAL"
affiliation: "Cybercriminal"
motivation: "Data Theft / Extortion"
status: active
country: "Unknown"
firstSeen: "2026-11"
lastSeen: "2026-12"
targetSectors:
  - "Retail & Consumer"
  - "Telecommunications"
  - "Food and Beverage"
  - "Manufacturing"
  - "Esports"
  - "Postal Services"
targetGeographies:
  - "United States"
  - "Canada"
  - "Japan"
  - "Switzerland"
  - "United Kingdom"
tools:
  - "ARTEX (claimed)"
attributionConfidence: A4
attributionRationale: "The Cabal is a self-chosen name. DoorDash, Nestlé, Fnatic, Bell Canada, and USPS have confirmed incidents, but none is reported to have named the group as the attacker. KELA assesses that the claimed descent from TeamPCP is a rebrand. No agency has publicly attributed the activity in the sources cited."
reviewStatus: "draft_ai"
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
tags:
  - "the-cabal"
  - "data-extortion"
  - "leak-site"
  - "ai-assisted-intrusion"
  - "doordash"
  - "usps"
  - "bell-canada"
  - "nestle"
  - "fnatic"
sources:
  - url: "https://bleepingcomputer.com/news/security/bell-canada-says-agentic-hacker-stole-enterprise-customer-data"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/doordash-hack-allegedly-exposed-274-million-email-addresses/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://breachnews.com/breaches/the-cabal-doordash-komatsu-bell-canada-leak-claims/"
    publisher: "BreachNews"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/nestl-investigates-cyberattack-claimed-by-two-hacking-groups/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/nestl-confirms-cyberattack-impacting-customer-partner-data"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://mobilesyrup.com/2026/12/11/hacker-group-claims-responsibility-bell-data-breach"
    publisher: "MobileSyrup"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://insider-gaming.com/fnatic-cyberattack-data-stolen-users/"
    publisher: "Insider Gaming"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://haveibeenpwned.com/Breach/Fnatic"
    publisher: "Have I Been Pwned"
    publisherType: research
    reliability: R1
    publicationDate: "2026-12-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/nestl-data-breach-exposed-information-of-1-million-accounts"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.kelacyber.com/blog/the-cabal-teenage-hackers-ai/"
    publisher: "KELA"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/usps-confirms-cyberattack-after-the-cabal-claims-data-theft/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/usps-contained-cyberattack-after-suspicious-activity"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.govinfosecurity.com/usps-hit-by-emerging-data-extortion-group-a-33790"
    publisher: "GovInfoSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bell.ca/cybernotice"
    publisher: "Bell Canada"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-25"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: possible
    evidence: "DoorDash says attackers used AI tools to exploit a vulnerability, according to BleepingComputer. The company has not said whether the vulnerable system faced the internet and has not named The Cabal."
  - techniqueId: "T1588.007"
    techniqueName: "Artificial Intelligence"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: probable
    evidence: "KELA reports that a Cabal representative said the group used ARTEX against DoorDash. DoorDash, Bell Canada, and Fnatic each described the attack on them as AI-assisted or agentic."
  - techniqueId: "T1650"
    techniqueName: "Acquire Access"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: possible
    evidence: "KELA reports that two operators it identified sought to buy cloud and API credentials in bulk. It does not tie a purchase to a named victim."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "The group runs a leak site that marks entries as pending, published, or paid and, according to BleepingComputer, demanded payment for a sample of USPS data."
---

## Executive Summary

The Cabal is a data theft and extortion group that surfaced in late November 2026. It posts stolen files on a leak site, and none of the sources reviewed describes it encrypting a victim's systems. As of December 24, 2026, six organizations had been publicly claimed in the sources reviewed: DoorDash, Bell Canada, Komatsu, Nestlé, Fnatic, and the United States Postal Service (USPS).

Five of the six have confirmed a security incident. Komatsu had made no public statement on the claim when BreachNews last updated its report on December 14. A confirmed incident is not a confirmed culprit: none of the five is reported to have named The Cabal as the attacker, and two groups claimed the Nestlé data.

KELA, a threat intelligence company, reported on December 22 that the group's reach comes from combining purchased access with AI agent frameworks that automate parts of an intrusion. The group calls itself the successor to [TeamPCP](/threat-actors/teampcp/). KELA assesses that this is a rebrand trading on a known name, not a confirmed continuation.

## Notable Campaigns

### Bell Canada (November 2026)

Bell said an "agentic threat actor" entered its systems on November 17. BleepingComputer reported on November 20 that the intruder reached a pre-production copy of the Maximo system used to order and provision circuits for enterprise customers. Bell said that data set held business contact details and some network information, but no credentials. A separate Bell notice says some customers' contact and account details, including the date and amount of their last payment, may also have been affected.

The Cabal's listing is dated November 22. The group claims about 47.6 million database rows from 13 internal sources and says 283 files hold credentials or keys, which conflicts with Bell's account. Bell told MobileSyrup it believes a threat actor has posted a sample of the stolen data, but did not say who. The row count is not a count of people.

### Komatsu (November 2026)

A listing dated November 23 claims 1,114.9 GB and 10,357 files from the Japanese equipment maker. BreachNews noted that the size figures inside the listing do not agree with one another. KELA records this as the group's claim only.

### DoorDash (October to December 2026)

The Cabal claimed the [DoorDash breach](/incidents/doordash-data-breach-2026/) on December 4 and posted about 6.9 million rows, which it called part of a collection of more than 300 million. Have I Been Pwned (HIBP) later counted 273,905,108 unique email addresses in a larger file. That figure counts addresses, not people, and DoorDash had not confirmed it in the sources reviewed as of December 23. KELA calls this the group's best-supported claim.

### Nestlé (December 2026)

Two groups claimed Nestlé within about a day. Emperador went first and demanded $80 million. The Cabal followed on December 7 with an archive said to hold 987,400 records from the company's Microsoft Entra ID directory. BleepingComputer found matching records in both samples and could not tell whether the groups were linked, shared a source, or broke in separately.

Nestlé confirmed by December 10 that employee, consumer, and partner information had been accessed. It has not named an attacker or said how the intruders got in. HIBP counted more than 1 million unique email addresses in the data The Cabal published, BleepingComputer reported on December 21.

### Fnatic (December 2026)

The British esports organization confirmed on December 11 that usernames, email addresses, and hashed passwords had been taken in what it described as an AI-assisted attack. The Cabal claimed the attack the same day and published an archive. Counts vary by what is counted: Insider Gaming reported more than 305,000 users, while HIBP lists about 269,700 accounts. HIBP also lists dates of birth and purchases among the exposed data.

### United States Postal Service (December 2026)

The group listed USPS on December 19. It claims databases of customer records, employee directories, postage transactions, and check payments, along with about 5,700 credentials with plaintext passwords. USPS said on December 22 that it had found suspicious activity, that the incident was contained, and that it saw no sign of a widespread attack on its enterprise. It has not confirmed that data was stolen, and BleepingComputer had not verified the claims.

## Technical Capabilities

**AI agent frameworks.** KELA reports that a Cabal representative told the malware research group vx-underground that the group used ARTEX and stolen AI tokens against DoorDash. That is the group's own statement. DoorDash, Bell Canada, and Fnatic have each said AI played a part in the attacks on them, but none is reported to have named a product. KELA describes ARTEX as an open-source platform, first released for penetration testing, that runs stages of an intrusion with little human input. The [ARTEX intrusion wave](/campaigns/artex-agentic-framework-intrusion-wave-2026/) page covers its wider misuse.

**Purchased access.** KELA says two operators it identified had tried to buy cloud and API credentials in bulk. It assesses that this, combined with AI agents, let the group reach much larger targets than its operators' earlier activity would suggest.

**Entry points.** Little is confirmed. DoorDash said a vulnerability was exploited, without identifying it. Bell named the affected environment but not how it was entered. Nestlé and USPS had not explained how the intruders got in.

**Extortion.** The leak site marks entries as pending, published, or paid. BleepingComputer and BreachNews reported that its terms say the group does not negotiate or answer messages. KELA, by contrast, says the group has used X to announce breaches, bargain in public, and taunt victims. BleepingComputer reported that the group asked for payment to release a sample of the USPS data. GovInfoSecurity, citing WatchGuard, reported that the group's methods include double extortion and acting as a data broker.

KELA's advice to defenders centers on reducing what these methods depend on:

- Limit internet-facing systems, and restrict who can administer them.
- Replace long-lived machine credentials with short-lived tokens, and scan code and pipelines for exposed secrets.
- Alert on changes to credentials, roles, and app consent grants.
- Prepare automated steps to revoke credentials and isolate systems, because AI-driven intrusions can move quickly.
- Watch for company credentials, API keys, and AI tokens offered for sale.

As general practice, pre-production systems that hold real customer data need the same controls as production.

## Attribution

The name is the group's own, and no government agency had publicly attributed its activity in the sources reviewed as of December 24, 2026. No arrest tied to The Cabal had been reported either.

**Who is behind it.** KELA places one operator in Turkey and another in Australia. These are one company's assessments, and the sources reviewed report no charge against anyone over The Cabal's activity.

**Link to TeamPCP.** Two alleged TeamPCP members were arrested in Western Australia in August 2026; the charges are unproven. GovInfoSecurity, citing KELA and the researcher known as TheRavenFile, reported that one Cabal member had ties to TeamPCP and had left it. KELA still treats the new group as a rebrand and not as a confirmed continuation. Shared people, if confirmed, would not by themselves make the two groups one.

**Dates.** KELA places the group's appearance in late November 2026, and TheRavenFile says it was first seen on November 22. BreachNews, citing leak-site trackers, says the site appeared around December 4. The earliest listings carry November 22 and 23 dates that the group set itself.

The group presents itself as a centuries-old secret organization that has turned on those it once served, BleepingComputer reported. That is self-promotion, and it sits beside demands for money.

## MITRE ATT&CK Profile

No victim has published a full technical account, so these mappings are limited and mostly rest on statements by the group or by KELA:

- **T1190 — Exploit Public-Facing Application** (Initial Access): the unspecified vulnerability used against DoorDash.
- **T1588.007 — Artificial Intelligence** (Resource Development): the claimed use of ARTEX, and victims' descriptions of AI-assisted attacks.
- **T1650 — Acquire Access** (Resource Development): attempts to buy cloud and API credentials in bulk, as reported by KELA.
- **T1657 — Financial Theft** (Impact): extortion through the leak site.

## Sources & References

- [BleepingComputer: Bell Canada says 'agentic' hacker stole enterprise customer data](https://bleepingcomputer.com/news/security/bell-canada-says-agentic-hacker-stole-enterprise-customer-data) — BleepingComputer, 2026-11-20
- [BleepingComputer: DoorDash hack allegedly exposed 274 million email addresses](https://www.bleepingcomputer.com/news/security/doordash-hack-allegedly-exposed-274-million-email-addresses/) — BleepingComputer, 2026-12-07
- [BreachNews: New Extortion Group The Cabal Claims DoorDash, Komatsu and Bell Canada Data Thefts](https://breachnews.com/breaches/the-cabal-doordash-komatsu-bell-canada-leak-claims/) — BreachNews, 2026-12-07
- [BleepingComputer: Nestlé investigates cyberattack claimed by two hacking groups](https://www.bleepingcomputer.com/news/security/nestl-investigates-cyberattack-claimed-by-two-hacking-groups/) — BleepingComputer, 2026-12-08
- [BleepingComputer: Nestlé confirms cyberattack impacting customer, partner data](https://bleepingcomputer.com/news/security/nestl-confirms-cyberattack-impacting-customer-partner-data) — BleepingComputer, 2026-12-10
- [MobileSyrup: Hacker group claims responsibility for Bell data breach](https://mobilesyrup.com/2026/12/11/hacker-group-claims-responsibility-bell-data-breach) — MobileSyrup, 2026-12-11
- [Insider Gaming: Fnatic Confirms Personal Data Stolen During Recent Cyber Attack](https://insider-gaming.com/fnatic-cyberattack-data-stolen-users/) — Insider Gaming, 2026-12-11
- [Have I Been Pwned: Fnatic Data Breach](https://haveibeenpwned.com/Breach/Fnatic) — Have I Been Pwned, 2026-12-12
- [BleepingComputer: Nestlé data breach exposed information of 1 million accounts](https://bleepingcomputer.com/news/security/nestl-data-breach-exposed-information-of-1-million-accounts) — BleepingComputer, 2026-12-21
- [KELA: Unmasking The Cabal](https://www.kelacyber.com/blog/the-cabal-teenage-hackers-ai/) — KELA, 2026-12-22
- [BleepingComputer: USPS confirms cyberattack after 'The Cabal' claims data theft](https://www.bleepingcomputer.com/news/security/usps-confirms-cyberattack-after-the-cabal-claims-data-theft/) — BleepingComputer, 2026-12-22
- [The Record: USPS says it contained cyberattack after finding suspicious activity on servers](https://therecord.media/usps-contained-cyberattack-after-suspicious-activity) — The Record, 2026-12-22
- [GovInfoSecurity: USPS Hit by Emerging Data Extortion Group](https://www.govinfosecurity.com/usps-hit-by-emerging-data-extortion-group-a-33790) — GovInfoSecurity, 2026-12-22
- [Bell Canada: Important Cyber Security Update](https://bell.ca/cybernotice) — Bell Canada, 2026-12-25
