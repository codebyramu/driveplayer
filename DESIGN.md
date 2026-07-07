# DriveStream Design System

## 1. Visual Theme & Atmosphere
**Philosophy**: "Calm & Clarity Over Complexity." The interface should feel reliable, immersive, and elegantly simple.
**Atmosphere**: Premium, minimal, media-first.
**Pitch**: A cinematic Google Drive media player.

## 2. Color Palette & Roles
```css
:root {
  /* Light Theme */
  --bg-primary: #fcfcfc;
  --bg-secondary: #f3f4f6;
  --bg-sidebar: #ffffff;
  --text-primary: #111827;
  --text-secondary: #4b5563;
  --accent-color: #6366f1; /* Indigo */
  --accent-hover: #4f46e5;
  --border-color: #e5e7eb;
  --danger: #ef4444;
  --glass-bg: rgba(255, 255, 255, 0.7);
  --glass-border: rgba(255, 255, 255, 0.4);
}

[data-theme='dark'] {
  /* Dark Theme */
  --bg-primary: #0a0a0b;
  --bg-secondary: #121214;
  --bg-sidebar: #18181b;
  --text-primary: #f9fafb;
  --text-secondary: #9ca3af;
  --accent-color: #818cf8; /* Soft Indigo */
  --accent-hover: #a5b4fc;
  --border-color: #27272a;
  --danger: #f87171;
  --glass-bg: rgba(24, 24, 27, 0.6);
  --glass-border: rgba(255, 255, 255, 0.08);
}
```

## 3. Typography Rules
- **Font Family**: 'Outfit', sans-serif (Google Fonts)
- **Scale**:
  - H1: 3.5rem (Hero) / 2.5rem (Page Title), 700
  - H2: 2rem, 600
  - H3: 1.25rem, 500
  - Body: 1rem (16px), 400, Line-height 1.5
  - Small: 0.875rem, 400

## 4. Component Stylings
- **Buttons**: Rounded-full, 44px min-height for touch.
- **Cards**: 12px border-radius, subtle shadow `0 4px 6px -1px rgba(0, 0, 0, 0.1)`.
- **Inputs**: Solid borders, distinct focus rings (`0 0 0 2px var(--accent-color)`).

## 5. Layout Principles
- **Sidebar**: Fixed width 280px on desktop, collapsible on mobile.
- **Main Content**: Max-width 1600px for large screens.
- **Spacing**: 8px base grid (8, 16, 24, 32, 48, 64).

## 6. Depth & Elevation
- Elevate interactive elements on hover (y: -4px).
- Use `backdrop-filter: blur(24px)` for modal overlays and sticky headers.

## 7. Animation & Interaction (L2)
- **Library**: `framer-motion`
- **Easing**: Spring physics (stiffness 300, damping 30) for interactions.
- **Page Transitions**: Fade in / out.
- **Scroll Reveals**: Elements slide up and fade in when entering the viewport.

## 8. Do's and Don'ts
- **DO** provide immediate visual feedback for clicks (< 100ms).
- **DO** use icons alongside text for better scanning.
- **DO** ensure a 4.5:1 color contrast ratio for text.
- **DO** respect `prefers-reduced-motion`.
- **DON'T** use pure black or pure white for large backgrounds.
- **DON'T** bury navigation in a hamburger menu on desktop.
- **DON'T** autoplay video with sound without user interaction.
- **DON'T** use aggressive animations that distract from content.

## 9. Responsive Behavior
- Breakpoints: Mobile (<768px), Tablet (768px - 1024px), Desktop (>1024px).
- Mobile layout: Sidebar becomes a bottom navigation bar or a slide-out drawer.
