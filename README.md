# Migrate Mate - Subscription Cancellation Flow

This repository contains a fully-functional subscription cancellation flow for a fictional product called "Migrate Mate". It's built with Next.js, TypeScript, and Supabase, and demonstrates a real-world implementation of a critical user-facing feature.

The application features a deterministic A/B testing system, secure data handling with Supabase's Row-Level Security, and a pixel-perfect UI based on a Figma design.

## Key Features

- **A/B Testing:** A 50/50 split test to determine whether to show a downsell offer or proceed directly to cancellation.
- **Secure Backend:** Utilizes Supabase for database management, with Row-Level Security (RLS) to ensure users can only access their own data.
- **Modern Frontend:** Built with Next.js 15 and the App Router, using TypeScript for type safety and Tailwind CSS for styling.
- **Component-Based Architecture:** A clear and maintainable structure with a separation of concerns between UI components, services, and data.
- **Data Persistence:** All cancellation data, including A/B test variants and user reasons, is stored in the Supabase database.

## Architecture Overview

The project follows a standard monorepo structure with a Next.js frontend and a Supabase backend.

- **Frontend:** The `src` directory contains the Next.js application.
  - `src/app`: The main application routes, including the cancellation flow at `/cancel`.
  - `src/components`: Reusable React components for the cancellation flow.
  - `src/services`: The `CancellationService` handles all business logic and API calls.
  - `src/lib`: The Supabase client is initialized here.
- **Backend:** The `supabase` directory contains the database schema and migrations.
  - `supabase/migrations`: The SQL files that define the database schema.
  - `supabase/seed.sql`: A script to seed the database with initial data.

## Getting Started

To run the project locally, you'll need Node.js and Docker installed.

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd cancel-flow-task-main
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Copy the `.env.example` file to `.env.local` and add your Supabase configuration.

    ```bash
    cp .env.example .env.local
    ```

4.  **Start the database and development server:**
    The `db:setup` command uses the Supabase CLI to start the database in a Docker container and seed it with initial data.
    ```bash
    npm run db:setup
    npm run dev
    ```

The application will be available at `http://localhost:3000`.

## Project Structure

```
/
├── src/                # Next.js application
│   ├── app/            # Application routes
│   ├── components/     # React components
│   ├── services/       # Business logic
│   └── lib/            # Supabase client
├── supabase/           # Supabase configuration
│   ├── migrations/     # Database schema
│   └── seed.sql        # Seed data
├── public/             # Static assets
└── package.json        # Project dependencies and scripts
```

## Testing

The cancellation flow can be tested manually by navigating to `/cancel`. The A/B testing logic is handled on the server, so you can test the different variants by starting the flow with different user sessions.

The `README.md` also includes `curl` commands for testing the API endpoints directly.
