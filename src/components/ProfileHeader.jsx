import React from "react";
import "@/styles/profile-header.css";

const ProfileHeader = ({
  selectedCategory,
  onCategoryChange,
  searchTerm,
  onSearchChange,
}) => {
  const categories = [
    { name: "All", icon: null }, // All은 아이콘이 없도록 설정
    { name: "Planner", icon: "/assets/planner-icon.svg" },
    { name: "Designer", icon: "/assets/designer-icon.svg" },
    { name: "Programmer", icon: "/assets/programmer-icon.svg" },
  ];

  return (
    <div className="profile-header">
      <div className="categories">
        {categories.map((category) => (
          <span
            key={category.name}
            className={`category ${selectedCategory === category.name ? "active" : ""}`}
            onClick={() => onCategoryChange(category.name)}
          >
            {category.name}
            {selectedCategory === category.name && category.icon && (
              <img
                src={category.icon}
                alt={`${category.name} icon`}
                className="category-icon"
              />
            )}
          </span>
        ))}
      </div>
      <div className="search">
        <input
          type="text"
          placeholder="Search"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <button className="search-btn-students">
          <img src="/assets/search.svg" alt="Search" />
        </button>
      </div>
    </div>
  );
};

export default ProfileHeader;
