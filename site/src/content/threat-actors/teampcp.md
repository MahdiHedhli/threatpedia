---
name: "TeamPCP"
aliases:
  - "Team PCP"
  - "DeadCatx3"
  - "PCPcat"
  - "ShellForce"
  - "UNC6780"
  - "SHADOW-WATER-058"
affiliation: "Cybercriminal (cloud-native / supply-chain intrusion)"
motivation: "Financial / Extortion"
status: unknown
country: "Unknown"
firstSeen: "2025-09"
lastSeen: "2026"
targetSectors:
  - "Technology"
  - "Cloud Services"
  - "Government"
  - "Software Supply Chain"
targetGeographies:
  - "Global"
tools:
  - "TeamPCP Cloud Stealer"
  - "Malicious GitHub Actions"
  - "Trojanized PyPI packages"
  - "CanisterWorm"
  - "SANDCLOCK"
  - "Mini Shai-Hulud"
mitreMappings:
  - techniqueId: "T1195.001"
    techniqueName: "Compromise Software Dependencies and Development Tools"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI says the group modified Trivy, KICS, LiteLLM and the Telnyx Python SDK; MITRE lists attacks on npm, PyPI, Docker and VS Code ecosystems."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Aqua Security describes use of the aqua-bot service account; Telnyx says a stolen PyPI token was used to upload malicious versions."
  - techniqueId: "T1677"
    techniqueName: "Poisoned Pipeline Execution"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE describes credential-stealing payloads injected into CI/CD workflows through Trivy, KICS and LiteLLM."
  - techniqueId: "T1552.001"
    techniqueName: "Credentials In Files"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Datadog's analysis of the released worm code describes collection of secrets from files, environment variables and runner memory."
  - techniqueId: "T1528"
    techniqueName: "Steal Application Access Token"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI and MITRE describe theft of cloud access tokens and developer tokens."
  - techniqueId: "T1567.001"
    techniqueName: "Exfiltration to Code Repository"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Aqua Security and the FBI describe tpcp-docs repositories created in victims' GitHub organizations with stolen credentials."
  - techniqueId: "T1485"
    techniqueName: "Data Destruction"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Unit 42 reports a CanisterWorm wiper aimed at Iran on March 23, 2026; MITRE lists file deletion on Kubernetes clusters and hosts."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE lists cryptocurrency theft and the sale of stolen code; the FBI says the group engaged in extortion."
attributionConfidence: A1
attributionRationale: "An FBI FLASH of July 2, 2026 names TeamPCP as the group behind the Trivy, KICS, LiteLLM and Telnyx compromises. The Australian Federal Police charged two alleged members on August 26, 2026; those charges are unproven. Vendors link later waves with varying confidence. No state link has been reported in the sources cited."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: 2026-04-16
tags:
  - "supply-chain"
  - "github-actions"
  - "pypi"
  - "credential-theft"
  - "cicd"
  - "teampcp"
  - "npm"
  - "shai-hulud"
  - "arrests"
