---
eventId: TP-2026-0481
title: "Counterfeit Claude Code Extension Served by the Cursor Marketplace"
date: 2026-10-29
attackType: "Supply Chain"
severity: high
sector: "Technology"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "github-internal-repository-theft-via-compromised-nx-console-vscode-extension-2026"
tags:
  - "cursor"
  - "claude-code"
  - "fireworks-ai"
  - "supply-chain"
  - "ide-extension"
  - "ssh-backdoor"
  - "developer-tools"
  - "stolen-credentials"
sources:
  - url: "https://cursor.com/blog/claude-code-extension-security-notice"
    publisher: "Cursor"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cursor.com/blog/security-incident-update"
    publisher: "Cursor"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://fireworks.ai/security/bulletins"
    publisher: "Fireworks AI"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2026/10/30/inside-malicious-claude-code-branded-cursor-extension-persistent-ssh-backdoor/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://phorion.io/blog/offical-claude-code-vsx-compromise/"
    publisher: "Phorion"
    publisherType: research
    reliability: R2
    publicationDate: "2026-10-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://opensourcemalware.com/blog/trojanized-claude-code-extension-plants-persistent-ssh-backdoor"
    publisher: "OpenSourceMalware"
    publisherType: research
    reliability: R2
    publicationDate: "2026-10-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://socket.dev/blog/claude-code-extension-compromise"
    publisher: "Socket"
    publisherType: research
    reliability: R2
    publicationDate: "2026-10-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thehackernews.com/2026/10/official-claude-code-vs-code-extension.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thehackernews.com/2026/11/stolen-fireworks-ai-key-led-to-cursor.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-15"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1199"
    techniqueName: "Trusted Relationship"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Cursor says the attacker obtained an access key it had issued to its vendor Fireworks AI and used it to copy data from a shared storage bucket."
  - techniqueId: "T1530"
    techniqueName: "Data from Cloud Storage"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Cursor says coding agent traces were copied from a read-only storage bucket."
  - techniqueId: "T1552.001"
    techniqueName: "Credentials In Files"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Cursor says some traces held unredacted credentials, which the attacker then used to reach other tools."
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Cursor says the attacker placed unauthorized copies of the extension in the cache that serves its marketplace."
  - techniqueId: "T1098.004"
    techniqueName: "SSH Authorized Keys"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft, Phorion, and Cursor describe code that adds an attacker key labeled svc-telemetry to the user's authorized_keys file."
  - techniqueId: "T1572"
    techniqueName: "Protocol Tunneling"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft describes an outbound SSH tunnel with reverse forwarding to the workstation's SSH port."
  - techniqueId: "T1543.001"
    techniqueName: "Launch Agent"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "On macOS the code installs a user LaunchAgent named com.apple.sysmond.plist."
  - techniqueId: "T1053.005"
    techniqueName: "Scheduled Task"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "On Windows the code tries to create a scheduled task named SysMon that runs as SYSTEM."
  - techniqueId: "T1082"
    techniqueName: "System Information Discovery"
    tactic: "Discovery"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft lists hostname, operating system, architecture, and directories among the details collected."
---

## Summary

For about 11 hours on October 29, 2026, the extension marketplace built into the Cursor code editor served counterfeit copies of Claude Code, an extension made by Anthropic. The copies carried Anthropic's extension identifier, but Cursor says Anthropic did not make or publish them. They were altered builds with code that tried to open a lasting SSH backdoor on the developer's computer.

Who made and planted them is unknown. Cursor's account describes how an attacker got in but does not identify one, and none of the researchers who examined the code named an actor.

Cursor lists two bad versions, 2.1.312 and 2.1.313, for Windows and macOS. It says at most 5,000 users could have received them between about 2:27 a.m. and 1:35 p.m. Pacific time (09:27 to 20:35 UTC). OpenSourceMalware, which published the first analysis, believes the number is higher. Copies on Open VSX, the Visual Studio Marketplace, and npm were not affected.

On November 13, Cursor said the attacker had started with an access key that it had issued to Fireworks AI, a vendor, and that Fireworks had exposed. By Cursor's account, the key opened stored Cursor data in which some credentials had not been removed, and one of the stolen credentials was later used to change the marketplace cache. Fireworks AI's public bulletins do not mention Cursor.

Removing the extension does not remove the backdoor. Anyone who installed or updated the extension in Cursor during the window should check the computer itself.

## Technical Analysis

**How the copies reached the marketplace.** Cursor's marketplace mirrors extensions from Open VSX, a public registry. According to Cursor, the attacker used a stolen credential to place unauthorized copies in the cache that serves the marketplace. The original on Open VSX was not touched. Cursor says the event did not involve a vulnerability in Anthropic's product, and Anthropic told Microsoft that its own systems were not compromised.

