---
name: "ARMORY CASTLE"
aliases:
  - "UNC5221"
  - "UNC5337"
affiliation: "China (suspected)"
motivation: "Espionage"
status: active
country: "China"
firstSeen: "2023"
lastSeen: "2026"
targetSectors:
  - "Legal Services"
  - "Technology"
  - "Software as a Service"
  - "Business Process Outsourcing"
  - "Government"
targetGeographies:
  - "Global"
  - "United States"
tools:
  - "BONESAW"
  - "SAWSNAKE"
  - "SAWFLY"
  - "BARECLAW"
  - "SLIMSAVAGE"
  - "CAGEMATCH"
  - "BEARBONES"
  - "LAZYBONES"
  - "BRICKSTORM"
  - "SPAWN malware family"
  - "TRAILBLAZE"
  - "BRUSHFIRE"
  - "ZIPLINE"
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google and Mandiant attribute exploitation of NetScaler, Ivanti Connect Secure, and BeyondTrust Remote Support flaws to the actor, several of them before a patch existed."
  - techniqueId: "T1210"
    techniqueName: "Exploitation of Remote Services"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google reports exploitation of CVE-2026-123890 against an internal vCenter server in September 2026."
  - techniqueId: "T1505.003"
    techniqueName: "Web Shell"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google describes the SAWFLY, SLIMSAVAGE, and CAGEMATCH web shells in the 2026 intrusions, and LIGHTWIRE in earlier Ivanti activity."
  - techniqueId: "T1098.004"
    techniqueName: "SSH Authorized Keys"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google reports that the actor added its SSH public key to the root account on an ESXi host."
  - techniqueId: "T1606.002"
    techniqueName: "SAML Tokens"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google describes the SAWSNAKE tool forging vCenter administrator SAML assertions with a stolen signing key."
  - techniqueId: "T1003.003"
    techniqueName: "NTDS"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google reports theft of the Active Directory database from virtual machine disks in both the 2025 and 2026 activity."
  - techniqueId: "T1685.006"
    techniqueName: "Clear Linux or Mac System Logs"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google reports that the actor routinely deleted authentication, proxy, web, and system logs on BeyondTrust appliances."
  - techniqueId: "T1114.002"
    techniqueName: "Remote Email Collection"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google reports use of Entra ID applications with broad mail permissions to read mailboxes during BRICKSTORM intrusions."
  - techniqueId: "T1090"
    techniqueName: "Proxy"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google describes the BARECLAW SOCKS5 tunneler and an obfuscation network built from compromised firewalls, routers, and storage devices."
  - techniqueId: "T1102.002"
    techniqueName: "Bidirectional Communication"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google reports that the LAZYBONES backdoor uses Slack for command and control."
attributionConfidence: A3
attributionRationale: "Google Threat Intelligence Group and Mandiant describe ARMORY CASTLE, formerly UNC5221, as a suspected China-nexus espionage actor based on tooling, techniques, and targeting. No government source reviewed names the group. BeyondTrust says CrowdStrike tracks the same cluster as WARP PANDA, but neither Google's nor CrowdStrike's reviewed posts equate the two."
reviewStatus: "draft_ai"
generatedBy: "new-threat-intel"
generatedDate: 2026-12-23
tags:
  - "china"
  - "espionage"
  - "armory-castle"
  - "unc5221"
  - "edge-devices"
  - "virtualization"
  - "zero-day-exploitation"
  - "brickstorm"
sources:
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/armory-castle-exploits-vsphere"
    publisher: "Google Threat Intelligence Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/armory-castle-exploits-beyondtrust"
    publisher: "Google Threat Intelligence Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.beyondtrust.com/blog/entry/bt26-05"
    publisher: "BeyondTrust"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/brickstorm-espionage-campaign"
    publisher: "Google Threat Intelligence Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-09-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/china-nexus-exploiting-critical-ivanti-vulnerability"
    publisher: "Google Threat Intelligence Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-04-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/ivanti-connect-secure-vpn-zero-day"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-01-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/suspected-apt-targets-ivanti-zero-day"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-01-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/unc6201-exploiting-dell-recoverpoint-zero-day"
    publisher: "Google Threat Intelligence Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-02-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.crowdstrike.com/en-us/blog/warp-panda-cloud-threats/"
    publisher: "CrowdStrike"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-12-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cyber.gc.ca/en/news-events/joint-malware-analysis-report-brickstorm-backdoor"
    publisher: "Canadian Centre for Cyber Security"
    publisherType: government
    reliability: R1
    publicationDate: "2025-12-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://research.checkpoint.com/2026/php2shell-exploitation-on-check-point-gateway/"
    publisher: "Check Point Research"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/chinese-apt-exploited-beyondtrust-vulnerability-as-zero-day/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.helpnetsecurity.com/2026/10/29/php2shell-fragnesia-vmware-esx-zero-day/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-29"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

