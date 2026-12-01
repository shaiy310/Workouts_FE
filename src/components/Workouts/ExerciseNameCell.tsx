import React from "react";

import "./ExerciseNameCell.css";

import { getExerciseImage } from "@/utils";
import type { Exercise } from "@/types";

function ExerciseNameCell({
    exercises,
    exerciseName,
}: {
    exercises: Record<string, Exercise>;
    exerciseName: string;
}) {
    const exerciseImage = getExerciseImage(exercises, exerciseName);

    return (
        <td className="exercise-name-cell">
            <span className="exercise-name">{exerciseName}</span>
            {exerciseImage.length > 0 && (
                <div className="exercise-image-tooltip">
                    <img
                        src={exerciseImage[0]}
                        alt={exerciseName}
                        onError={(e) => {
                            e.currentTarget.style.display = "none"; // Hide if file doesn't exist
                        }}
                    />
                </div>
            )}
        </td>
    );
}

export default ExerciseNameCell;
