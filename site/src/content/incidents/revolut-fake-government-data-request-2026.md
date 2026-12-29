---
eventId: "TP-2026-0531"
title: "Revolut Gives Customer Data to an Impostor Using a Government Email Address (September 2026)"
date: 2026-09-12
attackType: "Social Engineering"
severity: high
sector: "Financial Services"
geography: "Europe"
threatActor: "iamnotavillain (claimed)"
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "drivewealth-data-breach-2026"
tags:
  - "revolut"
  - "fintech"
  - "impersonation"
  - "emergency-data-request"
  - "government-email-compromise"
  - "identity-documents"
  - "cryptocurrency"
  - "extortion"
  - "italy"
  - "data-breach"
sources:
  - url: "https://www.ic3.gov/CSA/2024/241104.pdf"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2024-11-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://techcrunch.com/2026/09/12/revolut-confirms-customer-data-breach-through-fake-government-requests/"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.irishtimes.com/business/2026/09/14/revolut-blames-sophisticated-impersonation-scam-for-customer-data-breach/"
    publisher: "The Irish Times"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ansa.it/sito/notizie/topnews/2026/09/16/revolut-inchiesta-pm-reggio-calabria-per-intrusione-in-sistema-informatico_cbd30156-2ced-4548-ab50-b481ff82b399.html"
    publisher: "ANSA"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.corrieredellacalabria.it/2026/09/16/truffa-a-revolut-indaga-la-procura-di-reggio-calabria-si-attiva-anche-la-dna/"
    publisher: "Corriere della Calabria"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cointelegraph.com/news/italy-government-email-breach-revolut-data-leak"
    publisher: "Cointelegraph"
    publisherType: media
    reliability: R3
    publicationDate: "2026-09-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.occrp.org/en/news/hackers-demand-3m-ransom-in-revolut-data-leak"
    publisher: "OCCRP"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/revolut-data-breach-5-months-680-high-profile-accounts-3m-ransom/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://uk.finance.yahoo.com/news/revolut-hack-criminals-steal-data-100514204.html"
    publisher: "Euronews"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.mlex.com/mlex/articles/2525511"
    publisher: "MLex"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.mlex.com/mlex/articles/2527689"
    publisher: "MLex"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-21"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1684.001"
    techniqueName: "Impersonation"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Revolut says an unauthorized third party posed as a government agency and sent fraudulent information requests, which led to the disclosure of customer data."
  - techniqueId: "T1586.002"
    techniqueName: "Email Accounts"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: probable
    evidence: "ANSA reports that a compromised institutional email of the Prefecture of Reggio Calabria was used. Corriere della Calabria reports that investigators were still checking whether the account had been hacked or cloned."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "A group calling itself iamnotavillain publicly demanded 6,000 Monero, about $3 million, and threatened to sell the customer data."
---

## Summary

On September 12, 2026, Revolut confirmed that it had handed customer data to someone posing as a government agency. The fraudulent requests came from an email address on a real government domain. Revolut said its own systems and customer funds were not affected.

Banks must answer lawful requests from police and other authorities. In this case the impostor used that duty to obtain information without breaking into the bank.

**Confirmed by Revolut:** the impersonation, the disclosure, and a limited number of affected customers. Its message to customers lists identity documents among the data.

**Reported:** the number affected was about 680. Reuters attributed this to a source, according to OCCRP. A later Euronews report attributes the figure to Revolut itself, but no company statement giving it was found.

**Claimed by the attackers:** a campaign lasting about six months, the selection of customers with large cryptocurrency holdings, and the theft of 147 GB of Italian police data. None of this has been officially confirmed.

A group calling itself "iamnotavillain" demanded about $3 million. Prosecutors in Reggio Calabria, Italy, have opened a criminal investigation.

## Technical Analysis

No flaw in Revolut's software has been reported. The weak point was the process for deciding whether a request from an authority was real.

Revolut said an unauthorized third party sent the requests from a legitimate government agency's email domain. It has declined to name the agency. Italian media identified the address as belonging to the Prefecture of Reggio Calabria, a local office of the Interior Ministry. According to Cointelegraph, citing ANSA, the prefecture denied sending any requests to Revolut.

