import React from "react";

import styles from "./WorkoutBuilder.module.css";

import { sortObjectsByName } from "@/utils";
import ObjectDirectoryList from "../Shared/ObjectDirectoryList";
import { exportAsJsonFile } from "../../utils";
import PageHeader from "../Shared/PageHeader";
import WorkoutEditor from "./WorkoutEditor";
import {
    calculateEstimatedDuration,
    createWorkoutDraft,
    serializeWorkoutDraft,
} from "./workoutBuilderUtils";
import { getResponseMessage } from "../../services/api";
import { useNotification } from "../Shared/Notification";
import type { Exercise, NamedMap, Workout } from "../../types";

interface WorkoutBuilderPageProps {
    workouts: NamedMap<Workout>;
    exercises: NamedMap<Exercise>;
    createWorkout: (workout: Workout) => Promise<unknown>;
    deleteWorkout: (workoutName: string) => void;
}

function WorkoutBuilderPage({
    workouts,
    exercises,
    createWorkout,
    deleteWorkout,
}: WorkoutBuilderPageProps) {
    const sortedWorkouts = React.useMemo(() => sortObjectsByName(workouts), [workouts]);
    const [workout, setWorkout] = React.useState(() => createWorkoutDraft(sortedWorkouts[0]));
    const [isCreatingNew, setIsCreatingNew] = React.useState(false);
    const notification = useNotification();

    React.useEffect(() => {
        if (!workout.name && !isCreatingNew && sortedWorkouts.length > 0)
            setWorkout(createWorkoutDraft(sortedWorkouts[0]));
    }, [sortedWorkouts, workout.name, isCreatingNew]);

    async function saveWorkout() {
        try {
            await createWorkout({
                ...serializeWorkoutDraft(workout),
                duration: calculateEstimatedDuration(workout.sets),
            });
            setIsCreatingNew(false);
        } catch (error) {
            notification({
                message: getResponseMessage(error),
                icon: "⚠",
                timeout: 1.5,
            });
        }
    }

    function exportWorkouts() {
        exportAsJsonFile(workouts, "workouts.json");
    }

    function deleteWorkoutCallBack() {
        if (!workout.name) return;

        deleteWorkout(workout.name);
        setWorkout(createWorkoutDraft());
        setIsCreatingNew(true);
    }

    return (
        <section className={styles.page}>
            <PageHeader
                title="Workout Library"
                eyebrow="Workout Builder"
                buttons={[
                    {
                        text: "New",
                        isPrimary: true,
                        onClick: () => {
                            setIsCreatingNew(true);
                            setWorkout(createWorkoutDraft());
                        },
                    },
                    {
                        text: "Export All",
                        onClick: exportWorkouts,
                    },
                ]}
            />
            <section className={styles.layout}>
                <ObjectDirectoryList
                    objects={sortedWorkouts}
                    selectedObjectId={workout.id}
                    title="All Workouts"
                    ariaLabel="Workouts"
                    onSelect={(id) => {
                        const selectedWorkout = sortedWorkouts.find(
                            (candidate) => candidate.id === id,
                        );
                        setIsCreatingNew(false);
                        setWorkout(createWorkoutDraft(selectedWorkout));
                    }}
                />

                <WorkoutEditor
                    workout={workout}
                    exercises={exercises}
                    onWorkoutChange={setWorkout}
                    onDelete={deleteWorkoutCallBack}
                    onSave={saveWorkout}
                />
            </section>
        </section>
    );
}

export default WorkoutBuilderPage;
