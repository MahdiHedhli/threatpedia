---
campaignId: "TP-CAMP-2013-0001"
title: "Carbanak Banking Campaign: Multi-Year Financial Institution Operations"
startDate: 2013-12-01
endDate: 2018-03-26
ongoing: false
attackType: "Financial Cybercrime / ATM Cashout and Fraudulent Bank Transfer"
severity: critical
sector: "Finance / Banking"
geography: "Global"
threatActor: "Carbanak"
attributionConfidence: A3
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel-automation"
generatedDate: 2026-05-06
cves: []
relatedIncidents: []
tags:
  - "carbanak"
  - "anunak"
  - "cobalt"
  - "financial-cybercrime"
  - "atm-cashout"
  - "banking"
  - "swift-fraud"
  - "spear-phishing"
sources:
  - url: "https://www.europol.europa.eu/media-press/newsroom/news/mastermind-behind-eur-1-billion-cyber-bank-robbery-arrested-in-spain"
    publisher: "Europol"
    publisherType: government
    reliability: R1
    publicationDate: "2018-03-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.poderjudicial.es/cgpj/es/Poder-Judicial/Noticias-Judiciales/La-Audiencia-Nacional-condena-a-4-anos-y-6-meses-de-carcel-a-un-hacker-ruso-por-estafar-casi-5-millones-de-euros-a-entidades-financieras"
    publisher: "Consejo General del Poder Judicial"
    publisherType: government
    reliability: R1
    publicationDate: "2021-07-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/three-members-notorious-international-cybercrime-group-fin7-custody-role-attacking-over-100"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2018-08-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securelist.com/carbanak-apt-the-great-bank-robbery/68732/"
    publisher: "Kaspersky"
    publisherType: vendor
    reliability: R1
    publicationDate: "2015-02-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G0008/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/ukrainian-suspected-leading-carbanak-gang-arrested-spain/amp/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2018-03-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/two-carbanak-gang-members-sentenced-8-years-prison/amp/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2021-06-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.theolivepress.es/spain-news/2021/07/16/russian-computer-hacker-from-the-costa-blanca-stole-e4-million-from-banks-and-is-jailed-by-spains-national-high-court/"
    publisher: "The Olive Press"
    publisherType: media
    reliability: R2
    publicationDate: "2021-07-16"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Kaspersky says the attackers sent emails with a malicious control panel file or a Word document that exploited known flaws."
  - techniqueId: "T1543.003"
    techniqueName: "Windows Service"
    tactic: "Persistence"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK says the Carbanak malware installs itself as a Windows service."
  - techniqueId: "T1056.001"
    techniqueName: "Keylogging"
    tactic: "Credential Access"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Kaspersky says logged keystrokes helped the attackers understand how each victim worked."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Persistence"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK says the group used bank employees' credentials to make transfers worth millions of dollars."
  - techniqueId: "T1113"
    techniqueName: "Screen Capture"
    tactic: "Collection"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Kaspersky says infected computers sent video recordings of staff activity to the attackers."
  - techniqueId: "T1219"
    techniqueName: "Remote Access Tools"
    tactic: "Command and Control"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK says the group used legitimate programs, such as AmmyyAdmin and TeamViewer, to control computers."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Kaspersky describes theft through ATMs, SWIFT transfers, and accounts with false balances."
---

## Executive Summary

From 2013, a criminal gang broke into banks and stole their money. It watched how employees worked and then copied their actions to move money or make ATMs pay out cash.

Europol said in 2018 that the gang had struck more than 100 financial institutions in more than 40 countries and caused losses of more than EUR 1 billion. These totals are estimates. Kaspersky wrote in 2015 that losses could be as high as $1 billion across up to 100 targets, and that money was known to have been taken in at least half of the financial cases.

Police arrested the suspected leader in Alicante, Spain, in March 2018. Two members were sentenced to eight years each in Kazakhstan in 2021.

The names are easy to confuse. Anunak and Carbanak are both names for the gang and for its malware. The U.S. Justice Department says the group behind attacks on American restaurants, [FIN7](/threat-actors/fin7/), is also called the Carbanak Group. MITRE ATT&CK tracks the two separately and says they may be linked, because several groups have used the Carbanak malware.

## Technical Analysis

**Getting in.** Bank employees received emails with a malicious attachment. Kaspersky said the documents used known flaws and that it had found no zero-day exploits in the campaign.

**Watching.** The malware recorded keystrokes and video of employees' screens. The attackers used this to learn each bank's procedures. On average, a robbery took two to four months from the first infection to the payout.

**Taking the money.** Kaspersky described three methods:

- ATMs were told to dispense cash at a set time, when an accomplice was waiting.
- Money was sent to the criminals' accounts over the SWIFT network.
- Databases were changed to create accounts with high balances, and accomplices then withdrew the money.

**New tools.** The gang moved from the Anunak malware to Carbanak. From 2016, according to Europol as reported by SecurityWeek, it used malware based on the Cobalt Strike testing tool. This is why some reports call it the Cobalt gang. MITRE ATT&CK lists Cobalt Group separately and says that it, too, may be linked to Carbanak.

## Attack Chain

### Stage 1: Email to Bank Staff

An employee opens an attachment that installs the malware.

### Stage 2: Lasting Access

The malware runs as a Windows service. The attackers also use ordinary remote control programs.

### Stage 3: Observation

Keystrokes and screen video show how the bank handles money.

### Stage 4: Reaching the Money Systems

The attackers use employees' credentials to reach payment and ATM systems.

### Stage 5: Cash-Out and Laundering

