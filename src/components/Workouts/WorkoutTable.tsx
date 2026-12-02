import React from "react";

import "./WorkoutTable.css";

import ExerciseNameCell from "./ExerciseNameCell";
import ExerciseWeightCell from "./ExerciseWeightCell";
import EndSetRow from "./EndSetRow";

import { weightOptions } from "@/constants";
import { inferEquipment } from "@/utils";
import type { Exercise, NamedMap, Workout } from "../../types";

interface WorkoutTableProps {
    exercises: NamedMap<Exercise>;
    day: number;
    workout: Workout | undefined;
    weights: Record<string, number>;
}

type InteractiveWorkoutTableProps = WorkoutTableProps & {
    readOnly?: false;
    onWeightChange: (
        exerciseName: string,
        previousWeight: number | undefined,
        newWeight: number,
    ) => Promise<void>;
};

type ReadOnlyWorkoutTableProps = WorkoutTableProps & {
    readOnly: true;
    onWeightChange?: never;
};

type Props = InteractiveWorkoutTableProps | ReadOnlyWorkoutTableProps;

function WorkoutTable(props: Props) {
    const { exercises, day, workout, weights } = props;
    const readOnly = props.readOnly === true;
    const sets = workout?.sets ?? [];

    if (sets.length === 0 && !readOnly) {
        return (
            !workout?.notes && (
                <span className="workout-table-empty-state">
                    No exercises scheduled for today. Enjoy your rest!
                </span>
            )
        );
    }

    return (
        <table className="workoutTable">
            <thead>
                <tr>
                    <th style={{ width: "5%" }}>Order</th>
                    <th style={{ width: "30%" }}>Exercise Name</th>
                    <th style={{ width: "15%" }}>Equipment</th>
                    <th style={{ width: "10%" }}>Reps</th>
                    <th style={{ width: "25%" }}>Weight (Kg)</th>
                </tr>
            </thead>
            <tbody>
                {sets.map((setGroup, index) => {
                    const rowColor = `hsl(${170 + index * 25}, ${setGroup.exercises.length * 60}%, 25%)`;
                    const groupRows = setGroup.exercises.map(
                        ({ name: exerciseName, reps }, i) => {
                            const equipment = exercises[exerciseName]?.equipment;
                            const options = weightOptions[equipment] || weightOptions.BODYWEIGHT;
                            const weight = weights[exerciseName] ??
                                    exercises[exerciseName]?.weight ??
                                    0;
                            return (
                                <tr
                                    key={`${day}-${index}-${i}`}
                                    className="exercise"
                                    style={{ backgroundColor: rowColor }}
                                >
                                    <td className="order-col">
                                        {index + 1}-{i + 1}
                                    </td>
                                    <ExerciseNameCell
                                        exercises={exercises}
                                        exerciseName={exerciseName}
                                    />
                                    <td>{equipment}</td>
                                    <td>Reps: {reps}</td>
                                    {readOnly ? (
                                        <td className="weight-cell">
                                            <span className="wt-value">
                                                {weight}
                                                {options[0] === "BW" ? "" : " Kg"}
                                            </span>
                                        </td>
                                    ) : (
                                        <ExerciseWeightCell
                                            exerciseName={exerciseName}
                                            equipment={equipment}
                                            index={index}
                                            i={i}
                                            weight={weight}
                                            onWeightChange={props.onWeightChange}
                                        />
                                    )}
                                </tr>
                            );
                        },
                    );

                    return [
                        ...groupRows,
                        readOnly ? (
                            <tr
                                key={`${day}-${index}-rest`}
                                className="rest-row"
                                style={{ backgroundColor: rowColor }}
                            >
                                <td colSpan={5} className="rest-cell">
                                    {setGroup.rest} seconds rest
                                    <span className="set-num-value">
                                        {setGroup.num ?? setGroup.setNumber ?? 3} sets
                                    </span>
                                </td>
                            </tr>
                        ) : (
                            <EndSetRow
                                key={`${day}-${index}-rest`}
                                setNumTotal={setGroup.setNumber ?? setGroup.num}
                                restTime={setGroup.rest}
                                rowColor={rowColor}
                            />
                        ),
                    ];
                })}
            </tbody>
        </table>
    );
}

export default WorkoutTable;
