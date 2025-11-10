# AICAN - AI-Powered Fitness App

AICAN is a mobile fitness application that leverages AI to provide personalized workout routines, real-time tracking, and coaching to help users achieve their fitness goals.

## Features

- **User Authentication**: Secure email-based sign-up and login
- **Personalized Dashboard**: AI-powered workout sorting and management
- **Workout Mode**: Distraction-free training environment with timer functionality
- **Post-Workout Review**: Detailed feedback and progress tracking
- **Meal Planning**: Track nutrition and get AI-generated meal plans
- **AI Coach**: Get personalized advice and support from an AI coach

## Tech Stack

- **Frontend**: React Native with TypeScript, Expo, and Expo Router
- **Backend/Database**: Supabase
- **UI Framework**: React Native Paper
- **AI Processing**: DeepSeek

## Getting Started

### Prerequisites

- Node.js (v14 or later)
- npm or yarn
- Expo CLI
- Supabase account

### Installation

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/aican.git
   cd aican
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Configure Supabase:
   - Create a new Supabase project
   - Set up the database schema as defined in the project documentation
   - Update the Supabase URL and anon key in `app/src/services/api.ts`

4. Start the development server:
   ```
   npm start
   ```

5. Run on a device or emulator:
   - Press `a` to run on Android emulator
   - Press `i` to run on iOS simulator
   - Scan the QR code with the Expo Go app on your physical device

## Project Structure

```
/app
├── /src
│   ├── /components      # Reusable UI components
│   ├── /screens         # App screens
│   ├── /services        # API and authentication services
│   ├── /navigation      # Navigation configuration
│   ├── /utils           # Utility functions
│   └── /styles          # Global styles and theme
├── /assets              # Images, fonts, etc.
└── /docs                # Documentation
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- React Native Paper for the UI components
- Supabase for the backend infrastructure
- Expo for the development framework
