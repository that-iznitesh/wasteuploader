# OceanReborn Design Guidelines

## Design Approach
**Multi-Stakeholder Dashboard Platform** - Each user role receives a tailored dashboard experience with shared design language but role-specific functionality.

## Core Design Elements

### Typography
- **Headers:** Bold, modern sans-serif for dashboard titles and metric callouts
- **Body:** Clean, readable font for data tables and descriptions
- **Metrics/Numbers:** Prominent display font for counters and statistics
- **Scale:** Large numbers for impact metrics, medium for card headers, standard for body content

### Layout System
Use Tailwind spacing primitives: **2, 4, 6, 8, 12, 16** for consistent rhythm
- Card padding: p-6
- Section spacing: py-12 to py-16
- Component gaps: gap-4 to gap-6
- Grid layouts: grid-cols-1 md:grid-cols-2 lg:grid-cols-3

### Component Library

**Dashboard Cards**
- Elevated cards with subtle shadows
- Hover states with gentle lift effect (except on hero images)
- Wave/ocean-themed hover animations for cleanup events
- Tilt effect for marketplace product cards

**Interactive Maps**
- Pulsing/rippling pin animations for waste locations
- Animated route paths for collector optimization
- Heat map zones (blue gradient) for density visualization
- Mock geolocation pin placement interface

**Data Visualization (Recharts)**
- Smooth entry animations for all charts
- Pie charts for material distribution
- Line charts for trends and forecasts
- Bar charts for top contributors/materials
- Circular/radial gauges for progress/credit meters
- Animated counters with scroll-trigger activation

**Forms & Inputs**
- Drag-and-drop image upload cards
- Dropdown selectors for waste types (Plastic, Fishing Nets, Glass, Metal)
- Category tag selection with active states
- Filter bars with dropdown combinations

**Tables**
- Sortable data grids for reports, orders, and logs
- Animated status tags with color-coded states (Pending → Collected → Recycled)
- Toggle switches for collection status
- Action buttons (approve/reject) with smooth transitions

**Modals & Overlays**
- Sliding modals for "Request Waste" and redemption flows
- Particle burst animations for credit rewards
- Confetti animation on successful report submission
- Toast notifications for all success actions

**Gamification Elements**
- Animated leaderboard with rank transitions
- Trophy icons and avatar displays
- Badge grid with glowing borders (locked/unlocked states)
- Progress bars for milestone tracking
- "+10 Green Credits" reward popups

### Animations
**Strategic Animation Usage:**
- Confetti on report submission success
- Rippling pins on waste location maps
- Typing effect for AI suggestions
- Particle bursts for EcoWallet redemptions
- Wave hover on cleanup event cards
- Smooth chart transitions (all Recharts)
- Scroll-triggered fade-ins on Analytics page
- Floating motion for partner logos
- Flowing background on About mission section
- Card pop animations on Marketplace
- Rank transition animations on Leaderboard

### Color Palette (Conceptual)
Ocean-inspired theme with sustainability focus:
- Primary actions and interactive elements
- Success states for completed/recycled items
- Warning indicators for pending/urgent collections
- Neutral backgrounds for dashboard containers
- Accent colors for credits, badges, and achievements

## Dashboard-Specific Guidelines

### Public Dashboard
Multi-section layout: Report Waste, Floating Waste Map, Cleanup Drives, My Reports, Impact Metrics, Leaderboard, EcoWallet
- Prominent image upload card with drag-drop
- Large map interface with interactive pins
- Event cards in grid (2-3 columns on desktop)
- Impact dashboard with circular progress rings and trend graph

### Collector Dashboard
Map-centric with operational focus:
- Full-width filterable map with pulsing pins
- Route visualization with animated path lines
- Pickup log table with status toggles
- Summary charts (pie for materials, line for performance)

### Recycler Dashboard
Inventory and AI-driven insights:
- Grid layout for waste inventory
- Prominent AI suggestion box with typing animation
- Production tracker bar charts
- Mock blockchain transaction log with scrolling

### Buyer/Company Dashboard
Marketplace and impact focus:
- Product grid with hover zoom and tilt
- Impact level badges on each product
- Circular CO₂ offset gauge
- Orders table with donation flow

### Admin Dashboard
Comprehensive overview and management:
- Metric cards at top (4-6 key statistics)
- Verification queue with approve/reject actions
- User management table
- Forecast visualization with early warning map
- Analytics charts (bar for rewards, pie for wallet distribution)

## Page-Specific Layouts

**Impact Analytics:** Full-width map heat visualization, animated metric counters, multiple chart types with scroll animations

**Gamification Hub:** Leaderboard grid, badge showcase, progress tracking, redemption interface

**Marketplace:** Product grid (3-4 columns), filter/sort bar, "Made from" impact badges, smooth card animations

**About:** Mission section with animated background, team grid with hover bios, floating partner logos, prominent CTA

## Images
- **Dashboard Headers:** Ocean/wave imagery as subtle backgrounds (low opacity)
- **Marketplace Products:** Mock product photos showing recycled goods
- **Team Section:** Team member photos in grid layout
- **Partner Logos:** NGO and corporate partner branding
- **Waste Reports:** User-uploaded images in report cards and tables
- **Event Cards:** Cleanup drive location photos

**No large hero image** - This is a dashboard application focused on functionality over marketing.

## Responsive Behavior
- Cards stack to single column on mobile
- Charts resize and simplify on smaller screens
- Maps maintain full-width with adjusted controls
- Tables convert to stacked card views on mobile
- Grid layouts: 1 column (mobile) → 2 columns (tablet) → 3-4 columns (desktop)

## Mock Data Infrastructure
Use JSON files: users.json, reports.json, events.json, products.json, transactions.json for all dashboard content. All AI features are frontend-only with mock animated outputs.