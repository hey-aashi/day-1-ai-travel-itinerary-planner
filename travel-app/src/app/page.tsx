"use client";

import { useState } from 'react';
import Hero from '@/components/Hero';
import ItineraryForm, { FormData } from '@/components/ItineraryForm';
import ItineraryDisplay, { DayItinerary } from '@/components/ItineraryDisplay';

export default function Home() {
  const [itinerary, setItinerary] = useState<DayItinerary[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (data: FormData) => {
    setLoading(true);
    setError(null);
    setItinerary(null);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to generate itinerary');
      }

      if (result.itinerary) {
        setItinerary(result.itinerary);
      } else {
        throw new Error('Invalid response format');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-background pb-20">
      <Hero />
      
      <div className="relative z-10 -mt-20 px-4">
        <ItineraryForm onSubmit={handleGenerate} isLoading={loading} />
      </div>

      <div className="max-w-5xl mx-auto px-6 mt-24">
        {error && (
          <div className="bg-destructive/10 border border-destructive/20 text-destructive p-4 rounded-lg mb-8 text-center">
            {error}
          </div>
        )}

        {itinerary && (
          <div className="animate-in fade-in slide-in-from-bottom-10 duration-700">
            <h2 className="text-3xl font-bold text-center mb-12">Your Personalized Itinerary</h2>
            <ItineraryDisplay itinerary={itinerary} />
          </div>
        )}
      </div>
    </main>
  );
}
