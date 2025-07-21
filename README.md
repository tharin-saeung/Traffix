# Traffix 🚗🚦

Traffix is traffic dashboard with real-time monitoring and AI powered suggessions specifically designed for traffic officer.

## Features

- 🗺️ Interactive traffic map
- 📹 CCTV camera feeds with resizable video wall
- ⏱️ Traffic signal timers
- 🚦 Signal status monitoring
- 🌐 Thai/English language support
- 📱 Works on mobile and desktop

## Screenshot

![Dashboard Preview](./public/dashboard-preview.png)

## Live Demo

- **Website**: [bangkok-traffix.vercel.app](https://bangkok-traffix.vercel.app)
- **Login**: admin@bkk.go.th / admin123

## Quick Start

### 1. Install
```bash
git clone https://github.com/your-username/bangkok-traffix.git
cd bangkok-traffix
npm install
```

### 2. Setup Environment
Create `.env.local`:
```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
NEXT_PUBLIC_API_URL=http://localhost:5001
```

### 3. Run
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/app/
├── components/
│   ├── auth/              # Login page
│   ├── dashboard/         # Dashboard sections
│   └── ui/               # Buttons, cards, etc.
├── context/              # Auth & language
├── data/                 # Static data
└── i18n/                # Translations
```

## Key Components

- **TrafficMap** - Interactive Google Maps
- **CCTVFeedSection** - Resizable camera grid
- **TimersSection** - Traffic signal timers
- **VideoWall** - Multi-camera layout with draggable splitters

## Languages

The app supports Thai and English:
- Font: Sarabun for Thai text
- Complete UI translations
- Language toggle in header

## Tech Stack

- **Frontend**: Next.js 15 + TypeScript + Tailwind CSS
- **Backend**: Express.js + Node.js
- **Database**: Azure MySQL
- **Maps**: Google Maps API
- **Deployment**: Vercel

## Deploy

### Frontend (Vercel)
1. Push to GitHub
2. Connect repo to Vercel
3. Add environment variables:
```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key
NEXT_PUBLIC_API_URL=https://your-backend-url
```

### Backend (Separate)
Deploy the backend folder as a separate project with Azure MySQL database.

## Build
```bash
npm run build
```

---

*Built for Bangkok traffic management* 🚦
