# StyleHub E-commerce Platform

## Overview

StyleHub is a modern e-commerce fashion website built with React, Express, and PostgreSQL. The application provides a complete online shopping experience with product browsing, category filtering, shopping cart functionality, and a responsive design. It features a contemporary interface showcasing clothing and accessories with advanced filtering capabilities and an intuitive user experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern component patterns
- **Routing**: Wouter for lightweight client-side routing
- **UI Framework**: Tailwind CSS with shadcn/ui component library for consistent design system
- **State Management**: React Context API for global cart state management
- **Data Fetching**: TanStack Query (React Query) for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Framework**: Express.js with TypeScript for the REST API server
- **Data Storage**: In-memory storage implementation with interface for future database integration
- **API Design**: RESTful endpoints for product operations (/api/products)
- **Middleware**: Custom logging middleware for request/response monitoring

### Database Schema
- **Products Table**: Comprehensive schema with id, name, brand, price, image, category, sizes array, colors array, description, inStock boolean, and featured boolean
- **ORM**: Drizzle ORM configured for PostgreSQL with type-safe schema definitions
- **Migrations**: Drizzle Kit for database schema management

### Component Architecture
- **Modular Design**: Reusable UI components (ProductCard, CartModal, Header, etc.)
- **Context Providers**: CartProvider for global shopping cart state
- **Custom Hooks**: useCart for cart operations, useToast for notifications
- **Responsive Layout**: Mobile-first design with adaptive navigation and filtering

### Styling System
- **Design System**: shadcn/ui with New York style variant
- **CSS Framework**: Tailwind CSS with custom color palette and design tokens
- **Typography**: Inter font family for modern, clean typography
- **Theming**: CSS custom properties for consistent color and spacing system

## External Dependencies

### Core Libraries
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight React router
- **drizzle-orm**: Type-safe ORM for PostgreSQL
- **@neondatabase/serverless**: Neon database integration for PostgreSQL

### UI Components
- **@radix-ui**: Comprehensive set of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **clsx**: Conditional className utility

### Development Tools
- **typescript**: Static type checking
- **vite**: Build tool and dev server
- **esbuild**: Fast JavaScript bundler for production
- **tsx**: TypeScript execution engine

### Image Assets
- **Unsplash**: Product images sourced from Unsplash API for realistic product showcase
- **Google Fonts**: Web fonts (Inter, DM Sans, Fira Code, Geist Mono) for typography variety