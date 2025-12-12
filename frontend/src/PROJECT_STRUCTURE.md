# SkinAI Frontend - Project Structure

## 📁 Directory Overview

```
src/
├── api/              # API integration (future backend calls)
├── assets/           # Static assets (images, icons)
├── components/       # Reusable React components
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── Features.jsx
│   ├── HowItWorks.jsx
│   ├── UploadSection.jsx
│   ├── Statistics.jsx
│   ├── Footer.jsx
│   └── README.md
├── pages/            # Page components
│   └── Home.jsx
├── services/         # Business logic and services
├── utils/            # Utility functions and constants
│   ├── constants.js  # Static data and configuration
│   └── helpers.js    # Helper functions
├── App.jsx           # Main App component
├── App.css           # App-specific styles
├── index.css         # Global styles and TailwindCSS
└── main.jsx          # React entry point
```

## 🎨 Design System

### Colors
- **Primary**: Blue to Purple gradient (#3B82F6 → #8B5CF6)
- **Accent**: Teal (#14B8A6) and Emerald (#10B981)
- **Background**: Dark slate tones (#0F172A, #1E293B)
- **Text**: Light gray (#F8FAFC) with muted secondary (#94A3B8)

### Typography
- **Headings**: Outfit font family
- **Body**: Inter font family

### Effects
- Glassmorphism cards
- Gradient text
- Smooth animations (fadeIn, slideIn, pulse, float)
- Hover transformations

## 🧩 Component Architecture

### Pages
- **Home**: Main landing page composing all sections

### Components
- **Navbar**: Fixed navigation with glassmorphism
- **Hero**: Landing section with animated background
- **Features**: 6-card grid showcasing benefits
- **HowItWorks**: 3-step process timeline
- **UploadSection**: File upload with drag-and-drop
- **Statistics**: Animated counter metrics
- **Footer**: Site footer with links

### Utils
- **constants.js**: Static data for features, steps, navigation
- **helpers.js**: Utility functions for animations and validation

## 🚀 Key Features

- **Responsive Design**: Mobile-first approach
- **Smooth Animations**: Custom keyframe animations
- **Accessibility**: Semantic HTML and proper contrast
- **Modular Structure**: Separated concerns and reusable components
- **Performance**: Optimized with Google Fonts preconnect

## 📝 Future Enhancements

- API integration in `api/` directory
- Additional services in `services/` directory
- More pages for results, about, contact, etc.
- State management if needed
- Testing utilities
