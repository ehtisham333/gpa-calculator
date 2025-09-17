# Overview

This is a comprehensive high school GPA calculator web application built with React, TypeScript, and Express. The application provides advanced GPA calculation features including weighted/unweighted calculations, semester management, college admission requirement comparisons, goal planning, and detailed analytics. It follows a modern full-stack architecture with a focus on educational tools for high school students planning for college.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The application uses a **React-based Single Page Application (SPA)** architecture with TypeScript for type safety. The frontend is built using:

- **Vite** as the build tool and development server for fast development and optimized production builds
- **React Router (wouter)** for client-side routing with a simple route structure
- **Tailwind CSS** with a custom design system following shadcn/ui component patterns
- **Component-driven architecture** with reusable UI components organized in a clear hierarchy

The design system implements a **gradient-based color scheme** (blue to teal) matching professional calculator aesthetics, with carefully defined spacing, typography, and interaction patterns documented in the design guidelines.

## Backend Architecture

The backend follows a **minimal Express.js REST API** pattern:

- **Express server** with middleware for JSON parsing, request logging, and error handling
- **Modular route registration** system allowing easy API endpoint expansion
- **Storage abstraction layer** with interface-based design supporting multiple storage implementations
- **Development/production environment** handling with Vite integration for seamless development

The current implementation uses in-memory storage but is designed to easily swap in database persistence through the storage interface.

## Data Storage Solutions

The application is configured for **PostgreSQL** database integration using:

- **Drizzle ORM** for type-safe database operations and migrations
- **Neon Database** as the PostgreSQL provider (configured via @neondatabase/serverless)
- **Schema-first approach** with TypeScript types generated from database schema
- **Migration system** using drizzle-kit for database version control

Current schema includes basic user management with extensibility for GPA data persistence.

## State Management

The frontend uses a **React-centric state management** approach:

- **Local component state** for form inputs and UI interactions
- **TanStack React Query** for server state management, caching, and synchronization
- **Props drilling** for passing data between related components
- **Local storage** (planned) for persisting calculator data client-side

## Authentication and Authorization

Basic authentication infrastructure is prepared with:

- **User schema** with username/password fields
- **Session-based authentication** placeholder in storage interface
- **Route protection** structure ready for implementation
- **connect-pg-simple** configured for PostgreSQL session storage

## Component Architecture

The application follows a **feature-based component organization**:

- **Core calculator components** (SemesterManager, CourseEntry, GpaCalculatorApp)
- **Analytics components** (AnalyticsDashboard, CollegeRequirements)
- **Utility components** (GpaGoalPlanner, ExportTools, GradeConversionHelper)
- **UI component library** based on Radix UI primitives with custom styling

Each component is designed for reusability and follows consistent prop interfaces for data flow.

# External Dependencies

## UI Framework and Styling
- **Radix UI** - Comprehensive set of accessible, unstyled UI primitives for building the interface
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development with custom design tokens
- **Lucide React** - Modern icon library providing consistent iconography throughout the app
- **class-variance-authority & clsx** - Utility libraries for conditional CSS class composition

## Data Visualization
- **Recharts** - React charting library for displaying GPA analytics, trends, and grade distributions
- **Embla Carousel** - Touch-friendly carousel component for mobile-responsive data presentation

## Database and ORM
- **Drizzle ORM** - Type-safe SQL ORM with excellent TypeScript integration
- **@neondatabase/serverless** - Serverless PostgreSQL database driver optimized for edge environments
- **connect-pg-simple** - PostgreSQL session store for Express sessions

## Form Handling and Validation
- **React Hook Form** - Performant forms library with minimal re-renders
- **@hookform/resolvers** - Validation resolvers for React Hook Form
- **Zod** - TypeScript-first schema validation library
- **drizzle-zod** - Integration layer between Drizzle schemas and Zod validation

## Development and Build Tools
- **Vite** - Fast build tool and development server with React plugin support
- **TypeScript** - Static type checking for enhanced developer experience and code reliability
- **ESBuild** - Fast JavaScript bundler used by Vite for production builds
- **@replit/vite-plugin-runtime-error-modal** - Development error handling for Replit environment

## Utility Libraries
- **date-fns** - Modern date utility library for handling academic calendar calculations
- **nanoid** - Tiny, secure URL-friendly unique string ID generator
- **TanStack React Query** - Powerful data synchronization and caching library for server state management