**How the address was obtained is unsettled.** Investigators told Italian media that they were not certain whether a computer at the prefecture or the ministry had been compromised. They were also checking whether the certified mailbox had been hacked or cloned. The security firm Hudson Rock said that logins for the ministry's certified email domain had been stolen by information-stealing malware in the past, and judged that the attacker probably used one of those. That is an inference, and it does not prove which login was used here.

**Certified email did not prove who was writing.** Italy's certified email system, known as PEC, confirms that a message was sent and delivered. It cannot show that the person using the mailbox is entitled to it. Italy's CERT-AGID has handled more than 650 cases of abused PEC accounts since the start of 2026, Cointelegraph reported.

**How long it lasted is disputed.** Hudson Rock described about five months of requests, and the attackers claimed six. Revolut has said only that it identified the scam recently and blocked the address when it did.

## Attack Chain

### Stage 1: Control of a trusted address

The attacker obtained the ability to send mail from a government domain. Investigators had not established how as of mid-September.

### Stage 2: Impersonation

Posing as an authority, the attacker asked Revolut for information about specific customers. The attackers say they chose people who appeared to hold large amounts of cryptocurrency, a claim Revolut has not confirmed.

### Stage 3: Disclosure

Revolut treated the requests as genuine and supplied customer records.

### Stage 4: Extortion

The group published a demand on its website with a countdown and threatened to sell the data. Revolut said it had received no direct contact and had not negotiated.

### Stage 5: Release of data

OCCRP reported on September 17 that the attackers had begun publishing information they said belonged to individual customers.

## Impact Assessment

**Data involved.** A customer notification seen by TechCrunch listed dates of birth, postal and email addresses, phone numbers, and copies of passports and driver's licenses. It said verification selfies, account statements, and transaction histories may also have been included. OCCRP says the transaction histories included Bitcoin transactions.

**Number of people.** Revolut's public wording was "limited." The figure of about 680 is widely reported, but its origin is described in two ways, as noted above. Revolut has more than 80 million customers, so this is a small group with a serious level of exposure.

**Why it is serious.** The records can combine a person's identity papers, home address, and wealth. That raises the risk of identity fraud and targeted phishing. For people known to hold cryptocurrency, it also raises the risk of threats or robbery.

**What was not affected.** Revolut said that its systems, databases, and customer funds remained secure.

**Regulators.** Revolut says it alerted data protection and financial regulators. MLex reported on September 21 that the company was working with the UK's Financial Conduct Authority, which had asked it for information, and with Lithuania's State Data Protection Inspectorate. The UK Information Commissioner's Office said it was assessing the report it had received. Euronews reported that Italy's data protection authority had started checks at Italian banks and contacted its Lithuanian counterpart, because Revolut's European bank is registered there. OCCRP noted that no regulator had publicly concluded that Revolut broke data protection rules. A search up to December 25, 2026, found no published penalty.

## Attribution

The name "iamnotavillain" is used by the group that made the $3 million demand. Its demand of 6,000 Monero was posted on September 16 with a 24-hour deadline.

Another account, "Revolut Smilik," was tied to an earlier demand for 10,000 Bitcoin. The main group says that this person was an impersonator or former associate with only part of the data. OCCRP said this had not been independently verified.

Reggio Calabria prosecutors are investigating suspected unlawful access to a computer system of public interest. Italy's National Anti-Mafia and Anti-Terrorism Directorate is involved because a government body may have been breached, and the postal police are examining the group's claims. No arrests, charges, or named suspects appear in the sources reviewed.

Revolut customers were warned in the same month about a [breach at the US broker DriveWealth](/incidents/drivewealth-data-breach-2026/). That was a separate intrusion into another company, and no published evidence links the two.

## Timeline

### 2026-09-12 — Revolut confirms the disclosure

TechCrunch publishes the company's confirmation, a day after a researcher posted the customer notification online.

### 2026-09-14 — Regulators informed

Revolut tells The Irish Times that affected people have been contacted and that authorities and regulators have been alerted.

### 2026-09-16 — Criminal investigation and ransom demand

Reggio Calabria prosecutors open an inquiry. The group posts its demand for 6,000 Monero.

### 2026-09-17 — Data release reported

OCCRP reports that the attackers have started to publish customer information.

### 2026-09-18 — Checks by the privacy authority

Euronews reports checks at Italian banks and contact between the Italian and Lithuanian data protection authorities.

