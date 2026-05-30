import React, { createContext, useState, useCallback } from "react";

export const EmployeeContext = createContext();

export const EmployeeProvider = ({ children }) => {
  const [employees, setEmployees] = useState([
    { id: 1, name: "Alice Johnson", department: "HR", available: true },
    { id: 2, name: "Mark Smith", department: "IT", available: false },
    { id: 3, name: "Sophia Brown", department: "Finance", available: true },
    { id: 4, name: "Daniel Lee", department: "IT", available: true },
  ]);

  const toggleAvailability = useCallback((id) => {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === id ? { ...emp, available: !emp.available } : emp
      )
    );
  }, []);

  const addEmployee = useCallback((employee) => {
    setEmployees((prev) => [...prev, { ...employee, id: Date.now() }]);
  }, []);

  return (
    <EmployeeContext.Provider
      value={{ employees, toggleAvailability, addEmployee }}
    >
      {children}
    </EmployeeContext.Provider>
  );
};
