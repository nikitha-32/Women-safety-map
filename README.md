# SHEGUARD – Women's Safety Hotspot Map

A front-end demonstration project built with **HTML, CSS and vanilla JavaScript**. It visualizes community-submitted experiences on an interactive map.

## Features
- Demo registration and login
- Interactive map using Leaflet.js and OpenStreetMap tiles
- Positive, caution and concern report categories
- Submit a report with place, description and coordinates
- Search for a location using OpenStreetMap Nominatim
- Dashboard summary and My Reports table
- Emergency resources section with India's 112 emergency number
- Responsive layout for desktop and mobile

## Technology
- HTML5
- CSS3
- Vanilla JavaScript
- Leaflet.js (external map library)
- OpenStreetMap (map tiles and geocoding)

No React, Node.js, Python, Java or backend server is used.

## Run the project
1. Extract the ZIP folder.
2. Open `women-safety-hotspot-map` in Visual Studio Code.
3. Open `login.html` in a browser, or use the VS Code Live Server extension for a smoother experience.
4. Choose **Create an account**, register a demo account, and log in.
5. Add a report by entering a place name, description, latitude and longitude.

An internet connection is required for map tiles and location search.

## Demo data and limitations
- The initial map markers are illustrative sample markers, not real incident reports.
- Reports and demo accounts are stored in the browser's Local Storage. They are local to that browser and are not shared between users or devices.
- Local Storage is not secure. This authentication is only for demonstrating front-end flow. Never enter a real/reused password or sensitive personal information.
- This application does not verify reports, predict whether a place is safe, dispatch help, or contact emergency services.
- A location with no reports must not be interpreted as safe. Community reports can be incomplete or inaccurate.
- Before real-world deployment, add a secure backend, password hashing, HTTPS, moderation, privacy controls, data retention policies and verified emergency-resource information.

## Folder structure
```text
women-safety-hotspot-map/
├── index.html
├── login.html
├── register.html
├── css/
│   ├── style.css
│   ├── map.css
│   └── auth.css
├── js/
│   ├── app.js
│   ├── auth.js
│   ├── map.js
│   └── reports.js
├── assets/
│   └── images/
└── README.md
```

## Suggested GitHub description
An interactive women's safety mapping web application built with HTML, CSS and JavaScript to visualize community-reported experiences, location-based concerns and emergency resources.

## Credits
- Leaflet: https://leafletjs.com/
- OpenStreetMap: https://www.openstreetmap.org/
- OpenStreetMap tile usage policy: https://operations.osmfoundation.org/policies/tiles/
