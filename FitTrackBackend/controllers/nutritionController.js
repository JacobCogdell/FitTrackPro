import Nutrition from "../models/Nutrition.js";

export const createNutrition = async (req, res) => {
  try {
    const {
      userId,
      mealName,
      mealDateTime,
      calories,
      protein,
      carbohydrates,
      fats,
    } = req.body;

    if (
      !userId ||
      !mealName ||
      !mealDateTime ||
      calories === undefined ||
      protein === undefined ||
      carbohydrates === undefined ||
      fats === undefined
    ) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const nutrition = await Nutrition.create({
      userId,
      mealName,
      mealDateTime,
      calories,
      protein,
      carbohydrates,
      fats,
    });

    res.status(201).json(nutrition);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getNutrition = async (req, res) => {
  try {
    const { userId } = req.params;

    const nutritionEntries =
      await Nutrition.find({ userId });

    res.status(200).json(nutritionEntries);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};