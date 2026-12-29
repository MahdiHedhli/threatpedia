---
eventId: "TP-2026-0546"
title: "FinCEN Takes Systems Offline After Unauthorized Access (November 2026)"
date: 2026-11-24
attackType: "Unauthorized Access"
severity: high
sector: "Government"
geography: "United States"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs: []
tags:
  - "fincen"
  - "us-treasury"
  - "bank-secrecy-act"
  - "suspicious-activity-reports"
  - "bsa-e-filing"
  - "beneficial-ownership"
  - "government"
  - "service-disruption"
sources:
  - url: "https://www.fincen.gov/sites/default/files/100/ORDER-FIN-2026-R002.pdf"
    publisher: "Financial Crimes Enforcement Network"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.fincen.gov/sites/default/files/100/BOI-ORDER-FIN-2026-R003.pdf"
    publisher: "Financial Crimes Enforcement Network"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.fincen.gov/sites/default/files/100/FAQs-Regarding-Service-Disruption.pdf"
    publisher: "Financial Crimes Enforcement Network"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-28"
    accessDate: "2026-12-29"
    archived: false
  - url: "https://bankingjournal.aba.com/2026/12/fincen-publishes-update-faqs-about-recent-system-outage/"
    publisher: "ABA Banking Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-28"
    accessDate: "2026-12-29"
    archived: false
  - url: "https://ncua.gov/newsroom/press-release/2026/joint-statement-supervisory-policy-bank-secrecy-act-reporting-response-service-disruption"
    publisher: "National Credit Union Administration"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/treasury-fincen-takes-systems-offline-after-cyber-incident"
    publisher: "The Record"
    publisherType: media
    reliability: R1
    publicationDate: "2026-11-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cyberscoop.com/fincen-investigates-cybersecurity-incident-systems-offline/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R1
    publicationDate: "2026-11-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.newsweek.com/treasury-financial-crime-unit-cyber-incident-fincen-12766120"
    publisher: "Newsweek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bankinfosecurity.com/treasury-fincen-cyber-incident-disrupts-regulatory-filings-a-33523"
    publisher: "BankInfoSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ndba.com/news/FinCENPlanstoSoonReopenBSAEFilingSystemFollowingOutage/"
    publisher: "North Dakota Bankers Association"
    publisherType: community
    reliability: R2
    publicationDate: "2026-12-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.occrp.org/en/news/cybersecurity-incident-continues-to-hamper-key-us-treasury-reporting-portal"
    publisher: "OCCRP"
    publisherType: media
    reliability: R1
    publicationDate: "2026-12-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://pingoru.io/providers/hummingbird/incidents/218261"
    publisher: "Pingoru"
    publisherType: community
    reliability: R3
    publicationDate: "2026-12-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://dysruptionhub.com/incidents/profiles/financial-crimes-enforcement-network-2026-01/"
    publisher: "DysruptionHub"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.unit21.ai/blog/fincen-down-why-unit21-files-sars-directly"
    publisher: "Unit21"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-14"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1489"
    techniqueName: "Service Stop"
    tactic: "Impact"
    attack-version: "v19"
    confidence: possible
    evidence: "Batch filing failed from November 18, six days before FinCEN disclosed unauthorized access. FinCEN says it took systems offline itself that day as a precaution, so the loss of service may be its own response and not an action by the intruder."
---

## Summary

The Financial Crimes Enforcement Network (FinCEN), the US Treasury bureau that collects suspicious activity reports from banks, said on November 24, 2026 that it was investigating "unauthorized access to a limited subset of its systems." It took some systems offline as a precaution, and said that its filing website kept working although some services might be unavailable.

On December 28, FinCEN said the Treasury Department had investigated the root cause and determined the scope and impact, and that it was confident the intruder was no longer in its systems. It said the Treasury was told of unusual activity on November 18 and that systems were taken offline that day.

FinCEN has still not said publicly which systems were reached, when the intruder got in, who was responsible, or whether information was read or copied. In November, news outlets reported, without naming a speaker, that there was no evidence of a breach of the main Bank Secrecy Act (BSA) or beneficial ownership databases. No named Treasury official was found saying this.

