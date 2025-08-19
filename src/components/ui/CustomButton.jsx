import React from "react";
import { BsFillArrowRightCircleFill } from "react-icons/bs";

const CustomButton = ({
  onClick,
  name = "Click Me",
  disabled = false,
  type = "button",
  className = "",
  size = "medium",
}) => {
  // Tailwind base styles
  const sizeClasses = {
    small: "px-4 py-1.5 text-sm ",
    medium: "px-5 py-2 text-base ", 
    large: "px-6 py-2.5 text-lg",
  };
  

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        inline-flex items-center justify-center gap-2
        text-[#6b4c36] bg-white border-2 border-[#6b4c36]
        hover:translate-x-[1px] transition-all duration-300 ease-in-out
        disabled:opacity-50 disabled:cursor-not-allowed
        focus:outline-none focus:ring-2 focus:ring-[#6b4c36]/50 focus:ring-offset-2
        group
        ${sizeClasses[size]}
        ${className}
      `}
    >
      <span>{name}</span>
      <BsFillArrowRightCircleFill
  size={size === "small" ? 18 : size === "large" ? 24 : 20} 
  className="transition-transform duration-300 group-hover:translate-x-1"
/>

    </button>
  );
};

export default CustomButton;
