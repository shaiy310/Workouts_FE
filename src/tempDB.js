import { Equipment } from "./constants";

export const workoutByday = {
    // 1: "Chest & Biceps (P1 Focus)",
    // 2: "Shoulders & Triceps (P2 Focus)",
    // 3: "Back & Abs (P3 Focus)",
    // 4: "Rest / Active Recovery",
    // 5: "Arms Hypertrophy & Chest Touch-up",
    1: "Instagram day 1",
    2: "Instagram day 2",
    3: "Instagram day 3",
    4: "Instagram day 4",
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
        muscleGroup: "Abs",
        weight: 0,
        imagePath: "/Imgs/Ab Wheel Rollout.gif",
    },
    "Barbell Bent-Over Row": {
        name: "Barbell Bent-Over Row",
        equipment: "BARBELL",
        muscleGroup: "Back",
        weight: 18,
        imagePath: "/Imgs/Barbell Bent-Over Row.gif",
    },
    "Barbell Bent-Over Underhand Row": {
        name: "Barbell Bent-Over Underhand Row",
        equipment: "BARBELL",
        muscleGroup: "Back",
        weight: 18,
        imagePath: "/Imgs/Barbell Bent-Over Underhand Row.gif",
    },
    "Barbell Lying Close-Grip Bench Press": {
        name: "Barbell Lying Close-Grip Bench Press",
        equipment: "BARBELL",
        muscleGroup: "Triceps",
        weight: 19,
        imagePath: "/Imgs/Barbell Lying Close-Grip Bench Press.gif",
    },
    "Barbell Lying Flat Bench Press": {
        name: "Barbell Lying Flat Bench Press",
        equipment: "BARBELL",
        muscleGroup: "Chest",
        weight: 19,
        imagePath: "/Imgs/Barbell Lying Flat Bench Press.gif",
    },
    "Barbell Lying Hip Thrust": {
        name: "Barbell Lying Hip Thrust",
        equipment: "BARBELL",
        muscleGroup: "Glutes",
        weight: 0,
        imagePath: "/Imgs/Barbell Lying Hip Thrust.gif",
    },
    "Barbell Lying Incline Bench Press": {
        name: "Barbell Lying Incline Bench Press",
        equipment: "BARBELL",
        muscleGroup: "Chest",
        weight: 0,
        imagePath: "/Imgs/Barbell Lying Incline Bench Press.gif",
    },
    "Barbell Lying Skullcrusher": {
        name: "Barbell Lying Skullcrusher",
        equipment: "BARBELL",
        muscleGroup: "Triceps",
        weight: 17,
        imagePath: "/Imgs/Barbell Lying Skullcrusher.gif",
    },
    "Barbell Seated Preacher Curl": {
        name: "Barbell Seated Preacher Curl",
        equipment: "BARBELL",
        muscleGroup: "Biceps",
        weight: 0,
        imagePath: "/Imgs/Barbell Seated Preacher Curl.gif",
    },
    "Barbell Standing Back Squat": {
        name: "Barbell Standing Back Squat",
        equipment: "BARBELL",
        muscleGroup: "Quadriceps",
        weight: 10,
        imagePath: "/Imgs/Barbell Standing Back Squat.gif",
    },
    "Barbell Standing Bicep Curl": {
        name: "Barbell Standing Bicep Curl",
        equipment: "BARBELL",
        muscleGroup: "Biceps",
        weight: 13,
        imagePath: "/Imgs/Barbell Standing Bicep Curl.gif",
    },
    "Barbell Standing Close-Grip Bicep Curl": {
        name: "Barbell Standing Close-Grip Bicep Curl",
        equipment: "BARBELL",
        muscleGroup: "Biceps",
        weight: 19,
        imagePath: "/Imgs/Barbell Standing Close-Grip Bicep Curl.gif",
    },
    "Barbell Standing Front Squat": {
        name: "Barbell Standing Front Squat",
        equipment: "BARBELL",
        muscleGroup: "Quadriceps",
        weight: 18,
        imagePath: "/Imgs/Barbell Standing Front Squat.gif",
    },
    "Barbell Standing Overhead Press": {
        name: "Barbell Standing Overhead Press",
        equipment: "BARBELL",
        muscleGroup: "Shoulders",
        weight: 19,
        imagePath: "/Imgs/Barbell Standing Overhead Press.gif",
    },
    "Barbell Standing Romanian Deadlift": {
        name: "Barbell Standing Romanian Deadlift",
        equipment: "BARBELL",
        muscleGroup: "Hamstrings",
        weight: 18,
        imagePath: "/Imgs/Barbell Standing Romanian Deadlift.gif",
    },
    "Barbell Standing Upright Row": {
        name: "Barbell Standing Upright Row",
        equipment: "BARBELL",
        muscleGroup: "Shoulders",
        weight: 0,
        imagePath: "/Imgs/Barbell Standing Upright Row.gif",
    },
    "Bench Dip": {
        name: "Bench Dip",
        equipment: "BODYWEIGHT",
        muscleGroup: "Triceps",
        weight: 0,
        imagePath: "/Imgs/Bench Dip.gif",
    },
    "Bench Leg Raise": {
        name: "Bench Leg Raise",
        equipment: "BODYWEIGHT",
        muscleGroup: "Abs",
        weight: 0,
        imagePath: "/Imgs/Bench Leg Raise.gif",
    },
    "Bench Plank Hold": {
        name: "Bench Plank Hold",
        equipment: "BODYWEIGHT",
        muscleGroup: "Abs",
        weight: 0,
        imagePath: "/Imgs/Bench Plank Hold.gif",
    },
    "Decline Push-Up": {
        name: "Decline Push-Up",
        equipment: "BODYWEIGHT",
        muscleGroup: "Chest",
        weight: 0,
        imagePath: "/Imgs/Decline Push-Up.gif",
    },
    "Diamond Push-Up": {
        name: "Diamond Push-Up",
        equipment: "BODYWEIGHT",
        muscleGroup: "Triceps",
        weight: 0,
        imagePath: "/Imgs/Diamond Push-Up.gif",
    },
    "Dumbbell Bent-Over Reverse Fly": {
        name: "Dumbbell Bent-Over Reverse Fly",
        equipment: "DUMBBELL",
        muscleGroup: "Shoulders",
        weight: 5.5,
        imagePath: "/Imgs/Dumbbell Bent-Over Reverse Fly.gif",
    },
    "Dumbbell Bent-Over Row": {
        name: "Dumbbell Bent-Over Row",
        equipment: "DUMBBELL",
        muscleGroup: "Back",
        weight: 9.75,
        imagePath: "/Imgs/Dumbbell Bent-Over Row.gif",
    },
    "Dumbbell Bent-Over Single-Arm Kickback": {
        name: "Dumbbell Bent-Over Single-Arm Kickback",
        equipment: "DUMBBELL",
        muscleGroup: "Triceps",
        weight: 5,
        imagePath: "/Imgs/Dumbbell Bent-Over Single-Arm Kickback.gif",
    },
    "Dumbbell Bent-Over Single-Arm Row": {
        name: "Dumbbell Bent-Over Single-Arm Row",
        equipment: "DUMBBELL",
        muscleGroup: "Back",
        weight: 11.5,
        imagePath: "/Imgs/Dumbbell Bent-Over Single-Arm Row.gif",
    },
    "Dumbbell Bent-Over Triceps Kickback": {
        name: "Dumbbell Bent-Over Triceps Kickback",
        equipment: "DUMBBELL",
        muscleGroup: "Triceps",
        weight: 0,
        imagePath: "/Imgs/Dumbbell Bent-Over Triceps Kickback.gif",
    },
    "Dumbbell Bulgarian Split Squat": {
        name: "Dumbbell Bulgarian Split Squat",
        equipment: "DUMBBELL",
        muscleGroup: "Quadriceps",
        weight: 5,
        imagePath: "/Imgs/Dumbbell Bulgarian Split Squat.gif",
    },
    "Dumbbell Lying Bench Press": {
        name: "Dumbbell Lying Bench Press",
        equipment: "DUMBBELL",
        muscleGroup: "Chest",
        weight: 0,
        imagePath: "/Imgs/Dumbbell Lying Bench Press.gif",
    },
    "Dumbbell Lying Chest Fly": {
        name: "Dumbbell Lying Chest Fly",
        equipment: "DUMBBELL",
        muscleGroup: "Chest",
        weight: 6.75,
        imagePath: "/Imgs/Dumbbell Lying Chest Fly.gif",
    },
    "Dumbbell Lying Chest-Supported Row": {
        name: "Dumbbell Lying Chest-Supported Row",
        equipment: "DUMBBELL",
        muscleGroup: "Back",
        weight: 12,
        imagePath: "/Imgs/Dumbbell Lying Chest-Supported Row.gif",
    },
    "Dumbbell Lying Close-Grip Press": {
        name: "Dumbbell Lying Close-Grip Press",
        equipment: "DUMBBELL",
        muscleGroup: "Triceps",
        weight: 9.75,
        imagePath: "/Imgs/Dumbbell Lying Close-Grip Press.gif",
    },
    "Dumbbell Lying Decline Bench Press": {
        name: "Dumbbell Lying Decline Bench Press",
        equipment: "DUMBBELL",
        muscleGroup: "Chest",
        weight: 0,
        imagePath: "/Imgs/Dumbbell Lying Decline Bench Press.gif",
    },
    "Dumbbell Lying Flat Bench Press": {
        name: "Dumbbell Lying Flat Bench Press",
        equipment: "DUMBBELL",
        muscleGroup: "Chest",
        weight: 9.75,
        imagePath: "/Imgs/Dumbbell Lying Flat Bench Press.gif",
    },
    "Dumbbell Lying Floor Press": {
        name: "Dumbbell Lying Floor Press",
        equipment: "DUMBBELL",
        muscleGroup: "Chest",
        weight: 9.75,
        imagePath: "/Imgs/Dumbbell Lying Floor Press.gif",
    },
    "Dumbbell Lying Incline Fly": {
        name: "Dumbbell Lying Incline Fly",
        equipment: "DUMBBELL",
        muscleGroup: "Chest",
        weight: 0,
        imagePath: "/Imgs/Dumbbell Lying Incline Fly.gif",
    },
    "Dumbbell Lying Incline Press": {
        name: "Dumbbell Lying Incline Press",
        equipment: "DUMBBELL",
        muscleGroup: "Chest",
        weight: 0,
        imagePath: "/Imgs/Dumbbell Lying Incline Press.gif",
    },
    "Dumbbell Lying Incline Row": {
        name: "Dumbbell Lying Incline Row",
        equipment: "DUMBBELL",
        muscleGroup: "Back",
        weight: 0,
        imagePath: "/Imgs/Dumbbell Lying Incline Row.gif",
    },
    "Dumbbell Lying Floor Skullcrusher": {
        name: "Dumbbell Lying Floor Skullcrusher",
        equipment: "DUMBBELL",
        muscleGroup: "Triceps",
        weight: 12.5,
        imagePath: "/Imgs/Dumbbell Lying Floor Skullcrusher.gif",
    },
    "Dumbbell Lying Skullcrusher": {
        name: "Dumbbell Lying Skullcrusher",
        equipment: "DUMBBELL",
        muscleGroup: "Triceps",
        weight: 9.75,
        imagePath: "/Imgs/Dumbbell Lying Skullcrusher.gif",
    },
    "Dumbbell Lying Straight-Arm Pullover": {
        name: "Dumbbell Lying Straight-Arm Pullover",
        equipment: "DUMBBELL",
        muscleGroup: "Back",
        weight: 12.5,
        imagePath: "/Imgs/Dumbbell Lying Straight-Arm Pullover.gif",
    },
    "Dumbbell Lying Tate Press": {
        name: "Dumbbell Lying Tate Press",
        equipment: "DUMBBELL",
        muscleGroup: "Triceps",
        weight: 0,
        imagePath: "/Imgs/Dumbbell Lying Tate Press.gif",
    },
    "Dumbbell Seated Bicep Curl": {
        name: "Dumbbell Seated Bicep Curl",
        equipment: "DUMBBELL",
        muscleGroup: "Biceps",
        weight: 9.75,
        imagePath: "/Imgs/Dumbbell Seated Bicep Curl.gif",
    },
    "Dumbbell Seated Calf Raise": {
        name: "Dumbbell Seated Calf Raise",
        equipment: "DUMBBELL",
        muscleGroup: "Calves",
        weight: 9,
        imagePath: "/Imgs/Dumbbell Seated Calf Raise.gif",
    },
    "Dumbbell Seated Concentration Curl": {
        name: "Dumbbell Seated Concentration Curl",
        equipment: "DUMBBELL",
        muscleGroup: "Biceps",
        weight: 9.75,
        imagePath: "/Imgs/Dumbbell Seated Concentration Curl.gif",
    },
    "Dumbbell Seated French Press": {
        name: "Dumbbell Seated French Press",
        equipment: "DUMBBELL",
        muscleGroup: "Triceps",
        weight: 12.5,
        imagePath: "/Imgs/Dumbbell Seated French Press.gif",
    },
    "Dumbbell Seated Incline Bicep Curl": {
        name: "Dumbbell Seated Incline Bicep Curl",
        equipment: "DUMBBELL",
        muscleGroup: "Biceps",
        weight: 0,
        imagePath: "/Imgs/Dumbbell Seated Incline Bicep Curl.gif",
    },
    "Dumbbell Seated Shoulder Press": {
        name: "Dumbbell Seated Shoulder Press",
        equipment: "DUMBBELL",
        muscleGroup: "Shoulders",
        weight: 9.75,
        imagePath: "/Imgs/Dumbbell Seated Shoulder Press.gif",
    },
    "Dumbbell Standing Bicep Curl": {
        name: "Dumbbell Standing Bicep Curl",
        equipment: "DUMBBELL",
        muscleGroup: "Biceps",
        weight: 9.75,
        imagePath: "/Imgs/Dumbbell Standing Bicep Curl.gif",
    },
    "Dumbbell Standing Front Raise": {
        name: "Dumbbell Standing Front Raise",
        equipment: "DUMBBELL",
        muscleGroup: "Shoulders",
        weight: 0,
        imagePath: "/Imgs/Dumbbell Standing Front Raise.gif",
    },
    "Dumbbell Standing Goblet Squat": {
        name: "Dumbbell Standing Goblet Squat",
        equipment: "KETTLEBELL",
        muscleGroup: "Quadriceps",
        weight: 0,
        imagePath:
            "https://fitnessprogramer.com/wp-content/uploads/2023/01/Dumbbell-Goblet-Squat.gif",
    },
    "Dumbbell Standing Hammer Curl": {
        name: "Dumbbell Standing Hammer Curl",
        equipment: "DUMBBELL",
        muscleGroup: "Biceps",
        weight: 9.75,
        imagePath: "/Imgs/Dumbbell Standing Hammer Curl.gif",
    },
    "Dumbbell Standing Heel-Elevated Goblet Squat": {
        name: "Dumbbell Standing Heel-Elevated Goblet Squat",
        equipment: "DUMBBELL",
        muscleGroup: "Quadriceps",
        weight: 6,
        imagePath:
            "https://fitnessprogramer.com/wp-content/uploads/2025/07/Heel-Elevated-Goblet-Squat.gif",
    },
    "Dumbbell Standing Lateral Raise": {
        name: "Dumbbell Standing Lateral Raise",
        equipment: "DUMBBELL",
        muscleGroup: "Shoulders",
        weight: 5.5,
        imagePath: "/Imgs/Dumbbell Standing Lateral Raise.gif",
    },
    "Dumbbell Standing Overhead Shoulder Press": {
        name: "Dumbbell Standing Overhead Shoulder Press",
        equipment: "DUMBBELL",
        muscleGroup: "Shoulders",
        weight: 9,
        imagePath: "/Imgs/Dumbbell Standing Overhead Shoulder Press.gif",
    },
    "Dumbbell Standing Overhead Triceps Extension": {
        name: "Dumbbell Standing Overhead Triceps Extension",
        equipment: "DUMBBELL",
        muscleGroup: "Triceps",
        weight: 12,
        imagePath: "/Imgs/Dumbbell Standing Overhead Triceps Extension.gif",
    },
    "Dumbbell Standing Reverse Bicep Curl": {
        name: "Dumbbell Standing Reverse Bicep Curl",
        equipment: "DUMBBELL",
        muscleGroup: "Biceps",
        weight: 9,
        imagePath: "/Imgs/Dumbbell Standing Reverse Bicep Curl.gif",
    },
    "Dumbbell Standing Romanian Deadlift": {
        name: "Dumbbell Standing Romanian Deadlift",
        equipment: "DUMBBELL",
        muscleGroup: "Hamstrings",
        weight: 0,
        imagePath: "/Imgs/Dumbbell Standing Romanian Deadlift.gif",
    },
    "Dumbbell Standing Step-Up": {
        name: "Dumbbell Standing Step-Up",
        equipment: "DUMBBELL",
        muscleGroup: "Quadriceps",
        weight: 9.75,
        imagePath: "/Imgs/Dumbbell Standing Step-Up.gif",
    },
    "Dumbbell Walking Forward Lunge": {
        name: "Dumbbell Walking Forward Lunge",
        equipment: "DUMBBELL",
        muscleGroup: "Quadriceps",
        weight: 5,
        imagePath: "/Imgs/Dumbbell Walking Forward Lunge.gif",
    },
    "Dumbbell Walking Lunge": {
        name: "Dumbbell Walking Lunge",
        equipment: "DUMBBELL",
        muscleGroup: "Quadriceps",
        weight: 0,
        imagePath: "/Imgs/Dumbbell Walking Lunge.gif",
    },
    "Kettlebell Bent-Over Gorilla Row": {
        name: "Kettlebell Bent-Over Gorilla Row",
        equipment: "KETTLEBELL",
        muscleGroup: "Back",
        weight: 0,
        imagePath: "/Imgs/Kettlebell Bent-Over Gorilla Row.gif",
    },
    "Kettlebell Bent-Over Single-Arm Row": {
        name: "Kettlebell Bent-Over Single-Arm Row",
        equipment: "KETTLEBELL",
        muscleGroup: "Back",
        weight: 0,
        imagePath: "/Imgs/Kettlebell Bent-Over Single-Arm Row.gif",
    },
    "Kettlebell Standing Bicep Curl": {
        name: "Kettlebell Standing Bicep Curl",
        equipment: "KETTLEBELL",
        muscleGroup: "Biceps",
        weight: 0,
        imagePath: "/Imgs/Kettlebell Standing Bicep Curl.gif",
    },
    "Kettlebell Standing Deadlift": {
        name: "Kettlebell Standing Deadlift",
        equipment: "KETTLEBELL",
        muscleGroup: "Hamstrings",
        weight: 0,
        imagePath: "/Imgs/Kettlebell Standing Deadlift.gif",
    },
    "Kettlebell Standing Halo": {
        name: "Kettlebell Standing Halo",
        equipment: "KETTLEBELL",
        muscleGroup: "Shoulders",
        weight: 0,
        imagePath: "/Imgs/Kettlebell Standing Halo.gif",
    },
    "Kettlebell Standing Swing": {
        name: "Kettlebell Standing Swing",
        equipment: "KETTLEBELL",
        muscleGroup: "Hamstrings",
        weight: 0,
        imagePath: "/Imgs/Kettlebell Standing Swing.gif",
    },
    "Kettlebell Standing Windmill": {
        name: "Kettlebell Standing Windmill",
        equipment: "KETTLEBELL",
        muscleGroup: "Abs",
        weight: 0,
        imagePath: "/Imgs/Kettlebell Standing Windmill.gif",
    },
    "Lying Reverse Crunch": {
        name: "Lying Reverse Crunch",
        equipment: "BODYWEIGHT",
        muscleGroup: "Abs",
        weight: 0,
        imagePath: "/Imgs/Lying Reverse Crunch.gif",
    },
    "Plyometric Push-Up": {
        name: "Plyometric Push-Up",
        equipment: "BODYWEIGHT",
        muscleGroup: "Chest",
        weight: 0,
        imagePath: "/Imgs/Plyometric Push-Up.gif",
    },
    "Push-Up": {
        name: "Push-Up",
        equipment: "BODYWEIGHT",
        muscleGroup: "Chest",
        weight: 0,
        imagePath: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Push-Up.gif",
    },
    "Reverse Nordic Curl": {
        name: "Reverse Nordic Curl",
        equipment: "BODYWEIGHT",
        muscleGroup: "Quadriceps",
        weight: 0,
        imagePath:
            "https://fitnessprogramer.com/wp-content/uploads/2023/02/Bodyweight-Kneeling-Sissy-Squat.gif",
    },
    "Seated Knee Tuck": {
        name: "Seated Knee Tuck",
        equipment: "BODYWEIGHT",
        muscleGroup: "Abs",
        weight: 0,
        imagePath: "/Imgs/Seated Knee Tuck.gif",
    },
    "Seated Russian Twist": {
        name: "Seated Russian Twist",
        equipment: "BODYWEIGHT",
        muscleGroup: "Abs",
        weight: 0,
        imagePath: "/Imgs/Seated Russian Twist.gif",
    },
    "Standard Plank": {
        name: "Standard Plank",
        equipment: "BODYWEIGHT",
        muscleGroup: "Abs",
        weight: 0,
        imagePath: "/Imgs/Standard Plank.gif",
    },
    "Standing Single-Leg Romanian Deadlift": {
        name: "Standing Single-Leg Romanian Deadlift",
        equipment: "DUMBBELL",
        muscleGroup: "Hamstrings",
        weight: 0,
        imagePath: "/Imgs/Standing Single-Leg Romanian Deadlift.gif",
    },
    "Standing Triceps Extension": {
        name: "Standing Triceps Extension",
        equipment: "DUMBBELL",
        muscleGroup: "Triceps",
        weight: 12.5,
        imagePath: "/Imgs/Standing Triceps Extension.gif",
    },
    "Weighted Lying Flat Bench Crunch": {
        name: "Weighted Lying Flat Bench Crunch",
        equipment: "DUMBBELL",
        muscleGroup: "Abs",
        weight: 6,
        imagePath: "/Imgs/Weighted Lying Flat Bench Crunch.gif",
    },
};
