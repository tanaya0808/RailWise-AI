# RailWise AI – Smart Travel Planner

A modern, responsive web application that helps users plan practical, day-wise railway journeys across India.

## Features

- **Landing Page:** Clean navy-and-light-blue interface introducing RailWise AI with personalised itinerary, budget planning, destination recommendation, and safety highlights.
- **Smart Travel Planner:** Collects 11 traveller inputs — origin city/station, destination city/station, departure date, optional return date, number of travellers, group type (`Solo`, `Family`, `Friends`, `Couple`), budget (`Economy`, `Moderate`, `Premium`, or `Custom`), train class (`Sleeper`, `3AC`, `2AC`, `1AC`), travel interests (`Adventure`, `Food`, `History`, `Nature`, `Shopping`, `Culture`), food preferences, and accessibility requirements.
- **Structured Day-Wise Itinerary:** Displays suggested railway journey details, estimated travel duration, clearly labeled unverified timing reminders, day-wise morning/afternoon/evening cards, tourist attractions, recommended activities, food picks, local transport, estimated daily expenses, and total budget breakdown.
- **Quality & Safety Checks:** Validates travel dates against rail transit durations, aligns expenses to budget targets, checks weekly monument/museum closures, and directs users to official IRCTC / NTES sources before booking.
- **Explore Destinations:** Interactive gallery of 8 popular Indian rail destinations (`Goa`, `Jaipur`, `Manali`, `Kerala`, `Udaipur`, `Varanasi`, `Mumbai`, `Delhi`) with photographs, popular attractions, station details, and one-click trip pre-fill.
- **PDF Export:** Built-in client-side PDF generator (`js/pdfExport.js`) requiring no paid libraries or external API keys.

## Project Structure

```text
railwise-ai/
├── index.html          # Main semantic HTML5 website
├── README.md           # Project overview & setup instructions
├── css/
│   └── styles.css      # Responsive styling & print rules
├── js/
│   ├── data.js         # Destination guides, rail corridors & attraction rules
│   ├── planner.js      # Structured itinerary & feasibility demo engine
│   ├── pdfExport.js    # Client-side PDF 1.4 generator
│   └── app.js          # UI state, loading animation, modal & event handlers
└── assets/
    └── images/         # High-resolution Indian railway & destination photographs
```

## Running Locally

Open `index.html` in any modern browser, or start a local static server:

```bash
python3 -m http.server 8090
```

Then visit `http://localhost:8090`.

## Disclaimer

This application operates as an interactive demonstration using local structured itinerary-generation logic (no paid APIs or exposed keys). All durations, opening hours, and costs are planning estimates. Always verify live train numbers, schedules, seat availability, and ticket prices on official Indian Railways portals ([IRCTC](https://www.irctc.co.in/) / [NTES](https://enquiry.indianrail.gov.in/)) before booking.
