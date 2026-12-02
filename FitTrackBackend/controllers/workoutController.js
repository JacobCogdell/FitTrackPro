import Workout from "../models/Workout.js";

export const createWorkout = async (req, res) => {
  try {
    const {
      userId,
      exerciseType,
      duration,
      workoutDate,
    } = req.body;

    if (
      !userId ||
      !exerciseType ||
      !duration ||
      !workoutDate
    ) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const workout = await Workout.create({
      userId,
      exerciseType,
      duration,
      workoutDate,
    });

    res.status(201).json(workout);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getWorkouts = async (req, res) => {
  try {
    const { userId } = req.params;

    const workouts = await Workout.find({
      userId,
    });

    res.status(200).json(workouts);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};