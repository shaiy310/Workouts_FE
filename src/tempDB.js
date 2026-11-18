import { Equipment } from "./constants";

export const workoutByday = {
    // 1: "Chest & Biceps (P1 Focus)",
    // 2: "Shoulders & Triceps (P2 Focus)",
    // 3: "Back & Abs (P3 Focus)",
    // 4: "Rest / Active Recovery",
    // 5: "Arms Hypertrophy & Chest Touch-up",
    1: "Instagram day 1",
    2: "Instagram day 2",
    3: "Instagram day 32",
    5: "Instagram day 5",
    7: "Dan & Nadav",
};

export const tempWorkouts = {
    "Chest & Biceps (P1 Focus)": {
        name: "Chest & Biceps (P1 Focus)",
        duration: 40,
        emphasis: "Chest Mass & Bicep Peak (Pure Dumbbell & Barbell Separation)",
        sets: [
            {
                num: 4,
                rest: 40,
                exercises: [
                    {
                        name: "Barbell Flat Bench Press",
                        reps: 8,
                    },
                ],
            },
            {
                num: 3,
                rest: 50,
                exercises: [
                    {
                        name: "Flat Dumbbell Bench Press",
                        reps: 10,
                    },
                    {
                        name: "Seated Dumbbell Bicep Curls",
                        reps: 10,
                    },
                ],
            },
            {
                num: 3,
                rest: 60,
                exercises: [
                    {
                        name: "Dumbbell Chest Flyes",
                        reps: 12,
                    },
                    {
                        name: "Dumbbell Hammer Curls",
                        reps: 10,
                    },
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
                    {
                        name: "Standing Barbell Overhead Press",
                        reps: 8,
                    },
                ],
            },
            {
                num: 3,
                rest: 75,
                exercises: [
                    {
                        name: "Seated Dumbbell Shoulder Press",
                        reps: 10,
                    },
                    {
                        name: "Lying Triceps Skullcrushers",
                        reps: 10,
                    },
                ],
            },
            {
                num: 3,
                rest: 60,
                exercises: [
                    {
                        name: "Dumbbell Lateral Raises",
                        reps: 12,
                    },
                    {
                        name: "Bench Dips",
                        reps: 12,
                    },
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
                    {
                        name: "Bent-Over Barbell Row",
                        reps: 8,
                    },
                    {
                        name: "Single-Arm Dumbbell Row",
                        reps: 10,
                    },
                ],
            },
            {
                num: 3,
                rest: 75,
                exercises: [
                    {
                        name: "Dumbbell Reverse Flyes",
                        reps: 15,
                    },
                    {
                        name: "Weighted Flat Bench Crunches",
                        reps: 12,
                    },
                ],
            },
            {
                num: 3,
                rest: 60,
                exercises: [
                    {
                        name: "Lying Bench Reverse Crunches",
                        reps: 12,
                    },
                    {
                        name: "Weighted Flat Bench Crunches",
                        reps: 12,
                    },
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
                    {
                        name: "Close-Grip Barbell Bench Press",
                        reps: 8,
                    },
                    {
                        name: "Standing Barbell Bicep Curls",
                        reps: 8,
                    },
                ],
            },
            {
                num: 3,
                rest: 60,
                exercises: [
                    {
                        name: "Concentration Curls",
                        reps: 10,
                    },
                    {
                        name: "Dumbbell Skullcrushers",
                        reps: 10,
                    },
                ],
            },
            {
                num: 3,
                rest: 60,
                exercises: [
                    {
                        name: "Dumbbell Hammer Curls",
                        reps: 10,
                    },
                    {
                        name: "Overhead Dumbbell Extension",
                        reps: 10,
                    },
                ],
            },
        ],
    },
    "Instagram day 1": {
        name: "Instagram day 1",
        emphasis: "Chest & Triceps",
        sets: [
            {
                num: 3,
                rest: 60,
                exercises: [
                    {
                        name: "Weighted Flat Bench Crunches",
                        reps: 12,
                    },
                ],
            },
            {
                num: 3,
                rest: 60,
                exercises: [
                    {
                        name: "Bent-Over Barbell Row",
                        reps: 12,
                    },
                    {
                        name: "Bent-Over Dumbbell Row",
                        reps: 12,
                    },
                ],
            },
            {
                num: 3,
                rest: 60,
                exercises: [
                    {
                        name: "Dumbbell Straight-Arm Pullover",
                        reps: 8,
                    },
                ],
            },
            {
                num: 3,
                rest: 60,
                exercises: [
                    {
                        name: "Standing Barbell Bicep Curls",
                        reps: 15,
                    },
                    {
                        name: "Concentration Curls",
                        reps: 12,
                    },
                ],
            },
        ],
        duration: 30,
    },
    "Instagram day 2": {
        name: "Instagram day 2",
        emphasis: "Back & Biceps",
        sets: [
            {
                num: 3,
                rest: 60,
                exercises: [
                    {
                        name: "Barbell Back Squat",
                        reps: 10,
                    },
                ],
            },
            {
                num: 3,
                rest: 60,
                exercises: [
                    {
                        name: "Bulgarian Split Squats",
                        reps: 10,
                    },
                ],
            },
            {
                num: 3,
                rest: 60,
                exercises: [
                    {
                        name: "Plyometric Push-Up",
                        reps: 8,
                    },
                ],
            },
            {
                num: 3,
                rest: 60,
                exercises: [
                    {
                        name: "Barbell Romanian Deadlift (RDL)",
                        reps: 15,
                    },
                ],
            },
        ],
        duration: 39,
    },
    "Instagram day 3": {
        name: "Instagram day 3",
        emphasis: "Legs",
        sets: [
            {
                num: 3,
                rest: 60,
                exercises: [
                    {
                        name: "Dumbbell Hammer Curls",
                        reps: 10,
                    },
                    {
                        name: "Concentration Curls",
                        reps: 12,
                    },
                ],
            },
            {
                num: 3,
                rest: 60,
                exercises: [
                    {
                        name: "Concentration Curls",
                        reps: 10,
                    },
                ],
            },
            {
                num: 3,
                rest: 60,
                exercises: [
                    {
                        name: "Seated Dumbbell Bicep Curls",
                        reps: 8,
                    },
                ],
            },
            {
                num: 3,
                rest: 60,
                exercises: [
                    {
                        name: "Seated Dumbbell Bicep Curls",
                        reps: 15,
                    },
                    {
                        name: "Standing Barbell Bicep Curls",
                        reps: 12,
                    },
                ],
            },
            {
                num: 3,
                rest: 60,
                exercises: [
                    {
                        name: "Dumbbell Skullcrushers",
                        reps: 12,
                    },
                    {
                        name: "Overhead Dumbbell Extension",
                        reps: 12,
                    },
                ],
            },
            {
                num: 3,
                rest: 60,
                exercises: [
                    {
                        name: "Overhead Dumbbell Extension",
                        reps: 12,
                    },
                ],
            },
        ],
        duration: 45,
    },
    "Instagram day 5": {
        name: "Instagram day 5",
        emphasis: "Arms",
        sets: [
            {
                num: 3,
                rest: 60,
                exercises: [
                    {
                        name: "Standing Barbell Bicep Curls",
                        reps: 12,
                    },
                    {
                        name: "Concentration Curls",
                        reps: 10,
                    },
                ],
            },
            {
                num: 3,
                rest: 60,
                exercises: [
                    {
                        name: "Dumbbell Hammer Curls",
                        reps: 10,
                    },
                    {
                        name: "Seated Dumbbell Bicep Curls",
                        reps: 10,
                    },
                ],
            },
            {
                num: 3,
                rest: 60,
                exercises: [
                    {
                        name: "Dumbbell Skullcrushers",
                        reps: 12,
                    },
                    {
                        name: "Overhead Dumbbell Extension",
                        reps: 12,
                    },
                ],
            },
        ],
        duration: 36,
    },
};

