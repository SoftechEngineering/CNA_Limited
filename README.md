# CNA Limited - React + TypeScript Conversion

This is the React + TypeScript version of the CNA Limited website, converted from the original HTML/jQuery implementation.

## Project Structure

```
react-app/
├── src/
│   ├── components/          # React components
│   │   ├── Header/         # Navigation header
│   │   ├── Banner/         # Hero banner slider
│   │   ├── News/           # News section
│   │   ├── Portfolio/      # Portfolio section with sliders
│   │   ├── CorporateCulture/
│   │   ├── SocialResponsibility/
│   │   ├── Contact/        # Contact section
│   │   └── Footer/         # Footer component
│   ├── data/               # Data files (slider data, navigation)
│   ├── styles/             # CSS files (copied from original)
│   └── App.tsx             # Main app component
├── public/
│   └── images/             # Image assets
└── package.json
```

## Features

- ✅ Full React + TypeScript conversion
- ✅ Fullpage scrolling using @fullpage/react-fullpage
- ✅ Swiper sliders for banners and portfolio
- ✅ Responsive design (mobile and desktop)
- ✅ All original styling preserved
- ✅ Component-based architecture

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Build

```bash
npm run build
```

## Key Changes from Original

1. **jQuery removed**: All jQuery dependencies replaced with React hooks
2. **Component-based**: Code organized into reusable React components
3. **TypeScript**: Full type safety throughout the application
4. **Modern tooling**: Vite for fast development and building
5. **Swiper React**: Using Swiper React components instead of vanilla Swiper
6. **Fullpage React**: Using @fullpage/react-fullpage wrapper

## Notes

- All CSS files have been preserved from the original implementation
- Images are served from `/public/images/`
- The website maintains the same visual appearance and functionality as the original
- Navigation links point to the original HTML pages (can be updated to React routes if needed)

## Next Steps

To convert other pages (About Us, Portfolio pages, etc.):
1. Create new route components
2. Copy relevant CSS files
3. Convert HTML to React components
4. Update navigation links to use React Router
