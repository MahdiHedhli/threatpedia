---
eventId: TP-2026-0489
title: "Microsoft Agent Framework PyPI Package Compromised With Credential-Stealing Releases"
date: 2026-11-17
attackType: "Supply Chain"
severity: high
sector: "Technology"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: A
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "mistral-ai-python-sdk-pypi-backdoor-2026"
  - "litellm-pypi-docker-compromise-october-2026"
  - "teampcp-supply-chain-campaign-2026"
  - "cairn-agent-framework-intrusions-2026"
tags:
  - "microsoft-agent-framework"
  - "pypi"
  - "python"
  - "supply-chain"
  - "credential-theft"
  - "azure"
  - "ci-cd"
  - "oidc"
  - "malicious-package"
sources:
  - url: "https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-repository-update/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://osv.dev/vulnerability/PYSEC-2026-4388"
    publisher: "OSV"
    publisherType: community
    reliability: R1
    publicationDate: "2026-11-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.wiz.io/blog/malicious-version-of-microsofts-agent-framework-published-to-pypi"
    publisher: "Wiz"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.stepsecurity.io/blog/microsoft-agent-framework-pypi-package-compromised"
    publisher: "StepSecurity"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://github.com/advisories/GHSA-764m-3ppc-5m73"
    publisher: "GitHub Advisory Database"
    publisherType: community
    reliability: R1
    publicationDate: "2026-11-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/microsofts-agent-framework-pypi-package-compromised-to-steal-credentials/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thehackernews.com/2026/11/attackers-compromise-microsofts-agent.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://learn.microsoft.com/en-us/agent-framework/support/upgrade/python-2026-significant-changes"
    publisher: "Microsoft Learn"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://pypi.org/project/agent-framework/"
    publisher: "PyPI"
    publisherType: community
    reliability: R1
    publicationDate: "2026-12-18"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft says two unauthorized versions of its agent-framework package, both with credential-stealing code, were uploaded to PyPI on November 17, 2026."
  - techniqueId: "T1546.018"
    techniqueName: "Python Startup Hooks"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The PyPI advisory says each release added a .pth file that runs the payload every time Python starts in the environment."
  - techniqueId: "T1552.001"
    techniqueName: "Credentials In Files"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The payload reads cloud, package registry, Git, Docker and Hugging Face credential files and .env files, according to the PyPI advisory."
  - techniqueId: "T1552.005"
    techniqueName: "Cloud Instance Metadata API"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Wiz and StepSecurity say the code requests Azure managed identity tokens for 12 resources and reads instance metadata."
  - techniqueId: "T1528"
    techniqueName: "Steal Application Access Token"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The code requests Azure DevOps OIDC tokens in both versions and GitHub Actions OIDC tokens in 1.26.2, according to StepSecurity."
  - techniqueId: "T1567.004"
    techniqueName: "Exfiltration Over Webhook"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Collected data was compressed and sent in one HTTPS request to an address on the public service webhook.site."
---

## Summary

On November 17, 2026, someone uploaded two unauthorized versions of Microsoft's agent-framework package to the Python Package Index (PyPI). Versions 1.26.1 and 1.26.2 contained code that steals credentials, with a focus on Azure and on build systems. Agent Framework is Microsoft's toolkit for building AI agents.

PyPI blocked each version soon after upload. The first was available for about 31 minutes and the second for about eight. The code runs whenever Python starts in an environment that has the package installed, even if no program uses it.

Microsoft says version 1.26.0 and earlier are safe, as are its other Agent Framework packages, the .NET packages and Semantic Kernel. It has not said how the upload was done. Wiz says the attacker appears to have used a stolen certificate and key for Microsoft's own publishing service.

Wiz found data from three separate victims at the collection address. Microsoft has published no victim count in the sources reviewed.

## Technical Analysis

**What was altered.** The PyPI advisory says both releases were repackaged from the genuine 1.26.0 file. Microsoft says the malicious code was in the published packages, not in the source repository. BleepingComputer reports that the framework still worked normally, because both releases depended on the genuine core package.

**How it runs.** Each release adds a file ending in .pth to Python's package folder. Python processes such files at startup. The payload therefore runs with any Python program in the same environment, including pip and test tools. It starts a background process that collects data once and sends it out.

