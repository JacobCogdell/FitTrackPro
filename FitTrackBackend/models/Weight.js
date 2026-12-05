import mongoose from "mongoose";

const weightSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    weight: {
      type: Number,
      required: true,
      min: 0,
    },

    weighInDate: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Weight = mongoose.model(
  "Weight",
  weightSchema
);

export default Weight;