import React, { useState, useEffect } from "react";

const EmployeeForm = ({ addEmployee, editEmployee }) => {
  const [employee, setEmployee] = useState({
    id: "",
    name: "",
    department: "",
    salary: "",
  });

  useEffect(() => {
    if (editEmployee) {
      setEmployee(editEmployee);
    }
  }, [editEmployee]);

  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!employee.name || !employee.department || !employee.salary) return;

    addEmployee({
      ...employee,
      id: employee.id || Date.now(),
    });

    setEmployee({ id: "", name: "", department: "", salary: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        name="name"
        placeholder="Employee Name"
        value={employee.name}
        onChange={handleChange}
      />
      <input
        name="department"
        placeholder="Department"
        value={employee.department}
        onChange={handleChange}
      />
      <input
        name="salary"
        placeholder="Salary"
        value={employee.salary}
        onChange={handleChange}
      />
      <button type="submit">
        {editEmployee ? "Update" : "Add"} Employee
      </button>
    </form>
  );
};

export default EmployeeForm;
