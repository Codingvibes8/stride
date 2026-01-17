# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Stride is a Next.js 15 e-commerce application for selling shoes. It uses the App Router, Clerk for authentication, Supabase for database, Stripe for payments, and Zustand for state management.

## Common Commands

```bash
npm run dev             # Start dev server on localhost:3000
npm run build           # Production build
npm run type-check      # TypeScript compilation check (no emit)
npm run format          # Format code with Prettier
npm run test            # Run Jest tests
npm run test:watch      # Jest in watch mode
npm run test:e2e        # Run Playwright tests
npm run db:generate     # Generate Supabase TypeScript types
npm run stripe:listen   # Listen for Stripe webhooks locally
```

## Architecture

### State Management Flow
```
Zustand (cart-store.ts) → localStorage persistence
        ↓
CartProvider (cart-providers.tsx) syncs with Supabase
        ↓
Merges DB cart on user sign-in
```

The cart store is the primary state, persisted locally and synced to Supabase when users authenticate. This allows guest carts to persist and merge on login.

### Authentication
Clerk middleware (`middleware.ts`) protects all routes except `/`, `/sign-in`, `/sign-up`. User data syncs to Supabase `users` table.

### Database Schema (Supabase)
- **products**: Product catalog with variants (sizes, colors, images array)
- **users**: Synced from Clerk (clerk_id, email, name)
- **cart_items**: User carts with upsert on (user_id, product_id, variant_id)

### Key Directories
- `app/` - Next.js 15 App Router pages and layouts
- `components/ui/` - Radix-based UI primitives (Button, Card, Badge, Select, Toast)
- `components/providers/` - Context providers (theme, cart sync, React Query, toast)
- `store/` - Zustand stores (cart-store.ts is the main one)
- `lib/` - Utilities: Supabase clients, Stripe config, shared helpers
- `types/` - TypeScript types; `database.ts` is auto-generated from Supabase
- `constants/products.ts` - Static product catalog data
- `scripts/` - SQL files for schema and seed data

### Price Handling
Stripe uses cents, display uses dollars. Use `formatPrice()` from `lib/utils.ts` for display, and divide by 100 when sending to Stripe.

## Environment Variables Required

```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
STRIPE_SECRET_KEY
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
CLERK_SECRET_KEY
```

## Styling

Tailwind CSS with dark mode (class-based). Theme toggle uses next-themes. Color values use CSS variables in HSL format defined in globals.css.

## Testing

- Jest for unit tests
- Playwright for E2E tests
- Pre-commit hooks run ESLint + Prettier via Husky
