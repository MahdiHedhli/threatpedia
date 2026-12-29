---
name: "Silent Ransom Group"
aliases:
  - "SRG"
  - "Luna Moth"
  - "Chatty Spider"
  - "UNC3753"
  - "Storm-0252"
affiliation: "Cybercriminal"
motivation: "Data Theft / Extortion"
status: active
country: "Russia"
firstSeen: "2022"
lastSeen: "2026-11"
targetSectors:
  - "Legal"
  - "Financial Services"
  - "Insurance"
  - "Healthcare"
  - "Professional Services"
  - "Retail"
targetGeographies:
  - "United States"
tools:
  - "Zoho Assist"
  - "AnyDesk"
  - "Quick Assist"
  - "RustDesk"
  - "Syncro"
  - "Splashtop"
  - "Atera"
  - "SuperOps"
  - "WinSCP"
  - "Rclone"
attributionConfidence: A3
attributionRationale: "The FBI, Google, and CrowdStrike describe the same activity under these names. CrowdStrike calls the group likely Russia-based, and Crystal Intelligence says it operates from Russia, a view it draws partly from leaked chats that are only partly verified. The FBI notices and Google's report give no location. No member has been publicly named by an agency in the sources cited."
reviewStatus: "draft_ai"
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
tags:
  - "silent-ransom-group"
  - "luna-moth"
  - "chatty-spider"
  - "unc3753"
  - "data-extortion"
  - "vishing"
  - "callback-phishing"
  - "it-support-impersonation"
  - "physical-intrusion"
  - "law-firms"
sources:
  - url: "https://www.ic3.gov/CSA/2026/260526.pdf"
    publisher: "Federal Bureau of Investigation"
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-26"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://ic3.gov/CSA/2025/250523.pdf"
    publisher: "Federal Bureau of Investigation"
    publisherType: government
    reliability: R1
    publicationDate: "2025-05-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/targeted-campaign-us-law-firms"
    publisher: "Google Threat Intelligence Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-05"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.crowdstrike.com/en-us/blog/crowdstrike-2026-legal-threat-landscape-report/"
    publisher: "CrowdStrike"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-28"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.crowdstrike.com/en-us/adversaries/chatty-spider/"
    publisher: "CrowdStrike"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://unit42.paloaltonetworks.com/luna-moth-callback-phishing/"
    publisher: "Palo Alto Networks Unit 42"
    publisherType: vendor
    reliability: R1
    publicationDate: "2022-11-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.kelacyber.com/resources/research/silent-ransom-group-leak-analysis/"
    publisher: "KELA"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-10-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://crystalintelligence.com/investigations/inside-the-silent-ransom-group-leak-how-ransoms-were-laundered/"
    publisher: "Crystal Intelligence"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-10-06"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://areteir.com/resources/ransomware-trends-data-insights-september-2026"
    publisher: "Arete"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/leaked-chats-show-russian-extortion-gang-sending-agents-to-law-firms"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cyberscoop.com/fbi-warning-silent-ransom-group-law-firms/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.insurancejournal.com/news/national/2026/04/07/864660.htm"
    publisher: "Insurance Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/conti-extortion-gangs-behind-surge-of-bazarcall-phishing-attacks/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2022-08-10"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1566.004"
    techniqueName: "Spearphishing Voice"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI says the group phones employees, or gets them to call, and directs them to grant remote access to their computer."
  - techniqueId: "T1684.001"
    techniqueName: "Impersonation"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI and Google say callers and visitors pose as the victim's own IT staff."
  - techniqueId: "T1583.001"
    techniqueName: "Domains"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google lists domains that combine the target organization's name with words such as helpdesk or itdesk."
  - techniqueId: "T1219.002"
    techniqueName: "Remote Desktop Software"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI names Zoho Assist, Quick Assist, AnyDesk, RustDesk, and other legitimate remote access tools."
  - techniqueId: "T1048.002"
    techniqueName: "Exfiltration Over Asymmetric Encrypted Non-C2 Protocol"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: probable
    evidence: "The FBI reports theft with WinSCP to external addresses, and Google advises monitoring SSH on port 22 for these transfers."
  - techniqueId: "T1567.002"
    techniqueName: "Exfiltration to Cloud Storage"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI names Google Drive and Microsoft OneDrive, and Google describes browser uploads to consumer accounts."
  - techniqueId: "T1052.001"
    techniqueName: "Exfiltration over USB"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI says a person sent to the victim's office copies data to a USB or external hard drive."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI says the group demands a ransom and threatens to sell or publish the stolen data."
