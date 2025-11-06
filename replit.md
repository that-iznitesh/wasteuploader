# OceanReborn - Ocean Waste Management Platform

## Overview

OceanReborn is a multi-stakeholder ocean waste management platform that connects citizens, waste collectors, recyclers, buyers, and administrators in a circular economy ecosystem. The platform gamifies environmental action through a credit-based reward system, enables waste reporting and collection coordination, facilitates recycling operations, and provides a marketplace for recycled ocean materials.

**Core Purpose**: Transform ocean waste management through coordinated action across multiple stakeholder groups, incentivizing participation through green credits, real-time tracking, and sustainable commerce.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript, using Vite as the build tool and development server.

**UI Component System**: 
- Shadcn UI component library (New York style variant) providing a comprehensive set of pre-built, accessible components
- Radix UI primitives for low-level accessible components
- Tailwind CSS for styling with custom design tokens and spacing system
- Component library organized under `@/components/ui` with path aliases for clean imports

**State Management**:
- React Query (TanStack Query) for server state management and API interactions
- Local component state using React hooks for UI-specific state
- No global state management solution - relies on component composition and prop drilling

**Routing & Navigation**:
- Single-page application with view-based routing managed in `App.tsx`
- States: landing → signup → role-selector → dashboard (role-specific)
- No traditional router library - manual state-based view switching

**Design System**:
- Ocean/wave-themed animations and interactions
- Responsive grid layouts (1/2/3 columns based on breakpoints)
- Tailwind spacing primitives: 2, 4, 6, 8, 12, 16 for consistent rhythm
- Card-based component architecture with hover effects and elevation states
- Dark/light theme support via CSS custom properties and class-based toggling

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript.

**API Design**:
- RESTful API structure with all routes prefixed under `/api`
- JSON request/response format
- Middleware for request logging, timing, and response capture
- Raw body parsing enabled for webhook support

**Development Setup**:
- Vite middleware integration for HMR (Hot Module Replacement) during development
- Custom logger with timestamp formatting
- Separate production/development configurations
- Replit-specific plugins for runtime error overlay and dev tooling

**Data Access Layer**:
- Storage interface pattern (`IStorage`) defining CRUD operations
- In-memory storage implementation (`MemStorage`) for development/demo
- Designed for future database integration via interface swapping

### Data Storage Solutions

**Current Implementation**: In-memory storage using JavaScript Maps.

**Database Schema** (defined in `shared/schema.ts`):
- **Users Table**: 
  - Primary fields: id (UUID), username (unique), password, role, credits
  - Roles: public, collector, recycler, buyer, admin
  - Credits system for gamification rewards
  
**Planned Database**: PostgreSQL via Neon serverless database
- Drizzle ORM configured for PostgreSQL dialect
- Migration system configured under `./migrations`
- Connection via `DATABASE_URL` environment variable
- Schema validation using Zod (drizzle-zod integration)

**Data Types**:
- WasteType: plastic | fishing-nets | glass | metal | other
- WasteStatus: pending | collected | recycled
- UserRole: public | collector | recycler | buyer | admin

### Authentication and Authorization

**Current State**: No authentication implemented - placeholder user management in storage layer.

**Designed Role System**:
- Five distinct user roles with different dashboard experiences
- Role-based UI rendering (separate dashboard components per role)
- Role selected during signup flow and stored with user profile
- No JWT/session management currently implemented

**Future Implementation Considerations**:
- Session storage support via `connect-pg-simple` (dependency included)
- Password hashing required before production deployment
- Role-based access control for API endpoints

### External Dependencies

**UI & Visualization Libraries**:
- Recharts for data visualization (charts, graphs, pie charts, bar charts)
- Canvas-confetti for celebration animations on user actions
- Lucide React for consistent icon system
- Embla Carousel for potential carousel components
- React Day Picker for calendar/date selection

**Form Management**:
- React Hook Form for form state and validation
- Zod for schema validation
- @hookform/resolvers for Zod integration

**Database & ORM**:
- Drizzle ORM for type-safe database queries
- @neondatabase/serverless for PostgreSQL connection
- Drizzle Kit for migrations and schema management

**Development Tools**:
- Vite for build tooling and development server
- esbuild for server bundling
- TypeScript for type safety across stack
- Replit-specific plugins for enhanced development experience

**Build & Deployment**:
- Vite builds client to `dist/public`
- esbuild bundles server to `dist` as ESM
- Production server serves static assets after build
- Environment-based configuration (NODE_ENV)