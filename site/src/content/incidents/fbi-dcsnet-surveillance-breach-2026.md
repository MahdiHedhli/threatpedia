---
eventId: "TP-2026-0025"
title: "FBI Surveillance System Breach"
date: 2026-02-17
attackType: "data-breach"
severity: critical
sector: "Government"
geography: "United States"
threatActor: "Unknown (China link suspected in press reports)"
attributionConfidence: A4
reviewStatus: "under_review"
confidenceGrade: B
generatedBy: "dangermouse-bot"
generatedDate: 2026-04-16
cves: []
relatedSlugs:
  - "fbi-fbijobs-peoplesoft-shinyhunters-breach-2026"
tags:
  - "fbi"
  - "surveillance"
  - "pen-register"
  - "fisma"
  - "law-enforcement"
  - "third-party-access"
sources:
  - url: "https://ny1.com/nyc/manhattan/ap-top-news/2026/03/05/fbi-investigating-suspicious-cyber-activity-on-system-holding-sensitive-surveillance-information"
    publisher: "Associated Press"
    publisherType: media
    reliability: R1
    publicationDate: "2026-03-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/fbi-investigates-breach-of-surveillance-and-wiretap-systems/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.foxnews.com/politics/fbi-notified-congress-last-week-china-linked-hack-deemed-major-incident"
    publisher: "Fox News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.yahoo.com/news/articles/fbi-labels-data-breach-major-182037821.html"
    publisher: "The Hill"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.nextgov.com/cybersecurity/2026/04/suspected-chinese-breach-fbi-system-exposed-surveillance-targets-phone-numbers/412612"
    publisher: "Nextgov/FCW"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.techrepublic.com/article/news-china-linked-fbi-surveillance-breach-major-incident/"
    publisher: "TechRepublic"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.aol.com/news/fbi-labels-suspected-china-hack-003927896.html"
    publisher: "NBC News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://amp.insurancejournal.com/news/national/2026/04/06/864534.htm"
    publisher: "Bloomberg"
    publisherType: media
    reliability: R1
    publicationDate: "2026-04-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cpomagazine.com/cyber-security/fbi-surveillance-system-security-breach-declared-a-major-cyber-incident/"
    publisher: "CPO Magazine"
    publisherType: media
    reliability: R3
    publicationDate: "2026-04-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.nextgov.com/cybersecurity/2026/09/stolen-fbi-data-reveals-employees-roles-intelligence-and-surveillance/416182/"
    publisher: "Nextgov/FCW"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thenextweb.com/news/artex-hackers-china-cia-fbi-breaches-nyt"
    publisher: "The Next Web"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-06"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1199"
    techniqueName: "Trusted Relationship"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "The FBI said access was obtained through a third party. A notice to Congress quoted in press reports referred to a commercial internet service provider's vendor infrastructure."
---

## Summary

The FBI confirmed in April 2026 that a breach of one of its unclassified networks was a "major incident" under the Federal Information Security Modernization Act (FISMA), and said the intruder got in through a third party. Press reports say the affected system held data from court-authorized phone surveillance, including the numbers of people the bureau was monitoring.

The link to China comes from press reports, not from the government. Politico, The Wall Street Journal, NBC News, and Fox News reported suspected Chinese involvement, and the reports reviewed rest on unnamed officials and sources. The Associated Press (AP) and Bloomberg said the notices to Congress they reviewed did not identify who was responsible, and the FBI statements quoted in the coverage reviewed do not name a suspect.

This page follows press reporting. No public FBI or Justice Department report on the breach was found as of December 24, 2026.

## Technical Analysis

The FBI said it found anomalous activity on an unclassified network, used its technical capabilities to remediate it, and determined that access came through a third party. A March notice to Congress, seen by the AP, Politico, and Bloomberg, said the attackers used a commercial internet service provider's vendor infrastructure. The provider has not been named in the coverage cited. No vulnerability, malware, or account has been described publicly.

According to the same notice, the system held returns from pen register and trap-and-trace orders, along with personal information about subjects of FBI investigations. These tools record which numbers a phone calls and which numbers call it, not what is said. CNN, which reported the breach first, cited a source who said the affected systems handled wiretap and foreign intelligence surveillance warrants.

Several details vary by outlet:

- **System name.** Some coverage and commentators call the system the Digital Collection System Network, or DCSNet. In CPO Magazine that name comes from an outside security executive. The FBI statements quoted in the coverage reviewed do not use it.
- **Location.** Fox News reported that the breach involved FBI systems in the Virgin Islands and not headquarters.

## Attack Chain

Only two steps have been described publicly.

### Stage 1: Access Through a Third Party

The attackers reached the FBI network through a third party. The notice to Congress pointed to an internet service provider's vendor infrastructure.

### Stage 2: Exposure of Surveillance Data

Nextgov/FCW's sources said the FBI had identified that phone numbers of surveillance targets were exposed. How the data was reached, and how much was copied, has not been disclosed.

## Impact Assessment

A major incident under FISMA is one likely to cause demonstrable harm to U.S. national security, foreign relations, or the economy. It can also be one that exposes personal information and carries similar risks. NBC News reported that the FBI briefed lawmakers and that former officials saw a serious counterintelligence failure.

The main concern is that a list of monitored numbers can show a foreign service which of its people or contacts the FBI is watching. John Fokker of Trellix, a former Dutch police official, told Nextgov/FCW that such information could help a country identify compromised assets and cut ties with them.

The number of people affected has not been published. No source reviewed says that the content of calls was taken.

## Attribution

