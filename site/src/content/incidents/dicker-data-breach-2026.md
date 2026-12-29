---
eventId: "TP-2026-0552"
title: "Dicker Data Microsoft Partner Access Breach, 2026"
date: 2026-12-19
attackType: "Supply Chain Compromise"
severity: high
sector: "Technology Distribution"
geography: "Australia"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "connectwise-cloud-backup-storm-0940-compromise-2026"
tags:
  - "dicker-data"
  - "microsoft-365"
  - "entra-id"
  - "cloud-solution-provider"
  - "gdap"
  - "temporary-access-pass"
  - "stolen-credentials"
  - "supply-chain"
  - "australia"
sources:
  - url: "https://www.dickerdata.com.au/blog/cyber-security-incident-update"
    publisher: "Dicker Data"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.dickerdata.com.au/blog/check-your-microsoft-tenancy"
    publisher: "Dicker Data"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.dickerdata.com.au/blog/key-updates-to-gdap-and-azure-permissions"
    publisher: "Dicker Data"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.dickerdata.co.nz/blog/cyber-security-incident-update"
    publisher: "Dicker Data New Zealand"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://nousgroup.com/news-media/operational-update-cyber-security"
    publisher: "Nous Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-26"
    accessDate: "2026-12-29"
    archived: false
  - url: "https://www.cdsb.qld.gov.au/news/cyber-response"
    publisher: "Queensland Government"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://learn.microsoft.com/entra/identity/authentication/howto-authentication-temporary-access-pass"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.arnnet.com.au/article/4263580/dicker-datas-microsoft-csp-management-environments-breached.html"
    publisher: "ARN"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/hackers-breach-microsoft-cloud-partner-environments-at-dicker-data/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1078.004"
    techniqueName: "Cloud Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Dicker Data says the intruder signed in to its Microsoft management environments with stolen credentials."
  - techniqueId: "T1199"
    techniqueName: "Trusted Relationship"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Dicker Data says its delegated administrative access was used to act inside partner-managed tenancies."
  - techniqueId: "T1136.003"
    techniqueName: "Cloud Account"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Dicker Data says the intruder created user accounts in affected tenancies."
  - techniqueId: "T1098.003"
    techniqueName: "Additional Cloud Roles"
    tactic: "Privilege Escalation"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Dicker Data says the intruder assigned administrator privileges in affected tenancies."
---

## Summary

On December 19 and 20, 2026, an intruder used stolen credentials to enter the environments that the Australian technology distributor Dicker Data uses to manage Microsoft cloud services for its partners. From there, the intruder used the distributor's delegated administrator rights to act inside customer tenancies: creating accounts, granting administrator privileges, and resetting passwords.

Dicker Data says 62 Microsoft tenancies managed by 53 partners were targeted and that several were accessed. It has not given the exact number accessed. It says it has found no evidence that data was stolen or lost, and that its internal systems, billing platform, and website were not reached. The investigation was still open as of December 24, 2026.

One organization has publicly linked its own incident to the distributor. The consultancy Nous Group said on December 23 that its IT environment had been accessed without authorization in an incident involving Dicker Data. No attacker has been named.

## Technical Analysis

### Why a distributor's account reaches so far

Dicker Data sells Microsoft services through the Cloud Solution Provider (CSP) program. Resellers and managed service providers buy through it and serve the end customers. To give support, a provider in this chain can hold granular delegated admin privileges (GDAP), which let its staff administer a customer's tenancy without having an account there. Whoever controls the provider's side inherits those rights.

Dicker Data said after the incident that the default level of delegated access was more than its services needed, and it began removing it.

### Temporary Access Passes

The distributor says multifactor authentication was enforced and that the intruder got around it with Temporary Access Passes. Microsoft describes these as time-limited passcodes that let a user sign in and register other sign-in methods. By default they last one hour and can be used more than once. Policy can extend them to 30 days.

Under Microsoft's documentation, creating a pass for an administrator requires a high-privilege role. Dicker Data has not said how the intruder obtained the passes, which accounts were involved, or how the original credentials were stolen.

### Actions in customer tenancies

Dicker Data warns that the intruder may have left ways back in that do not depend on its own access, such as extra administrator accounts or application registrations. Removing the distributor's rights does not remove these. It therefore advises treating every affected tenancy as potentially vulnerable until it has been checked.

### Published indicators

Dicker Data published these on December 22:

- **Account names** beginning with `zz`, `zed`, or `gdapops`, usually followed by a four- or five-digit number
- **App registrations or enterprise apps** with names beginning with `zz`
- **Source ranges:** `38.179.74[.]0/24`, `149.126.93[.]0/24`, `154.64.155[.]0/24`
- **Tools:** Microsoft Azure CLI, and Python and curl user agents

The company stresses that the tools are common in normal administration. They matter only together with a listed address, an unknown account, or an unexplained change. The guide also lists two addresses in Microsoft's shared Azure cloud with the same caution.

## Attack Chain

### Stage 1: Sign-In to the Management Environments

The intruder signed in with stolen credentials and used Temporary Access Passes to get past multifactor checks.

### Stage 2: Use of Delegated Access

Dicker Data's delegated administrator rights gave the intruder a path into tenancies managed by its partners.

### Stage 3: Changes Inside Tenancies

In affected tenancies, the intruder created user accounts, assigned administrator privileges, and reset passwords.

### Stage 4: Possible Persistence

Dicker Data considers it possible that independent access was set up. It has not said that this was confirmed in any particular tenancy.

## Impact Assessment