### 2026-09-21 — UK financial regulator asks questions

MLex reports that the Financial Conduct Authority has asked Revolut for information.

## Remediation & Mitigation

Revolut says it blocked the address, reported the matter to the authorities, and contacted affected customers directly. It has not described any change to how it checks requests.

**For companies that answer requests from authorities.** The FBI warned in November 2024 that criminals were using compromised government mailboxes to send false emergency requests. Drawing on that guidance and on this case:

- Do not treat a government email domain, or a certified message, as proof of the sender's authority.
- Confirm each new requester by calling the agency on a number found independently, not one given in the request.
- Slow down when a request stresses urgency, and have a second trained person review it.
- Give only the data that the legal basis covers. Identity document images and selfies should need separate approval.
- Log requests by agency and by customer. Review unusual patterns, such as one office asking about many customers in different countries.
- Recheck past requests from an agency as soon as one of its accounts is reported stolen.
- Include false requests from authorities in incident response plans.

**For government offices:**

- Protect official and certified mailboxes with phishing-resistant multi-factor authentication.
- Check regularly for stolen staff credentials, unexpected recovery addresses, and sign-ins from unfamiliar places.
- Give companies a published contact for verifying requests.

**For affected customers:**

- Be suspicious of calls or messages that quote your transactions or documents. Contact Revolut through its app.
- Ask the issuing authority whether an exposed passport or license should be replaced.
- If you hold cryptocurrency, review your personal security as well as your account security, and report threats to the police.

## Sources & References

- [FBI: Easy Access to Information for Conducting Fraudulent Emergency Data Requests Impacts US-Based Companies and Law Enforcement Agencies (PDF)](https://www.ic3.gov/CSA/2024/241104.pdf) — FBI, 2024-11-04
- [TechCrunch: Revolut confirms customer data breach through fake government requests](https://techcrunch.com/2026/09/12/revolut-confirms-customer-data-breach-through-fake-government-requests/) — TechCrunch, 2026-09-12
- [The Irish Times: Revolut blames 'sophisticated impersonation scam' for customer data breach](https://www.irishtimes.com/business/2026/09/14/revolut-blames-sophisticated-impersonation-scam-for-customer-data-breach/) — The Irish Times, 2026-09-14
- [ANSA: Revolut, inchiesta pm Reggio Calabria per intrusione in sistema informatico (Italian)](https://www.ansa.it/sito/notizie/topnews/2026/09/16/revolut-inchiesta-pm-reggio-calabria-per-intrusione-in-sistema-informatico_cbd30156-2ced-4548-ab50-b481ff82b399.html) — ANSA, 2026-09-16
- [Corriere della Calabria: Truffa a Revolut, indaga la Procura di Reggio Calabria. Si attiva anche la Dna (Italian)](https://www.corrieredellacalabria.it/2026/09/16/truffa-a-revolut-indaga-la-procura-di-reggio-calabria-si-attiva-anche-la-dna/) — Corriere della Calabria, 2026-09-16
- [Cointelegraph: Italy investigates government email breach linked to Revolut data leak](https://cointelegraph.com/news/italy-government-email-breach-revolut-data-leak) — Cointelegraph, 2026-09-16
- [OCCRP: Hackers Demand $3M Ransom in Revolut Data Leak](https://www.occrp.org/en/news/hackers-demand-3m-ransom-in-revolut-data-leak) — OCCRP, 2026-09-17
- [SecurityWeek: Revolut Data Breach: 5 Months, 680 High-Profile Accounts, $3M Ransom](https://www.securityweek.com/revolut-data-breach-5-months-680-high-profile-accounts-3m-ransom/) — SecurityWeek, 2026-09-17
- [Euronews: Revolut hack: criminals steal data of 700 European clients, demand $3m ransom](https://uk.finance.yahoo.com/news/revolut-hack-criminals-steal-data-100514204.html) — Euronews, 2026-09-18
- [MLex: Revolut data breach report being assessed by UK's data protection watchdog](https://www.mlex.com/mlex/articles/2525511) — MLex, 2026-09-15
- [MLex: Revolut breach on desks of UK finance regulator, Lithuanian privacy watchdog](https://www.mlex.com/mlex/articles/2527689) — MLex, 2026-09-21
