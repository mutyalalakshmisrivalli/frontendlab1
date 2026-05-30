import React from "react";

const EmployeeCard = React.memo(({ employee, toggleAvailability }) => {
  const { name, department, available } = employee;

  return (
    <div className="card">
      <h2>{name}</h2>
      <p>
        <strong>Department:</strong> {department}
      </p>

      {/* Conditional Rendering */}
      <p className={available ? "available" : "unavailable"}>
        {available ? "Available" : "Unavailable"}
      </p>

      <button
        className="toggle-btn"
        onClick={() => toggleAvailability(employee.id)}
      >
        Toggle Availability
      </button>
    </div>
  );
});

export default EmployeeCard;
