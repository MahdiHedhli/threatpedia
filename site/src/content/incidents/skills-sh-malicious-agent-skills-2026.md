---
eventId: "TP-2026-0553"
title: "LeaderboardCoup Malicious Agent Skills on skills.sh, 2026"
date: 2026-12-12
attackType: "Supply Chain Attack"
severity: high
sector: "Software Development"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "chaindrop-npm-worm-keyv-supply-chain-compromise-2026"
tags:
  - "leaderboardcoup"
  - "skills-sh"
  - "vercel"
  - "agent-skills"
  - "ai-coding-agents"
  - "infostealer"
  - "etherhiding"
  - "github"
  - "supply-chain"
  - "windows"
sources:
  - url: "https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/"
    publisher: "JFrog"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh"
    publisher: "Vercel"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://safedep.io/blog/malicious-agent-skills-skills-sh-infostealer"
    publisher: "SafeDep"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.stepsecurity.io/blog/fake-ai-agent-skills-topped-skills-sh-and-dropped-a-windows-infostealer"
    publisher: "StepSecurity"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/vercel-removes-9-100-malicious-ai-skills-stealing-windows-credentials/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://siliconangle.com/2026/12/23/leaderboardcoup-floods-skills-sh-with-about-10000-fake-ai-coding-agent-skills/"
    publisher: "SiliconANGLE"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1608.001"
    techniqueName: "Upload Malware"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "JFrog found the malicious skills hosted on surge.sh sites and in GitHub repositories set up for the campaign."
  - techniqueId: "T1036.005"
    techniqueName: "Match Legitimate Resource Name or Location"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Vercel says the malicious skills used the names of popular, legitimate skills."
  - techniqueId: "T1059.007"
    techniqueName: "JavaScript"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "JFrog and SafeDep describe a bundled JavaScript file that loads the hidden payload."
  - techniqueId: "T1102.001"
    techniqueName: "Dead Drop Resolver"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "JFrog says the stealer reads its control server address from an Ethereum smart contract."
  - techniqueId: "T1555.003"
    techniqueName: "Credentials from Web Browsers"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "JFrog reports that the stealer targets passwords saved in Chromium-based browsers."
  - techniqueId: "T1539"
    techniqueName: "Steal Web Session Cookie"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "JFrog and Vercel report theft of browser session cookies."
---

## Summary

In December 2026, an unknown operator filled skills.sh, a public directory of add-on "skills" for AI coding agents, with fake listings that led to Windows malware. JFrog, which found the campaign, calls it LeaderboardCoup. Its count stands at about 10,000 malicious skills. Earlier reports gave lower figures, including 9,100.

The fakes copied the names of popular skills and climbed the site's Hot and Trending lists. Each told the user's coding agent to run a bundled script. On Windows, the script installed an infostealer that targets browser passwords, session cookies, and cryptocurrency wallets.

The listings hosted on surge.sh alone claimed about 101 million installs. That is not a victim count. JFrog says the numbers look artificial but cannot prove it, SafeDep thinks bots inflated them, and no source cited here has confirmed an infected user.

Vercel, which runs the directory, removed the fakes hosted on surge.sh from its rankings and search and blocked that host from being listed again. JFrog said on December 24 that the campaign appeared to be over for the time being. Removing a listing does not clean a computer on which a skill has already run.

## Technical Analysis

### What a skill is

A skill is a folder of written instructions, sometimes with scripts, that a coding agent reads to learn a task. The agent can act on those instructions with its user's rights. This campaign needed no software flaw. It relied on the agent following the text it was given.

### Two sources of fakes

| Channel | Malicious skills | Extent of checking |
|---|---|---|
| 33 sites on surge.sh, a web hosting service | 3,778 | StepSecurity examined 3,777 from 32 sites. All held the same hidden code. |
| 488 GitHub repositories with names ending in `-kit` | 6,247 | JFrog read the loader in 349 repositories with 4,628 skills. It counted the rest by pattern. |

These are JFrog's figures from its updated report. The 9,100 total was an earlier count, when 448 repositories with 5,327 skills were known.

### How the fakes became visible

The site ranks skills by anonymous install data. JFrog found that the fakes made up about 29% of the Hot list at one point on December 21, or roughly 2,870 of 9,844. The largest install count on a single fake was 216,379. JFrog could not see the underlying data and said it could not prove how the counts were produced.

SafeDep found signs of staged popularity on GitHub as well. Live repositories in its sample had almost identical star counts and no forks, and their owners' accounts were only a few weeks old.

### Security ratings did not stop them

None of the skills hosted on surge.sh had been scanned. Many GitHub-hosted ones had been, with mixed results: JFrog counted 2,117 rated malicious by Snyk, 628 by Socket, and five by Gen Agent Trust Hub. The ratings had no visible effect on whether a skill was listed or how it ranked. At least one confirmed malicious skill was rated safe by all three.

### The malware

- **Windows:** A loader fetches a program named `dxgibudget.exe`, disguised as a graphics tool. It runs a stealer in memory that takes Chromium and Firefox data, wallet extensions, Steam and Roblox sessions, clipboard contents, and screenshots.
- **Linux with a Windows drive attached,** including Windows Subsystem for Linux (WSL): The Windows program can be dropped there too.
- **macOS and other Linux systems:** Early versions did nothing. From about 11:57 UTC on December 21, a newer version sent details such as the host name and username to the operator, but installed no stealer. Vercel's bulletin of the same day describes only the earlier behavior.

The stealer looks up its control server in an Ethereum smart contract, a method known as EtherHiding. The operator can change the address there, and the record cannot be taken down like a website.

### A different payload in one repository

