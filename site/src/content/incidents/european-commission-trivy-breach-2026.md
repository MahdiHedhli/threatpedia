---
eventId: "TP-2026-0020"
title: "European Commission Cloud Breach via Trivy Supply Chain"
date: 2026-03-19
attackType: "Supply Chain"
severity: critical
sector: "Government"
geography: "European Union"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "under_review"
confidenceGrade: C
generatedBy: "dangermouse-bot"
generatedDate: 2026-04-16
cves:
  - "CVE-2026-33634"
relatedSlugs:
  - "cisco-trivy-supply-chain-breach-2026"
  - "trivy-cve-2026-33634"
  - "teampcp-supply-chain-campaign-2026"
  - "teampcp"
  - "shinyhunters"
tags:
  - "trivy"
  - "cloud"
  - "aws"
  - "government"
  - "eu"
  - "data-exfiltration"
  - "teampcp"
  - "shinyhunters"
  - "supply-chain"
  - "cicd"
sources:
  - url: "https://cert.europa.eu/blog/european-commission-cloud-breach-trivy-supply-chain"
    publisher: "CERT-EU"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://europa.eu/newsroom/ecpc-failover/pdf/ip-26-748_nl.pdf"
    publisher: "European Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2026-03-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/CSA/2026/260702.pdf"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-33634"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://github.com/aquasecurity/trivy/security/advisories/GHSA-69fq-xp46-6x23"
    publisher: "GitHub / Aqua Security"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.aquasec.com/blog/trivy-supply-chain-attack-what-you-need-to-know/"
    publisher: "Aqua Security"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-04-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securityscorecard.com/blog/the-teampcp-alliance-first-came-collaboration-then-betrayal/"
    publisher: "SecurityScorecard"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-10-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/european-commission-downplays-shinyhunters-cyber-claim"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.helpnetsecurity.com/2026/04/03/european-commission-cloud-breach/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/cert-eu-european-commission-hack-exposes-data-of-30-eu-entities/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.csoonline.com/article/4154176/cert-eu-blames-trivy-supply-chain-attack-for-europa-eu-data-breach.html"
    publisher: "CSO Online"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/european-commission-confirms-data-breach-linked-to-trivy-supply-chain-attack/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/european-commission-confirms-data-theft-in-eu-academy-breach/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-24"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CERT-EU assesses with high confidence that the Trivy compromise was the initial access route and maps it to this technique; Aqua Security confirms the malicious releases."
  - techniqueId: "T1078.004"
    techniqueName: "Cloud Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CERT-EU says a compromised AWS secret with management rights was used in the Commission's cloud environment."
  - techniqueId: "T1098.001"
    techniqueName: "Additional Cloud Credentials"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CERT-EU says a new access key was created and attached to an existing user to avoid detection."
  - techniqueId: "T1552"
    techniqueName: "Unsecured Credentials"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: probable
    evidence: "CERT-EU says the attacker ran TruffleHog on March 19 in an attempt to find additional secrets; it does not say whether more were found."
  - techniqueId: "T1005"
    techniqueName: "Data from Local System"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "CERT-EU lists this technique for the theft of data belonging to Europa web hosting clients; it does not name the storage service involved."
---

## Summary

In March 2026, an attacker used a stolen Amazon Web Services (AWS) key to take data from the cloud environment behind the European Commission's public `europa.eu` websites. CERT-EU, the cybersecurity service for EU institutions, says the key was obtained on March 19 through the [compromise of the Trivy security scanner](/incidents/trivy-cve-2026-33634/). It holds that view with high confidence.

The extortion group [ShinyHunters](/threat-actors/shinyhunters/) published the data on March 28: about 91.7 GB compressed, or 340 GB uncompressed. It relates to as many as 71 clients of the Europa web hosting service. Of these, 42 are internal Commission clients and at least 29 are other EU bodies. Names, usernames and email addresses are among the exposed information.

The Commission said its internal systems were not affected. CERT-EU reported that no website was altered or taken offline.

The Trivy compromise is attributed to [TeamPCP](/threat-actors/teampcp/). Who then used the stolen key inside the Commission's environment has not been officially stated.

