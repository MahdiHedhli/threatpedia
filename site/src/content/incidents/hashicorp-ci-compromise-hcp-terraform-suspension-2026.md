---
eventId: "TP-2026-0393"
title: "HashiCorp CI Compromise and HCP Terraform Suspension"
date: 2026-12-05
attackType: "Supply Chain"
severity: high
sector: "Technology"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "grafana-labs-github-environment-breach-2026"
  - "megalodon-mass-github-repo-backdooring-campaign-2026"
  - "chaindrop-npm-worm-keyv-supply-chain-compromise-2026"
tags:
  - "hashicorp"
  - "terraform"
  - "hcp-terraform"
  - "vault"
  - "github-actions"
  - "ci-cd"
  - "supply-chain"
  - "credential-theft"
sources:
  - url: "https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-17-2026/78844"
    publisher: "HashiCorp"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://status.hashicorp.com/incidents/01M9DS6RZCX399J3JDHHHVJ65W"
    publisher: "HashiCorp"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.aikido.dev/blog/stolen-hashicorp-release-keys-users-at-risk"
    publisher: "Aikido Security"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.stepsecurity.io/blog/hashicorp-ci-bot-compromise-timeline"
    publisher: "StepSecurity"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://safedep.io/blog/hashicorp-ci-bot-secret-theft"
    publisher: "SafeDep"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.aikido.dev/blog/hcp-terraform-unauthorized-access"
    publisher: "Aikido Security"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/hashicorp-confirms-terraform-cloud-breach-suspends-services"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/12/hashicorp-confirms-hcp-terraform-breach.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thenextweb.com/news/hcp-terraform-restored-hashicorp-breach-github-bots"
    publisher: "The Next Web"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.infoq.com/news/2026/12/hashicorp-ci-credential-theft/"
    publisher: "InfoQ"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Aikido, StepSecurity and SafeDep each found that the malicious branches were pushed by two legitimate HashiCorp bot accounts with write access."
  - techniqueId: "T1677"
    techniqueName: "Poisoned Pipeline Execution"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The three firms describe pushed workflows, a changed composite action and Go test files that ran attacker code in HashiCorp's GitHub Actions jobs."
  - techniqueId: "T1552"
    techniqueName: "Unsecured Credentials"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "SafeDep says the code collected CI environment variables and secret files, including Azure, AWS and release credentials."
  - techniqueId: "T1528"
    techniqueName: "Steal Application Access Token"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: probable
    evidence: "Aikido lists GitHub tokens, a Terraform Registry sync token and a Vercel API token among the exposed secrets, and StepSecurity saw payloads request OIDC tokens."
  - techniqueId: "T1567.004"
    techniqueName: "Exfiltration Over Webhook"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "SafeDep says secrets from the go-discover and enos repositories were sent to webhook.site."
  - techniqueId: "T1036"
    techniqueName: "Masquerading"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: probable
    evidence: "SafeDep describes a decoy workflow name, and Aikido says the unsigned commits carried a Vault Automation author identity."
---

## Summary

On December 5, 2026, someone used two HashiCorp bot accounts on GitHub to push secret-stealing code to 12 of the company's repositories, including those for Vault, Packer and the Terraform providers for AWS, Azure and Google Cloud. Researchers at Aikido Security, StepSecurity and SafeDep reconstructed the activity from public GitHub records. Aikido and SafeDep say the exposed secrets appear to include release and signing-service credentials. HashiCorp says its signing keys themselves show no evidence of compromise or theft.

No trojanized HashiCorp release has been found. Aikido saw no malicious code on a default branch, on a release branch or in a published release, and HashiCorp says its review of repositories, builds and signing records found no compromised release.

On December 9, HashiCorp reported unauthorized access inside HCP Terraform, its hosted Terraform service, and took the service offline for about five and a half days. It says a small subset of customers was affected. On December 17 it said customer API tokens may have been used maliciously, and that it had found no evidence of customer data being reached through a compromise of the platform. As of December 24, 2026, no source reviewed explains how the bot accounts were taken over.

## Technical Analysis

The two accounts, `hc-github-team-secure-vault-core` and `hashibot-web`, are long-standing machine users created in 2021 and 2020. Both had write access, so the attacker could push new branches without getting anything merged. A pushed branch or a pull request from the same repository was enough to start HashiCorp's own GitHub Actions jobs, with access to the secrets those jobs normally receive.

The attacker changed method as the day went on. The payloads included new workflow files, an edited shared action in `go-discover`, Go test files that ran during ordinary test jobs, and a configuration change in the developer portal that ran in a preview build. The code tried several routes to get data out: HTTPS tunnels, webhook.site, direct connections to an IP address, workflow artifacts, and public job logs. In the logs, secrets were encoded as hex or base64 to avoid GitHub's automatic masking. Aikido and SafeDep say masking misses both forms, while StepSecurity says it catches base64 but not hex.

