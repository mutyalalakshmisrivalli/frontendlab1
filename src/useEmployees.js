import { useContext } from "react";
import { EmployeeContext } from "EmployeeContext";

export const useEmployees = () => {
  return useContext(EmployeeContext);
};

