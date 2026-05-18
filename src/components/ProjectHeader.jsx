import React from "react";
import "@/styles/project-header.css";

const ProjectHeader = ({
  selectedCategory,
  onCategoryChange,
  isChecked,
  onCheckboxChange,
}) => {
  const categories = [
    "ALL",
    "DIGITAL MEDIA",
    "NEW MEDIA",
    "MOVING IMAGE",
    "4 GRADE",
  ];

  return (
    <div className="project-header">
      <ul>
        {categories.map((category) => (
          <li
            key={category}
            className={selectedCategory === category ? "active" : ""}
            onClick={() => onCategoryChange(category)}
            style={{ cursor: "pointer" }}
          >
            {category}
          </li>
        ))}
      </ul>
      <div className="project-check">
        <input
          type="checkbox"
          id="agree-chk"
          checked={isChecked}
          onChange={onCheckboxChange}
        />
        <label htmlFor="agree-chk">
          <span>HORIZON</span>
        </label>
      </div>
    </div>
  );
};

export default ProjectHeader;
