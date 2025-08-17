# Overview

A comprehensive Minecraft tools web application offering advanced file processing, custom cape creation, and cross-platform pack management with robust encryption. The application provides three specialized tools: iOS porting for cross-platform compatibility, custom cape creation with multiple templates, and multiple personas pack generation. Built as a full-stack application with React frontend and Node.js backend integrated with C# encryption services.

Stack:
- React frontend with shadcn/ui components
- Node.js backend with Express
- C# encryption service for Minecraft pack processing
- .NET 8.0 runtime environment
- Cross-platform file processing capabilities
- Multiple cape templates and persona support
- Automatic README generation with LoupKelu Port Bot™ branding

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client uses a modern React setup with TypeScript and Vite for development. The UI is built with shadcn/ui components providing a consistent design system with Radix UI primitives and Tailwind CSS for styling. The application uses wouter for lightweight client-side routing and TanStack Query for server state management and API calls.

**Key Frontend Decisions:**
- **Component Library**: shadcn/ui chosen for its comprehensive component set and accessibility features
- **Styling**: Tailwind CSS with CSS variables for theming provides flexibility and maintainability
- **State Management**: TanStack Query handles server state while local component state manages UI interactions
- **Routing**: wouter provides a minimal routing solution suitable for the simple page structure

## Backend Architecture
The server is built with Express.js and integrates C# encryption services for authentic Minecraft pack processing. The main service is CSharpMinecraftTools which handles all three tool workflows using a C# encryption binary for maximum compatibility.

**Key Backend Decisions:**
- **File Processing**: Multer middleware handles multipart file uploads with memory storage for temporary processing
- **C# Integration**: Uses dotnet CLI to execute C# encryption logic, ensuring exact compatibility with Minecraft's encryption standards
- **Service Layer**: CSharpMinecraftTools provides unified interface for iOS porting, custom capes, and multiple personas
- **Template System**: Cape templates stored in filesystem with organized directory structure for each design
- **Automatic Branding**: All output zip files include README.txt with LoupKelu Port Bot™ ASCII art in texts/ folder
- **Storage Abstraction**: IStorage interface allows for different storage implementations (currently in-memory)
- **Error Handling**: Centralized error middleware provides consistent API error responses

## Data Storage Solutions
Currently uses an in-memory storage implementation for processed files and user data. The storage layer is abstracted through the IStorage interface, making it easy to migrate to persistent storage solutions.

**Database Schema Design:**
- **Users Table**: Basic user management with username/password authentication
- **Processed Files Table**: Tracks file processing history with metadata storage for debugging and analytics
- **File Types**: Supports 'ios-porting', 'custom-cape', and 'multiple-personas' processing workflows

## Authentication and Authorization
Basic authentication structure is in place with user creation and lookup capabilities, though authentication middleware is not currently implemented in the routing layer.

# External Dependencies

## Core Technologies
- **Database**: Drizzle ORM configured for PostgreSQL with Neon Database serverless driver
- **UI Framework**: React with TypeScript for type safety
- **Build Tools**: Vite for fast development and optimized production builds
- **Styling**: Tailwind CSS with PostCSS processing

## File Processing Libraries
- **jszip**: ZIP file manipulation for Minecraft resource pack processing
- **multer**: Multipart form data handling for file uploads
- **sharp**: Image processing and validation for cape dimensions (64x32 pixels)
- **C# McEncryptor**: Custom C# service for authentic Minecraft pack encryption
- **dotnet CLI**: Runtime execution of C# encryption services

## Development and Deployment
- **Replit Integration**: Vite plugins for Replit development environment integration
- **Process Management**: tsx for TypeScript execution in development
- **Build Pipeline**: esbuild for server-side bundling in production

## UI and UX Libraries
- **shadcn/ui**: Complete component library built on Radix UI primitives
- **Radix UI**: Accessibility-focused component primitives
- **Lucide React**: Icon library for consistent iconography
- **TanStack Query**: Server state management and caching
- **react-hook-form**: Form handling with validation support

# Recent Changes (August 17, 2025)

## Project Cleanup and Optimization
- **Removed Unused Files**: Cleaned up attached_assets directory containing temporary user uploads
- **C# Build Artifacts**: Removed bin/ and obj/ directories from C# encryptor project  
- **Deprecated Services**: Removed duplicate TypeScript minecraft-tools.ts and crypto-utils.ts (replaced by C# implementation)
- **Unused Cache Directories**: Removed persona-cache directories that weren't being used by the application
- **Added .gitignore**: Created comprehensive gitignore to prevent future build artifacts and temporary files

## Enhanced Features
- **iOS Manifest Update**: Updated iOS porting to use specific manifest.json format with correct UUIDs and version [1,0,5]
- **README Branding**: All zip downloads now include texts/README.txt with LoupKelu Port Bot™ ASCII art and discord link
- **Modal Height Fix**: Fixed manage persona screen height issue with scrolling and improved width
- **Template Support**: Maintains 10 cape templates (15th anniversary, cherry, founders, etc.)

## Current Architecture Status
- **Streamlined Codebase**: Removed duplicate implementations, now using single C# encryption service
- **Clean Directory Structure**: Organized project with clear separation of concerns
- **Proper Build Management**: Added gitignore to prevent build artifacts from being tracked
- **User Experience**: Fixed UI issues and added consistent branding across all outputs