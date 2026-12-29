---
eventId: "TP-2026-0559"
title: "ScyllaDB Cloud Breach Through a Build Monitor Zero-Day"
date: 2026-12-16
attackType: "Data Breach"
severity: high
sector: "Technology"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "checkmarx-jenkins-ast-plugin-supply-chain-compromise-2026"
  - "connectwise-cloud-backup-storm-0940-compromise-2026"
tags:
  - "scylladb"
  - "scylla-cloud"
  - "jenkins"
  - "ci-cd"
  - "ssrf"
  - "cloud-security"
  - "credential-theft"
  - "data-breach"
sources:
  - url: "https://www.scylladb.com/2026/12/19/scylla-cloud-security-incident/"
    publisher: "ScyllaDB"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://status.cloud.scylladb.com/incidents/8fs1nfq141x0"
    publisher: "ScyllaDB Status"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://nebusec.ai/research/scylladb-security-incident/"
    publisher: "NebuSec"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thehackernews.com/2026/12/scylla-attacker-got-back-in-using.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/scylladb-cloud-breach-exposes-customer-data-and-source-code/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "NebuSec found that the attacker exploited a server-side request forgery flaw in an internet-reachable build monitor."
  - techniqueId: "T1528"
    techniqueName: "Steal Application Access Token"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The build monitor was made to send its Jenkins administrator token to a server the attacker controlled."
  - techniqueId: "T1555"
    techniqueName: "Credentials from Password Stores"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "NebuSec says the attacker decrypted the credentials held in the Jenkins credential store in bulk."
  - techniqueId: "T1555.006"
    techniqueName: "Cloud Secrets Management Stores"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "NebuSec lists customer cluster database passwords and platform secrets in AWS Secrets Manager among the exposed data."
  - techniqueId: "T1110.003"
    techniqueName: "Password Spraying"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: probable
    evidence: "NebuSec counted 834 failed single sign-on attempts from seven addresses and linked them to the attacker by timing and targets."
  - techniqueId: "T1078.004"
    techniqueName: "Cloud Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The attacker used a stolen production access key to reach the control plane and later returned with other stolen credentials that were still valid."
  - techniqueId: "T1136.003"
    techniqueName: "Cloud Account"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "NebuSec reports a backdoor IAM user created by the attacker."
  - techniqueId: "T1098.001"
    techniqueName: "Additional Cloud Credentials"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "NebuSec reports 36 Google Cloud service account keys created by the attacker."
  - techniqueId: "T1686.001"
    techniqueName: "Cloud Firewall"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The attacker added firewall and security group rules that admitted its own servers to customer clusters."
  - techniqueId: "T1213.003"
    techniqueName: "Code Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "NebuSec says the attacker cloned private GitHub repositories."
  - techniqueId: "T1213.006"
    techniqueName: "Databases"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "ScyllaDB says the attacker read data in some customer clusters and notified 11 customers of a breach."
---

## Summary

An attacker broke into Scylla Cloud, the managed database service run by ScyllaDB, between December 16 and 19, 2026. ScyllaDB says it notified 11 customers of a data breach. The attacker read stored database passwords for customer clusters, opened network access to some of them, and read data. Network measurements show that data left a small number of clusters.

The way in was a previously unknown flaw in an internal "build monitor," a web tool that shows the status of Jenkins build jobs and could be reached from the internet. It gave up a Jenkins administrator token, and that token opened a store of credentials for many other systems.

ScyllaDB found the intrusion on December 18 and began to remove the attacker. The attacker came back on December 19 with stolen credentials that had been deleted from Jenkins but not revoked by the services that issued them. NebuSec, the incident response firm hired by ScyllaDB, put the last confirmed access at 18:52 UTC that day.

ScyllaDB says customers who run ScyllaDB Enterprise or the open source version themselves are not affected, and that the database software was not the way in. The company closed the case on its status page on December 21. As of its December 24 update it did not know who was responsible.

## Technical Analysis

### The entry point

The build monitor had an endpoint that required no login and contained a server-side request forgery flaw. Such a flaw lets an outsider make a server send requests of the outsider's choosing. NebuSec says the attacker used it to have the tool send its own Jenkins administrator token to an outside server.

Both ScyllaDB and NebuSec call the flaw a zero-day. Neither names the underlying software or gives a CVE number, so other organizations cannot tell from the public record whether they run the same code.

### From one token to production

With administrator rights in Jenkins, the attacker decrypted the stored credentials in bulk. They covered cloud accounts, source code, servers, and signing keys. About 17 hours after the break-in the attacker reached the production control plane, at 20:47 UTC on December 16.

The exposed material NebuSec lists includes:

| Exposed data | Where it was held |
| --- | --- |
| Credentials used by build jobs | Jenkins credential store |
| Private source code | GitHub repositories |
| Customer cluster database passwords, platform secrets | AWS Secrets Manager |
| Infrastructure state files, including objects for customer infrastructure | Amazon S3 |
| Cloud credential settings, cluster properties, proxy settings | Control plane database |
| Employee single sign-on refresh tokens | Lab database |
| Customer business data | Clusters identified by ScyllaDB's review |

### Attempts on the software supply chain

The attacker also bypassed branch protections, opened a malicious pull request, and changed test branches. NebuSec says these attempts were stopped or reverted before any release. ScyllaDB scanned its published release files and found none changed during the incident. It planned to replace its package signing key as a precaution.

## Attack Chain

### Stage 1: Initial access

On December 16 the attacker exploited the build monitor and obtained the Jenkins administrator token.

