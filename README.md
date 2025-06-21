# Bangkok Traffix 🚗 🚦

## About

🌆 **Bangkok Traffix** is a real-time traffic management dashboard designed to monitor and optimize traffic flow in Bangkok. The system provides live camera feeds, interactive maps, timing tools, and intelligent suggestions to help traffic controllers make informed decisions.

### Key Features

- 📹 **Live CCTV Feeds**: Monitor key intersections across Bangkok in real-time
- 🗺️ **Interactive Traffic Map**: Visualize traffic density and flow patterns with smooth camera transitions
- 🔍 **Street Overlays**: Clearly labeled streets with priority layering system
- ⏱️ **Multiple Timers**: Track signal changes and manage traffic cycles
- 💡 **Smart Suggestions**: AI-powered recommendations for traffic optimization
- 📊 **Signal Status**: At-a-glance view of intersection conditions
- 🌐 **Bilingual Support**: Full Thai and English language support

## Screenshots

![Dashboard Preview](./public/dashboard-preview.png)

---

## Developer Information

### 🚀 Getting Started

This project is built with [Next.js](https://nextjs.org). To run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the dashboard.

### 🛠️ Tech Stack

- **Frontend**: Next.js, React, TailwindCSS
- **Maps**: Google Maps API with custom overlay system
- **UI Components**: Custom-built dashboard elements
- **Localization**: Multi-language support with Thai as primary language
- **Typography**: Sarabun and Noto Sans Thai fonts for optimal Thai language display

### 📁 Project Structure

- `src/app/` - Main application code
- `src/app/components/` - Reusable UI components
  - `TrafficMap.tsx` - Interactive map with priority layering and smooth camera transitions
  - `LanguageToggle.tsx` - Component for switching between Thai and English
- `src/app/context/` - React context providers
- `src/app/i18n/` - Internationalization resources
- `public/` - Static assets and images

### 🗺️ Map Features

- **Priority Layering**: Manual zIndex system (1 = top, 10 = bottom) for optimal visualization
- **Street Overlays**: Modern glassmorphism design with clear Thai/English labels
- **Smooth Camera**: Enhanced panning and zooming for a fluid user experience
- **Responsive UI**: Adapts to different screen sizes while maintaining readability
- **Location Awareness**: GPS integration with permission handling

### 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [Google Maps API Reference](https://developers.google.com/maps/documentation)

### 🔄 Deployment

This app can be easily deployed on Vercel or any other Next.js-compatible hosting platform.

```bash
npm run build
```
