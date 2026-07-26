import dotenv from "dotenv";
import mongoose from "mongoose";
import Education from "../models/Education.js";

dotenv.config();

const educations = [
  // Paste your education objects here

  {
    degree: "Bachelor of Business Administration - BBA",
    institution: "National University, Bangladesh",
    duration: "2025 - Present",
    grade: "Grade: Ongoing",
    description:
      "I am currently pursuing my Bachelor's degree in Business Administration (BBA) from National University, Bangladesh. Through this program, I am developing a comprehensive understanding of business principles, management strategies, and entrepreneurship. My coursework includes subjects such as Marketing, Finance, Human Resource Management, Business Communication, and Strategic Management. This degree is helping me build a strong foundation in both business operations and leadership skills, complementing my technical background in computer science.",
    logo: "https://images.seeklogo.com/logo-png/31/1/national-university-of-bangladesh-logo-png_seeklogo-313681.png",
  },

  {
    degree: "Higher Secondary Certificate - HSC",
    institution: "Omargani M.E.S. College",
    duration: "2021 -2023 P",
    grade: "Grade: A(4.00)",
    description:
      "I have completed my 12th(HSC) form Omargani M.E.S. College in 2023.",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQb1PLQ1cZh5wmrdXoo6l18jTZwzpOs2we1ug&s",
  },
];

const seedEducation = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    await Education.deleteMany();

    await Education.insertMany(educations);

    console.log("Education seeded successfully!");

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedEducation();
