---
campaignId: "TP-CAMP-2026-0003"
title: "TeamPCP Multi-Ecosystem Supply Chain Campaign"
startDate: 2026-02-27
endDate: 2026-05-19
ongoing: false
attackType: "Supply Chain Compromise"
severity: critical
sector: "Technology / DevOps / Open Source"
geography: "Global"
threatActor: "TeamPCP"
attributionConfidence: A1
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "dangermouse-bot"
generatedDate: 2026-04-21
cves:
  - "CVE-2026-33634"
  - "CVE-2026-45321"
relatedIncidents:
  - "mercor-litellm-supply-chain-breach-2026"
  - "cisco-trivy-supply-chain-breach-2026"
  - "european-commission-trivy-breach-2026"
  - "trivy-cve-2026-33634"
  - "checkmarx-jenkins-ast-plugin-supply-chain-compromise-2026"
  - "tanstack-npm-supply-chain-compromise-2026"
  - "mini-shai-hulud-compromised-antv-npm-packages-enable-ci-cd-credential-th-2026"
  - "github-internal-repository-theft-via-compromised-nx-console-vscode-extension-2026"
tags:
  - "supply-chain"
  - "github-actions"
  - "pypi"
  - "docker-hub"
  - "openvsx"
  - "cicd"
  - "credential-theft"
  - "teampcp"
  - "trivy"
  - "litellm"
  - "canisterworm"
  - "npm"
  - "shai-hulud"
sources:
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
  - url: "https://cert.europa.eu/blog/european-commission-cloud-breach-trivy-supply-chain"
    publisher: "CERT-EU"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.afp.gov.au/news-centre/media-release/two-wa-men-charged-following-afp-fbi-wapf-disruption-alleged-global"
    publisher: "Australian Federal Police"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-27"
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
  - url: "https://www.checkmarx.com/blog/ongoing-security-updates/"
    publisher: "Checkmarx"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://docs.litellm.ai/blog/security-update-march-2026"
    publisher: "LiteLLM"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-24"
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
  - url: "https://www.tenable.com/blog/mini-shai-hulud-frequently-asked-questions"
    publisher: "Tenable"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.github.com/security/update-on-the-may-2026-github-security-incident/"
    publisher: "GitHub"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-10"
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
mitreMappings:
  - techniqueId: "T1195.001"
    techniqueName: "Compromise Software Dependencies and Development Tools"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Malicious code was placed in Trivy, KICS, LiteLLM, Telnyx and later npm packages, according to their maintainers and the FBI."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Aqua Security describes use of the aqua-bot service account; Telnyx says a compromised PyPI token was used to upload two releases."
  - techniqueId: "T1677"
    techniqueName: "Poisoned Pipeline Execution"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Version tags in trivy-action, setup-trivy and kics-github-action were moved to malicious commits that ran in downstream CI/CD workflows."
  - techniqueId: "T1552.001"
    techniqueName: "Credentials In Files"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "LiteLLM and Microsoft describe collection of SSH keys, cloud credentials and other secrets from affected systems."
  - techniqueId: "T1528"
    techniqueName: "Steal Application Access Token"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI reports theft of cloud access tokens; Wiz saw stolen GitHub personal access tokens used in follow-on intrusions."
  - techniqueId: "T1583.001"
    techniqueName: "Domains"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Aqua Security and Microsoft list a lookalike of the Aqua Security domain used to receive stolen data."
  - techniqueId: "T1567.001"
    techniqueName: "Exfiltration to Code Repository"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Aqua Security lists tpcp-docs repositories in victims' GitHub organizations as an exfiltration route."
---

## Executive Summary

Between March and May 2026, the cybercrime group [TeamPCP](/threat-actors/teampcp/) planted credential-stealing code in software that developers and build systems trust. It started with Aqua Security's Trivy scanner on March 19, after an earlier intrusion in late February had not been fully cleaned up. Checkmarx KICS, the LiteLLM and Telnyx Python packages, and then several groups of npm packages followed.

Secrets stolen in one compromise helped open the next. LiteLLM and Checkmarx both point to Trivy as the likely source of their own breach, and CERT-EU traced the theft of European Commission cloud data to it. An FBI alert of July 2 names TeamPCP as the group behind the Trivy, KICS, LiteLLM and Telnyx tampering.