---

## Executive Summary

Silent Ransom Group (SRG) steals files and demands money not to publish them. It is also known as Luna Moth, Chatty Spider, and UNC3753. The FBI says it has been active since at least 2022 and has consistently targeted US law firms since spring 2023. It has also hit insurance, financial, and healthcare companies.

The group's main tool is a phone call. A caller posing as the company's own IT support talks an employee into opening a remote session, and files are then copied out. The theft sometimes starts within the hour. It normally encrypts nothing. If the call fails, the group may send someone to the office. The FBI described these visits in notices of May 2025 and May 2026.

The group was still active late in 2026. The incident response company Arete said it was the most active group it observed in November 2026.

In early October 2026, an unknown source published an archive said to hold the group's internal chats. Researchers have matched some payments to the blockchain, but the archive as a whole is unverified. Claims that come only from it are marked below.

## Notable Campaigns

### Fake subscription invoices (2022)

The first campaigns used emails about small subscription fees. A target who phoned to cancel reached the group's call center and was led to install remote access software. Palo Alto Networks' Unit 42 dates one campaign from mid-May to late October 2022. It began with small and mid-sized law firms and moved to larger retailers. Demands ranged from 2 to 78 bitcoin.

AdvIntel, a threat intelligence company, counted at least 94 organizations targeted in three months, BleepingComputer reported in August 2022. That is a count of targets, not of confirmed thefts.

### Calls from "IT support" (from spring 2025)

The FBI said the group had begun phoning employees and posing as their IT department by April 2025. Google dates the change to around March 2025. The FBI's notice of May 23, 2025, also described a visitor who entered a victim's office and connected a storage device.

### US law firms (2026)

Google's Threat Intelligence Group and Mandiant saw dozens of organizations targeted from January through May 2026, in US legal, financial, and professional services.

One victim that has spoken publicly is Jones Day. In April 2026, the firm said a phishing incident had exposed a limited number of dated files for 10 clients, all of whom had been told. Bloomberg's report, carried by Insurance Journal, said a group it calls Silent had claimed the attack and listed the firm on its site. Listings on the group's site are its own claims, so other firms named there are not repeated here.

CrowdStrike reported that the group's activity in the first eight months of 2026 was up 129 percent compared with all of 2024. It says nearly 90 percent of the victims in its September 2025 to August 2026 review period were law firms, almost all in the United States.

### Visits in person (2025 and 2026)

CrowdStrike says the group hired a Russian national to enter a US law firm in November 2025. The visitor posed as an IT employee, was given access to a workstation, helped install remote management tools, and tried to send data to cloud storage. The visitor was detained on a second visit.

Google is more cautious about the visits it has studied. It says they are likely the group's work, but limited evidence and the lack of a later demand keep it from a formal attribution.

### The leaked chats (October 2026)

The archive covers August 2025 to September 2026. KELA counted 5,692 messages, in Russian. According to KELA and The Record:

- **Money:** The chats mark 27 organizations as "GOLD" and put total settlements at about $207 million. KELA notes that the label does not prove payment, and The Record could not verify the figures.
- **Recruiting:** The group sought US-based "agents" through paid Telegram ads that looked like ordinary job offers.
- **Plans:** Members discussed blackmail, kidnapping, and approaching US sailors near naval bases. The Record found no evidence that these plans were carried out.
- **Rebranding:** In September 2026, members discussed a new operation called "Sleepless Threat".

