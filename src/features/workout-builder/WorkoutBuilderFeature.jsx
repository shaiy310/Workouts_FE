import React from 'react';

import WorkoutBuilderPage from '../../components/WorkoutBuilder/WorkoutBuilderPage';
import { useAppState } from '../app/AppStateProvider';

export function WorkoutBuilderFeature() {
  const { exercises, workouts, createWorkout, deleteWorkout } = useAppState();

  if (!exercises) {
    return <p>Loading...</p>;
  }

  return <WorkoutBuilderPage workouts={workouts} exercises={exercises} createWorkout={createWorkout} deleteWorkout={deleteWorkout} />;
}
