---
name: "UNC6671 / BlackFile"
aliases:
  - "UNC6671"
  - "BlackFile"
  - "Cordial Spider"
  - "CL-CRI-1116"
  - "O-UNC-045"
  - "Redact"
  - "Helix"
affiliation: "Cybercriminal"
motivation: "Financial / Data Extortion"
status: active
country: "Unknown"
firstSeen: "2025"
lastSeen: "2026"
targetSectors:
  - "Financial Services"
  - "Legal"
  - "Retail"
  - "Hospitality"
  - "Technology"
  - "Transportation"
  - "Manufacturing"
  - "Real Estate"
  - "Healthcare"
  - "Insurance"
targetGeographies:
  - "North America"
  - "Australia"
  - "United Kingdom"
tools:
  - "Adversary-in-the-middle phishing pages"
  - "python-requests scripts"
  - "PowerShell scripts"
  - "Microsoft Graph API (abused)"
  - "Tox"
  - "Session"
mitreMappings:
  - techniqueId: "T1583.001"
    techniqueName: "Domains"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Google describes look-alike sign-in domains with passkey and enrollment themes."
  - techniqueId: "T1566.004"
    techniqueName: "Spearphishing Voice"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Google describes phone calls to employees by callers who pose as IT or help desk staff."
  - techniqueId: "T1557"
    techniqueName: "Adversary-in-the-Middle"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Google describes phishing pages that relay passwords and multifactor codes to the real sign-in page as the victim types."
  - techniqueId: "T1078.004"
    techniqueName: "Cloud Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Google describes stolen single sign-on accounts used to reach Microsoft 365, Okta, Zendesk, and Salesforce."
  - techniqueId: "T1098.005"
    techniqueName: "Device Registration"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Google says the group registers its own multifactor device on the victim's account."
  - techniqueId: "T1213.002"
    techniqueName: "Sharepoint"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Google describes searches of SharePoint for terms such as \"confidential\" and \"SSN.\""
  - techniqueId: "T1119"
    techniqueName: "Automated Collection"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Google describes Python and PowerShell scripts that download files in bulk, in one case more than a million."
  - techniqueId: "T1070.008"
    techniqueName: "Clear Mailbox Data"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Google says the group deletes password reset confirmations and security alerts from hacked mailboxes."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Google traced payments worth about $10.69 million to 18 BlackFile Bitcoin wallets."
attributionConfidence: A2
attributionRationale: "Google tracks the group as UNC6671 and links it to the BlackFile, Redact, Pink, Helix, and Falcon brands. CrowdStrike lists UNC6671, BlackFile, Helix, CL-CRI-1116, and O-UNC-045 as names for its Cordial Spider. No government has named the people behind it in the sources cited."
reviewStatus: "draft_ai"
generatedBy: "kernel-k"
generatedDate: 2026-05-18
tags:
  - "unc6671"
  - "blackfile"
  - "cordial-spider"
  - "redact"
  - "falcon"
  - "data-extortion"
  - "vishing"
  - "sso-phishing"
  - "saas"
  - "microsoft-365"
  - "okta"
sources:
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/unc6671-targets-financial-services-and-enterprise-cloud-environments"
    publisher: "Google Cloud"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/blackfile-vishing-extortion-operation"
    publisher: "Google Cloud"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://rhisac.org/threat-intelligence/extortion-in-the-enterprise-defending-against-blackfile-attacks/"
    publisher: "RH-ISAC"
    publisherType: research
    reliability: R1
    publicationDate: "2026-04-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.crowdstrike.com/en-us/adversaries/cordial-spider/"
    publisher: "CrowdStrike"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cyberscoop.com/crowdstrike-cordial-spider-snarky-spider-extortion-attacks/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.nacionale.com/en/articles/is-falcon-behind-csg-cyberattack-who-is-falcon-extortion-group-leak-site"
    publisher: "Nacionale"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.guidepointsecurity.com/blog/characterizing-infrastructure-behavior-falcon-branded-extortion/"
    publisher: "GuidePoint Security"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-18"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

UNC6671 is Google's name for a group that phones employees, tricks them into signing in on a fake page, and then steals their company's cloud data for ransom. It became known in early 2026 under the brand BlackFile. CrowdStrike calls it Cordial Spider and says it has been active since at least October 2025.

The group uses little or no malware. It takes over single sign-on accounts and copies files from Microsoft 365, Salesforce, and similar services. It then demands payment to keep the data private.

BlackFile announced its shutdown in May 2026, but the attacks did not stop. In August 2026, Google said the same people were probably behind four newer brands, Redact, Pink, Helix, and Falcon, and were still breaking into companies.

## Notable Campaigns

### January-April 2026 — BlackFile

Google says the group first sent ransom notes without a brand and adopted the BlackFile name by February 2026. Its leak site opened on February 6. RH-ISAC, an information-sharing group for retail and hospitality, and Unit 42 said those two industries had been targeted since February. Google counted dozens of targets in North America, Australia, and the United Kingdom.

### April-July 2026 — Larger Companies

