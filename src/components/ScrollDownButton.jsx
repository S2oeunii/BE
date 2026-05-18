import React from "react";
import scrollDown from "/assets/scrolldown.svg";
import "@/styles/ScrollDownButton.css";

const ScrollDownButton = ({ onClick }) => {
  return (
    <div className="scrolldown-btn" onClick={onClick}>
      <p>Scroll Down</p>
      <img src={scrollDown} alt="Scroll Down" />
    </div>
  );
};

export default ScrollDownButton;
