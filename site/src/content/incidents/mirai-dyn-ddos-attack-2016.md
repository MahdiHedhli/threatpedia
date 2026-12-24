---
eventId: TP-2016-0002
title: Mirai / Dyn DNS DDoS Attack
date: 2016-10-21
attackType: Distributed Denial of Service
severity: critical
sector: Technology
geography: Global
threatActor: Unnamed individuals
attributionConfidence: A1
reviewStatus: draft_ai
confidenceGrade: A
generatedBy: kernel-k
generatedDate: 2026-05-08
cves: []
relatedSlugs: []
tags:
  - mirai
  - dyn
  - dns
  - ddos
  - iot
  - botnet
  - internet-infrastructure
sources:
  - url: https://www.justice.gov/opa/pr/individual-pleads-guilty-participating-internet-things-cyberattack-2016
    publisher: U.S. Department of Justice
    publisherType: government
    reliability: R1
    publicationDate: "2020-12-09"
    accessDate: "2026-12-24"
    archived: false
  - url: https://faculty.cc.gatech.edu/~mbailey/publications/usesec17_mirai.pdf
    publisher: USENIX Security Symposium
    publisherType: research
    reliability: R1
    publicationDate: "2017-08-16"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.justice.gov/archives/opa/pr/justice-department-announces-charges-and-guilty-pleas-three-computer-crime-cases-involving
    publisher: U.S. Department of Justice
    publisherType: government
    reliability: R1
    publicationDate: "2017-12-13"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.justice.gov/usao-ak/pr/hackers-cooperation-fbi-leads-substantial-assistance-other-complex-cybercrime
    publisher: U.S. Department of Justice
    publisherType: government
    reliability: R1
    publicationDate: "2018-09-18"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.thousandeyes.com/blog/dyn-dns-ddos-attack/
    publisher: ThousandEyes
    publisherType: vendor
    reliability: R1
    publicationDate: "2016-10-25"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.computerworld.com/article/1669928/ddos-attack-on-dyn-came-from-100000-infected-devices.html
    publisher: Computerworld
    publisherType: media
    reliability: R2
    publicationDate: "2016-10-26"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1498.001
    techniqueName: "Direct Network Flood"
    tactic: Impact
    attack-version: "v19"
    confidence: confirmed
    evidence: "The 2017 USENIX paper records SYN, ACK, and GRE IP floods against Dyn."
    notes: Most commands were TCP SYN floods against port 53, the DNS port.
  - techniqueId: T1584.005
    techniqueName: "Botnet"
    tactic: Resource Development
    attack-version: "v19"
    confidence: confirmed
    evidence: "The plea announced by the Justice Department covers creating a botnet from a Mirai variant."
    notes: The botnet consisted of compromised Internet-connected devices.
  - techniqueId: T1078.001
    techniqueName: "Default Accounts"
    tactic: Initial Access
    attack-version: "v19"
    confidence: confirmed
    evidence: "The USENIX paper describes Mirai logging in over Telnet with a list of 62 username and password pairs."
    notes: This is how devices were recruited, not how Dyn was attacked.
---

## Summary

On October 21, 2016, a botnet of hijacked cameras, video recorders, and routers flooded Dyn, a New Hampshire company that ran domain name (DNS) service for many large websites. Twitter, Amazon, PayPal, Netflix, Spotify, GitHub, and others could not be reached, or worked only at times, for several hours.

The devices were infected with a variant of Mirai, malware whose source code had been published three weeks earlier. In December 2020 a person who was a minor at the time of the offense pleaded guilty in U.S. federal court to taking part in the attack. The Justice Department said the target was Sony's PlayStation Network and that Dyn was hit as a result. The court has not released the person's name.

The three creators of the original Mirai pleaded guilty in a separate case; the announcement of their pleas does not mention Dyn.

## Technical Analysis

DNS turns a website's name into the address computers use. Dyn answered those requests for its customers. When its servers were overloaded, the customers' own systems were still running, but users' devices could not find them unless the address was already stored nearby.

Mirai scanned the Internet for devices that accepted Telnet connections on TCP ports 23 and 2323, and tried a list of 62 factory-set usernames and passwords. Its source code was released on September 30, 2016, which allowed others to build their own botnets.

Researchers who tracked Mirai for seven months published details of the Dyn attack at the USENIX Security Symposium in 2017. They attributed it to one group of Mirai servers, which they called Cluster 6 and which was separate from the original botnet. They recorded:

- 23 attack commands against Dyn between 11:07 and 16:55 UTC, at first mostly short SYN floods on the DNS port, then attacks lasting one and five hours; and
- a further 10-hour command against Dyn and PlayStation systems from 22:17 UTC.

They compared 107,000 addresses that attacked Dyn with addresses they had seen scanning for Mirai; 71 percent matched. Dyn's own estimate was about 100,000 devices, with Mirai as the main source. ThousandEyes had earlier passed on a Dyn figure of tens of millions of addresses, and noted that the number of real devices was likely to be much lower.

