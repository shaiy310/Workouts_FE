import React from 'react';

import { getLocalDateKey } from '../../utils';
import type { Workout, WorkoutEvent } from "../../types";

interface LegacyWorkoutEvent extends WorkoutEvent {
  workoutDay?: number;
  workoutTitle?: string;
}

function readStoredValue<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;

  const storedValue = window.localStorage.getItem(key);
  if (!storedValue) return fallback;

  try {
    return JSON.parse(storedValue);
  } catch (error) {
    console.error(`Could not parse saved data for "${key}".`, error);
    return fallback;
  }
}

export function useWorkoutEvents(
  storageKey = 'workout-planner-events',
  initialValue: WorkoutEvent[] = [],
) {
  const [events, setEvents] = React.useState<WorkoutEvent[]>(() =>
    readStoredValue(storageKey, initialValue),
  );

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(storageKey, JSON.stringify(events));
    }
  }, [events, storageKey]);

  const recordWorkout = React.useCallback((day: number, workout: Workout) => {
    const today = getLocalDateKey();

    setEvents((currentEvents) => {
      const alreadyLogged = currentEvents.some(
        (event) => event.type === 'workout' && event.date === today
      );

      if (alreadyLogged) return currentEvents;

      return [
        ...currentEvents,
        {
          id: `${Date.now()}-${Math.random()}`,
          type: 'workout',
          date: today,
          workoutName: workout.name || `Day ${day} workout`,
          workoutDescription: workout.description,
        },
      ];
    });
  }, []);

  return { events, setEvents, recordWorkout };
}