sources:
  - url: "https://www.afp.gov.au/news-centre/media-release/two-wa-men-charged-following-afp-fbi-wapf-disruption-alleged-global"
    publisher: "Australian Federal Police"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/CSA/2026/260702.pdf"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G1056"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-09-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cert.europa.eu/blog/european-commission-cloud-breach-trivy-supply-chain"
    publisher: "CERT-EU"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.aquasec.com/blog/trivy-supply-chain-attack-what-you-need-to-know/"
    publisher: "Aqua Security"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-04-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.checkmarx.com/blog/ongoing-security-updates/"
    publisher: "Checkmarx"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://github.com/team-telnyx/telnyx-python/security/advisories/GHSA-955r-262c-33jc"
    publisher: "GitHub / Telnyx"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2026/03/24/detecting-investigating-defending-against-trivy-supply-chain-compromise/"
    publisher: "Microsoft Security Blog"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://akamai.com/blog/security-research/mini-shai-hulud-worm-returns-goes-public"
    publisher: "Akamai Security Intelligence Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.wiz.io/blog/tracking-teampcp-investigating-post-compromise-attacks-seen-in-the-wild"
    publisher: "Wiz"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://unit42.paloaltonetworks.com/teampcp-supply-chain-attacks/"
    publisher: "Palo Alto Networks Unit 42"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://isc.sans.edu/diary/32880"
    publisher: "SANS Internet Storm Center"
    publisherType: research
    reliability: R1
    publicationDate: "2026-04-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://socket.dev/blog/sap-cap-npm-packages-supply-chain-attack"
    publisher: "Socket"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-04-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securitylabs.datadoghq.com/articles/shai-hulud-open-source-framework-static-analysis/"
    publisher: "Datadog Security Labs"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://isc.sans.edu/diary/33060"
    publisher: "SANS Internet Storm Center"
    publisherType: research
    reliability: R1
    publicationDate: "2026-06-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securityscorecard.com/blog/the-teampcp-alliance-first-came-collaboration-then-betrayal/"
    publisher: "SecurityScorecard"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-10-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securityscorecard.com/blog/teampcp-part-2-the-threat-outlived-its-makers/"
    publisher: "SecurityScorecard"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.github.com/security/update-on-the-may-2026-github-security-incident/"
    publisher: "GitHub"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://krebsonsecurity.com/2026/08/two-alleged-teampcp-hackers-arrested-in-australia/"
    publisher: "KrebsOnSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/08/teampcp-linked-to-redis-attacks-dating.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://techcrunch.com/2026/03/31/mercor-says-it-was-hit-by-cyberattack-tied-to-compromise-of-open-source-litellm-project/"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/cisco-source-code-stolen-in-trivy-linked-dev-environment-breach/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cyberscoop.com/teampcp-breaks-open-source-software-trust-model/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/github-links-repo-breach-to-tanstack-npm-supply-chain-attack"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-21"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

TeamPCP is a financially motivated cybercrime group known for compromising software that developers and build systems trust, then stealing the credentials those systems hold. MITRE says it has been active since at least September 2025 and moved in early 2026 from ransomware and cryptocurrency theft to supply-chain attacks. An FBI alert of July 2, 2026 names the group as responsible for tampering with Trivy, KICS, LiteLLM and the Telnyx Python SDK.

On August 26, 2026, Australian police charged two men, aged 21 and 23, over alleged roles in the group. Police say the malicious code may have compromised more than 1,000 organizations, enabled theft of more than 500,000 credentials and led to the loss of at least 300 GB of data. The charges are allegations, and police have not ruled out further arrests.

The group's tools outlived that disruption. In May 2026 it released the source code of its self-spreading npm worm. Similar attacks since then cannot be credited to TeamPCP on the basis of shared code alone. SecurityScorecard wrote on December 10, 2026 that no wave attributed to the group had been reported since the arrests.

## Notable Campaigns

### 2026 -- Trivy, KICS, LiteLLM, and Telnyx Supply-Chain Cascade

