import React, { useState } from 'react';

interface SwitchProps {
  id?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  className?: string;
}

export const Switch: React.FC<SwitchProps> = ({ checked = false, onChange, className }) => {
  const [isChecked, setIsChecked] = useState(checked);

  const handleToggle = () => {
    const newValue = !isChecked;
    setIsChecked(newValue);
    onChange?.(newValue);
  };

  return (
    <button
      onClick={handleToggle}
      className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-200 ${
        isChecked ? 'bg-green-500' : 'bg-gray-300'
      } ${className || ''}`}
    >
      <div
        className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-200 ${
          isChecked ? 'translate-x-6' : ''
        }`}
      />
    </button>
  );
};