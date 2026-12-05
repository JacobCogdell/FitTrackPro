import Goal from "../models/Goal.js";

export const getGoal = async (req, res) => {
  try {
    const { userId } = req.params;

    const goal = await Goal.findOne({ userId });

    res.status(200).json(goal);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const saveGoal = async (req, res) => {
  try {
    const {
      userId,
      workoutGoal,
      mealGoal,
      calorieGoal,
    } = req.body;

    const goal = await Goal.findOneAndUpdate(
      { userId },
      {
        workoutGoal,
        mealGoal,
        calorieGoal,
      },
      {
        new: true,
        upsert: true,
      }
    );

    res.status(200).json(goal);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};