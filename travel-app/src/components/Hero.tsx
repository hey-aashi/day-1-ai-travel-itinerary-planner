import React from 'react';

export default function Hero() {
  return (
    <div className="relative overflow-hidden bg-background py-16 sm:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))]] from-purple-900/20 via-background to-background" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl bg-clip-text bg-linear-to-r from-purple-400 to-pink-600 pb-2">
            AI Travel Planner
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Discover your next adventure with personalized itineraries powered by Gemini AI. 
            Tell us where, when, and how you want to travel.
          </p>
        </div>
      </div>
    </div>
  );
}