No government body has publicly attributed the breach in the sources reviewed. The AP and Bloomberg both said the notices to Congress did not identify who might be responsible. The China link rests on these press reports:

- **NBC News** cited a senior law enforcement official and another source for the description of a suspected Chinese intrusion. One source said the methods resembled those of Salt Typhoon, the group behind the telecom breaches uncovered in 2024.
- **Fox News** said it was told that China was responsible, without naming an official.
- **Nextgov/FCW** called the breach suspected China-linked and pointed to The Wall Street Journal's reporting. It said it had not independently confirmed a definitive link.
- **BleepingComputer** said in March that it was unclear whether the breach was connected to Salt Typhoon.

A resemblance in methods does not show that Salt Typhoon carried out this intrusion.

A different FBI breach came to light in September 2026, when ShinyHunters took data from the bureau's [recruitment systems](/incidents/fbi-fbijobs-peoplesoft-shinyhunters-breach-2026/). Nextgov/FCW treats the two as separate. In December 2026, The Next Web relayed a New York Times report that hackers linked to China also appeared likely to have reached the FBI's National Crime Information Center. That is a different system, and the coverage does not connect it to this breach.

## Timeline

### 2026-02-17 — Unusual Activity Investigated

The FBI begins looking into abnormal activity on the network, according to the notice to Congress. The date of the first intrusion has not been published.

### 2026-03-05 — Investigation Confirmed

CNN first reports the breach. The FBI tells the AP that it has identified and addressed suspicious activity on its networks, and the AP describes the notice sent to Congress. TechRepublic says lawmakers had been told of the investigation by March 4.

### 2026-03-23 — Major Incident Determination

Senior Justice Department officials conclude that the breach meets the FISMA threshold for a major incident. Congress is notified afterward.

### 2026-04-01 — Determination Reported

Politico reports the classification. Bloomberg and others follow on April 2.

### 2026-04-03 — FBI Confirms

The FBI confirms the classification to The Hill and says access came through a third party. Nextgov/FCW reports that target phone numbers were exposed and that remediation is still under way.

## Remediation & Mitigation

The FBI said it had moved to remediate the activity and was following FISMA requirements, including notice to Congress. It has not described specific fixes in the coverage cited. Bloomberg reported that the Justice Department set up a working group on cyber resilience and incident response.

As general practice, organizations that hold sensitive records on networks reached by outside providers should:

- list every provider connection and the systems it can reach
- limit and monitor provider access, and separate it from sensitive data stores
- treat metadata about investigations or customers as sensitive even when the system is unclassified

On December 24, 2026, several details were removed because no source reviewed supports them. They include a January 2026 compromise of a contractor, a formal inquiry on February 28, the use of valid accounts, and a list of exposed data that covered addresses, employment history, and family contacts. The name DCSNet was also taken out of the title because the FBI has not confirmed it in the coverage reviewed.

## Sources & References

- [Associated Press: FBI investigating 'suspicious' cyber activity on system holding sensitive surveillance information](https://ny1.com/nyc/manhattan/ap-top-news/2026/03/05/fbi-investigating-suspicious-cyber-activity-on-system-holding-sensitive-surveillance-information) — Associated Press, 2026-03-05
- [BleepingComputer: FBI investigates breach of surveillance and wiretap systems](https://www.bleepingcomputer.com/news/security/fbi-investigates-breach-of-surveillance-and-wiretap-systems/) — BleepingComputer, 2026-03-06
- [Fox News: FBI notified Congress last week of China-linked hack deemed 'major incident'](https://www.foxnews.com/politics/fbi-notified-congress-last-week-china-linked-hack-deemed-major-incident) — Fox News, 2026-04-02
- [The Hill: FBI labels data breach 'major incident,' notifies Congress](https://www.yahoo.com/news/articles/fbi-labels-data-breach-major-182037821.html) — The Hill, 2026-04-03
- [Nextgov/FCW: Suspected Chinese breach of FBI system exposed surveillance targets' phone numbers](https://www.nextgov.com/cybersecurity/2026/04/suspected-chinese-breach-fbi-system-exposed-surveillance-targets-phone-numbers/412612) — Nextgov/FCW, 2026-04-03
- [TechRepublic: FBI Declares Surveillance System Breach a 'Major Incident'](https://www.techrepublic.com/article/news-china-linked-fbi-surveillance-breach-major-incident/) — TechRepublic, 2026-04-03
- [NBC News: FBI labels suspected China hack of law enforcement data 'a major cyber incident'](https://www.aol.com/news/fbi-labels-suspected-china-hack-003927896.html) — NBC News, 2026-04-03
- [Bloomberg: FBI Calls Breach of Sensitive Agency Networks a 'Major Incident'](https://amp.insurancejournal.com/news/national/2026/04/06/864534.htm) — Bloomberg, 2026-04-06
- [CPO Magazine: FBI Surveillance System Security Breach Declared a Major Cyber Incident](https://www.cpomagazine.com/cyber-security/fbi-surveillance-system-security-breach-declared-a-major-cyber-incident/) — CPO Magazine, 2026-04-10
- [Nextgov/FCW: Stolen FBI data reveals employees' roles in intelligence and surveillance](https://www.nextgov.com/cybersecurity/2026/09/stolen-fbi-data-reveals-employees-roles-intelligence-and-surveillance/416182/) — Nextgov/FCW, 2026-09-23
- [The Next Web: China-linked hackers used AI tool Artex to breach US agencies, NYT reports](https://thenextweb.com/news/artex-hackers-china-cia-fbi-breaches-nyt) — The Next Web, 2026-12-06
