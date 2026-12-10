# Supplied event updates

The public data in `src/data/officialEvents.ts` comes from the seven organiser
attachments supplied on 7 December 2026. Unrelated departments are preserved.

| Source | Website destination | Entries |
| --- | --- | ---: |
| SOM Events  2K27.docx | Management / Business Management | 6 |
| LIST OF EVENTS FOR SUPRAGNA-MCA-27.pdf | Science / MCA | 4 |
| SUPRAGNA_2027 EEE Dept Events .pdf | Engineering / EEE | 4 |
| SUPRAGNA 2K27 EVENTS AND RULES FROM MECHANICAL.docx | Engineering / Mechanical, plus central Robo War | 5 + 1 |
| EIE Depatment events 23.11.2026.docx | Engineering / EIE | 4 |
| LIST OF EVENTS FOR SUPRAGNA-27.pdf | Engineering / Civil | 4 |
| ECE-CENTRAL-EVENT-SUPRAGNA-2027.docx | Central GateQuest | 1 |

Only supplied eligibility, team limits, rules, awards and coordinator contacts
are published for these entries. Missing schedules, venues, prize amounts and
team limits remain "To be announced". No new fee or registration condition has
been inferred from these documents. Coordinator phone links use the digits in
the source, with the Indian country code added for dialling.

Following the organiser's subsequent instruction, events without a supplied
eligibility restriction now say "Open to all students". Explicit eligibility
requirements from the documents remain unchanged.

The Mechanical document lists Lathe War after its initial four-event index;
all five department events are included. Robo War is placed in central events,
not duplicated as a Mechanical department event. Likewise, the ECE attachment
updates central GateQuest, leaving unrelated ECE department entries unchanged.

The SOM sheet's "(2k26)" suffix and Mechanical sheet's reference to "AFOSEC"
are not carried into the current festival's event names/descriptions. Their
event rules are retained.

The Robo War weight clause says "no-board power supply" and gives a 0.6 ×
actual-weight calculation. Its intended application is unclear. The public
rules retain the stated figures and explicitly ask entrants to confirm the
weighing method with organisers before building. This needs organiser review.

Regression coverage: `scripts/official-events.test.mjs` checks all 29 entries,
the seven-source coverage, rule limits, eligibility and valid contact digits.


## Civil Engineering schedule update - 9 December 2026

The subsequently supplied `LIST OF EVENTS FOR SUPRAGNA.pdf` supersedes the earlier
Civil Engineering sheet for its four events. It confirms the existing themes,
eligibility and faculty contacts and adds these dates, times and venues:

| Event | Date and time | Venue |
| --- | --- | --- |
| Bridge It | 19 February 2027, 11:30 AM; 20 February 2027, 2:00 PM | Transportation Lab |
| Seismic Table | 19 February 2027, 2:30 PM; 20 February 2027, 2:30 PM | Strength of Materials Lab |
| Auto CAD | 20 February 2027, 11:30 AM | CE-105 |
| Civil Quest | 20 February 2027, 9:30 AM | CE-217 |

Team sizes and prize amounts are not specified in this update and remain
"To be announced". The two dates listed for Bridge It and Seismic Table are both
retained. Regression coverage checks the public CE export against all four rows.


## EEE, ECE and EIE update - 9 December 2026

- `SUPRAGNA 2027 Events & timing.pdf`: EEE dates, start times and Room 210 A/B venues, matched by event name (the timing sheet orders Mystery Quest before IOT). Existing earlier rules, awards and student contacts remain where not superseded.
- `ECE-EVENTS LIST-SUPRAGNA 2027 09.12.2026.docx`: four official ECE events replace the earlier placeholder department list: Vidya Circuit, Brain Bid, Bit Blitz and Puzzle Pursuit. Includes dates, time ranges, venues, descriptions, eligibility, team sizes, rules and faculty/student contacts. GateQuest remains a central event with its supplied schedule and both faculty contacts added.
- `EIE Department events 07.12.2026.pdf`: department eligibility, student contacts, time ranges and VL Dutt Block rooms; PitchCraft remains central with its supplied schedule/venue.

Brain Bid source conflict: the team-size field permits 1-2 members while one rule says exactly two. The owner explicitly selected **1-2 members** on 9 December 2026; the website team field and rules follow that clarification. Puzzle Pursuit is labelled non-technical in the source schedule but described as a technical challenge; its source format is retained as Non-technical and its description is preserved.

Student roll numbers and newly supplied email addresses are not added to public event cards. Published coordinator phone numbers are supplied event contacts. Unspecified EIE team limits remain To be announced. No dates, end times, fees or prizes were invented. The six central poster events remain in the same order; the document-backed catalogue now contains 34 records and Engineering has 27 competitions.

## Arts & Commerce, Management and CSE update - 10 December 2026

- `LIST OF EVENTS FOR SUPRAGNA (1).docx` is the School of Arts & Commerce list, not a replacement for the similarly named Civil sheet. Its three events replace the older Arts & Commerce placeholders: Pictionary, THINK CREATE WIN and The Missing File. All run on 20 February 2027 at 11:30 AM in CE-104, CE-105 and CE-106 respectively. Source themes, eligibility, awards and faculty contacts are retained; unspecified team limits remain To be announced.
- The updated `SOM Events  2K27.docx` supplies dates and ME rooms for all six Management events. University Premier League (IPL Auction) supersedes the older auction name; the event ID is preserved. Existing descriptions, team sizes and faculty/student contacts remain consistent with the new source. Chitralahari starts at 2:00 PM; the other five start at 11:30 AM, all on 19 February 2027.
- `SUPRAGNA-2K27-CSE-Events-Table-Format.docx` supplies ten CSE events, replacing the three placeholder competitions. Although the source calls itself a planning proposal, the owner explicitly instructed us on 10 December to treat this version as approved final. Descriptions, eligibility, team sizes and competition rules are published. Suggested/recommended durations retain their wording; no calendar dates, venues, coordinator contacts or registration fees were inferred. The editorial instruction to confirm details before publishing is not presented as a participant rule. Its references to a stock-game website describe the competition format; they do not authorize building a trading system into the festival website.

The catalogue now has 47 document-backed events from nine source documents. Engineering has 34 competitions and Arts & Commerce has three. Central events, CampX integration, design and all dragon assets/rendering remain unchanged. Regression coverage checks the public exports, complete event names, team sizes, all nine new Arts/Management schedules and venues, contact numbers and valid registration contexts for all 47 entries.
