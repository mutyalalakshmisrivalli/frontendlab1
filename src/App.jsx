import { useState, useMemo, useCallback } from "react";
import EmployeeList from "./EmployeeList";
import FilterPanel from "./FilterPanel";

function App() {
  const [employees, setEmployees] = useState([
    { id: 1, name: "Alice Johnson", department: "HR", available: true },
    { id: 2, name: "Michael Brown", department: "IT", available: false },
    { id: 3, name: "Sophia Williams", department: "Finance", available: true },
    { id: 4, name: "David Miller", department: "Marketing", available: true },
  ]);

  const [filter, setFilter] = useState("ALL");

  // Toggle availability
  const toggleAvailability = useCallback((id) => {
    setEmployees((prevEmployees) =>
      prevEmployees.map((emp) =>
        emp.id === id ? { ...emp, available: !emp.available } : emp
      )
    );
  }, []);

  // Filter employees (Optimized with useMemo)
  const filteredEmployees = useMemo(() => {
    if (filter === "AVAILABLE") {
      return employees.filter((emp) => emp.available);
    }
    if (filter === "UNAVAILABLE") {
      return employees.filter((emp) => !emp.available);
    }
    return employees;
  }, [employees, filter]);

  return (
    <div className="container">
      <h1 className="title">Employee Information Viewer</h1>

      <FilterPanel setFilter={setFilter} />

      <EmployeeList
        employees={filteredEmployees}
        toggleAvailability={toggleAvailability}
      />
    </div>
  );
}

export default App;
