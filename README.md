# Pincode Fetcher

Search any **Indian PIN code**, **US ZIP code** or **address** and open it in Google Maps.

**Live demo:** https://pincode-fetcher-app.vercel.app/

## Features

- **Indian PIN codes**: see every post office for a 6-digit PIN code, with its type (head, sub or branch office), delivery status, district and state.
- **ZIP codes and addresses worldwide**: US ZIP codes, other countries' postal codes, street addresses and landmarks.
- **Open in Google Maps**: click any result to see it on the map.
- **Light and dark mode**: follows your device setting automatically.
- Works on phones and desktops. Press Enter to search, or tap one of the examples.

## How it works

| You type | Looked up with |
| --- | --- |
| A 6-digit number, like `110001` | India Post data from [postalpincode.in](https://www.postalpincode.in) |
| Anything else, like `90210` or `Eiffel Tower` | [OpenStreetMap Nominatim](https://nominatim.org) |

If a 6-digit number isn't an Indian PIN code, the app falls back to the worldwide search, because some other countries also use 6-digit codes.

Both services are free and don't need an API key. OpenStreetMap's free search allows about one request per second, so the app only searches when you press Search.

## Run it locally

```bash
npm install
npm start
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm start` | Starts the development server |
| `npm test` | Runs the tests |
| `npm run build` | Builds the app for production into `build/` |

## Project structure

```
src/
├── api.ts                         # Calls both APIs and returns results in one simple format
├── hooks/usePincode.ts            # Search state: results, loading and errors
├── components/PincodeInput.tsx    # Search box, validation and example searches
├── components/PincodeDisplay.tsx  # Result cards that open Google Maps
└── App.tsx                        # Page layout
```

## Built with

React, TypeScript, styled-components and react-icons, bootstrapped with Create React App.

## Credits

PIN code data from India Post via [postalpincode.in](https://www.postalpincode.in). Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.
