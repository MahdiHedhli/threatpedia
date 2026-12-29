---
eventId: "TP-2026-0422"
title: "Operation Endgame Disrupts SocGholish, Amadey, and StealC"
date: 2026-06-18
attackType: "Law Enforcement Disruption"
severity: high
sector: "Cybercrime Infrastructure"
geography: "Global"
threatActor: "TA569 and the operators of Amadey and StealC"
attributionConfidence: A2
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "evil-corp"
  - "turla"
  - "operation-endgame-gootloader-castlerat-stealc-2026"
tags:
  - "operation-endgame"
  - "socgholish"
  - "fakeupdates"
  - "amadey"
  - "stealc"
  - "ta569"
  - "infostealer"
  - "malware-as-a-service"
  - "law-enforcement"
  - "europol"
  - "wordpress"
sources:
  - url: "https://www.eurojust.europa.eu/news/operation-endgame-continues-international-coalition-takes-malware-offline"
    publisher: "European Union Agency for Criminal Justice Cooperation"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.politie.nl/en/news/2026/june/18/international-law-enforcement-initiate-hunt-on-malware-group-socgholish.html"
    publisher: "Dutch National Police"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.politie.nl/en/news/2026/june/24/11-operation-endgame-two-infostealers-taken-down-again.html"
    publisher: "Dutch National Police"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bka.de/DE/Presse/Listenseite_Pressemitteilungen/2026/Presse2026/260624_Endgame.html"
    publisher: "German Federal Criminal Police Office"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://rcmp.ca/en/news/2026/06/4354276"
    publisher: "Royal Canadian Mounted Police"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.presseportal.de/blaulicht/pm/7/6389442"
    publisher: "German Federal Criminal Police Office"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/CSA/2026/261116.pdf"
    publisher: "Federal Bureau of Investigation"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blogs.microsoft.com/on-the-issues/2026/06/24/scaling-cybercrime-disruption-through-innovation-and-ai/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2026/06/24/stealc-and-amadey-breaking-down-infostealers-and-the-cybercrime-services-that-deliver-them/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.proofpoint.com/us/blog/threat-insight/sayonara-socgholish-operation-endgame-disrupts-major-cybercrime-operation"
    publisher: "Proofpoint"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.proofpoint.com/us/blog/threat-insight/stealc-you-later-proofpoint-and-ibm-x-force-support-operation-endgame"
    publisher: "Proofpoint"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.derp.ca/research/ta2726-wordpress-malware-launchpads/"
    publisher: "Derp"
    publisherType: research
    reliability: R3
    publicationDate: "2026-07-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.helpnetsecurity.com/2026/06/24/operation-endgame-stealc-amadey-malware-disrupted/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-24"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1189"
    techniqueName: "Drive-by Compromise"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Dutch police say SocGholish used compromised legitimate WordPress sites to deliver malware to visitors."
  - techniqueId: "T1204.002"
    techniqueName: "Malicious File"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Proofpoint describes a fake browser update page that leads the visitor to download a malicious script file."
  - techniqueId: "T1059.007"
    techniqueName: "JavaScript"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Proofpoint describes the first SocGholish payload as a JScript file run by Windows Script Host."
  - techniqueId: "T1555.003"
    techniqueName: "Credentials from Web Browsers"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft reports that StealC takes saved credentials and cookies from many browsers."
  - techniqueId: "T1053.005"
    techniqueName: "Scheduled Task"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft reports that Amadey copies itself to a user folder and creates a scheduled task."
  - techniqueId: "T1105"
    techniqueName: "Ingress Tool Transfer"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft describes Amadey as a loader that delivers StealC, other malware, and sometimes ransomware."
---

## Summary

In June 2026, police and prosecutors working under Operation Endgame disrupted three malware services: SocGholish, Amadey, and StealC. The action week ran from June 15 to June 19. Authorities announced the SocGholish part on June 18 and the results for all three on June 24.

Eurojust reports that 326 servers and 142 domains were taken out of action and that 27 million compromised data sets were recovered. Germany's Federal Criminal Police Office (BKA) says criminal crypto assets worth more than $47 million were identified and flagged, which restricts their use. Dutch police say 14,971 infected websites were cleaned, and the Royal Canadian Mounted Police (RCMP) gives the same number.

The official releases reviewed announce no arrests and name no suspects. Microsoft filed a separate civil lawsuit against alleged operators and affiliates of Amadey and StealC. One research group saw SocGholish delivery continue into July, and StealC was a target again in a [second action in November 2026](/incidents/operation-endgame-gootloader-castlerat-stealc-2026/).

## Technical Analysis

**SocGholish**, also called FakeUpdates, turns legitimate websites into delivery points. Attackers add a script to compromised sites, most of them running WordPress, and visitors who match certain criteria see a false browser update. Proofpoint tracks the operator as TA569 and says it relies on traffic distribution systems, including one run by a separate actor it calls TA2726, to choose which visitors to target. The downloaded script gives attackers a first foothold, which can lead to ransomware. Dutch police say SocGholish has been active since 2017.