The most visible effect was on banks. The channel many of them use to send reports in bulk stopped working on or before November 18. The channel returned on December 14, according to two companies that file through it, and FinCEN issued new credentials to its users. Delayed bank reports are due by December 30. Certain ownership filings now have until January 15, 2027. A second service, the Financial Institution (FI) Portal, was still offline as of December 28.

## Technical Analysis

**What FinCEN confirmed in November**, in the notice on its filing website and in its order of November 24:

- There was unauthorized access to a limited part of its systems.
- FinCEN took some systems offline as a proactive measure.
- Its notice said the filing website remained in operation, although some services might be unavailable. The Financial Institutions Hotline was unaffected.
- A service disruption was hindering filers. The order describes it only in those terms and does not mention a cybersecurity incident.

**What FinCEN added on December 28**, in a list of questions and answers:

- The Treasury Department was told of unusual activity in FinCEN's unclassified systems on November 18.
- The incident was contained to a subset of systems. The bulk filing channel and the FI Portal were not exposed.
- FinCEN, other agencies, and an outside forensics firm reviewed the evidence. FinCEN reports no evidence that the intruder used the access to reach systems of law enforcement, financial regulators, or financial institutions.
- FinCEN sees no evidence of a remaining threat in its systems.

The document does not say whether bank reports or ownership records were viewed or taken, and it does not describe the root cause.

The filing company Unit21 gives a different account of the website, saying that it was down for everyone for a time before it reopened. It gives no dates.

**What rests on people who were not named:**

- A FinCEN official told Newsweek and BankInfoSecurity that the FBI, the Cybersecurity and Infrastructure Security Agency (CISA), and outside forensic examiners were involved. The Record attributes the role of the FBI and CISA to a FinCEN spokesperson.
- The Record reported investigators' current view that the BSA and beneficial ownership databases showed no evidence of a breach. CyberScoop had the same from a source for the ownership databases, and Newsweek said it understood that neither had been breached.

These accounts describe an early stage of an investigation. The December 28 document neither repeats nor withdraws the statement about the two databases.

**Why bulk filing stopped.** Failures began about six days before the public notice. The December 28 document points to FinCEN's own decision to disconnect systems: it says systems were taken offline on November 18 to protect BSA data, and that bulk filing came back only after its security had been verified.

## Attack Chain

FinCEN has not described the intrusion. The stages below cover only what is public.

### Stage 1: Unauthorized access

Someone reached a limited subset of FinCEN systems. The method, date of entry, and duration are not public. FinCEN dates the discovery to November 18.

### Stage 2: Disruption of bulk filing

Secure Data Transfer Mode (SDTM, also called Secure Direct Transfer Mode), which connects banks' servers directly to FinCEN, stopped accepting batches. The filing software company Hummingbird reported trouble from about 5:45 PM Eastern time on November 18, according to BankInfoSecurity.

### Stage 3: Containment

FinCEN says it took systems offline on November 18. It later posted a public notice about the incident. A FinCEN official told BankInfoSecurity that the notice went up on the night of November 24, but the outlet found an alert in an archived copy of the site from November 20. Hummingbird had already mentioned a FinCEN notice on November 19 about the SDTM disruption, without reference to an intrusion.

### Stage 4: Restoration of bulk filing

FinCEN issued new SDTM credentials to all filers, according to Hummingbird's status notices. The company said the service was back in production on December 14, a date FinCEN confirmed on December 28. DysruptionHub reported that Unit21 also sent filings through the restored channel that day.

## Impact Assessment

**Banks and other filers.** Institutions that used SDTM as of November 18 may submit BSA reports due between November 18 and December 29 by December 30, 2026. Certain beneficial ownership reports and FinCEN ID updates first had the same deadline. On December 23, FinCEN extended it to January 15, 2027 for those due from November 18, 2026 to January 14, 2027. That order leaves the bank deadline unchanged, and FinCEN's December 28 answers confirm it. The banks' other duties, including monitoring for suspicious transactions, did not change.