In May the group released the source code of its npm worm. That makes the end of the campaign hard to fix, because others can now run the same code. The end date used here, May 19, is that of the last wave in SecurityScorecard's account of TeamPCP's own worm activity. The group may have stayed active for longer: in mid-June, CyberScoop cited Wiz researchers as saying it was still infecting packages almost daily. On August 26, Australian police charged two alleged members.

## Technical Analysis

**Hijacked version tags.** In the Trivy attack, 76 of 77 version tags in `trivy-action` and all 7 in `setup-trivy` were moved to malicious commits. Workflows that referred to a tag, not a fixed commit, then ran the attacker's code. Unit 42 says all 35 version tags of Checkmarx's `kics-github-action` were poisoned in the same way.

**Malicious releases.** The attacker also published a poisoned Trivy binary, v0.69.4, and later two Docker Hub images. LiteLLM 1.82.7 and 1.82.8 and Telnyx 4.87.1 and 4.87.2 were uploaded to PyPI. Telnyx says its attacker used a stolen PyPI token and never touched the source repository.

**Payload.** The malware sought environment variables, SSH keys, Kubernetes tokens and credentials for AWS, Google Cloud and Azure. Microsoft describes stolen data being encrypted with AES-256 and RSA, packed into an archive called `tpcp.tar.gz` and sent to a lookalike of Aqua Security's domain. A `tpcp-docs` repository in a victim's own GitHub organization was another route.

**Use of stolen secrets.** Wiz saw keys being tested within hours of the Trivy compromise and AWS reconnaissance within about a day. The intruders cloned repositories, read cloud storage and secret stores, and ran commands in containers. Wiz thought the same group was responsible but could not exclude others using shared secrets.

**Worms.** Unit 42 gives both 47 and 48 as the number of npm packages infected by CanisterWorm after the Trivy compromise. The later Mini Shai-Hulud worm republished packages with stolen tokens. SecurityScorecard counts 434 malicious versions of 181 packages in the wave that began on May 11, and 683 versions of 357 packages in the May 19 wave.

**Released code.** Datadog's review of the published worm found modules for credential theft, package poisoning, exfiltration and persistence through developer tools. After May 12, a match with this code does not show that TeamPCP carried out an attack.

### Impact

**Overall scale.** The Australian Federal Police estimate that the malicious code may have compromised more than 1,000 organizations, enabled theft of more than 500,000 credentials and led to the loss of at least 300 GB of data. They put global cleanup costs in the hundreds of millions of dollars.

**Known downstream victims**

| Organization | Reported route | What was reported |
| --- | --- | --- |
| [European Commission](/incidents/european-commission-trivy-breach-2026/) | Trivy | 91.7 GB of compressed data (340 GB uncompressed) published; up to 71 hosting clients affected, according to CERT-EU |
| [Cisco](/incidents/cisco-trivy-supply-chain-breach-2026/) | Trivy | More than 300 repositories cloned, according to unnamed sources cited by BleepingComputer; Cisco had not commented when the report was published |
| [Mercor](/incidents/mercor-litellm-supply-chain-breach-2026/) | LiteLLM | Breach confirmed by the company; Lapsus$ claimed the data theft |
| [Checkmarx](/incidents/checkmarx-jenkins-ast-plugin-supply-chain-compromise-2026/) | Trivy (likely) | Repository data stolen on March 30; further malicious artifacts on April 22 and May 9 |
| [GitHub](/incidents/github-internal-repository-theft-via-compromised-nx-console-vscode-extension-2026/) | TanStack, then the Nx Console extension | About 4,300 internal repositories copied, some holding limited customer information, according to GitHub's December 2026 review |

GitHub has not named an attacker. TeamPCP claimed the theft, and Nx says one of its developers was compromised through TanStack.

### Attribution

The FBI attributes the Trivy, KICS, LiteLLM and Telnyx compromises to TeamPCP and lists Mini Shai-Hulud among the group's malware. The link is weaker for some individual waves. Socket gave medium confidence for the SAP packages, while Akamai bases its account of the May 11 wave on TeamPCP's own claim.

Attacks after the code release are disputed. The FBI groups the June worm Miasma with TeamPCP's malware. Wiz, as reported by the SANS Internet Storm Center, saw overlapping methods but no definitive attribution, and SecurityScorecard notes that later reporting treats Miasma as a copycat. Vendors also disagree about the August [ChainDrop worm](/incidents/chaindrop-npm-worm-keyv-supply-chain-compromise-2026/). Orca names TeamPCP, others consider a copycat possible, and SecurityScorecard records the attack as unattributed. Neither is counted as part of this campaign.

