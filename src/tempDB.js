import { Equipment } from "./constants";

const overview = [
    {
        day: 1,
        focus: "Chest & Triceps",
        stimulus: "Push Hypertrophy & Lockout Density",
        structure: "Set, Superset, Tri-Set",
    },
    {
        day: 2,
        focus: "Back & Biceps",
        stimulus: "Pull Density & Bicep Isolation",
        structure: "Set, Superset, Tri-Set",
    },
    {
        day: 3,
        focus: "Rest / Active Recovery",
        stimulus: "Mobility / Light Walking / Recovery",
        structure: "N/A",
    },
    {
        day: 4,
        focus: "Arms Specialization",
        stimulus: "Biceps & Triceps Antagonistic Hypertrophy",
        structure: "3 Supersets, Tri-Set",
    },
    {
        day: 5,
        focus: "Legs, Shoulders & Chest Touch-up",
        stimulus: "Compound Lower Body & Chest Volumization",
        structure: "2 Supersets, Tri-Set",
    },
    {
        day: 6,
        focus: "Rest / Recovery",
        stimulus: "Muscle Repair & Recovery",
        structure: "N/A",
    },
    {
        day: 7,
        focus: "Rest / Recovery",
        stimulus: "Muscle Repair & Recovery",
        structure: "N/A",
    },
];

const workouts_v1 = {
    1: {
        title: "Chest & Triceps",
        duration: 40,
        emphasis: "Sternal Chest & Triceps Mechanical Tension",
        sets: [
            [
                {
                    name: "Barbell Flat Bench Press",
                    sets: 4,
                    reps: 8,
                    rest: 90,
                },
            ],
            [
                {
                    name: "Flat Dumbbell Bench Press",
                    sets: 3,
                    reps: 10,
                    rest: 0,
                },
                {
                    name: "Close-Grip Barbell Bench Press",
                    sets: 3,
                    reps: 8,
                    rest: 75,
                },
            ],
            [
                {
                    name: "Dumbbell Chest Flyes",
                    sets: 3,
                    reps: 12,
                    rest: 0,
                },
                {
                    name: "Lying Triceps Skullcrushers",
                    sets: 3,
                    reps: 10,
                    rest: 0,
                },
                {
                    name: "Bench Dips",
                    sets: 3,
                    reps: 12,
                    rest: 60,
                },
            ],
        ],
    },
    2: {
        title: "Back & Biceps",
        duration: 40,
        emphasis: "Lats, Rhomboids & Biceps Mechanical Tension",
        sets: [
            [
                {
                    name: "Single-Arm Dumbbell Row",
                    sets: 4,
                    reps: 10,
                    rest: 90,
                },
            ],
            [
                {
                    name: "Bent-Over Barbell Row",
                    sets: 3,
                    reps: 8,
                    rest: 0,
                },
                {
                    name: "Standing Barbell Bicep Curls",
                    sets: 3,
                    reps: 8,
                    rest: 75,
                },
            ],
            [
                {
                    name: "Chest-Supported Dumbbell Row",
                    sets: 3,
                    reps: 12,
                    rest: 0,
                },
                {
                    name: "Seated Dumbbell Bicep Curls",
                    sets: 3,
                    reps: 10,
                    rest: 0,
                },
                {
                    name: "Dumbbell Reverse Flyes",
                    sets: 3,
                    reps: 15,
                    rest: 60,
                },
            ],
        ],
    },
    3: {
        title: "Arms Specialization",
        duration: 40,
        sets: [
            [
                {
                    name: "Standing Barbell Bicep Curls",
                    sets: 3,
                    reps: 8,
                    rest: 0,
                },
                {
                    name: "Overhead Dumbbell Extension",
                    sets: 3,
                    reps: 10,
                    rest: 60,
                },
            ],
            [
                {
                    name: "Concentration Curls",
                    sets: 3,
                    reps: 10,
                    rest: 0,
                },
                {
                    name: "Dumbbell Skullcrushers",
                    sets: 3,
                    reps: 10,
                    rest: 60,
                },
            ],
            [
                {
                    name: "Seated Dumbbell Bicep Curls",
                    sets: 3,
                    reps: 12,
                    rest: 0,
                },
                {
                    name: "Bench Dips",
                    sets: 3,
                    reps: 15,
                    rest: 60,
                },
            ],
            [
                {
                    name: "Bench Seated Knee Tucks",
                    sets: 3,
                    reps: 15,
                    rest: 0,
                },
                {
                    name: "Lying Bench Reverse Crunches",
                    sets: 3,
                    reps: 12,
                    rest: 0,
                },
                {
                    name: "Elevated Bench Plank Holds",
                    sets: 3,
                    reps: 45,
                    rest: 45,
                },
            ],
        ],
    },
    4: {
        title: "Rest / Active Recovery",
        duration: 30,
        notes: "Light walking, foam rolling, and dynamic stretching.",
        sets: [],
    },
    5: {
        title: "Legs, Shoulders & Chest Touch-up",
        duration: 40,
        sets: [
            [
                {
                    name: "Bulgarian Split Squats",
                    sets: 3,
                    reps: 8,
                    rest: 0,
                },
                {
                    name: "Dumbbell Straight-Arm Pullover",
                    sets: 3,
                    reps: 10,
                    rest: 75,
                },
            ],
            [
                {
                    name: "Barbell Romanian Deadlift (RDL)",
                    sets: 3,
                    reps: 8,
                    rest: 0,
                },
                {
                    name: "Weighted Flat Bench Crunches",
                    sets: 3,
                    reps: 12,
                    rest: 60,
                },
            ],
            [
                {
                    name: "Dumbbell Step-Ups",
                    sets: 3,
                    reps: 10,
                    rest: 0,
                },
                {
                    name: "Dumbbell Chest Flyes",
                    sets: 3,
                    reps: 12,
                    rest: 0,
                },
                {
                    name: "Seated Dumbbell Calf Raises",
                    sets: 3,
                    reps: 15,
                    rest: 60,
                },
            ],
        ],
    },
};

