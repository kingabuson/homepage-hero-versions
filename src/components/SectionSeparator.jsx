import React from 'react';

const SectionSeparator = ({ number, label }) => {
  return (
    <div className="nav-separator">
      <div className="nav-separator__line" />
      <span className="nav-separator__label">
        VERSION {number} — {label}
      </span>
      <div className="nav-separator__line" />
    </div>
  );
};

export default SectionSeparator;