**Correction, December 24, 2026:** Earlier guidance here gave Trivy v0.40.0 to v0.44.2 as affected and 0.45.0 as the fix. Neither matches Aqua Security's advisory. The malicious versions were the v0.69.4 release, the Docker Hub images 0.69.5 and 0.69.6, and altered GitHub Action tags; the full list is under Remediation & Mitigation. The page also named TeamPCP as the intruder at the Commission. CERT-EU has not named who used the stolen key, so the threat actor is now listed as unknown.

## Technical Analysis

**How Trivy was compromised.** Aqua Security, which maintains Trivy, says attackers first exploited a misconfiguration in the project's GitHub Actions environment in late February and extracted a privileged access token. The project disclosed that incident on March 1 and replaced credentials, but not all at the same moment. Aqua believes the attacker may have used a token that was still valid to capture the new secrets.

On March 19, the attacker published a malicious Trivy release, v0.69.4. They also moved 76 of the 77 version tags of `trivy-action` and all seven `setup-trivy` tags to code that stole credentials. Two malicious Docker Hub images, 0.69.5 and 0.69.6, followed on March 22. The compromise is tracked as CVE-2026-33634.

**What the malware sought.** Aqua's list of targets includes AWS, Google Cloud and Azure credentials, API tokens, SSH keys and Kubernetes tokens. Stolen data was encrypted and sent to a domain imitating Aqua's. If that failed, the malware could place the data in a public repository created in the victim's own GitHub account.

**How it reached the Commission.** CERT-EU says the Commission received a compromised version of Trivy through its normal software update channels. It bases its conclusion on that finding, on the timing and on the targeting of AWS credentials. It does not say which Trivy component or version was involved.

**Activity in the AWS environment.** The stolen key carried management rights that could have allowed movement into other Commission AWS accounts. CERT-EU had found no sign of such movement when it published its account on April 2. It describes these actions:

- On March 19, the attacker ran TruffleHog, a tool that searches for secrets and can check whether AWS credentials work.
- They created a new access key and attached it to an existing user to avoid notice.
- They carried out reconnaissance and then copied data out.

CERT-EU does not give a date for the data theft or name the AWS storage services involved.

## Attack Chain

### Stage 1: Trivy compromised

An attacker with access to the Trivy project publishes malicious code on March 19.

### Stage 2: Compromised version received

The Commission receives a compromised Trivy version through normal update channels.

### Stage 3: AWS key stolen

An AWS key with management rights is obtained on the same day.

### Stage 4: Secret search and new access key

The attacker looks for more secrets with TruffleHog. They also attach a new access key to an existing user.

### Stage 5: Data theft

After reconnaissance, data belonging to Europa web hosting clients is copied out.

### Stage 6: Publication

ShinyHunters posts the dataset on its leak site on March 28.

## Impact Assessment

| Measure | Figure | Basis |
| --- | --- | --- |
| Published data | About 91.7 GB compressed, 340 GB uncompressed | CERT-EU |
| Hosting clients affected | Up to 71: 42 Commission clients and at least 29 other EU bodies | CERT-EU |
| Outbound email files | At least 51,992 files, 2.22 GB | CERT-EU |
| Data stolen, as claimed by the group | More than 350 GB | ShinyHunters' claim, reported by The Record |

**Personal data.** CERT-EU confirmed names, usernames and email addresses. Most came from Commission websites, but users of several EU bodies may be affected.

**Email files.** Most were automated notices with little content. Messages that bounced back may include text that users originally submitted through a website.

**Still unknown in April.** Databases linked to the hosted websites were still being examined, and CERT-EU expected that work to take considerable time. No later official findings were located as of December 24, 2026. ShinyHunters also claimed to hold mail server data, confidential documents and contracts. CERT-EU repeated that claim without confirming it.

**A later attack.** The Commission has since disclosed another breach of its systems, in which names and email addresses of EU Academy users were stolen. BleepingComputer dates it to October 22, 2026. Its report mentions the March breach but does not connect the two.

**Services.** The Europa websites stayed available throughout.

## Attribution

