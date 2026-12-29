---
eventId: TP-2026-0490
title: "Reported Hack of the FBI's National Crime Information Center"
date: 2026-11-20
attackType: "Reported Intrusion"
severity: high
sector: "Government"
geography: "United States"
threatActor: "Unknown (China link suspected in press reports)"
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: C
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "fbi-fbijobs-peoplesoft-shinyhunters-breach-2026"
  - "fbi-dcsnet-surveillance-breach-2026"
  - "artex-agentic-framework-intrusion-wave-2026"
tags:
  - "fbi"
  - "ncic"
  - "criminal-justice"
  - "law-enforcement"
  - "government"
  - "united-states"
sources:
  - url: "https://le.fbi.gov/informational-tools/ncic"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2026-02-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://democrats-judiciary.house.gov/sites/evo-subsites/democrats-judiciary.house.gov/files/evo-media-document/2026-12-09-raskin-to-patel-fbi-re-cyber-breaches.pdf"
    publisher: "House Judiciary Committee Democrats"
    publisherType: government
    reliability: R2
    publicationDate: "2026-12-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/fbi-reportedly-hacked-again-this-time-targeting-nationwide-police-database/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/fbi-investigating-apparent-hack-of-its-key-national-criminal-justice-database-ap-source-says/"
    publisher: "SecurityWeek (Associated Press)"
    publisherType: media
    reliability: R1
    publicationDate: "2026-11-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.foxnews.com/politics/fbi-probes-second-cyberattack-months-hackers-breach-key-crime-database-sources-say"
    publisher: "Fox News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cyberscoop.com/kash-patel-fbi-ncic-database-hack/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R1
    publicationDate: "2026-11-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.yahoo.com/news/us/articles/us-officials-china-hackers-cia-224836442.html"
    publisher: "Newsmax (Yahoo News)"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thenextweb.com/news/artex-hackers-china-cia-fbi-breaches-nyt"
    publisher: "The Next Web"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-06"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.pbs.org/newshour/politics/fbi-portal-hack-compromised-personal-data-of-at-least-100000-people-lawmaker-says"
    publisher: "PBS News"
    publisherType: media
    reliability: R1
    publicationDate: "2026-12-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.yahoo.com/news/politics/articles/patel-told-fbi-employees-not-094520775.html"
    publisher: "CNN (Yahoo News)"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-10"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1213.006"
    techniqueName: "Databases"
    tactic: "Collection"
    attack-version: "v19"
    confidence: possible
    evidence: "Unnamed sources told Fox News that hackers breached the National Crime Information Center, a database of criminal justice records. Unnamed people familiar with the investigation told CNN that large volumes of data were taken from systems police use. No public FBI confirmation was found."
---

## Summary

Press reports in November 2026 said hackers had broken into the National Crime Information Center (NCIC), the FBI database that police across the United States use to check for warrants, missing persons and stolen property. CNN reported the apparent breach first, on November 20. The Associated Press (AP) and Fox News then cited their own unnamed sources.

FBI Director Kash Patel said on November 24 that an investigation was under way and gave no details. As of December 25, 2026, no public FBI statement was found that explains how the intruders got in, what they reached, or whether any records were taken or changed.

On December 10, CNN reported that hackers had taken large volumes of data, citing unnamed people familiar with the investigation. No public FBI confirmation was found. A senior House Democrat accused Patel of trying to cover up the breach, and the FBI denied hiding anything.

In early December, The New York Times reported that US officials suspected hackers linked to China, according to outlets that summarized the story. The US government has not publicly attributed the intrusion in the sources reviewed.

## Technical Analysis

Almost nothing technical is public. BleepingComputer, summarizing CNN's report, listed the open questions: when the intrusion took place, how the attackers got in, whether information was stolen, and whether police access was affected. Fox News said its sources described the entry point as still under investigation. CNN later reported that data had been taken, but it did not say which records or how many.

