# Navigation Component Specification

## Overview
- **Target file:** `src/components/Navigation.tsx`
- **Screenshot:** Top of all page views
- **Interaction model:** Static (no scroll-based changes), hover states on links, click-to-toggle MISC dropdown

## DOM Structure
```
<nav> (fixed container)
  <div> (inner flex container)
    <a href="/"> (logo link)
      <span>NEXUS</span><span class="text-gold">MAP</span>
    <div> (nav links container)
      <a>Journal</a>
      <a>Themes</a>
      <a>Tracker</a>
      <a>Comparison</a>
      <button> (MISC dropdown)
        <span>MISC</span>
        <ChevronDown icon>
    <button> (theme toggle)
      <Sun/Moon icon>
    <button> (mobile menu)
      <Menu icon>
```

## Computed Styles

### Nav Container
- position: fixed
- top: 0px
- left: 0px
- right: 0px
- backgroundColor: rgba(0, 0, 0, 0.6)
- backdropFilter: blur(24px)
- WebkitBackdropFilter: blur(24px)
- padding: 12px 32px
- height: 55px
- zIndex: 50
- display: flex
- alignItems: center
- justifyContent: space-between

### Logo
- fontSize: 12px
- fontWeight: 700
- letterSpacing: 4.8px (tracking-[0.4em])
- textTransform: uppercase
- color: rgb(255, 255, 255)
- "MAP" portion: color var(--text-gold)

### Nav Links
- fontSize: 12px
- fontWeight: 400
- color: rgba(255, 255, 255, 0.4) - var(--text-muted)
- padding: 6px (px-1.5 py-0.5)
- borderRadius: 4px
- transition: colors 0.15s ease
- textTransform: uppercase
- letterSpacing: 0.05em or normal

### Nav Link Hover
- color: var(--accent-primary) or specific theme color

### MISC Button
- display: flex
- alignItems: center
- gap: 4px (gap-1)
- cursor: pointer
- color: var(--accent-primary) - gold/amber

### Chevron Icon
- width: 12px (w-3)
- height: 12px (h-3)
- transition: transform 0.2s
- rotateZ: 0deg (default)
- rotateZ: 180deg (when dropdown open)

### Theme Toggle Button
- padding: 8px (p-2)
- borderRadius: 9999px (rounded-full)
- backgroundColor: transparent
- hover:backgroundColor: var(--glass-border)
- transition: all 0.15s
- color: var(--text-muted)
- hover:color: var(--accent-primary)

### Theme Toggle Icon
- width: 14px (w-3.5)
- height: 14px (h-3.5)

## States & Behaviors

### MISC Dropdown
- **Trigger:** Click on MISC button
- **State A (closed):** chevron rotation 0deg
- **State B (open):** chevron rotation 180deg, dropdown menu appears below
- **Transition:** transform 0.2s ease
- **Implementation:** useState for open/closed, conditional rendering of dropdown

### Link Hover
- **Trigger:** Mouse hover
- **color:** var(--text-muted) → var(--accent-primary)
- **Transition:** 0.15s ease

### Theme Toggle Hover
- **backgroundColor:** transparent → var(--glass-border)
- **color:** var(--text-muted) → var(--accent-primary)

## Props Interface

```typescript
interface NavigationProps {
  // No props - uses hardcoded links
}

interface NavLink {
  label: string;
  href: string;
}
```

## Assets
- **Icons:** ChevronDown, Sun, Moon, Menu from lucide-react

## Text Content
- Logo: "NEXUS" (white) + "MAP" (gold)
- Links: "JOURNAL", "THEMES", "TRACKER", "COMPARISON", "MISC"

## Responsive Behavior
- **Desktop (1440px):** Full nav visible, padding: 12px 32px
- **Tablet (768px):** Same as desktop
- **Mobile (390px):** Hide nav links, show hamburger menu button (Menu icon), reduce padding to ~12px 16px

## Implementation Notes
- Use `position: fixed` with `top-0 left-0 right-0`
- Apply backdrop-filter with both standard and -webkit- prefix
- Mobile menu functionality requires additional state and modal/sheet component
- MISC dropdown likely uses absolute positioning relative to button
- Ensure z-index is high enough to overlay all content (z-50)
