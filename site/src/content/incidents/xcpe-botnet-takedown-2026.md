---
eventId: "TP-2026-0484"
title: "XCPE Botnet of Android TV Boxes Disrupted by Google and Partners"
date: 2026-11-02
attackType: "Botnet"
severity: high
sector: "Consumer devices / Proxy services"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "netnut-popa-botnet-takedown-2026"
  - "dutch-police-ncsc-disrupts-proxylib-linked-botnet-2026"
tags:
  - "xcpe"
  - "android-tv"
  - "set-top-box"
  - "botnet"
  - "takedown"
  - "supply-chain"
  - "firmware-backdoor"
  - "residential-proxy"
  - "ad-fraud"
sources:
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/shutting-the-door-on-the-xcpe-botnet"
    publisher: "Google Threat Intelligence Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.npa.go.jp/news/release/2026/20261104001.html"
    publisher: "National Police Agency of Japan"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.npa.go.jp/news/release/2026/202261104news.pdf"
    publisher: "National Police Agency of Japan"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://newsroom.trendmicro.com/2026-11-02-Industry-Takedown-of-Botnet-Hidden-in-More-Than-1-3-Million-TV-Set-Top-Boxes-across-200-Countries"
    publisher: "Trend Micro"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.trendaisecurity.com/en-us/resources-insights/trendai-security-blog/trendaitm-research-helps-disrupt-android-tv-botnet-of-more-than-13-million-pre-infected-devices"
    publisher: "TrendAI Research"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://synthient.com/blog/the-internals-of-a-badbox-operation"
    publisher: "Synthient"
    publisherType: research
    reliability: R2
    publicationDate: "2026-11-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://krebsonsecurity.com/2026/11/tech-firms-dismantle-botnet-that-turned-1-3m-tv-boxes-into-proxies/"
    publisher: "KrebsOnSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/google-dismantles-botnet-hidden-android-tv-boxes"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.androidpure.com/mecool-firmware-update-backdoor/"
    publisher: "AndroidPure"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-12"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1195.003"
    techniqueName: "Compromise Hardware Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "Google and TrendAI say the backdoor was built into the firmware of many device models before the devices were sold."
  - techniqueId: "T1071.005"
    techniqueName: "Publish/Subscribe Protocols"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google says infected devices took commands from a single MQTT broker."
  - techniqueId: "T1105"
    techniqueName: "Ingress Tool Transfer"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google says the backdoor could silently download files to a device and run them."
  - techniqueId: "T1685"
    techniqueName: "Disable or Modify Tools"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google says the malware changed a device setting to switch off Google Play Protect checks; TrendAI saw a script doing this on many devices."
  - techniqueId: "T1113"
    techniqueName: "Screen Capture"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google says it observed the operators taking live screenshots on infected devices."
  - techniqueId: "T1496.002"
    techniqueName: "Bandwidth Hijacking"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google and TrendAI say infected devices ran residential proxy modules that relayed other parties' traffic without the owner's consent."
---

## Summary

On November 2, 2026, Google said that it and several partners had dismantled XCPE, a botnet of more than 1.3 million devices, most of them Android TV set-top boxes. The controlling software was not something owners had installed. According to Google, it was built into the firmware, the permanent software a device ships with.

Google blames the manufacturer. It says with high confidence that Videostrong Technology Co., a Chinese company that makes Android devices for other brands, deliberately developed and ran the backdoor to make money, partly by selling access to criminal partners. Synthient, a firm that tracks proxy networks, reached the same conclusion. Videostrong did not respond to The Record's requests for comment, and no public answer from the company was found in searches up to December 25, 2026.

Google used legal action to take down the domains and servers behind the botnet, and banned Videostrong from making certified Android devices. Japan's National Police Agency confirmed that Japanese police had worked with Google on the case. The operation cut the devices off from their controllers. It did not remove the software from people's homes.

## Technical Analysis

**The backdoor.** Google describes a program called `x.cpe`, or `com.oemservice` in some builds, that sits in the system partition and runs with system-level rights. A user cannot remove it: if the active copy is uninstalled, it comes back at the next restart. It can download and run files without asking, and it turns off Google Play Protect, Android's built-in malware check.