**The database.** NCIC has operated since 1967. The FBI's description lists 22 files:

- 15 cover people, including wanted and missing persons, protection orders, supervised release, gang membership and identity theft victims.
- Seven cover property, including vehicles, license plates, guns and boats.

It held more than 18 million active records as of 2023 and serves more than 100,000 law enforcement and criminal justice partners. Those figures describe the system, not what the intruders reached.

**Reported tool.** The Next Web and Newsmax, both citing The New York Times, say officials and experts associate the intrusion with ARTEX, an openly published framework that uses AI agents for penetration testing. That is a press account. An FBI Cyber Branch official told Nextgov/FCW, as quoted by The Next Web, that ARTEX activity on federal networks resembled what industry was tracking. The quoted remark does not mention NCIC.

## Attack Chain

No sequence of events has been published. Press accounts based on unnamed sources describe only an intrusion and a theft of data.

### Stage 1: Reported unauthorized access

Sources told CNN, the AP and Fox News that NCIC was hacked or apparently hacked. The method, the account or flaw used, and the length of access are not known.

### Stage 2: Reported data theft

People familiar with the investigation told CNN that the hackers took large volumes of data from systems used by police nationwide. No public FBI confirmation or description of the data was found.

## Impact Assessment

**What is not known.** No count of affected people or records has been published. The AP said the scope was not immediately clear, and its December coverage said the FBI still had not disclosed it. CNN's report of large-scale data theft gives no figure. None of the sources reviewed reports an outage of NCIC caused by the intrusion.

**Why it matters.** Rep. Jamie Raskin, the senior Democrat on the House Judiciary Committee, described two risks in a letter to Patel on December 9:

- Altered or deleted records could lead to wrongful arrests or unsafe encounters with police.
- Stolen records could expose victims, witnesses and informants to retaliation. NCIC also includes people with no criminal history, such as those protected by court orders.

These are possible consequences. The letter does not say that records were altered or that anyone was harmed.

**An existing safeguard.** The FBI says officers must confirm a positive match before they take official action on it. Agencies must also validate their records regularly. Those checks could limit the effect of a false record, but they would not undo a theft of data.

**A figure that belongs elsewhere.** Reports that at least 100,000 people were affected concern the separate breach of the FBI's [recruitment portal](/incidents/fbi-fbijobs-peoplesoft-shinyhunters-breach-2026/) in September, not NCIC.

## Attribution

No agency has publicly named a culprit in the sources reviewed.

- **China link.** The Next Web says The New York Times reported that hackers linked to China, using ARTEX, had likely also hit NCIC and the Agriculture Department. Newsmax's summary describes growing confidence among officials, not a confirmed finding. China's embassy in Washington rejected the claims.
- **FBI position.** Newsmax says the FBI did not respond to the newspaper's requests for comment.
- **ShinyHunters.** The group claimed the September breach of the recruitment portal. BleepingComputer said on November 21 that nothing indicated a link between that breach and NCIC.
- **Recent outages.** The AP reported a series of digital outages in government and business around the same time. Administration officials blamed routine upgrades and vulnerability fixes, and the AP saw no immediate sign of a connection.

The wider use of ARTEX is covered under [ARTEX intrusion wave](/campaigns/artex-agentic-framework-intrusion-wave-2026/). An earlier FBI breach, found in February 2026, involved a [surveillance records system](/incidents/fbi-dcsnet-surveillance-breach-2026/).

## Timeline

The date of the intrusion has not been published.

### Week of 2026-11-16 — Reported discovery

FBI officials learn of the intrusion, according to information cited in Raskin's letter.

### 2026-11-20 — First report

CNN reports that the FBI is investigating an apparent breach of NCIC.

### 2026-11-21 — Further reports

The AP and Fox News cite their own sources. President Donald Trump tells Fox News that he has just heard about the hack and that it is "not good." The FBI declines to comment to the AP.

### 2026-11-24 — Director's remarks

