# Heat Map Component Structure

## Table Structure
- Element: `<table>` with `border-separate` spacing
- Classes: `w-full text-left border-separate border-spacing-x-1 border-spacing-y-1.5 table-fixed`
- Layout: Fixed table layout with percentage-based column widths

## Column Structure
- **Cluster column**: 37% width, left-aligned
- **Performance columns**: 9% width each, center-aligned
- Headers: 1D, 1W, 1M, 3M, 6M, 12M, YTD
- Header font: 8px, black weight, uppercase, tracking-[0.1em]

## Cell Structure
Each performance cell contains:
```html
<td class="p-0 pl-1">
  <div class="h-5.5 flex items-center justify-center text-[8.5px] rounded-[4px] transition-all duration-500 [COLOR_CLASSES] font-bold">
    <span class="line-clamp-1">-3.4%</span>
  </div>
</td>
```

## Color Scale (Negative Values)
- **Large negative** (< -10%): 
  - bg: #f43f5e (rgb(244, 63, 94))
  - border: #e11d48
  - text: white
  - font-weight: black (900)

- **Moderate negative** (~-7%):
  - bg: #fb7185 (rgb(251, 113, 133))
  - border: #f43f5e
  - text: white
  - font-weight: bold (700)

- **Small negative** (~-3%):
  - bg: #fda4af or #fecdd3 (rgb(253, 164, 175) or rgb(254, 205, 211))
  - border: #fda4af
  - text: #881337 (dark red)
  - font-weight: bold (700)

- **Very small negative** (~-1%):
  - bg: #fecdd3 (lightest pink)
  - border: #fda4af
  - text: #881337
  - font-weight: bold

## Color Scale (Positive Values)
(Need to extract - likely green/teal scale)

## Cluster Name Cell
- Contains cluster name + count in parentheses
- Example: "Public Sector Bank(12)"
- Classes: `pr-1 py-0.5 relative cursor-pointer md:cursor-help`
- Has hover states

## Section Header
- H3 element with:
  - text-[12.5px]
  - font-black
  - uppercase
  - tracking-[0.2em]
  - text-[var(--accent-primary)] (gold color)
- Contains "View Group Charts" button (appears on hover)

## Animation/Transitions
- Cell divs: `transition-all duration-500`
- Rows likely have hover states
- Group hover effects on headers

## Responsive Behavior
- Likely shows fewer columns on mobile
- Font sizes may adjust
