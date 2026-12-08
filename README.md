# Optimum Racing | University of Peradeniya

Official vanilla HTML, CSS, and JavaScript website for **Optimum Racing**, the Formula Student electric racing team operating under the **Automotive Society**, Faculty of Engineering, University of Peradeniya (`#BUILT ON DREAMS`).

## Website Plan (2026/2027) & Recruitment Handbook Integration

- **9-Tab Navigation**: Home (accessed via logo), Our Team, Achievements, News & Events, Competitions, Join Our Team, Partners, Store, and Contact.
- **7-Beat Storytelling Flow**: Minimalist architectural storytelling inspired by McLaren Racing with an icon-driven midnight navy, cyan, and white palette: Who we are, What we are building (transparent digital twin concept stage), Why we do it (6 Education & Career Benefits), How we get there, Who makes it happen, Where we are heading, and How to take part.
- **Recruitment Handbook 2025/2026**: Official Formula Student Team Structure org chart (CEO, CTO, CFO, COO, Racing Director), 5-Step Application Process, interactive explorer covering all 13 roles (29 open positions) with one-click role pre-fill, and configurable Google Form routing (`clubMeta.recruitmentFormUrl` in `data/clubData.js`).
- **Competitions & Dual-Mode Rulebook Lab**: FSUK 2027 Concept Class programme gates (G0 to G6), EV tech controls, dual-mode scoring simulator (460-pt FSUK 2027 Concept Class and exact 1,000-pt Recruitment Handbook distribution: 325 Static + 675 Dynamic), EV vs CV rule limits, and 5-stage scrutineering with 5-second egress timer.
- **Partners, Contact, News & Store**: Dedicated Partners & "Be a Partner" inquiry form, Contact hub, Campus Involvement Pass RSVP builder, Formula 1 2026 dispatches and active aero comparator, and Official Merch Store with front-and-back garment zoom and persistent Kit Bag drawer.

## Editing Content

All club leadership, department rosters, open positions, Google Form link (`clubMeta.recruitmentFormUrl`), achievements, partners, programme gates, campus events, F1 dispatches, notices, and merch pricing live in `data/clubData.js`.

## Local Preview

```bash
python -m http.server 8765 --bind 127.0.0.1
```

Open `http://127.0.0.1:8765` in your browser.
