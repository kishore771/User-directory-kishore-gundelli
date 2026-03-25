import React from "react";
import "./SortControls.css";

const SortControls = ({ setSortConfig }) => {

  const handleChange = (e) => {
    const value = e.target.value;

    if (value === "") {
      setSortConfig({ key: "", direction: "" });
      return;
    }

    const [key, direction] = value.split("-");
    setSortConfig({ key, direction });
  };

  return (
    <div className="controls-container" >
      <select onChange={handleChange} className="sort-dropdown">
        <option value="">-- Sort By --</option>
        <option value="name-asc">Name (A → Z)</option>
        <option value="name-desc">Name (Z → A)</option>
        <option value="company-asc">Company (A → Z)</option>
        <option value="company-desc">Company (Z → A)</option>
      </select>
    </div>
  );
};

export default SortControls;