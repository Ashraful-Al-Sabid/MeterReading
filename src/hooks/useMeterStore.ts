import { useState, useEffect } from 'react';
import { Meter, Reading } from '../types';

const STORAGE_KEY = 'meter-tracker-data';

export function useMeterStore() {
  const [meters, setMeters] = useState<Meter[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error('Failed to load meters from storage', e);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(meters));
    } catch (e) {
      console.error('Failed to save meters to storage', e);
    }
  }, [meters]);

  const addMeter = (name: string) => {
    const newMeter: Meter = {
      id: crypto.randomUUID(),
      name,
      readings: [],
    };
    setMeters((prev) => [newMeter, ...prev]);
  };

  const deleteMeter = (id: string) => {
    setMeters((prev) => prev.filter((m) => m.id !== id));
  };

  const addReading = (meterId: string, value: number) => {
    const newReading: Reading = {
      id: crypto.randomUUID(),
      value,
      timestamp: new Date().toISOString(),
    };

    setMeters((prev) =>
      prev.map((meter) => {
        if (meter.id !== meterId) return meter;
        // Add reading and sort by date descending (newest first)
        const updatedReadings = [newReading, ...meter.readings].sort(
          (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
        );
        return { ...meter, readings: updatedReadings };
      })
    );
  };

  return {
    meters,
    addMeter,
    deleteMeter,
    addReading,
  };
}