**Scope.** The figures have changed. ARN reported 57 tenancies and 48 partners on December 21. BleepingComputer's report of December 22 and the current version of the company's notice give 62 and 53. The company describes these as tenancies targeted, so they should not be read as a count of confirmed compromises.

**New Zealand.** The company's New Zealand notice says no partner or end user there had been identified as affected.

**Nous Group.** The consultancy has not said when the access happened, what information was involved, or whether delegated access was the route. Its update of December 26 speaks of supporting "a small number of impacted clients." It assesses the situation as contained, with investigations continuing.

**Queensland Government.** The state said Nous Group had told Queensland Health of a data breach. On December 24, it said there was no evidence that government systems were affected and that it was still working out whether government information was. Its page does not mention Dicker Data.

**Data.** The statement that no evidence of theft has been found is Dicker Data's and covers its own investigation to date. Tenancy owners may find more in their own logs.

## Attribution

No person or group has been named, and no claim of responsibility was found in searches on December 25, 2026. Neither Dicker Data nor the media reports cited here suggest a motive.

The method resembles other 2026 attacks that misused a provider's standing access to Microsoft 365 customers, including the ConnectWise Cloud Backup compromise in October. That is a similarity in approach only. No source cited here links the two.

## Timeline

### 2026-12-19 — Intrusion Begins

An intruder signs in to Dicker Data's Microsoft management environments. The access continues into December 20.

### 2026-12-21 — Public Disclosure

Dicker Data publishes its first notice. ARN reports 57 tenancies managed by 48 partners.

### 2026-12-22 — Checking Guide and Higher Count

The company publishes a guide with indicators and log checks. BleepingComputer reports 62 tenancies managed by 53 partners.

### 2026-12-23 — Nous Group Statement

Nous Group discloses unauthorized access to its IT environment and names Dicker Data as the supplier involved.

### 2026-12-24 — Permission Changes and Queensland Update

Dicker Data explains how it is reducing its delegated and Azure access. The Queensland Government updates its position on the Nous Group incident.

### 2026-12-26 — Nous Group Update

Nous Group says a small number of its clients are affected and that its investigation continues.

## Remediation & Mitigation

**What Dicker Data says it did:**

- Ended the intruder's sessions and removed the accounts and app integrations the intruder had created or used
- Replaced or removed internal keys, passwords, and tokens
- Turned off creation of Temporary Access Passes for the time being
- Restricted administrative access to approved network locations
- Audited accounts, integrations, and permissions, and started removing default delegated access

**For customers and partners,** based on the company's guide:

- **Export logs first.** Tenancies on Entra ID Free keep sign-in and audit logs for only seven days, so entries from December 19 and 20 have already expired there as of December 29. Paid Entra ID P1 and P2 plans keep them for 30 days. Buying an upgrade later does not bring expired logs back.
- **Check from December 18 onward.** Entra log downloads use UTC, which is 11 hours behind Australian Eastern Daylight Time.
- **Review accounts, roles, and apps.** Include deleted users, guests, new role assignments, app secrets, and consent grants.
- **Check administrators' sign-in methods** for unknown phones, passkeys, or Temporary Access Passes.
- **Check Azure separately.** Partner rights on Azure subscriptions are not removed by ending GDAP. The company recommends replacing its Owner role with Reader and Support Request Contributor.
- **If something is found,** keep the evidence, disable the account or app rather than deleting it, revoke sessions, and rotate exposed secrets.

**For any organization that relies on a provider** (general advice):

- List every partner with delegated rights and remove roles that are not in use.
- Prefer access that is approved for a task and expires.
- Turn off Temporary Access Passes if they are not needed. Otherwise limit them to one-time use and alert when one is created for an administrator.
- Send logs to longer-term storage so that a late notice from a supplier can still be investigated.

## Sources & References

- [Dicker Data: Cyber Security Incident Update](https://www.dickerdata.com.au/blog/cyber-security-incident-update) — Dicker Data, 2026-12-21
- [Dicker Data: Check your Microsoft tenancy](https://www.dickerdata.com.au/blog/check-your-microsoft-tenancy) — Dicker Data, 2026-12-22
- [Dicker Data: Key Updates to GDAP and Azure Permissions Following the Recent Security Incident](https://www.dickerdata.com.au/blog/key-updates-to-gdap-and-azure-permissions) — Dicker Data, 2026-12-24
- [Dicker Data New Zealand: Cyber Security Incident Update](https://www.dickerdata.co.nz/blog/cyber-security-incident-update) — Dicker Data New Zealand, 2026-12-21
- [Nous Group: Operational update: Cyber security](https://nousgroup.com/news-media/operational-update-cyber-security) — Nous Group, 2026-12-26
- [Queensland Government: Cyber response](https://www.cdsb.qld.gov.au/news/cyber-response) — Queensland Government, 2026-12-24
- [Microsoft: Configure a Temporary Access Pass in Microsoft Entra ID to register passwordless authentication methods](https://learn.microsoft.com/entra/identity/authentication/howto-authentication-temporary-access-pass) — Microsoft, 2026-03-04
- [ARN: Dicker Data's Microsoft CSP management environments breached](https://www.arnnet.com.au/article/4263580/dicker-datas-microsoft-csp-management-environments-breached.html) — ARN, 2026-12-21
- [BleepingComputer: Hackers breach Microsoft Cloud Partner environments at Dicker Data](https://www.bleepingcomputer.com/news/security/hackers-breach-microsoft-cloud-partner-environments-at-dicker-data/) — BleepingComputer, 2026-12-22