export const tempExercises = {
    "Ab Wheel Rollout": {
        name: "Ab Wheel Rollout",
        equipment: "BODYWEIGHT",
        weight: 0,
        imagePath: "/Imgs/Ab Wheel Rollout.gif",
    },
    "Barbell Back Squat": {
        name: "Barbell Back Squat",
        equipment: "BARBELL",
        weight: 10,
        imagePath: "/Imgs/Barbell Back Squat.gif",
    },
    "Barbell Flat Bench Press": {
        name: "Barbell Flat Bench Press",
        equipment: "BARBELL",
        weight: 19,
        imagePath: "/Imgs/Barbell Flat Bench Press.gif",
    },
    "Barbell Front Squat": {
        name: "Barbell Front Squat",
        equipment: "BARBELL",
        weight: 10,
        imagePath: "/Imgs/Barbell Front Squat.gif",
    },
    "Barbell Romanian Deadlift (RDL)": {
        name: "Barbell Romanian Deadlift (RDL)",
        equipment: "BARBELL",
        weight: 18,
        imagePath: "/Imgs/Barbell Romanian Deadlift.gif",
    },
    "Bench Dips": {
        name: "Bench Dips",
        equipment: "BODYWEIGHT",
        weight: 0,
        imagePath: "/Imgs/Bench Dips.gif",
    },
    "Bench Seated Knee Tucks": {
        name: "Bench Seated Knee Tucks",
        equipment: "BODYWEIGHT",
        weight: 0,
        imagePath: "/Imgs/Bench Seated Knee Tucks.gif",
    },
    "Bent-Over Barbell Row": {
        name: "Bent-Over Barbell Row",
        equipment: "BARBELL",
        weight: 18,
        imagePath: "/Imgs/Bent-Over Barbell Row.gif",
    },
    "Bent-Over Dumbbell Row": {
        name: "Bent-Over Dumbbell Row",
        equipment: "DUMBBELL",
        weight: 9.75,
        imagePath: "/Imgs/Bent-Over Dumbbell Row.gif",
    },
    "Bulgarian Split Squats": {
        name: "Bulgarian Split Squats",
        equipment: "DUMBBELL",
        weight: 5,
        imagePath: "/Imgs/Bulgarian Split Squats.gif",
    },
    "Chest-Supported Dumbbell Row": {
        name: "Chest-Supported Dumbbell Row",
        equipment: "DUMBBELL",
        weight: 12,
        imagePath: "/Imgs/Chest-Supported Dumbbell Row.gif",
    },
    "Close-Grip Barbell Bench Press": {
        name: "Close-Grip Barbell Bench Press",
        equipment: "BARBELL",
        weight: 19,
        imagePath: "/Imgs/Close-Grip Barbell Bench Press.gif",
    },
    "Close-Grip Barbell Bicep Curl": {
        name: "Close-Grip Barbell Bicep Curl",
        equipment: "BARBELL",
        weight: 13,
        imagePath: "/Imgs/Close-Grip Barbell Bicep Curl.gif",
    },
    "Close-Grip Dumbbell Press": {
        name: "Close-Grip Dumbbell Press",
        equipment: "DUMBBELL",
        weight: 9.75,
        imagePath: "/Imgs/Close-Grip Dumbbell Press.gif",
    },
    "Concentration Curls": {
        name: "Concentration Curls",
        equipment: "DUMBBELL",
        weight: 9.75,
        imagePath: "/Imgs/Concentration Curls.gif",
    },
    "Dumbbell Bicep Curl": {
        name: "Dumbbell Bicep Curl",
        equipment: "DUMBBELL",
        weight: 9.75,
        imagePath: "/Imgs/Dumbbell Bicep Curl.gif",
    },
    "Dumbbell Chest Flyes": {
        name: "Dumbbell Chest Flyes",
        equipment: "DUMBBELL",
        weight: 6.75,
        imagePath: "/Imgs/Dumbbell Chest Flyes.gif",
    },
    "Dumbbell Floor Press": {
        name: "Dumbbell Floor Press",
        equipment: "DUMBBELL",
        weight: 9.75,
        imagePath: "/Imgs/Dumbbell Floor Press.gif",
    },
    "Dumbbell Forward Walking Lunge": {
        name: "Dumbbell Forward Walking Lunge",
        equipment: "DUMBBELL",
        weight: 5,
        imagePath: "/Imgs/Dumbbell Forward Walking Lunge.gif",
    },
    "Dumbbell Hammer Curls": {
        name: "Dumbbell Hammer Curls",
        equipment: "DUMBBELL",
        weight: 9.75,
        imagePath: "/Imgs/Dumbbell Hammer Curls.gif",
    },
    "Dumbbell Lateral Raises": {
        name: "Dumbbell Lateral Raises",
        equipment: "DUMBBELL",
        weight: 5.5,
        imagePath: "/Imgs/Dumbbell Lateral Raises.gif",
    },
    "Dumbbell Overhead Shoulder Press": {
        name: "Dumbbell Overhead Shoulder Press",
        equipment: "DUMBBELL",
        weight: 9,
        imagePath: "/Imgs/Dumbbell Overhead Shoulder Press.gif",
    },
    "Dumbbell Reverse Bicep Curl": {
        name: "Dumbbell Reverse Bicep Curl",
        equipment: "DUMBBELL",
        weight: 9,
        imagePath: "/Imgs/Dumbbell Reverse Bicep Curl.gif",
    },
    "Dumbbell Reverse Flyes": {
        name: "Dumbbell Reverse Flyes",
        equipment: "DUMBBELL",
        weight: 5.5,
        imagePath: "/Imgs/Dumbbell Reverse Flyes.gif",
    },
    "Dumbbell Skullcrushers": {
        name: "Dumbbell Skullcrushers",
        equipment: "DUMBBELL",
        weight: 9.75,
        imagePath: "/Imgs/Dumbbell Skullcrushers.gif",
    },
    "Dumbbell Skullcrushers Alt": {
        name: "Dumbbell Skullcrushers Alt",
        equipment: "DUMBBELL",
        weight: 12.5,
        imagePath: "/Imgs/Dumbbell Skullcrushers Alt.gif",
    },
    "Dumbbell Step-Ups": {
        name: "Dumbbell Step-Ups",
        equipment: "DUMBBELL",
        weight: 9.75,
        imagePath: "/Imgs/Dumbbell Step-Ups.gif",
    },
    "Dumbbell Straight-Arm Pullover": {
        name: "Dumbbell Straight-Arm Pullover",
        equipment: "DUMBBELL",
        weight: 12.5,
        imagePath: "/Imgs/Dumbbell Straight-Arm Pullover.gif",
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
        imagePath: "/Imgs/Flat Dumbbell Bench Press.gif",
    },
    "Heel-Elevated Goblet Squats": {
        name: "Heel-Elevated Goblet Squats",
        equipment: "DUMBBELL",
        weight: 6,
        imagePath:
            "https://fitnessprogramer.com/wp-content/uploads/2025/07/Heel-Elevated-Goblet-Squat.gif",
    },
    "Lying Bench Reverse Crunches": {
        name: "Lying Bench Reverse Crunches",
        equipment: "BODYWEIGHT",
        weight: 0,
        imagePath: "/Imgs/Lying Bench Reverse Crunches.gif",
    },
    "Lying Triceps Skullcrushers": {
        name: "Lying Triceps Skullcrushers",
        equipment: "DUMBBELL",
        weight: 9.75,
        imagePath: "/Imgs/Lying Triceps Skullcrushers.gif",
    },
    "Overhead Dumbbell Extension": {
        name: "Overhead Dumbbell Extension",
        equipment: "DUMBBELL",
        weight: 12,
        imagePath: "/Imgs/Overhead Dumbbell Extension.gif",
    },
    "Plyometric Push-Up": {
        name: "Plyometric Push-Up",
        equipment: "BODYWIEGHT",
        weight: 0,
        imagePath: "/Imgs/Plyometric Push-Up.gif",
    },
    "Reverse Nordic Curl": {
        name: "Reverse Nordic Curl",
        equipment: "BODYWEIGHT",
        weight: 0,
        imagePath:
            "https://fitnessprogramer.com/wp-content/uploads/2023/02/Bodyweight-Kneeling-Sissy-Squat.gif",
    },
    "Seated Dumbbell Bicep Curls": {
        name: "Seated Dumbbell Bicep Curls",
        equipment: "DUMBBELL",
        weight: 9.75,
        imagePath: "/Imgs/Seated Dumbbell Bicep Curls.gif",
    },
    "Seated Dumbbell Calf Raises": {
        name: "Seated Dumbbell Calf Raises",
        equipment: "DUMBBELL",
        weight: 0,
        imagePath: "/Imgs/Seated Dumbbell Calf Raises.gif",
    },
    "Seated Dumbbell Shoulder Press": {
        name: "Seated Dumbbell Shoulder Press",
        equipment: "DUMBBELL",
        weight: 9.75,
        imagePath: "/Imgs/Seated Dumbbell Shoulder Press.gif",
    },
    "Seated French Press": {
        name: "Seated French Press",
        equipment: "DUMBBELL",
        weight: 12.5,
        imagePath: "/Imgs/Seated French Press.gif",
    },
    "Single-Arm Dumbbell Kickback": {
        name: "Single-Arm Dumbbell Kickback",
        equipment: "DUMBBELL",
        weight: 5,
        imagePath: "/Imgs/Single-Arm Dumbbell Kickback.gif",
    },
    "Single-Arm Dumbbell Row": {
        name: "Single-Arm Dumbbell Row",
        equipment: "DUMBBELL",
        weight: 11.5,
        imagePath: "/Imgs/Single-Arm Dumbbell Row.gif",
    },
    "Standing Barbell Bicep Curls": {
        name: "Standing Barbell Bicep Curls",
        equipment: "BARBELL",
        weight: 19,
        imagePath: "/Imgs/Standing Barbell Bicep Curls.gif",
    },
    "Standing Barbell Overhead Press": {
        name: "Standing Barbell Overhead Press",
        equipment: "BARBELL",
        weight: 19,
        imagePath: "/Imgs/Standing Barbell Overhead Press.gif",
    },
    "Triceps Extension": {
        name: "Triceps Extension",
        equipment: "DUMBBELL",
        weight: 12.5,
        imagePath: "/Imgs/Triceps Extension.gif",
    },
    "Weighted Flat Bench Crunches": {
        name: "Weighted Flat Bench Crunches",
        equipment: "DUMBBELL",
        weight: 6,
        imagePath: "/Imgs/Weighted Flat Bench Crunches.gif",
    },
    "Wrist Barbell Row": {
        name: "Wrist Barbell Row",
        equipment: "BARBELL",
        weight: 19,
        imagePath: "/Imgs/Wrist Barbell Row.gif",
    },
};
