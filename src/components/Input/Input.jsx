import React from 'react';
import './Input.css';

const Input = ({ label, type = 'text', name, value, onChange, required = false }) => {
  return (
    <div className="input-container">
      <label className="input-label" htmlFor={name}>{label}</label>
      <input
        className="input-field"
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
      />
    </div>
  );
};

export default Input;