Two blockchain companies support part of the archive. Chainalysis linked addresses in it to known extortions by the group, but said it could not vouch for everything. Crystal Intelligence found that wallets named in the chats had received about 37 bitcoin, worth about $3 million. It says these were operators' shares and not full ransoms. A separate collection wallet took in about 2,675 bitcoin over its lifetime, but Crystal could not tie any wallet to a particular victim's payment.

## Technical Capabilities

**Little or no malware.** The FBI warns that the group uses ordinary, legal software, so antivirus tools may not flag it, and that recent attacks left few traces. Google says one exception came in 2022, when the group deployed LockBit Black ransomware.

**A typical attack:**

1. **Opening.** The target gets a short invoice-themed email with no link or attachment. Google thinks its purpose is to make the later call from "IT security" believable. Some targets are simply called.
2. **Remote session.** The caller gives a reason such as a security problem or a data migration, then asks the employee to share the screen or install a tool. Tools reported include Zoom, Microsoft Teams, Quick Assist, AnyDesk, Zoho Assist, and SuperOps. Google says links are often sent through a service whose messages delete themselves.
3. **Finding files.** The intruder looks through local folders, OneDrive, network drives, and document systems such as iManage, searching for tax forms, client agreements, and Social Security numbers. The FBI says the group makes little effort to gain higher privileges.
4. **Theft.** Files leave through a browser upload to a consumer cloud account, or with WinSCP or a renamed copy of Rclone. In one case Google saw 1.7 GB go to Google Drive and another 14.4 GB leave through WinSCP.
5. **Demand.** The ransom email often arrives within 30 minutes and sets a three-day deadline. The group then phones employees and clients to add pressure.

**Speed.** Mandiant saw many cases run from first contact to demand within one business day. In recent ones, data theft began in under an hour.

**Personal computers.** Some calls reached employees on their own laptops, which the intruder then used to enter the company's virtual desktop.

**Defending against it.** The FBI and Google recommend the following:

- Tell staff how real IT support will contact them and prove who it is. A call-back to a known internal number is a simple check.
- Check visitors' ID, match technicians to a scheduled work order, and escort them.
- Block remote access tools that the company does not use.
- Disable USB storage on systems that hold sensitive data.
- Allow only company-owned devices to reach virtual desktops and VPNs.
- Require phishing-resistant multifactor authentication where possible.
- Alert on mass downloads and bursts of searches in document systems.
- Watch for large outbound transfers over port 22 and to consumer cloud storage.

**Domains to watch for.** Google lists patterns that begin with the target's own name: `<organization>-itdesk[.]com`, `<organization>-it[.]com`, and `<organization>-helpdesk[.]com`. Its report also lists seven IP addresses.

## Attribution

**Names.** The FBI treats Silent Ransom Group, Luna Moth, Chatty Spider, and UNC3753 as the same group. CrowdStrike adds Storm-0252.

**Location.** CrowdStrike calls the group likely based in Russia. Crystal Intelligence, after studying the leaked chats, says it operates from there, and CyberScoop and The Record also place it in Russia. The FBI's two notices and Google's report do not give a location. No cited source reports that the Russian state directs the group.

**Link to Conti.** BleepingComputer, citing AdvIntel, reported in 2022 that the group's founders had run BazarCall phishing for the [Conti](/threat-actors/conti/) ransomware syndicate and left in spring 2022. CrowdStrike says the group's members were first part of [Wizard Spider](/threat-actors/wizard-spider/), the name it uses for the operators behind Conti, and became a separate group in 2022. Unit 42 said in November 2022 that it could not confirm the tie. Google notes similar methods to a BazarCall cluster it calls UNC2686, but does not say they are the same people.

**Who makes the calls and visits.** CyberScoop reports that researchers suspect hired workers make some of the calls and visits. One of them, Allan Liska of Recorded Future, thinks these workers may not know they are part of a crime.

**Arrests.** The only detention found in the cited sources is that of the November 2025 visitor. No agency statement announcing charges against members of the group was found in searches on December 25, 2026.

