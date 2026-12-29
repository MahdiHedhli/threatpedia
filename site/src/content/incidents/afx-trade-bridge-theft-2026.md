---
eventId: "TP-2026-0514"
title: "AFX Trade Bridge Theft of About $24.15 Million"
date: 2026-07-22
attackType: "Financial"
severity: high
sector: "Cryptocurrency"
geography: "Global"
threatActor: "TraderTraitor / UNC4899 (suspected)"
attributionConfidence: A4
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "tradertraitor"
  - "ostium-oracle-key-theft-2026"
  - "bitget-hot-wallet-theft-2026"
  - "binance-hot-wallet-theft-2026"
  - "drift-protocol-dprk-exploit-2026"
tags:
  - "cryptocurrency"
  - "afx-trade"
  - "cross-chain-bridge"
  - "arbitrum"
  - "validator-compromise"
  - "fake-recruiter"
  - "supply-chain"
  - "north-korea"
sources:
  - url: "https://www.theblock.co/post/409482"
    publisher: "The Block"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://rekt.news/afx-trade-rekt"
    publisher: "Rekt"
    publisherType: community
    reliability: R3
    publicationDate: "2026-07-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://crypto.news/afx-schedules-aug-3-goodwill-plan-following-24-15m-bridge-hack/"
    publisher: "crypto.news"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-31"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://en.cryptonomist.ch/2026/07/31/afx-bridge-exploit-recovery/"
    publisher: "The Cryptonomist"
    publisherType: media
    reliability: R3
    publicationDate: "2026-07-31"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://blocksec.com/blog/defi-security-incidents-afx-trade-ostium"
    publisher: "BlockSec"
    publisherType: research
    reliability: R2
    publicationDate: "2026-07-31"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://softstack.io/insights/july-2026-protocol-recap/"
    publisher: "Softstack"
    publisherType: research
    reliability: R2
    publicationDate: "2026-08-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.trmlabs.com/resources/blog/north-korea-has-stolen-usd-128-billion-in-crypto-usd-74-billion-of-it-in-2026"
    publisher: "TRM Labs"
    publisherType: research
    reliability: R1
    publicationDate: "2026-10-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ic3.gov/PSA/2026/PSA261217"
    publisher: "FBI Internet Crime Complaint Center"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-17"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1566.003"
    techniqueName: "Spearphishing via Service"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "AFX's post-mortem, as summarized by BlockSec and Softstack, says a developer was approached through Telegram and tricked into downloading a malicious project."
  - techniqueId: "T1204.002"
    techniqueName: "Malicious File"
    tactic: "Execution"
    attack-version: "v19"
    confidence: probable
    evidence: "Reports on the post-mortem say the developer cloned a repository whose Git configuration was malicious, which started the first-stage malware."
  - techniqueId: "T1072"
    techniqueName: "Software Deployment Tools"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The Cryptonomist and crypto.news report that the attacker used an internal Ansible-based management service to push payloads to validators."
  - techniqueId: "T1554"
    techniqueName: "Compromise Host Software Binary"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: probable
    evidence: "Reports on the post-mortem say system binaries were replaced with trojanized versions."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "About 24.15 million USDC was withdrawn from the bridge that AFX operates, according to AFX, Blockaid and BlockSec."
---

## Summary

AFX Trade, a trading platform for perpetual futures on the Arbitrum blockchain, lost about 24.15 million USDC on July 22, 2026. The money was withdrawn from a cross-chain bridge that AFX operated itself. AFX said the incident appeared to be limited to that bridge and that its trading systems, its mainnet, and the Arbitrum network were not compromised.

The withdrawal carried enough valid validator signatures to pass the bridge's own rules. AFX's later post-mortem, as reported by several outlets, traces this to a fake recruiter who persuaded an AFX developer to download a malicious project on July 9. The intruder then moved through internal systems until it could push code to some of the validators.