Four regulators covering banks and credit unions said they would not take action over late filings caused by the disruption. They asked institutions to keep a record of affected reports and of their attempts to file.

**FI Portal users.** Banks use this portal to answer certain law enforcement information requests, known as section 314(a) requests, and for some other reports. It was still offline on December 28. FinCEN moved deadlines for responses due between November 18, 2026 and January 7, 2027 to January 8, 2027.

**Law enforcement.** A delay in filing also delays the information that investigators receive. Banks can phone the hotline when a report is urgent. OCCRP quoted John Byrne, vice chair of the compliance company AML RightSource, as saying that law enforcement could not access the data at all. FinCEN did not answer OCCRP's questions, and no official confirmation of that claim was found.

**Sensitive data.** FinCEN holds reports about people and companies whose banks consider their transactions suspicious. Being named in such a report is not an accusation of a crime. Exposure could harm them and alert the subjects of investigations. As of December 29, 2026, no source reviewed shows that such reports were taken, and FinCEN has not addressed the question directly.

**Length of the disruption.** Bulk filing was down for 26 days, from November 18 to December 14. Hummingbird could resume only for customers that had updated their credentials, and closed its own incident on the evening of December 16. It warned that confirmations could take longer than usual because of FinCEN's backlog. FinCEN said on December 28 that acknowledgments were still delayed.

## Attribution

FinCEN has not named a suspect, and its December 28 document refers only to a "threat actor." The Record reported that no hacking group had claimed the intrusion as of November 25.

News of the incident came on the same day as reports of a breach of an intelligence system used by the CIA and the Office of the Director of National Intelligence. CyberScoop wrote that it was unclear whether the two were related. The timing alone does not connect them. Earlier intrusions at the Treasury that were blamed on Chinese state-backed groups are also not evidence about this one.

## Timeline

### 2026-11-18 — Bulk filing fails

The Treasury Department learns of unusual activity in FinCEN's systems, and FinCEN takes systems offline, according to its December 28 account. A filing software provider reports problems with batch submissions. FinCEN's later order covers reports due from this date. OCCRP gives November 12 as the start of restricted access to the portal; the reason for the difference is not known.

### 2026-11-24 — Notice and order

FinCEN posts its notice on unauthorized access and issues Order FIN-2026-R002, which extends deadlines. Bank and credit union regulators publish a joint statement.

### 2026-11-25 — First details of the investigation

News outlets report the involvement of the FBI, CISA, and forensic examiners.

### 2026-12-09 — Restoration date

The North Dakota Bankers Association reports that FinCEN plans to have SDTM running again by December 14.

### 2026-12-11 — Restrictions continue

OCCRP reports that banks still cannot fully use the filing system.

### 2026-12-14 — Bulk filing returns

Hummingbird says SDTM is back in production and that it is submitting batches again for customers with new credentials.

### 2026-12-23 — Second order

FinCEN issues Order FIN-2026-R003, which moves the deadline for certain beneficial ownership reports and FinCEN ID updates to January 15, 2027.

### 2026-12-28 — Investigation results

FinCEN publishes questions and answers. It says the intruder is out of its systems and that the FI Portal is not yet restored.

### 2026-12-30 — Extended deadline

Delayed bank reports covered by the November 24 order are due.

## Remediation & Mitigation

FinCEN said it was working to return all systems to normal operation. It has published no technical details or indicators.

**For banks and other filers:**

- If you file through SDTM, install the new credentials, submit delayed reports by December 30, and keep proof of submission. Acknowledgments are delayed. FinCEN says a report shown as "Accepted" or "Transmitted" was received and should not be sent again only because no acknowledgment has arrived.
- Check the notice on the BSA E-Filing website for the current status and any change to the deadlines.
- Keep a list of delayed reports, with original due dates and evidence of attempts to file.
- Call the Financial Institutions Hotline, 1-866-556-3974, about activity that law enforcement needs to know at once.
- Continue transaction monitoring and prepare reports as usual.

