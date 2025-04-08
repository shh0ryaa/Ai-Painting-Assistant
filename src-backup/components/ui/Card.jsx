import React from "react";

const Card = ({ color }) => {
  return (
    <div
      className="w-20 h-20 rounded shadow-lg"
      style={{ backgroundColor: `rgb(${color.join(",")})` }}
    ></div>
  );
};

export default Card;
