import mongoose from "mongoose";

const goalSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    workoutGoal: {
      type: Number,
      default: 0,
      min: 0,
    },

    mealGoal: {
      type: Number,
      default: 0,
      min: 0,
    },

    calorieGoal: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Goal = mongoose.model(
  "Goal",
  goalSchema
);

export default Goal;