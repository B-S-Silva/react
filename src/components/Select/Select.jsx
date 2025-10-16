import React from 'react';
import './Select.css';

const Select = ({ label, name, options, value, onChange, required = false }) => {
  return (
    <div className="select-container">
      <label className="select-label" htmlFor={name}>{label}</label>
      <select
        className="select-field"
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
      >
        <option value="">Selecione uma opção</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Select;