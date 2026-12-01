import React from "react";

import "./WorkoutPage.css";

import WorkoutTable from "./WorkoutTable";

import { getLocalDateKey } from "@/utils";
import PageHeader from "../Shared/PageHeader";
import type { Exercise, NamedMap, Workout } from "../../types";

interface WorkoutPageProps {
    exercises: NamedMap<Exercise>;
    workouts: NamedMap<Workout>;
    workoutByday: Record<number, string>;
    weights: Record<string, number>;
    onWorkoutComplete: (day: number, workout: Workout) => Promise<void>;
    onWeightChange: (
        exerciseName: string,
        previousWeight: number | undefined,
        newWeight: number,
    ) => Promise<void>;
}

function WorkoutPage({
    exercises,
    workouts,
    workoutByday,
    weights,
    onWorkoutComplete,
    onWeightChange,
}: WorkoutPageProps) {
    const [day, setCurrentDay] = React.useState<number>(new Date().getDay() + 1 || 1);

    const workout = workouts[workoutByday[day]];
    const today = getLocalDateKey();
    const workoutAlreadyLogged = false; // TODO: fix

    return (
        <section className="workout-page">
            <PageHeader
                title="Workout Details"
                eyebrow="TRAINING PLAN"
                description="Review the selected workout day, track your weights, and log completion once you're done."
            />

            <div className="tabs" role="tablist" aria-label="Workout days">
                {Object.keys(workoutByday).map((dayTab) => {
                    const dayNumber = Number(dayTab);
                    return (
                        <button
                            type="button"
                            key={`day${dayNumber}`}
                            className={`tab-btn${dayNumber === day ? " active" : ""}`}
                            role="tab"
                            aria-selected={dayNumber === day}
                            onClick={() => setCurrentDay(dayNumber)}
                        >
                            Day {dayNumber}
                        </button>
                    );
                })}
            </div>

            <h4>
                Day {day}: {workout?.name}
            </h4>
            <div className="meta-info">
                <strong>Duration:</strong>                 ~{workout?.duration} Minutes &nbsp;|&nbsp;{" "}
                <strong>Description:</strong> {workout?.description}
            </div>
            {workout?.notes && (
                <div className="notes">
                    <span>{workout.notes}</span>
                </div>
            )}
            <WorkoutTable
                exercises={exercises}
                day={day}
                workout={workout}
                weights={weights}
                onWeightChange={onWeightChange}
            />
            {workout && workout.sets.length > 0 && (
                <button
                    type="button"
                    className="complete-workout-btn"
                    disabled={workoutAlreadyLogged}
                    onClick={() => onWorkoutComplete(day, workout).catch(() => {})}
                >
                    {workoutAlreadyLogged ? "Workout logged today" : "Log workout as completed"}
                </button>
            )}
        </section>
    );
}

export default WorkoutPage;
