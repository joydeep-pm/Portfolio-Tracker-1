# Page Topology - Nexus Theme Tracker

## Views to Clone
1. Themes (market-map) - https://nexus.themetracker.workers.dev/?view=market-map
2. Tracker - https://nexus.themetracker.workers.dev/?view=tracker&trackerTf=1M
3. Comparison - https://nexus.themetracker.workers.dev/?view=compare&compareTf=5D
4. Stock Niche Mapper - https://nexus.themetracker.workers.dev/?view=mapper
5. Universe - https://nexus.themetracker.workers.dev/?view=universe
6. Domain Vector - https://nexus.themetracker.workers.dev/?view=domain
7. Fundamentals - https://nexus.themetracker.workers.dev/?view=fundamentals

## Shared Components (Common Across All Views)

### 1. Navigation Bar (Fixed Top)
- Logo "NEXUSMAP" with link to universe view
- Navigation links: JOURNAL, THEMES, TRACKER, COMPARISON, MISC (dropdown)
  - MISC dropdown contains: Stock Niche Mapper, Universe, Domain Vector, Fundamentals
- Theme toggle button (sun icon)
- Mobile menu button
- **Position:** Fixed at top, z-index layered above content
- **Interaction Model:** Click-driven navigation, hover states on links

### 2. Layout Structure
- Full viewport height
- Dark background with dual radial gradients:
  - Top-left: rgba(197, 160, 89, 0.05) (gold tint)
  - Bottom-right: rgba(79, 70, 229, 0.05) (purple tint)
- Main content area below fixed nav

## View-Specific Sections

### Themes View (market-map)
**Current view - detailed structure:**

1. **Page Header**
   - Title: "MARKET ARCHITECTURE"
   - Subtitle: "DEEP THEMATIC MAPPING"
   - Server status: "SERVER · 22H OLD"

2. **Control Bar**
   - View toggle: Heatmap View (active) / Chart Grid View
   - Category toggle: THEMATIC (active) / MACRO
   - Search box with search icon
   - NSE button (active with gold dot)
   - REV (Revenue) toggle button

3. **Performance Analytics Legend**
   - Color scale indicator
   - "-5%" to "+5%" labels
   - "Neg" / "Pos" indicators
   - SORT button

4. **Watchlist Sync Card**
   - Title: "WATCHLIST SYNC"
   - Subtitle: "Auto-sync 179 industries directly to TradingView"
   - Arrow icon

5. **Category Sections** (Multiple, scrollable)
   - Section headers with "View Group Charts" button
   - Heat map tables with:
     - Cluster name column
     - Stock count in parentheses
     - Performance data across timeframes: 1D, 1W, 1M, 3M, 6M, 12M, YTD
     - Color-coded cells (red for negative, green for positive)

   Categories include:
   - I. FINANCIAL BACKBONE
   - II. INDUSTRIAL & DEFENSE ALPHA
   - BANKING & FINANCIAL SERVICES
   - AUTOMOTIVE (STOCKS)
   - AUTOMOTIVE COMPONENTS
   - And more...

**Interaction Model:**
- Static content with scroll
- Hover states on table rows
- Click on "View Group Charts" buttons
- Search filters content

### Other Views
**TBD** - Will be documented when we visit those URLs

## z-Index Layers (Top to Bottom)
1. Navigation bar (fixed)
2. Dropdowns/modals (when active)
3. Main content (scrollable)
4. Background gradients