## Attack Chain

### Stage 1: Building the Botnet

In September and October 2016 the group used a Mirai variant to take over devices that still had default passwords.

### Stage 2: Attack on PlayStation Name Servers

The operators aimed at Sony's gaming network. The researchers found that PlayStation name server addresses in the attack commands belonged to Dyn.

### Stage 3: Overload at Dyn

The floods disrupted Dyn's service for its other customers as well.

### Stage 4: Recovery

ThousandEyes measured disruption over about 18 hours.

## Impact Assessment

ThousandEyes found that 25 to 75 percent of queries to Dyn went unanswered during the worst phase, when the effects were worldwide. In a single hour it saw more than 1,200 affected domains among those it monitored.

The Justice Department named Twitter, Amazon, PayPal, Tumblr, Netflix, and Southern New Hampshire University among the affected sites. Sony estimated its lost net revenue at about $2.7 million. The sources cited here give no reliable total for other companies and report no theft of data.

## Attribution

On December 9, 2020, the Justice Department announced that an individual had pleaded guilty to acts of federal juvenile delinquency: conspiring with others to commit computer fraud and abuse by operating a botnet and intentionally damaging a computer. According to the department, the group wanted to take the PlayStation Network offline for a sustained period. The name was withheld because the person was a minor at the time. Sentencing was set for January 7, 2021; no public record of the outcome was found.

This matches the 2017 research, which concluded that the attack was not aimed only at Dyn and that the operator was probably targeting gaming systems.

Paras Jha, Josiah White, and Dalton Norman pleaded guilty in December 2017 to creating and running the original Mirai botnet. The Justice Department's announcement does not mention Dyn. In September 2018 each was sentenced to five years of probation and 2,500 hours of community service, and they were ordered to pay $127,000 in restitution, after helping the FBI with other cases.

## Timeline

### 2016-08-01 — First Mirai Scan Seen

Researchers recorded a first test scan.

### 2016-09-30 — Source Code Released

Mirai's source code was posted publicly. The Justice Department says Jha posted it.

### 2016-10-21 — Dyn Attacked

The first commands were sent at 11:07 UTC, and new attacks continued into the night.

### 2016-10-26 — Dyn's Estimate

Dyn put the number of devices at about 100,000, according to Computerworld.

### 2017-12-13 — Mirai Creators' Pleas Announced

Three men admitted creating the original Mirai botnet.

### 2018-09-18 — Mirai Creators Sentenced

The court imposed probation, community service, and restitution.

### 2020-12-09 — Guilty Plea for the Dyn Attack

The Justice Department announced the plea of a person who had been a minor in 2016.

## Remediation & Mitigation

For companies that depend on outside DNS service:

- Use two independent DNS providers for important domains, and test that each can carry the load alone.
- Set record lifetimes with an outage in mind; longer lifetimes keep more users connected.
- List shared providers, such as DNS and content delivery networks, in continuity plans.

For owners and makers of connected devices:

- Change default passwords and turn off Telnet and other remote access that is not needed.
- Restart an infected device to clear Mirai, which does not survive a reboot, and change its password before reconnecting it, or it can be infected again.
- Keep devices off the public Internet where possible, and replace those that no longer get updates.
- Watch for devices that scan TCP ports 23 and 2323.

An earlier version said that no one had been held responsible for the attack on Dyn. That was corrected on 2026-12-24, because of the guilty plea announced in December 2020.

## Sources & References

- [U.S. Department of Justice: Individual Pleads Guilty to Participating in Internet-of-Things Cyberattack in 2016](https://www.justice.gov/opa/pr/individual-pleads-guilty-participating-internet-things-cyberattack-2016) — U.S. Department of Justice, 2020-12-09
- [USENIX Security Symposium: Understanding the Mirai Botnet](https://faculty.cc.gatech.edu/~mbailey/publications/usesec17_mirai.pdf) — USENIX Security Symposium, 2017-08-16
- [U.S. Department of Justice: Justice Department Announces Charges and Guilty Pleas in Three Computer Crime Cases Involving Significant DDoS Attacks](https://www.justice.gov/archives/opa/pr/justice-department-announces-charges-and-guilty-pleas-three-computer-crime-cases-involving) — U.S. Department of Justice, 2017-12-13
- [U.S. Department of Justice: Hackers' Cooperation with FBI Leads to Substantial Assistance in Other Complex Cybercrime Investigations](https://www.justice.gov/usao-ak/pr/hackers-cooperation-fbi-leads-substantial-assistance-other-complex-cybercrime) — U.S. Department of Justice, 2018-09-18
- [ThousandEyes: The DDoS Attack on Dyn's DNS Infrastructure](https://www.thousandeyes.com/blog/dyn-dns-ddos-attack/) — ThousandEyes, 2016-10-25
- [Computerworld: DDoS attack on Dyn came from 100,000 infected devices](https://www.computerworld.com/article/1669928/ddos-attack-on-dyn-came-from-100000-infected-devices.html) — Computerworld, 2016-10-26
