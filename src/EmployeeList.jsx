import EmployeeCard from "./EmployeeCard";

const EmployeeList = ({ employees, toggleAvailability }) => {
  if (employees.length === 0) {
    return <p className="no-data">No employees found.</p>;
  }

  return (
    <div className="employee-grid">
      {employees.map((employee) => (
        <EmployeeCard
          key={employee.id}
          employee={employee}
          toggleAvailability={toggleAvailability}
        />
      ))}
    </div>
  );
};

export default EmployeeList;
