# Konsult Prototype - South Korea Travel & Immigration Consulting

A modern, responsive static website for South Korea travel and immigration consulting services. Built with Next.js for static site generation, featuring scroll-triggered animations and comprehensive information about Korean travel and immigration.

## Features

- **Landing Page**: Engaging homepage with services, destinations, travel basics, and visa assistance sections
- **Subscription Tiers**: Three-tier pricing model (Free, Premium, Enterprise) with feature comparisons
- **FAQ Section**: Expandable frequently asked questions about Korean travel and immigration
- **Responsive Design**: Mobile-first design using Tailwind CSS
- **Scroll Animations**: Smooth animations powered by Framer Motion
- **Static Generation**: Optimized for static hosting platforms

## Tech Stack

- **Framework**: Next.js 14+ (Static Export)
- **Styling**: Tailwind CSS 3+
- **Animations**: Framer Motion 11+
- **Testing**: Jest
- **Deployment**: Static hosting (GitHub Pages, Netlify, Vercel)

## Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd konsult-prototype
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Run development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Build & Deploy

### Local Build

1. Build the application:

   ```bash
   npm run build
   ```

2. Export static files:

   ```bash
   npm run export
   ```

3. Static files will be generated in the `out/` directory

### Testing

Run the test suite:

```bash
npm test
```

### Deployment Options

#### GitHub Pages

1. Push your code to GitHub
2. Enable GitHub Pages in repository settings
3. Set source to "GitHub Actions" or deploy from `out/` folder

#### Netlify

1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `out/`

#### Vercel

1. Connect your repository to Vercel
2. Vercel will automatically detect Next.js and use static export

## Project Structure

```
konsult-prototype/
├── components/          # Reusable React components
│   ├── Header.js       # Navigation header
│   └── Footer.js       # Site footer
├── data/               # Mock data files
│   ├── destinations.js
│   ├── faqItems.js
│   ├── services.js
│   ├── subscriptionTiers.js
│   ├── travelBasics.js
│   └── visaAssistance.js
├── pages/              # Next.js pages
│   ├── _app.js         # App wrapper
│   ├── index.js        # Landing page
│   ├── subscription.js # Subscription tiers
│   └── faq.js          # FAQ page
├── public/             # Static assets
├── styles/             # Global styles
├── __tests__/          # Test files
├── package.json        # Dependencies and scripts
├── next.config.js      # Next.js configuration
├── tailwind.config.js  # Tailwind CSS configuration
└── README.md           # This file
```

## Data Structure

The site uses mocked data stored in JSON-like JavaScript files:

- **Services**: Visa consultation, itinerary planning, cultural immersion, immigration assistance
- **Destinations**: Seoul, Busan, Jeju Island with descriptions and image paths
- **Travel Basics**: Metro usage, tipping culture, language basics, currency/payment
- **Visa Assistance**: Tourist, work permit, student, family reunification visas
- **Subscription Tiers**: Free, Premium ($99/month), Enterprise ($299/month)
- **FAQ Items**: Common questions about visas, transportation, best times to visit

## Customization

### Adding New Content

1. Update data files in the `data/` directory
2. Modify page components in `pages/` to display new data
3. Test changes with `npm test`

### Styling Changes

- Modify `tailwind.config.js` for theme customization
- Update component styles using Tailwind classes
- Global styles in `styles/globals.css`

### Animation Adjustments

- Edit Framer Motion configurations in page components
- Adjust animation triggers and effects as needed

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contact

For questions or support, please contact us through the subscription page or visit our website.
