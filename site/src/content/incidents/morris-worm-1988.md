---
eventId: TP-1988-0001
title: Morris Worm Internet Outbreak
date: 1988-11-02
attackType: Malware
severity: high
sector: Research & Education
geography: United States
threatActor: Robert Tappan Morris
attributionConfidence: A1
reviewStatus: draft_ai
confidenceGrade: A
generatedBy: kernel-k
generatedDate: 2026-04-29
cves: []
relatedSlugs:
  - melissa-macro-virus-outbreak-1999
tags:
  - morris-worm
  - worm
  - unix
  - sendmail
  - finger
  - internet-history
  - cert-cc
  - computer-fraud-and-abuse-act
sources:
  - url: https://www.gao.gov/assets/imtec-89-57.pdf
    publisher: U.S. Government Accountability Office
    publisherType: government
    reliability: R1
    publicationDate: "1989-06-12"
    accessDate: "2026-12-24"
    archived: false
  - url: https://web.mst.edu/canisr/computersandthelaw/cases/morris.pdf
    publisher: U.S. Court of Appeals for the Second Circuit
    publisherType: government
    reliability: R1
    publicationDate: "1991-03-07"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.rfc-editor.org/rfc/rfc1135.html
    publisher: RFC Editor
    publisherType: research
    reliability: R1
    publicationDate: "1989-12-01"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.fbi.gov/history/famous-cases/morris-worm
    publisher: FBI
    publisherType: government
    reliability: R1
    publicationDate: "2019-07-17"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.sei.cmu.edu/history-of-innovation/fostering-growth-in-professional-cyber-incident-management/
    publisher: Carnegie Mellon Software Engineering Institute
    publisherType: research
    reliability: R1
    publicationDate: "2026-04-01"
    accessDate: "2026-12-24"
    archived: false
  - url: https://cyberlaw.stanford.edu/publications/30-years-ago-worlds-first-cyberattack-set-stage-modern-cybersecurity-challenges
    publisher: Stanford Center for Internet and Society
    publisherType: research
    reliability: R2
    publicationDate: "2018-11-01"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1210
    techniqueName: Exploitation of Remote Services
    tactic: Lateral Movement
    attack-version: "v19"
    confidence: confirmed
    evidence: "GAO and RFC 1135 describe a buffer overflow in fingerd and misuse of the sendmail debug command."
    notes: Both services were reachable over the network on affected Unix systems.
  - techniqueId: T1110.001
    techniqueName: "Password Guessing"
    tactic: Credential Access
    attack-version: "v19"
    confidence: confirmed
    evidence: "GAO and RFC 1135 report guesses from user names, a 432-word list, and the system dictionary."
    notes: Guessed passwords gave the worm access to further machines.
  - techniqueId: T1499
    techniqueName: Endpoint Denial of Service
    tactic: Impact
    attack-version: "v19"
    confidence: confirmed
    evidence: "GAO lists lost processing time as a main effect; the court describes repeated copying to the same machines."
    notes: The slowdown followed from repeated infection and was not a separate payload.
---

## Summary

The Morris worm was released from a computer at the Massachusetts Institute of Technology on the evening of November 2, 1988. It copied itself between Sun-3 and VAX computers running Berkeley Unix, and slowed or stopped machines at universities, research laboratories, and government sites. It did not destroy or alter files.

The usual figure of 6,000 infected computers, about a tenth of the Internet of the time, is an extrapolation rather than a count. The U.S. General Accounting Office (GAO, since renamed the Government Accountability Office) traced it to press accounts that applied an estimate for MIT's own machines to the whole network. A Harvard researcher who questioned users put the number at 1,000 to 3,000.

Robert Tappan Morris, a Cornell graduate student, was convicted in 1990, the first person found guilty under the Computer Fraud and Abuse Act of 1986. The outbreak also led the Defense Advanced Research Projects Agency (DARPA) to set up what became the CERT Coordination Center.

## Technical Analysis

The worm needed no user action. The 1991 appeals court ruling lists four ways in which it entered a computer:

- **sendmail.** Some versions of the mail program had been left with a debug feature that let a remote user send commands and code.
- **fingerd.** The program that answered requests for information about users did not check the length of its input. RFC 1135 says this buffer overflow worked only on VAX machines running 4.3BSD.
- **Trusted hosts.** Unix let machines on a local network trust each other without a password, and the worm used that trust.
- **Password guessing.** It tried variations on users' names, a built-in list of 432 words, and the system's own dictionary file.

Before copying itself, the worm asked a machine whether it was already infected. Morris feared that administrators would program machines to answer "yes" falsely, so he had the worm copy itself anyway every seventh time it received that answer. The court said he underestimated how often this would happen. Machines were infected again and again until they slowed or stopped.

## Attack Chain

### Stage 1: Release

