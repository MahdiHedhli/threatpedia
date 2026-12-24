---
name: "The Gentlemen"
aliases:
  - "Storm-2697"
  - "GOLD SHERWOOD"
affiliation: "Cybercriminal (ransomware-as-a-service)"
motivation: "Financial / Extortion"
status: active
country: "Unknown"
firstSeen: "2025"
lastSeen: "2026"
targetSectors:
  - "Manufacturing"
  - "Healthcare"
  - "Construction"
  - "Financial Services"
  - "Transportation"
  - "Education"
  - "Energy"
targetGeographies:
  - "Global"
  - "Southeast Asia"
  - "South America"
  - "Western Europe"
  - "United States"
tools:
  - "The Gentlemen ransomware (Windows, Linux, BSD, NAS, ESXi)"
  - "GentleKiller"
  - "HexKiller"
  - "ThrottleBlood"
  - "HavocKiller"
  - "PsExec"
  - "Advanced IP Scanner"
  - "AnyDesk"
  - "Rclone"
  - "WinSCP"
  - "Cobalt Strike"
  - "SystemBC"
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "Halcyon describes CVE-2024-55591 in FortiOS and FortiProxy as the group's primary entry route; Check Point and Sophos found related evidence but could not confirm successful exploitation in the cases they reviewed."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Sophos reports a February 2026 incident in which stolen credentials were used on a Fortinet SSL VPN without multifactor authentication."
  - techniqueId: "T1650"
    techniqueName: "Acquire Access"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Check Point's review of leaked internal chats describes purchases from access brokers, one of them selling Fortinet VPN access."
  - techniqueId: "T1587.001"
    techniqueName: "Malware"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "ESET assesses with high confidence that the operators develop the GentleKiller tool in-house."
  - techniqueId: "T1068"
    techniqueName: "Exploitation for Privilege Escalation"
    tactic: "Privilege Escalation"
    attack-version: "v19"
    confidence: confirmed
    evidence: "ESET and Sophos describe the use of vulnerable drivers to stop security processes from the kernel."
  - techniqueId: "T1685"
    techniqueName: "Disable or Modify Tools"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft reports that the encryptor disables Defender real-time monitoring and adds exclusions; ESET describes dedicated tools that stop security products."
  - techniqueId: "T1685.005"
    techniqueName: "Clear Windows Event Logs"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft reports that the encryptor clears the System, Application, and Security event logs."
  - techniqueId: "T1484.001"
    techniqueName: "Group Policy Modification"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Check Point reports distribution of the locker to domain-joined systems through Group Policy."
  - techniqueId: "T1018"
    techniqueName: "Remote System Discovery"
    tactic: "Discovery"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Sophos reports use of Advanced IP Scanner and SoftPerfect Network Scanner."
  - techniqueId: "T1021.002"
    techniqueName: "SMB/Windows Admin Shares"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Check Point observed payloads pushed through ADMIN$ shares, and Microsoft describes the encryptor copying itself over administrative shares."
  - techniqueId: "T1219.002"
    techniqueName: "Remote Desktop Software"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "TrendAI reports use of AnyDesk for persistent remote access."
  - techniqueId: "T1048"
    techniqueName: "Exfiltration Over Alternative Protocol"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: probable
    evidence: "TrendAI assesses that data was probably taken out with WinSCP."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft documents file encryption with per-file Curve25519 keys and XChaCha20."
  - techniqueId: "T1490"
    techniqueName: "Inhibit System Recovery"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft reports deletion of all Volume Shadow Copies and an optional mode that overwrites free disk space."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE and Microsoft describe double extortion, with theft of data followed by encryption and a threat to publish."
attributionConfidence: A2
attributionRationale: "Microsoft, Sophos, Check Point, ESET, and Unit 42 each describe one ransomware-as-a-service operation under this name, and leaked internal data supports that picture. Affiliates carry out many of the intrusions, so their identities vary. Sophos describes the main operator as Russian-speaking, but the sources reviewed do not establish a base country."
reviewStatus: "draft_ai"
generatedBy: "new-threat-intel"
generatedDate: 2026-12-23
tags:
  - "ransomware"
  - "raas"
  - "the-gentlemen"
  - "storm-2697"
  - "gold-sherwood"
  - "double-extortion"
  - "edr-killer"
  - "fortinet"