const workouts_v2 = {
    1: {
        title: "Chest, Shoulders & Triceps",
        duration: 40,
        emphasis: "Chest Mass, Shoulder Width & Triceps Tension",
        sets: [
            [
                {
                    name: "Barbell Flat Bench Press",
                    sets: 4,
                    reps: 8,
                    rest: 90,
                },
            ],
            [
                {
                    name: "Seated Dumbbell Shoulder Press",
                    sets: 3,
                    reps: 10,
                    rest: 0,
                },
                {
                    name: "Dumbbell Lateral Raises",
                    sets: 3,
                    reps: 12,
                    rest: 75,
                },
            ],
            [
                {
                    name: "Dumbbell Chest Flyes",
                    sets: 3,
                    reps: 12,
                    rest: 0,
                },
                {
                    name: "Lying Triceps Skullcrushers",
                    sets: 3,
                    reps: 10,
                    rest: 0,
                },
                {
                    name: "Bench Dips",
                    sets: 3,
                    reps: 12,
                    rest: 60,
                },
            ],
        ],
    },
    2: {
        title: "Back, Biceps & Abs",
        duration: 40,
        emphasis: "Lat Width, Bicep Peak & Core Stability",
        sets: [
            [
                {
                    name: "Bent-Over Barbell Row",
                    sets: 4,
                    reps: 8,
                    rest: 90,
                },
            ],
            [
                {
                    name: "Single-Arm Dumbbell Row",
                    sets: 3,
                    reps: 10,
                    rest: 0,
                },
                {
                    name: "Standing Barbell Bicep Curls",
                    sets: 3,
                    reps: 8,
                    rest: 75,
                },
            ],
            [
                {
                    name: "Dumbbell Hammer Curls",
                    sets: 3,
                    reps: 10,
                    rest: 0,
                },
                {
                    name: "Dumbbell Reverse Flyes",
                    sets: 3,
                    reps: 15,
                    rest: 0,
                },
                {
                    name: "Weighted Flat Bench Crunches",
                    sets: 3,
                    reps: 12,
                    rest: 60,
                },
            ],
        ],
    },
    3: {
        title: "Arms & Shoulders Hypertrophy",
        duration: 40,
        emphasis: "Dedicated Arm & Shoulder Volume",
        sets: [
            [
                {
                    name: "Dumbbell Lateral Raises",
                    sets: 3,
                    reps: 12,
                    rest: 0,
                },
                {
                    name: "Overhead Dumbbell Extension",
                    sets: 3,
                    reps: 10,
                    rest: 60,
                },
            ],
            [
                {
                    name: "Concentration Curls",
                    sets: 3,
                    reps: 10,
                    rest: 0,
                },
                {
                    name: "Dumbbell Skullcrushers",
                    sets: 3,
                    reps: 10,
                    rest: 60,
                },
            ],
            [
                {
                    name: "Seated Dumbbell Bicep Curls",
                    sets: 3,
                    reps: 12,
                    rest: 0,
                },
                {
                    name: "Bench Dips",
                    sets: 3,
                    reps: 15,
                    rest: 60,
                },
            ],
            [
                {
                    name: "Bench Seated Knee Tucks",
                    sets: 3,
                    reps: 15,
                    rest: 0,
                },
                {
                    name: "Elevated Bench Plank Holds",
                    sets: 3,
                    reps: 45,
                    rest: 45,
                },
            ],
        ],
    },
    4: {
        title: "Rest / Active Recovery",
        duration: 30,
        notes: "Light walking, mobility work, and light stretching.",
        sets: [],
    },
    5: {
        title: "Legs & Upper Body Touch-up",
        duration: 40,
        emphasis: "Low-Volume Legs with Upper Body Pump",
        sets: [
            [
                {
                    name: "Barbell Romanian Deadlift (RDL)",
                    sets: 3,
                    reps: 8,
                    rest: 0,
                },
                {
                    name: "Barbell Flat Bench Press",
                    sets: 3,
                    reps: 8,
                    rest: 75,
                },
            ],
            [
                {
                    name: "Bulgarian Split Squats",
                    sets: 3,
                    reps: 8,
                    rest: 0,
                },
                {
                    name: "Dumbbell Straight-Arm Pullover",
                    sets: 3,
                    reps: 10,
                    rest: 60,
                },
            ],
            [
                {
                    name: "Seated Dumbbell Calf Raises",
                    sets: 3,
                    reps: 15,
                    rest: 0,
                },
                {
                    name: "Dumbbell Lateral Raises",
                    sets: 3,
                    reps: 15,
                    rest: 60,
                },
            ],
        ],
    },
};

