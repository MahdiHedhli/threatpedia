---
name: "Mabna Institute"
aliases:
  - "Silent Librarian"
  - "COBALT DICKENS"
  - "TA407"
affiliation: "Iran (contractor for the Islamic Revolutionary Guard Corps, according to the US government)"
motivation: "Espionage / Financial"
status: unknown
country: "Iran"
firstSeen: "2013"
lastSeen: "2020"
targetSectors:
  - "Higher Education"
  - "Government"
  - "Private Companies"
  - "Non-Governmental Organizations"
targetGeographies:
  - "United States"
  - "United Kingdom"
  - "Canada"
  - "Australia"
  - "Europe"
  - "Asia"
tools:
  - "SingleFile"
  - "HTTrack Website Copier"
  - "Let's Encrypt certificates"
mitreMappings:
  - techniqueId: "T1598.003"
    techniqueName: "Spearphishing Link"
    tactic: "Reconnaissance"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The Justice Department and Secureworks describe emails that sent university staff to copies of their own login pages to collect passwords."
  - techniqueId: "T1594"
    techniqueName: "Search Victim-Owned Websites"
    tactic: "Reconnaissance"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The 2018 US release says the operators studied professors' published work before writing to them."
  - techniqueId: "T1589.002"
    techniqueName: "Email Addresses"
    tactic: "Reconnaissance"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The 2018 US release says staff names and email addresses at private and government targets were gathered from open sources."
  - techniqueId: "T1583.001"
    techniqueName: "Domains"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Secureworks and Proofpoint report heavy use of free top-level domains for pages that imitate universities."
  - techniqueId: "T1588.002"
    techniqueName: "Tool"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Secureworks found that public tools, SingleFile and HTTrack, were used to copy login pages."
  - techniqueId: "T1588.004"
    techniqueName: "Digital Certificates"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Secureworks reports that most of the imitation sites it saw in 2019 used Let's Encrypt certificates."
  - techniqueId: "T1110.003"
    techniqueName: "Password Spraying"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "US prosecutors describe trying common passwords across many accounts at companies and government bodies."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "US prosecutors say stolen professor credentials were used to enter accounts and university library systems."
  - techniqueId: "T1114.003"
    techniqueName: "Email Forwarding Rule"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The 2018 US release describes rules that forwarded mail from compromised accounts to accounts the operators controlled."
attributionConfidence: A1
attributionRationale: "The US Justice Department and Treasury say the Mabna Institute carried out intrusions for Iran's Islamic Revolutionary Guard Corps. Treasury sanctioned the company in 2018, and prosecutors have charged 17 people, 9 in 2018 and 8 more in 2026. The charges are allegations. Security vendors link the Silent Librarian phishing activity to the company through matching methods and infrastructure."
reviewStatus: "draft_ai"
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
tags:
  - "iran"
  - "irgc"
  - "mabna-institute"
  - "silent-librarian"
  - "cobalt-dickens"
  - "ta407"
  - "higher-education"
  - "credential-phishing"
  - "intellectual-property-theft"
  - "indictment"
sources:
  - url: "https://www.justice.gov/usao-sdny/pr/17-iranians-charged-conducting-massive-cyber-theft-campaign-behalf-islamic"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/17-iranians-charged-conducting-massive-cyber-theft-campaign-behalf-islamic-revolutionary"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/usao-sdny/pr/nine-iranians-charged-conducting-massive-cyber-theft-campaign-behalf-islamic"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2018-03-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://home.treasury.gov/news/press-releases/sm0332"
    publisher: "U.S. Department of the Treasury"
    publisherType: government
    reliability: R1
    publicationDate: "2018-03-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G0122"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sophos.com/en-us/blog/cobalt-dickens-goes-back-to-school-again"
    publisher: "Secureworks"
    publisherType: vendor
    reliability: R1
    publicationDate: "2019-09-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.proofpoint.com/us/threat-insight/post/threat-actor-profile-ta407-silent-librarian"
    publisher: "Proofpoint"
    publisherType: vendor
    reliability: R1
    publicationDate: "2019-10-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.threatdown.com/blog/silent-librarian-apt-phishing-attack"
    publisher: "ThreatDown"
    publisherType: vendor
    reliability: R1
    publicationDate: "2020-10-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://malpedia.caad.fkie.fraunhofer.de/actor/cobalt_dickens"
    publisher: "Malpedia"
    publisherType: research
    reliability: R2
    publicationDate: "2020-12-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cybersecuritydive.com/news/doj-charges-17-iran-hacking-campaign-us-university/828212/"
    publisher: "Cybersecurity Dive"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-18"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

