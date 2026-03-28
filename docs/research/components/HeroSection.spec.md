# HeroSection Component Specification

## Overview
- **Target file:** `src/components/HeroSection.tsx`
- **Screenshot:** Below navigation, contains "INDEX" title
- **Interaction model:** Static (no animations)

## DOM Structure
```
<section> (hero container)
  <div> (title row - flex justify-between)
    <div> (left side)
      <h1> (INDEX heading)
        <span>INDEX</span>
        <button><Copy icon></button>
      <p> (subtitle - "MARKET ARCHITECTURE OVERVIEW")
    <div> (right side)
      <input type="search" placeholder="FIND SECTORS, STOCKS OR SYMBOL">
```

## Computed Styles

### Hero Container
- paddingTop: 96px or 128px (pt-24 md:pt-32) - accounts for fixed nav
- paddingBottom: 40px (pb-10 or pb-12)
- maxWidth: 1280px (max-w-7xl)
- marginX: auto
- paddingX: 12px mobile, 32px desktop (px-3 md:px-8)

### INDEX Heading
- fontSize: 48px or larger (text-4xl md:text-5xl)
- fontWeight: 300 or 400 (font-light)
- letterSpacing: 0.2em or wider (tracking-[0.2em])
- color: rgb(255, 255, 255)
- textTransform: uppercase
- lineHeight: 1.2
- display: flex
- alignItems: center
- gap: 12px (gap-3)

### Copy Icon Button
- width: 16px
- height: 16px
- color: var(--text-muted)
- cursor: pointer
- opacity: 0.6
- hover:opacity: 1
- transition: opacity 0.2s

### Subtitle
- fontSize: 13px or 14px
- fontWeight: 600 or 700
- letterSpacing: 0.1em (tracking-wider)
- color: var(--text-gold) - #C5A059
- textTransform: uppercase
- marginTop: 8px (mt-2)

### Search Input (right side)
- width: auto (w-auto)
- maxWidth: 400px or similar
- padding: 10px 16px (px-4 py-2.5)
- backgroundColor: transparent or rgba(255, 255, 255, 0.03)
- border: 1px solid var(--glass-border)
- borderRadius: 8px (rounded-lg)
- color: rgb(255, 255, 255)
- fontSize: 12px or 13px
- fontWeight: 500
- letterSpacing: 0.05em
- placeholder:color: var(--text-muted)
- focus:borderColor: var(--accent-primary)
- focus:outline: none
- transition: border-color 0.2s

## States & Behaviors

### Copy Button Hover
- **opacity:** 0.6 → 1.0
- **Transition:** 0.2s ease

### Search Input Focus
- **borderColor:** var(--glass-border) → var(--accent-primary)
- **Transition:** 0.2s ease

## Props Interface

```typescript
interface HeroSectionProps {
  title?: string; // Default: "INDEX"
  subtitle?: string; // Default: "MARKET ARCHITECTURE OVERVIEW"
  searchPlaceholder?: string; // Default: "FIND SECTORS, STOCKS OR SYMBOL"
}
```

## Assets
- **Icons:** Copy from lucide-react

## Text Content
- Title: "INDEX"
- Subtitle: "MARKET ARCHITECTURE OVERVIEW"
- Search placeholder: "FIND SECTORS, STOCKS OR SYMBOL"

## Responsive Behavior
- **Desktop (1440px):** Flex row, search on right, padding-top: 128px
- **Tablet (768px):** Same as desktop
- **Mobile (390px):** Stack vertically (flex-col), search full width, padding-top: 96px

## Implementation Notes
- Use max-w-7xl container with mx-auto for centering
- Title and search should be in a flex container with justify-between on desktop
- On mobile, stack title and search with gap
- Copy button should only show icon, no text
- Search input type should be "search" for native clear button on some browsers
