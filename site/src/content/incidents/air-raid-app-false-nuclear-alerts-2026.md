---
eventId: TP-2026-0434
title: "False Nuclear Alerts Sent Through Hacked Air-Raid Apps in Ukraine and Russia"
date: 2026-11-01
attackType: Unauthorized Access / False Alerts
severity: high
sector: Government
geography: Ukraine / Russia
threatActor: "Unknown"
attributionConfidence: A5
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-24
cves: []
relatedSlugs: []
tags:
  - "air-alert"
  - "emergency-alerts"
  - "public-warning"
  - "ajax-systems"
  - "stfalcon"
  - "russian-emergencies-ministry"
  - "false-alerts"
  - "ukraine"
  - "russia"
sources:
  - url: "https://ajax.systems/ua/blog/the-air-alert-app-is-fully-operational-again/"
    publisher: "Ajax Systems"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.alerts.in.ua/p/false-alerts-november-1"
    publisher: "alerts.in.ua"
    publisherType: community
    reliability: R2
    publicationDate: "2026-11-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nv.ua/ukr/amp/zlam-povitryanoji-trivogi-yak-hakeri-rozislali-feykovi-spovishchennya-koristuvacham-50656040.html"
    publisher: "NV"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://kyivindependent.com/ukraines-air-raid-alert-system-hacked-air-force-says-as-false-nuclear-chemical-warnings-sound/"
    publisher: "Kyiv Independent"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.pbs.org/newshour/world/watch-zelenskyy-confirms-ukraine-hacked-back-after-russias-cyberattack-of-its-emergency-alert-system"
    publisher: "PBS NewsHour"
    publisherType: media
    reliability: R1
    publicationDate: "2026-11-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.kommersant.ru/doc/9079348"
    publisher: "Kommersant"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://expert.ru/news/v-mchs-soobschili-o-rassylke-lozhnykh-uvedomleniy-v-33-regiona"
    publisher: "Expert"
    publisherType: media
    reliability: R3
    publicationDate: "2026-11-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cbsnews.com/news/ukraine-russia-war-app-hack-cyberattack-fake-nuclear-chemical-alerts/"
    publisher: "CBS News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.aljazeera.com/news/2026/11/2/ukraine-blames-russia-after-air-alert-app-sends-out-false-warnings"
    publisher: "Al Jazeera"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://enovosty.com/uk/news-ukr/news_technology-ukr/full/xto-zlamav-povitryanu-trivogu-ekspert-ne-pobachiv-slidu-specsluzhb-rosii"
    publisher: "Ekonomichni Novyny"
    publisherType: media
    reliability: R3
    publicationDate: "2026-11-02"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1565"
    techniqueName: "Data Manipulation"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "Ajax Systems says notifications about nonexistent alerts were put into the Air Alert system through its operator interface. Russia's Emergencies Ministry says an attacker sent false information through its app."
  - techniqueId: "T1498"
    techniqueName: "Network Denial of Service"
    tactic: "Impact"
    attack-version: "v19"
    confidence: possible
    evidence: "The team behind the alerts.in.ua map says a targeted DDoS attack began at about the time of the last false alert. It gives no technical detail and does not say who was responsible."
---

## Summary

Late on November 1, 2026, Air Alert, Ukraine's officially backed air-raid warning app, sent false warnings of radiation, chemical attack, and street fighting. A few hours later, the mobile app of Russia's Emergencies Ministry told users in 33 regions that nuclear warheads had been launched. Both sets of warnings were false, and authorities in each country said so.

The developers of Air Alert, Ajax Systems and Stfalcon, say outsiders got into the interface used by alert operators, not the app on people's phones. The Russian ministry says an attacker used a vulnerability, which it has identified.

The two sides have made these claims about responsibility:

- **Ukraine on the attack against it:** the government's Centre for Strategic Communications had blamed Russia by November 2. President Volodymyr Zelenskyy did the same in an interview published that day.
- **Ukraine on the attack against Russia:** Zelenskyy confirmed that Ukraine did it, as a response.
- **Russia:** the ministry's statements, as reported on November 2, named no one.

## Technical Analysis

### Ukraine: Air Alert

Air Alert is more than a phone app. Warnings come from the Air Force and from civil protection operators responsible for individual communities. The system passes them to phones, online maps, loudspeakers in shopping centers, and some street sirens. A false entry at the operator level can therefore spread to every service that relies on the same feed.

The developers said on November 3 that this interface was where the intruders got in, NV reported. Some of the messages were custom texts in Russian that pointed to an outside Telegram channel. Ajax Systems repeated the finding on November 13. Neither account explains how access was gained. The public record does not show whether an account was stolen, a flaw was used, or something else happened.

