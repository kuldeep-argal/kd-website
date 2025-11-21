# KD Die Cast Car - E-commerce Platform

## Overview

KD Die Cast Car is an automotive-inspired e-commerce platform specializing in premium Hot Wheels and die-cast collectibles. The application provides a visually striking shopping experience with a focus on collector enthusiasts, featuring product galleries, shopping cart functionality, and contact capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool and development server.

**UI Framework**: Shadcn/ui component library built on Radix UI primitives, configured with the "new-york" style variant. Components are highly customizable through Tailwind CSS with a custom design system.

**Styling**: Tailwind CSS with a custom automotive-themed design system featuring:
- Primary red accent color (#DC2626 or #EF4444) for CTAs and highlights
- Deep black backgrounds for premium aesthetic
- Metallic silver for secondary elements
- Custom font stack including Montserrat for headings and Inter/Open Sans for body text

**Routing**: Wouter for client-side routing (lightweight React Router alternative).

**State Management**: 
- React Context API for shopping cart state (`CartProvider`)
- TanStack Query (React Query) for server state management and caching

**Key Design Patterns**:
- Component composition with Radix UI primitives
- Context-based global state for cart functionality
- Server state separation using React Query
- Form validation with React Hook Form and Zod schemas

### Backend Architecture

**Runtime**: Node.js with Express.js framework

**API Design**: RESTful API with the following endpoints:
- `GET /api/products` - Retrieve all products
- `GET /api/products/:id` - Retrieve single product
- `POST /api/contact` - Submit contact form messages

**Server Configuration**:
- Development mode: Vite middleware integration for HMR
- Production mode: Serves static assets from dist/public directory
- Raw body parsing for webhook support (stored in `req.rawBody`)

**Build Process**:
- Client: Vite bundles React application
- Server: esbuild bundles server code to ESM format
- Separate development and production entry points

### Data Storage Solutions

**Current Implementation**: In-memory storage (`MemStorage` class) with seeded product data.

**Schema Design** (Drizzle ORM ready):
- **Products Table**: id (UUID), name, price (decimal), image, description
- **Contact Messages Table**: id (UUID), name, email, message, createdAt (timestamp)

**Database Configuration**: 
- Drizzle ORM configured for PostgreSQL dialect
- Connection via `@neondatabase/serverless` package
- Schema validation using Drizzle-Zod for type-safe inserts
- Migration files output to `./migrations` directory

**Migration Strategy**: Database schema can be pushed using `npm run db:push` command. The application is designed to seamlessly transition from in-memory storage to PostgreSQL by implementing the `IStorage` interface with a database-backed storage class.

### Authentication and Authorization

**Current Status**: No authentication system implemented. The application is designed as a public-facing e-commerce site without user accounts.

**Future Considerations**: Contact form submissions are stored but not linked to user accounts. If authentication is added, session management via `connect-pg-simple` is already included in dependencies.

## External Dependencies

### Third-Party UI Libraries
- **Radix UI**: Comprehensive set of accessible component primitives (accordion, dialog, dropdown, popover, select, tabs, toast, etc.)
- **Lucide React**: Icon library for UI elements
- **React Icons**: Additional icon set (used for social media icons)
- **Embla Carousel**: Carousel/slider component library
- **cmdk**: Command palette component

### Database & ORM
- **Drizzle ORM**: Type-safe SQL ORM with PostgreSQL support
- **@neondatabase/serverless**: Serverless PostgreSQL driver for Neon database
- **connect-pg-simple**: PostgreSQL session store (not currently utilized)

### Form Handling & Validation
- **React Hook Form**: Form state management
- **Zod**: Schema validation for type safety
- **@hookform/resolvers**: Zod resolver integration for React Hook Form

### State Management & Data Fetching
- **TanStack Query (React Query)**: Async state management, caching, and data fetching
- Query configuration: Infinite stale time, no automatic refetching, single retry on failure

### Development Tools
- **Vite**: Fast build tool and dev server with HMR
- **@vitejs/plugin-react**: React support for Vite
- **Replit-specific plugins**: Runtime error overlay, cartographer, dev banner (development only)

### Styling & CSS
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **PostCSS**: CSS processing with Autoprefixer
- **class-variance-authority**: Utility for creating variant-based component styles
- **clsx & tailwind-merge**: Class name utilities for conditional styling

### Build & Deployment
- **esbuild**: Fast JavaScript bundler for server code
- **tsx**: TypeScript execution for development server
- Development command uses tsx with hot reload
- Production build creates optimized bundles for both client and server

### Asset Management
- Custom Vite alias configuration for asset imports (`@assets`)
- Generated images stored in `attached_assets/generated_images/`
- Static assets served from `dist/public` in production