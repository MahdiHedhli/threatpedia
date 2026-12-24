---
eventId: TP-2026-0379
title: "DOJ and FBI Disable Chinese Intelligence Recruitment Websites"
date: 2026-06-10
attackType: Law Enforcement Disruption
severity: high
sector: Government / National Security
geography: United States / Five Eyes
threatActor: Suspected Chinese state-backed operators
attributionConfidence: A1
reviewStatus: draft_ai
confidenceGrade: C
generatedBy: penfold-bot
generatedDate: 2026-06-18
generation:
  provider: xAI
  model: grok-build
  tool: grok
  agent: penfold-bot
  lane: ernest-penfold-grok-draft
  surface: grok-build
  promptProfile: ernest-penfold-grok-draft-article
cves: []
relatedSlugs: []
tags:
  - china
  - five-eyes
  - recruitment
  - counterintelligence
  - domain-seizure
  - intelligence-collection
  - national-security
sources:
  - url: "https://www.justice.gov/opa/pr/justice-department-fbi-disable-13-websites-backed-suspected-chinese-agents-sought-sensitive"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/CSA/2026/260603.pdf"
    publisher: "FBI Internet Crime Complaint Center"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://ny1.com/nyc/all-boroughs/ap-top-news/2026/06/10/fbi-seizes-13-websites-that-officials-say-were-used-by-china-to-target-and-recruit-us-workers"
    publisher: "Associated Press"
    publisherType: media
    reliability: R1
    publicationDate: "2026-06-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/five-eyes-warns-chinese-spies-are-using-job-sites-to-recruit-insiders"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://qz.com/chinese-fake-consulting-firms-job-listings-fbi-websites-112326"
    publisher: "Quartz"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-23"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1583.001
    techniqueName: Domains
    tactic: Resource Development
    attack-version: v19.0
    confidence: probable
    evidence: The Justice Department says the operators created at least 13 fake consulting company websites and used them to recruit current and former U.S. government and military employees.
    notes: The mapping covers the recruitment websites. The sources do not describe any break-in to computer systems.
atlasMappings: []
framework-mappings: []
---

## Summary

On June 10, 2026, the U.S. Department of Justice and the FBI said they had seized 13 websites that suspected Chinese agents used to recruit Americans with access to sensitive information. The sites posed as consulting companies. They were linked to job postings aimed at current and former government and military employees, including people with security clearances.

According to an FBI affidavit, the scheme began in November 2023. Applicants were offered large payments for research reports and pressed for insider information. The Justice Department says the people behind the sites denied that a foreign government was involved. A spokesperson for the Chinese embassy in Washington called the allegations "entirely fabricated."

A week earlier, the Five Eyes countries (Australia, Canada, New Zealand, the United Kingdom, and the United States) had issued a joint warning about the same tactic. This case is about recruiting people, not breaking into computers.

## Technical Analysis

The seized sites made fake companies look real. The Justice Department says the operators used aliases, stolen identities, and profile photos made with artificial intelligence. They advertised roles such as "Senior Analyst" and "International Affairs Consultant" on Upwork, Expertia AI, Hubstaff Talent, Wellfound, Post Job Free, and social media.

Conversations moved to Telegram and other encrypted apps. The affidavit says payments came through accounts in false names, and that cryptocurrency was used to hide who was paying.

### Seized Domains

The Justice Department named these 13 domains. The FBI now controls them and has replaced their pages with a notice.

- `centrikglobalconsulting[.]com`
- `rightinfoconsult[.]com`
- `finnaclevesperconsulting[.]com`
- `cydfconsulting[.]com`
- `pulsewaveglobal[.]com`
- `catalystglobalsolutions[.]com`
- `thehorizzen[.]com`
- `geoindopacific[.]com`
- `gpf-ina[.]org`
- `safesec-group[.]com`
- `thetruthinfo[.]com`
- `vandercons[.]com`
- `gulfpeace[.]org`

Real organizations may have similar names. Past contact with one of these domains is a reason to talk to a security office, not proof of wrongdoing.

## Attack Chain

The first three stages combine the Justice Department's account of these sites with the general pattern in the Five Eyes bulletin.

### Stage 1: Fake Companies and Job Ads

The operators set up consulting websites and posted jobs on freelance and recruitment platforms. The bulletin says recruiters then rank applicants by how likely they are to have access to sensitive information.