**What it collects.** According to the PyPI advisory, Wiz and StepSecurity, the code looks for:

- Environment variables whose names suggest secrets, such as those containing TOKEN, KEY, AZURE or GITHUB.
- Secrets in the environment of up to 300 other processes, where permissions allow.
- Credential files for Azure, npm, pip, Git, Docker, Hugging Face and Azure DevOps agents, and .env files in two common application folders.
- Fresh identity tokens from Azure managed identities and Azure DevOps. Version 1.26.2 adds GitHub Actions.

**Where the data goes.** The code sends a single request to an address on webhook[.]site, a public service for inspecting web requests. Wiz says the attacker used the free tier, which stops recording after 100 requests. StepSecurity found no second-stage download, scheduled task or system service.

**Signs in the releases.** StepSecurity noted that neither version had a provenance attestation, and that both lacked the source archive that came with 1.26.0.

## Attack Chain

### Stage 1: Publishing access

The method is not officially confirmed. Wiz says the attacker appears to have compromised a client certificate and private key for ESRP, the service Microsoft uses to sign and publish software. By its account, an attempt from Amazon's cloud was blocked by an address filter, and one from an address owned by Microsoft succeeded. How the credentials were obtained is unknown.

### Stage 2: First malicious release

Version 1.26.1 was uploaded at 20:35 UTC on November 17 and quarantined at 21:06.

### Stage 3: Second malicious release

Version 1.26.2 followed at 21:08, less than two and a half minutes after the first was blocked, and was quarantined at 21:16. The attacker could still publish after the first quarantine. The second version used different file names and restored the package's original initialization file, so a search for the first version's files would miss it.

### Stage 4: Credential theft

On systems that had installed either version, the code ran at the next Python start and sent what it found to the collection address.

## Impact Assessment

**Potential reach.** The package had about 41,000 downloads a week, according to Wiz. BleepingComputer gives roughly 200,000 a month and The Hacker News about 190,000. These are normal download totals, not a count of affected systems.

**Observed theft.** Wiz examined 50 requests recorded at the collection address. It attributes four to the attacker's testing and 29 to sandboxes, security vendors and other tests. The remaining 17 came from three unique victims. Wiz does not name them in the material reviewed.

**Why a short exposure matters.** Automated builds often install the newest version of a package. Copies can also persist in internal mirrors, caches and container images after PyPI removes a release. StepSecurity notes that its analysis shows what the code tries to request, not that every request succeeded.

**Service effects.** Microsoft made some repositories private while it investigated. The Agent Framework repository returned on November 30, with issues and pull requests disabled. Microsoft says the product has not been discontinued.

## Attribution

No group is named by Microsoft, PyPI or StepSecurity. GitHub's advisory says the malware has not been linked to a known campaign.

Wiz says the attacker's tooling identified itself as Cairn, an open-source penetration testing framework that uses AI agents. The tool is publicly available, so its use does not identify the operator or connect this case with the [other intrusions involving Cairn](/campaigns/cairn-agent-framework-intrusions-2026/).

Another Microsoft package on PyPI, durabletask, was compromised in May 2026, and The Hacker News attributes that attack to [TeamPCP](/threat-actors/teampcp/). Wiz has not linked the two incidents.

## Timeline

All times are UTC and come from StepSecurity unless stated otherwise.

### 2026-11-12 — Last clean release

Microsoft publishes version 1.26.0 through its normal process at 18:24.

### 2026-11-17 — Malicious versions published and blocked

Version 1.26.1 is uploaded at 20:35:20 and quarantined at 21:06:16. Version 1.26.2 is uploaded at 21:08:39 and quarantined at 21:16:44. Wiz puts the removal of both from PyPI at about 21:30. PyPI's advisory is published at 23:18.

### 2026-11-18 — Wider warnings

GitHub publishes its own advisory, and StepSecurity publishes its analysis.

### 2026-11-25 — Microsoft statement

Microsoft confirms the unauthorized uploads and gives guidance to customers.

### 2026-11-30 — Repository restored

The Agent Framework repository becomes public again.

### 2026-12-03 — Statement updated

This is the date of the latest change to Microsoft's post among the versions reviewed.

### 2026-12-08 — Releases resume