Patel tells reporters that the investigation is active. He says information will be released through the Justice Department or Congress.

### 2026-12-04 — Suspected China link reported

Newsmax summarizes The New York Times report.

### 2026-12-09 — Letter from Congress

Raskin accuses Patel of trying to cover up the breach. He writes that, according to information the committee received, Patel told FBI staff not to put anything about the investigation in writing. He asks Patel to testify by the end of the year.

### 2026-12-10 — FBI response

The FBI disputes the cover-up accusation on X, saying it "did not HIDE anything." It says Patel spoke with some members of Congress and offered briefings by phone. The AP's account mentions no specific reply about written records. CNN separately reports that people familiar with the investigation said the instruction hampered the initial response.

## Remediation & Mitigation

The FBI has not published guidance about the intrusion that the sources reviewed mention, and it has not described its own corrective steps.

General precautions for agencies that use NCIC, which are not FBI advice about this case:

- Follow official notices from the FBI and the state agency that manages the connection, not unofficial claims about the data.
- Keep confirming every match with the agency that entered the record before acting.
- Compare a sample of locally entered records with the original case files, starting with warrants and protection orders.
- Review accounts, connections and query logs for unusual activity, and remove access that is no longer needed.
- Report suspected misuse through established channels.

People protected by a court order, or concerned about their safety, can ask the issuing court or local police to check that the order is recorded correctly.

## Sources & References

- [FBI: National Crime Information Center (NCIC)](https://le.fbi.gov/informational-tools/ncic) — FBI, 2026-02-17
- [House Judiciary Committee Democrats: Letter from Ranking Member Jamie Raskin to FBI Director Kashyap Patel](https://democrats-judiciary.house.gov/sites/evo-subsites/democrats-judiciary.house.gov/files/evo-media-document/2026-12-09-raskin-to-patel-fbi-re-cyber-breaches.pdf) — House Judiciary Committee Democrats, 2026-12-09
- [BleepingComputer: FBI reportedly hacked again, this time targeting nationwide police database](https://www.bleepingcomputer.com/news/security/fbi-reportedly-hacked-again-this-time-targeting-nationwide-police-database/) — BleepingComputer, 2026-11-21
- [SecurityWeek (Associated Press): FBI Investigating Apparent Hack of Its Key National Criminal Justice Database, AP Source Says](https://www.securityweek.com/fbi-investigating-apparent-hack-of-its-key-national-criminal-justice-database-ap-source-says/) — SecurityWeek (Associated Press), 2026-11-21
- [Fox News: FBI probes second cyberattack in months as hackers breach key crime database, sources say](https://www.foxnews.com/politics/fbi-probes-second-cyberattack-months-hackers-breach-key-crime-database-sources-say) — Fox News, 2026-11-21
- [CyberScoop: Patel mum on FBI crime info database hack, citing ongoing investigation](https://cyberscoop.com/kash-patel-fbi-ncic-database-hack/) — CyberScoop, 2026-11-24
- [Newsmax (Yahoo News): US Officials Link China Hackers to CIA, FBI Breaches](https://www.yahoo.com/news/us/articles/us-officials-china-hackers-cia-224836442.html) — Newsmax (Yahoo News), 2026-12-04
- [The Next Web: China-linked hackers used AI tool Artex to breach US agencies, NYT reports](https://thenextweb.com/news/artex-hackers-china-cia-fbi-breaches-nyt) — The Next Web, 2026-12-06
- [PBS News: FBI portal hack compromised personal data of at least 100,000 people, lawmaker says](https://www.pbs.org/newshour/politics/fbi-portal-hack-compromised-personal-data-of-at-least-100000-people-lawmaker-says) — PBS News, 2026-12-10
- [CNN (Yahoo News): Patel told FBI employees not to document hack investigation, Democrat charges](https://www.yahoo.com/news/politics/articles/patel-told-fbi-employees-not-094520775.html) — CNN (Yahoo News), 2026-12-10