**Amadey** is a loader sold as a service since at least 2018. Microsoft says it stays on a computer through a scheduled task and can fetch other malware, run commands, take screenshots, and enable remote desktop access. It has delivered StealC, Lumma Stealer, remote access trojans, cryptocurrency miners, and sometimes ransomware.

**StealC** is an information stealer sold since January 2023. It collects browser passwords and cookies, cryptocurrency wallets, and data from messaging, email, and gaming applications. It can also install further malware. Proofpoint and IBM X-Force describe one case in which an infection led to LockBit Black ransomware.

Microsoft says Amadey and StealC were written by different criminals but share infrastructure and are often used together. Its legal team treated them as a single conspiracy.

**How the disruption worked.** The three parts used different methods:

- The RCMP's cybercrime team in Vancouver developed a technique, based on information from Dutch police, to clean infected websites. The RCMP says it is also meant to prevent reinfection by SocGholish.
- Proofpoint and IBM X-Force found a flaw in StealC's control panel. Law enforcement used it to help locate and seize servers. The developers had fixed the flaw in February 2026.
- Microsoft used court orders, domain seizures, and notices to hosting providers against more than 200 Amadey and StealC control domains and addresses.
- Germany's Federal Office for Information Security redirected traffic from infected systems to its own servers so that they could not reach the criminals.

## Attack Chain

This record covers a law enforcement action. The stages show how the three services fit into an intrusion and how the operation interrupted them.

### Stage 1: Delivery

SocGholish used false browser updates on compromised websites. Amadey and StealC spread through phishing, malicious advertising, cracked software, and pages that trick users into running commands.

### Stage 2: Loading and Theft

Amadey installed further malware. StealC collected credentials, cookies, and wallet data and sent them to servers run by its customers.

### Stage 3: Sale or Reuse of Access

Stolen data was sold or used for fraud and account takeover. Access from SocGholish could be passed on for ransomware attacks.

### Stage 4: Disruption

Authorities seized servers and domains, cleaned websites, recovered stolen credentials, and began notifying victims.

## Impact Assessment

The published figures overlap but do not cover the same things:

| Source | Scope | Figures |
|---|---|---|
| Eurojust | All three services | 326 servers, 142 domains, 27 million data sets |
| BKA | All three services | More than 320 servers, 40 of them in Germany; about 27 million credentials from over 385,000 victims |
| Dutch police | SocGholish | 106 servers and domains; 14,971 websites cleaned |
| RCMP | SocGholish | 2,488 computers disinfected |
| Dutch police | Amadey and StealC | More than 24 million credentials from about 384,000 computers |
| Proofpoint and IBM X-Force | Amadey and StealC | 296 servers, 66 domains, more than 25.6 million unique credentials |
| Microsoft | Amadey and StealC | More than 140,000 infected computers in the first two weeks of May; control cut for more than 18,000 |

The agencies word the website figure differently. Dutch police say the sites were cleaned, the RCMP says they were "actioned," and the BKA says about 15,000 were rendered harmless.

Dutch police also report that login details for about 1.4 million WordPress sites had been leaked, which leaves those sites open to new infections. Owners were notified through services such as Have I Been Pwned, the Shadowserver Foundation, and Spamhaus.

## Attribution

Dutch and Canadian police link SocGholish to [Evil Corp](/threat-actors/evil-corp/), a Russian cybercrime group under Western sanctions. Proofpoint is more cautious: it notes that public reporting associates TA569 with Evil Corp. It also ties SocGholish infections to the WastedLocker, LockBit, and RansomHub ransomware families.

The operators of Amadey and StealC have not been named in the official releases reviewed. Microsoft says the Russian state-linked actor Secret Blizzard, also known as [Turla](/threat-actors/turla/), has used Amadey infections to reach targets in Ukraine, which shows that customers were not only financially motivated criminals.

German prosecutors are investigating suspected commercial extortion by an organized group. Microsoft's case is a civil action that relies on the U.S. Racketeer Influenced and Corrupt Organizations Act. It is not a criminal charge.

Eurojust names authorities from Belgium, Canada, Denmark, France, Germany, the Netherlands, the United Kingdom, and the United States. Europol and Eurojust coordinated the work.

### After the takedown

- **SocGholish delivery continued.** Research group Derp observed the operation through 2026-07-21 and says it was still active at that date. It lists delivery domains first seen on June 20 and June 26, after the announcement, and counted 1,509 WordPress sites carrying the redirect code between April and July. Derp uses Proofpoint's label, TA2726, for that code. An FBI alert of 2026-11-16 also refers to 1,509 sites still active in that period.
- **Traffic suppliers remained.** Proofpoint expected TA2726 to be largely unaffected because it serves several criminal groups, and it warned that other groups could fill the gap.
- **StealC came back.** Germany's BKA says its operators adapted their infrastructure and put it back into service. Authorities targeted it again in November 2026, together with Gootloader and CastleRAT.

## Timeline

### 2026-02 — StealC Panel Flaw Fixed

StealC's developers closed the weakness that researchers had found in the control panel.

### 2026-05-26 — Last StealC Release Before the Operation

Proofpoint and IBM X-Force recorded version 2.22.0 as the latest build.

