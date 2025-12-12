# Components Directory

This directory contains all reusable React components for the SkinAI application.

## Component Structure

### Layout Components

#### `Navbar.jsx`
- Fixed navigation bar with glassmorphism effect
- Contains logo, navigation links, and CTA button
- Responsive design (desktop menu hidden on mobile)

#### `Footer.jsx`
- Site footer with company info and links
- Multi-column layout with Quick Links and Resources
- Copyright information

### Section Components

#### `Hero.jsx`
- Landing section with animated background
- Main heading with gradient text effect
- CTA buttons for primary actions
- Decorative visualization with grid pattern

#### `Features.jsx`
- Grid display of 6 key features
- Icon, title, and description for each feature
- Hover animations on cards
- Staggered fade-in animations

#### `HowItWorks.jsx`
- 3-step process explanation
- Numbered cards with connecting line (desktop)
- Visual timeline representation

#### `UploadSection.jsx`
- Drag-and-drop file upload interface
- File selection with browse button
- File preview and action buttons
- Medical disclaimer notice

#### `Statistics.jsx`
- Animated counter statistics
- Three key metrics: Accuracy, Scans, Users
- Smooth number animations on mount

## Usage

Import components into your pages:

```jsx
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
// ... other imports

function MyPage() {
  return (
    <div>
      <Navbar />
      <Hero />
      {/* ... other components */}
    </div>
  )
}
```

## Styling

All components use TailwindCSS utility classes with custom classes defined in `index.css`:
- `.glass` - Glassmorphism effect
- `.gradient-text` - Gradient text effect
- `.card-hover` - Card hover animation
- `.btn-hover-lift` - Button lift effect
- Various animation classes

## Dependencies

- React 19.x
- TailwindCSS 4.x
- Custom animations and utilities from `index.css`
