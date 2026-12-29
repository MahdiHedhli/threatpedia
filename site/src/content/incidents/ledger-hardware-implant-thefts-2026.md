---
eventId: TP-2026-0432
title: "Ledger Hardware Wallet Implant Thefts"
date: 2026-10-09
attackType: Supply Chain
severity: high
sector: Cryptocurrency
geography: Southeast Asia, Germany
threatActor: Unknown
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-24
cves: []
relatedSlugs: []
tags:
  - "ledger"
  - "hardware-wallet"
  - "hardware-implant"
  - "supply-chain"
  - "cryptocurrency"
  - "cryptocurrency-theft"
  - "recovery-phrase"
  - "southeast-asia"
  - "singapore"
mitreMappings:
  - techniqueId: "T1195.003"
    techniqueName: "Compromise Hardware Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Ledger says attackers bought genuine devices, fitted hidden components, and returned them to distribution through resellers. Singapore police found malicious hardware components in wallets bought from local retail stores."
  - techniqueId: "T1113"
    techniqueName: "Screen Capture"
    tactic: "Collection"
    attack-version: "v19"
    confidence: possible
    evidence: "Ledger says the implant read the recovery phrase shown on the device's screen during setup. It did so with added hardware, not with software on the device."
  - techniqueId: "T1011"
    techniqueName: "Exfiltration Over Other Network Medium"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: probable
    evidence: "Ledger says the implant sent the captured words over LTE with its own eSIM."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Ledger confirmed that funds were drained from users of implanted devices, and Singapore police recorded losses of about S$3.5 million."
sources:
  - url: "https://www.ledger.com/blog-response-hardware-implant-attack"
    publisher: "Ledger"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.police.gov.sg/Media-Hub/News/2026/10/20261028_police_advisory_on_tampered_cryptocurrency_hardware_wallets"
    publisher: "Singapore Police Force"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-28"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thehackernews.com/2026/10/ledger-finds-unauthorized-hardware.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/ledger-confirms-hardware-wallet-spy-implant-behind-crypto-thefts/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.coindesk.com/tech/2026/10/13/ledger-says-spy-chip-inside-cryptobilis-ledger-devices-transmitted-wallet-keys-over-mobile-network"
    publisher: "CoinDesk"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.theblock.co/news/business/2026-10-13-ledger-confirms-hardware-implant-cryptobilis-units-mediamarkt-suspends-sales-europe-418442"
    publisher: "The Block"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://theedgemalaysia.com/node/821624"
    publisher: "The Edge Malaysia"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.zetter-zeroday.com/who-is-planting-backdoors-in-ledger-crypto-wallets/"
    publisher: "Zero Day"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bitcoinmagazine.com/news/ledger-tampered-wallets-berlin-dubai"
    publisher: "Bitcoin Magazine"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.cryptotimes.io/2026/11/20/ledger-confirms-tampered-wallets-in-berlin-dubai-as-probe-widens-beyond-asia/"
    publisher: "The Crypto Times"
    publisherType: media
    reliability: R3
    publicationDate: "2026-11-20"
    accessDate: "2026-12-25"
    archived: false
---

## Summary

Attackers fitted hidden electronics inside genuine Ledger hardware wallets, put the devices back on sale, and used them to steal cryptocurrency. The implant read the 24-word recovery phrase from the screen while a new owner set up the device and sent it out over a mobile network. Anyone who holds that phrase can control the wallet.

Thefts drew public attention on October 9, 2026, after buyers in Southeast Asia reported emptied wallets. Ledger confirmed an implant in one affected device the next day. On October 13 it said that every loss it had confirmed involved a device sold through CryptoBilis, an authorized reseller in the region. That describes where the devices were bought, not who altered them. Ledger said it was still working out who tampered with them and at what point in the supply chain, and no source reviewed offers evidence that the reseller took part.

Later findings went beyond one seller. Singapore police said on October 28 that wallets bought from some local retail stores held malicious components. In November Ledger confirmed tampered units in Berlin and was examining two from Dubai.

Ledger says its chip, operating system, and servers were not breached. It has published neither a device count nor a loss total. Outside estimates run from $86 million to about $103 million.

## Technical Analysis