The two men charged in Western Australia, aged 21 and 23, face 14 offenses in total. The police release does not name them. The charges have not been proven.

## Attack Chain

### Stage 1: Foothold at Aqua Security

In late February, attackers used a misconfigured GitHub Actions environment to obtain a privileged Trivy token. Aqua disclosed that incident on March 1 and replaced credentials, but not all at once, which left the attacker with working access.

### Stage 2: Trivy tag hijack and malicious release

On March 19 the attacker moved the version tags and used the `aqua-bot` service account to trigger release of Trivy v0.69.4. The changed `trivy-action` tags remained exposed for about 12 hours.

### Stage 3: Spread to other developer tools

Checkmarx says attackers reached its GitHub repositories on March 19, probably through Trivy. LiteLLM believes its compromise began with the Trivy dependency in its build pipeline. Telnyx found the same RSA key in its malicious packages as in LiteLLM's.

### Stage 4: Downstream intrusions and extortion

Stolen credentials were used against organizations that had run the poisoned tools. Extortion often appeared under other names, including ShinyHunters and LAPSUS$. TeamPCP itself announced a partnership with the Vect ransomware operation.

### Stage 5: Self-spreading npm waves

Mini Shai-Hulud hit SAP-related packages in late April, TanStack and other packages from May 11, and the @antv packages on May 19.

## MITRE ATT&CK Mapping

T1195.001 - Compromise Software Dependencies and Development Tools: Malicious code was placed in Trivy, KICS, LiteLLM, Telnyx and later npm packages.

T1078 - Valid Accounts: The attacker used the `aqua-bot` service account and a stolen Telnyx PyPI token.

T1677 - Poisoned Pipeline Execution: Moved version tags caused malicious commits to run in downstream build workflows.

T1552.001 - Credentials In Files: Payloads collected SSH keys, cloud credentials and other stored secrets.

T1528 - Steal Application Access Token: Cloud and GitHub tokens were stolen and used in later intrusions.

T1583.001 - Domains: A lookalike of Aqua Security's domain received stolen data.

T1567.001 - Exfiltration to Code Repository: Data was also placed in repositories created in victims' GitHub organizations.

## Timeline

### 2026-02 — First Trivy intrusion

In the last days of February, attackers obtain a privileged token through a GitHub Actions misconfiguration.

### 2026-03-01 — Disclosure and incomplete rotation

Aqua Security discloses the incident and rotates credentials, but some access survives.

### 2026-03-19 — Trivy tags and release compromised

Tag changes begin at about 17:43 UTC. Trivy v0.69.4 is available from 18:22 to about 21:42 UTC.

### 2026-03-22 — Malicious Trivy images

Two poisoned images appear on Docker Hub, showing that the attacker had regained access. Internal Aqua repositories are also made public.

### 2026-03-23 — Checkmarx compromised

Two OpenVSX extensions, `ast-results` 2.53.0 and `cx-dev-assist` 1.7.0, carry malware between 02:53 and 15:41 UTC. Poisoned GitHub Actions workflows are available from 12:58 to 16:50 UTC, according to Checkmarx. Unit 42 gives March 21 for the KICS attack.

### 2026-03-24 — LiteLLM packages published

The two malicious versions go live at 10:39 UTC and are quarantined after about 40 minutes. LiteLLM uses a wider window, 10:39 to 16:00 UTC, when advising who should check for exposure.

### 2026-03-26 — CVE-2026-33634 listed as exploited

The Trivy compromise is added to the US Known Exploited Vulnerabilities catalog.

### 2026-03-27 — Telnyx packages published

Versions 4.87.1 and 4.87.2 appear at 03:51 and 04:07 UTC. PyPI quarantines them at 10:13 UTC.

### 2026-03-28 — European Commission data published

ShinyHunters releases data stolen from the Commission's cloud environment.

### 2026-03-31 — Mercor confirms breach

Mercor links its incident to the LiteLLM compromise.

### 2026-04-22 — Second Checkmarx wave

Malicious artifacts include a KICS image that is on Docker Hub for about 28 minutes. Microsoft later adds the Bitwarden CLI npm package to its account of the campaign.

### 2026-04-29 — SAP-related packages hit

Four npm packages used in SAP development are published with malicious code.

### 2026-05-11 — TanStack wave begins

The worm spreads from TanStack to packages from UiPath, Mistral AI and others. SecurityScorecard dates the first release of its source code on BreachForums to the same day.