sources:
  - url: "https://www.microsoft.com/en-us/security/blog/2026/05/28/the-gentlemen-ransomware-dissecting-a-self-propagating-go-encryptor/"
    publisher: "Microsoft Threat Intelligence"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://research.checkpoint.com/2026/thus-spoke-the-gentlemen/"
    publisher: "Check Point Research"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.checkpoint.com/research/when-the-ransomware-gang-gets-hacked-what-the-gentlemen-leak-reveals-about-modern-ransomware-risk/"
    publisher: "Check Point"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://research.checkpoint.com/2026/dfir-report-the-gentlemen/"
    publisher: "Check Point Research"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-04-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sophos.com/en-gb/blog/ungentlemanly-behavior-insights-into-a-ransomware-operation"
    publisher: "Sophos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sophos.com/en-us/threat-profiles/gold-sherwood"
    publisher: "Sophos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.eset.com/blog/en/research/killing-me-gently-inside-gentlemens-edr-killer-framework/"
    publisher: "ESET Research"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.halcyon.ai/ransomware-research-reports/threat-assessment-the-gentlemen-ransomware-group"
    publisher: "Halcyon"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://unit42.paloaltonetworks.com/the-gentlemen-ransomware/"
    publisher: "Palo Alto Networks Unit 42"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.trendaisecurity.com/en-us/resources-insights/trendai-security-blog/unmasking-the-gentlemen-ransomware"
    publisher: "TrendAI"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-09-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G1058/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-09-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.csk.gov.in/alerts/The-Gentlemen-Ransomware.html"
    publisher: "Cyber Swachhta Kendra (CERT-In)"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.breachsense.com/ransomware-reports/november-2026/"
    publisher: "Breachsense"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securityaffairs.com/186290/cyber-crime/romanias-oltenia-energy-complex-suffers-major-ransomware-attack.html"
    publisher: "Security Affairs"
    publisherType: media
    reliability: R2
    publicationDate: "2025-12-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/veradigm-discloses-patient-data-breach-after-gentlemen-gang-claims-attack/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/nvidia-responds-to-gentlemen-ransomware-claim/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://finance.yahoo.com/news/nvidia-says-most-data-posted-213041457.html"
    publisher: "Reuters"
    publisherType: media
    reliability: R1
    publicationDate: "2026-12-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.notebookcheck.net/After-Nvidia-ransomware-gang-now-says-it-breached-Intel.1479817.0.html"
    publisher: "Notebookcheck"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-15"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

The Gentlemen is a ransomware-as-a-service operation that appeared in mid-2025 and became one of the busiest extortion brands of 2026. Affiliates break into organizations, steal data, and encrypt systems; the operators supply the malware, a leak site, and tools for switching off security software. Microsoft tracks the operators as Storm-2697 and Sophos as GOLD SHERWOOD.

Affiliates keep 90 percent of a ransom, compared with the 70 to 80 percent that Unit 42 gives as typical. Exposed firewalls and VPN gateways, Fortinet devices above all, recur in accounts of how they get in.

Breachsense counted 1,010 organizations on the group's leak site in 2026 through the end of November, against 72 in all of 2025. Such figures record what the group claims. They are not confirmed breaches. In May 2026 the group was itself exposed when part of its internal database leaked.

## Notable Campaigns

### Origins and recruitment, 2025

Halcyon says the operation was known as ArmCorp, an affiliate group of [Qilin](/threat-actors/qilin/), before it began offering its own service. On 2025-07-22 a complaint posted on an underground forum claimed that Qilin owed about $48,000 in affiliate payments. Halcyon thinks the split was already under way, because a ransomware sample had been uploaded to VirusTotal five days earlier.

TrendAI investigated intrusions in August 2025 and found victims in 17 countries, with manufacturing hit hardest. In September the group opened to affiliates and advertised the 90/10 split on RAMP. Unit 42 reports that it announced a recruiting partnership with BreachForums in May 2026.

### Oltenia Energy Complex, December 2025