const workouts_v3 = {
    1: {
        title: "Chest & Biceps (P1 Focus)",
        duration: 40,
        emphasis:
            "Chest Mass & Bicep Peak (Pure Dumbbell & Barbell Separation)",
        sets: [
            [
                {
                    name: "Barbell Flat Bench Press",
                    sets: 4,
                    reps: 8,
                    rest: 90,
                },
            ],
            [
                {
                    name: "Flat Dumbbell Bench Press",
                    sets: 3,
                    reps: 10,
                    rest: 0,
                },
                {
                    name: "Seated Dumbbell Bicep Curls",
                    sets: 3,
                    reps: 10,
                    rest: 75,
                },
            ],
            [
                {
                    name: "Dumbbell Chest Flyes",
                    sets: 3,
                    reps: 12,
                    rest: 0,
                },
                {
                    name: "Dumbbell Hammer Curls",
                    sets: 3,
                    reps: 10,
                    rest: 60,
                },
            ],
        ],
    },
    2: {
        title: "Shoulders & Triceps (P2 Focus)",
        duration: 40,
        emphasis: "Shoulder Width & Triceps Density",
        sets: [
            [
                {
                    name: "Standing Barbell Overhead Press",
                    sets: 4,
                    reps: 8,
                    rest: 90,
                },
            ],
            [
                {
                    name: "Seated Dumbbell Shoulder Press",
                    sets: 3,
                    reps: 10,
                    rest: 0,
                },
                {
                    name: "Dumbbell Lateral Raises",
                    sets: 3,
                    reps: 12,
                    rest: 75,
                },
            ],
            [
                {
                    name: "Lying Triceps Skullcrushers",
                    sets: 3,
                    reps: 10,
                    rest: 0,
                },
                {
                    name: "Bench Dips",
                    sets: 3,
                    reps: 12,
                    rest: 60,
                },
            ],
        ],
    },
    3: {
        title: "Back & Abs (P3 Focus)",
        duration: 40,
        emphasis: "Lat Width, Mid-Back Thickness & Core Strength",
        sets: [
            [
                {
                    name: "Bent-Over Barbell Row",
                    sets: 4,
                    reps: 8,
                    rest: 0,
                },
                {
                    name: "Single-Arm Dumbbell Row",
                    sets: 3,
                    reps: 10,
                    rest: 90,
                },
            ],
            [
                {
                    name: "Dumbbell Reverse Flyes",
                    sets: 3,
                    reps: 15,
                    rest: 75,
                },
            ],
            [
                {
                    name: "Lying Bench Reverse Crunches",
                    sets: 3,
                    reps: 12,
                    rest: 0,
                },
                {
                    name: "Weighted Flat Bench Crunches",
                    sets: 3,
                    reps: 12,
                    rest: 60,
                },
            ],
        ],
    },
    4: {
        title: "Rest / Active Recovery",
        duration: 30,
        notes: "3–5K walk or light run for leg endurance and fat loss, plus mobility work.",
        sets: [],
    },
    5: {
        title: "Arms Hypertrophy & Chest Touch-up",
        duration: 40,
        emphasis: "P1 Arm Specialization & Finisher Volume",
        sets: [
            [
                {
                    name: "Close-Grip Barbell Bench Press",
                    sets: 3,
                    reps: 8,
                    rest: 0,
                },
                {
                    name: "Standing Barbell Bicep Curls",
                    sets: 3,
                    reps: 8,
                    rest: 75,
                },
            ],
            [
                {
                    name: "Concentration Curls",
                    sets: 3,
                    reps: 10,
                    rest: 0,
                },
                {
                    name: "Dumbbell Skullcrushers",
                    sets: 3,
                    reps: 10,
                    rest: 60,
                },
            ],
            [
                {
                    name: "Dumbbell Hammer Curls",
                    sets: 3,
                    reps: 10,
                    rest: 0,
                },
                {
                    name: "Overhead Dumbbell Extension",
                    sets: 3,
                    reps: 10,
                    rest: 60,
                },
            ],
        ],
    },
};

