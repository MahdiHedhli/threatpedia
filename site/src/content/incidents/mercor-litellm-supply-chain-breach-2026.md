---
eventId: TP-2026-0052
title: "Mercor AI Supply Chain Breach via LiteLLM Compromise"
date: 2026-03-24
attackType: supply-chain
severity: high
sector: Technology / AI Services
geography: Global
threatActor: Unknown
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: C
generatedBy: dangermouse-bot
generatedDate: 2026-04-21
cves: []
relatedSlugs:
  - "teampcp-supply-chain-campaign-2026"
  - "teampcp"
  - "lapsus"
  - "cisco-trivy-supply-chain-breach-2026"
  - "european-commission-trivy-breach-2026"
tags:
  - "supply-chain"
  - "litellm"
  - "mercor"
  - "ai"
  - "credential-theft"
  - "extortion"
  - "teampcp"
  - "lapsus"
  - "data-breach"
mitreMappings:
  - techniqueId: "T1195.001"
    techniqueName: "Compromise Software Dependencies and Development Tools"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "LiteLLM confirms that malicious versions 1.82.7 and 1.82.8 were published to PyPI on March 24, 2026, and Mercor ties its breach to that attack."
  - techniqueId: "T1546.018"
    techniqueName: "Python Startup Hooks"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "LiteLLM reports that version 1.82.8 included a file named litellm_init.pth."
  - techniqueId: "T1552.001"
    techniqueName: "Credentials In Files"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "LiteLLM says the malware collected SSH keys, cloud credentials, Kubernetes tokens, and database passwords."
  - techniqueId: "T1041"
    techniqueName: "Exfiltration Over C2 Channel"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: probable
    evidence: "LiteLLM says the malware encrypted stolen credentials and posted them to models.litellm[.]cloud. How Mercor's data was taken out has not been published."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "LAPSUS$ listed Mercor on its leak site, and the consolidated complaint says it offered the data in a live auction."
sources:
  - url: "https://oag.ca.gov/system/files/Mercor%20-%20Consumer%20Notice.pdf"
    publisher: "California Attorney General"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://agportal-s3bucket.s3.amazonaws.com/databreach/BreachM24486.pdf"
    publisher: "Washington State Attorney General"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.in.gov/attorneygeneral/resources/DB%20Report%20YTD%202026.12.pdf"
    publisher: "Indiana Attorney General"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/CSA/2026/260702.pdf"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.afp.gov.au/news-centre/media-release/two-wa-men-charged-following-afp-fbi-wapf-disruption-alleged-global"
    publisher: "Australian Federal Police"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://docs.litellm.ai/blog/security-update-march-2026"
    publisher: "LiteLLM"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://settlementinsight.com/documents/cand/3-26-cv-02821/consolidated-complaint-dkt-31.pdf"
    publisher: "Settlement Insight"
    publisherType: community
    reliability: R2
    publicationDate: "2026-06-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://settlementinsight.com/mercor-data-breach-lawsuit"
    publisher: "Settlement Insight"
    publisherType: community
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://techcrunch.com/2026/03/31/mercor-says-it-was-hit-by-cyberattack-tied-to-compromise-of-open-source-litellm-project/"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R1
    publicationDate: "2026-03-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://fortune.com/2026/04/02/mercor-ai-startup-security-incident-10-billion/"
    publisher: "Fortune"
    publisherType: media
    reliability: R1
    publicationDate: "2026-04-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://techcrunch.com/2026/04/09/after-data-breach-10b-valued-startup-mercor-is-having-a-month"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R1
    publicationDate: "2026-04-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://whtc.com/2026/12/17/ai-startup-mercor-confirms-second-cyberattack-this-year-after-anthropic-pause/"
    publisher: "Reuters via WHTC"
    publisherType: media
    reliability: R1
    publicationDate: "2026-12-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://techcrunch.com/2026/12/17/mercor-acknowledges-customers-paused-projects-after-security-incident/"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R1
    publicationDate: "2026-12-17"
    accessDate: "2026-12-24"
    archived: false
---
## Summary

Mercor, a company that supplies human experts for AI training work, was breached in March 2026 through a tampered open-source package. On March 24, two malicious versions of **LiteLLM**, a Python library, were published to the PyPI package index. An intruder had access to some Mercor systems from March 24 to 30 and downloaded data, according to the company's notices to state regulators.

The stolen data included Social Security, passport, and driver's license numbers. Indiana's breach register gives a total of 21,677 people affected. An extortion crew using the name LAPSUS$ claimed the theft and said it had up to 4 TB of data. Mercor has not confirmed that claim.

The FBI attributes the LiteLLM tampering to [TeamPCP](/threat-actors/teampcp/), as part of a [wider supply-chain campaign](/campaigns/teampcp-supply-chain-campaign-2026/). Seven proposed class actions against Mercor were combined into one case, and the parties reported an agreement in principle on November 30, 2026.

In December, Mercor confirmed a second cyberattack, which Reuters dates to late November 2026. It is reported as a separate incident, and no source cited here links it to the March breach.

## Technical Analysis

