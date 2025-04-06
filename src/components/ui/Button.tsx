import React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
};

const Button = ({ children, className = "", ...props }: ButtonProps) => {
  return (
    <button
      {...props}
      className={`text-gray-900 bg-gradient-to-r from-teal-200 to-lime-200 hover:bg-gradient-to-l hover:from-teal-200 hover:to-lime-200 
        focus:ring-4 focus:outline-none focus:ring-lime-200 dark:focus:ring-teal-500 font-medium rounded-lg 
        text-sm px-5 py-2.5 text-center me-2 mb-2 transition-all duration-300 ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