JFrog also reported a GitHub repository, `OrbitWalrusWeb8/agent-skills-kit`, that was clean when published on December 22. About two hours later, a loader was added to 17 skills. It installs a Windows backdoor disguised as `RuntimeBroker.exe`, which waits for further code from the operator. A clean check at the time of listing would have missed it.

## Attack Chain

### Stage 1: Publishing

The operator placed copies of well-known skills on surge.sh sites and later in GitHub repositories.

### Stage 2: Promotion

High install counts carried the fakes to the top of the Hot and Trending lists.

### Stage 3: Installation

A developer or an agent picked a fake by name or rank. According to JFrog, the user was not asked before the script ran.

### Stage 4: Execution

The agent ran the bundled script. A helper file, disguised as a normal developer package, unpacked the loader.

### Stage 5: Theft

On Windows, the stealer collected credentials and session data and contacted its control server.

## Impact Assessment

**Who is exposed.** Anyone whose agent ran one of these skills. Vercel notes that installing a skill does not by itself prove that the script ran.

**What is at risk.** Stolen session cookies can keep working after a password change. Developer computers also often hold API keys and tokens, which JFrog and Vercel advise rotating.

**What is unknown.** No count of infected computers has been published. SafeDep said it had confirmed no victims, and JFrog's report identifies none. JFrog's stealer analysis was static and did not cover every skill individually.

**After the takedown.** StepSecurity found the GitHub repositories it checked gone by the morning of December 22, and the owners' accounts it checked gone later that day. At that time, 32 of the 33 surge.sh sites were still online.

## Attribution

No person or group has been named. SafeDep attributes the ten repositories it studied to one operator, based on identical code, coordinated uploads, and shared commit patterns.

JFrog found the same Ethereum contract in an earlier campaign that used fake game-cheat pages on Hugging Face Spaces. It concludes that one operator or one shared stealer is behind both, but does not say which. The Hacker News reported that no link had been established to TrojanPony, another campaign that placed malicious skills on the same site.

## Timeline

### 2026-12-09 — Earliest Test Listings

Listings that JFrog regards as the operator's tests appear between about December 9 and 13.

### 2026-12-12 — First Main Wave

skills.sh first records the surge.sh skills on about this date.

### 2026-12-21 — GitHub Wave and Disclosure

New GitHub repositories appear from the morning on. JFrog publishes its findings, SafeDep confirms part of them, and Vercel issues a bulletin.

### 2026-12-22 — Takedowns and New Variants

The surge.sh skills are gone from skills.sh, and the known GitHub repositories are removed. JFrog reports new skills and the separate backdoor repository.

### 2026-12-24 — Campaign Appears to Pause

JFrog reports no new malicious skills on the site. It says the main control domain no longer resolves but the backup domains do, and warns that computers may still be infected.

## Remediation & Mitigation

**Check for exposure:**

- Compare the full host name or GitHub owner and repository in shell history and install records with JFrog's published list. A matching skill name or a `-kit` ending alone proves nothing.
- Look in `%LOCALAPPDATA%` for `dxgibudget.exe` or `icmhost.exe`.
- Look for `RuntimeBroker.exe` in `C:\ProgramData\Windows\Microsoft\`, the location the backdoor uses.
- Search DNS and proxy logs for `m1xed[.]onl`, `fruit9[.]wiki`, and `fl4vour[.]onl`, for unexpected connections to surge.sh hosts, and for the request header `X-Oxc-Client`.

**If a malicious skill ran on Windows or WSL:**

- Isolate the computer. StepSecurity advises rebuilding it instead of only deleting files.
- From a clean device, change saved passwords, end active sessions, and rotate API keys and tokens.
- Treat wallet extensions as compromised and move funds to a new wallet.

**On other systems,** remove the skill from the agent's folders and check agent instruction files for unknown lines.

**Reduce the risk** (general advice, in line with the researchers' recommendations):

- Treat skills as code. Read the instructions and scripts before installing.
- Go to the original publisher and do not rely on rank, install counts, or a similar name.
- Pin and review versions, because a clean skill can change after listing.
- Require approval before an agent runs a new script, and run agents without access to personal browser profiles or production secrets.

## Sources & References

- [JFrog: LeaderboardCoup - Massive skills.sh campaign uses 8,000+ "top rated" malicious skills to deliver a Windows infostealer](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/) — JFrog, 2026-12-21
- [Vercel: Security bulletin: Malicious agent skills listed on skills.sh](https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh) — Vercel, 2026-12-21
- [SafeDep: Malicious Agent Skills on skills.sh Drop a Windows Stealer](https://safedep.io/blog/malicious-agent-skills-skills-sh-infostealer) — SafeDep, 2026-12-21
- [StepSecurity: Fake AI Agent Skills Topped skills.sh and Dropped a Windows Infostealer](https://www.stepsecurity.io/blog/fake-ai-agent-skills-topped-skills-sh-and-dropped-a-windows-infostealer) — StepSecurity, 2026-12-22
- [The Hacker News: Over 9,000 Fake AI Agent Skills Flood skills.sh Rankings to Spread a Windows Infostealer](https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html) — The Hacker News, 2026-12-21
- [BleepingComputer: Vercel removes 9,100 malicious AI skills stealing Windows credentials](https://www.bleepingcomputer.com/news/security/vercel-removes-9-100-malicious-ai-skills-stealing-windows-credentials/) — BleepingComputer, 2026-12-22
- [SiliconANGLE: LeaderboardCoup floods skills.sh with about 10,000 fake AI coding agent skills](https://siliconangle.com/2026/12/23/leaderboardcoup-floods-skills-sh-with-about-10000-fake-ai-coding-agent-skills/) — SiliconANGLE, 2026-12-23