**The Trivy compromise.** Aqua Security linked the malware to TeamPCP because it carried the group's name and resembled its earlier tools, while noting that the name could be a false flag. An FBI alert of July 2, 2026 names TeamPCP as the group that modified Trivy. The alert does not mention the Commission.

**The intrusion at the Commission.** CERT-EU names no one as the user of the stolen AWS key. It ties the initial access to the Trivy compromise and says only that ShinyHunters published the data. Other accounts differ:

- BleepingComputer describes TeamPCP as having breached the environment.
- CSO Online says TeamPCP passed the data to ShinyHunters.
- SecurityScorecard says ShinyHunters used secrets stolen by TeamPCP to take the data.
- Help Net Security wrote that it was unknown whether ShinyHunters received access from TeamPCP or handled only the extortion.

**The two groups.** ShinyHunters and TeamPCP are separate. SecurityScorecard says ShinyHunters does not appear to have been a willing partner and later turned on TeamPCP. The [wider TeamPCP campaign](/campaigns/teampcp-supply-chain-campaign-2026/) also led to breaches elsewhere, including a reported intrusion at [Cisco](/incidents/cisco-trivy-supply-chain-breach-2026/).

## Timeline

### 2026-02 — First Trivy intrusion

In late February, attackers obtain a privileged token from Trivy's GitHub Actions environment.

### 2026-03-01 — Trivy discloses first incident

Credentials are replaced, but some access survives.

### 2026-03-19 — Malicious Trivy code and stolen AWS key

Trivy tags begin to be altered at about 17:43 UTC, and v0.69.4 is available from 18:22 UTC. CERT-EU dates the theft of the Commission's AWS key to the same day. BleepingComputer gives March 10 for the start of the breach, but also says detection came five days after the intrusion, which fits March 19.

### 2026-03-24 — Commission detects the attack

Its security operations center receives alerts about possible misuse of Amazon APIs, a possible account compromise and unusual network traffic. SecurityWeek gives this as the date of the incident; CERT-EU treats it as the date of detection.

### 2026-03-25 — CERT-EU notified

The Commission secures the stolen secret and disables the newly created access keys.

### 2026-03-26 — CVE listed as exploited

CVE-2026-33634 is added to the US Known Exploited Vulnerabilities catalog, with an April 9 deadline for federal agencies.

### 2026-03-27 — Public disclosure

The Commission announces the attack and says early findings suggest that data was taken from the websites.

### 2026-03-28 — Data published

ShinyHunters releases the dataset on its dark web leak site.

### 2026-03-31 — Affected clients contacted

The Commission begins contacting the hosting clients identified as affected.

### 2026-04-02 — CERT-EU publishes its account

CERT-EU links the breach to the Trivy compromise.

### 2026-07-02 — FBI alert on TeamPCP

The FBI names the group as responsible for modifying Trivy.

## Remediation & Mitigation

**At the Commission.** The Commission revoked the compromised account's rights and disabled the affected keys. It also notified its data protection controller and the European Data Protection Supervisor.

**Affected and safe versions in Aqua Security's advisory**

| Component | Malicious | Exposure window (UTC) | Safe |
| --- | --- | --- | --- |
| Trivy binary and images | v0.69.4, including the `latest` image tag during the window | March 19, 18:22 to about 21:42 | v0.69.2, v0.69.3 |
| Trivy on Docker Hub | 0.69.5, 0.69.6, including the `latest` image tag during the window | March 22, 15:43 to about March 23, 01:40 | v0.69.2, v0.69.3 |
| `trivy-action` | 76 of 77 version tags, within the range 0.0.1 to 0.34.2 | March 19, about 17:43 to March 20, about 05:40 | v0.35.0 |
| `setup-trivy` | All seven tags, v0.2.0 to v0.2.6 | March 19, about 17:43 to 21:44 | v0.2.6 |

The `setup-trivy` v0.2.6 tag was itself altered during the attack, so a workflow that ran it in that window needs checking even though the recreated v0.2.6 is now listed as safe. Aqua also lists `trivy-action` workflows that explicitly set `version: latest` as affected during the v0.69.4 window. It lists images referenced by digest as unaffected. These are the versions named in the March advisory, not a guide to current releases.

