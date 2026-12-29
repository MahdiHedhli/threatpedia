---
eventId: "TP-2026-0571"
title: "Paragon Spyware Found on Thai Opposition Leader's iPhone"
date: 2026-12-10
attackType: "Espionage"
severity: high
sector: "Government & Political Organizations"
geography: "Thailand"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "operation-triangulation-ios-spyware-campaign-2019-2023"
  - "russian-intelligence-signal-whatsapp-account-compromise-2026"
  - "iranian-mois-heavygram-spyware-dissidents-2026"
tags:
  - "paragon"
  - "graphite"
  - "mercenary-spyware"
  - "ios"
  - "iphone"
  - "thailand"
  - "citizen-lab"
  - "politicians"
  - "apple-threat-notification"
sources:
  - url: "https://citizenlab.ca/research/thai-opposition-leader-hacked-with-paragon-spyware-during-2026-elections/"
    publisher: "The Citizen Lab"
    publisherType: research
    reliability: R1
    publicationDate: "2026-12-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://citizenlab.ca/research/first-forensic-confirmation-of-paragons-ios-mercenary-spyware-finds-journalists-targeted/"
    publisher: "The Citizen Lab"
    publisherType: research
    reliability: R1
    publicationDate: "2025-06-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://citizenlab.ca/research/a-first-look-at-paragons-proliferating-spyware-operations/"
    publisher: "The Citizen Lab"
    publisherType: research
    reliability: R1
    publicationDate: "2025-03-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://whtc.com/2026/12/10/thai-opposition-leader-targeted-by-paragon-spyware-watchdog-says/"
    publisher: "Reuters via WHTC"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/researchers-find-novel-paragon-spyware-persistent-snooping-thailand"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thaipublica.org/2026/12/no-confidence-debate-ep10-natthaphong-ruengpanyawut/"
    publisher: "ThaiPublica"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bangkokbiznews.com/politics/1264464"
    publisher: "Krungthep Turakij"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.thestar.com.my/aseanplus/aseanplus-news/2026/11/04/thai-opposition-leader-targeted-in-spyware-attack-party"
    publisher: "The Star / AFP"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.thaiexaminer.com/thai-news-foreigners/2026/11/04/two-opposition-leaders-received-warnings-about-spyware-on-their-phones-as-ministers-deny-involvement/"
    publisher: "Thai Examiner"
    publisherType: media
    reliability: R3
    publicationDate: "2026-11-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.naewna.com/n/politics/147878/"
    publisher: "Naewna"
    publisherType: media
    reliability: R3
    publicationDate: "2026-11-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://techcrunch.com/2025/02/04/spyware-maker-paragon-confirms-u-s-government-is-a-customer/"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R2
    publicationDate: "2025-02-04"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1005"
    techniqueName: "Data from Local System"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "The Citizen Lab says the spyware can upload call history and chat messages from apps such as Signal and WhatsApp. This describes a capability; the brief does not list what was taken from this phone."
  - techniqueId: "T1554"
    techniqueName: "Compromise Host Software Binary"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: possible
    evidence: "The Citizen Lab says the February 2026 infections modified files within the phone's operating system and that functions were set to survive restarts and iOS updates. It does not say which files were changed."
---

## Summary

The iPhone of Natthaphong Ruengpanyawut, who leads Thailand's People's Party and the parliamentary opposition, was compromised with Paragon's commercial spyware at least five times between February and June 2026. The Citizen Lab at the University of Toronto published that finding on December 10, 2026. It examined the phone at his request and named him with his consent.

**Who ordered it is not proven.** The Citizen Lab attributes the spyware to Paragon with high confidence, but it does not name the Paragon customer that used it. Natthaphong himself has said there is still no evidence of who used it.

**The spyware was built to stay.** Some of its functions were set to survive restarts and iOS updates, so the usual advice to restart and update may not have removed it.

**Responses.** Neither Paragon nor its parent company had answered reporters' questions when the findings were published. The Thai government had already rejected suggestions of state involvement in November, before the spyware was identified. It had not answered Reuters' questions about the new findings. Searches on December 25, 2026, found no later statement from either side.

## Technical Analysis

**How the spyware was identified.** The Citizen Lab found two sets of traces on the phone. It calls one, a pattern of activity, PRETZELBATH. It calls the other, a group of lasting changes to iOS, PRETZELBASKET. The researchers first saw both while examining phones in Italy. They confirmed those cases in 2025 and attributed them to Paragon.

**What the February infections did.** They changed files within the phone's operating system. The later break-ins made use of those changes. The purpose of the three later events is not established. The Citizen Lab suggests they may have updated the implant, removed traces, or added functions.