Morris released the worm from an MIT computer to disguise its origin at Cornell.

### Stage 2: Entry

The worm entered other machines through sendmail, fingerd, trusted hosts, or guessed passwords.

### Stage 3: Spread

From each new machine it looked for more hosts and repeated the process.

### Stage 4: Resource Exhaustion

Many copies ran on the same machines, using up processing time. Some sites cut themselves off from the network.

## Impact Assessment

GAO recorded the first reports at 9:00 p.m. Eastern time on November 2. Thousands of systems were infected by early the next morning. The holes in sendmail and fingerd were identified on November 3, and the University of California, Berkeley posted patches that night. Most sites were clean by Friday evening, November 4, though some reportedly had not reconnected almost a month later.

The FBI names Harvard, Princeton, Stanford, Johns Hopkins, NASA, and Lawrence Livermore National Laboratory among the sites affected.

No official damage total exists, because no organization collected the figures. The estimates on record are:

- $100,000 to $10 million overall, from the Harvard researcher cited by GAO;
- $72,500 at NASA's Ames Research Center and $100,000 at Lawrence Livermore, mostly for staff time; and
- $200 to more than $53,000 at each installation, according to the appeals court.

GAO said the worm did not reach classified or operational military systems.

## Attribution

The FBI says a friend of Morris called *The New York Times* anonymously, and the paper then confirmed his identity and named him. According to the appeals court, once Morris saw what was happening he contacted a friend at Harvard, and an anonymous message explaining how to stop the worm was sent from there. The congested network delayed it until it was too late to help.

Morris was indicted in 1989 and found guilty by a jury in 1990 of violating 18 U.S.C. 1030(a)(5)(A). He was sentenced to three years of probation, 400 hours of community service, a $10,050 fine, and the cost of his supervision. In 1991 the Court of Appeals for the Second Circuit upheld the conviction (*United States v. Morris*, 928 F.2d 504). It held that the government had to prove he meant to access the computers, but not that he meant to block authorized use or cause loss.

A widely repeated account, given for example in a 2018 essay by Scott Shackelford of Indiana University, is that Morris wanted to measure the size of the Internet.

## Timeline

### 1988-11-02 — Worm Released

The worm was released from MIT at around 8:30 p.m., according to the FBI.

### 1988-11-03 — Holes Found and Patched

Researchers identified the sendmail and fingerd weaknesses, and Berkeley posted patches that night.

### 1988-11 — CERT Established

DARPA set up the Computer Emergency Response Team in mid-November at Carnegie Mellon University's Software Engineering Institute.

### 1989 — Morris Indicted

A federal indictment charged Morris under the Computer Fraud and Abuse Act.

### 1990 — Conviction and Sentence

A jury found Morris guilty. The judgment, dated May 16, 1990, imposed probation, community service, and a fine.

### 1991 — Conviction Upheld

The Second Circuit affirmed the conviction.

## Remediation & Mitigation

Sites recovered by applying the Berkeley patches, removing the worm, and, in some cases, disconnecting from the network. GAO's 1989 report called for better management of the Internet and noted that the new CERT could make recommendations but had no authority over sites.

The weaknesses the worm used have direct modern counterparts, and the general lessons are the same:

- Turn off debug features and services that are not needed.
- Patch network-facing services quickly.
- Limit trust between machines, so that one compromise does not open the rest.
- Use long, unique passwords and multifactor authentication.

## Sources & References

- [U.S. Government Accountability Office: Computer Security: Virus Highlights Need for Improved Internet Management](https://www.gao.gov/assets/imtec-89-57.pdf) — U.S. Government Accountability Office, 1989-06-12
- [U.S. Court of Appeals for the Second Circuit: United States v. Morris, 928 F.2d 504](https://web.mst.edu/canisr/computersandthelaw/cases/morris.pdf) — U.S. Court of Appeals for the Second Circuit, 1991-03-07
- [RFC Editor: RFC 1135: The Helminthiasis of the Internet](https://www.rfc-editor.org/rfc/rfc1135.html) — RFC Editor, 1989-12-01
- [FBI: Morris Worm](https://www.fbi.gov/history/famous-cases/morris-worm) — FBI, 2019-07-17
- [Carnegie Mellon Software Engineering Institute: Fostering Growth in Professional Cyber Incident Management](https://www.sei.cmu.edu/history-of-innovation/fostering-growth-in-professional-cyber-incident-management/) — Carnegie Mellon Software Engineering Institute, 2026-04-01
- [Stanford Center for Internet and Society: 30 years ago, the world's first cyberattack set the stage for modern cybersecurity challenges](https://cyberlaw.stanford.edu/publications/30-years-ago-worlds-first-cyberattack-set-stage-modern-cybersecurity-challenges) — Stanford Center for Internet and Society, 2018-11-01