**What the implant does.** According to Ledger's security lab, the Donjon, the implant is a separate part inside the wallet's case. During setup the wallet shows its recovery phrase. The implant recognizes the words on the screen and sends them over LTE with its own eSIM. Ledger says it does not change the security chip, the operating system, transactions, or signatures.

**Why normal checks miss it.** Ledger's Genuine Check verifies the security chip. Because that chip is original, the check cannot detect hardware added around it, BleepingComputer reported. Neither the packaging nor a successful setup shows that a device is untouched.

**Affected models.** Ledger has not published a list. In November it named one affected Nano Gen5 from Southeast Asia and said it had not yet identified every model involved in Berlin. Independent researchers told the publication Zero Day that they found implants mostly in the Nano X, in several designs. Mark Karpelès of Tibane Labs also reported one in a Ledger Flex. Ledger has not confirmed all of those findings.

**Earlier warnings.** Hardware researcher Joe Grand told Zero Day that he found implants in several Nano X wallets and in four of eight Ledger devices bought from online sellers in Thailand. He reported his findings to Ledger on March 4, 2026. Ledger did not answer that publication's questions. Its October 15 post does not say when it first learned of the implants.

## Attack Chain

### Stage 1: Genuine devices bought and modified

Ledger says a criminal group bought real devices, opened them, and installed custom components.

### Stage 2: Devices returned to sale

The modified units went back into distribution through resellers. Ledger said returned products may have been resold or stock obtained from illegitimate sources. How the units reached each seller has not been established.

### Stage 3: Recovery phrase captured

The owner set up the wallet as usual. The implant read the recovery phrase from the screen.

### Stage 4: Phrase sent out

The words were sent over the mobile network to servers run by the attackers.

### Stage 5: Wallets emptied

The attackers recreated the wallets and moved the funds. Ledger describes one coordinated operation prepared over many months, with separate systems for collecting phrases, draining wallets, and laundering.

## Impact Assessment

**Losses.** All large totals come from outside analysts, and Ledger says it has not verified them. The figures reported include $86 million from the investigator known as Specter, about $102 million from the analytics firm Bitquery, and up to $103 million from the research group YFarmX. Bitquery separately put November thefts in Berlin and Dubai at about $1.68 million from 16 wallets. That count includes owners who have not come forward.

**Official figure.** Singapore police recorded at least two cases since September 10, 2026, with losses of about S$3.5 million.

**Recovered or frozen funds.** CoinDesk reported that Tether froze $10 million in USDT tied to the thefts.

**Sales.** Ledger asked sellers in Indonesia, Singapore, Thailand, the Philippines, Vietnam, Malaysia, and Hong Kong to suspend sales. In Europe, MediaMarktSaturn paused sales of Ledger devices after a customer in Germany reported an implant. Ledger said in October that the European stock it inspected was clean, before it confirmed the Berlin units in November. Two other wallet makers, OneKey and Trezor, removed CryptoBilis from their lists of authorized sellers, in Trezor's case as a precaution. OneKey said it had no reports of losses among its users, and Trezor said there was no evidence that its products were affected.

## Attribution

No person or group has been named by Ledger or by police. Ledger describes the attackers as a "highly organized criminal group."

**The reseller.** What Ledger has stated is narrow: confirmed losses as of October 13 involved devices sold through CryptoBilis, and it asked the company to stop selling. CryptoBilis paused sales of all hardware wallets and said it was cooperating with the investigation. One of its founders said the business was sold earlier in 2026, that management was handed over in March, and that the founders were not involved. In the sources reviewed, neither Ledger nor police accuse the company, its founders, or its new owner of tampering with devices. Zero Day reported in October that no evidence tied anyone at CryptoBilis to the implants or the thefts.

**Other sellers.** The Singapore police advisory does not name the stores. Ledger was working with its distribution partners to learn how the Dubai units entered circulation. As of November 18, Ledger had no confirmed case of a tampered device bought from its own website.

## Timeline

### 2026-03-04 — Researcher reports implants

Joe Grand says he told Ledger on this date about implants he had found in its wallets.

### 2026-09-10 — Start of Singapore cases

Singapore police count at least two reports from this date onward.

### 2026-10-09 — Thefts become public

Ledger opens an investigation and asks CryptoBilis to stop selling and shipping its devices.

### 2026-10-13 — Implant described

