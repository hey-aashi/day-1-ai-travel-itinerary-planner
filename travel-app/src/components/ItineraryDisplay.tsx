"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, DollarSign, Clock } from 'lucide-react';

export interface Activity {
  time: string;
  title: string;
  description: string;
  cost: string;
  location: string;
}

export interface DayItinerary {
  day: number;
  theme: string;
  activities: Activity[];
}

interface ItineraryDisplayProps {
  itinerary: DayItinerary[];
}

export default function ItineraryDisplay({ itinerary }: ItineraryDisplayProps) {
  return (
    <div className="space-y-8">
      <AnimatePresence initial={false} mode="popLayout">
        {itinerary.map((day, index) => (
          <motion.div 
            key={`${day.day}-${day.theme}-${index}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: false, amount: 0.25 }}
            className="relative pl-8 border-l-2 border-primary/20 pb-8 last:pb-0"
          >
            <div className="absolute -left-2.25 top-0 w-4 h-4 rounded-full bg-primary ring-4 ring-background" />
            
            <div className="rounded-xl border border-white/10 hover:border-white/30 overflow-hidden backdrop-blur-xl bg-white/8 shadow-[0_0_40px_rgba(143,0,255,0.25)] hover:shadow-[0_0_70px_rgba(143,0,255,0.4)] transition-all duration-300">
              <div className="p-6 border-b border-border bg-secondary/20">
                <h3 className="text-xl font-bold text-foreground">Day {day.day} <span className="text-muted-foreground font-normal">| {day.theme}</span></h3>
              </div>
              
              <motion.div 
                className="p-6 grid gap-6 md:grid-cols-3"
                initial="hidden"
                whileInView="show"
                viewport={{ once: false, amount: 0.25 }}
                variants={{
                  hidden: { opacity: 1 },
                  show: { 
                    opacity: 1,
                    transition: { staggerChildren: 0.2 }
                  }
                }}
              >
                {day.activities.map((activity, actIndex) => (
                  <motion.div 
                    key={`${day.day}-${actIndex}-${activity.title}`}
                    className="space-y-3 p-4 rounded-lg border border-white/10 hover:border-white/30 backdrop-blur-lg bg-white/8 shadow-[0_0_24px_rgba(143,0,255,0.25)] hover:shadow-[0_0_48px_rgba(143,0,255,0.4)] transition-[transform,box-shadow,border-color] duration-300 hover:scale-[1.03]"
                    variants={{
                      hidden: { opacity: 0, y: 12, scale: 0.98 },
                      show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35 } }
                    }}
                  >
                    <div className="flex items-center gap-2 text-sm font-medium text-primary">
                      <Clock className="w-4 h-4" />
                      {activity.time}
                    </div>
                    
                    <div className="space-y-1">
                      <h4 className="font-semibold text-foreground">{activity.title}</h4>
                      <p className="text-sm text-muted-foreground">{activity.description}</p>
                    </div>
                    
                    <div className="flex flex-col gap-1 text-xs text-muted-foreground pt-2 mt-auto">
                      <div className="flex items-center gap-1">
                        <DollarSign className="w-3 h-3" /> {activity.cost}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {activity.location}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
