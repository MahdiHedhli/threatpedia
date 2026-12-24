---
eventId: TP-2026-0335
title: art-template npm Package Browser-Bundle Compromise, May 2026
date: 2026-05-20
attackType: Supply Chain
severity: medium
sector: Software development / npm ecosystem
geography: Global
threatActor: Unknown
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: C
generatedBy: dangermouse-bot
generatedDate: 2026-06-08
generation:
  provider: openai
  model: gpt-5.3-spark
  tool: codex
  agent: dangermouse-bot
  promptProfile: threatpedia-danger-mouse
cves:
  - CVE-2024-23222
relatedSlugs: []
tags:
  - npm
  - supply-chain
  - art-template
  - browser-exploit
  - ios
  - safari
  - coruna
sources:
  - url: "https://safedep.io/art-template-npm-supply-chain-compromise/"
    publisher: "SafeDep"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://socket.dev/blog/coruna-respawned-compromised-art-template-npm-package"
    publisher: "Socket"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://github.com/aui/blog/issues/3"
    publisher: "aui"
    publisherType: community
    reliability: R2
    publicationDate: "2026-05-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://registry.npmjs.org/art-template"
    publisher: "npm"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://osv.dev/vulnerability/MAL-2026-4200"
    publisher: "OSV"
    publisherType: community
    reliability: R2
    publicationDate: "2026-07-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/coruna-powerful-ios-exploit-kit"
    publisher: "Google Threat Intelligence Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-03"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1195.001
    techniqueName: "Compromise Software Dependencies and Development Tools"
    tactic: Initial Access
    attack-version: "v19"
    confidence: confirmed
    evidence: "SafeDep and Socket found remote-script loaders added to the browser bundle, lib/template-web.js, in malicious art-template releases on npm."
  - techniqueId: T1189
    techniqueName: "Drive-by Compromise"
    tactic: Initial Access
    attack-version: "v19"
    confidence: probable
    evidence: "SafeDep and Socket describe hidden iframes that led iPhone Safari visitors from sites using the bundle to browser exploit code. No infected visitor has been publicly confirmed."
---

## Summary

`art-template` is a JavaScript template engine distributed through npm. SafeDep puts its use at about 33,600 downloads a week. Its original author sold the project in late 2024, and the new controllers later published malicious versions. On May 20, 2026, SafeDep and Socket reported that versions 4.13.5 and 4.13.6 made web pages load a remote script, which led iPhone users to browser exploit code. Version 4.13.3, from March 2025, had already carried a hidden loader. A fourth malicious version, 4.13.7, followed on June 27.

Only the browser bundle, `lib/template-web.js`, was altered. The people at risk were visitors to websites that served it, not the developers who installed the package.

Both companies link the May code to Coruna, an iOS exploit kit that Google described in March 2026. It covers iOS 13.0 through 17.2.1. No affected visitor has been publicly confirmed. Version 4.13.2, from 2018, is the last release that SafeDep recommends.

## Technical Analysis

**Malicious versions**

| Version | Published on npm | Browser bundle |
|---|---|---|
| 4.13.3 | 2025-03-12 | Encoded loader for a script on `git.youzzjizz[.]com` |
| 4.13.4 | 2025-03-14 | No injection found by SafeDep |
| 4.13.5 | 2026-05-19 | Plain-text loader for `v3.jiathis[.]com/code/jia.js` |
| 4.13.6 | 2026-05-20 | Plain-text loader for `v3.jiathis[.]com/code/art.js` |
| 4.13.7 | 2026-06-27 | Loader for `v3.jiathis[.]com` hidden inside a webpack module |

The package gained no install scripts, and its Node.js entry point does not use the altered file. SafeDep found that the remote server returned the script only when a request carried a `Referer` header, so a simple download test could come back empty.

**The May 2026 payload.** The script added Baidu Analytics tracking for all visitors. For iPhones it opened a hidden frame on `utaq.cfww[.]shop`, which loaded a heavily obfuscated program. That program fingerprinted the browser and sent the visitor's IP address and iOS version to `l1ewsu3yjkqeroy[.]xyz` every 10 seconds. Socket says it did nothing on Android, on other browsers, or on iOS 17.3 and later.

**How far the exploit was traced.** The two analyses differ. SafeDep says it retrieved and analyzed 14 further modules and that their structure matches Coruna. Socket assessed with high confidence that the code is Coruna or a close derivative, but said it had not confirmed the later modules or the exploit chain itself.

Google counts 23 exploits in five chains in Coruna. The newest chain relies on CVE-2024-23222, a WebKit flaw that Apple fixed in iOS 17.3 in January 2024.

## Attack Chain

### Stage 1: Control of the Project

The original author says a company registered in Malaysia offered to buy the project in November 2024. After a contract and payment, the author handed over the npm package and the GitHub repository.

### Stage 2: Malicious Releases

Accounts with no earlier history on the project published the altered versions listed above.

### Stage 3: Remote Script in Visitors' Browsers

Any website that served the altered bundle made its visitors' browsers fetch a script chosen by the attackers.

