# PopX App Frontend Prototype

A mobile-responsive frontend prototype built with React, React Router DOM, and Vanilla CSS, matching the provided mockup specifications.

## 🌐 Live Deployment

**Live Link:** https://popx-app-frontend.netlify.app/

## 📱 Features

- **Mobile Layout:** Fixed 375px × 812px container centered on desktop, full viewport on mobile
- **Page Routing:** Landing (`/`), Login (`/login`), Signup (`/signup`), Account (`/account`)
- **Custom Components:** Purple primary buttons, floating input labels, horizontal radio group
- **Data Persistence:** User credentials stored in localStorage, loaded on Profile page

## 🛠️ Technologies

| Technology | Version |
|------------|---------|
| React | v19 |
| React Router DOM | v7 |
| Vanilla CSS | - |

## 🚀 Local Setup

```bash
# Clone repository
git clone <your-repo-url>
cd popx-app

# Install dependencies
npm install

# Start development server
npm start

# Project structure

src/
├── components/
│   ├── LandingPage.js/css
│   ├── LoginPage.js/css
│   ├── SignupPage.js/css
│   └── AccountSettingsPage.js/css
├── App.js/css
└── index.js/css