export const workoutByday = {
    1: "Chest & Biceps (P1 Focus)",
    2: "Shoulders & Triceps (P2 Focus)",
    3: "Back & Abs (P3 Focus)",
    4: "Rest / Active Recovery",
    5: "Arms Hypertrophy & Chest Touch-up",
    6: "Instagram day 1",
};
export const workouts = {
    "Chest & Biceps (P1 Focus)": {
        name: "Chest & Biceps (P1 Focus)",
        duration: 40,
        emphasis:
            "Chest Mass & Bicep Peak (Pure Dumbbell & Barbell Separation)",
        sets: [
            {
                num: 4,
                rest: 40,
                exercises: [{ name: "Barbell Flat Bench Press", reps: 8 }],
            },
            {
                num: 3,
                rest: 50,
                exercises: [
                    { name: "Flat Dumbbell Bench Press", reps: 10 },
                    { name: "Seated Dumbbell Bicep Curls", reps: 10 },
                ],
            },
            {
                num: 3,
                rest: 60,
                exercises: [
                    { name: "Dumbbell Chest Flyes", reps: 12 },
                    { name: "Dumbbell Hammer Curls", reps: 10 },
                ],
            },
        ],
    },
    "Shoulders & Triceps (P2 Focus)": {
        name: "Shoulders & Triceps (P2 Focus)",
        duration: 40,
        emphasis: "Shoulder Width & Triceps Density",
        sets: [
            {
                num: 4,
                rest: 90,
                exercises: [
                    { name: "Standing Barbell Overhead Press", reps: 8 },
                ],
            },
            {
                num: 3,
                rest: 75,
                exercises: [
                    { name: "Seated Dumbbell Shoulder Press", reps: 10 },
                    { name: "Lying Triceps Skullcrushers", reps: 10 },
                ],
            },
            {
                num: 3,
                rest: 60,
                exercises: [
                    { name: "Dumbbell Lateral Raises", reps: 12 },
                    { name: "Bench Dips", reps: 12 },
                ],
            },
        ],
    },
    "Back & Abs (P3 Focus)": {
        name: "Back & Abs (P3 Focus)",
        duration: 40,
        emphasis: "Lat Width, Mid-Back Thickness & Core Strength",
        sets: [
            {
                num: 4,
                rest: 90,
                exercises: [
                    { name: "Bent-Over Barbell Row", reps: 8 },
                    { name: "Single-Arm Dumbbell Row", reps: 10 },
                ],
            },
            {
                num: 3,
                rest: 75,
                exercises: [
                    { name: "Dumbbell Reverse Flyes", reps: 15 },
                    { name: "Weighted Flat Bench Crunches", reps: 12 },
                ],
            },
            {
                num: 3,
                rest: 60,
                exercises: [
                    { name: "Lying Bench Reverse Crunches", reps: 12 },
                    { name: "Weighted Flat Bench Crunches", reps: 12 },
                ],
            },
        ],
    },
    "Rest / Active Recovery": {
        name: "Rest / Active Recovery",
        duration: 30,
        notes: "3–5K walk or light run for leg endurance and fat loss, plus mobility work.",
        sets: [],
    },
    "Arms Hypertrophy & Chest Touch-up": {
        name: "Arms Hypertrophy & Chest Touch-up",
        duration: 40,
        emphasis: "P1 Arm Specialization & Finisher Volume",
        sets: [
            {
                num: 3,
                rest: 75,
                exercises: [
                    { name: "Close-Grip Barbell Bench Press", reps: 8 },
                    { name: "Standing Barbell Bicep Curls", reps: 8 },
                ],
            },
            {
                num: 3,
                rest: 60,
                exercises: [
                    { name: "Concentration Curls", reps: 10 },
                    { name: "Dumbbell Skullcrushers", reps: 10 },
                ],
            },
            {
                num: 3,
                rest: 60,
                exercises: [
                    { name: "Dumbbell Hammer Curls", reps: 10 },
                    { name: "Overhead Dumbbell Extension", reps: 10 },
                ],
            },
        ],
    },
};