### Stage 2: Credential theft and movement

The attacker decrypted Jenkins credentials, copied private repositories, and moved through ScyllaDB's lab, sandbox, and data accounts. Sign-in attempts against the customer relationship, support, and single sign-on services failed.

### Stage 3: Control plane

A stolen production key opened the control plane. The attacker read cluster passwords, created a backdoor cloud user, and widened its permissions.

### Stage 4: Customer clusters

The attacker added firewall rules for its own servers, connected to some clusters, and read data. It also opened sessions in AWS accounts owned by customers through ScyllaDB's cross-account roles.

### Stage 5: Return

On December 19, after the first cleanup, the attacker exploited the build monitor again from a new address, opened AWS sessions, and created Google Cloud service account keys. NebuSec counted 36 such keys in all. A second round of containment ended the access.

## Impact Assessment

**Customers.** ScyllaDB says 11 customers were notified of a data breach. It has not named them, said how many people's data is involved, or given a volume. It says it has seen no evidence that customer data was altered, deleted, or encrypted. Customers it did not contact directly were told that no evidence of compromise had been found in their environments.

**Service.** Database clusters kept running. ScyllaDB took the control plane offline on December 18 to replace its secrets. The status page shows the backend back early on December 19, and the customer portal and API back for existing customers at 00:12 UTC on December 20. New sign-ups resumed on December 21.

**Conflicting dates.** ScyllaDB first gave the attack window as December 16 to 18. Its December 24 update corrected this to December 16 to 19. The log review period in its customer guidance still ended at 10:00 UTC on December 18, before the attacker's return, as The Hacker News pointed out. Customers should not stop their review there.

## Attribution

No person or group has been named. Asked who was behind the attack, ScyllaDB says it does not know. No ransom demand is mentioned in its statements. NebuSec traced the main addresses to rented servers at two hosting companies, in Amsterdam and Frankfurt, which says nothing about who used them.

ScyllaDB reported the intrusion to the FBI and the Israeli National Cyber Directorate.

## Timeline

### 2026-12-16 — Break-in
The attacker exploits the build monitor, takes Jenkins credentials, and reaches the production control plane at 20:47 UTC.

### 2026-12-18 — Discovery
Unexpected firewall entries in a customer's cloud account lead ScyllaDB to declare an incident. Its status page carries the first notice at 10:51 UTC. NebuSec is engaged.

### 2026-12-19 — Attacker returns
At 03:39 UTC the status page says the containment steps have been confirmed and the known entry points blocked. The attacker later gets back in, and the last confirmed access is at 18:52 UTC. ScyllaDB's chief executive publishes a letter to customers.

### 2026-12-20 — Notifications
ScyllaDB says all 11 affected customers have been told. The build monitor is isolated.

### 2026-12-21 — Incident closed
NebuSec confirms that the build monitor is off the internet and that the backdoor user's only access key is inactive. The status page is set to resolved.

### 2026-12-22 — Findings published
NebuSec releases its report, based on evidence reviewed up to 14:15 UTC on December 21.

### 2026-12-24 — Correction
ScyllaDB revises the attack window and the description of the entry point.

## Remediation & Mitigation

ScyllaDB says it replaced control plane secrets, database administrator and user credentials, and host keys, removed the attacker's accounts and rules, and redeployed the build monitor so that only its internal network can reach it. A fuller account of the incident is promised, with no date.

**For Scylla Cloud customers**, ScyllaDB's advice includes the following:

- Change the password of every database user you own, and remove users, roles, and permissions you did not create.
- Remove unknown addresses from the cluster's allowed list and from firewall rules and security groups.
- If the service runs in your own cloud account, review activity by the ScyllaCloud roles from December 16. NebuSec points to 21:11 UTC on December 16 through 07:28 UTC on December 17 in particular.
- Search logs from December 14 onward for the addresses below. Extend the review through at least December 19.

NebuSec's main addresses are 43.250.54[.]169, 43.250.54[.]165, 84.201.5[.]230, and 193.178.159[.]151. Its report has the full list and warns that addresses can be reassigned, so a match needs context.

**For anyone running build systems**, these general points follow from the case:

- Keep build dashboards and similar internal tools off the internet, including read-only ones.
- Give monitoring tools a token that can only read job status.
- Treat every secret in a compromised build server as stolen. Revoke it at the service that issued it, since deleting the stored copy leaves it usable.
- Use short-lived credentials for deployment, and keep production keys out of general build servers.

## Sources & References

- [ScyllaDB: A Letter from Dor Laor on the Scylla Cloud Security Incident](https://www.scylladb.com/2026/12/19/scylla-cloud-security-incident/) — ScyllaDB, 2026-12-19
- [ScyllaDB Status: Security Incident](https://status.cloud.scylladb.com/incidents/8fs1nfq141x0) — ScyllaDB Status, 2026-12-21
- [NebuSec: Investigating the ScyllaDB Cloud Security Incident: CI Credential Theft and Control-Plane Access](https://nebusec.ai/research/scylladb-security-incident/) — NebuSec, 2026-12-22
- [The Hacker News: Scylla Attacker Got Back In Using Stolen Credentials ScyllaDB Had Already Deleted From Jenkins](https://thehackernews.com/2026/12/scylla-attacker-got-back-in-using.html) — The Hacker News, 2026-12-23
- [SecurityWeek: ScyllaDB Cloud Breach Exposes Customer Data and Source Code](https://www.securityweek.com/scylladb-cloud-breach-exposes-customer-data-and-source-code/) — SecurityWeek, 2026-12-24
