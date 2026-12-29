---
eventId: "TP-2026-0408"
title: "Country-Code Registry Hijacks Used to Obtain Certificates for Google Domains (.gh, .sl, .as, September 2026)"
date: 2026-09-22
attackType: "DNS Hijacking"
severity: high
sector: "Technology / Internet Infrastructure"
geography: "Ghana, Sierra Leone, and American Samoa"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "diginotar-certificate-authority-compromise-2011"
tags:
  - "dns-hijacking"
  - "cctld"
  - "domain-registry"
  - "tls-certificates"
  - "certificate-transparency"
  - "google"
  - "lets-encrypt"
  - "ghana"
  - "sierra-leone"
  - "american-samoa"
sources:
  - url: "https://blog.google/security/chromes-response-to-recent-cctld-registry-hijacks/"
    publisher: "Google"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://community.letsencrypt.org/t/chromes-response-to-recent-cctld-registry-hijacks/251941/2"
    publisher: "Let's Encrypt"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/10/attackers-hijack-gh-sl-and-as.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.itnews.com.au/news/attackers-hijack-cctlds-to-fake-certs-for-google-629504"
    publisher: "iTnews"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.helpnetsecurity.com/2026/10/07/google-unauthorized-https-certificates-cctld-hijacks/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://circleid.com/posts/dns-hijacks-across-three-cctlds-linked-to-32-unauthorized-https-certificates"
    publisher: "CircleID"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://techlabari.com/after-ghanas-gh-domain-hack-the-spotlight-falls-back-on-a-tense-fight-between-father-of-the-internet-in-africa-and-the-state/"
    publisher: "Tech Labari"
    publisherType: media
    reliability: R3
    publicationDate: "2026-10-12"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1584.002"
    techniqueName: "DNS Server"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: probable
    evidence: "Google says attackers compromised three third-party country-code top-level domains and modified authoritative DNS records."
  - techniqueId: "T1588.004"
    techniqueName: "Digital Certificates"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google says the attackers obtained unauthorized HTTPS certificates for several of its domains; Let's Encrypt confirmed that certificates for Google and YouTube names were issued and later revoked."
---

## Summary

In late September 2026, attackers took control of DNS records at three country-code top-level domains: .gh (Ghana), .sl (Sierra Leone), and .as (American Samoa). They used that control to obtain valid HTTPS certificates for Google and YouTube domains under those endings, and for domains of other organizations.

Google disclosed the hijacks on October 6. It said that the compromise was at the third-party country-code domains and not in its own systems, and that every domain under .gh, .sl, or .as had been at risk. Chrome blocked the unauthorized certificates it could identify, and the issuing certificate authorities revoked them.

Public counts of the certificates differ because they measure different things. The Hacker News found at least 12 for Google and YouTube names. iTnews counted 32 in total, including other organizations. Google has not published a number. It has also not said who was responsible, how the registries were breached, or whether any certificate was used against visitors.

## Technical Analysis

A certificate authority issues a basic HTTPS certificate after checking that the applicant controls the domain name. The check usually depends on DNS, either directly through a DNS record or indirectly through a web server that DNS points to. A registry sits above every domain in its zone and publishes which name servers are authoritative for each one. Someone who can change those records can answer the check for any domain under that ending, without touching the domain owner's own accounts or servers.

Google said the attackers modified authoritative DNS records and then obtained the certificates. It said it had no reason to believe the certificate authorities did anything wrong. The certificates were technically valid, because the checks saw the DNS answers that the attackers had put in place.

**The Google and YouTube certificates.** The Hacker News searched Certificate Transparency logs, the public record of issued certificates, and listed 12 certificates covering seven domains:

| Country-code domain | Names covered | First logged |
|---|---|---|
| .gh | google.com.gh, youtube.com.gh | September 22 |
| .sl | google.sl, google.com.sl, youtube.sl | September 25 |
| .as | google.as, youtube.as | September 27 |

Let's Encrypt issued 11 of them and ZeroSSL issued one. Several were wildcard certificates, which cover every subdomain of a name. In the logs the outlet reviewed, other certificates for google.com.gh, google.sl, and google.as came from Google's own certificate authority. The outlet searched only a limited set of names and said the real total could be higher.

**The wider count.** iTnews compared the transparency logs with Chrome's block list and found 32 certificates issued between September 22 and 27. Besides Let's Encrypt and ZeroSSL, it found one from Cloudflare's certificate authority for a domain of another large technology company, which it did not name. CircleID noted that the figure of 32 had not been independently reproduced.

## Attack Chain

### Stage 1: Compromise at the registry level

The attackers gained the ability to change records for .gh, .sl, and .as. Google said the three country-code domains themselves were compromised. It did not say which part of each registry's operation was breached or how.

### Stage 2: DNS changes

Authoritative DNS records were altered so that validation checks for chosen domains reached answers controlled by the attackers.

### Stage 3: Certificate issuance

Certificates were requested in short bursts, one country-code domain at a time. iTnews found that most of those issued on each of the three days came within about 90 minutes.

### Stage 4: Possible use

A valid certificate combined with redirected DNS would let an attacker impersonate a site and read what visitors send to it. No source reviewed reports that this happened. The Hacker News noted that Google's post did not address the question.

## Impact Assessment

**Google.** Seven Google and YouTube domains are named in the public log searches. Google said the incidents did not involve a compromise of its systems.

