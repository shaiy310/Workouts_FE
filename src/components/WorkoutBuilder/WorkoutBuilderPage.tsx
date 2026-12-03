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
    haveWorkoutDraftChanges,
    serializeWorkoutDraft,
} from "./workoutBuilderUtils";
import WorkoutBuilderConfirmation from "./WorkoutBuilderConfirmation";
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
    const [baselineWorkout, setBaselineWorkout] = React.useState(workout);
    const [returnWorkout, setReturnWorkout] = React.useState<Workout | undefined>(
        () => sortedWorkouts[0],
    );
    const [isCreatingNew, setIsCreatingNew] = React.useState(false);
    const [isEditing, setIsEditing] = React.useState(false);
    const [isSaving, setIsSaving] = React.useState(false);
    const [confirmation, setConfirmation] = React.useState<"delete" | "discard" | null>(null);
    const savingRef = React.useRef(false);
    const hasChanges = haveWorkoutDraftChanges(workout, baselineWorkout);
    const notification = useNotification();

    React.useEffect(() => {
        if (!workout.name && !isCreatingNew && sortedWorkouts.length > 0) {
            const nextWorkout = createWorkoutDraft(sortedWorkouts[0]);
            setReturnWorkout(sortedWorkouts[0]);
            setWorkout(nextWorkout);
            setBaselineWorkout(nextWorkout);
        }
    }, [sortedWorkouts, workout.name, isCreatingNew]);

    async function saveWorkout() {
        if (savingRef.current || !hasChanges) return;
        savingRef.current = true;
        setIsSaving(true);
        try {
            const savedWorkout = await createWorkout({
                ...serializeWorkoutDraft(workout),
                duration: calculateEstimatedDuration(workout.sets),
            });
            const savedDraft = createWorkoutDraft(savedWorkout);
            setWorkout(savedDraft);
            setBaselineWorkout(savedDraft);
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
        } finally {
            savingRef.current = false;
            setIsSaving(false);
        }
    }

    function exportWorkouts() {
        exportAsJsonFile(workouts, "workouts.json");
    }

    function deleteWorkoutCallBack() {
        if (returnWorkout?.name ?? workout.name) setConfirmation("delete");
    }

    function confirmDeleteWorkout() {
        const workoutToDelete = returnWorkout?.name ?? workout.name;
        if (!workoutToDelete) {
            setConfirmation(null);
            return;
        }

        deleteWorkout(workoutToDelete);
        const nextWorkout = sortedWorkouts.find(
            (candidate) => candidate.name !== workoutToDelete,
        );
        const nextDraft = createWorkoutDraft(nextWorkout);
        setReturnWorkout(nextWorkout);
        setWorkout(nextDraft);
        setBaselineWorkout(nextDraft);
        setIsCreatingNew(false);
        setIsEditing(false);
        setConfirmation(null);
    }

    function startNewWorkout() {
        setReturnWorkout(workout.name ? workout : returnWorkout);
        const newDraft = createWorkoutDraft();
        setWorkout(newDraft);
        setBaselineWorkout(newDraft);
        setIsCreatingNew(true);
        setIsEditing(true);
    }

    function copyWorkout() {
        if (!workout.name) return;

        const copiedWorkout = createWorkoutCopy(workout, sortedWorkouts);
        setWorkout(copiedWorkout);
        setBaselineWorkout({ ...copiedWorkout, name: workout.name });
        setIsCreatingNew(true);
        setIsEditing(true);
    }

    function exitEditMode() {
        if (isSaving) return;
        if (hasChanges) {
            setConfirmation("discard");
            return;
        }
        discardChangesAndExit();
    }

    function discardChangesAndExit() {
        const selectedWorkout = returnWorkout ?? sortedWorkouts[0];
        const selectedDraft = createWorkoutDraft(selectedWorkout);
        setWorkout(selectedDraft);
        setBaselineWorkout(selectedDraft);
        setReturnWorkout(selectedWorkout);
        setIsCreatingNew(false);
        setIsEditing(false);
        setConfirmation(null);
    }

    function confirmPendingAction() {
        if (confirmation === "delete") confirmDeleteWorkout();
        else if (confirmation === "discard") discardChangesAndExit();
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
                            const selectedDraft = createWorkoutDraft(selectedWorkout);
                            setReturnWorkout(selectedWorkout);
                            setIsCreatingNew(false);
                            setWorkout(selectedDraft);
                            setBaselineWorkout(selectedDraft);
                        }}
                    />
                )}

                <WorkoutEditor
                    workout={workout}
                    baselineWorkout={baselineWorkout}
                    exercises={exercises}
                    isEditing={isEditing}
                    hasChanges={hasChanges}
                    isSaving={isSaving}
                    onWorkoutChange={setWorkout}
                    onDelete={deleteWorkoutCallBack}
                    onSave={saveWorkout}
                    onEdit={() => setIsEditing(true)}
                    onExitEditMode={exitEditMode}
                    onCopy={copyWorkout}
                />
            </section>
            {confirmation === "delete" && (
                <WorkoutBuilderConfirmation
                    title="Delete workout?"
                    description={`Are you sure you want to delete “${returnWorkout?.name ?? workout.name}”? This cannot be undone.`}
                    confirmLabel="Delete workout"
                    isDestructive
                    onConfirm={confirmPendingAction}
                    onCancel={() => setConfirmation(null)}
                />
            )}
            {confirmation === "discard" && (
                <WorkoutBuilderConfirmation
                    title="Discard unsaved changes?"
                    description="Your unsaved workout changes will be lost."
                    confirmLabel="Discard changes"
                    onConfirm={confirmPendingAction}
                    onCancel={() => setConfirmation(null)}
                />
            )}
        </section>
    );
}

export default WorkoutBuilderPage;
