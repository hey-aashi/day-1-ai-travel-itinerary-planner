"use client";

import { useState } from 'react';
import { Loader2, Plane, Calendar, Wallet, Heart } from 'lucide-react';

export interface FormData {
  destination: string;
  days: number;
  budget: string;
  interests: string[];
}

interface ItineraryFormProps {
  onSubmit: (data: FormData) => Promise<void>;
  isLoading: boolean;
}

const INTERESTS = [
  "Food", "History", "Nature", "Adventure", "Culture", "Shopping", "Nightlife", "Relaxation"
];

export default function ItineraryForm({ onSubmit, isLoading }: ItineraryFormProps) {
  const [formData, setFormData] = useState<FormData>({
    destination: '',
    days: 3,
    budget: 'Standard',
    interests: []
  });

  const handleInterestToggle = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-3xl bg-card p-8 rounded-2xl shadow-xl border border-border">
      <div className="space-y-6">
        {/* Destination */}
        <div>
          <label className="text-sm font-medium mb-2 flex items-center gap-2">
            <Plane className="w-4 h-4 text-primary" /> Destination
          </label>
          <input
            type="text"
            required
            className="w-full p-3 bg-input rounded-lg border border-border focus:ring-2 focus:ring-primary focus:outline-none transition-all text-foreground"
            placeholder="e.g., Tokyo, Paris, Bali"
            value={formData.destination}
            onChange={e => setFormData({ ...formData, destination: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Days */}
          <div>
            <label className="text-sm font-medium mb-2 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" /> Duration (Days)
            </label>
            <select
              className="w-full p-3 bg-input rounded-lg border border-border focus:ring-2 focus:ring-primary focus:outline-none text-foreground"
              value={formData.days}
              onChange={e => setFormData({ ...formData, days: parseInt(e.target.value) })}
            >
              {Array.from({ length: 14 }, (_, i) => i + 1).map(day => (
                <option key={day} value={day}>{day} Days</option>
              ))}
            </select>
          </div>

          {/* Budget */}
          <div>
            <label className="text-sm font-medium mb-2 flex items-center gap-2">
              <Wallet className="w-4 h-4 text-primary" /> Budget
            </label>
            <select
              className="w-full p-3 bg-input rounded-lg border border-border focus:ring-2 focus:ring-primary focus:outline-none text-foreground"
              value={formData.budget}
              onChange={e => setFormData({ ...formData, budget: e.target.value })}
            >
              <option value="Economy">Economy</option>
              <option value="Standard">Standard</option>
              <option value="Luxury">Luxury</option>
            </select>
          </div>
        </div>

        {/* Interests */}
        <div>
          <label className="text-sm font-medium mb-3 flex items-center gap-2">
            <Heart className="w-4 h-4 text-primary" /> Interests
          </label>
          <div className="flex flex-wrap gap-2">
            {INTERESTS.map(interest => (
              <button
                key={interest}
                type="button"
                onClick={() => handleInterestToggle(interest)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  formData.interests.includes(interest)
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }`}
              >
                {interest}
              </button>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-4 bg-linear-to-r from-purple-600 to-pink-600 rounded-lg font-bold text-white shadow-lg hover:shadow-purple-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" /> Generating Itinerary...
            </>
          ) : (
            'Generate Dream Trip'
          )}
        </button>
      </div>
    </form>
  );
}