**What the spyware can reach.** The Citizen Lab says it can take over functions inside iOS to upload call history and chat messages, including from Signal and WhatsApp. End-to-end encryption does not protect messages from software running on the phone itself. The brief does not list which of Natthaphong's messages were taken.

**How it got in.** The researchers assess that the February access came through an Apple service, which they do not name. They say Apple has since made changes that mitigate the routes used. The brief gives no CVE or iOS version, and it does not say whether the user had to do anything. Natthaphong told parliament that the attack needed no click.

**How this differs from the Italian cases.** In June 2025 the Citizen Lab reported that a zero-click flaw, CVE-2025-43200, had been used against a journalist's iPhone, and that Apple had fixed it in iOS 18.3.1. No source reviewed says that flaw was used in Thailand.

## Attack Chain

### Stage 1: Entry

The spyware reached the iPhone on or around February 4, 2026, through an Apple service, according to the Citizen Lab's assessment.

### Stage 2: Changes to iOS

The February infections altered operating system files, which helped the spyware persist and supported later access.

### Stage 3: Repeated Activity

A second infection is dated to on or around February 9, and further break-ins to on or around March 13, May 19, and June 26. The researchers do not rule out others.

### Stage 4: Possible Continued Access

The operator may have kept access from February until forensic collection began in November 2026. The Citizen Lab says the infection may even have continued after that.

## Impact Assessment

**One confirmed victim.** Natthaphong is the only person whose phone the brief confirms as infected. The Citizen Lab, working with the Thai groups iLaw and Digital Reach, says its investigation continues.

**A second politician was warned, not confirmed as infected.** Abhisit Vejjajiva, the Democrat Party leader and a former prime minister, said publicly in November that Apple had also warned him. According to Thai Examiner, he said a first check of his phone found no sign of a successful intrusion. A full forensic examination had not been completed at that point.

**Timing.** The Citizen Lab lists the dates beside political events. The first two fall just before and just after the February 2026 general election. The others fall near parliament's opening, a court petition, and local elections. The Citizen Lab says the dates correspond closely with key moments in Thai politics. That does not identify who was spying.

**Confidentiality.** A party leader's calls and chats also expose colleagues, sources, and members of the public who contacted them. None of the sources measures that exposure.

## Attribution

**The spyware maker: high confidence.** The Citizen Lab attributes the infections to Paragon. No second laboratory's confirmation was found.

**The operator: unknown.** The Citizen Lab says it is not attributing the infection to a particular Paragon customer at this time. It found a Thai phone number on the device that it associates with the attacker. That is a lead, but it does not show who used the number or for whom. Natthaphong told parliament that two Thai numbers were used; the brief mentions one.

**What the target says.** Natthaphong said in a Facebook post reported by Krungthep Turakij that there is still no evidence of who used the spyware, whether the government or any agency. In parliament he also raised the possibility of a foreign government. He has argued that only governments can obtain such tools.

**What Paragon says.** Reuters reported that Paragon did not immediately respond, and The Record received no reply from its parent company, RedLattice. The company's general position dates from February 2025, when its executive chairman told TechCrunch that it licenses its technology to a select group of democracies. He said its terms prohibit unlawful targeting of journalists and civil society. The statement did not concern Thailand. The Citizen Lab's March 2025 survey of suspected Paragon deployments did not mention the country either, which does not rule it out as a customer.

**What Thai officials say.** These answers came in early November, after the Apple alerts and before the Citizen Lab report:

- Government spokesman Ekkapob Pianpises called the suggestions of state involvement "baseless." He said the current and previous budgets held no money for Pegasus, a different company's spyware.
- Digital Economy Minister Chaichanok Chidchob said the alerts did not show which tool was used, and that his ministry had no evidence linking them to Thai security agencies.
- Defense Ministry spokesman Rear Admiral Surasan Kongsiri said no spyware is used in his own area of responsibility. He added that he could not speak for other agencies.

## Timeline

### 2025-06-12 — Italian Cases Tied to Paragon

The Citizen Lab reports forensic confirmation that two journalists were targeted with Paragon's spyware. It later says that work on cases in Italy is where it first saw the traces found in Thailand.

### 2026-02-04 — First Known Infection

The earliest dated infection of Natthaphong's phone, two days before his party's final election rally.

### 2026-02-09 — Second Infection

Activity is recorded the day after the general election.

### 2026-03-13 — Third Compromise

This is the day before parliament first sits.

### 2026-05-19 — Fourth Compromise

The date matches a petition to the Constitutional Court over an emergency decree.

### 2026-06-26 — Fifth Compromise

The last compromise dated in the brief comes two days before local elections.