Ledger explains how the implant works, ties its confirmed losses to devices sold through CryptoBilis, and asks sellers across Southeast Asia and Hong Kong to suspend sales.

### 2026-10-15 — Ledger publishes its response

It says attackers bought and modified genuine devices, and announces new rules for sellers.

### 2026-10-28 — Singapore police advisory

Police say tampered wallets were bought from some retail stores in Singapore.

### 2026-11-18 — Cases outside Southeast Asia

Ledger confirms a few tampered units in Berlin and an investigation of two in Dubai. It treats them as part of the same incident and expects to find more.

## Remediation & Mitigation

**For owners of devices bought from third parties in Southeast Asia or Dubai, or in Berlin since January 2026:**

- If the device is unused, do not set it up. Contact Ledger through its official support site.
- If it has been set up, create a new wallet with a new recovery phrase on a device from a trusted source and move the funds there. Never enter the old recovery phrase or reuse the old passphrase on the new device, because the attackers may already know them.
- Do not open the case. Opening can destroy evidence. Ledger offered X-ray inspection at its factory in France for a limited time.
- If funds are missing, file a police report and keep the device, packaging, and receipt.
- Ignore unsolicited offers to check a wallet or recover funds. No support agent needs a recovery phrase.

**For any buyer:** Buy directly from the maker where possible. A successful authenticity check is useful but does not rule out added hardware.

**For makers and sellers:** Never resell returned units, even when sealed. Keep stock where customers cannot reach it, and record serial numbers from factory to sale. Ledger says its products will now be kept off shelves and handed over at purchase.

## Sources & References

- [Ledger: Ledger's Response to the Hardware Implant Attack](https://www.ledger.com/blog-response-hardware-implant-attack) — Ledger, 2026-10-15
- [Singapore Police Force: Police Advisory On Tampered Cryptocurrency Hardware Wallets](https://www.police.gov.sg/Media-Hub/News/2026/10/20261028_police_advisory_on_tampered_cryptocurrency_hardware_wallets) — Singapore Police Force, 2026-10-28
- [The Hacker News: Ledger Finds Unauthorized Hardware Implant in CryptoBilis-Sold Wallet Amid Fund Theft Reports](https://thehackernews.com/2026/10/ledger-finds-unauthorized-hardware.html) — The Hacker News, 2026-10-12
- [BleepingComputer: Ledger confirms spy chip implant behind wallet crypto thefts](https://www.bleepingcomputer.com/news/security/ledger-confirms-hardware-wallet-spy-implant-behind-crypto-thefts/) — BleepingComputer, 2026-10-12
- [CoinDesk: Ledger says 'spy' chip inside CryptoBilis Ledger devices transmitted wallet keys over mobile network](https://www.coindesk.com/tech/2026/10/13/ledger-says-spy-chip-inside-cryptobilis-ledger-devices-transmitted-wallet-keys-over-mobile-network) — CoinDesk, 2026-10-13
- [The Block: Ledger confirms hardware implant in CryptoBilis reseller units as MediaMarkt suspends sales in Europe](https://www.theblock.co/news/business/2026-10-13-ledger-confirms-hardware-implant-cryptobilis-units-mediamarkt-suspends-sales-europe-418442) — The Block, 2026-10-13
- [The Edge Malaysia: Crypto wallet tampering fallout widens as OneKey drops Malaysian reseller](https://theedgemalaysia.com/node/821624) — The Edge Malaysia, 2026-10-13
- [Zero Day: Who Is Planting Backdoors in Ledger Crypto Wallets?](https://www.zetter-zeroday.com/who-is-planting-backdoors-in-ledger-crypto-wallets/) — Zero Day, 2026-10-13
- [Bitcoin Magazine: Ledger Finds Tampered Hardware Wallets in Berlin, Probes Two in Dubai](https://bitcoinmagazine.com/news/ledger-tampered-wallets-berlin-dubai) — Bitcoin Magazine, 2026-11-19
- [The Crypto Times: Ledger Confirms Tampered Wallets in Berlin, Dubai as Probe Widens Beyond Asia](https://www.cryptotimes.io/2026/11/20/ledger-confirms-tampered-wallets-in-berlin-dubai-as-probe-widens-beyond-asia/) — The Crypto Times, 2026-11-20