**Remote control.** Infected devices registered with a web server and then took orders through MQTT, a messaging protocol common in smart-home equipment. Google says all the samples it analyzed used one broker. It observed the operators taking screenshots, injecting keystrokes, running shell commands, and collecting account and device information.

**Modules for making money.** A second component, `com.abc.nexus`, loaded add-ons from different suppliers:

- **Residential proxies**, which sell strangers access to a household's internet connection. One device could carry as many as three of these.
- **Ad fraud**, which registers false advertising views in the background.
- **Further backdoors**, two of which Google had previously connected to the BadBox operation.

**Passing certification.** Some affected devices were certified by Google. The company says Videostrong hid the behavior and loaded malicious code only after a device's first start, which exploited a gap in Google's tests. Google says it has since changed its review process.

**Later versions.** Google dates the modular design to late 2024. From August 2026, new installer packages disguised as Android system apps began replacing `com.abc.nexus` across the botnet.

## Attack Chain

### Stage 1: Preinstalled backdoor

According to Google, the device is sold with the backdoor already in its firmware.

### Stage 2: Registration

On connecting to the internet, it sends hardware details to a control server and receives its settings.

### Stage 3: Module delivery

The operators silently install proxy, ad fraud, or additional backdoor modules. TrendAI estimated from download counts that silent install commands had reached more than 187,000 devices.

### Stage 4: Sale and use

Other parties' traffic is sent through the owner's connection, and the device generates false advertising activity.

### Stage 5: Disruption

Google and its partners take down the XCPE control domains, along with domains used by more than a dozen malware families delivered through it.

## Impact Assessment

**Size.** The published counts use different methods:

| Figure | What it measures | Source |
|---|---|---|
| More than 1.3 million | Infected set-top boxes, joint estimate | Google and partners |
| 1,472,554 | Infected devices across 206 models, seen June to October 2026 | TrendAI |
| About 500,000 | Devices online on a given day | Synthient |
| At least 10 million | Additional devices, infected by other routes, that lost contact with the partners' control domains | Google's estimate |

The last figure should not be added to the size of XCPE. Google says the partners behind the modules also spread them in other ways.

**Where.** TrendAI saw devices in more than 170 countries, while the joint announcement says more than 200. Malaysia, Brazil, Iraq, Mexico, and Taiwan had the most in TrendAI's data. It counted roughly 26,000 to 42,000 each in the United States, Germany, the United Kingdom, Australia, and Canada.

**What kind.** Google also found the software on telehealth devices, karaoke machines, and digital signs. Synthient identified it on the MECOOL KM9PRO Max, a TV box it had bought for testing.

**Fraud.** Japan's police said their part of the case began with an investigation into unauthorized online banking transfers, during which officers found internet-connected devices carrying malicious apps.

## Attribution

**The case against Videostrong.** Google says it does not believe the backdoor was the work of a single insider or an accident. Synthient bases its assessment on shared hosting between a Videostrong domain and the control panel, a device declaration found on a control server, and company email addresses in the signed files. TrendAI describes the maker as a Shenzhen-based manufacturer but does not name it, and the Japanese police release names no manufacturer. The allegation therefore rests on the findings of two private companies. No criminal charge, court ruling, or named court was found in the sources reviewed.