### 2026-05-12 — Worm code appears on GitHub

The repository is removed, but copies have already been made.

### 2026-05-19 — @antv wave and GitHub claim

The [@antv packages](/incidents/mini-shai-hulud-compromised-antv-npm-packages-enable-ci-cd-credential-th-2026/) are compromised. The same day, TeamPCP claims the theft of GitHub's internal code.

### 2026-07-02 — FBI alert

The FBI publishes a FLASH alert on the group's methods and malware.

### 2026-08-26 — Two men charged in Australia

The Australian Federal Police announce the charges the next day.

## Remediation & Mitigation

**If affected tools ran in your environment**

- Check build logs for `trivy-action`, `setup-trivy` and Trivy v0.69.4 to v0.69.6 between March 19 and 23, and for the Checkmarx, LiteLLM and Telnyx versions and time windows above.
- Replace every credential those systems could reach. Revoke old ones at the same time as issuing new ones, since Aqua's staged rotation left a gap.
- Search GitHub organizations for repositories named `tpcp-docs` or `docs-tpcp`.
- Look for unexpected use of stolen keys, new workflows and deleted workflow logs. Wiz publishes source addresses from its investigations.
- On a machine infected with Mini Shai-Hulud, isolate it and remove the `gh-token-monitor` service before revoking its GitHub token. Tenable says the service deletes files if the token is revoked, and Datadog found a similar command in the released code. The [TanStack incident](/incidents/tanstack-npm-supply-chain-compromise-2026/) lists the steps in order.

**Safe versions named by the projects for the March attacks**

| Component | Safe versions |
| --- | --- |
| Trivy | 0.69.2, 0.69.3 |
| `trivy-action` | 0.35.0 |
| `setup-trivy` | 0.2.6 (recreated release) |
| `kics-github-action` | 2.1.20 |
| `ast-github-action` | 2.3.33 |
| LiteLLM | 1.82.6 or earlier; 1.83.0 |
| Telnyx Python SDK | 4.87.0 |

This list is not a guide to current releases. Checkmarx reported further malicious artifacts on April 22, including `ast-github-action` 2.3.35 and KICS images on Docker Hub tagged v2.1.20, v2.1.21 and latest. LiteLLM suffered a separate compromise in October 2026.

**Reducing exposure**

- Pin GitHub Actions to full commit hashes, as the FBI advises, not to version tags.
- Set a minimum package age, such as seven days, before new releases can be installed.
- Require phishing-resistant multifactor authentication for publishing accounts and check for expired recovery-email domains.
- Limit the secrets available to scanners and other build tools.

**Published network indicators**

| Type | Value | Source |
| --- | --- | --- |
| Domain | `scan.aquasecurtiy[.]org` | Aqua Security, Microsoft |
| Domain | `plug-tab-protective-relay.trycloudflare[.]com` | Aqua Security |
| Domain | `models.litellm[.]cloud` | LiteLLM, Microsoft |
| Domain | `checkmarx[.]zone` | LiteLLM, Microsoft |
| IP address | `45.148.10[.]212` | Aqua Security, Microsoft |
| IP address | `94.154.172[.]43` | Microsoft |
| IP address | `83.142.209[.]203` | Telnyx |

## Sources & References