AFX said its findings are consistent with UNC4899, a North Korean group also called [TraderTraitor](/threat-actors/tradertraitor/). No government attribution of this theft was found. The stolen USDC was converted to about 12,467 ETH, and no recovery has been reported in the sources cited here.

## Technical Analysis

**The bridge.** The bridge released funds when validators holding at least two-thirds of the voting power had signed a withdrawal. The voting power totaled 10,000 units. BlockSec says the attacker submitted five signatures worth 7,142 units, so the contract processed the withdrawal as designed. A dispute window of about 200 seconds followed, and nobody raised a dispute, according to Rekt.

**The cause.** BlockSec, citing AFX's post-mortem, describes a software supply chain attack and not a fault in the way the contract checks signatures. It adds that blockchain data alone cannot show whether the validator keys were stolen or misused in some other way. Reports on the post-mortem describe payloads that interfered with how the validators handled consensus messages.

**The internal intrusion.** The post-mortem itself could not be opened, so this account relies on summaries by BlockSec, Softstack, crypto.news, and The Cryptonomist. They describe:

- A repository with a malicious Git configuration, which ran first-stage malware on the developer's side.
- A malicious plugin placed in the company's JFrog artifact repository. It caused repeated out-of-memory errors that staff treated as routine faults, and it survived restarts.
- System binaries replaced with trojanized versions, and malicious shared libraries.
- An attempt to erase security logs. SELinux logs survived and recorded command-and-control traffic.
- Use of an internal Ansible-based management service, which had privileged access to validator nodes.

**Audit scope.** Zellic had audited the bridge, and Rekt reports that AFX's documentation limits that audit to the bridge contract. The reported intrusion took place outside the contract.

## Attack Chain

### Stage 1: Fake Recruiter

On July 9, an attacker posing as a recruiter from "Oddium Lab" contacted an AFX developer through Telegram and persuaded them to clone a repository.

### Stage 2: Movement Into Internal Systems

The attacker moved through development systems and downloaded source code. Softstack dates the plugin planted in the artifact repository to July 16.

### Stage 3: Access to Validators

Using the internal management service, the attacker deployed payloads to a subset of the validators.

### Stage 4: Fraudulent Withdrawal

On July 22 at about 21:27 UTC, compromised validators co-signed a withdrawal of about 24.15 million USDC. Softstack says it was finalized at 21:30 UTC, after the dispute window closed.

### Stage 5: Conversion

The USDC moved from Arbitrum to Ethereum in six transfers and was swapped for about 12,467 ETH. Softstack says about 655 ETH was later laundered through THORChain into bitcoin and that the rest was spread across about 24 addresses.

## Impact Assessment

The loss was about $24.15 million, a figure that Blockaid, BlockSec, and Softstack all give. AFX suspended the bridge after detecting the incident.

AFX offered the attacker a settlement: return 70% and keep 30%. Rekt reported on July 27 that the offer had gone unanswered, and no source cited here reports that any funds came back.

On July 31, AFX said a "goodwill plan" would be presented on August 3. It had not said how users would be compensated. Searches on December 25, 2026 found no report of the plan's contents or of payments to users, so the outcome is unknown here.

The theft came one week after [Ostium](/incidents/ostium-oracle-key-theft-2026/), another trading platform on Arbitrum, lost about $23.75 million. No source cited here links the two.

## Attribution

The attribution rests on the victim and private companies:

- **AFX** said its forensic findings are consistent with outside attribution to UNC4899, according to The Cryptonomist and crypto.news.
- **zeroShadow**, a security company working with the SEAL group, called a link to UNC4899 "highly likely." Rekt described this finding as preliminary.
- **TRM Labs** wrote on October 30 that wallets laundering the proceeds of the [Bitget theft](/incidents/bitget-hot-wallet-theft-2026/) overlap with those used after the Bybit and AFX Bridge thefts, which points to TraderTraitor. It did not publish a separate analysis of AFX in that report.