The independent map service alerts.in.ua takes its data from Air Alert and copied the false entries automatically. Its team counted 122 false alerts between 10:47 p.m. and 10:54 p.m. Kyiv time:

| Type of false alert | Count |
|---|---|
| Air raid | 103 |
| Radiation danger | 5 |
| Chemical threat | 5 |
| Street fighting | 5 |
| Artillery shelling | 4 |

The team also reported a targeted denial-of-service attack on its own site, starting at about the time of the last false alert. It believes the aim was to make it harder for people to check whether the warnings were real.

### Russia: Emergencies Ministry app

The ministry said it noticed the attack when the first false messages arrived, then took the affected services offline and isolated them. Its specialists found the vulnerability that the attacker used and passed the details to Russia's National Coordination Center for Computer Incidents, Expert reported. CBS News reported the ministry as saying the weakness was in the app's administrative panel. No further technical detail has been found in public statements.

Kommersant reported that the message also appeared in some of the ministry's channels on the Max messenger and in the Telegram channel of the Belgorod regional emergency headquarters. It did not explain how.

## Attack Chain

### Stage 1: Access to Air Alert

Outsiders gained access to the operator interface, according to the developers. The method has not been published.

### Stage 2: False alerts in Ukraine

False entries were made for almost the whole country within about seven minutes, by the alerts.in.ua count. Custom messages in Russian followed the same route. One said that an Oreshnik missile was on its way.

### Stage 3: Attack on a map service

The alerts.in.ua site became slow or unavailable at times while people were trying to verify the warnings.

### Stage 4: False alerts in Russia

At 2:45 a.m. Moscow time on November 2, which was 1:45 a.m. in Kyiv and about three hours after the first Ukrainian alerts, the Russian app was hacked. Its message told people to store three weeks of food and shelter in basements.

## Impact Assessment

No source reviewed reports injuries caused by the false alerts. The harm lay in public fear and in lost trust in warnings that people depend on during the war.

**Ukraine.** CBS News reported that the notifications reached millions of people. The developers switched off push notifications and shut the service down for a time, so people could not rely on it during that period. Main functions were back within two hours of the shutdown. The map showing the approximate movement of aerial threats did not return until November 13.

Reports differ on sirens. The Kyiv Independent reported that sirens and street alerts sounded across the country, including in Zakarpattia in the far west. The State Emergency Service said by midnight that the national warning system was operating normally, and Kyiv authorities said the same of the capital's separate app. Air Force spokesperson Yurii Ihnat said that defense operations were not affected, because the app is not connected to military command systems.

**Russia.** The ministry counted 33 regions that received the false message. It said the messages were deleted almost at once and that the main public warning system, which uses sirens, loudspeakers, text messages, television, and radio, was not affected.

**Personal data.** The developers of Air Alert say that the app does not collect or store personal information, and they called reports of leaked data or infected phones false. The Russian statements reviewed do not address user data.

## Attribution

Everything below is a claim by one of the parties or an outside opinion. No independent technical evidence for either attack was found in the sources reviewed.

**The attack on Ukraine's app.** On November 1, the Air Force said only that the app appeared to have been subjected to enemy interference. Ukraine's Centre for Strategic Communications then blamed Russia, Al Jazeera reported on November 2. Zelenskyy told PBS News, in an interview published the same day, that Russia had attacked Ukraine's system. The developers have not named anyone in their statements of November 3 and 13.

One Ukrainian specialist disagreed in public. Kostiantyn Korsun said on November 2 that the messages did not look like the work of Russian special services and that a lone prankster was possible. He said that the method could not be known without technical analysis.

**The attack on Russia's app.** Zelenskyy confirmed Ukrainian responsibility in the same interview. "We only respond on their attacks," he said, adding that Ukraine acted once it was clear that civilians had been targeted. He did not say which organization carried it out, in the published excerpts.

The Russian ministry spoke of a massive cyberattack without naming a culprit. Kremlin spokesperson Dmitry Peskov also named no one when he commented on November 2. He said that the Russian president's website is attacked many times every day.

No Russian answer to the accusation about Ukraine's app was found in the sources reviewed.

## Timeline

### 2026-11-01 — False alerts in Ukraine

The first appears at 10:47 p.m. Kyiv time and the last at 10:54 p.m. At 11:02 p.m., the Air Force says that the alerts are false and that there is no radiation threat. The attack comes on the day that a local truce in the Russian-occupied part of the Kherson region ends.

### 2026-11-02 — False alerts in Russia

