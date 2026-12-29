---
eventId: "TP-2026-0396"
title: "PHP2Shell Attacks on Check Point Gateways and VMware ESXi Wiper, 2026"
date: 2026-10-30
attackType: "Wiper"
severity: critical
sector: "Multiple Sectors"
geography: "Israel and multiple other countries"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-24
cves:
  - "CVE-2026-109618"
  - "CVE-2026-109619"
  - "CVE-2026-123039"
relatedSlugs:
  - "php-php2shell-cve-2026-109618"
  - "check-point-security-gateway-cve-2026-50751"
  - "armory-castle"
tags:
  - "check-point"
  - "php2shell"
  - "gaia-os"
  - "cve-2026-123039"
  - "wiper"
  - "destroy-v6"
  - "vmware-esxi"
  - "tsga"
  - "tsproxy"
  - "philikit"
  - "edge-device"
  - "israel"
sources:
  - url: "https://research.checkpoint.com/2026/php2shell-exploitation-on-check-point-gateway/"
    publisher: "Check Point Research"
    publisherType: research
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.checkpoint.com/security/security-advisory-active-exploitation-of-php2shell-and-local-privilege-escalation/"
    publisher: "Check Point"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://support.checkpoint.com/results/sk/sk1000362"
    publisher: "Check Point"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://support.checkpoint.com/results/sk/sk1000302"
    publisher: "Check Point"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-123039"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://fieldeffect.com/blog/check-point-gateway-vulnerabilities-chained-in-attacks"
    publisher: "Field Effect"
    publisherType: research
    reliability: R2
    publicationDate: "2026-11-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/check-point-gateways-hacked-via-php2shell-to-deploy-vmware-esxi-wiper/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/11/hackers-exploit-php2shell-flaws-in.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cybersecuritydive.com/news/php2shell-exploited-chained-attacks-check-point/874751/"
    publisher: "Cybersecurity Dive"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-16"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Check Point Research reports that the attackers used PHP2Shell against internet-facing Mobile Access portals on Check Point gateways."
  - techniqueId: "T1068"
    techniqueName: "Exploitation for Privilege Escalation"
    tactic: "Privilege Escalation"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The attackers used CVE-2026-123039 in the Gaia DynamicCLI service to move from the portal's service account to root."
  - techniqueId: "T1505.003"
    techniqueName: "Web Shell"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Several PHP web shells disguised as template files were placed in the portal's template directory."
  - techniqueId: "T1036.005"
    techniqueName: "Match Legitimate Resource Name or Location"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The TSGA backdoor ran under names such as CPconfigdaemon, which imitate a Check Point component."
  - techniqueId: "T1046"
    techniqueName: "Network Service Discovery"
    tactic: "Discovery"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The attackers ran the public gogo scanner to map internal hosts and services."
  - techniqueId: "T1021.004"
    techniqueName: "SSH"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Check Point Research says the attackers logged in to a VMware ESXi host over SSH with the vpxuser service account."
  - techniqueId: "T1485"
    techniqueName: "Data Destruction"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The destroy_v6 wiper overwrote files with zeros by default and deleted them recursively on an ESXi host."
---

## Summary

From 2026-10-30, attackers broke into unpatched Check Point security gateways through their Mobile Access portals. They used PHP2Shell, a pair of critical flaws in PHP ([CVE-2026-109618](/zero-days/php-php2shell-cve-2026-109618/) and CVE-2026-109619), then a previously undisclosed flaw in Check Point's Gaia operating system to gain root. In at least one intrusion they moved on to a VMware ESXi server and ran a wiper.

Check Point disclosed the attacks on 2026-11-12. It says a couple of dozen unpatched systems in a single region were compromised, and that a limited number of cases involved destruction. The first targets were Israeli organizations. A second round of attempts from 2026-11-02 reached organizations in many countries, but Check Point found no evidence of destructive activity in it.

