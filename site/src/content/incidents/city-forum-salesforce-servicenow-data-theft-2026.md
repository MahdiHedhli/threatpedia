---
eventId: "TP-2026-0457"
title: "City-Forum Guest-Access Data Theft From Salesforce and ServiceNow Portals"
date: 2026-08-12
attackType: "Data Theft / Misconfigured Guest Access"
severity: high
sector: "Multiple (Telecommunications, Finance, Technology, Public Administration)"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "shinyhunters"
tags:
  - "city-forum"
  - "salesforce"
  - "experience-cloud"
  - "servicenow"
  - "guest-access"
  - "misconfiguration"
  - "saas"
  - "data-theft"
sources:
  - url: "https://cert.europa.eu/publications/threat-intelligence/cb26-09/"
    publisher: "CERT-EU"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.reco.ai/blog/city-forum-campaign-salesforce-servicenow"
    publisher: "Reco"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-08-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.salesforce.com/blog/protecting-your-data-essential-actions-to-secure-experience-cloud-guest-user-access/"
    publisher: "Salesforce"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/city-forum-data-theft-attacks-target-salesforce-servicenow-portals"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/stealthy-city-forum-attacks-target-salesforce-and-servicenow-with-custom-toolset/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://darkreading.com/cyberattacks-data-breaches/long-running-data-theft-campaign-salesforce-servicenow"
    publisher: "Dark Reading"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.salesforceben.com/data-theft-campaign-targets-salesforce-and-servicenow-with-560k-attacks/"
    publisher: "Salesforce Ben"
    publisherType: media
    reliability: R3
    publicationDate: "2026-08-13"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1595"
    techniqueName: "Active Scanning"
    tactic: "Reconnaissance"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CERT-EU and Reco describe systematic enumeration of publicly exposed Salesforce Experience Cloud and ServiceNow Service Portal instances."
  - techniqueId: "T1213.004"
    techniqueName: "Customer Relationship Management Software"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Reco reports that records were pulled from Salesforce Experience Cloud sites through guest users with excessive permissions."
  - techniqueId: "T1119"
    techniqueName: "Automated Collection"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "Reco attributes the traffic to a custom tool and says one target's logs held more than 560,000 events from the server."
---

## Summary

City-Forum is the name the security company Reco gave to a data theft operation against customer portals built on Salesforce Experience Cloud and ServiceNow Service Portal. Reco published its findings on August 12, 2026. The operator queries portals as an anonymous guest and collects whatever the portal's owner has left readable to visitors who are not signed in.

Reco says the cause is guest permissions that are too broad, not a flaw in either platform. Salesforce said the attacks do not exploit a vulnerability in its product, and ServiceNow said its environment was not compromised.

CERT-EU, the cybersecurity service for European Union institutions, listed the activity in its August 2026 brief as an enumeration campaign by an unknown actor and cited Reco as its source. No organization has been publicly named as a victim in the sources reviewed, and no total for affected organizations or stolen records has been published.

## Technical Analysis

**Infrastructure.** Reco traced the activity to one server hosted by the provider Contabo. The domain that gave the campaign its name has pointed to that server since at least March 12, 2025, according to passive DNS records. That date shows how long the infrastructure has existed. Reco says it cannot tell when the scanning began. It also lists a second Contabo address as associated with the campaign but does not say how it was used.

**Salesforce.** Most of the traffic Reco saw went to Aura, the framework behind many Experience Cloud sites. The tool listed the objects a guest user could reach and then requested their records. A smaller share went to the programming interface used by the newer Lightning Web Runtime sites. The tool also checked whether a site let visitors register themselves, which could turn a guest into a signed-in user.

**ServiceNow.** The same server repeatedly called the search function that is built into Service Portal. BleepingComputer reported that requests in one ServiceNow environment grew from tens to hundreds a day. Request bodies are not logged there, so the logs show that searches were made and whether they returned content, but not the search terms.

**Tooling.** Reco believes that a single custom program, written in Go, was used against both platforms. It distinguishes this from the modified open-source scanner used in an earlier wave against Experience Cloud, which Salesforce warned about in March 2026.

**Scope of access.** Reco told BleepingComputer that it had seen only guest activity and never a signed-in user, although it could not rule that out.

## Attack Chain

### Stage 1: Finding Portals

The operator looks for Salesforce and ServiceNow portals that are reachable from the internet.

### Stage 2: Testing Guest Access

Automated requests show which objects, records, and search sources a visitor can read without signing in.

### Stage 3: Bulk Collection

Records that the guest identity can read are retrieved in volume.

## Impact Assessment

**Targets.** Reco observed activity against telecommunications companies, banks and financial firms, enterprise software vendors, and public-sector portals. Dark Reading, citing Reco, places the targets in North America, Europe, and Asia.

**The 560,000 figure.** Reco counted more than 560,000 logged events from the server against its busiest target. This is a count of requests at one organization. It is not a number of victims, breaches, or records, although some coverage presented it that way.

