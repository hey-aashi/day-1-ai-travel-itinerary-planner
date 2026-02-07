# AI Travel Itinerary Generator

A modern, AI-powered travel itinerary generator built with Next.js 14, Tailwind CSS, and Google Gemini API.

## Features

- **AI-Powered Planning**: Generates detailed day-by-day itineraries using Google's Gemini 1.5 Flash model.
- **Customizable**: Set destination, duration (1-14 days), budget, and interests.
- **Modern UI**: Dark mode design with purple accents, fully responsive for mobile and desktop.
- **Interactive Timeline**: Beautiful vertical timeline display of your trip.

## Getting Started

1.  **Navigate to the project directory:**
    ```bash
    cd travel-app
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure API Key:**
    - Open `.env.local` file.
    - Add your Google Gemini API key:
      ```
      NEXT_PUBLIC_GEMINI_API_KEY=your_api_key_here
      ```
    - Get your key from [Google AI Studio](https://aistudio.google.com/).

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

5.  Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **AI**: Google Gemini API (`@google/generative-ai`)
- **Icons**: Lucide React
- **Animations**: Framer Motion