The [March 2026 campaign](/campaigns/teampcp-supply-chain-campaign-2026/) began with [Aqua Security's Trivy scanner](/incidents/trivy-cve-2026-33634/) on March 19. Checkmarx's KICS action followed on March 23, LiteLLM on March 24 and the Telnyx Python package on March 27. LiteLLM and Checkmarx each point to the Trivy compromise as the likely source of their own breach. Telnyx says a stolen PyPI token was used, without saying where it was taken.

### 2026 -- Downstream Victims

- **European Commission.** CERT-EU says an AWS key was taken through the Trivy compromise on March 19. [ShinyHunters](/threat-actors/shinyhunters/) published the [stolen data](/incidents/european-commission-trivy-breach-2026/) on March 28.
- **Cisco.** BleepingComputer, citing unnamed sources, reported that credentials stolen through Trivy were used to enter a [Cisco development environment](/incidents/cisco-trivy-supply-chain-breach-2026/) and that more than 300 repositories were cloned. Cisco had not commented when that report was published on March 31.
- **Mercor.** The company tied its [breach](/incidents/mercor-litellm-supply-chain-breach-2026/) to LiteLLM. A group using the name Lapsus$ claimed the data theft.

### 2026 -- Checkmarx Follow-on Compromises

Checkmarx reported a second set of malicious artifacts on April 22, including a KICS image on Docker Hub, and a modified [Jenkins plugin](/incidents/checkmarx-jenkins-ast-plugin-supply-chain-compromise-2026/) on May 9. Data taken from its GitHub repositories on March 30 was released under the LAPSUS$ name on April 25.

### 2026 -- Mini Shai-Hulud Worm Waves

SecurityScorecard dates this worm's use by TeamPCP from April 29 to May 19. The waves hit SAP-related npm packages, then [TanStack](/incidents/tanstack-npm-supply-chain-compromise-2026/) and others from May 11, and finally the [@antv packages](/incidents/mini-shai-hulud-compromised-antv-npm-packages-enable-ci-cd-credential-th-2026/) on May 19. Socket linked the SAP wave to TeamPCP with medium confidence. Akamai says TeamPCP claimed the May 11 wave.

TeamPCP also claimed the [theft of GitHub's internal repositories](/incidents/github-internal-repository-theft-via-compromised-nx-console-vscode-extension-2026/) and asked at least $50,000 for the data. GitHub's final review in December 2026 put the number copied at about 4,300 but named no actor.

### 2026 -- Source Code Release and Copycats

The worm's code became public on May 11 and 12. SecurityScorecard says it was first offered through BreachForums, alongside a contest with a $1,000 prize for the largest supply-chain compromise made with it. Datadog analyzed a GitHub copy that appeared on May 12. Its documentation was signed with the TeamPCP name and invited others to substitute their own keys and servers. GitHub removed the repository after copies had been made.

Later worms are harder to assign:

- **Miasma, June 2026.** The FBI lists it among malware tied to TeamPCP. Wiz, as reported by the SANS Internet Storm Center, saw similar methods but no definitive link, and SecurityScorecard notes that later reporting treats it as a copycat.
- **ChainDrop, August 2026.** Vendors disagree about who ran the [keyv npm worm](/incidents/chaindrop-npm-worm-keyv-supply-chain-compromise-2026/). Orca attributes it to TeamPCP. Unit 42, Wiz and GitGuardian consider a copycat possible, according to SecurityScorecard, which records it as unattributed.
- **LiteLLM, October 2026.** SecurityScorecard says a different actor was behind the second LiteLLM compromise on October 21.

## Technical Capabilities

**Entry through trusted software.** The group has used stolen maintainer, service-account and registry credentials to alter version tags, workflows, container images, editor extensions and packages. Aqua Security found that 76 of 77 `trivy-action` version tags were moved to malicious commits.

**Credential theft.** Its payloads look for cloud keys, Kubernetes secrets, SSH keys and publishing tokens on developer machines and build runners. Aqua Security's malware sample named itself "TeamPCP Cloud stealer". The SANS Internet Storm Center says Google calls the group's stealer SANDCLOCK.

**Fast use of stolen secrets.** Wiz saw stolen credentials being checked within hours of the Trivy compromise and AWS reconnaissance within about a day. It could not rule out that other groups were using the same secrets.

**Worms.** CanisterWorm spread through npm packages in March. Mini Shai-Hulud followed in April and could republish other packages reachable with a stolen token. Datadog reports that the released version encrypts its haul and sends it to a server or to GitHub repositories. It also includes a destructive command that can run if a stolen token is revoked.

**Destruction and extortion.** Unit 42 reported a CanisterWorm wiper directed at Iran on March 23. The FBI says the group has threatened to disclose stolen data and has listed victims on a leak site.

**Partners.** TeamPCP announced ties with the Vect ransomware operation and with CipherForce, according to Unit 42. SecurityScorecard describes CipherForce as TeamPCP's own brand, whereas MITRE lists it as a partner. SecurityScorecard also says that LAPSUS$ handled extortion using access supplied by TeamPCP, and that ShinyHunters exploited the group's stolen credentials rather than being a willing partner.

## Attribution

**The group.** The FBI attributes the March 2026 compromises to TeamPCP. Vendor evidence includes malware that names the group and an encryption key that Telnyx found was identical in the LiteLLM and Telnyx attacks. Aqua Security cautioned that a name inside malware could be a false flag. Google tracks the group as UNC6780, and MITRE as G1056.

**The Australian case.** The Australian Federal Police, the FBI and Western Australia Police began investigating in April 2026 after several security companies supplied information. The two men, from Cottesloe and Mandurah, face 14 offenses in total. These include unauthorized modification of data and possessing or supplying data for use in computer crime. The younger man is also accused of dealing with at least $100,000 in criminal proceeds. The police release does not name either man or say when the alleged offenses took place.

Both were due in Perth Magistrates Court on August 27. KrebsOnSecurity, citing ABC News, reported that they would be held in custody until a hearing on September 18. The sources cited here do not report an outcome.

**Structure and origins.** Krebs quotes a Google analyst who sees TeamPCP as a loose group of skilled peers around one core, not a gang run by a single person. CyberScoop reported in June that Google had traced connections to South Africa, a sign that the main operator was there during at least some of the attacks. Oligo Security has linked the group's infrastructure to attacks on Redis servers dating back to 2020. It could not determine whether that reflects a rebrand, shared operators or close cooperation.

No source cited here reports state direction. The arrests in Australia do not establish where other participants are based.

## MITRE ATT&CK Profile

**Initial Access**: The group alters software dependencies and developer tools (T1195.001) and works from valid maintainer or service accounts (T1078).

**Execution**: Malicious code runs inside victims' own build workflows (T1677).

**Credential Access**: Payloads collect secrets stored in files (T1552.001) and steal cloud, GitHub and registry tokens (T1528).

**Exfiltration**: Stolen data has been placed in GitHub repositories created with victims' credentials (T1567.001).

**Impact**: Reported outcomes include deletion of data (T1485) and extortion, cryptocurrency theft and sale of stolen code (T1657).

## Sources & References

- [Australian Federal Police: Two WA men charged following AFP-FBI-WAPF disruption of alleged global cybercrime syndicate](https://www.afp.gov.au/news-centre/media-release/two-wa-men-charged-following-afp-fbi-wapf-disruption-alleged-global) — Australian Federal Police, 2026-08-27
- [FBI: Cyber Criminal Group TeamPCP (FLASH-20260702-01)](https://www.ic3.gov/CSA/2026/260702.pdf) — FBI, 2026-07-02
- [MITRE ATT&CK: TeamPCP, Group G1056](https://attack.mitre.org/groups/G1056) — MITRE ATT&CK, 2026-09-02
- [CERT-EU: European Commission cloud breach: a supply-chain compromise](https://cert.europa.eu/blog/european-commission-cloud-breach-trivy-supply-chain) — CERT-EU, 2026-04-02
- [Aqua Security: Update: Ongoing Investigation and Continued Remediation](https://www.aquasec.com/blog/trivy-supply-chain-attack-what-you-need-to-know/) — Aqua Security, 2026-04-01
- [Checkmarx: Update: Ongoing Checkmarx Supply Chain Security Incident](https://www.checkmarx.com/blog/ongoing-security-updates/) — Checkmarx, 2026-07-06
- [GitHub / Telnyx: Malicious code in PyPI versions 4.87.1 and 4.87.2](https://github.com/team-telnyx/telnyx-python/security/advisories/GHSA-955r-262c-33jc) — GitHub / Telnyx, 2026-03-27
- [Microsoft Security Blog: Guidance for detecting, investigating, and defending against the Trivy supply chain compromise](https://www.microsoft.com/en-us/security/blog/2026/03/24/detecting-investigating-defending-against-trivy-supply-chain-compromise/) — Microsoft Security Blog, 2026-03-24
- [Akamai Security Intelligence Group: Mini Shai-Hulud: The Worm Returns and Goes Public](https://akamai.com/blog/security-research/mini-shai-hulud-worm-returns-goes-public) — Akamai Security Intelligence Group, 2026-05-15
- [Wiz: Tracking TeamPCP: Investigating Post-Compromise Attacks Seen in the Wild](https://www.wiz.io/blog/tracking-teampcp-investigating-post-compromise-attacks-seen-in-the-wild) — Wiz, 2026-03-30
- [Palo Alto Networks Unit 42: Weaponizing the Protectors: TeamPCP's Multi-Stage Supply Chain Attack on Security Infrastructure](https://unit42.paloaltonetworks.com/teampcp-supply-chain-attacks/) — Palo Alto Networks Unit 42, 2026-03-31
- [SANS Internet Storm Center: TeamPCP Supply Chain Campaign: Update 007](https://isc.sans.edu/diary/32880) — SANS Internet Storm Center, 2026-04-08
- [Socket: TeamPCP-Linked Supply Chain Attack Hits SAP CAP and Cloud MTA npm Packages](https://socket.dev/blog/sap-cap-npm-packages-supply-chain-attack) — Socket, 2026-04-29
- [Datadog Security Labs: Shai-Hulud Goes Open Source](https://securitylabs.datadoghq.com/articles/shai-hulud-open-source-framework-static-analysis/) — Datadog Security Labs, 2026-05-13
- [SANS Internet Storm Center: TeamPCP Supply Chain Campaign: Activity Through 2026-06-07](https://isc.sans.edu/diary/33060) — SANS Internet Storm Center, 2026-06-08
- [SecurityScorecard: The TeamPCP Alliance: First Came Collaboration, Then Betrayal](https://securityscorecard.com/blog/the-teampcp-alliance-first-came-collaboration-then-betrayal/) — SecurityScorecard, 2026-10-27
- [SecurityScorecard: TeamPCP Part 2: The Threat Outlived Its Makers](https://securityscorecard.com/blog/teampcp-part-2-the-threat-outlived-its-makers/) — SecurityScorecard, 2026-12-10
- [GitHub: Update on the May 2026 GitHub security incident](https://blog.github.com/security/update-on-the-may-2026-github-security-incident/) — GitHub, 2026-12-10
- [KrebsOnSecurity: Two Alleged ‘TeamPCP’ Hackers Arrested in Australia](https://krebsonsecurity.com/2026/08/two-alleged-teampcp-hackers-arrested-in-australia/) — KrebsOnSecurity, 2026-08-27
- [The Hacker News: TeamPCP Linked To Redis Attacks Dating Back To 2020 And Later Supply Chain Campaign](https://thehackernews.com/2026/08/teampcp-linked-to-redis-attacks-dating.html) — The Hacker News, 2026-08-07
- [TechCrunch: Mercor says it was hit by cyberattack tied to compromise of open source LiteLLM project](https://techcrunch.com/2026/03/31/mercor-says-it-was-hit-by-cyberattack-tied-to-compromise-of-open-source-litellm-project/) — TechCrunch, 2026-03-31
- [BleepingComputer: Cisco source code stolen in Trivy-linked dev environment breach](https://www.bleepingcomputer.com/news/security/cisco-source-code-stolen-in-trivy-linked-dev-environment-breach/) — BleepingComputer, 2026-03-31
- [CyberScoop: How software development's speed obsession enabled TeamPCP's chaos crusade](https://cyberscoop.com/teampcp-breaks-open-source-software-trust-model/) — CyberScoop, 2026-06-18
- [BleepingComputer: GitHub links repo breach to TanStack npm supply-chain attack](https://bleepingcomputer.com/news/security/github-links-repo-breach-to-tanstack-npm-supply-chain-attack) — BleepingComputer, 2026-05-21