The FBI warned on December 17, 2026 that TraderTraitor had used a fictitious company, CITA Lab, to approach blockchain operations staff since at least late July 2026. The described method is similar: a recruiter asks the target to clone a repository as a skills test. The notice does not mention AFX or the name Oddium Lab, so it does not confirm who was behind this theft.

## Timeline

### 2026-07-09 — Developer Approached

A fake recruiter persuades an AFX developer to clone a malicious repository, according to reports on the post-mortem.

### 2026-07-16 — Artifact Repository Compromised

Softstack dates the malicious plugin in the JFrog server to this day.

### 2026-07-22 — Funds Withdrawn

Compromised validators sign the withdrawal at about 21:27 UTC. Blockaid publicly flags the theft, and AFX suspends the bridge.

### 2026-07-23 — Settlement Offer Reported

The Block reports the offer under which the attacker could keep 30%.

### 2026-07-31 — Post-Mortem and Goodwill Plan Reported

Crypto media report AFX's findings and its plan to present measures for users on August 3.

### 2026-10-30 — TRM Labs Finds Wallet Overlap

TRM Labs reports laundering wallets shared between the Bybit, AFX Bridge, and Bitget thefts.

### 2026-12-17 — FBI Warning on Fake Recruiters

The FBI describes similar recruitment lures by TraderTraitor under a different company name.

## Remediation & Mitigation

AFX said it rebuilt affected systems, rotated operational credentials, made monitoring more sensitive, and moved production into a more isolated, segmented environment. It also planned security reviews before services restart, wider threat hunting, and staff training on social engineering.

The FBI advises crypto companies to treat unsolicited recruitment as possible social engineering, to forbid running outside code on company devices during hiring, and to use endpoint detection on every device that reaches the company network.

Bridge operators can add these general measures:

- Keep validators under separate administration, so that one management service cannot reach a signing majority.
- Hold signing keys in hardware, and check each withdrawal against an independent record of deposits before signing.
- Set limits on withdrawal size and speed, with a longer delay for large amounts.
- Monitor the dispute window around the clock, with an automatic pause when a withdrawal has no matching request.
- Treat unexplained crashes on build and artifact servers as possible intrusions, and review installed plugins.
- Compare system binaries with known good versions, and send logs to a system that administrators of the host cannot change.

## Sources & References

- [The Block: Arbitrum protocol AFX Trade hit by $24 million bridge exploit: Blockaid](https://www.theblock.co/post/409482) — The Block, 2026-07-22
- [Rekt: AFX Trade - Rekt](https://rekt.news/afx-trade-rekt) — Rekt, 2026-07-27
- [crypto.news: AFX schedules Aug. 3 goodwill plan following $24.15M bridge hack](https://crypto.news/afx-schedules-aug-3-goodwill-plan-following-24-15m-bridge-hack/) — crypto.news, 2026-07-31
- [The Cryptonomist: AFX bridge exploit recovery: North Korea stole $24M via fake job offer](https://en.cryptonomist.ch/2026/07/31/afx-bridge-exploit-recovery/) — The Cryptonomist, 2026-07-31
- [BlockSec: Newsletter - July 2026](https://blocksec.com/blog/defi-security-incidents-afx-trade-ostium) — BlockSec, 2026-07-31
- [Softstack: July 2026 Protocol Recap](https://softstack.io/insights/july-2026-protocol-recap/) — Softstack, 2026-08-07
- [TRM Labs: North Korea Has Stolen USD 12.8 Billion in Crypto, USD 7.4 Billion of It in 2026](https://www.trmlabs.com/resources/blog/north-korea-has-stolen-usd-128-billion-in-crypto-usd-74-billion-of-it-in-2026) — TRM Labs, 2026-10-30
- [FBI Internet Crime Complaint Center: North Korean TraderTraitor Operated Fictitious Company "CITA Lab" to Target Blockchain and Cryptocurrency Company DevOps Employees](https://www.ic3.gov/PSA/2026/PSA261217) — FBI Internet Crime Complaint Center, 2026-12-17
