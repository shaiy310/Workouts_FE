import React from "react";
import styles from "./WorkoutBuilder.module.css";
import type { Exercise } from "../../types";

interface ExercisePickerProps {
    exercises: Exercise[];
    onSelect: (exercise: Exercise) => void;
    onClose: () => void;
    selectionMode: "add" | "replace";
}

function ExercisePicker({
    exercises,
    onSelect,
    onClose,
    selectionMode,
}: ExercisePickerProps) {
    const [search, setSearch] = React.useState("");
    const [muscleGroup, setMuscleGroup] = React.useState("");
    const [equipment, setEquipment] = React.useState("");
    const dialogRef = React.useRef<HTMLElement>(null);
    const searchRef = React.useRef<HTMLInputElement>(null);
    const searchId = React.useId();
    const muscleGroupId = React.useId();
    const equipmentId = React.useId();

    React.useEffect(() => {
        const previouslyFocused =
            document.activeElement instanceof HTMLElement ? document.activeElement : null;
        searchRef.current?.focus();
        return () => previouslyFocused?.focus();
    }, []);

    const muscleGroups = React.useMemo(
        () =>
            [
                ...new Set(
                    exercises
                        .map((exercise) => exercise.muscle_group)
                        .filter((group): group is string => Boolean(group)),
                ),
            ].sort((left, right) => left.localeCompare(right)),
        [exercises],
    );
    // debugger;
    const equipmentOptions = React.useMemo(
        () =>
            [...new Set(exercises.map((exercise) => exercise.equipment).filter(Boolean))].sort(
                (left, right) => left.localeCompare(right),
            ),
        [exercises],
    );

    const normalizedSearch = search.trim().toLocaleLowerCase();
    const matchingExercises = exercises.filter((exercise) => {
        const matchesSearch =
            !normalizedSearch ||
            `${exercise.name} ${exercise.description ?? ""}`
                .toLocaleLowerCase()
                .includes(normalizedSearch);
        const matchesMuscleGroup = !muscleGroup || exercise.muscle_group === muscleGroup;
        const matchesEquipment = !equipment || exercise.equipment === equipment;
        return matchesSearch && matchesMuscleGroup && matchesEquipment;
    });

    function handleKeyDown(event: React.KeyboardEvent<HTMLElement>) {
        if (event.key === "Escape") {
            event.preventDefault();
            onClose();
            return;
        }

        if (event.key !== "Tab" || !dialogRef.current) return;
        const focusableElements = dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), input:not([disabled]), select:not([disabled])',
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        if (event.shiftKey && document.activeElement === firstElement) {
            event.preventDefault();
            lastElement?.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
            event.preventDefault();
            firstElement?.focus();
        }
    }

    return (
        <div
            className={styles.exercisePickerOverlay}
            onClick={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <section
                ref={dialogRef}
                className={styles.exercisePicker}
                role="dialog"
                aria-modal="true"
                aria-labelledby="exercise-picker-title"
                onKeyDown={handleKeyDown}
            >
                <div className={styles.exercisePickerHeader}>
                    <h2 id="exercise-picker-title">
                        {selectionMode === "add" ? "Add exercise" : "Change exercise"}
                    </h2>
                    <button
                        type="button"
                        className={styles.button + " " + styles.buttonSecondary}
                        aria-label="Close exercise picker"
                        onClick={onClose}
                    >
                        ×
                    </button>
                </div>

                <div className={styles.exercisePickerFilters}>
                    <label className={styles.cardField} htmlFor={searchId}>
                        <span>Search exercises</span>
                        <input
                            ref={searchRef}
                            id={searchId}
                            type="search"
                            value={search}
                            placeholder="Search by name"
                            onChange={(event) => setSearch(event.target.value)}
                        />
                    </label>
                    <label className={styles.cardField} htmlFor={muscleGroupId}>
                        <span>Muscle group</span>
                        <select
                            id={muscleGroupId}
                            value={muscleGroup}
                            onChange={(event) => setMuscleGroup(event.target.value)}
                        >
                            <option value="">All muscle groups</option>
                            {muscleGroups.map((group) => (
                                <option key={group} value={group}>
                                    {group}
                                </option>
                            ))}
                        </select>
                    </label>
                    <label className={styles.cardField} htmlFor={equipmentId}>
                        <span>Equipment</span>
                        <select
                            id={equipmentId}
                            value={equipment}
                            onChange={(event) => setEquipment(event.target.value)}
                        >
                            <option value="">All equipment</option>
                            {equipmentOptions.map((option) => (
                                <option key={option} value={option}>
                                    {option}
                                </option>
                            ))}
                        </select>
                    </label>
                </div>

                {matchingExercises.length > 0 ? (
                    <ul className={styles.exercisePickerResults}>
                        {matchingExercises.map((exercise) => (
                            <li key={exercise.id ?? exercise.name}>
                                <ExercisePickerOption
                                    exercise={exercise}
                                    actionLabel={
                                        selectionMode === "add"
                                            ? `Add ${exercise.name}`
                                            : `Select ${exercise.name}`
                                    }
                                    onSelect={() => onSelect(exercise)}
                                />
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className={styles.exercisePickerEmpty} aria-live="polite">
                        {exercises.length === 0
                            ? "No exercises are available."
                            : "No exercises match your search and filters."}
                    </p>
                )}
            </section>
        </div>
    );
}

function ExercisePickerOption({
    exercise,
    actionLabel,
    onSelect,
}: {
    exercise: Exercise;
    actionLabel: string;
    onSelect: () => void;
}) {
    const [imageFailed, setImageFailed] = React.useState(false);

    return (
        <div className={styles.exercisePickerOption}>
            {exercise.imagePath && !imageFailed ? (
                <img
                    className={styles.exercisePickerThumbnail}
                    src={exercise.imagePath}
                    alt=""
                    loading="lazy"
                    onError={() => setImageFailed(true)}
                />
            ) : (
                <div className={styles.exercisePickerPlaceholder} aria-hidden="true">
                    {exercise.name.slice(0, 1).toLocaleUpperCase()}
                </div>
            )}
            <div className={styles.exercisePickerMetadata}>
                <strong>{exercise.name}</strong>
                <span>
                    {[exercise.muscle_group, exercise.equipment].filter(Boolean).join(" · ") ||
                        "Details unavailable"}
                </span>
            </div>
            <button
                type="button"
                className={styles.button + " " + styles.buttonPrimary}
                aria-label={actionLabel}
                onClick={onSelect}
            >
                {actionLabel.startsWith("Add ") ? "Add" : "Select"}
            </button>
        </div>
    );
}

export default ExercisePicker;