- [FBI: Cyber Criminal Group TeamPCP (FLASH-20260702-01)](https://www.ic3.gov/CSA/2026/260702.pdf) — FBI, 2026-07-02
- [National Vulnerability Database: CVE-2026-33634 Detail](https://nvd.nist.gov/vuln/detail/CVE-2026-33634) — National Vulnerability Database, 2026-06-17
- [CERT-EU: European Commission cloud breach: a supply-chain compromise](https://cert.europa.eu/blog/european-commission-cloud-breach-trivy-supply-chain) — CERT-EU, 2026-04-02
- [Australian Federal Police: Two WA men charged following AFP-FBI-WAPF disruption of alleged global cybercrime syndicate](https://www.afp.gov.au/news-centre/media-release/two-wa-men-charged-following-afp-fbi-wapf-disruption-alleged-global) — Australian Federal Police, 2026-08-27
- [GitHub / Aqua Security: Trivy ecosystem supply chain temporarily compromised](https://github.com/aquasecurity/trivy/security/advisories/GHSA-69fq-xp46-6x23) — GitHub / Aqua Security, 2026-03-21
- [Aqua Security: Update: Ongoing Investigation and Continued Remediation](https://www.aquasec.com/blog/trivy-supply-chain-attack-what-you-need-to-know/) — Aqua Security, 2026-04-01
- [Checkmarx: Update: Ongoing Checkmarx Supply Chain Security Incident](https://www.checkmarx.com/blog/ongoing-security-updates/) — Checkmarx, 2026-07-06
- [LiteLLM: Security Update: Suspected Supply Chain Incident](https://docs.litellm.ai/blog/security-update-march-2026) — LiteLLM, 2026-03-24
- [GitHub / Telnyx: Malicious code in PyPI versions 4.87.1 and 4.87.2](https://github.com/team-telnyx/telnyx-python/security/advisories/GHSA-955r-262c-33jc) — GitHub / Telnyx, 2026-03-27
- [Microsoft Security Blog: Guidance for detecting, investigating, and defending against the Trivy supply chain compromise](https://www.microsoft.com/en-us/security/blog/2026/03/24/detecting-investigating-defending-against-trivy-supply-chain-compromise/) — Microsoft Security Blog, 2026-03-24
- [Akamai Security Intelligence Group: Mini Shai-Hulud: The Worm Returns and Goes Public](https://akamai.com/blog/security-research/mini-shai-hulud-worm-returns-goes-public) — Akamai Security Intelligence Group, 2026-05-15
- [Wiz: Tracking TeamPCP: Investigating Post-Compromise Attacks Seen in the Wild](https://www.wiz.io/blog/tracking-teampcp-investigating-post-compromise-attacks-seen-in-the-wild) — Wiz, 2026-03-30
- [Palo Alto Networks Unit 42: Weaponizing the Protectors: TeamPCP's Multi-Stage Supply Chain Attack on Security Infrastructure](https://unit42.paloaltonetworks.com/teampcp-supply-chain-attacks/) — Palo Alto Networks Unit 42, 2026-03-31
- [Socket: TeamPCP-Linked Supply Chain Attack Hits SAP CAP and Cloud MTA npm Packages](https://socket.dev/blog/sap-cap-npm-packages-supply-chain-attack) — Socket, 2026-04-29
- [Datadog Security Labs: Shai-Hulud Goes Open Source](https://securitylabs.datadoghq.com/articles/shai-hulud-open-source-framework-static-analysis/) — Datadog Security Labs, 2026-05-13
- [SANS Internet Storm Center: TeamPCP Supply Chain Campaign: Activity Through 2026-06-07](https://isc.sans.edu/diary/33060) — SANS Internet Storm Center, 2026-06-08
- [SecurityScorecard: The TeamPCP Alliance: First Came Collaboration, Then Betrayal](https://securityscorecard.com/blog/the-teampcp-alliance-first-came-collaboration-then-betrayal/) — SecurityScorecard, 2026-10-27
- [SecurityScorecard: TeamPCP Part 2: The Threat Outlived Its Makers](https://securityscorecard.com/blog/teampcp-part-2-the-threat-outlived-its-makers/) — SecurityScorecard, 2026-12-10
- [Tenable: Mini Shai-Hulud: Frequently asked questions about the TeamPCP npm and PyPI supply chain campaign](https://www.tenable.com/blog/mini-shai-hulud-frequently-asked-questions) — Tenable, 2026-05-21
- [GitHub: Update on the May 2026 GitHub security incident](https://blog.github.com/security/update-on-the-may-2026-github-security-incident/) — GitHub, 2026-12-10
- [TechCrunch: Mercor says it was hit by cyberattack tied to compromise of open source LiteLLM project](https://techcrunch.com/2026/03/31/mercor-says-it-was-hit-by-cyberattack-tied-to-compromise-of-open-source-litellm-project/) — TechCrunch, 2026-03-31
- [BleepingComputer: Cisco source code stolen in Trivy-linked dev environment breach](https://www.bleepingcomputer.com/news/security/cisco-source-code-stolen-in-trivy-linked-dev-environment-breach/) — BleepingComputer, 2026-03-31
- [CyberScoop: How software development's speed obsession enabled TeamPCP's chaos crusade](https://cyberscoop.com/teampcp-breaks-open-source-software-trust-model/) — CyberScoop, 2026-06-18
- [BleepingComputer: GitHub links repo breach to TanStack npm supply-chain attack](https://bleepingcomputer.com/news/security/github-links-repo-breach-to-tanstack-npm-supply-chain-attack) — BleepingComputer, 2026-05-21