**General precautions while details are not public:**

- Be suspicious of messages that claim to come from FinCEN and ask for credentials, a new upload address, or a repeat submission. Go to the official website directly.
- Take new addresses, certificates, or credentials only from FinCEN's official instructions.
- Retire the old SDTM credentials, and review their recent use.
- Keep a tested manual procedure for reports that have legal deadlines.

## Sources & References

- [Financial Crimes Enforcement Network: Temporary, limited exceptive relief for certain Bank Secrecy Act and Corporate Transparency Act submissions (FIN-2026-R002)](https://www.fincen.gov/sites/default/files/100/ORDER-FIN-2026-R002.pdf) — Financial Crimes Enforcement Network, 2026-11-24
- [Financial Crimes Enforcement Network: Temporary, limited exceptive relief for certain Beneficial Ownership Information Reports and FinCEN ID submissions (FIN-2026-R003)](https://www.fincen.gov/sites/default/files/100/BOI-ORDER-FIN-2026-R003.pdf) — Financial Crimes Enforcement Network, 2026-12-23
- [Financial Crimes Enforcement Network: Frequently Asked Questions Regarding Service Disruption](https://www.fincen.gov/sites/default/files/100/FAQs-Regarding-Service-Disruption.pdf) — Financial Crimes Enforcement Network, 2026-12-28
- [ABA Banking Journal: FinCEN publishes update, FAQs about recent system outage](https://bankingjournal.aba.com/2026/12/fincen-publishes-update-faqs-about-recent-system-outage/) — ABA Banking Journal, 2026-12-28
- [National Credit Union Administration: Joint Statement of Supervisory Policy for Bank Secrecy Act Reporting in Response to a Service Disruption](https://ncua.gov/newsroom/press-release/2026/joint-statement-supervisory-policy-bank-secrecy-act-reporting-response-service-disruption) — National Credit Union Administration, 2026-11-24
- [The Record: Treasury's FinCEN takes systems offline after cybersecurity incident](https://therecord.media/treasury-fincen-takes-systems-offline-after-cyber-incident) — The Record, 2026-11-25
- [CyberScoop: FinCEN investigates cybersecurity incident, takes systems offline](https://cyberscoop.com/fincen-investigates-cybersecurity-incident-systems-offline/) — CyberScoop, 2026-11-25
- [Newsweek: Government financial crime unit hit by "cybersecurity incident"](https://www.newsweek.com/treasury-financial-crime-unit-cyber-incident-fincen-12766120) — Newsweek, 2026-11-25
- [BankInfoSecurity: Treasury FinCEN Cyber Incident Disrupts Regulatory Filings](https://www.bankinfosecurity.com/treasury-fincen-cyber-incident-disrupts-regulatory-filings-a-33523) — BankInfoSecurity, 2026-11-25
- [North Dakota Bankers Association: FinCEN Plans to Soon Reopen BSA E-Filing System Following Outage](https://www.ndba.com/news/FinCENPlanstoSoonReopenBSAEFilingSystemFollowingOutage/) — North Dakota Bankers Association, 2026-12-09
- [OCCRP: Cybersecurity 'Incident' Continues to Hamper Key US Treasury Reporting Portal](https://www.occrp.org/en/news/cybersecurity-incident-continues-to-hamper-key-us-treasury-reporting-portal) — OCCRP, 2026-12-11
- [Pingoru: Hummingbird Outage History, 2026 (copy of Hummingbird's status notices, "Delays submitting batch filings to FinCEN")](https://pingoru.io/providers/hummingbird/incidents/218261) — Pingoru, 2026-12-17
- [DysruptionHub: FinCEN cybersecurity incident disrupts filing services](https://dysruptionhub.com/incidents/profiles/financial-crimes-enforcement-network-2026-01/) — DysruptionHub, 2026-12-20
- [Unit21: FinCEN Down: Why Unit21 Files SARs Directly](https://www.unit21.ai/blog/fincen-down-why-unit21-files-sars-directly) — Unit21, 2026-12-14
