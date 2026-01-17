import React, { useState } from "react";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeList from "../components/EmployeeList";

const Home = () => {
  const [employees, setEmployees] = useState([]);
  const [editEmployee, setEditEmployee] = useState(null);

  const addEmployee = (employee) => {
    if (editEmployee) {
      setEmployees(
        employees.map((emp) =>
          emp.id === employee.id ? employee : emp
        )
      );
      setEditEmployee(null);
    } else {
      setEmployees([...employees, employee]);
    }
  };

  const deleteEmployee = (id) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
  };

  const editEmp = (employee) => {
    setEditEmployee(employee);
  };

  return (
    <div className="container">
      <EmployeeForm addEmployee={addEmployee} editEmployee={editEmployee} />
      <EmployeeList
        employees={employees}
        deleteEmployee={deleteEmployee}
        editEmp={editEmp}
      />
    </div>
  );
};

export default Home;