The Mabna Institute is an Iranian company that, according to the US government, broke into universities, companies, and government bodies on behalf of the Islamic Revolutionary Guard Corps (IRGC) and other Iranian clients. US prosecutors say it was set up around 2013 to help Iranian universities and research bodies obtain foreign scientific material.

Security companies track closely related phishing against universities as Silent Librarian, COBALT DICKENS, or TA407. The activity is known for one simple method repeated at large scale: an email about a library account, and a link to a copy of the university's own login page.

In August 2026 the US Justice Department unsealed an expanded indictment against 17 people, 8 of them newly charged. The charges are allegations, and the defendants are presumed innocent. Neither release says that anyone has been arrested. The latest phishing campaign described in the technical reports reviewed dates from 2020, so whether the group is still active is unclear.

## Notable Campaigns

### University accounts, 2013 to 2017

Prosecutors allege a campaign that ran from about 2013 until at least December 2017. It targeted more than 100,000 professors' accounts and broke into about 8,000. The 2026 release counts 144 US universities and 178 abroad; the 2018 release gave 176 abroad, in 21 countries. Prosecutors put the academic data and intellectual property taken at more than 31 terabytes.

The often-quoted figure of $3.4 billion is what US universities spent to obtain and access the data concerned. It is not a measured loss.

Stolen articles, theses, and e-books were sold in Iran through a website called Megapaper. A second site, Gigapaper, sold access to university libraries through compromised accounts.

### Companies, governments, and international bodies

The 2026 release says at least 42 US companies, 11 companies abroad, and 5 US federal and state agencies were also compromised. It names the Department of Labor, the Federal Energy Regulatory Commission, and the states of Hawaii and Indiana, along with the United Nations and UNICEF. The companies and government bodies spent more than $20 million on investigation and repair, prosecutors say. The releases do not give dates for each intrusion.

### Continued phishing after the 2018 charges

The first indictment in March 2018 did not end the activity attributed to the group.

- **July and August 2019.** Secureworks found a new operation with at least 20 new domains aimed at more than 60 universities. By then it had seen at least 380 universities in over 30 countries targeted over time.
- **Autumn 2020.** Malwarebytes reported another start-of-term campaign, with imitation sites for universities in Australia, Canada, Germany, the Netherlands, Singapore, Sweden, the United Kingdom, and the United States.

## Technical Capabilities

The group is not known for custom malware. MITRE lists no malware for it. Its results come from preparation, volume, and repetition.

**Research and lures.** The 2018 release says the operators read professors' work and wrote emails that seemed to come from a colleague at another university. Later campaigns relied on library themes such as overdue notices and loan renewals, often with copied branding and signatures. Proofpoint saw small batches of tens or hundreds of messages, each written for one university.

**Copied login pages.** Public tools such as SingleFile and HTTrack were used to clone library and staff portals. The pages sat on free domains under endings such as .tk, .ml, and .ga, usually with Let's Encrypt certificates. After a victim signed in, the page passed them to the real site.

**Spreading between universities.** Proofpoint describes compromised accounts at one university being used to phish the next. Secureworks also saw messages sent through university systems that had already been compromised.

**Password spraying.** Against companies and government bodies, the operators collected staff addresses and tried common or default passwords across many accounts, according to US prosecutors.

**Mailbox access.** In many cases they copied mailboxes and set rules that forwarded new mail to accounts they controlled.

**Hosting.** In 2020 Malwarebytes found that most phishing sites were behind Cloudflare and that some of the servers were in Iran. It read this as a choice of hosting out of reach of Western police.

### Defensive priorities

- Require multi-factor authentication on library, email, and remote access systems. Proofpoint recommended this for all exposed university services, and phishing-resistant methods are stronger still.
- Expect library-themed phishing at the start of each academic year and warn staff and students in advance.
- Watch for newly registered domains that contain the university's library or login host names.
- Alert on new rules that forward mail outside the organization.
- Look for one address or network trying the same few passwords against many accounts.

## Attribution

The link to the Iranian state comes from the US government. The Justice Department says the company carried out many intrusions for the IRGC, which it calls one of several Iranian bodies that gather intelligence, and specifically the university campaign. The Treasury Department sanctioned the company and ten people on March 23, 2018. Nine were tied to the company, and the tenth to a separate attack on a US media company.

