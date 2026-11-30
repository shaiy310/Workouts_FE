import React from "react";

import "./ExerciseNameCell.css";

import { getExerciseImage } from "/src/utils";

function ExerciseNameCell({ exercises, exerciseName }) {
    const exerciseImage = getExerciseImage(exercises, exerciseName);

    return (
        <td className="exercise-name-cell">
            <span className="exercise-name">{exerciseName}</span>
            {exerciseImage && (
                <div className="exercise-image-tooltip">
                    <img
                        src={exerciseImage}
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