Some attempts failed. GitHub held several workflows for approval, HashiCorp's CI Vault could not be reached from GitHub-hosted runners, and AWS rejected some role requests. SafeDep also saw early direct connections to the attacker's IP address time out.

### What was exposed

The published accounts agree on the method but not on how much was lost.

| Source | Finding |
| --- | --- |
| Aikido | Credentials appear to have left at least six repositories: `vault`, `packer`, `dev-portal` and the Terraform providers for AWS, Azure and Google. It calls loss from the HCP provider highly likely. |
| SafeDep | Secrets reached outside servers from `vault`, `go-discover`, `enos` and the Azure provider. AWS and Google provider secrets were saved to workflow artifacts, and Packer's AWS test keys were printed to a log. |
| StepSecurity | Lists the targeted secrets but did not open the logs. It cautions that a job that succeeded does not prove data reached the attacker. |
| HashiCorp | Confirms exposure of internal automation credentials. It does not name the repositories or list the secrets. |

### The signing-key question

Two different things are often described as stolen signing keys:

- **Credentials around the release process.** SafeDep says a job in the Google provider repository wrote client credentials for Signore, HashiCorp's signing service, to an artifact, along with production and staging release keys and a release GitHub token. A second artifact held a Terraform Registry sync token. Both artifacts expired after a day. GitHub does not show who downloaded them, so their theft is neither proven nor ruled out.
- **The signing key itself.** HashiCorp said on December 8 that it had found no evidence that the Signore1 key was compromised or exfiltrated. On December 15 it extended that finding to its signing keys in general, and said signing records from December 4 to 12 showed no successful unauthorized signing.

HashiCorp's first notice, on December 7, warned of possible unauthorized access to credentials used to build, sign and distribute its software. The bulletin does not mention the Signore client credentials, the release keys or the registry token by name.

## Attack Chain

Times are UTC on December 5, 2026, as reported by StepSecurity unless another source is named.

### Stage 1: Use of bot accounts

The attacker obtained working credentials for the two bots by an unknown route.

### Stage 2: First probe

At 13:59, a branch was created in the Vault repository. Its workflow read eight named secrets and posted them to a tunnel service. SafeDep says the receiving server acknowledged them.

### Stage 3: Spread across repositories

From 14:07, similar branches appeared in other repositories. GitHub held some of the workflows. The attacker also used pull requests, test files and an existing shared action.

### Stage 4: Collection through artifacts and logs

From about 15:15, SafeDep saw secrets from the AWS and Google provider repositories saved as workflow artifacts. At 16:46, another job began printing an identity token for HCP Vault to its log.

### Stage 5: Developer portal and Packer

From 18:47, `hashibot-web` targeted the developer portal, where a Vercel API token was exposed according to Aikido. Aikido says the changed site was built as a preview, and it found no malicious code in production. At 19:54, a workflow in the Packer repository printed AWS keys to its log.

## Impact Assessment

**HashiCorp releases.** As of December 17, HashiCorp reports no evidence that any published release was compromised. It says it verified Vault, Terraform, Packer, Boundary, Consul, Nomad, Vagrant, its own Terraform providers and Vault plugins, and its container images. Community and partner providers were outside that review because they do not use HashiCorp's build or signing process.

**HCP Terraform.** The service was suspended from 16:13 UTC on December 9 until 05:33 UTC on December 15, and the outage also covered HCP Waypoint. HashiCorp said on December 11 that a small subset of customers was affected and had been told directly. It has not given a number. BleepingComputer and The Hacker News noted on December 9 and 12 that the company had not said when the access began, and its December 17 text gives no start date either.

**Customer data.** On December 17, HashiCorp said its investigation of customer data access was complete. It described potential malicious use of customer API tokens in a small subset of HCP Terraform organizations. The tokens were used within their existing permissions. HashiCorp says it stores only one-way hashes of these tokens, and that it found no evidence of customer data being accessed through a compromise of the platform or its cryptographic systems. The statement does not say how the tokens were obtained, or what was done with them.

**Self-managed products.** HashiCorp says self-managed Vault, Terraform, Packer, Boundary, Consul and Nomad were not affected by the HCP Terraform access.

## Attribution

No actor has been named by HashiCorp or by the researchers cited here. StepSecurity noted that one of the receiving addresses, on Amazon EC2, was seen scanning the internet on the same day, but presents that only as context because such addresses are reused.

HashiCorp's December 17 update describes two attack paths that overlapped in time: the CI activity, and the possible misuse of customer API tokens. It says it suspended HCP Terraform because it could not at first rule out a connection between them. The update does not state whether a connection was found.

## Timeline

### 2026-12-05 — Malicious branches and detection
Code is pushed through the two bot accounts between 13:59 and 19:54 UTC. HashiCorp identifies potentially malicious activity in its CI systems the same day.

### 2026-12-07 — Public disclosure
Aikido, StepSecurity and SafeDep publish analyses. HashiCorp issues bulletin HCSEC-2026-64 at 18:51 UTC, restricts new software releases and lists indicators of compromise.

