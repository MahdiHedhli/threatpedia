---
eventId: TP-2026-0308
title: "FunnelKit Funnel Builder Exploitation Injecting WooCommerce Checkout Skimmers (May 2026)"
date: 2026-05-14
attackType: web-skimming
severity: high
sector: E-commerce / WordPress and WooCommerce
geography: Global
threatActor: Unknown
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: C
generatedBy: dangermouse-bot
generatedDate: 2026-05-28
generation:
  provider: OpenAI
  model: gpt-5
  tool: codex
  agent: dangermouse-bot
  promptProfile: dangermouse-event-p1
cves:
  - "CVE-2026-47100"
relatedSlugs: []
tags:
  - funnelkit
  - funnel-builder
  - woocommerce
  - wordpress
  - web-skimming
  - magecart
sources:
  - url: "https://sansec.io/research/funnelkit-woocommerce-vulnerability-exploited"
    publisher: "Sansec"
    publisherType: research
    reliability: R1
    publicationDate: "2026-05-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-47100"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/05/funnel-builder-flaw-under-active.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://wpscan.com/plugin/funnel-builder/"
    publisher: "WPScan"
    publisherType: research
    reliability: R2
    publicationDate: "2026-12-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-107746"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://wordpress.org/plugins/funnel-builder/"
    publisher: "WordPress.org"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-19"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Sansec says attackers used a public checkout address in the plugin, without signing in, to change its global settings."
  - techniqueId: "T1059.007"
    techniqueName: "JavaScript"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Sansec found that the injected JavaScript ran on every Funnel Builder checkout page."
  - techniqueId: "T1071.001"
    techniqueName: "Web Protocols"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Sansec found that the injected loader opened a WebSocket connection to an attacker server, which delivered the skimmer."
atlasMappings: []
framework-mappings: []
---

## Summary

Funnel Builder by FunnelKit is a WordPress plugin that adds custom checkout pages to WooCommerce stores. In May 2026, attackers used a flaw in it to add code to checkout pages that steals shoppers' payment card details. Security company Sansec reported the attacks on May 14 and put the number of stores using the plugin at more than 40,000.

The flaw, CVE-2026-47100, affects versions before 3.15.0.3 and can be used without an account. FunnelKit says it released the fix within 36 hours of the first report and had it installed automatically on many sites. It says it found signs of compromise on three of more than 1,300 sites it monitored.

**Version 3.15.0.3 is no longer enough.** WPScan lists five more flaws, fixed in later versions, that can be used without signing in. The latest were fixed in 3.20.0. The current version on December 21, 2026 was 3.20.0.1.

## Technical Analysis

The plugin has a public address that handles checkout requests. In older versions, a visitor could tell it which internal function to run, and it did not check whether the visitor was allowed to do so. One of those functions writes to the plugin's global settings.

Attackers used this to change the "External Scripts" setting. Anything placed there is added to every checkout page that the plugin creates.

The added code looked like Google Tag Manager, a common marketing tool, and sat next to the store's real tags. It loaded a second script, which opened a live connection to the attackers' server. The server then sent a card skimmer built for that store.

The National Vulnerability Database (NVD) lists the flaw as missing authorization, with scores of 8.7 under CVSS 4.0 and 7.5 under CVSS 3.1. Both are High. As of its last change on July 24, 2026, the record showed no entry in CISA's Known Exploited Vulnerabilities catalog.

## Attack Chain

### Stage 1: Change the Plugin's Settings

The attacker sends a request to the store's public checkout address. No account is needed.

### Stage 2: Load the Skimmer

When a shopper opens the checkout, the added code contacts the attackers' server and receives the skimmer.

### Stage 3: Steal Payment Details

The skimmer copies card numbers, security codes, billing addresses, and other details that the shopper types in.

## Impact Assessment

The theft happens in the shopper's browser, so the store and the payment company may see nothing unusual.

The real number of affected stores and shoppers is not known. The figure of 40,000 is the number of stores that use the plugin, not the number attacked. FunnelKit's figure of three covers only the sites it monitored over nine days. On May 31, The Hacker News added to its report that the flaw was no longer being actively exploited.

## Attribution

No one has been identified. Neither Sansec nor FunnelKit named a group.

## Timeline

### 2026-05-14 — Attacks Reported

Sansec publishes its findings. By then, version 3.15.0.3 is available.

### 2026-05-19 — CVE Published

NVD publishes CVE-2026-47100.

### 2026-05-31 — FunnelKit's Account Added

The Hacker News updates its report with FunnelKit's statement and its figures.

### 2026-10-15 — Order Data Flaw

CVE-2026-107746 becomes public. In versions through 3.16.0.6, it can expose customers' billing details on stores that use certain thank-you page elements.

### 2026-12-12 — Further Flaw Fixed in 3.20.0

WPScan lists a flaw that lets visitors run WordPress shortcodes without signing in, and on December 15 a smaller data exposure. Both are fixed in 3.20.0.

## Remediation & Mitigation

- Update to the newest version, 3.20.0.1 or later. This page recommended 3.15.0.3 until 2026-12-24.
- Open Settings > Checkout > External Scripts and remove any script that you did not add. Updating closes the flaw but may not remove code that is already there.
- Compare every Google Tag Manager entry with your own account ID. The malicious code was made to look like one.
- Search the site and its database for `analytics-reports[.]com` and `protect-wss[.]com`, the two addresses that Sansec published.
- If you find malicious code, keep a copy as evidence and scan the whole site for other changes. Work out when the code was added, then tell your payment provider, because cards used since that date may be stolen.

The link to a WPScan entry was removed on 2026-12-24, because that entry describes a different and older flaw, CVE-2025-2203.

## Sources & References

- [Sansec: Critical FunnelKit vulnerability threatens 40,000+ WooCommerce checkouts](https://sansec.io/research/funnelkit-woocommerce-vulnerability-exploited) — Sansec, 2026-05-14
- [National Vulnerability Database: CVE-2026-47100 Detail](https://nvd.nist.gov/vuln/detail/CVE-2026-47100) — National Vulnerability Database, 2026-07-24
- [The Hacker News: Funnel Builder Flaw Under Active Exploitation Enables WooCommerce Checkout Skimming](https://thehackernews.com/2026/05/funnel-builder-flaw-under-active.html) — The Hacker News, 2026-05-16
- [WPScan: FunnelKit plugin vulnerabilities](https://wpscan.com/plugin/funnel-builder/) — WPScan, 2026-12-15
- [National Vulnerability Database: CVE-2026-107746 Detail](https://nvd.nist.gov/vuln/detail/CVE-2026-107746) — National Vulnerability Database, 2026-10-16
- [WordPress.org: FunnelKit: Funnel Builder plugin page](https://wordpress.org/plugins/funnel-builder/) — WordPress.org, 2026-12-19