### Stage 2: Trial Work

Applicants are asked for a report on a topic of interest to China. Interviews are held online, and interviewers may ask about government contacts or military units.

### Stage 3: Requests for Inside Information

Recruiters ask for more sensitive material, move to an encrypted messaging app, and pay by indirect means. The bulletin puts payments at a few hundred to several thousand dollars per report.

### Stage 4: Seizure

The FBI seized the 13 domains under warrants. The Associated Press reported that investigators learned of the sites from people who had reported suspicious contacts.

## Impact Assessment

The Justice Department's announcement does not say how many people answered the job postings, how much was paid, or whether classified information was passed on. CNN reported in November, in an article carried by Quartz, that the affidavit describes seven unnamed people who were recruited through the sites.

The seizures took these 13 sites offline, but others exist. The FBI told the Associated Press in June that it believed so and asked the public to help find them. In November, CNN reported that a researcher at the Foundation for Defense of Democracies had found more than 100 other domains, many of which resembled the seized ones. That count comes from the researcher, not the FBI.

People outside government can also be targets. The bulletin mentions academics, journalists, and think tank employees who have indirect access to government information. It warns that even unclassified details can be combined into something useful to an intelligence service.

## Attribution

The Justice Department describes the operators as suspected Chinese agents and says the job postings covered topics of interest to China. In the same announcement, the head of the FBI's counterintelligence division blamed China's intelligence services. The affidavit alleges a conspiracy to bribe current and former public officials, identity theft, and international money laundering. The announcement names no suspects and does not say which Chinese agency was involved.

The Five Eyes bulletin says that China's military intelligence services use this method. It is a general warning and does not list the 13 sites.

## Timeline

### 2023-11 — Scheme Begins

According to the affidavit, the operators start creating the fake consulting websites.

### 2026-06-03 — Five Eyes Bulletin

The five countries' security services publish their joint warning, "Safeguarding Our Secrets."

### 2026-06-10 — Websites Seized

The Justice Department and the FBI announce the seizure of the 13 domains.

### 2026-11-23 — More Sites Reported

CNN reports on more than 100 other domains found by a researcher. The FBI tells CNN that it is still investigating.

## Remediation & Mitigation

For people with access to sensitive information, now or in the past:

- Be wary of well-paid consulting work with vague duties, an unnamed client, or a request for a trial report.
- Check that a company and its staff exist through a source other than its own website.
- Treat a move to an encrypted app, or payment from a stranger's account or in cryptocurrency, as a warning sign.
- If you have been contacted, tell your organization's security office. In the United States, you can also report it to the FBI at tips.fbi.gov or 1-800-CALL-FBI.

Security teams can search mail and web logs for the domains listed above.

Correction, 2026-12-24: this page used to give June 10 as the date of the Five Eyes bulletin. It was published on June 3. The page now also lists the seized domains.

## Sources & References

- [U.S. Department of Justice: Justice Department, FBI Disable 13 Websites Backed by Suspected Chinese Agents That Sought Sensitive U.S. Information from Security Clearance Holders](https://www.justice.gov/opa/pr/justice-department-fbi-disable-13-websites-backed-suspected-chinese-agents-sought-sensitive) — U.S. Department of Justice, 2026-06-10
- [FBI Internet Crime Complaint Center: Safeguarding Our Secrets](https://www.ic3.gov/CSA/2026/260603.pdf) — FBI Internet Crime Complaint Center, 2026-06-03
- [Associated Press: FBI seizes 13 websites that officials say were used by China to target and recruit US workers](https://ny1.com/nyc/all-boroughs/ap-top-news/2026/06/10/fbi-seizes-13-websites-that-officials-say-were-used-by-china-to-target-and-recruit-us-workers) — Associated Press, 2026-06-10
- [The Record: Five Eyes warn Chinese spies are using job sites to recruit insiders](https://therecord.media/five-eyes-warns-chinese-spies-are-using-job-sites-to-recruit-insiders) — The Record, 2026-06-04
- [Quartz: Suspected Chinese fake consulting firms extend beyond 13 seized sites, CNN finds](https://qz.com/chinese-fake-consulting-firms-job-listings-fbi-websites-112326) — Quartz, 2026-11-23
