# Optimum Racing Club | University of Peradeniya

Official static website template for **Optimum Racing Club**, operating under the **Automotive Society**, Faculty of Engineering, University of Peradeniya, tailored to the **FSUK 2027 Concept Class (EV)** campaign and 2028 Dynamic Class roadmap.

## Included Club Assets and Programme Data

- **Official Brand Logos**: Optimum Racing emblem (`assets/images/logo-optimum.jpg`), Automotive Society mark (`assets/images/logo-automotive-society.jpg`), and Formula Student wordmark (`assets/images/logo-fs.jpg`).
- **Official Apparel Storefront**: Front-and-back official garment renders (`merch-jersey-autosoc.jpg`, `merch-polo-navy.jpg`, `merch-polo-gold.jpg`) paired with the FSUK 2027 phased batch model (50-shirt pilot at LKR 2,000, scaling to 150 base / 300 stretch) and a persistent pre-order kit bag.
- **Leadership, 12-Department Roster, and Recruiter Boards**: Named leadership (`Dr. Indrani Kularathna`, `Malith Samarakoon`, `Anumapa Dewpura`, `Sansith Marshall`, `Sasitha`), interactive directory across all 11 named sections, and full-resolution lightbox viewer for all three Meet Our Recruiters posters (`team-recruiters-1.jpg` to `team-recruiters-3.jpg`).
- **FSUK 2027 Programme Control and Heritage**: Verified 2024 Formula Bharat Pi-EV and Enginetics '24 history, academic-synced Gate 0 to Gate 6 roadmap, EV technical control baseline (`EMRAX 228 MV`, `BAMOCAR PG-D3`, `Molicel P45B`, `Orion BMS 2`), and dual-mode Concept Class (460 pts) plus Dynamic Class (1,000 pts) scoring simulator.
- **Campus Involvement Hub**: Interactive activity pass builder covering Formula Day at Pera (All-Island RC Open and Efac Juniors), the Motorsport Summit (Falcon EV, Dilantha, Yevan David), the EV and F1/Moto2 Awareness Workshop, the Industry Field Visit, and DIL Simulator Trials.

## Editing Content

All club leadership, department rosters, programme gates, campus activities, F1 dispatches, notices, and merch pricing live in `data/clubData.js`.

## Local Preview

```bash
python -m http.server 8765 --bind 127.0.0.1
```

Open `http://127.0.0.1:8765` in your browser.