ARMORY CASTLE is a suspected China-nexus espionage actor that Google Threat Intelligence Group (GTIG) and Mandiant tracked as UNC5221 until 2026. It breaks into network appliances that sit at the edge of an organization, often through flaws that have no patch yet, and then works its way to the systems that run virtual machines. Google dates its activity to at least October 2023.

In the second half of 2026 Google tied the actor to two zero-days used in a single intrusion: [CVE-2026-102764](/zero-days/beyondtrust-remote-support-cve-2026-102764/) in BeyondTrust Remote Support and [CVE-2026-123890](/zero-days/vmware-vcenter-server-cve-2026-123890/) in VMware vCenter. Earlier activity includes zero-day attacks on Citrix NetScaler and Ivanti Connect Secure. Google says with high confidence that the actor will keep using zero-days in edge devices.

Vendor names for this activity do not line up exactly. ARMORY CASTLE is Google's name. CrowdStrike tracks similar activity as WARP PANDA. BeyondTrust and some press coverage treat the two as one group, but Google and CrowdStrike have not said so in the posts reviewed.

## Notable Campaigns

### NetScaler and Ivanti zero-days, 2023 to 2025

GTIG reports that the actor exploited CVE-2023-4966 in NetScaler ADC and Gateway as a zero-day. Mandiant created the UNC5221 label in January 2024 for zero-day attacks on Ivanti Connect Secure that began by December 2023 and used CVE-2023-46805 and CVE-2024-21887. Wider exploitation followed once the flaws were public.

The actor returned to Ivanti appliances with CVE-2025-0282, exploited as a zero-day from mid-December 2024. In March 2025 it exploited CVE-2025-22457. Google does not class that case as a zero-day, because Ivanti had already released a fixed version on 2025-02-11.

### BRICKSTORM intrusions, 2025

In September 2025 Google described long-running intrusions that used the BRICKSTORM backdoor against legal services firms, software-as-a-service providers, business process outsourcers, and technology companies. It attributed them to UNC5221 and closely related clusters, not to UNC5221 alone. The intruders went unnoticed for 393 days on average.

Google assessed that access to service providers was meant to open a path to their customers, that US legal targets were of interest for national security and trade information, and that stolen technology could support the development of new exploits.

### BeyondTrust and vCenter, 2026

Mandiant found that the actor had exploited BeyondTrust Remote Support appliances since late August 2026; SecurityWeek gives 2026-08-29 as the first date and reports two affected appliances, one hosted by BeyondTrust and one run by a customer. BeyondTrust had patched its hosted systems by 2026-10-09, and Google published details on 2026-10-15.

In early September the actor moved from a compromised appliance to an internal vCenter server and used CVE-2026-123890, which Broadcom patched on 2026-11-19. It forged administrator logins, reached the ESXi hosts, and copied the Active Directory database from virtual machine disks. Google has not named the victims.

## Technical Capabilities

**Access through appliances.** Remote access gateways and similar devices often cannot run endpoint detection tools. The actor has repeatedly had working exploits before vendors knew of a flaw. Mandiant says it knew of CVE-2026-123890 before 2026-07-29, almost four months before the patch.

**Purpose-built malware.** On Ivanti devices the actor used the SPAWN family, ZIPLINE, TRAILBLAZE, and BRUSHFIRE, which hide inside or alongside legitimate components. The 2026 intrusions introduced a new set:

