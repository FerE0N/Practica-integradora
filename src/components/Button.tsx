"use client";

import React, { useState } from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
}

export const Button: React.FC<ButtonProps> = ({ label, ...props }) => {
  const [isClicked, setIsClicked] = useState<boolean>(false);

  return (
    <button
      {...props}
      onClick={(e) => {
        setIsClicked((prev) => !prev);
        if (props.onClick) {
          props.onClick(e);
        }
      }}
      className={`px-6 py-2.5 rounded-xl font-semibold text-white shadow-md transition-all duration-300 ${
        isClicked ? "bg-emerald-600" : "bg-blue-600"
      }`}
      data-testid="color-toggle-button"
    >
      {label}
    </button>
  );
};