Google says the group moved to large companies in manufacturing, real estate, healthcare, and insurance in April and May. Technology, transportation, and hospitality companies followed in June. In July, the focus was on private equity firms, law firms, and rating agencies.

### May-August 2026 — New Brands

The BlackFile site went offline in late April. It returned briefly on May 11 to say that BlackFile was closing "under this name." On June 27, a new site called Redact said it was the successor and claimed that a former partner had hijacked BlackFile. Google traced about $10.69 million paid to 18 BlackFile Bitcoin wallets between January 7 and May 12. Payments continued after the shutdown notice.

## Technical Capabilities

**The call.** Callers pose as the company's IT staff, often ringing an employee's personal phone. They say the employee must switch to passkeys or update multifactor authentication. The caller then sends the employee to a look-alike sign-in page.

**The sign-in.** The fake page passes the password and code to the real service as the victim types them. The attackers then add their own multifactor device to the account, so they can come back.

**The theft.** Scripts written in Python and PowerShell copy files from SharePoint and OneDrive. In one case they took more than a million. Because the scripts reuse a browser session, Microsoft 365 often logs the activity as "FileAccessed" rather than "FileDownloaded." The attackers also delete security alerts from the victim's mailbox.

**The demand.** Google says first demands usually ranged from $1 million to more than $3 million, and that the group often accepted 50 to 75 percent less. Where it could track a final payment, the average was about $750,000. The group has also sent threatening voicemails to executives and made false emergency calls that send police to employees, known as swatting.

**Defense.** Google recommends these steps:

- Use phishing-resistant sign-in, such as security keys or passkeys, for every single sign-on account.
- Allow sign-in only from company-managed devices and trusted networks.
- Alert when a new multifactor device is added after failed or abandoned prompts.
- Treat "FileAccessed" events from scripting tools as seriously as downloads.
- Alert on sign-ins from commercial VPNs or home internet proxies that do not fit the employee.

Staff should also know that IT will not call their personal phone about sign-in changes, and should have a number to call back.

## Attribution

No source cited here names the people behind the group or their country. CrowdStrike lists UNC6671, BlackFile, Helix, CL-CRI-1116, and O-UNC-045 as other names for Cordial Spider. Unit 42 says its CL-CRI-1116 overlaps with these. It assesses with moderate confidence that the attackers are likely linked to The Com, a loose network of cybercriminals. CrowdStrike also calls the group affiliated with The Com.

Google believes one coordinated group most likely runs all five brands. It adds that a split among partners, or shared phishing tools, could also explain the links. GuidePoint Security says Falcon's activity fits UNC6671. The people behind Falcon deny being connected to any brand except Redact, according to the news site Nacionale.

The group has used the name of [ShinyHunters](/threat-actors/shinyhunters/) in at least one threat. Google assesses that the two are independent. They use separate chat accounts, register domains differently, and run separate leak sites.

## MITRE ATT&CK Profile

**Resource Development**: Look-alike sign-in domains (T1583.001).

**Initial Access**: Phone calls (T1566.004) and stolen cloud accounts (T1078.004).

**Credential Access**: Fake pages that relay the sign-in as it happens (T1557).

**Persistence**: The attackers' own multifactor device (T1098.005).

**Collection**: SharePoint searches (T1213.002) and scripted bulk copying (T1119).

**Stealth**: Deleted security emails (T1070.008).

**Impact**: Ransom payments (T1657).

## Sources & References

- [Google Cloud: UNC6671 Rebrands: Multi-Brand Vishing Extortion Targets Financial Services and Enterprise Cloud Environments](https://cloud.google.com/blog/topics/threat-intelligence/unc6671-targets-financial-services-and-enterprise-cloud-environments) — Google Cloud, 2026-08-06
- [Google Cloud: Welcome to BlackFile: Inside a Vishing Extortion Operation](https://cloud.google.com/blog/topics/threat-intelligence/blackfile-vishing-extortion-operation) — Google Cloud, 2026-05-15
- [RH-ISAC: Extortion in the Enterprise: Defending Against BlackFile Attacks](https://rhisac.org/threat-intelligence/extortion-in-the-enterprise-defending-against-blackfile-attacks/) — RH-ISAC, 2026-04-23
- [CrowdStrike: Cordial Spider](https://www.crowdstrike.com/en-us/adversaries/cordial-spider/) — CrowdStrike, 2026-12-09
- [CyberScoop: Two new extortion crews are speedrunning the Scattered Spider playbook](https://cyberscoop.com/crowdstrike-cordial-spider-snarky-spider-extortion-attacks/) — CyberScoop, 2026-04-30
- [Nacionale: Is Falcon behind the CSG cyberattack? What we know about the group that listed CSG](https://www.nacionale.com/en/articles/is-falcon-behind-csg-cyberattack-who-is-falcon-extortion-group-leak-site) — Nacionale, 2026-12-21
- [GuidePoint Security: Bird Watching: Characterizing the Infrastructure and Behavior of Falcon-branded Extortion Operations](https://www.guidepointsecurity.com/blog/characterizing-infrastructure-behavior-falcon-branded-extortion/) — GuidePoint Security, 2026-08-18
