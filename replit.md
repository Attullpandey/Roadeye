# Overview

RoadWatch India is a comprehensive pothole detection and management system designed for Indian road infrastructure. The application serves as a digital platform for citizens to report road issues, municipal authorities to track repairs, and data analysts to predict future pothole formations using AI-driven insights. The system aims to improve road safety and infrastructure maintenance across Indian cities and states.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built using React with TypeScript, leveraging modern patterns and libraries:
- **UI Framework**: React 18 with TypeScript for type safety
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
The backend follows a REST API pattern with Express.js:
- **Framework**: Express.js with TypeScript for the API server
- **Storage Pattern**: Interface-based storage abstraction allowing for multiple implementations
- **Current Implementation**: In-memory storage with sample Indian city data
- **Validation**: Zod schemas shared between frontend and backend for consistent validation
- **Error Handling**: Centralized error handling middleware with structured responses

## Data Storage Solutions
The application uses a flexible storage architecture:
- **Database**: PostgreSQL configured through Drizzle ORM
- **ORM**: Drizzle ORM with TypeScript-first schema definitions
- **Connection**: Neon Database serverless PostgreSQL for production
- **Schema**: Three main entities - potholes, reports, and predictions with proper relationships
- **Migrations**: Drizzle Kit for database schema migrations

## Database Schema Design
The system models three core entities:
- **Potholes**: Main entity tracking location, severity, status, and repair progress
- **Reports**: Citizen-submitted reports that can create or reference existing potholes
- **Predictions**: AI-generated predictions for potential pothole formations
- **Geographic Data**: Latitude/longitude coordinates with city/state organization for Indian locations

## API Structure
RESTful API endpoints organized by resource:
- **Potholes API**: CRUD operations with filtering by city/state
- **Reports API**: Submission and retrieval of citizen reports
- **Predictions API**: AI prediction data with risk level filtering
- **Analytics API**: Statistical data for dashboard insights
- **Geographic Filtering**: Query parameters for location-based data retrieval

## Authentication and Authorization
Currently implements a basic structure:
- **Session Management**: Express sessions with PostgreSQL session store
- **User Context**: Basic user identification for report attribution
- **Future-Ready**: Architecture supports expansion to role-based access control

## AI/ML Integration Architecture
The system is designed to incorporate predictive analytics:
- **Prediction Engine**: Configurable prediction algorithms for pothole formation
- **Risk Assessment**: Multi-level risk scoring (low, medium, high, critical)
- **Factor Analysis**: Structured storage of contributing factors (weather, traffic, road age)
- **Confidence Scoring**: Percentage-based confidence metrics for predictions

## Component Architecture
Modular React component design:
- **Dashboard Components**: Separate components for stats, maps, reports, and analytics
- **Form Components**: Reusable form components with validation
- **UI Components**: shadcn/ui based design system for consistency
- **Data Visualization**: Chart components for analytics and statistics

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting for production
- **Drizzle ORM**: TypeScript-first ORM for database operations
- **connect-pg-simple**: PostgreSQL session store for Express sessions

## Frontend Libraries
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form handling with performance optimization
- **Zod**: Runtime type validation for forms and API responses
- **Wouter**: Lightweight routing library
- **date-fns**: Date manipulation and formatting
- **Lucide React**: Icon library for consistent iconography

## UI Framework
- **shadcn/ui**: Complete component library built on Radix UI
- **Radix UI**: Accessible component primitives
- **Tailwind CSS**: Utility-first CSS framework
- **class-variance-authority**: Component variant management

## Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Type safety across the full stack
- **ESBuild**: Fast bundling for production builds
- **PostCSS**: CSS processing with Tailwind

## Deployment and Infrastructure
- **Replit**: Development and hosting platform integration
- **Express.js**: Production web server
- **Node.js**: Runtime environment