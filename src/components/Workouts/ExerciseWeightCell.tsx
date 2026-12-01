import React from 'react';

import './ExerciseWeightCell.css';

import { weightOptions } from '@/constants';
import { getWeightTooltip } from '@/utils';

interface ExerciseWeightCellProps {
    exerciseName: string;
    equipment: string;
    index: number;
    i: number;
    weight: number;
    onWeightChange: (
        exerciseName: string,
        previousWeight: number,
        newWeight: number,
    ) => Promise<void>;
}

function ExerciseWeightCell({
    exerciseName,
    equipment,
    index,
    i,
    weight,
    onWeightChange,
}: ExerciseWeightCellProps) {
    const tooltipText = getWeightTooltip(equipment, weight ?? 0);
    const opts = weightOptions[equipment] || weightOptions.BODYWEIGHT;

    function handleWeightChange(delta: number) {

        const isBW = opts[0] === 'BW' || weight === 0;
        if (isBW) return;

        const idx = opts.findIndex(v => Number(v) === weight);
        let newIdx = idx;
        if (delta > 0) {
            newIdx = Math.min(opts.length - 1, (idx === -1 ? 0 : idx + 1));
        } else {
            newIdx = Math.max(0, (idx === -1 ? 0 : idx - 1));
        }

        const newVal = opts[newIdx];
        if (typeof newVal === "number" && newVal !== weight) {
            Promise.resolve(onWeightChange(exerciseName, weight, newVal)).catch(() => {});
        }
    }

    return (
        <td className="weight-cell" data-equipment={equipment} data-name={exerciseName} data-set-index={index} data-ex-index={i}>
            <button className="wt-btn wt-decrease" type="button" onClick={() => handleWeightChange(-1)}>−</button>
            <span className="wt-value" data-tooltip={tooltipText}>
                {weight}{opts[0] === 'BW' ? '' : ' Kg'}
            </span>
            <button className="wt-btn wt-increase" type="button" onClick={() => handleWeightChange(1)}>+</button>
        </td>
    );
}


export default ExerciseWeightCell;