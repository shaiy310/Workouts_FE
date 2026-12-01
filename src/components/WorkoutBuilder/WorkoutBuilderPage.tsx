import React from "react";

import styles from "./WorkoutBuilder.module.css";

import { sortObjectsByName } from "@/utils";
import ObjectDirectoryList from "../Shared/ObjectDirectoryList";
import { exportAsJsonFile } from "../../utils";
import PageHeader from "../Shared/PageHeader";
import WorkoutEditor from "./WorkoutEditor";
import {
    calculateEstimatedDuration,
    createWorkoutCopy,
    createWorkoutDraft,
    serializeWorkoutDraft,
} from "./workoutBuilderUtils";
import { getResponseMessage } from "../../services/api";
import { useNotification } from "../Shared/Notification";
import type { Exercise, NamedMap, Workout } from "../../types";

interface WorkoutBuilderPageProps {
    workouts: NamedMap<Workout>;
    exercises: NamedMap<Exercise>;
    createWorkout: (workout: Workout) => Promise<Workout>;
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
    const [returnWorkout, setReturnWorkout] = React.useState<Workout | undefined>(
        () => sortedWorkouts[0],
    );
    const [isCreatingNew, setIsCreatingNew] = React.useState(false);
    const [isEditing, setIsEditing] = React.useState(false);
    const notification = useNotification();

    React.useEffect(() => {
        if (!workout.name && !isCreatingNew && sortedWorkouts.length > 0) {
            setReturnWorkout(sortedWorkouts[0]);
            setWorkout(createWorkoutDraft(sortedWorkouts[0]));
        }
    }, [sortedWorkouts, workout.name, isCreatingNew]);

    async function saveWorkout() {
        try {
            const savedWorkout = await createWorkout({
                ...serializeWorkoutDraft(workout),
                duration: calculateEstimatedDuration(workout.sets),
            });
            setWorkout(createWorkoutDraft(savedWorkout));
            setReturnWorkout(savedWorkout);
            setIsCreatingNew(false);
            notification({
                message: "Workout saved.",
                icon: "✓",
                timeout: 2,
            });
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
        const workoutToDelete = returnWorkout?.name ?? workout.name;
        if (!workoutToDelete) return;

        deleteWorkout(workoutToDelete);
        const nextWorkout = sortedWorkouts.find(
            (candidate) => candidate.name !== workoutToDelete,
        );
        setReturnWorkout(nextWorkout);
        setWorkout(createWorkoutDraft(nextWorkout));
        setIsCreatingNew(false);
        setIsEditing(false);
    }

    function startNewWorkout() {
        setReturnWorkout(workout.name ? workout : returnWorkout);
        setWorkout(createWorkoutDraft());
        setIsCreatingNew(true);
        setIsEditing(true);
    }

    function copyWorkout() {
        if (!workout.name) return;

        setWorkout(createWorkoutCopy(workout, sortedWorkouts));
        setIsCreatingNew(true);
        setIsEditing(true);
    }

    function exitEditMode() {
        const selectedWorkout = returnWorkout ?? sortedWorkouts[0];
        setWorkout(createWorkoutDraft(selectedWorkout));
        setReturnWorkout(selectedWorkout);
        setIsCreatingNew(false);
        setIsEditing(false);
    }

    return (
        <section className={styles.page}>
            <PageHeader
                title="Workout Library"
                eyebrow="Workout Builder"
                buttons={[
                    ...(!isEditing
                        ? [
                              {
                                  text: "New",
                                  isPrimary: true,
                                  onClick: startNewWorkout,
                              },
                          ]
                        : []),
                    {
                        text: "Export All",
                        onClick: exportWorkouts,
                    },
                ]}
            />
            <section className={`${styles.layout} ${isEditing ? styles.layoutEditing : ""}`}>
                {!isEditing && (
                    <ObjectDirectoryList
                        objects={sortedWorkouts}
                        selectedObjectId={workout.id}
                        title="All Workouts"
                        ariaLabel="Workouts"
                        onSelect={(id) => {
                            const selectedWorkout = sortedWorkouts.find(
                                (candidate) => candidate.id === id,
                            );
                            setReturnWorkout(selectedWorkout);
                            setIsCreatingNew(false);
                            setWorkout(createWorkoutDraft(selectedWorkout));
                        }}
                    />
                )}

                <WorkoutEditor
                    workout={workout}
                    exercises={exercises}
                    isEditing={isEditing}
                    isCreatingNew={isCreatingNew}
                    onWorkoutChange={setWorkout}
                    onDelete={deleteWorkoutCallBack}
                    onSave={saveWorkout}
                    onEdit={() => setIsEditing(true)}
                    onExitEditMode={exitEditMode}
                    onCopy={copyWorkout}
                />
            </section>
        </section>
    );
}

export default WorkoutBuilderPage;
