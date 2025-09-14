# Exioraa

## Overview

Exioraa is a full-stack web application that provides AI-powered product photography services. The platform allows users to upload product images and transform them into professional, studio-quality visuals using AI technology. The application serves as a digital agency that specializes in creating catalogue-ready images, lifestyle shots, and branded visuals for various product categories including fashion, jewelry, food, electronics, beauty products, and general merchandise.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern component development
- **Routing**: Wouter for lightweight client-side routing with support for protected routes
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Components**: Radix UI primitives with custom styling for accessibility and consistency
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API endpoints
- **Database ORM**: Drizzle ORM with PostgreSQL dialect for type-safe database operations
- **Authentication**: Mock authentication system with session-based user management
- **File Upload**: Multer middleware for handling multipart form data and image uploads
- **Data Storage**: In-memory storage implementation with interfaces for database abstraction

### Database Schema Design
- **Users Table**: Stores user profiles with admin role support and business information
- **Orders Table**: Tracks photography orders with status, pricing, and product details
- **Files Table**: Manages uploaded images with metadata and processing status
- **Sessions Table**: Handles user authentication sessions
- **Subscriptions/Payments**: Support for premium features and billing (placeholder structure)

### Authentication & Authorization
- **Session Management**: Cookie-based sessions with PostgreSQL session store
- **Role-Based Access**: Admin dashboard with elevated permissions for order management
- **Protected Routes**: Client-side route protection with automatic redirects to login

### API Structure
- **RESTful Endpoints**: Standard HTTP methods for CRUD operations on orders, files, and user data
- **File Upload API**: Dedicated endpoints for image upload with validation and processing
- **Analytics API**: Order statistics and business metrics for dashboard insights
- **Authentication API**: Login/logout endpoints with session management

## External Dependencies

### Core Frontend Libraries
- **React Ecosystem**: React 18, React DOM, TanStack Query for data fetching
- **UI Framework**: Radix UI component library for accessible primitives
- **Styling**: Tailwind CSS with PostCSS for processing and autoprefixer
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Icons**: Lucide React for consistent iconography

### Backend Dependencies
- **Database**: Neon serverless PostgreSQL with connection pooling
- **ORM**: Drizzle ORM with PostgreSQL driver and Zod schema validation
- **File Handling**: Multer for multipart uploads with size and type validation
- **Session Store**: connect-pg-simple for PostgreSQL session persistence
- **Development**: TSX for TypeScript execution and esbuild for production builds

### Development Tools
- **Build System**: Vite with React plugin and TypeScript support
- **Code Quality**: TypeScript compiler with strict type checking
- **Package Management**: npm with lockfile for dependency consistency
- **Development Server**: Vite dev server with HMR and Express API proxy

### Cloud Services Integration
- **Database Hosting**: Neon serverless PostgreSQL for scalable data storage
- **File Storage**: Local filesystem storage with plans for cloud storage integration
- **Authentication**: Replit Authentication system for user management
- **Deployment**: Optimized for Replit hosting environment with development tools integration