The Romanian power producer said it detected an attack at about 01:40 on 2025-12-26 and called the malware "Gentlemen" ransomware. Files were encrypted, and business planning systems, email, and the company website were unavailable for a time. The company said the national energy system was not endangered. It notified the national cybersecurity directorate and filed a criminal complaint.

### The group's own data leak, May 2026

On 2026-05-04 the administrator acknowledged on underground forums that an internal database had been compromised. Check Point Research obtained part of it, including chats, before it was removed, and says the leak was probably connected to a breach of a hosting provider the group used. Unit 42 instead refers to an alleged insider.

The material showed about nine active accounts around one administrator, who builds the malware, runs the affiliate panel, handles payouts, and appears to join some attacks. In one negotiation a victim faced a demand for $250,000 and reportedly paid $190,000. The group also reused data stolen from a UK software consultancy in an attack on a company in Turkey, then named the consultancy on its leak site as the source of the access.

### Claims against large companies, late 2026

- **Veradigm.** The group listed the US health technology company on 2026-09-05 and claimed 3.5 million patient records. Veradigm confirmed that stolen vendor credentials had been used on a limited interface and that personal details, including Social Security numbers for some patients, were taken. It did not name the attacker or confirm the group's number.
- **Nvidia.** The group listed Nvidia on 2026-11-18. Nvidia said it found no sign that its own systems were affected. On 2026-12-09 it told Reuters that most of the material posted came from a third-party supplier, and that nothing indicated the group held its customer or employee data.
- **Intel.** The group listed Intel on 2026-12-11 with a deadline of 2026-12-21 but showed no samples, according to Notebookcheck. The claim is unconfirmed. Intel had not commented as of 2026-12-15, and no later statement quoting the company was found by 2026-12-24.

### Leak-site volume

Trackers use different methods, and their totals do not match.

| Source | Count | Period |
|---|---|---|
| Unit 42, from Ransomware.live | 580 victims in 77 countries | through 2026-07-07 |
| Sophos | 683, of which 169 in July | through July 2026 |
| Breachsense | 1,010 | January to November 2026 |
| Reuters, from eCrime.ch and Ransomware.live | More than 1,200 | since emergence, as of 2026-12-09 |

Breachsense ranked the group first in October 2026 with 135 listings and second in November with 102. Its July figure of 119 is well below Sophos's 169 for the same month.

## Technical Capabilities

**Initial access.** Vendors describe exploitation of edge devices, brute-forced or stolen credentials, and access bought from brokers. Halcyon reports that the operators keep an inventory of about 14,700 compromised FortiGate devices and nearly 1,000 brute-forced FortiGate VPN logins. It names CVE-2024-55591, an authentication bypass in FortiOS and FortiProxy, as the main route, and says leaked material shows compromised VPN accounts being passed around within the group. ESET says victims are picked mainly for how their FortiGate devices are configured, not for where they are.

Confirmation in individual cases is thinner. Check Point saw operators discuss CVE-2024-55591, CVE-2025-32433 in Erlang/OTP SSH, and CVE-2025-33073 in Windows, but could not establish that the targets were vulnerable. Sophos suspected Fortinet exploitation without being able to prove it. In one February 2026 case it did confirm a login to a Fortinet SSL VPN with stolen credentials and no multifactor authentication.

**Disabling security tools.** ESET documented GentleKiller, a tool that the operators build themselves and give to affiliates. It has at least eight variants, each abusing a different driver, and targets more than 400 processes belonging to about 48 security products. The operators also supply modified versions of HexKiller, ThrottleBlood, and HavocKiller. ThrottleBlood has also been seen in MedusaLocker intrusions and, less often, in [DragonForce](/threat-actors/dragonforce/) activity. ESET says that sharing a tool does not by itself show cooperation between groups.

**Movement and theft.** Sophos reviewed 15 incidents. The median time from first observed activity to ransomware deployment was about two days, and the shortest was under 24 hours. Rclone was the preferred tool for copying data out. Other reports describe AnyDesk, WinSCP, Cobalt Strike, and network scanners. Check Point also found the SystemBC proxy tool in one intrusion; its control server was linked to more than 1,570 infected systems, but the researchers could not determine how that network relates to the group.

**Encryption.** Lockers exist for Windows, Linux, BSD, network storage devices, and VMware ESXi. The Windows version is written in Go. Microsoft's analysis found that it:

