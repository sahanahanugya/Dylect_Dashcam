# Dylect Dashcam App

## Overview

Dylect Dashcam is a React Native (Expo) mobile application that serves as a companion app for Dylect brand dashcams. The app allows users to link/manage their dashcam devices, view live camera feeds, browse recorded video galleries, shop for Dylect products and accessories, and access customer support. It features a modern, light-themed UI with bottom tab navigation across five main sections: Home, Explore, Gallery, Store, and Account.

The project uses a dual architecture: an Expo/React Native frontend for the mobile experience and an Express.js backend server. The backend currently has minimal functionality (basic user CRUD with in-memory storage) with PostgreSQL + Drizzle ORM configured for future database needs.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend (Mobile App)
- **Framework**: React Native with Expo SDK 54, using the new architecture (`newArchEnabled: true`)
- **Routing**: Expo Router with file-based routing (`app/` directory). Typed routes enabled via experiments.
- **Navigation Structure**:
  - Bottom tabs: Home, Explore, Gallery, Store, Account (defined in `app/(tabs)/_layout.tsx`)
  - Stack screens for detail pages: notifications, link-device, live-view, video-player, product/[id], feature/[id], cart, settings, raise-ticket, chat-support, call-helpline, my-devices, orders, about, privacy, language
- **State Management**:
  - React Context for device connectivity state (`contexts/DeviceContext.tsx`) - manages connection status, device settings, and persistence via AsyncStorage
  - React Context for shopping cart (`contexts/CartContext.tsx`) - in-memory cart with add/remove/clear
  - React Context for i18n/translations (`contexts/LanguageContext.tsx`) - provides `t()` function for UI string translations across 12 Indian languages
  - TanStack React Query for server data fetching (`lib/query-client.ts`)
- **Fonts**: Inter font family (400, 500, 600, 700 weights) via `@expo-google-fonts/inter`
- **UI Libraries**: expo-linear-gradient, expo-blur, expo-glass-effect, react-native-reanimated, react-native-gesture-handler, react-native-svg
- **Styling**: StyleSheet-based with a centralized color palette (`constants/colors.ts`). Light theme only.
- **Data**: Currently uses mock data defined in `constants/mockData.ts` for recordings, notifications, products, features, etc. No real API calls for app data yet.

### Backend (Express Server)
- **Framework**: Express.js v5
- **Entry point**: `server/index.ts`
- **Routes**: `server/routes.ts` - currently empty, placeholder for `/api` prefixed routes
- **Storage**: `server/storage.ts` - implements `IStorage` interface with `MemStorage` (in-memory Map-based storage). Has basic User CRUD methods.
- **CORS**: Configured to allow Replit dev domains and localhost origins
- **Build**: Uses esbuild for server bundling (`server_dist/`)
- **Static serving**: In production, serves Expo static web build

### Database
- **ORM**: Drizzle ORM configured for PostgreSQL (`drizzle.config.ts`)
- **Schema**: `shared/schema.ts` - currently only has a `users` table with id, username, password fields
- **Migrations**: Output to `./migrations` directory
- **Connection**: Requires `DATABASE_URL` environment variable
- **Note**: The database schema is minimal. The app currently uses in-memory storage (`MemStorage`) and mock data. When adding PostgreSQL, run `npm run db:push` to sync schema.

### Key Design Patterns
- **Shared schema**: `shared/schema.ts` is shared between frontend and backend via path alias `@shared/*`
- **Path aliases**: `@/*` maps to project root, `@shared/*` maps to `./shared/*`
- **Mock-first development**: The app is built with comprehensive mock data to demonstrate UI/UX before real backend integration
- **Device simulation**: The link-device flow simulates Bluetooth scanning, device discovery, and pairing with mock devices and timers

### Build & Development
- **Dev mode**: Run `expo:dev` (Expo) and `server:dev` (Express) concurrently on Replit
- **Production build**: `expo:static:build` generates static web assets, `server:build` + `server:prod` serves them
- **Port**: Server runs on port 5000
- **Proxy**: In dev, Express proxies non-API requests to Metro bundler via `http-proxy-middleware`

## External Dependencies

### Core Services
- **PostgreSQL**: Database (via `DATABASE_URL` env var). Used with Drizzle ORM for schema management and queries.
- **AsyncStorage**: Local device persistence for connection state and settings (`@react-native-async-storage/async-storage`)

### Key NPM Packages
- **expo** (~54.0.27): Core mobile framework
- **expo-router** (~6.0.17): File-based routing
- **express** (^5.0.1): Backend HTTP server
- **drizzle-orm** (^0.39.3) + **drizzle-zod** (^0.7.0): Database ORM and validation
- **@tanstack/react-query** (^5.83.0): Server state management
- **pg** (^8.16.3): PostgreSQL client
- **expo-location**, **expo-image-picker**, **expo-camera**: Native device APIs (available but not heavily used yet)
- **react-native-reanimated**, **react-native-gesture-handler**: Animation and gesture support
- **patch-package**: Applied via postinstall for dependency patches

### Environment Variables
- `DATABASE_URL`: PostgreSQL connection string (required for server/db)
- `EXPO_PUBLIC_DOMAIN`: Public domain for API calls from the mobile app
- `REPLIT_DEV_DOMAIN`: Replit development domain (auto-set by Replit)