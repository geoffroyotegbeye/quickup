# QuickUp

A modern, professional video editing platform built with React and Vite.

## Features

- **Professional Video Editing**: Full-featured video editor with timeline, effects, and transitions
- **Modern UI/UX**: Clean, responsive design with Tailwind CSS
- **Real-time Collaboration**: Share projects and collaborate with your team
- **Export & Share**: Multi-format export with social media optimization
- **User Authentication**: Secure login and user management

## Tech Stack

- **Frontend**: React 18+ with Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **State Management**: Redux Toolkit
- **Icons**: Lucide React
- **Animations**: Framer Motion

## Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd quickup
```

2. Install dependencies
```bash
npm install
```

3. Create environment file
```bash
cp .env.example .env
```

4. Start development server
```bash
npm start
```

The application will be available at `http://localhost:3000`

## Project Structure

```
src/
├── components/          # Reusable UI components
├── pages/              # Page components and routes
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── styles/             # Global styles and themes
└── constants/          # Application constants
```

## Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm run serve` - Preview production build

## Features by Page

### Dashboard
- Project management
- Recent activity tracking
- Quick actions for new projects
- Project statistics and analytics

### Video Editor
- Timeline-based editing
- Effects and transitions panel
- Audio mixer
- Real-time preview
- Layer management

### Export & Share
- Multiple export formats
- Quality presets
- Direct social media sharing
- Batch export capabilities

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.