- needs a password to run;
- encrypts files with XChaCha20 and a separate Curve25519 key for each file;
- turns off Microsoft Defender monitoring, clears event logs, and deletes shadow copies;
- can spread to other machines by several remote execution methods when a specific option is set;
- can fill free disk space with random data to hinder recovery.

It leaves a note named `README-GENTLEMEN.txt`. Attackers have also distributed the locker through Group Policy and the NETLOGON share, which reaches every domain-joined system.

### Defensive priorities

- Patch internet-facing firewalls and VPN gateways, and keep their management interfaces off the public internet.
- Require multifactor authentication for all remote access. Reset VPN credentials on devices that were exposed while vulnerable, since patching does not revoke stolen logins.
- Block known vulnerable drivers and turn on tamper protection for endpoint security.
- Alert on changes to Group Policy and NETLOGON, on new Defender exclusions, and on cleared event logs.
- Watch for Rclone, WinSCP, and remote access tools where they are not normally used.
- Keep offline or immutable backups. The short interval before encryption leaves little time to respond.

India's Cyber Swachhta Kendra, run under CERT-In, issued similar advice in an alert on the group dated 2026-11-17.

## Attribution

The Gentlemen is a criminal service, not a single intrusion team. Microsoft uses Storm-2697 for the operators who run the platform, and MITRE lists both Storm-2697 and GOLD SHERWOOD as associated names for its group G1058. Techniques vary between cases because affiliates carry out many of the attacks.

Several vendors link the founder to Qilin. Sophos and Check Point report that the main operator was once a Qilin affiliate, and ESET cites earlier research that says the same. ESET also cites PRODAFT as saying that the operators had worked with Embargo, LockBit, Medusa, and BlackLock. None of this makes The Gentlemen a branch of Qilin, which remains a separate operation.

Sophos describes the main operator as Russian-speaking and says affiliates are barred from attacking organizations in Russia and the Commonwealth of Independent States. That points to a Russian-speaking criminal setting, but it does not establish where the operators are based or any link to a state.

No indictment, sanction, or arrest connected to the group was found as of 2026-12-24.

Accounts of the start date differ slightly. Unit 42 puts activity from at least July 2025 and most vendors say mid-2025. ESET says late 2025, and Reuters gives September 2025, when the affiliate program opened and the first victims appeared on the leak site.

## MITRE ATT&CK Profile

### Resource Development

T1650 - Acquire Access: The group buys network access from brokers.

T1587.001 - Develop Capabilities: Malware: The operators build their own tool for stopping security products.

### Initial Access

T1190 - Exploit Public-Facing Application: Firewalls and VPN gateways are the main targets, with CVE-2024-55591 named most often.

T1078 - Valid Accounts: Stolen or brute-forced VPN credentials give direct access.

### Privilege Escalation

T1068 - Exploitation for Privilege Escalation: Vulnerable drivers provide kernel-level control.

### Defense Impairment

T1685 - Disable or Modify Tools: Defender is disabled and other security products are stopped.

T1685.005 - Disable or Modify Tools: Clear Windows Event Logs: The encryptor clears the main Windows logs.

T1484.001 - Domain or Tenant Policy Modification: Group Policy Modification: Group Policy is used to deliver the locker across a domain.

### Discovery

T1018 - Remote System Discovery: Common network scanners are used to find hosts.

### Lateral Movement

T1021.002 - Remote Services: SMB/Windows Admin Shares: Payloads are copied to other machines over administrative shares.

### Command and Control

T1219.002 - Remote Access Tools: Remote Desktop Software: AnyDesk keeps access open.

### Exfiltration

T1048 - Exfiltration Over Alternative Protocol: Data was probably taken out with WinSCP in the 2025 activity.

### Impact

T1486 - Data Encrypted for Impact: Files are encrypted on Windows, Linux, storage, and virtualization systems.

T1490 - Inhibit System Recovery: Shadow copies are deleted and free space can be overwritten.

T1657 - Financial Theft: Victims are pressed to pay under threat of publication.

## Sources & References

