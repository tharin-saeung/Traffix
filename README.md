# Bangkok Traffix 🚗🚦

## About

Bangkok Traffix is a dashboard for watching and managing traffic in Bangkok. You can see the map, CCTV cameras, timers, and traffic light status. The app supports both Thai and English.

## Screenshot

![Dashboard Preview](./public/dashboard-preview.png)

---

## For Developers

### Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Project Structure

- `src/app/` - Main app code
- `src/app/components/` - Reusable UI components
  - `TrafficMap.tsx` - Traffic map
  - `LanguageToggle.tsx` - Language switch button
- `src/app/context/` - React context
- `src/app/i18n/` - Language files
- `public/` - Images and static files

### Tech Stack

- **Frontend**: Next.js, React, TailwindCSS
- **Maps**: Google Maps API
- **Languages**: Thai/English (Sarabun, Noto Sans Thai fonts)

### Main Features

- Watch CCTV cameras in real time
- See traffic map with Thai/English street names
- Use timers for traffic lights
- See traffic light status for each intersection
- Switch language (TH/EN) any time
- Works on mobile and desktop

### Note
- GPS/location feature is turned off. You can enable it after setting up Google Cloud billing.

### Docs
- [Next.js Docs](https://nextjs.org/docs)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [Google Maps API](https://developers.google.com/maps/documentation)

---

### Deploy

To build for production:
```bash
npm run build
```