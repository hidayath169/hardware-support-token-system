# Hardware Support Token System

A modern web platform for users to report hardware problems, generate a token number, and track repair progress. Built with React and Vite.

## Features
- **User Dashboard**: Report hardware issues and track tokens.
- **AI Diagnostics**: Integrated with Gemini 3.5 to analyze and diagnose hardware issues.
- **Real-time Tracking**: Monitor token status and updates.

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/hardware-support-token-system.git
   cd hardware-support-token-system
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Environment Setup:
   - Copy the `.env.example` file to `.env.local`:
     ```bash
     cp .env.example .env.local
     ```
   - Add your Gemini API key to the `.env.local` file:
     ```env
     GEMINI_API_KEY=your_gemini_api_key_here
     ```

4. Run the development server:
   ```bash
   npm run dev
   ```

## Tech Stack
- React
- Vite
- Tailwind CSS
- Gemini API

## License
MIT