- [Microsoft Threat Intelligence: The Gentlemen ransomware: Dissecting a self-propagating Go encryptor](https://www.microsoft.com/en-us/security/blog/2026/05/28/the-gentlemen-ransomware-dissecting-a-self-propagating-go-encryptor/) — Microsoft Threat Intelligence, 2026-05-28
- [Check Point Research: Thus Spoke…The Gentlemen](https://research.checkpoint.com/2026/thus-spoke-the-gentlemen/) — Check Point Research, 2026-05-13
- [Check Point: When the Ransomware Gang Gets Hacked: What the Gentlemen Leak Reveals About Modern Ransomware Risk](https://blog.checkpoint.com/research/when-the-ransomware-gang-gets-hacked-what-the-gentlemen-leak-reveals-about-modern-ransomware-risk/) — Check Point, 2026-05-13
- [Check Point Research: DFIR Report – The Gentlemen & SystemBC: A Sneak Peek Behind the Proxy](https://research.checkpoint.com/2026/dfir-report-the-gentlemen/) — Check Point Research, 2026-04-20
- [Sophos: Ungentlemanly behavior: Insights into a ransomware operation](https://www.sophos.com/en-gb/blog/ungentlemanly-behavior-insights-into-a-ransomware-operation) — Sophos, 2026-09-01
- [Sophos: GOLD SHERWOOD](https://www.sophos.com/en-us/threat-profiles/gold-sherwood) — Sophos, 2026-12-24
- [ESET Research: Killing me gently: Inside Gentlemen's EDR killer framework](https://www.eset.com/blog/en/research/killing-me-gently-inside-gentlemens-edr-killer-framework/) — ESET Research, 2026-06-18
- [Halcyon: The Gentlemen Ransomware Group Is Scaling Faster Than Any Other Group on Record](https://www.halcyon.ai/ransomware-research-reports/threat-assessment-the-gentlemen-ransomware-group) — Halcyon, 2026-12-24
- [Palo Alto Networks Unit 42: No Manners Here: The Ruthless Rise of The Gentlemen Ransomware](https://unit42.paloaltonetworks.com/the-gentlemen-ransomware/) — Palo Alto Networks Unit 42, 2026-07-10
- [TrendAI: Unmasking The Gentlemen Ransomware: Tactics, Techniques, and Procedures Revealed](https://www.trendaisecurity.com/en-us/resources-insights/trendai-security-blog/unmasking-the-gentlemen-ransomware) — TrendAI, 2025-09-09
- [MITRE ATT&CK: The Gentlemen, Storm-2697, GOLD SHERWOOD, Group G1058](https://attack.mitre.org/groups/G1058/) — MITRE ATT&CK, 2026-09-30
- [Cyber Swachhta Kendra (CERT-In): The Gentlemen Ransomware](https://www.csk.gov.in/alerts/The-Gentlemen-Ransomware.html) — Cyber Swachhta Kendra (CERT-In), 2026-11-17
- [Breachsense: November 2026 Ransomware Report: 977 Victims, 78 Groups](https://www.breachsense.com/ransomware-reports/november-2026/) — Breachsense, 2026-12-01
- [Security Affairs: Romania's Oltenia Energy Complex suffers major ransomware attack](https://securityaffairs.com/186290/cyber-crime/romanias-oltenia-energy-complex-suffers-major-ransomware-attack.html) — Security Affairs, 2025-12-29
- [BleepingComputer: Veradigm warns of patient data breach after ransomware gang claims attack](https://www.bleepingcomputer.com/news/security/veradigm-discloses-patient-data-breach-after-gentlemen-gang-claims-attack/) — BleepingComputer, 2026-09-09
- [SecurityWeek: Nvidia Responds to Gentlemen Ransomware Claim](https://www.securityweek.com/nvidia-responds-to-gentlemen-ransomware-claim/) — SecurityWeek, 2026-11-19
- [Reuters: Nvidia says most data posted by hacking group came from third-party supplier](https://finance.yahoo.com/news/nvidia-says-most-data-posted-213041457.html) — Reuters, 2026-12-09
- [Notebookcheck: After Nvidia, ransomware gang now says it breached Intel](https://www.notebookcheck.net/After-Nvidia-ransomware-gang-now-says-it-breached-Intel.1479817.0.html) — Notebookcheck, 2026-12-15
