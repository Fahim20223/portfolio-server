import Education from "../models/Education.js";

export const getEducations = async (req, res) => {
  try {
    const educations = await Education.find();

    res.status(200).json(educations);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
