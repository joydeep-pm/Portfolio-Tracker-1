# NodeCard Component Specification

## Overview
- **Target file:** `src/components/NodeCard.tsx`
- **Screenshot:** Visible in all page screenshots - cards in 3-column grid
- **Interaction model:** Hover-driven (border and background change on hover)

## DOM Structure
```
<a> (or <div> with role="button" depending on clickability)
  <div class="glass-card p-3 md:p-5 border ..."> (container)
    <div> (header row)
      <span> (node label - e.g., "NODE_01")
      <div> (count badge)
        <span> (count number)
    <div> (divider line - animated on hover)
    <div> (footer row)
      <div> (title container)
        <h3> (category title)
      <ArrowRight icon>
```

## Computed Styles (exact values from getComputedStyle)

### Container (.glass-card)
- display: block
- padding: 12px (mobile p-3), 20px (desktop md:p-5)
- border: 0px solid rgba(255, 255, 255, 0.08)
- borderColor: rgba(255, 255, 255, 0.08)
- backgroundColor: rgba(0, 0, 0, 0) (transparent default)
- borderRadius: Large (appears to be rounded-xl or similar ~12-16px)
- cursor: pointer
- position: relative
- overflow: hidden
- flexDirection: column
- gap: 16px (gap-4)
- transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1)
- backdropFilter: blur(10px) when glass-card active

### Node Label (top-left span)
- fontSize: 10px or 11px
- fontWeight: 600 or 700
- letterSpacing: 0.1em or wider (tracking-wider)
- textTransform: uppercase
- color: var(--text-muted) - rgba(255, 255, 255, 0.4)
- lineHeight: normal

### Count Badge (top-right)
- display: flex or inline-flex
- alignItems: center
- justifyContent: center
- padding: 2px 8px (approximately)
- backgroundColor: rgba(255, 255, 255, 0.05) or similar
- borderRadius: 9999px (rounded-full)
- fontSize: 12px
- fontWeight: 600
- color: var(--text-muted)

### Divider Line
- height: 1px
- width: 100%
- backgroundColor: matches theme color (blue-500, orange-500, etc.)
- opacity: 0.2 (default)
- transition: opacity 0.7s

### Category Title (h3)
- fontSize: 14px or 15px
- fontWeight: 700 or 800 (font-bold)
- textTransform: uppercase
- color: theme-dependent (var(--accent-blue), var(--accent-orange), etc.)
- lineHeight: 1.4 or 1.5
- letterSpacing: 0.02em or 0.03em

### Arrow Icon
- width: 16px
- height: 16px
- color: matches title color
- strokeWidth: 2

## States & Behaviors

### Default State
- border: rgba(255, 255, 255, 0.08)
- background: transparent
- divider opacity: 0.2

### Hover State
- **Trigger:** Mouse hover over card
- **Changes:**
  - borderColor: var(--accent-{theme}) with opacity (e.g., border-blue-500/60)
  - backgroundColor: var(--glass-bg) - rgba(0, 0, 0, 0.6)
  - divider opacity: 0.2 → 0.6
- **Transition:** all 0.3s ease for border and background, opacity 0.7s for divider
- **Implementation:** CSS :hover pseudo-class with Tailwind `hover:` variants

## Theme Color Mapping

Each card has a themeColor prop that maps to:
- **blue**: oklch(0.623 0.214 259.815) - border-blue-500, text-blue-400
- **orange**: oklch(0.769 0.188 70.08) - border-orange-500, text-orange-400
- **green**: oklch(0.696 0.17 162.48) - border-green-500, text-green-400
- **purple**: oklch(0.627 0.265 303.9) - border-purple-500, text-purple-400
- **red**: oklch(0.645 0.246 16.439) - border-red-500, text-red-400
- **cyan**: oklch(0.715 0.143 215.221) - border-cyan-500, text-cyan-400

## Props Interface

```typescript
interface NodeCardProps {
  nodeLabel: string;    // e.g., "Node_01"
  title: string;        // e.g., "Abrasives & Bearings"
  count: number;        // e.g., 1
  themeColor: 'blue' | 'orange' | 'green' | 'purple' | 'red' | 'cyan';
  href?: string;        // Optional link destination
}
```

## Assets
- **Icons:** ArrowRight from lucide-react (already in icons.tsx)

## Text Content
- Node label: Uppercase (e.g., "NODE_01")
- Title: Uppercase with spaces (e.g., "ABRASIVES & BEARINGS")
- Count: Number (e.g., "1", "4")

## Responsive Behavior
- **Desktop (1440px):** padding: 20px (md:p-5)
- **Tablet (768px):** padding: 20px (maintains md:p-5)
- **Mobile (390px):** padding: 12px (p-3)
- **Grid placement:** Card width is 100% of grid cell, grid handles responsive columns

## Implementation Notes
- Use dynamic class names for theme colors (e.g., `border-${themeColor}-500/60`)
- GPU acceleration with transform: translateZ(0)
- Ensure backdrop-filter works (add -webkit-backdrop-filter for Safari)
- Card should be an anchor tag if href is provided, otherwise a div
- Use group hover pattern for divider line animation