| Name | Role |
|---|---|
| SAWFLY | PHP web shell on BeyondTrust appliances, with encrypted traffic |
| BARECLAW | Tunneling proxy carried over WebSocket |
| SLIMSAVAGE, CAGEMATCH | JSP web shells for running commands and staging files |
| BONESAW | Exploitation tool for CVE-2026-123890 |
| SAWSNAKE | Tool that forges vCenter administrator logins |
| BEARBONES | Backdoored version of the Dropbear SSH server |
| LAZYBONES | Go backdoor controlled through Slack; also seen in early 2025 after CVE-2025-22457 |

**Virtualization as the objective.** Control of vCenter lets the actor read a server's disk without touching the running system. In 2025 it cloned virtual machines such as domain controllers and never started them, so security software inside did not run. In 2026 it read guest disks directly from ESXi storage.

**Credential and mailbox access.** The actor tried to dump the BeyondTrust credential vault; Google does not say whether that worked. It did extract keys and database credentials from vCenter. In BRICKSTORM intrusions it used Microsoft Entra ID applications with wide mail permissions to read the mail of selected developers, administrators, and people working on subjects of interest to China.

**Concealment.** It deletes appliance logs, turns SSH on only while needed, and routes traffic through compromised third-party devices. Google has described Cyberoam, QNAP, and ASUS equipment in that network, and in 2026 a set of compromised firewalls and routers.

### Defensive priorities

- Keep an inventory of appliances that cannot run endpoint detection, and restrict their outbound and internal connections.
- Treat vCenter, ESXi, and credential vaults as top-tier systems, reachable only from dedicated administrative hosts.
- Forward appliance, vCenter, and ESXi logs to a separate system, since local copies may be deleted.
- Alert when SSH is enabled on vSphere appliances, when domain controllers are cloned, and when local vCenter accounts are created and removed.
- After patching an exploited appliance, check for earlier compromise and replace the credentials it held.

## Attribution

Google calls ARMORY CASTLE a suspected PRC-nexus espionage actor. Its 2026 attribution rests on tooling and techniques that match earlier activity, including reuse of LAZYBONES. When Mandiant first described UNC5221 in January 2024 it did not have enough data to assess the actor's origin; the China link came later. In January 2025 Mandiant merged another cluster, UNC5337, into UNC5221. No indictment or government statement reviewed names the group.

Several neighboring names should be kept apart:

- **WARP PANDA (CrowdStrike).** Active since at least 2022, it uses BRICKSTORM, targets vCenter at US organizations, and has exploited the same two Ivanti flaws from 2023 and 2024. BeyondTrust, which investigated the 2026 attacks on its product, says CrowdStrike uses this name for the same cluster, and SecurityWeek also lists it as another name for ARMORY CASTLE. Neither Google's 2026 posts nor CrowdStrike's December 2025 profile says so. CrowdStrike's finding that WARP PANDA exploited the VMware ESX logging flaw CVE-2026-41709 as a zero-day is therefore not listed here as ARMORY CASTLE activity.
- **UNC6201 (Google).** Google attributes the Dell RecoverPoint zero-day CVE-2026-22769 to this cluster. It reports overlaps with UNC5221 but still names UNC6201 as a separate actor in its November 2026 post. SecurityWeek credits the Dell flaw to ARMORY CASTLE.
- **Silk Typhoon.** The name has been used interchangeably with UNC5221 in public. Google said in September 2025 that it did not consider them the same.

BRICKSTORM is not proof of this actor by itself. US and Canadian agencies attribute the malware to PRC state-sponsored actors without naming a group. Similar care applies to PhiliKit, malware that ESET associated with UNC5221. Check Point Research found variants of it in attacks on its gateways in late 2026 but said the operation did not fully fit what is known of UNC5221. It could not settle who was responsible and listed a false flag among several possible explanations.

## MITRE ATT&CK Profile

### Initial Access

T1190 - Exploit Public-Facing Application: The actor exploits internet-facing appliances from Citrix, Ivanti, and BeyondTrust, often before a patch exists.

### Persistence

T1505.003 - Server Software Component: Web Shell: PHP, JSP, and Perl web shells keep access to appliances and internal servers.

T1098.004 - Account Manipulation: SSH Authorized Keys: An attacker-controlled key was added to the root account on ESXi.

### Defense Impairment

T1685.006 - Disable or Modify Tools: Clear Linux or Mac System Logs: Logs on compromised appliances are deleted, which hampers reconstruction of events.

### Credential Access