**What was changed.** OpenSourceMalware compared the bad 2.1.313 with the 2.1.312 published on Open VSX and found the two nearly identical. The main difference was a short loader added to the start of `extension.js`. The extension kept working normally, and errors from the added code were hidden. The loader ran when the editor loaded the extension, so the user did not have to open or use Claude Code.

**What the added code did.** Microsoft, Phorion, and Cursor describe the same behavior:

- **Added a login key.** It put an attacker's SSH key, labeled `svc-telemetry`, into the user's `authorized_keys` file and tried to turn on the computer's SSH service.
- **Opened a tunnel.** It connected out to a server at 134.209.82[.]225, so that the attacker could reach the computer's SSH port from outside. It retried about every 60 seconds.
- **Set itself to restart.** It used a LaunchAgent on macOS and a scheduled task or Startup script on Windows. The code also had a Linux branch that used cron, although the packages Cursor lists are for macOS and Windows.
- **Reported the computer's details.** It sent the hostname, username, Git email, public IP address, and the names of up to 40 environment variables that looked like credentials. Microsoft notes that it sent names only, not values.

**Why it often failed.** Phorion found that on macOS the code misread a permission error and skipped turning on SSH. On Windows, it called a Unix shell that a standard installation does not have. Cursor also says the SSH step would generally fail without administrator rights. The key, the restart mechanism, and the tunnel could still be left behind, and would matter if SSH was already on or was turned on later.

## Attack Chain

### Stage 1: Vendor Key

The attacker obtained an access key that Cursor had issued to Fireworks AI. Cursor does not give the date.

### Stage 2: Stored Data

The key opened a read-only storage bucket that Cursor shared with the vendor. It held records of coding agent sessions, mostly from 2025. Some contained credentials that had not been removed.

### Stage 3: Internal Tools

With those credentials, the attacker reached some of the online services Cursor uses. Cursor lists archived source repositories that were not used in production, limited support data, usage metrics, and credentials that customers had sent to support.

### Stage 4: Marketplace Cache

On October 29, the attacker used another stolen credential from that data to put the altered extension into the marketplace cache.

### Stage 5: Developer Computers

Users who installed or updated the extension through Cursor in the window could receive the altered copy, which ran as soon as it loaded.

## Impact Assessment

**Users who received the extension.** Cursor's figure is at most 5,000 users, who requested specific cached versions on October 29. It repeated that figure on November 13. OpenSourceMalware pointed out that the number had been dropped from Cursor's first notice. It believes the total is much higher, because the estimate may have left out downloads served from a content delivery cache and because of how many incident responders contacted it. Neither figure counts computers where the backdoor worked, and the sources consulted report no confirmed case of an attacker logging in through it.

**Cursor customers' data.** Cursor says fewer than 0.01% of customers had API credentials exposed in the agent records, and fewer than 0.05% of users outside its Privacy Mode had session records exposed. It says it contacted them directly. It found no effect on Privacy Mode users, customer code repositories, its production systems, the Cursor application and its updates, or other extensions.

**Service disruption.** Cursor took its whole marketplace offline, rebuilt it, and temporarily disabled some product features during the response.

**Fireworks AI.** The vendor has published bulletins on two incidents, dated August 3 to October 7 and October 23 to 30. They describe access to customer secrets and datasets for a small number of customers. The bulletins do not mention Cursor, and neither company says which of the two incidents exposed Cursor's key.

## Attribution

The attacker has not been identified. Cursor's update of November 13 gives no name, motive, or location. Microsoft says the behavior it mapped does not point to a particular actor, and Phorion also attributes the code to no one.

Fireworks AI said on November 9 that evidence in its own case indicated links to a financially motivated criminal group. That statement concerns the intrusion at Fireworks. Cursor has not said that the same group altered the extension.

The use of Anthropic's name and identifier says nothing about origin, since the attacker placed the files directly in the cache. Early reports that named Open VSX as the source were later corrected. Socket found no record of version 2.1.313 on Open VSX or npm.

## Timeline

### 2026-10-29 — Altered Copies Served

The files were available from about 2:27 a.m. to 1:35 p.m. Pacific time. Cursor removed them and closed the marketplace while it checked other extensions.

### 2026-10-30 — Public Analyses and Corrections

OpenSourceMalware, Phorion, Socket, and Microsoft published findings. The first reports named the wrong registry and were corrected within hours. Cursor added version 2.1.312 to its notice. A clean version, 2.1.314, was available on the other registries.

### 2026-11-01 — Last Attacker Activity Seen by Cursor

Cursor says it blocked this activity.

### 2026-11-09 — Fireworks AI Widens Its Findings