**Data.** Reco has not published a list of what was taken. Exposure depends on each portal's settings. Its researcher told Dark Reading that data at risk on Salesforce could include accounts, contacts, leads, user records, and files, while ServiceNow exposure mainly involved knowledge articles and catalogs. The researcher also cautioned that finding an indicator in the logs does not prove that sensitive data was stolen.

**Follow-on risk.** In its March guidance on the earlier wave, Salesforce said harvested names and phone numbers may be used for voice phishing and other social engineering.

**Current state.** Reco described the activity as ongoing and increasing in August. Searches on December 25, 2026, found no later count, named victim, or report that it had stopped.

## Attribution

The operator is unidentified. Reco says it does not know who is responsible and is not ruling anyone in or out. CERT-EU also calls the actor unknown.

Reco notes a resemblance to the earlier Experience Cloud campaign it associates with ShinyHunters. It found different tooling, however, and does not connect the two. The findings about the infrastructure and the tool rest on Reco's research alone. No source reviewed reports independent confirmation.

## Timeline

### 2025-03-12 — Domain Points to the Server

This is the earliest date Reco gives for the campaign's domain resolving to the scanning server.

### 2026-03-07 — Salesforce Warns About Guest Access

Salesforce publishes guidance on a separate wave of scanning against Experience Cloud sites.

### 2026-08-12 — Reco Discloses the Campaign

Reco publishes its analysis and indicators.

### 2026-08-13 — Salesforce Comment Reported

Salesforce Ben reports that Salesforce knows of the research and says no vulnerability in its product was exploited.

### 2026-08-14 — ServiceNow Comment Reported

ServiceNow tells BleepingComputer that its environment was not compromised.

### 2026-09-03 — CERT-EU Brief

CERT-EU includes the campaign in its review of August events.

## Remediation & Mitigation

There is no patch to install. Portal owners need to reduce what a guest can read.

**Salesforce Experience Cloud.** These steps come from guidance by Salesforce and Reco:

1. Remove every object and field permission from the guest user profile that the public site does not need.
2. Set the external default for all objects to Private, and review the sharing rules that apply to guests.
3. Turn off guest access to public APIs in the site settings, and clear the "API Enabled" permission in the guest profile.
4. Disable self-registration unless it is required.
5. Stop guests from listing other site members and internal users.

**ServiceNow Service Portal.** Reco recommends the following:

1. List the search sources attached to each public portal and detach the ones it does not need.
2. Confirm that scripted search sources check for a signed-in user and enforce access rules.
3. Review knowledge bases that any user can read.
4. Require sign-in on portals that do not need anonymous search.

**Detection.** Salesforce customers with Event Monitoring can review Aura and site logs for guest traffic from the indicators below and for unusual request volumes. ServiceNow customers can check transaction logs for heavy portal searches made by the guest account. If records were exposed, establish what the guest identity could read at the time, because log volume alone does not show it.

**Published indicators.** Reco lists the following. The user agent is the default for programs written in Go and is common in legitimate traffic, so it is weak evidence by itself.

- IP addresses: 158.220.87[.]79 and 195.26.249[.]231
- Domain: city-forum[.]com and its www, server, and mail subdomains
- User agent: Go-http-client/1.1

## Sources & References

- [CERT-EU: Cyber Brief 26-09 - August 2026](https://cert.europa.eu/publications/threat-intelligence/cb26-09/) — CERT-EU, 2026-09-03
- [Reco: The "City-Forum" Campaign - An advanced attacker is targeting Salesforce and ServiceNow instances worldwide](https://www.reco.ai/blog/city-forum-campaign-salesforce-servicenow) — Reco, 2026-08-12
- [Salesforce: Protecting Your Data: Essential Actions to Secure Experience Cloud Guest User Access](https://www.salesforce.com/blog/protecting-your-data-essential-actions-to-secure-experience-cloud-guest-user-access/) — Salesforce, 2026-03-07
- [BleepingComputer: "City-Forum" data-theft attacks target Salesforce, ServiceNow portals](https://bleepingcomputer.com/news/security/city-forum-data-theft-attacks-target-salesforce-servicenow-portals) — BleepingComputer, 2026-08-12
- [SecurityWeek: Stealthy 'City-Forum' Attacks Target Salesforce and ServiceNow With Custom Toolset](https://www.securityweek.com/stealthy-city-forum-attacks-target-salesforce-and-servicenow-with-custom-toolset/) — SecurityWeek, 2026-08-12
- [Dark Reading: Long-running Data Theft Campaign Targeting Salesforce, ServiceNow](https://darkreading.com/cyberattacks-data-breaches/long-running-data-theft-campaign-salesforce-servicenow) — Dark Reading, 2026-08-12
- [Salesforce Ben: Data Theft Campaign Targets Salesforce and ServiceNow With 560K+ Attacks](https://www.salesforceben.com/data-theft-campaign-targets-salesforce-and-servicenow-with-560k-attacks/) — Salesforce Ben, 2026-08-13