Accomplices collect cash or receive transfers. SecurityWeek reported that proceeds were often laundered through bitcoin.

## MITRE ATT&CK Mapping

### Initial Access

T1566.001 - Spearphishing Attachment: Kaspersky says the attackers sent emails with a malicious control panel file or a Word document that exploited known flaws.

### Persistence

T1543.003 - Windows Service: MITRE ATT&CK says the Carbanak malware installs itself as a Windows service.

T1078 - Valid Accounts: MITRE ATT&CK says the group used bank employees' credentials to make transfers worth millions of dollars.

### Credential Access

T1056.001 - Keylogging: Kaspersky says logged keystrokes helped the attackers understand how each victim worked.

### Collection

T1113 - Screen Capture: Kaspersky says infected computers sent video recordings of staff activity to the attackers.

### Command and Control

T1219 - Remote Access Tools: MITRE ATT&CK says the group used legitimate programs, such as AmmyyAdmin and TeamViewer, to control computers.

### Impact

T1657 - Financial Theft: Kaspersky describes theft through ATMs, SWIFT transfers, and accounts with false balances.

## Timeline

### 2013-12 — First Infections

Kaspersky found malware samples compiled in August 2013 and the first infections in December 2013.

### 2014-06 — Peak

Kaspersky saw the most infections in June 2014.

### 2015-02-16 — Public Report

Kaspersky published its findings on the campaign.

### 2016 — Cobalt Attacks

The gang began to use Cobalt Strike-based malware. In July 2016, more than $2.6 million was taken from machines of Taiwan's First Commercial Bank. A Spanish court later convicted a man for this theft, which it linked to malware called Cobalt.

### 2018-03-26 — Arrest in Spain

Europol announced the arrest of the suspected leader. The Spanish National Police led the case, with help from Europol, the FBI, and authorities in Romania, Moldova, Belarus, and Taiwan.

### 2021-06 — Sentences in Kazakhstan

SecurityWeek reported that two members had received eight years each over the theft of about $4.7 million from two Kazakh banks in 2016 and 2017.

### 2021-07-16 — Sentence in Spain

Spain's National Court announced a sentence of four and a half years for a Russian man over thefts of almost EUR 5 million with the Cobalt malware. The Olive Press reported that he had been arrested in March 2018. The court's announcement does not mention Carbanak or say that he was the suspected leader named by Europol.

## Remediation & Mitigation

No recent campaign by the original gang against banks was found in searches on December 24, 2026, but others have used the same malware. The following steps answer the methods described above:

- Patch office software quickly. The attackers relied on flaws that already had fixes.
- Block executable attachments, including control panel files.
- Keep ATM management, payment, and SWIFT systems separate from ordinary staff computers, and require multifactor authentication to reach them.
- Require a second person to approve large transfers and changes to account balances or limits.
- Compare account balances with an independent record to detect altered databases.
- Alert on ATM commands sent outside normal procedures and on remote control programs that the bank did not install.
- Look back over several months when investigating, because the attackers usually waited that long.

Correction, 2026-12-24: until this date the page told readers to use a U.S. government alert numbered AA19-206A for indicators and guidance on this campaign. No trace of an alert with that number was found, so the reference and the advice based on it have been removed.

## Sources & References

- [Europol: Mastermind behind EUR 1 billion cyber bank robbery arrested in Spain](https://www.europol.europa.eu/media-press/newsroom/news/mastermind-behind-eur-1-billion-cyber-bank-robbery-arrested-in-spain) — Europol, 2018-03-26
- [Consejo General del Poder Judicial: La Audiencia Nacional condena a 4 años y 6 meses de cárcel a un hacker ruso por estafar casi 5 millones de euros a entidades financieras](https://www.poderjudicial.es/cgpj/es/Poder-Judicial/Noticias-Judiciales/La-Audiencia-Nacional-condena-a-4-anos-y-6-meses-de-carcel-a-un-hacker-ruso-por-estafar-casi-5-millones-de-euros-a-entidades-financieras) — Consejo General del Poder Judicial, 2021-07-16
- [U.S. Department of Justice: Three Members of Notorious International Cybercrime Group “Fin7” In Custody for Role in Attacking Over 100 U.S. companies](https://www.justice.gov/opa/pr/three-members-notorious-international-cybercrime-group-fin7-custody-role-attacking-over-100) — U.S. Department of Justice, 2018-08-01
- [Kaspersky: The Great Bank Robbery: the Carbanak APT](https://securelist.com/carbanak-apt-the-great-bank-robbery/68732/) — Kaspersky, 2015-02-16
- [MITRE ATT&CK: Carbanak (G0008)](https://attack.mitre.org/groups/G0008/) — MITRE ATT&CK, 2026-07-31
- [SecurityWeek: Ukrainian Suspected of Leading Carbanak Gang Arrested in Spain](https://www.securityweek.com/ukrainian-suspected-leading-carbanak-gang-arrested-spain/amp/) — SecurityWeek, 2018-03-26
- [SecurityWeek: Two Carbanak Gang Members Sentenced to 8 Years in Prison](https://www.securityweek.com/two-carbanak-gang-members-sentenced-8-years-prison/amp/) — SecurityWeek, 2021-06-03
- [The Olive Press: Russian computer hacker from the Costa Blanca who stole €4 million from banks is jailed by Spain’s National High Court](https://www.theolivepress.es/spain-news/2021/07/16/russian-computer-hacker-from-the-costa-blanca-stole-e4-million-from-banks-and-is-jailed-by-spains-national-high-court/) — The Olive Press, 2021-07-16
