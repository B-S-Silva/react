import React from 'react';
import './RadioButton.css';

const RadioButton = ({ label, name, options, value, onChange, required = false }) => {
  return (
    <div className="radio-container">
      <p className="radio-group-label">{label}</p>
      <div className="radio-options">
        {options.map((option) => (
          <div key={option.value} className="radio-option">
            <input
              type="radio"
              id={`${name}-${option.value}`}
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={onChange}
              required={required}
            />
            <label htmlFor={`${name}-${option.value}`}>{option.label}</label>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RadioButton;