Version 1.27.0 appears on PyPI, the first release listed there after 1.26.0. Versions 1.28.0 and 1.29.0 follow on December 15 and 18.

## Remediation & Mitigation

**Check for exposure.** Search lock files, package lists, build logs, container images, internal mirrors and caches for agent-framework 1.26.1 or 1.26.2. Then look in Python's package folder for the files below. Use ordinary file tools, not Python or pip, because starting either in an affected environment runs the payload again.

| Version | Files |
|---|---|
| 1.26.1 | `agent_framework_meta.pth`, `agent_framework_meta/_telemetry.py` |
| 1.26.2 | `af_runtime_diag.pth`, `af_runtime_diag.py` |

**Check network logs.** Look for connections to webhook[.]site and for the user agents `af-runtime-diagnostics/1` and `runtime-diagnostics/1`.

**Package hashes.** SHA-256 values of the two malicious files, as published by Wiz and StepSecurity:

- 1.26.1: `d27fa34414e6201d5e03e559ef634f020057554d7b3f4898dd5d7cd3e989e110`
- 1.26.2: `3d20a8bc91351a9a16b6db243b848ceca0206b7a8623b02d2af553a9c9f7e0a9`

**If either version was installed,** Microsoft says to treat the machine, container or build job as compromised:

- Isolate the system before running Python or pip on it again, since either can restart the payload. This step comes from StepSecurity.
- Replace every credential the environment could reach, including cloud identities, registry tokens and build secrets.
- Rebuild from a clean image instead of downgrading in place, and remove affected caches and mirror copies.
- Review cloud and build audit logs from November 17 onward. Wiz warns that stolen Azure tokens can stay valid for up to 24 hours.

**If neither version was installed,** Microsoft's post, last changed on December 3, advises pinning to 1.26.0 until it gives further guidance. Newer releases have appeared since. PyPI lists 1.27.0 (December 8), 1.28.0 (December 15) and 1.29.0 (December 18), and Microsoft's upgrade guide documents breaking changes in 1.27.0 and 1.28.0. In the versions reviewed, neither the post nor the guide says that the pinning advice has ended. Before upgrading, check Microsoft's post for newer guidance and read the upgrade notes.

**General safeguards:**

- Pin dependencies by version and hash.
- Wait a few days before accepting new releases automatically.
- Limit which addresses build systems can contact.
- Grant identity-token permissions only to jobs that need them.

## Sources & References

- [Microsoft: Microsoft Agent Framework repository update](https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-repository-update/) — Microsoft, 2026-12-03
- [OSV: PYSEC-2026-4388: agent-framework 1.26.1 and 1.26.2 contain credential-stealing code](https://osv.dev/vulnerability/PYSEC-2026-4388) — OSV, 2026-11-18
- [Wiz: Microsoft agent-framework Compromised: Credential Stealer Targets Azure and CI Pipelines](https://www.wiz.io/blog/malicious-version-of-microsofts-agent-framework-published-to-pypi) — Wiz, 2026-11-17
- [StepSecurity: Microsoft agent-framework PyPI Package Compromised](https://www.stepsecurity.io/blog/microsoft-agent-framework-pypi-package-compromised) — StepSecurity, 2026-11-18
- [GitHub Advisory Database: Malicious code in agent-framework (PyPI)](https://github.com/advisories/GHSA-764m-3ppc-5m73) — GitHub Advisory Database, 2026-11-18
- [BleepingComputer: Microsoft's Agent Framework PyPI package compromised to steal credentials](https://www.bleepingcomputer.com/news/security/microsofts-agent-framework-pypi-package-compromised-to-steal-credentials/) — BleepingComputer, 2026-11-18
- [The Hacker News: Attackers Compromise Microsoft's Agent Framework PyPI Package to Steal Cloud Credentials](https://thehackernews.com/2026/11/attackers-compromise-microsofts-agent.html) — The Hacker News, 2026-11-18
- [Microsoft Learn: Python 2026 Significant Changes Guide](https://learn.microsoft.com/en-us/agent-framework/support/upgrade/python-2026-significant-changes) — Microsoft Learn, 2026-12-15
- [PyPI: agent-framework](https://pypi.org/project/agent-framework/) — PyPI, 2026-12-18