export const exercises = {
    "Ab Wheel Rollout": {
        name: "Ab Wheel Rollout",
        equipment: "BODYWEIGHT",
        weight: 0,
        images: ["/Imgs/Ab Wheel Rollout.gif"],
    },
    "Barbell Back Squat": {
        name: "Barbell Back Squat",
        equipment: "BARBELL",
        weight: 10,
        images: ["/Imgs/Barbell Back Squat.gif"],
    },
    "Barbell Flat Bench Press": {
        name: "Barbell Flat Bench Press",
        equipment: "BARBELL",
        weight: 19,
        images: ["/Imgs/Barbell Flat Bench Press.gif"],
    },
    "Barbell Front Squat": {
        name: "Barbell Front Squat",
        equipment: "BARBELL",
        weight: 10,
        images: ["/Imgs/Barbell Front Squat.gif"],
    },
    "Barbell Romanian Deadlift (RDL)": {
        name: "Barbell Romanian Deadlift (RDL)",
        equipment: "BARBELL",
        weight: 18,
        images: ["/Imgs/Barbell Romanian Deadlift.gif"],
    },
    "Bench Dips": {
        name: "Bench Dips",
        equipment: "BODYWEIGHT",
        weight: 0,
        images: ["/Imgs/Bench Dips.gif"],
    },
    "Bench Seated Knee Tucks": {
        name: "Bench Seated Knee Tucks",
        equipment: "BODYWEIGHT",
        weight: 0,
        images: ["/Imgs/Bench Seated Knee Tucks.gif"],
    },
    "Bent-Over Barbell Row": {
        name: "Bent-Over Barbell Row",
        equipment: "BARBELL",
        weight: 18,
        images: ["/Imgs/Bent-Over Barbell Row.gif"],
    },
    "Bent-Over Dumbbell Row": {
        name: "Bent-Over Dumbbell Row",
        equipment: "DUMBELL",
        weight: 9,
        images: ["/Imgs/Bent-Over Dumbbell Row.gif"],
    },
    "Bulgarian Split Squats": {
        name: "Bulgarian Split Squats",
        equipment: "DUMBELL",
        weight: 5,
        images: ["/Imgs/Bulgarian Split Squats.gif"],
    },
    "Chest-Supported Dumbbell Row": {
        name: "Chest-Supported Dumbbell Row",
        equipment: "DUMBBELL",
        weight: 12,
        images: ["/Imgs/Chest-Supported Dumbbell Row.gif"],
    },
    "Close-Grip Barbell Bench Press": {
        name: "Close-Grip Barbell Bench Press",
        equipment: "BARBELL",
        weight: 19,
        images: ["/Imgs/Close-Grip Barbell Bench Press.gif"],
    },
    "Close-Grip Barbell Bicep Curl": {
        name: "Close-Grip Barbell Bicep Curl",
        equipment: "BARBELL",
        weight: 13,
        images: ["/Imgs/Close-Grip Barbell Bicep Curl.gif"],
    },
    "Close-Grip Dumbbell Press": {
        name: "Close-Grip Dumbbell Press",
        equipment: "DUMBBELL",
        weight: 9.75,
        images: ["/Imgs/Close-Grip Dumbbell Press.gif"],
    },
    "Concentration Curls": {
        name: "Concentration Curls",
        equipment: "DUMBBELL",
        weight: 9.75,
        images: ["/Imgs/Concentration Curls.gif"],
    },
    "Dumbbell Bicep Curl": {
        name: "Dumbbell Bicep Curl",
        equipment: "DUMBBELL",
        weight: 9.75,
        images: ["/Imgs/Dumbbell Bicep Curl.gif"],
    },
    "Dumbbell Chest Flyes": {
        name: "Dumbbell Chest Flyes",
        equipment: "DUMBBELL",
        weight: 6.75,
        images: ["/Imgs/Dumbbell Chest Flyes.gif"],
    },
    "Dumbbell Floor Press": {
        name: "Dumbbell Floor Press",
        equipment: "DUMBBELL",
        weight: 9.75,
        images: ["/Imgs/Dumbbell Floor Press.gif"],
    },
    "Dumbbell Hammer Curls": {
        name: "Dumbbell Hammer Curls",
        equipment: "DUMBBELL",
        weight: 9.75,
        images: ["/Imgs/Dumbbell Hammer Curls.gif"],
    },
    "Dumbbell Lateral Raises": {
        name: "Dumbbell Lateral Raises",
        equipment: "DUMBBELL",
        weight: 5.5,
        images: ["/Imgs/Dumbbell Lateral Raises.gif"],
    },
    "Dumbbell Overhead Shoulder Press": {
        name: "Dumbbell Overhead Shoulder Press",
        equipment: "DUMBBELL",
        weight: 9,
        images: ["/Imgs/Dumbbell Overhead Shoulder Press.gif"],
    },
    "Dumbbell Reverse Bicep Curl": {
        name: "Dumbbell Reverse Bicep Curl",
        equipment: "DUMBBELL",
        weight: 9,
        images: ["/Imgs/Dumbbell Reverse Bicep Curl.gif"],
    },
    "Dumbbell Reverse Flyes": {
        name: "Dumbbell Reverse Flyes",
        equipment: "DUMBBELL",
        weight: 5.5,
        images: ["/Imgs/Dumbbell Reverse Flyes.gif"],
    },
    "Dumbbell Skullcrushers": {
        name: "Dumbbell Skullcrushers",
        equipment: "DUMBBELL",
        weight: 9.75,
        images: ["/Imgs/Dumbbell Skullcrushers.gif"],
    },
    "Dumbbell Skullcrushers Alt": {
        name: "Dumbbell Skullcrushers Alt",
        equipment: "DUMBBELL",
        weight: 12.5,
        images: ["/Imgs/Dumbbell Skullcrushers Alt.gif"],
    },
    "Dumbbell Step-Ups": {
        name: "Dumbbell Step-Ups",
        equipment: "DUMBBELL",
        weight: 9.75,
        images: ["/Imgs/Dumbbell Step-Ups.gif"],
    },
    "Dumbbell Straight-Arm Pullover": {
        name: "Dumbbell Straight-Arm Pullover",
        equipment: "DUMBBELL",
        weight: 12.5,
        images: ["/Imgs/Dumbbell Straight-Arm Pullover.gif"],
    },
    "Elevated Bench Plank Holds": {
        name: "Elevated Bench Plank Holds",
        equipment: "BODYWEIGHT",
        weight: 0,
    },
    "Flat Dumbbell Bench Press": {
        name: "Flat Dumbbell Bench Press",
        equipment: "DUMBBELL",
        weight: 9.75,
        images: ["/Imgs/Flat Dumbbell Bench Press.gif"],
    },
    "Lying Bench Reverse Crunches": {
        name: "Lying Bench Reverse Crunches",
        equipment: "BODYWEIGHT",
        weight: 0,
        images: ["/Imgs/Lying Bench Reverse Crunches.gif"],
    },
    "Lying Triceps Skullcrushers": {
        name: "Lying Triceps Skullcrushers",
        equipment: "DUMBBELL",
        weight: 9.75,
        images: ["/Imgs/Lying Triceps Skullcrushers.gif"],
    },
    "Overhead Dumbbell Extension": {
        name: "Overhead Dumbbell Extension",
        equipment: "DUMBBELL",
        weight: 12,
        images: ["/Imgs/Overhead Dumbbell Extension.gif"],
    },
    "Plyometric Push-Up": {
        name: "Plyometric Push-Up",
        equipment: "BODYWIEGHT",
        weight: 0,
        images: ["/Imgs/Plyometric Push-Up.gif"],
    },
    "Seated Dumbbell Bicep Curls": {
        name: "Seated Dumbbell Bicep Curls",
        equipment: "DUMBBELL",
        weight: 9.75,
        images: ["/Imgs/Seated Dumbbell Bicep Curls.gif"],
    },
    "Seated Dumbbell Calf Raises": {
        name: "Seated Dumbbell Calf Raises",
        equipment: "DUMBBELL",
        weight: 0,
        images: ["/Imgs/Seated Dumbbell Calf Raises.gif"],
    },
    "Seated Dumbbell Shoulder Press": {
        name: "Seated Dumbbell Shoulder Press",
        equipment: "DUMBBELL",
        weight: 9.75,
        images: ["/Imgs/Seated Dumbbell Shoulder Press.gif"],
    },
    "Seated French Press": {
        name: "Seated French Press",
        equipment: "DUMBBELL",
        weight: 12.5,
        images: ["/Imgs/Seated French Press.gif"],
    },
    "Single-Arm Dumbbell Kickback": {
        name: "Single-Arm Dumbbell Kickback",
        equipment: "DUMBBELL",
        weight: 5,
        images: ["/Imgs/Single-Arm Dumbbell Kickback.gif"],
    },
    "Single-Arm Dumbbell Row": {
        name: "Single-Arm Dumbbell Row",
        equipment: "DUMBBELL",
        weight: 11.5,
        images: ["/Imgs/Single-Arm Dumbbell Row.gif"],
    },
    "Standing Barbell Bicep Curls": {
        name: "Standing Barbell Bicep Curls",
        equipment: "BARBELL",
        weight: 19,
        images: ["/Imgs/Standing Barbell Bicep Curls.gif"],
    },
    "Standing Barbell Overhead Press": {
        name: "Standing Barbell Overhead Press",
        equipment: "BARBELL",
        weight: 19,
        images: ["/Imgs/Standing Barbell Overhead Press.gif"],
    },
    "Triceps Extension": {
        name: "Triceps Extension",
        equipment: "DUMBBELL",
        weight: 12.5,
        images: ["/Imgs/Triceps Extension.gif"],
    },
    "Weighted Flat Bench Crunches": {
        name: "Weighted Flat Bench Crunches",
        equipment: "DUMBBELL",
        weight: 6,
        images: ["/Imgs/Weighted Flat Bench Crunches.gif"],
    },
};
