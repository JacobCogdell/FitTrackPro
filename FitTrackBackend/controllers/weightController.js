import Weight from "../models/Weight.js";

export const createWeight = async (req, res) => {
  try {
    const {
      userId,
      weight,
      weighInDate,
    } = req.body;

    if (
      !userId ||
      weight === undefined ||
      !weighInDate
    ) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const newWeight = await Weight.create({
      userId,
      weight,
      weighInDate,
    });

    res.status(201).json(newWeight);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getWeights = async (req, res) => {
  try {
    const { userId } = req.params;

    const weights = await Weight.find({
      userId,
    }).sort({
      weighInDate: 1,
    });

    res.status(200).json(weights);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};