// components/LearningButton.js
import React from "react";
import { FaGraduationCap } from "react-icons/fa"; // Learning icon

const LearningButton = () => {
  return (
    <a
      href="https://www.thebotacademy.com"
      target="_blank"
      rel="noopener noreferrer"
      className="btn_learning_pulse"
    >
      <FaGraduationCap />
    </a>
  );
};

export default LearningButton;