**Module suppliers.** Google's report links individual modules to commercial proxy operators, among them Honeygain, NetNut, and IPCola. That does not show that each supplier knew how its code was distributed. Oxylabs, which Google names as Honeygain's owner, told KrebsOnSecurity that it had no record of Videostrong, that an app developer had faked the signals showing user consent, and that it had suspended the supplier concerned. [NetNut's network was the target of an earlier operation](/incidents/netnut-popa-botnet-takedown-2026/) in July 2026.

**Relation to BadBox.** Synthient's report treats this as a BadBox operation. Google notes shared modules and says Videostrong may have changed its design in response to action against BadBox, but it tracks XCPE as a separate botnet.

## Timeline

### 2024 (late) — Modular design

Google's earliest date for the three-stage version of the malware.

### 2025-09 — Japanese banking fraud case

Police in Fukuoka find internet-connected devices with malicious apps while investigating unauthorized transfers. A national cyber unit analyzes the apps and passes its findings to Google.

### 2026-03 — Police and Google share information

Japanese police and Google begin working together on residential proxies.

### 2026-08 — New installers

Google sees replacement packages being pushed to the botnet.

### 2026-10 (late) — Infrastructure taken down

Google's November 2 post says the dismantling took place the previous week. No exact day has been published.

### 2026-11-02 — Public announcement

Google, Trend Micro, Synthient, and others publish their findings.

### 2026-11-04 — Japanese police statement

The National Police Agency describes its role and says Google's legal action took place in the United States.

### 2026-11-20 — MECOOL firmware notice

MECOOL posts a firmware announcement. AndroidPure reports that it covers six models, including the KM9PRO Max, and does not say whether the backdoor is removed. No independent test confirming removal was found.

## Remediation & Mitigation

**For owners.**

- Unplug a suspect box from the network. Deleting an app or resetting the device does not help if the firmware contains the backdoor.
- Synthient advises permanently disposing of affected devices. A manufacturer's update should not be assumed to clean them until someone independent has checked.
- Look for unfamiliar smart devices on the home network, and change the Wi-Fi password after removing an infected one.
- Buy streaming devices from established makers. A certification mark was not enough in this case.
- Google recommends avoiding apps that pay for "unused bandwidth."

**For organizations.**

- Find Android TV boxes, digital signs, and similar devices on company networks, and keep them on a separate segment with limited internet access.
- Check DNS and firewall records against the indicators below. Google and TrendAI have published fuller lists.
- Do not treat a home IP address as proof of a genuine customer. TrendAI recommends combining network fingerprints with behavioral signals.
- Retailers and distributors should ask manufacturers for independent security audits, as Google suggests.

**Selected network indicators from Google's report:** `anyevonline[.]com`, `szbboys[.]com`, `mqtt.szbboys[.]com`, `219.134.163[.]210`, and `219.134.163[.]211`. Continued attempts to reach them point to a device that still carries the backdoor.

## Sources & References

- [Google Threat Intelligence Group: Shutting the Door on the XCPE Botnet](https://cloud.google.com/blog/topics/threat-intelligence/shutting-the-door-on-the-xcpe-botnet) — Google Threat Intelligence Group, 2026-11-02
- [National Police Agency of Japan: Google社と連携した犯罪インフラのテイクダウンについて](https://www.npa.go.jp/news/release/2026/20261104001.html) — National Police Agency of Japan, 2026-11-04
- [National Police Agency of Japan: Google社と連携した犯罪インフラのテイクダウンについて (press release, PDF)](https://www.npa.go.jp/news/release/2026/202261104news.pdf) — National Police Agency of Japan, 2026-11-04
- [Trend Micro: Industry Takedown of Botnet Hidden in More Than 1.3 Million TV Set-Top Boxes across 200 Countries](https://newsroom.trendmicro.com/2026-11-02-Industry-Takedown-of-Botnet-Hidden-in-More-Than-1-3-Million-TV-Set-Top-Boxes-across-200-Countries) — Trend Micro, 2026-11-02
- [TrendAI Research: TrendAI Research Helps Disrupt Botnet of More Than 1.3 Million Pre-Infected Set-Top Boxes](https://www.trendaisecurity.com/en-us/resources-insights/trendai-security-blog/trendaitm-research-helps-disrupt-android-tv-botnet-of-more-than-13-million-pre-infected-devices) — TrendAI Research, 2026-11-02
- [Synthient: The Internals of a Badbox Operation](https://synthient.com/blog/the-internals-of-a-badbox-operation) — Synthient, 2026-11-02
- [KrebsOnSecurity: Tech Firms Dismantle Botnet That Turned 1.3M TV Boxes Into Proxies](https://krebsonsecurity.com/2026/11/tech-firms-dismantle-botnet-that-turned-1-3m-tv-boxes-into-proxies/) — KrebsOnSecurity, 2026-11-02
- [The Record: Google dismantles massive botnet hidden in Android TV boxes](https://therecord.media/google-dismantles-botnet-hidden-android-tv-boxes) — The Record, 2026-11-03
- [AndroidPure: MECOOL Pushes Firmware Fix for Backdoored TV Boxes](https://www.androidpure.com/mecool-firmware-update-backdoor/) — AndroidPure, 2026-12-12
