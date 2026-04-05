# Quick Start: Korea Travel Consulting Website

This guide helps you get the Korea Travel Consulting website up and running quickly.

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

## Setup

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd konsult_prototype
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

1. Build the static site:

   ```bash
   npm run build
   ```

2. The static files will be generated in the `out/` directory.

## Deploy

The static site can be deployed to any static hosting service:

- **Netlify**: Connect your repository and set build command to `npm run build`
- **Vercel**: Use `next export` compatible settings
- **GitHub Pages**: Push the `out/` directory contents

## Project Structure

- `pages/` - Next.js pages (index, subscription, faq)
- `components/` - Reusable React components
- `data/` - Mocked data files
- `public/` - Static assets (images, etc.)
- `styles/` - CSS and styling files

## Development

- Edit pages in `pages/` directory
- Update data in `data/` directory
- Add components in `components/` directory
- Run `npm run lint` to check code quality

## Testing

- Run smoke tests: `npm test`
- Manually test pages for responsiveness and functionality

For more details, see the full documentation in the repository.