A fix for PHP2Shell on the gateways was available from 2026-10-23, a week before the attacks. The Gaia flaw, CVE-2026-123039, had no public fix until November. Check Point linked the malware to a toolkit associated with a China-nexus group, but it did not reach a firm attribution.

## Technical Analysis

### Entry through PHP2Shell

PHP2Shell allows code execution without a login on products that embed a vulnerable PHP version. The attackers exploited the Mobile Access portal, a web page that gives remote users access to internal applications. In the case Check Point Research examined, the portal's web processes crashed hundreds of times, which it reads as repeated exploitation attempts.

Mobile Access was the route seen in these attacks, but Check Point lists other exposed features: remote access VPN with SSL Network Extender or SAML authentication, the Identity Awareness Captive Portal, the UserCheck Portal, and Zero Phishing. Management servers and the Gaia web portal are not affected by PHP2Shell.

### Root through CVE-2026-123039

The PHP flaws gave the attackers only the portal's service account. They then used CVE-2026-123039 in DynamicCLI, a Gaia service that runs as root. The service listened on a local socket that any process on the device could write to, and it did not check who was sending commands. The flaw scores 7.8 under CVSS 3.1 and cannot be exploited remotely without an existing foothold. Unlike PHP2Shell, it also affects management and log servers.

CISA added it to the Known Exploited Vulnerabilities (KEV) catalog on 2026-11-13 with a due date of 2026-11-16. BleepingComputer describes it as a zero-day.

### TSGA and TSProxy

With root access, the attackers planted web shells disguised as portal template files. They then installed TSGA, a backdoor that survives reboots and goes by names resembling a Check Point process. Check Point Research says TSGA can provide encrypted remote access, copy the appliance configuration, persist through backups and snapshots, and tamper with firewall logs. These are capabilities of the malware; the company does not report confirmed theft of data.

TSGA carries a library called TSProxy, which is injected into the appliance's own processes. It picks out specially marked attacker connections from ordinary traffic and can relay them into the internal network.

### The wiper

The wiper, `destroy_v6`, is a Linux program that takes a target directory and deletes everything below it, whatever the file type. By default it writes zeros over each file first, which hampers recovery. A fast mode skips that step, and the operator can exclude chosen directories. It leaves a file named `DREAM_ANNEXATION.txt` in each directory it processes. The note is political and rejects ransom negotiation.

## Attack Chain

### Stage 1: Exploit the Mobile Access portal

The attackers scanned for portals and used PHP2Shell to run code as the web service account.

### Stage 2: Become root

They sent commands to the unprotected DynamicCLI socket to gain root on the gateway.

### Stage 3: Establish persistence

They added PHP web shells to the portal's template directory, then installed TSGA and TSProxy.

### Stage 4: Map the internal network

They used the public scanner gogo to find internal hosts and services.

### Stage 5: Reach the virtualization layer

They logged in to an ESXi host over SSH as `vpxuser`, a service account that VMware vCenter uses to manage hosts. Check Point Research does not say how they obtained the access.

### Stage 6: Destroy data

They ran `destroy_v6` on the ESXi host. Check Point has described this full sequence for one investigated intrusion. It has not said that every victim went through all six stages.

## Impact Assessment

- **Compromised systems:** Check Point's count is a couple of dozen unpatched systems in a single region. It says it notified affected customers. It has not named the region or any victim.
- **Destruction:** It says destructive activity affected some Israeli organizations in the first wave, a limited number of cases overall. It gives no count of wiped servers and no estimate of downtime or recovery.
- **Second wave:** Media reports describe this wave as hitting companies in multiple countries. Check Point Research calls it a scanning wave of opportunistic access attempts, with some first-wave Israeli targets included. It does not say how many of those attempts succeeded.
- **Why the target matters:** A gateway sits between the internet and the internal network. Control of it gave the attackers a place to scan from, while an ESXi host concentrates many virtual servers on one machine.

These figures come from the vendor of the affected product. No independent victim count was found as of 2026-12-24.