### Stage 4: iPhone Targeting

In May 2026, iPhone Safari users were passed through hidden frames to the exploit code.

## Impact Assessment

SafeDep says it cannot tell whether any visitor was harmed by the exploit kit or by later redirects. No source gives a number of affected websites or devices.

Google says the version of Coruna used by a group it calls UNC6691 steals financial information, including cryptocurrency wallet data. That describes the kit in other campaigns. It has not been shown to have happened here.

By July 3, SafeDep found that the exploit servers no longer resolved. The script address used by the package instead sent visitors to a gambling and adult site. The operators could therefore change what the package delivered without a new release.

## Attribution

No one has been publicly identified as responsible. SafeDep calls the purchase acquisition fraud. The OSV database describes an account takeover instead, which does not match the author's account of a sale. The author also says that the new maintainers called the code in 4.13.3 simple statistics and "not a virus," and later deleted discussions of the matter.

SafeDep says the infrastructure is consistent with UNC6691, which Google describes as a financially motivated actor operating from China. Socket says that link needs more analysis. Google has seen Coruna used by several unrelated groups, so the kit alone does not identify who was behind this.

## Timeline

### 2018-11-13 — Last Recommended Version

The original author publishes 4.13.2.

### 2024-11-17 — Offer to Buy the Project

The author receives the acquisition proposal. Control of the project passes to the buyer afterward.

### 2025-03-12 — First Malicious Version

Version 4.13.3 is published. Version 4.13.4, without the injected code, follows on March 14.

### 2026-05-19 to 2026-05-20 — New Malicious Versions and Disclosure

Versions 4.13.5 and 4.13.6 are published. SafeDep and Socket publish their analyses on May 20.

### 2026-06-27 — Version 4.13.7

Another malicious version is published from a new npm account.

### 2026-07-03 — Update on the Infrastructure

SafeDep reports 4.13.7, the loss of the exploit servers, and the redirect to a gambling and adult site.

### 2026-12-24 — State of the npm Registry

The registry no longer offers 4.13.5, 4.13.6, or 4.13.7. It still offers 4.13.3 with no deprecation warning, and 4.13.4 is the default version.

## Remediation & Mitigation

- Pin `art-template` to 4.13.2, as SafeDep advises, or replace it. Do not accept updates automatically: the default version on npm still comes from the accounts that published the malicious ones.
- Find out whether 4.13.3, 4.13.5, 4.13.6, or 4.13.7 ever reached production. Check lockfiles, built JavaScript files, private mirrors, and content delivery caches.
- Search built files and caches for `v3.jiathis[.]com`, which 4.13.5 and 4.13.6 carry as plain text. Versions 4.13.3 and 4.13.7 encode the address, so a text search will miss them: compare `lib/template-web.js` with the copy in 4.13.2.
- Search web and DNS logs for `v3.jiathis[.]com`, `git.youzzjizz[.]com`, `utaq.cfww[.]shop`, `l1ewsu3yjkqeroy[.]xyz`, and `test.airsplu[.]cn`, the redirect site SafeDep saw in July.
- Remove old JiaThis share buttons as well. JiaThis was a legitimate Chinese sharing service, and SafeDep says the domain has changed hands since its registration lapsed around April 2025. A match may come from such a button and not from `art-template`, but the script it loads is no longer the original one.
- If an altered bundle was served, rebuild from a clean version, clear the caches, and work out which visitors could have received it.
- Do not rely only on scanners that use OSV. Its record lists all four malicious versions but also carries a withdrawn date of May 26, 2026.
- Keep iPhones on the current iOS version. Google recommends Lockdown Mode for devices that cannot be updated.

Correction, 2026-12-24: this page previously listed affected versions only through 4.13.6 and described the releases as unauthorized. Version 4.13.7 is also malicious, and the releases came from the project's new owners after a sale.

## Sources & References

- [SafeDep: art-template npm Hijack Delivers iOS Browser Exploit Kit](https://safedep.io/art-template-npm-supply-chain-compromise/) — SafeDep, 2026-05-20
- [Socket: Coruna Respawned: Compromised art-template npm Package Leads to iOS Browser Exploit Kit](https://socket.dev/blog/coruna-respawned-compromised-art-template-npm-package) — Socket, 2026-05-20
- [aui: The Takeover and Suspect Supply Chain Attack of art-template: A Detailed Account](https://github.com/aui/blog/issues/3) — aui, 2026-05-21
- [npm: Registry metadata for art-template](https://registry.npmjs.org/art-template) — npm, 2026-07-14
- [OSV: MAL-2026-4200: Malicious code in art-template (npm)](https://osv.dev/vulnerability/MAL-2026-4200) — OSV, 2026-07-14
- [Google Threat Intelligence Group: Coruna: The Mysterious Journey of a Powerful iOS Exploit Kit](https://cloud.google.com/blog/topics/threat-intelligence/coruna-powerful-ios-exploit-kit) — Google Threat Intelligence Group, 2026-03-03