### 2026-11-03 — Apple Alert Made Public

Natthaphong posts an Apple threat notification. His party says it arrived that day; The Record dates Apple's warning to October. The government spokesman rejects claims of state involvement.

### 2026-12-07 — Another Alert

Natthaphong later tells parliament that Apple warned him again that night. He describes it as a possible sixth attack. The Citizen Lab brief does not list it.

### 2026-12-10 — Findings Published

The Citizen Lab releases its brief, and Natthaphong describes the results in a parliamentary debate.

## Remediation & Mitigation

**For people at risk, such as politicians, journalists, and activists:**

- Treat an Apple threat notification as serious and get expert help. The Citizen Lab's June 2025 report points to Access Now's Digital Security Helpline and Amnesty International's Security Lab.
- Ask for that help before wiping or replacing the phone, so that evidence is kept.
- Install iOS updates promptly. They close known entry routes, even though an update alone may not remove an implant like this one.
- Consider Apple's Lockdown Mode, which limits features that attackers can use. Abhisit said he turned it on after his alert. No source reviewed tests it against this spyware.

**For organizations that support them:**

- Do not treat a restart, an update, or a clean first check as proof that a phone is safe.
- After a confirmed infection, move sensitive work to a new device, and review which accounts and conversations were open on the old one.
- Warn close contacts, since their messages may have been read.

The Citizen Lab brief names its two sets of traces but, in the text reviewed, gives no file names or network addresses to search for.

## Sources & References

- [The Citizen Lab: Thai Opposition Leader Hacked With Paragon Spyware During 2026 Elections](https://citizenlab.ca/research/thai-opposition-leader-hacked-with-paragon-spyware-during-2026-elections/) — The Citizen Lab, 2026-12-10
- [The Citizen Lab: Graphite Caught: First Forensic Confirmation of Paragon's iOS Mercenary Spyware Finds Journalists Targeted](https://citizenlab.ca/research/first-forensic-confirmation-of-paragons-ios-mercenary-spyware-finds-journalists-targeted/) — The Citizen Lab, 2025-06-12
- [The Citizen Lab: Virtue or Vice? A First Look at Paragon's Proliferating Spyware Operations](https://citizenlab.ca/research/a-first-look-at-paragons-proliferating-spyware-operations/) — The Citizen Lab, 2025-03-19
- [Reuters via WHTC: Thai opposition leader targeted by Paragon spyware, watchdog says](https://whtc.com/2026/12/10/thai-opposition-leader-targeted-by-paragon-spyware-watchdog-says/) — Reuters via WHTC, 2026-12-10
- [The Record: Researchers find novel Paragon spyware allowing unique 'persistent' snooping](https://therecord.media/researchers-find-novel-paragon-spyware-persistent-snooping-thailand) — The Record, 2026-12-10
- [ThaiPublica: 'ณัฐพงษ์' ปิดฉากอภิปรายไม่ไว้วางใจ ชี้ 4 วัน เปิดภาพ 'ระบอบสีน้ำเงิน' กินรวบ-ปล้นเรียบ-ปรนเปรอผู้มีพระคุณ จี้ สส. ทุกพรรคลงมติถอนรากอำนาจ 'อนุทิน'](https://thaipublica.org/2026/12/no-confidence-debate-ep10-natthaphong-ruengpanyawut/) — ThaiPublica, 2026-12-10
- [Krungthep Turakij: 'ณัฐพงษ์' เผยผลตรวจมือถือ พบหลักฐาน ปี 69 ถูกสปายแวร์โจมตี 5 ครั้ง](https://www.bangkokbiznews.com/politics/1264464) — Krungthep Turakij, 2026-12-11
- [The Star / AFP: Thai opposition leader targeted in spyware attack: party](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/11/04/thai-opposition-leader-targeted-in-spyware-attack-party) — The Star / AFP, 2026-11-04
- [Thai Examiner: Two opposition leaders receive alerts about spyware on their phones as ministers deny involvement](https://www.thaiexaminer.com/thai-news-foreigners/2026/11/04/two-opposition-leaders-received-warnings-about-spyware-on-their-phones-as-ministers-deny-involvement/) — Thai Examiner, 2026-11-04
- [Naewna: 'กองทัพ' ยัน ไม่มีการใช้ "สปายแวร์" เจาะข้อมูลล้วงความลับนักการเมือง](https://www.naewna.com/n/politics/147878/) — Naewna, 2026-11-04
- [TechCrunch: Spyware maker Paragon confirms US government is a customer](https://techcrunch.com/2025/02/04/spyware-maker-paragon-confirms-u-s-government-is-a-customer/) — TechCrunch, 2025-02-04
