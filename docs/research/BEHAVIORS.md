# Interaction Behaviors - Universe View

This document captures all dynamic behaviors, transitions, and interactive states observed on the target site.

## Global Behaviors

### Scroll Behavior
- **Type**: Native browser scroll (no smooth scroll library)
- **Scroll-driven animations**: NONE detected
- **Scroll-snap**: NONE

### Theme System
- **Toggle**: Sun/moon icon in header
- **Current view**: Dark theme only visible
- **Mechanism**: Likely CSS variable swap (not tested)

## Navigation Header

### Initial State (Scroll Position 0)
- Background: rgba(0, 0, 0, 0.6)
- Backdrop filter: blur
- Position: Fixed top

### Scrolled State
- **No changes detected** - header remains the same throughout scroll

### Link Hover States
- Text color: var(--text-muted) → var(--accent-primary)
- Transition: 0.15s ease

### MISC Dropdown
- **Trigger**: Click on MISC button
- **Chevron rotation**: 0deg → 180deg
- **Transition**: transform transition
- **Menu behavior**: Not tested (would need click interaction)

### Search Input
- **Focus state**: Not tested
- **Placeholder**: "FIND SECTORS, STOCKS OR SYMBOL"

## Hero Section

### INDEX Heading
- **Copy icon hover**: Not tested
- **Static behavior**: No animation on page load/scroll

### Subtitle
- **Color**: Gold/amber (#C5A059 region)
- **Static**: No animation

## Node Cards Grid

### Card Hover State

**Default State:**
- Border: rgba(255, 255, 255, 0.08)
- Background: transparent
- Divider line opacity: 0.2

**Hover State:**
- Border: var(--accent-primary) - colored based on card theme
- Background: var(--glass-bg) - subtle dark overlay
- Divider line opacity: 0.6
- Transition: all 0.3s ease

**Examples of border colors on hover:**
- Blue cards: border-blue-500/60
- Orange cards: border-orange-500/60
- Green cards: border-green-500/60
- Purple cards: border-purple-500/60
- Red cards: border-red-500/60
- Cyan cards: border-cyan-500/60

### Arrow Icon
- **Default**: Colored to match title
- **Hover**: No additional change (maintains color)
- **Position**: Bottom-right of card

### Count Badge
- **Static**: No hover effect

### Divider Line
- **Height**: 1px
- **Default opacity**: 0.2
- **Hover opacity**: 0.6
- **Transition**: opacity 0.7s
- **Color**: Matches card theme color

## Responsive Behaviors

### Desktop (1440px)
- 3-column grid
- Gap: 16px
- Card padding: md:p-5 (20px)

### Tablet (768px)
- 2-column grid maintained
- Gap: 16px
- Card padding: 20px

### Mobile (390px)
- 2-column grid (stays 2 columns, doesn't go to 1)
- Gap: 12px (gap-3)
- Card padding: p-3 (12px)
- Header padding reduces
- Search input may stack/resize

## Animations

### On Page Load
- **None detected** - cards appear immediately, no stagger/fade-in

### On Scroll
- **None detected** - no IntersectionObserver animations

### On Hover
- Card border color transition
- Card background transition
- Divider line opacity transition
- All transitions: ~0.3s ease

## Form Interactions

### Search Inputs
- **Not tested**: Focus states, typing behavior
- **Placeholder color**: muted/gray

## Color Theme Mapping

Each card has a theme color used for:
- Title text color
- Arrow icon color
- Divider line color
- Hover border color

**Color Palette (OKLCH values extracted):**
- Blue: oklch(0.623 0.214 259.815)
- Orange: oklch(0.769 0.188 70.08)
- Green: oklch(0.696 0.17 162.48)
- Purple: oklch(0.627 0.265 303.9)
- Red: oklch(0.645 0.246 16.439)
- Cyan: oklch(0.715 0.143 215.221)

## Performance Notes

- **GPU acceleration**: Cards have `.gpu-accel` class
- **Backdrop filter**: Used on navigation
- **Transitions**: All use CSS transitions (no JS animation libraries)