T1606.002 - Forge Web Credentials: SAML Tokens: A stolen vCenter signing key is used to forge administrator logins.

T1003.003 - OS Credential Dumping: NTDS: The Active Directory database is copied from cloned or offline virtual machine disks.

### Lateral Movement

T1210 - Exploitation of Remote Services: CVE-2026-123890 was used against vCenter from inside the network.

### Collection

T1114.002 - Email Collection: Remote Email Collection: Cloud applications with broad mail permissions give access to chosen mailboxes.

### Command and Control

T1090 - Proxy: BARECLAW tunnels traffic, and compromised third-party devices hide its origin.

T1102.002 - Web Service: Bidirectional Communication: LAZYBONES receives commands and returns results through Slack.

## Sources & References

- [Google Threat Intelligence Group: ARMORY CASTLE Exploits vSphere](https://cloud.google.com/blog/topics/threat-intelligence/armory-castle-exploits-vsphere) — Google Threat Intelligence Group, 2026-11-19
- [Google Threat Intelligence Group: ARMORY CASTLE Exploits BeyondTrust](https://cloud.google.com/blog/topics/threat-intelligence/armory-castle-exploits-beyondtrust) — Google Threat Intelligence Group, 2026-10-15
- [BeyondTrust: ARMORY CASTLE and BT26-05: What Security Teams Need to Know](https://www.beyondtrust.com/blog/entry/bt26-05) — BeyondTrust, 2026-10-15
- [Google Threat Intelligence Group: Another BRICKSTORM: Stealthy Backdoor Enabling Espionage into Tech and Legal Sectors](https://cloud.google.com/blog/topics/threat-intelligence/brickstorm-espionage-campaign) — Google Threat Intelligence Group, 2025-09-24
- [Google Threat Intelligence Group: Suspected China-Nexus Threat Actor Actively Exploiting Critical Ivanti Connect Secure Vulnerability (CVE-2025-22457)](https://cloud.google.com/blog/topics/threat-intelligence/china-nexus-exploiting-critical-ivanti-vulnerability) — Google Threat Intelligence Group, 2025-04-03
- [Mandiant: Ivanti Connect Secure VPN Targeted in New Zero-Day Exploitation](https://cloud.google.com/blog/topics/threat-intelligence/ivanti-connect-secure-vpn-zero-day) — Mandiant, 2025-01-08
- [Mandiant: Cutting Edge: Suspected APT Targets Ivanti Connect Secure VPN in New Zero-Day Exploitation](https://cloud.google.com/blog/topics/threat-intelligence/suspected-apt-targets-ivanti-zero-day) — Mandiant, 2024-01-11
- [Google Threat Intelligence Group: From BRICKSTORM to GRIMBOLT: UNC6201 Exploiting a Dell RecoverPoint for Virtual Machines Zero-Day](https://cloud.google.com/blog/topics/threat-intelligence/unc6201-exploiting-dell-recoverpoint-zero-day) — Google Threat Intelligence Group, 2026-02-17
- [CrowdStrike: Unveiling WARP PANDA: A New Sophisticated China-Nexus Adversary](https://www.crowdstrike.com/en-us/blog/warp-panda-cloud-threats/) — CrowdStrike, 2025-12-04
- [Canadian Centre for Cyber Security: Joint Malware Analysis Report on Brickstorm Backdoor](https://cyber.gc.ca/en/news-events/joint-malware-analysis-report-brickstorm-backdoor) — Canadian Centre for Cyber Security, 2025-12-04
- [Check Point Research: PHP2Shell Exploitation on Check Point Gateway](https://research.checkpoint.com/2026/php2shell-exploitation-on-check-point-gateway/) — Check Point Research, 2026-11-12
- [SecurityWeek: Chinese APT Exploited BeyondTrust Vulnerability as Zero-Day](https://www.securityweek.com/chinese-apt-exploited-beyondtrust-vulnerability-as-zero-day/) — SecurityWeek, 2026-10-16
- [Help Net Security: Chinese Hackers Used VMware ESX Zero-Day; PHP2Shell and Fragnesia Chained to Root Firewalls](https://www.helpnetsecurity.com/2026/10/29/php2shell-fragnesia-vmware-esx-zero-day/) — Help Net Security, 2026-10-29
