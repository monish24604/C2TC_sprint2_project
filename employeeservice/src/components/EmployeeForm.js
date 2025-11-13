import React, { useEffect, useState } from "react";
import api from "../api";

const EmployeeForm = ({ fetchEmployees, editEmployee, setEditEmployee }) => {
  
  const [employeeId, setEmployeeId] = useState("");
  const [name, setName] = useState("");
  const [position, setPosition] = useState("");
  const [salary, setSalary] = useState("");
  const [department, setDepartment] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [dateOfJoining, setDateOfJoining] = useState("");
  const [experience, setExperience] = useState("");
  const [address, setAddress] = useState("");

  // When editing an employee
  useEffect(() => {
    if (editEmployee) {
      setEmployeeId(editEmployee.employeeId);
      setName(editEmployee.name);
      setPosition(editEmployee.position);
      setSalary(editEmployee.salary);
      setDepartment(editEmployee.department);
      setEmail(editEmployee.email);
      setPhoneNumber(editEmployee.phoneNumber);
      setDateOfJoining(editEmployee.dateOfJoining);
      setExperience(editEmployee.experience);
      setAddress(editEmployee.address);
    } else {
      setEmployeeId("");
      setName("");
      setPosition("");
      setSalary("");
      setDepartment("");
      setEmail("");
      setPhoneNumber("");
      setDateOfJoining("");
      setExperience("");
      setAddress("");
    }
  }, [editEmployee]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const employee = {
      employeeId,
      name,
      position,
      salary,
      department,
      email,
      phoneNumber,
      dateOfJoining,
      experience,
      address,
    };

    try {
      if (editEmployee) {
        await api.put(`/${employeeId}`, employee);
      } else {
        await api.post("",employee);
      }

      fetchEmployees();
      setEditEmployee(null);

      // Reset form fields
      setEmployeeId("");
      setName("");
      setPosition("");
      setSalary("");
      setDepartment("");
      setEmail("");
      setPhoneNumber("");
      setDateOfJoining("");
      setExperience("");
      setAddress("");
    } catch (error) {
      console.error("Error while saving employee:", error);
    }
  };

  return (
    <div className="form-container">
      <h2>{editEmployee ? "Edit Employee" : "Add Employee"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          value={employeeId}
          onChange={(e) => setEmployeeId(e.target.value)}
          placeholder="Employee ID"
          required
          disabled={!!editEmployee}
        />
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Employee Name"
          required
        />
        <input
          type="text"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          placeholder="Position"
          required
        />
        <input
          type="number"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
          placeholder="Salary"
          required
        />
        <input
          type="text"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          placeholder="Department"
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
        />
        <input
          type="text"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          placeholder="Phone Number"
        />
        <input
          type="date"
          value={dateOfJoining}
          onChange={(e) => setDateOfJoining(e.target.value)}
          placeholder="Date of Joining"
        />
        <input
          type="number"
          step="0.1"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          placeholder="Experience (in years)"
        />
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Address"
        />
        <button type="submit">
          {editEmployee ? "Update Employee" : "Add Employee"}
        </button>
      </form>
    </div>
  );
};

export default EmployeeForm;