LiteLLM gives applications a common interface to many AI models. Its maintainers believe their own compromise began with Trivy, a security scanner used in their build pipeline that had been tampered with days earlier. Early evidence suggested that the attacker bypassed the project's normal release process and uploaded packages directly to PyPI.

Versions `1.82.7` and `1.82.8` both carried malicious code in the file `proxy_server.py`. Version `1.82.8` also added a file named `litellm_init.pth`. The code collected environment variables, SSH keys, database passwords, Kubernetes tokens, and credentials for AWS, Google Cloud, and Azure. It encrypted them and sent them to `models.litellm[.]cloud`, a domain that does not belong to the project.

The packages were available from 10:39 UTC for about 40 minutes before PyPI quarantined them. LiteLLM uses a longer window, 10:39 to 16:00 UTC, when advising who should check for exposure. Users of its official Docker image and its cloud service were not affected.

Mercor's notices describe the malware as having been placed in LiteLLM's "code scanning tool." LiteLLM's own account is that the PyPI packages were malicious and that the scanner was Trivy.

How the intruder moved from the LiteLLM malware to Mercor's data has not been published. TechCrunch and Fortune both noted that it was unclear how LAPSUS$ had obtained the material.

## Attack Chain

### Stage 1: LiteLLM's release process compromised

The attacker gained the ability to publish LiteLLM packages. The project points to the earlier Trivy compromise as the probable origin.

### Stage 2: Malicious packages published

Versions `1.82.7` and `1.82.8` went live on PyPI on March 24 at 10:39 UTC.

### Stage 3: Access to Mercor systems

Mercor says the malware gave an unauthorized actor access to some of its systems between March 24 and 30.

### Stage 4: Data downloaded

Mercor confirmed that the actor downloaded data. It has not published the total volume.

### Stage 5: Extortion

By March 31, LAPSUS$ had listed Mercor on its leak site with samples. The consolidated complaint says the group held a live auction for the data.

## Impact Assessment

**People affected.** Mercor's filing with Washington State lists Social Security numbers, passport numbers, driver's license numbers, and other government identification. Indiana's register shows 238 state residents and 21,677 people in total. The Washington filing gives about 633 residents. The plaintiffs cite news reports of about 40,000 contractors, a figure Mercor has not confirmed. Affected people were offered two years of credit monitoring.

**Volume claimed.** LAPSUS$ claimed up to 4 TB. The breakdown quoted in the lawsuit is 939 GB of source code, a 211 GB user database, and about 3 TB of video interviews and identity documents. These are the group's figures. TechCrunch reviewed a sample that referred to Slack and ticketing data and included two videos said to show contractors talking with Mercor's AI systems.

**Customers.** Mercor's customers include OpenAI, Anthropic, and Meta. In April, TechCrunch cited Wired as reporting that Meta had paused its contracts with Mercor indefinitely. OpenAI told Wired it was investigating its exposure and had not paused work at that time.

**Litigation.** The first lawsuit was filed on April 1, 2026, in federal court in Northern California. Seven cases were consolidated in May. The plaintiffs allege negligence, among other claims. The case was paused in July for mediation, held on November 17. As of December 24, 2026, no settlement had been filed with the court.

**Other LiteLLM users.** Mercor described itself as one of thousands of companies affected. No reliable count of the organizations that installed the malicious versions was found.

## Attribution

**LiteLLM compromise.** An FBI alert of July 2, 2026, names TeamPCP as the group that modified LiteLLM, along with Trivy, KICS, and the Telnyx Python SDK. On August 26, Australian police charged two men whom the FBI describes as alleged TeamPCP members. The police release does not mention LiteLLM or Mercor, and the charges are unproven.

**Mercor data theft.** LAPSUS$ claimed it. Mercor declined to say whether its incident was connected to that claim, and its notices name no group. Fortune cited Wiz researchers who believe TeamPCP had begun working with LAPSUS$ and other extortion groups. The FBI says TeamPCP has collaborated with other threat groups but does not name them. No official source says who entered Mercor's own systems, so this page lists the actor as unknown, although the LiteLLM part is well supported.

**The LAPSUS$ name.** The sources cited here do not show that this crew is the group active in 2021 and 2022, described in the [LAPSUS$ profile](/threat-actors/lapsus/).

## Timeline

### 2026-03-24 — Malicious LiteLLM packages published

Versions `1.82.7` and `1.82.8` appear on PyPI at 10:39 UTC and are quarantined after about 40 minutes. Mercor dates the start of unauthorized access to the same day.

### 2026-03-30 — Last day of unauthorized access

Mercor gives this as the end of the intrusion. LiteLLM releases version `1.83.0` through a rebuilt pipeline the same day.

### 2026-03-31 — Mercor confirms the incident

The company tells TechCrunch that it was affected by the LiteLLM compromise. LAPSUS$ has already claimed the breach and posted samples.

### 2026-04-01 — First lawsuit filed

A contractor files a proposed class action. More follow within days.

### 2026-05-19 — Lawsuits consolidated

The court combines seven cases.

### 2026-06-25 — Individual notices sent

Mercor begins emailing affected people and notifies state regulators.

