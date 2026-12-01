import React from "react";

import WorkoutPage from "../../components/Workouts/WorkoutPage";
import { workoutByday } from "../../tempDB";
import { useAppState } from "../app/AppStateProvider";
import { KineticTextLoader } from "../../components/ui/kinetic-text-loader";

export function WorkoutFeature() {
    const { exercises, workouts, weights, recordWorkout, recordWeightChange } = useAppState();

    if (!exercises) {
        return <KineticTextLoader />;
    }

    return (
        <WorkoutPage
            exercises={exercises}
            workouts={workouts}
            workoutByday={workoutByday}
            weights={weights}
            onWorkoutComplete={recordWorkout}
            onWeightChange={recordWeightChange}
        />
    );
}
