import React from 'react';

import WorkoutBuilderPage from '../../components/WorkoutBuilder/WorkoutBuilderPage';
import { useAppState } from '../app/AppStateProvider';
import { KineticTextLoader } from '../../components/ui/kinetic-text-loader';

export function WorkoutBuilderFeature() {
  const { exercises, workouts, createWorkout, deleteWorkout } = useAppState();

  if (!exercises) {
    return <KineticTextLoader />;
  }

  return <WorkoutBuilderPage workouts={workouts} exercises={exercises} createWorkout={createWorkout} deleteWorkout={deleteWorkout} />;
}