**If a malicious version may have run**

- Replace every secret that the affected pipeline could reach, including AWS keys.
- Check whether v0.69.4, 0.69.5 or 0.69.6, or `latest` during the windows above, was downloaded or run from any source, and remove it.
- Review workflow logs from March 19 and 20, and check for the Docker Hub images on March 22 and 23.
- Search the organization's GitHub account for repositories beginning with `tpcp-docs`.
- Review AWS CloudTrail for unusual Security Token Service calls, signs of TruffleHog and new access keys on existing users.

**Reducing exposure**

- Refer to GitHub Actions by full commit hash, not by version tag.
- Limit the cloud credentials that build pipelines can reach. CERT-EU suggests AWS Service Control Policies to restrict sensitive actions.
- Prefer temporary credentials to long-lived keys, as the FBI advises.
- Verify Trivy downloads against their signatures and check the signing date. Aqua's example confirms v0.69.2 by its March 1 signature, which predates the attack.

**For people whose data may be included.** CERT-EU advises watching for phishing that uses the leaked names, addresses or email content.

## Sources & References

- [CERT-EU: European Commission cloud breach: a supply-chain compromise](https://cert.europa.eu/blog/european-commission-cloud-breach-trivy-supply-chain) — CERT-EU, 2026-04-02
- [European Commission: Commissie reageert op cyberaanval op haar Europa-webplatform (IP/26/748, Dutch version)](https://europa.eu/newsroom/ecpc-failover/pdf/ip-26-748_nl.pdf) — European Commission, 2026-03-27
- [FBI: Cyber Criminal Group TeamPCP (FLASH-20260702-01)](https://www.ic3.gov/CSA/2026/260702.pdf) — FBI, 2026-07-02
- [National Vulnerability Database: CVE-2026-33634 Detail](https://nvd.nist.gov/vuln/detail/CVE-2026-33634) — National Vulnerability Database, 2026-06-17
- [GitHub / Aqua Security: Trivy ecosystem supply chain temporarily compromised](https://github.com/aquasecurity/trivy/security/advisories/GHSA-69fq-xp46-6x23) — GitHub / Aqua Security, 2026-03-21
- [Aqua Security: Update: Ongoing Investigation and Continued Remediation](https://www.aquasec.com/blog/trivy-supply-chain-attack-what-you-need-to-know/) — Aqua Security, 2026-04-01
- [SecurityScorecard: The TeamPCP Alliance: First Came Collaboration, Then Betrayal](https://securityscorecard.com/blog/the-teampcp-alliance-first-came-collaboration-then-betrayal/) — SecurityScorecard, 2026-10-27
- [The Record: European Commission downplays ShinyHunters cyberattack impact](https://therecord.media/european-commission-downplays-shinyhunters-cyber-claim) — The Record, 2026-03-30
- [Help Net Security: Trivy supply chain attack enabled European Commission cloud breach](https://www.helpnetsecurity.com/2026/04/03/european-commission-cloud-breach/) — Help Net Security, 2026-04-03
- [BleepingComputer: CERT-EU: European Commission hack exposes data of 30 EU entities](https://www.bleepingcomputer.com/news/security/cert-eu-european-commission-hack-exposes-data-of-30-eu-entities/) — BleepingComputer, 2026-04-03
- [CSO Online: CERT-EU blames Trivy supply chain attack for Europa.eu data breach](https://www.csoonline.com/article/4154176/cert-eu-blames-trivy-supply-chain-attack-for-europa-eu-data-breach.html) — CSO Online, 2026-04-03
- [SecurityWeek: European Commission Confirms Data Breach Linked to Trivy Supply Chain Attack](https://www.securityweek.com/european-commission-confirms-data-breach-linked-to-trivy-supply-chain-attack/) — SecurityWeek, 2026-04-04
- [BleepingComputer: European Commission confirms data theft in EU Academy breach](https://www.bleepingcomputer.com/news/security/european-commission-confirms-data-theft-in-eu-academy-breach/) — BleepingComputer, 2026-11-24