### 2026-12-08 — Signing-key update
HashiCorp reports no evidence that the Signore1 key was compromised and no unauthorized signing from December 4 to 8.

### 2026-12-09 — HCP Terraform suspended
HashiCorp reports unauthorized access within the HCP Terraform environment and takes the service offline.

### 2026-12-11 — Customer impact confirmed
HashiCorp says a small subset of customers was affected and has been notified.

### 2026-12-15 — Service restored
HCP Terraform returns with auto-apply turned off for every workspace. HashiCorp says it has removed all bots from its GitHub organization.

### 2026-12-17 — Customer data review completed
HashiCorp describes the possible misuse of customer API tokens and closes its investigation into customer data access.

## Remediation & Mitigation

**What HashiCorp says it did.** Within the HCP Terraform environment, it rotated cloud, service-to-service and source-control credentials along with internal cryptographic keys. It also rebuilt the hosting and deployment infrastructure and tightened network segmentation and access policies.

**HCP Terraform customers**

- Re-enable auto-apply only after reviewing pending runs. It stays off until a customer turns it back on.
- Export and review audit logs before December 28, 2026. HashiCorp extended retention for Standard and Premium customers back to November 26, but the normal 14-day limit returns after that date.
- Following Aikido's advice, list user, team, organization and agent tokens, and check workspace variables and state for sensitive values.
- Compare cloud audit logs with known Terraform runs. As a precaution, replace long-lived tokens and any cloud credentials that show unexplained use.

**All Terraform, Vault and Packer users**

- Commit the Terraform dependency lock file and pin exact versions.
- Get providers and binaries only from HashiCorp's official channels.
- Check that a new release has a matching tag, changelog and announcement. Aikido advises against relying on a valid signature alone.
- HashiCorp advised on December 7 and 8 to avoid automated upgrades for the time being. The bulletin's December 17 version does not say that this advice, or the restriction on new releases, has been lifted.

**Indicators published by HashiCorp**

- IP addresses: `154.192.25[.]245`, `32.197.127[.]15`, `84.75.40[.]249`
- Domains: `euploading[.]com`, `app.lhr[.]life`

**General measures for build pipelines.** These are common good practice, not findings from the investigation:

- Give automation accounts short-lived, narrowly scoped credentials, and remove write access they do not need.
- Keep release and signing secrets in protected environments that branch and pull-request jobs cannot reach.
- Alert on new workflow files, on bot activity outside its usual pattern, and on jobs that contact unfamiliar hosts.
- Restrict outbound network access from build runners.

## Sources & References

- [HashiCorp: HCSEC-2026-64 - Security Update Regarding HashiCorp CI Systems (Updated: December 17, 2026)](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-17-2026/78844) — HashiCorp, 2026-12-17
- [HashiCorp: HashiCorp has identified unauthorized access within the HCP Terraform environment (previously known as Terraform Cloud, Terraform SaaS)](https://status.hashicorp.com/incidents/01M9DS6RZCX399J3JDHHHVJ65W) — HashiCorp, 2026-12-15
- [Aikido Security: Stolen HashiCorp release keys put Terraform and Vault users at risk](https://www.aikido.dev/blog/stolen-hashicorp-release-keys-users-at-risk) — Aikido Security, 2026-12-07
- [StepSecurity: Seven Payloads in 80 Minutes: How the HashiCorp CI Attacker Adapted When Their Workflows Were Held](https://www.stepsecurity.io/blog/hashicorp-ci-bot-compromise-timeline) — StepSecurity, 2026-12-07
- [SafeDep: Two HashiCorp Bots Pushed Secret-Stealing Code to 12 Repositories](https://safedep.io/blog/hashicorp-ci-bot-secret-theft) — SafeDep, 2026-12-07
- [Aikido Security: HashiCorp suspends HCP Terraform after finding unauthorized access](https://www.aikido.dev/blog/hcp-terraform-unauthorized-access) — Aikido Security, 2026-12-09
- [BleepingComputer: HashiCorp confirms Terraform cloud breach, suspends services](https://bleepingcomputer.com/news/security/hashicorp-confirms-terraform-cloud-breach-suspends-services) — BleepingComputer, 2026-12-09
- [The Hacker News: HashiCorp Confirms HCP Terraform Breach Impacted Customers as Service Remains Offline](https://thehackernews.com/2026/12/hashicorp-confirms-hcp-terraform-breach.html) — The Hacker News, 2026-12-12
- [The Next Web: HCP Terraform is back online after a breach kept it down for six days](https://thenextweb.com/news/hcp-terraform-restored-hashicorp-breach-github-bots) — The Next Web, 2026-12-16
- [InfoQ: HashiCorp Suspends HCP Terraform After CI Credential Theft](https://www.infoq.com/news/2026/12/hashicorp-ci-credential-theft/) — InfoQ, 2026-12-23
