# Bangkok Traffix 🚗🚦

A modern traffic management dashboard for Bangkok with real-time monitoring, CCTV feeds, and bilingual support (Thai/English).

## 🌟 Features

- 🗺️ **Interactive Traffic Map** with Google Maps integration
- 📹 **Real-time CCTV Feeds** monitoring
- ⏱️ **Traffic Signal Timers** with countdown displays
- 🚦 **Signal Status Monitoring** for intersections
- 🌐 **Bilingual Support** (Thai/English) with beautiful Sarabun fonts
- 🔐 **Secure Authentication** with JWT tokens
- 📱 **Responsive Design** works on mobile and desktop
- 🎨 **Modern UI** with green government theme

## 🖼️ Screenshot

![Dashboard Preview](./public/dashboard-preview.png)

## 🚀 Live Demo

- **Frontend**: [bangkok-traffix.vercel.app](https://bangkok-traffix.vercel.app)
- **API**: Backend deployed separately (see Backend Repository)

## 🧪 Test Credentials

```
Email: admin@bkk.go.th
Password: admin123
```

---

## 🏗️ Architecture

### Frontend (This Repository)
- **Framework**: Next.js 15.3.3 with Turbopack
- **Styling**: Tailwind CSS with custom green theme
- **Language**: TypeScript
- **Maps**: Google Maps JavaScript API
- **Authentication**: React Context with JWT
- **Deployment**: Vercel

### Backend (Separate Repository)
- **Framework**: Express.js with Node.js
- **Database**: Azure MySQL Flexible Server with SSL
- **Authentication**: JWT with bcryptjs password hashing
- **Deployment**: Vercel Serverless Functions
- **Repository**: `bangkok-traffix-backend` (deploy separately)

---

## 🛠️ Development Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Google Maps API key

### 1. Clone & Install
```bash
git clone https://github.com/your-username/bangkok-traffix.git
cd bangkok-traffix
npm install
```

### 2. Environment Setup
Create `.env.local`:
```env
# Google Maps API Key
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key

# Backend API URL  
NEXT_PUBLIC_API_URL=http://localhost:5001    # For local development
# NEXT_PUBLIC_API_URL=https://your-api.vercel.app  # For production
```

### 3. Start Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### 4. Backend Setup
The backend is deployed separately. For development:

1. Clone the backend repository
2. Set up Azure MySQL database
3. Configure environment variables
4. Run `npm run dev` on port 5001

---

## 📁 Project Structure

```
bangkok-traffix/
├── src/app/
│   ├── components/           # Reusable UI components
│   │   ├── auth/            # Login/Register pages
│   │   ├── dashboard/       # Dashboard components
│   │   └── ui/              # Basic UI components
│   ├── context/             # React contexts (Auth, Language)
│   ├── dashboard/           # Protected dashboard page
│   ├── i18n/               # Translations (Thai/English)
│   └── services/           # API service layer
├── public/                 # Static assets
└── backend/               # Backend API (excluded from git)
```

## 🎨 UI Components

### Authentication
- `LoginPage` - Thai/English login form
- `RegisterPage` - User registration with district selection

### Dashboard Components  
- `TrafficMap` - Interactive Google Maps with markers
- `CCTVFeedSection` - Live camera feeds grid
- `TimersSection` - Traffic signal countdown timers  
- `SignalStatusSection` - Real-time signal status
- `Sidebar` - Navigation with user info

### Core UI Components
- `Button` - Styled button with variants (green theme)
- `Card` - Container component with shadow
- `LoadingSpinner` - Loading state indicator
- `StatusIndicator` - Traffic signal status display
- `CameraFeed` - Individual CCTV feed component

---

## 🌐 Internationalization

The app supports Thai and English with:
- **Font**: Sarabun for Thai, Noto Sans Thai fallback
- **Translations**: Complete UI translation coverage
- **RTL Support**: Proper text direction handling
- **Date/Time**: Localized formatting

### Adding Translations
Edit `src/app/i18n/translations.ts`:
```typescript
export const translations = {
  en: {
    "dashboard.title": "Traffic Control Center",
    // ... more translations
  },
  th: {
    "dashboard.title": "ศูนย์ควบคุมการจราจร", 
    // ... more translations
  }
}
```

---

## 🔐 Authentication Flow

1. **Login/Register** → JWT token issued by backend
2. **Token Storage** → Stored in localStorage  
3. **Protected Routes** → Dashboard requires authentication
4. **Auto-logout** → Token expiration handling
5. **CORS** → Configured for cross-origin requests

### Authentication Context
```typescript
const { user, login, logout, isAuthenticated } = useAuth();
```

---

## 🚀 Deployment

### Quick Deploy Guide

#### 1. Frontend Deployment (Vercel)
```bash
# Push to GitHub
git add .
git commit -m "Deploy frontend"
git push origin main

# Then connect GitHub repo to Vercel dashboard
```

**Environment Variables in Vercel:**
```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_production_api_key
NEXT_PUBLIC_API_URL=https://bangkok-traffix-backend.vercel.app
```

#### 2. Backend Deployment (Separate Repo)
The backend is excluded from this repository (`.gitignore`) and should be deployed separately:

1. **Create new GitHub repository** for backend
2. **Copy backend folder** to new repo
3. **Deploy to Vercel** with these settings:
   - Build Command: `npm install`
   - Output Directory: `.`
   - Install Command: `npm install`
   - Framework Preset: `Other`

**Backend Environment Variables:**
```env
NODE_ENV=production
DB_HOST=your-azure-mysql-host
DB_USER=your-username
DB_PASSWORD=your-password
DB_NAME=bkk_traffix
DB_PORT=3306
JWT_SECRET=your-jwt-secret-key
CORS_ORIGIN=https://bangkok-traffix.vercel.app
```

#### 3. Database Setup (Azure MySQL)
- Use Azure MySQL Flexible Server with SSL enabled
- Import `backend/database.sql` schema
- Default admin user: `admin@bkk.go.th` / `admin123`

---

## 📊 Performance

- ⚡ **Next.js 15** with Turbopack for fast builds
- 🎯 **Code Splitting** for optimal loading
- 📱 **Responsive Images** with next/image
- 🔄 **API Caching** for better performance
- 📦 **Bundle Optimization** with tree shaking

---

## 🧪 Testing

### Test User Credentials
```
Admin User:
- Email: admin@bkk.go.th  
- Password: admin123
- Role: admin
- District: sathon
```

### Features to Test
- ✅ User login/logout
- ✅ Language switching (TH/EN)
- ✅ Map interaction and markers
- ✅ CCTV feed loading
- ✅ Timer countdowns
- ✅ Signal status updates
- ✅ Mobile responsiveness

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Use TypeScript for type safety
- Follow existing code style and conventions
- Add translations for new UI text
- Test on both Thai and English languages
- Ensure mobile responsiveness

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Bangkok Metropolitan Administration** for traffic data requirements
- **Google Maps Platform** for mapping services
- **Vercel** for hosting and deployment
- **Azure** for database infrastructure

---

## 📞 Support

For questions or support:
- Create an issue in this repository
- Contact the development team
- Check the documentation in the wiki

---

*Built with ❤️ for Bangkok traffic management*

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