US releases name Gholamreza Rafatnejad and Ehsan Mohammadi as the company's founders. Both are among those charged. Prosecutors describe others as hackers for hire or contract workers. The State Department is offering up to $10 million for information on the location of five of the defendants.

Some of the defendants are also accused over the 2017 hack and attempted extortion of the television company HBO. The releases link that case to individual defendants, so it should not be read as a proven operation of the company.

The vendor names cover observed phishing and do not necessarily match the company exactly. Proofpoint describes TA407 as financially motivated and based in Iran. Secureworks calls COBALT DICKENS likely directed by the Iranian government. Malwarebytes tied the 2020 sites to the group through matching registration patterns, which is weaker evidence than an indictment. Malpedia also lists the names TA4900 and Yellow Nabu.

## MITRE ATT&CK Profile

- **Reconnaissance.** Collecting names, addresses, and research interests from public sources, then sending links to pages that capture passwords ([T1594](https://attack.mitre.org/techniques/T1594/), [T1589.002](https://attack.mitre.org/techniques/T1589/002/), [T1598.003](https://attack.mitre.org/techniques/T1598/003/)).
- **Resource Development.** Registering free lookalike domains, obtaining free certificates, and copying login pages with public tools ([T1583.001](https://attack.mitre.org/techniques/T1583/001/), [T1588.004](https://attack.mitre.org/techniques/T1588/004/), [T1588.002](https://attack.mitre.org/techniques/T1588/002/)).
- **Credential Access.** Password spraying against companies and government bodies ([T1110.003](https://attack.mitre.org/techniques/T1110/003/)).
- **Initial Access.** Signing in to mail and library systems with stolen credentials ([T1078](https://attack.mitre.org/techniques/T1078/)).
- **Collection.** Forwarding rules on compromised mailboxes ([T1114.003](https://attack.mitre.org/techniques/T1114/003/)).

## Sources & References

- [U.S. Department of Justice: 17 Iranians Charged With Conducting Massive Cyber Theft Campaign On Behalf Of The Islamic Revolutionary Guard Corps And Other Iranian Entities](https://www.justice.gov/usao-sdny/pr/17-iranians-charged-conducting-massive-cyber-theft-campaign-behalf-islamic) — U.S. Department of Justice, 2026-08-18
- [U.S. Department of Justice: 17 Iranians Charged with Conducting Massive Cyber Theft Campaign on Behalf of the Islamic Revolutionary Guard Corps and Other Iranian Entities](https://www.justice.gov/opa/pr/17-iranians-charged-conducting-massive-cyber-theft-campaign-behalf-islamic-revolutionary) — U.S. Department of Justice, 2026-08-18
- [U.S. Department of Justice: Nine Iranians Charged With Conducting Massive Cyber Theft Campaign On Behalf Of The Islamic Revolutionary Guard Corps](https://www.justice.gov/usao-sdny/pr/nine-iranians-charged-conducting-massive-cyber-theft-campaign-behalf-islamic) — U.S. Department of Justice, 2018-03-23
- [U.S. Department of the Treasury: Treasury Sanctions Iranian Cyber Actors for Malicious Cyber-Enabled Activities Targeting Hundreds of Universities](https://home.treasury.gov/news/press-releases/sm0332) — U.S. Department of the Treasury, 2018-03-23
- [MITRE ATT&CK: Silent Librarian](https://attack.mitre.org/groups/G0122) — MITRE ATT&CK, 2026-07-31
- [Secureworks: COBALT DICKENS Goes Back to School…Again](https://www.sophos.com/en-us/blog/cobalt-dickens-goes-back-to-school-again) — Secureworks, 2019-09-11
- [Proofpoint: Threat Actor Profile: TA407, the Silent Librarian](https://www.proofpoint.com/us/threat-insight/post/threat-actor-profile-ta407-silent-librarian) — Proofpoint, 2019-10-14
- [ThreatDown: Silent Librarian APT right on schedule for 20/21 academic year](https://www.threatdown.com/blog/silent-librarian-apt-phishing-attack) — ThreatDown, 2020-10-14
- [Malpedia: COBALT DICKENS](https://malpedia.caad.fkie.fraunhofer.de/actor/cobalt_dickens) — Malpedia, 2020-12-02
- [Cybersecurity Dive: DOJ charges 17 people in Iran-backed hacking campaign against US](https://www.cybersecuritydive.com/news/doj-charges-17-iran-hacking-campaign-us-university/828212/) — Cybersecurity Dive, 2026-08-18