### 2026-06-15 — Action Week Begins

Investigators in several countries started coordinated action, which lasted until June 19.

### 2026-06-18 — SocGholish Disruption Announced

Dutch, Canadian, U.S., and German authorities announced the removal of 106 servers and domains and the cleaning of 14,971 websites.

### 2026-06-24 — Amadey and StealC Disruption Announced

Europol, Eurojust, and national police published the combined results. Microsoft announced its civil case the same day.

### 2026-07-21 — SocGholish Delivery Still Observed

Derp ended its observation period with the operation still active.

### 2026-11-12 — StealC Targeted Again

Authorities announced a new Operation Endgame action that included StealC.

## Remediation & Mitigation

**For WordPress site owners:**
- Change all administrator passwords, require multifactor authentication, and delete accounts you do not recognize.
- Update WordPress, themes, and plugins, and remove those you do not use.
- Check for injected scripts and unknown plugins, and block PHP execution in upload folders. If the site was compromised, restore a clean backup and close the entry point.

**For organizations:**
- Prevent Windows from running downloaded `.js` files directly, for example by restricting Windows Script Host where it is not needed.
- Deliver browser updates through managed channels and tell staff that websites never provide them.
- Treat an infostealer infection as a credential incident. Reset the passwords of every account used on the device and end active sessions, because stolen cookies can bypass multifactor authentication.
- Investigate SocGholish or Amadey alerts quickly. Both can precede ransomware.

**For individuals:** Dutch police offer a check at politie.nl/checkyourhack to see whether login details appear in the recovered data.

## Sources & References

- [European Union Agency for Criminal Justice Cooperation: Operation Endgame Continues: International Coalition Takes Malware Offline](https://www.eurojust.europa.eu/news/operation-endgame-continues-international-coalition-takes-malware-offline) — European Union Agency for Criminal Justice Cooperation, 2026-06-24
- [Dutch National Police: International Law Enforcement Initiate Hunt on Malware Group SocGholish](https://www.politie.nl/en/news/2026/june/18/international-law-enforcement-initiate-hunt-on-malware-group-socgholish.html) — Dutch National Police, 2026-06-18
- [Dutch National Police: Operation Endgame: Two Infostealers Taken Down Again](https://www.politie.nl/en/news/2026/june/24/11-operation-endgame-two-infostealers-taken-down-again.html) — Dutch National Police, 2026-06-24
- [German Federal Criminal Police Office: Operation Endgame mit weiterem Erfolg: Drei gefährliche Schadsoftware-Varianten vom Netz genommen](https://www.bka.de/DE/Presse/Listenseite_Pressemitteilungen/2026/Presse2026/260624_Endgame.html) — German Federal Criminal Police Office, 2026-06-24
- [Royal Canadian Mounted Police: Operation Endgame: RCMP Join International Partners in Crackdown of Russian Cybercriminal Network](https://rcmp.ca/en/news/2026/06/4354276) — Royal Canadian Mounted Police, 2026-06-18
- [German Federal Criminal Police Office: Pressemitteilung der Generalstaatsanwaltschaft Frankfurt am Main -ZIT- und des Bundeskriminalamtes](https://www.presseportal.de/blaulicht/pm/7/6389442) — German Federal Criminal Police Office, 2026-11-12
- [Federal Bureau of Investigation: Gootloader Malware Using SEO Poisoning and Compromised Websites to Gain Initial Access](https://www.ic3.gov/CSA/2026/261116.pdf) — Federal Bureau of Investigation, 2026-11-16
- [Microsoft: Scaling Cybercrime Disruption Through Innovation and AI](https://blogs.microsoft.com/on-the-issues/2026/06/24/scaling-cybercrime-disruption-through-innovation-and-ai/) — Microsoft, 2026-06-24
- [Microsoft: StealC and Amadey: Breaking Down Infostealers and the Cybercrime Services That Deliver Them](https://www.microsoft.com/en-us/security/blog/2026/06/24/stealc-and-amadey-breaking-down-infostealers-and-the-cybercrime-services-that-deliver-them/) — Microsoft, 2026-06-24
- [Proofpoint: Sayonara, SocGholish: Operation Endgame Disrupts Major Cybercrime Operation](https://www.proofpoint.com/us/blog/threat-insight/sayonara-socgholish-operation-endgame-disrupts-major-cybercrime-operation) — Proofpoint, 2026-06-17
- [Proofpoint: StealC You Later: Proofpoint and IBM X-Force Support Operation Endgame Disruptions](https://www.proofpoint.com/us/blog/threat-insight/stealc-you-later-proofpoint-and-ibm-x-force-support-operation-endgame) — Proofpoint, 2026-06-24
- [Derp: 1,509 WordPress Sites Feed an Active SocGholish Chain](https://www.derp.ca/research/ta2726-wordpress-malware-launchpads/) — Derp, 2026-07-22
- [Help Net Security: Law Enforcement Hits StealC and Amadey Malware Networks](https://www.helpnetsecurity.com/2026/06/24/operation-endgame-stealc-amadey-malware-disrupted/) — Help Net Security, 2026-06-24