### 2026-07-02 — FBI alert on TeamPCP

The FBI lists LiteLLM among the tools the group modified.

### 2026-11-30 — Agreement in principle reported

The parties tell the court they have agreed on the main terms of a settlement.

### 2026-12-17 — Second cyberattack confirmed

Mercor's chief executive says a new incident affected limited parts of its infrastructure and was contained within 24 hours. Reuters dates it to late November. Forbes, cited by Reuters and TechCrunch, reported that Google and Anthropic had paused work with Mercor and that OpenAI may also have been affected. Anthropic said it had no evidence that its models or customer data were compromised. Mercor declined to say what data, if any, was taken, and no attacker has been named.

## Remediation & Mitigation

**Correction.** On 2026-12-24 this page corrected the LiteLLM exposure date from March 27 to March 24, 2026. Anyone who searched logs only for March 27 should repeat the check.

**If LiteLLM was installed or upgraded on March 24, 2026**

- Check build logs, containers, and local environments for versions `1.82.7` and `1.82.8` installed between 10:39 and 16:00 UTC. Include cases where another package pulled LiteLLM in.
- Search Python package directories for `litellm_init.pth`. Preserve evidence before removing it if an investigation is under way.
- Look for connections to `models.litellm[.]cloud` and `checkmarx[.]zone`, both listed by LiteLLM as indicators.
- Treat every secret on an affected system as stolen, and replace it.
- LiteLLM named version `1.82.6` or earlier and version `1.83.0` as safe from this compromise. That is not advice on current releases, because later LiteLLM flaws such as [CVE-2026-42271](/zero-days/berriai-litellm-cve-2026-42271/) need their own checks.

**Reducing exposure to similar attacks**

- Pin package versions, and pin GitHub Actions to full commit hashes.
- Set a minimum age, such as seven days, before new package releases can be installed.
- Limit the credentials available to build systems and to services that connect to AI models.

**For people who worked with Mercor**

- The enrollment deadline for the free credit monitoring was October 1, 2026. Credit freezes and fraud alerts remain available from the credit bureaus.

## Sources & References

- [California Attorney General: Mercor consumer notice](https://oag.ca.gov/system/files/Mercor%20-%20Consumer%20Notice.pdf) — California Attorney General, 2026-06-25
- [Washington State Attorney General: Mercor.io Corporation notice of security event](https://agportal-s3bucket.s3.amazonaws.com/databreach/BreachM24486.pdf) — Washington State Attorney General, 2026-06-26
- [Indiana Attorney General: Data breach report, year to date 2026](https://www.in.gov/attorneygeneral/resources/DB%20Report%20YTD%202026.12.pdf) — Indiana Attorney General, 2026-12-24
- [FBI: Cyber Criminal Group TeamPCP (FLASH-20260702-01)](https://www.ic3.gov/CSA/2026/260702.pdf) — FBI, 2026-07-02
- [Australian Federal Police: Two WA men charged following AFP-FBI-WAPF disruption of alleged global cybercrime syndicate](https://www.afp.gov.au/news-centre/media-release/two-wa-men-charged-following-afp-fbi-wapf-disruption-alleged-global) — Australian Federal Police, 2026-08-27
- [LiteLLM: Security Update: Suspected Supply Chain Incident](https://docs.litellm.ai/blog/security-update-march-2026) — LiteLLM, 2026-03-24
- [Settlement Insight: In Re Mercor.IO Corporation Data Breach Litigation, consolidated complaint (court filing)](https://settlementinsight.com/documents/cand/3-26-cv-02821/consolidated-complaint-dkt-31.pdf) — Settlement Insight, 2026-06-18
- [Settlement Insight: Mercor Data Breach: Who Was Hit, Lawsuit Status, What to Do](https://settlementinsight.com/mercor-data-breach-lawsuit) — Settlement Insight, 2026-12-24
- [TechCrunch: Mercor says it was hit by cyberattack tied to compromise of open source LiteLLM project](https://techcrunch.com/2026/03/31/mercor-says-it-was-hit-by-cyberattack-tied-to-compromise-of-open-source-litellm-project/) — TechCrunch, 2026-03-31
- [Fortune: Mercor, a $10 billion AI startup that works with companies including OpenAI and Anthropic, confirms major data breach](https://fortune.com/2026/04/02/mercor-ai-startup-security-incident-10-billion/) — Fortune, 2026-04-02
- [TechCrunch: After data breach, $10B-valued startup Mercor is having a month](https://techcrunch.com/2026/04/09/after-data-breach-10b-valued-startup-mercor-is-having-a-month) — TechCrunch, 2026-04-09
- [Reuters via WHTC: AI startup Mercor confirms second cyberattack this year after Anthropic pause](https://whtc.com/2026/12/17/ai-startup-mercor-confirms-second-cyberattack-this-year-after-anthropic-pause/) — Reuters via WHTC, 2026-12-17
- [TechCrunch: Mercor acknowledges customers paused projects after security incident](https://techcrunch.com/2026/12/17/mercor-acknowledges-customers-paused-projects-after-security-incident/) — TechCrunch, 2026-12-17
