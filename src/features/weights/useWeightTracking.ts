import React from 'react';

import { getLocalDateKey } from '../../utils';
import type { WeightEvent } from "../../types";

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

export function useWeightTracking(
  { setEvents }: { setEvents: React.Dispatch<React.SetStateAction<WeightEvent[]>> },
  storageKey = 'workout-planner-weights',
  initialValue: Record<string, number> = {},
) {
  const [weights, setWeights] = React.useState<Record<string, number>>(() =>
    readStoredValue(storageKey, initialValue),
  );

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(storageKey, JSON.stringify(weights));
    }
  }, [weights, storageKey]);

  const recordWeightChange = React.useCallback((exerciseName: string, prevWeight: number, newWeight: number) => {
    setWeights((currentWeights) => ({
      ...currentWeights,
      [exerciseName]: newWeight,
    }));

    const date = getLocalDateKey();
    const eventId = `${Date.now()}-${Math.random()}`;

    setEvents((currentEvents) => {
      const isSameDayExerciseEvent = (event: WeightEvent) =>
        event.type === 'weight' && event.date === date && event.exerciseName === exerciseName;
      const existingEvent = currentEvents.find(isSameDayExerciseEvent);

      if (!existingEvent) {
        if (prevWeight === newWeight) return currentEvents;

        return [
          ...currentEvents,
          {
            id: eventId,
            type: 'weight',
            date,
            exerciseName,
            prevWeight,
            newWeight,
          },
        ];
      }

      if (existingEvent.prevWeight === newWeight) {
        return currentEvents.filter((event) => !isSameDayExerciseEvent(event));
      }

      let updatedExistingEvent = false;
      return currentEvents.reduce((updatedEvents, event) => {
        if (!isSameDayExerciseEvent(event)) {
          updatedEvents.push(event);
        } else if (!updatedExistingEvent) {
          updatedEvents.push({ ...event, newWeight });
          updatedExistingEvent = true;
        }

        return updatedEvents;
      }, [] as WeightEvent[]);
    });
  }, [setEvents]);

  return { weights, setWeights, recordWeightChange };
}
