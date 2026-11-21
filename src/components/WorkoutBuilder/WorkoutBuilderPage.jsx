import React from "react";

import styles from "./WorkoutBuilder.module.css";

import { sortObjectsByName } from "/src/utils";
import ObjectDirectoryList from "../Shared/ObjectDirectoryList";
import { exportAsJsonFile } from "../../utils";
import PageHeader from "../Shared/PageHeader";
import WorkoutEditor from "./WorkoutEditor";
import {
    calculateEstimatedDuration,
    createWorkoutDraft,
    serializeWorkoutDraft,
} from "./workoutBuilderUtils";

function WorkoutBuilderPage({ workouts, exercises, createWorkout, deleteWorkout }) {
    const sortedWorkouts = React.useMemo(() => sortObjectsByName(workouts), [workouts]);
    const [workout, setWorkout] = React.useState(
        () => createWorkoutDraft(sortedWorkouts[0]),
    );
    const [saveError, setSaveError] = React.useState("");
    const [isCreatingNew, setIsCreatingNew] = React.useState(false);

    React.useEffect(() => {
        if (!workout.name && !isCreatingNew && sortedWorkouts.length > 0)
            setWorkout(createWorkoutDraft(sortedWorkouts[0]));
    }, [sortedWorkouts, workout.name, isCreatingNew]);

    async function saveWorkout() {
        setSaveError("");
        try {
            await createWorkout({
                ...serializeWorkoutDraft(workout),
                duration: calculateEstimatedDuration(workout.sets),
            });
            setIsCreatingNew(false);
        } catch (error) {
            setSaveError(
                error.response?.data?.message || error.message || "Could not save workout.",
            );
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
                        onClick: () => {
                            setIsCreatingNew(true);
                            setWorkout(createWorkoutDraft());
                        },
                    },
                    {
                        text: "Save",
                        isPrimary: true,
                        onClick: saveWorkout,
                    },
                    {
                        text: "Export All",
                        onClick: exportWorkouts,
                    },
                ]}
            />
            {saveError && <p role="alert">{saveError}</p>}

            <section className={styles.layout}>
                <ObjectDirectoryList
                    objects={sortedWorkouts}
                    selectedObjectName={workout.name}
                    title="All Workouts"
                    ariaLabel="Workouts"
                    onSelect={(name) => {
                        setIsCreatingNew(false);
                        setWorkout(createWorkoutDraft(workouts[name]));
                    }}
                />

                <WorkoutEditor
                    workout={workout}
                    exercises={exercises}
                    onWorkoutChange={setWorkout}
                    onDelete={deleteWorkoutCallBack}
                />
            </section>
        </section>
    );
}

export default WorkoutBuilderPage;