**Other organizations.** Google said the logs pointed to several leading global brands and widely used online services. It contacted those it could reach and did not name them.

**All domains under the three endings.** Any organization with a .gh, .sl, or .as name was exposed while the records were under hostile control. Google warned that it could not guarantee it had found every affected domain.

**Users.** Google said Chrome users did not need to take any action. Its block list protects only Chrome, so users of other browsers and applications depended on revocation. According to The Hacker News, revocation came between about a day and a half and nearly a week after each certificate was first logged.

## Attribution

No person or group has been publicly identified, and no government has assigned responsibility. iTnews suggested that the Cloudflare-issued certificate could offer investigators a lead, because issuance there requires a domain to be added to a Cloudflare account. That is the outlet's observation and not a finding.

The registry operators have not given a public account in the sources reviewed. iTnews asked all three and received no reply before publication. Tech Labari, a Ghanaian outlet, wrote on October 12 that neither the .gh registry operator nor Ghana's Cyber Security Authority had issued a statement, and that the communications ministry had not answered its questions. The cause of each compromise remains unknown.

The method resembles earlier DNS-level attacks. iTnews pointed to the Sea Turtle operation, described by Cisco Talos in 2019, and to a 2012 breach of Pakistan's registry. It did not claim a connection.

## Timeline

### 2026-09-22 — First certificates for .gh names

Unauthorized certificates for google.com.gh and youtube.com.gh appear in public logs.

### 2026-09-25 — Sierra Leone names follow

Certificates are issued for Google and YouTube names under .sl.

### 2026-09-26 — First revocations

The two .gh certificates and the ZeroSSL certificate listed by The Hacker News are revoked.

### 2026-09-27 — American Samoa names follow

Certificates are issued for google.as and youtube.as.

### 2026-10-01 — Remaining listed certificates revoked

The other nine certificates on The Hacker News list are revoked.

### 2026-10-06 — Google discloses the hijacks

Google says it became aware of the hijacks the week before, and describes the Chrome blocks and revocations.

### 2026-10-07 — Let's Encrypt confirms issuance

A Let's Encrypt staff member confirms on the community forum that certificates for Google and YouTube were issued and have been revoked.

### 2026-10-08 — Wider count published

iTnews reports 32 certificates across Google and other organizations.

## Remediation & Mitigation

Chrome blocked the certificates through CRLSets, its mechanism for emergency certificate blocking. The Hacker News reported that by October 7 all seven Google and YouTube domains had a CAA record naming only Google's certificate authority.

Google's advice for domain owners:

- Monitor Certificate Transparency logs for every domain, including parked names and regional variants. Owners of .gh, .sl, and .as names should review recent entries for certificates they did not request.
- Publish restrictive CAA records that name the permitted certificate authority and, where supported, bind issuance to a specific account and validation method.
- Do not rely on browser blocking to protect users.

CAA records have a limit that Google acknowledged: they cannot stop issuance during an active DNS hijack, because the attacker controls the answers. Their value comes afterward. Certificate authorities may reuse a completed domain check for a period, currently up to 200 days under industry rules cited by The Hacker News, so a strict record blocks new certificates based on a check that passed during the hijack.

Anyone who finds an unexpected certificate can report it to the issuing authority. The industry rules require it to investigate and give initial findings within 24 hours.

General precautions for organizations that depend on small country-code domains include keeping an inventory of those names, watching for unexpected changes to name server records, and asking whether the registry offers a lock that requires manual approval for changes.

## Sources & References

- [Google: Chrome's Response to Recent ccTLD Registry Hijacks](https://blog.google/security/chromes-response-to-recent-cctld-registry-hijacks/) — Google, 2026-10-06
- [Let's Encrypt: Chrome's Response to Recent ccTLD Registry Hijacks](https://community.letsencrypt.org/t/chromes-response-to-recent-cctld-registry-hijacks/251941/2) — Let's Encrypt, 2026-10-07
- [The Hacker News: Attackers Hijack .gh, .sl, and .as Registries to Obtain Certificates for Google Domains](https://thehackernews.com/2026/10/attackers-hijack-gh-sl-and-as.html) — The Hacker News, 2026-10-07
- [iTnews: Attackers hijack ccTLDs to fake certs for Google](https://www.itnews.com.au/news/attackers-hijack-cctlds-to-fake-certs-for-google-629504) — iTnews, 2026-10-08
- [Help Net Security: Hackers hijack three country-code domain registries, obtain HTTPS certificates for Google domains](https://www.helpnetsecurity.com/2026/10/07/google-unauthorized-https-certificates-cctld-hijacks/) — Help Net Security, 2026-10-07
- [CircleID: DNS Hijacks Across Three ccTLDs Linked to 32 Unauthorized HTTPS Certificates](https://circleid.com/posts/dns-hijacks-across-three-cctlds-linked-to-32-unauthorized-https-certificates) — CircleID, 2026-10-08
- [Tech Labari: After Ghana's .gh Domain Hack, The Spotlight Falls Back On a Tense Fight Between "Father Of The Internet in Africa" and the State](https://techlabari.com/after-ghanas-gh-domain-hack-the-spotlight-falls-back-on-a-tense-fight-between-father-of-the-internet-in-africa-and-the-state/) — Tech Labari, 2026-10-12