## MITRE ATT&CK Profile

- **T1566.004 — Spearphishing Voice** (Initial Access): calls in which "IT support" asks for a remote session.
- **T1684.001 — Impersonation** (Stealth): posing as the victim's IT staff, by phone and in person.
- **T1583.001 — Domains** (Resource Development): domains that imitate a company help desk.
- **T1219.002 — Remote Desktop Software** (Command and Control): legitimate remote access tools installed by the victim.
- **T1048.002 — Exfiltration Over Asymmetric Encrypted Non-C2 Protocol** (Exfiltration): transfers with WinSCP.
- **T1567.002 — Exfiltration to Cloud Storage** (Exfiltration): uploads to Google Drive and OneDrive.
- **T1052.001 — Exfiltration over USB** (Exfiltration): copying files during an office visit.
- **T1657 — Financial Theft** (Impact): demands backed by threats to publish.

## Sources & References

- [Federal Bureau of Investigation: Silent Ransom Group Impersonating IT Personnel through Social Engineering (FLASH-20260526-01)](https://www.ic3.gov/CSA/2026/260526.pdf) — Federal Bureau of Investigation, 2026-05-26
- [Federal Bureau of Investigation: Silent Ransom Group Targeting Law Firms (20250523-001)](https://ic3.gov/CSA/2025/250523.pdf) — Federal Bureau of Investigation, 2025-05-23
- [Google Threat Intelligence Group: Seeking Counsel: Ongoing Targeted Campaign Against US Law Firms](https://cloud.google.com/blog/topics/threat-intelligence/targeted-campaign-us-law-firms) — Google Threat Intelligence Group, 2026-06-05
- [CrowdStrike: CrowdStrike 2026 Legal Threat Landscape Report: eCrime Leads Attacks, China Activity Intensifies](https://www.crowdstrike.com/en-us/blog/crowdstrike-2026-legal-threat-landscape-report/) — CrowdStrike, 2026-10-28
- [CrowdStrike: Chatty Spider Adversary Profile](https://www.crowdstrike.com/en-us/adversaries/chatty-spider/) — CrowdStrike, 2026-12-22
- [Palo Alto Networks Unit 42: Threat Assessment: Luna Moth Callback Phishing Campaign](https://unit42.paloaltonetworks.com/luna-moth-callback-phishing/) — Palo Alto Networks Unit 42, 2022-11-21
- [KELA: The Silent Ransom Group (SRG) Internal Chats Leak Analysis](https://www.kelacyber.com/resources/research/silent-ransom-group-leak-analysis/) — KELA, 2026-10-14
- [Crystal Intelligence: Inside the Silent Ransom Group leak: how ransoms were laundered](https://crystalintelligence.com/investigations/inside-the-silent-ransom-group-leak-how-ransoms-were-laundered/) — Crystal Intelligence, 2026-10-06
- [Arete: Ransomware Trends & Data Insights: November 2026](https://areteir.com/resources/ransomware-trends-data-insights-september-2026) — Arete, 2026-12-08
- [The Record: Leaked chats show Russian extortion gang sending 'agents' into US law firms](https://therecord.media/leaked-chats-show-russian-extortion-gang-sending-agents-to-law-firms) — The Record, 2026-10-08
- [CyberScoop: FBI warns US-based law firms to be on the lookout for cybercrime group that steals data in person](https://cyberscoop.com/fbi-warning-silent-ransom-group-law-firms/) — CyberScoop, 2026-05-27
- [Insurance Journal: Jones Day Law Firm Says Hackers Accessed Some Clients' Data](https://www.insurancejournal.com/news/national/2026/04/07/864660.htm) — Insurance Journal, 2026-04-07
- [BleepingComputer: Ransomware gangs move to 'callback' social engineering attacks](https://www.bleepingcomputer.com/news/security/conti-extortion-gangs-behind-surge-of-bazarcall-phishing-attacks/) — BleepingComputer, 2022-08-10
