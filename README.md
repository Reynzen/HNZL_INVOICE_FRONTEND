# Invoice Generator - Frontend

React + TypeScript + Vite frontend for the Invoice Generator Telegram Mini App.

## Getting Started

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production
```bash
npm run build
```

## Features

- **Company Form**: Create or update company information
- **Form Validation**: Client-side validation for required fields
- **Responsive Design**: Mobile-first design using TailwindCSS
- **Type Safety**: Full TypeScript support

## Environment Variables

Create a `.env` file in the root directory:

```
VITE_API_URL=http://localhost:8080/api
```

## Project Structure

```
frontend/
├── src/
│   ├── components/       # React components
│   │   └── CompanyForm.tsx
│   ├── config/          # Configuration files
│   │   └── api.ts
│   ├── services/        # API services
│   │   └── companyService.ts
│   ├── types/           # TypeScript types
│   │   └── company.ts
│   ├── App.tsx          # Main app component
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles
├── .env                 # Environment variables
└── package.json
```

## API Integration

The app connects to the backend API running on `http://localhost:8080`. Make sure the backend is running before starting the frontend.

### Test User ID

For development, the app uses a hardcoded Telegram User ID (`123456789`). In production, this will be replaced with the actual Telegram WebApp SDK integration.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Technologies

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **Axios** - HTTP client