## Attribution

No firm public attribution was found as of 2026-12-24. Check Point Research says it cannot assess the nature of the operation with high confidence, because the evidence points in different directions.

Evidence that suggests a China-nexus link:

- Check Point Research places TSGA and TSProxy in the PhiliKit malware family, based on shared code, configuration, and cryptographic material. PhiliKit was used against Ivanti VPN appliances, and ESET associated it with UNC5221, now also tracked as [ARMORY CASTLE](/threat-actors/armory-castle/).
- The attackers used LightNode servers, a hosting provider associated with China-nexus activity, and scanned mostly during hours that match a Chinese working day.

Evidence that does not fit:

- Data destruction and a focus on Israel are not typical of UNC5221.
- The note left by the wiper is in Hebrew and refers to the Israeli-Palestinian conflict.
- PhiliKit takes its name from the malware's internal name, "philistine", which Check Point Research also considers out of character.

Check Point Research considers several explanations plausible. The same actor may have run everything, it may have sold or passed on access to others, or the operation may have been a false flag. The destruction may also have been meant to hide other activity. Check Point's own advisory calls the destructive cases ideologically motivated, without naming anyone.

The note uses the name of Dream Security, an Israeli company that had recently published research on PHP2Shell attacks against Palo Alto Networks firewalls. Check Point Research says retaliation is possible but that the evidence does not establish a motive.

## Timeline

### 2026-10-21 — PHP2Shell patched in PHP

The PHP project released fixed versions. Check Point opened its own PHP2Shell advisory the same day.

### 2026-10-23 — Check Point hotfix available

Check Point dates its first gateway fix for PHP2Shell to this day. It later updated the packages for several versions, and it released the hotfix for R81.10, which is out of support, on 2026-10-29.

### 2026-10-26 — CISA lists the PHP flaws as exploited

Both PHP2Shell CVEs were added to the KEV catalog.

### 2026-10-30 — First wave

Exploitation of gateways at Israeli organizations began, with destructive activity against some of them.

### 2026-11-02 — Second wave

Broader scanning and access attempts reached organizations in multiple countries and sectors.

### 2026-11-04 — Last observed activity

Check Point says exploitation was active until this date.

### 2026-11-12 — Public disclosure

Check Point published its research, a security advisory, and details of CVE-2026-123039. Field Effect dates the fix for that flaw to the November Jumbo Hotfix of the same day.

### 2026-11-13 — CISA adds the Gaia flaw to KEV

Federal civilian agencies were given until 2026-11-16.

## Remediation & Mitigation

### Patch the gateways

The November Jumbo Hotfix contains fixes for both PHP2Shell and CVE-2026-123039. Check Point recommends it for all gateways and management servers, starting with gateways that have an internet-facing Mobile Access portal.

| Gaia version | First fixed Jumbo Hotfix |
|---|---|
| R82.20 | Take 14 |
| R82.10 | Take 52 |
| R82 | Take 132 |
| R81.20 | Take 174 |
| R81.10 and R81 | No fix listed for CVE-2026-123039; upgrade to a supported version |

- The October PHP2Shell hotfix does not close CVE-2026-123039.
- Spark firewalls are affected by PHP2Shell but not by CVE-2026-123039. They have separate fixed builds in Check Point's advisory sk1000302.
- If patching must wait, sk1000302 describes a web server rule that blocks the affected request type, and sk1000362 explains how to stop the DynamicCLI process.
- Turn off Mobile Access and other portals that are not needed.

### Look for compromise

A patch does not remove an intruder who is already inside. Check any gateway that exposed an affected portal on or after 2026-10-30, and use logs stored off the device, because TSGA can alter local firewall logs. Check Point also warns that finding none of its indicators does not rule out a compromise. Look for:

