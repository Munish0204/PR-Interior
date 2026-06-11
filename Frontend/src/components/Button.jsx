import React from 'react';

const Button = ({
  text,
  onClick,
  variant = 'primary',
  cursor = 'pointer',
  ...props
}) => {

  const variantClasses = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white',
    secondary: 'bg-gray-600 hover:bg-gray-700 text-white',
    success: 'bg-green-600 hover:bg-green-700 text-white',
    danger: 'bg-red-600 hover:bg-red-700 text-white',
  };

  const cursorClasses = {
    pointer: 'cursor-pointer',
    wait: 'cursor-wait',
    notAllowed: 'cursor-not-allowed',
    crosshair: 'cursor-crosshair',
    help: 'cursor-help',
    move: 'cursor-move',
    text: 'cursor-text',
    progress: 'cursor-progress',
    grab: 'cursor-grab',
  };

  return (
    <button
      className={`
        px-4 py-2 rounded-lg font-medium transition-all duration-300
        hover:scale-105 active:scale-95
        ${variantClasses[variant] || variantClasses.primary}
        ${cursorClasses[cursor] || cursorClasses.pointer}
      `}
      onClick={onClick}
      {...props}
    >
      {text}
    </button>
  );
};

export default Button;