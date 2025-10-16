import React from 'react';
import './TextArea.css';

const TextArea = ({ label, name, value, onChange, rows = 4, required = false }) => {
  return (
    <div className="textarea-container">
      <label className="textarea-label" htmlFor={name}>{label}</label>
      <textarea
        className="textarea-field"
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        rows={rows}
        required={required}
      />
    </div>
  );
};

export default TextArea;