The Russian app is hacked at 2:45 a.m. Moscow time. By 5 a.m., the ministry says the situation is under control. Later that day it gives the count of 33 regions and says that it has found the vulnerability.

### 2026-11-02 — Air Alert returns in stages

The developers say shortly before 2 a.m. Kyiv time that service is gradually coming back. The threat map is still missing.

### 2026-11-02 — Claims of responsibility

By this date, Ukraine's Centre for Strategic Communications has blamed Russia for the first attack. PBS News publishes the interview in which Zelenskyy confirms the second.

### 2026-11-03 — Developers explain the entry point

They say that the operator interface was accessed, not the phone app.

### 2026-11-13 — Air Alert fully restored

Ajax Systems announces that the threat map is back after a security audit. At the Air Force's request, users must now verify themselves through the government app Diia to see aerial targets.

## Remediation & Mitigation

Ajax Systems says that it, Stfalcon, and the Ministry of Digital Transformation audited the system and strengthened protection at all levels, without giving details. Users need to update or reinstall the app to see the threat map again. The Russian ministry said on November 2 that its app was working again and would be fully restored by the end of that day.

For the public:

- Compare an unusual warning with a second official channel, but take shelter first if there is any doubt.
- Do not open links that arrive inside an alert. Ukrainian officials gave this advice on the night.

For operators of public warning systems, as general guidance:

- Treat the operator console as the most sensitive part of the system. Require phishing-resistant multi-factor authentication, restrict access to known devices and networks, and remove unused accounts.
- Limit each operator to their own region and to approved message types. Require a second person to approve nationwide alerts, free-text messages, and links.
- Set alarms for patterns that cannot be real, such as many regions raising rare threat types within minutes.
- Prepare a way to stop and correct false messages without shutting off genuine warnings, and practice it.
- Give services that reuse the alert feed a signal for withdrawing false entries.

## Sources & References

- [Ajax Systems: Застосунок «Повітряна тривога» повністю відновив роботу: на карті знову доступний рух цілей](https://ajax.systems/ua/blog/the-air-alert-app-is-fully-operational-again/) — Ajax Systems, 2026-11-13
- [alerts.in.ua: Хибні тривоги 1 листопада: що сталося](https://blog.alerts.in.ua/p/false-alerts-november-1) — alerts.in.ua, 2026-11-02
- [NV: Розробники Повітряної тривоги пояснили, як зловмисники розсилали фейкові сповіщення](https://nv.ua/ukr/amp/zlam-povitryanoji-trivogi-yak-hakeri-rozislali-feykovi-spovishchennya-koristuvacham-50656040.html) — NV, 2026-11-03
- [Kyiv Independent: Ukraine's air raid alert system hacked, Russian system targeted hours later](https://kyivindependent.com/ukraines-air-raid-alert-system-hacked-air-force-says-as-false-nuclear-chemical-warnings-sound/) — Kyiv Independent, 2026-11-01
- [PBS NewsHour: WATCH: Zelenskyy confirms Ukraine hacked back after Russia's cyberattack of its emergency alert system](https://www.pbs.org/newshour/world/watch-zelenskyy-confirms-ukraine-hacked-back-after-russias-cyberattack-of-its-emergency-alert-system) — PBS NewsHour, 2026-11-02
- [Kommersant: Кибератака на приложение МЧС затронула 33 региона](https://www.kommersant.ru/doc/9079348) — Kommersant, 2026-11-02
- [Expert: В МЧС сообщили о рассылке ложных уведомлений в 33 региона](https://expert.ru/news/v-mchs-soobschili-o-rassylke-lozhnykh-uvedomleniy-v-33-regiona) — Expert, 2026-11-02
- [CBS News: Ukraine and Russia's emergency alert apps both hacked, residents warned of fake nuclear, chemical strikes](https://www.cbsnews.com/news/ukraine-russia-war-app-hack-cyberattack-fake-nuclear-chemical-alerts/) — CBS News, 2026-11-02
- [Al Jazeera: Russia, Ukraine air raid alert apps hit by cyberattacks after truce ends](https://www.aljazeera.com/news/2026/11/2/ukraine-blames-russia-after-air-alert-app-sends-out-false-warnings) — Al Jazeera, 2026-11-02
- [Ekonomichni Novyny: Хто зламав «Повітряну тривогу»: експерт не побачив сліду спецслужб Росії](https://enovosty.com/uk/news-ukr/news_technology-ukr/full/xto-zlamav-povitryanu-trivogu-ekspert-ne-pobachiv-slidu-specsluzhb-rosii) — Ekonomichni Novyny, 2026-11-02