- PHP session files that contain `upload_progress_pwn`.
- Unexpected processes or files named `CPconfigdaemon` or `slot_CPconfigdaemon`, and the file `/lib/libcpfwcommon.so`.
- Template files matching `zz*.tpl` or named `challenge_render.tpl` in the portal's template directory.
- Use of TCP port 11072 or the socket `/tmp/.p_sock`.
- Unusual commands in `/var/log/dynamicCli.log`. On a patched device, entries reading `Rejected connection from unauthorized uid` show blocked attempts.
- Unexplained gaps in firewall traffic logs, especially after a logging process crashed.
- SSH sessions from a gateway to ESXi hosts, and `vpxuser` logins that do not come from vCenter.

Check Point also published these indicators:

- Source addresses: `130.94.19[.]204`, `130.94.19[.]168`
- `slot_CPconfigdaemon` (TSGA), SHA-256 `4171b521fa6441382aa2fa014a08e18ff9a6e0ab6096c9144072bf46b37a2ec8`
- `CPconfigdaemon`, SHA-256 `d7549671c7189979f0624ec52dad9ea6a707d23146e3585ab8f8c4720eca0c63`
- Template web shell, SHA-256 `edb3e92eb7bda7413a09edcc4b1ba3cbed4bcdf42808a8abce63b6e4c3fda2b3`
- `destroy_v6`, SHA-256 `c7d9477309fac6c638a1128442056a242de086996add8cb49cd6496c36003237`

### Limit the damage

As general measures, restrict SSH and management access to ESXi hosts to dedicated administration systems, so that a compromised gateway cannot reach them. Keep backups of virtual machines offline or in storage that the ESXi hosts cannot delete. If a gateway was compromised, rebuild it from a trusted image and replace the credentials, keys, and certificates it held.

## Sources & References

- [Check Point Research: PHP2Shell Exploitation on Check Point Gateway](https://research.checkpoint.com/2026/php2shell-exploitation-on-check-point-gateway/) — Check Point Research, 2026-11-12
- [Check Point: Security Advisory: Active Exploitation of PHP2Shell and Local Privilege Escalation](https://blog.checkpoint.com/security/security-advisory-active-exploitation-of-php2shell-and-local-privilege-escalation/) — Check Point, 2026-11-12
- [Check Point: sk1000362 - CVE-2026-123039 - Local privilege escalation to root in the DynamicCLI process via local world-writable control socket](https://support.checkpoint.com/results/sk/sk1000362) — Check Point, 2026-11-12
- [Check Point: sk1000302 - Check Point Response to CVE-2026-109618, CVE-2026-109619, CVE-2026-115560 - PHP vulnerabilities may allow Remote Code Execution through Firewall web interfaces](https://support.checkpoint.com/results/sk/sk1000302) — Check Point, 2026-12-21
- [National Vulnerability Database: CVE-2026-123039 Detail](https://nvd.nist.gov/vuln/detail/CVE-2026-123039) — National Vulnerability Database, 2026-11-16
- [Field Effect: Check Point Gateway Vulnerabilities Chained in Destructive Attacks](https://fieldeffect.com/blog/check-point-gateway-vulnerabilities-chained-in-attacks) — Field Effect, 2026-11-16
- [BleepingComputer: Check Point gateways hacked via PHP2Shell to deploy VMware ESXi wiper](https://www.bleepingcomputer.com/news/security/check-point-gateways-hacked-via-php2shell-to-deploy-vmware-esxi-wiper/) — BleepingComputer, 2026-11-13
- [The Hacker News: Hackers Exploit PHP2Shell Flaws in Check Point Gateways to Deploy TSGA Backdoor and Wipe ESXi Files](https://thehackernews.com/2026/11/hackers-exploit-php2shell-flaws-in.html) — The Hacker News, 2026-11-13
- [Cybersecurity Dive: PHP2Shell flaw exploited in chained attacks targeting unpatched Check Point gateways](https://www.cybersecuritydive.com/news/php2shell-exploited-chained-attacks-check-point/874751/) — Cybersecurity Dive, 2026-11-16
