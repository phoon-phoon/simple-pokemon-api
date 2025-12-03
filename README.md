# Swift Test 2 - Pokémon List

A modern React application for browsing and viewing details of Pokémon. This project demonstrates a clean, responsive UI built with React, TypeScript, Tailwind CSS, and Shadcn UI components.

## Features

- **Pokémon Listing**: Browse a grid of Pokémon cards with infinite scrolling capability (Load More).
- **Lazy Loading**: Efficiently loads Pokémon data and images.
- **Detailed View**: Click on any Pokémon to view detailed statistics, abilities, and types in a modal.
- **Responsive Design**: Fully responsive layout that adapts to mobile, tablet, and desktop screens.
- **Modern UI**: Polished interface using Tailwind CSS and Shadcn UI components.

## Tech Stack

- **Framework**: [React](https://react.dev/) with [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/) (Radix UI + Tailwind)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Testing**: [Vitest](https://vitest.dev/) with [React Testing Library](https://testing-library.com/)

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd simple-pokemon-api
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`.

## Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the application for production.
- `npm run preview`: Previews the production build locally.
- `npm run lint`: Runs ESLint to check for code quality issues.
- `npm test`: Runs the test suite using Vitest.
- `npm run test:watch`: Runs tests in watch mode.
- `npm run test:coverage`: Runs tests and generates a coverage report.

## Project Structure

```
src/
├── components/         # Reusable UI components
│   ├── ui/             # Shadcn UI primitives
│   ├── PokemonCard.tsx # Individual Pokemon card component
│   └── ...
├── types/              # TypeScript type definitions
├── lib/                # Utility functions
├── App.tsx             # Main application component
└── main.tsx            # Entry point
```

## Testing

This project uses Vitest for unit testing. The test setup includes `happy-dom` for DOM simulation and `@testing-library/jest-dom` for extended matchers.

To run tests:

```bash
npm test
```