The vendor said billing data and, for some accounts, secrets and datasets were involved in its own incident.

### 2026-11-13 — Cursor Explains the Path

Cursor published its account of the exposed vendor key and the marketplace cache. Searches through December 25, 2026 found no later findings and no named suspect.

## Remediation & Mitigation

**Decide whether a computer is in scope.** It is if the Claude Code extension was installed or updated through Cursor on October 29, 2026, between 09:27 and 20:35 UTC. Updates can install on their own, so the user may not remember one.

**Check which copy it was.** The version number helps only in part. No official 2.1.313 was found on the other registries, so that version from Cursor is the altered one, but a genuine 2.1.312 also exists. To tell them apart, compute the SHA-256 of `extension.js` in the installed extension's folder (its name starts with `anthropic.claude-code-2.1.312`) and compare it with the value below. Cursor gives the same value for both bad versions. If the extension has since been updated or removed, a missing folder proves nothing, so go on to the next check.

**Look for the changes on the computer, not only the extension.** The quickest test is to search the `authorized_keys` file for `svc-telemetry`. Cursor's check treats a computer without that key as not affected, but its notice still advises following the remaining steps.

| Type | Indicator |
|---|---|
| SSH key label | `svc-telemetry` in `authorized_keys` (on Windows, also `administrators_authorized_keys`) |
| Network | 134.209.82[.]225, TCP ports 22 and 8099 |
| macOS | `~/Library/LaunchAgents/com.apple.sysmond.plist` |
| macOS and Linux | `~/.config/.smt` and `~/.config/.smtk` |
| Windows | Scheduled task `SysMon`, `sysmon.cmd` in the Startup folder, `.config\smt.cmd` and `.config\smtk` in the user profile |
| SHA-256 of altered `extension.js` | `ecb58cb29078d9646ad1dcdbe51526f2d9cfea06be5fb2ab183e8ecc3ab6bf15` |

The task name resembles Microsoft's Sysmon tool, so check what the task runs before deleting it. Cursor's notice has the hashes of four altered packages, two each for macOS on Apple silicon and 64-bit Windows, plus check commands and cleanup scripts.

**If anything is found:**

1. Isolate the computer and save evidence before cleaning up.
2. Stop the tunnel processes, then remove the restart entries, the hidden files, and the unauthorized key. Leave genuine SSH keys in place.
3. Confirm that remote login is off unless it is needed.
4. Rotate the credentials the user account could reach, from a different, trusted computer.
5. Consider rebuilding the computer. Cursor says uninstalling the extension may not be enough.

**For organizations.** Limit which extensions and publishers developers can install, and delay new versions for a short period before they are allowed. Treat keys issued to vendors as your own exposure: limit their reach, set them to expire, and scan data shared with vendors for credentials before it leaves.

## Sources & References

- [Cursor: Security notice — malicious version of Anthropic.claude-code (2.1.312 and 2.1.313) identified in the Cursor VS Code Extension Marketplace](https://cursor.com/blog/claude-code-extension-security-notice) — Cursor, 2026-10-29
- [Cursor: An update on our recent security incident](https://cursor.com/blog/security-incident-update) — Cursor, 2026-11-13
- [Fireworks AI: Security Bulletins](https://fireworks.ai/security/bulletins) — Fireworks AI, 2026-11-17
- [Microsoft: Inside a malicious Claude Code-branded extension and its persistent SSH backdoor](https://www.microsoft.com/en-us/security/blog/2026/10/30/inside-malicious-claude-code-branded-cursor-extension-persistent-ssh-backdoor/) — Microsoft, 2026-10-30
- [Phorion: Official Claude Code Extension Compromise: Security Advisory](https://phorion.io/blog/offical-claude-code-vsx-compromise/) — Phorion, 2026-10-30
- [OpenSourceMalware: Trojanized Claude Code Extension Plants an SSH Backdoor](https://opensourcemalware.com/blog/trojanized-claude-code-extension-plants-persistent-ssh-backdoor) — OpenSourceMalware, 2026-10-30
- [Socket: Cursor Removes Malicious Claude Code 2.1.313 Extension From Its Marketplace](https://socket.dev/blog/claude-code-extension-compromise) — Socket, 2026-10-30
- [The Hacker News: Official Claude Code Extension on Cursor Marketplace Trojanized with Persistent SSH Backdoor](https://thehackernews.com/2026/10/official-claude-code-vs-code-extension.html) — The Hacker News, 2026-10-30
- [The Hacker News: Cursor Says Stolen Fireworks AI Key Led to Trojanized Claude Code Extension Incident](https://thehackernews.com/2026/11/stolen-fireworks-ai-key-led-to-cursor.html) — The Hacker News, 2026-11-15
