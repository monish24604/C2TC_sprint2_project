import React from "react";
import api from "../api";

const EmployeeList = ({ employees, fetchEmployees, setEditEmployee }) => {
  const handleDelete = async (employeeId) => {
    try {
      await api.delete(`/${employeeId}`);
      fetchEmployees();
    } catch (error) {
      console.error("Error while deleting employee: ", error);
    }
  };

  return (
    <div className="employee-list-container">
      <h2>Employee Records</h2>
      {employees.length === 0 ? (
        <p className="no-data">No employees available!</p>
      ) : (
        <div className="employee-grid">
          {employees.map((employee) => (
            <div key={employee.employeeId} className="employee-card">
              <div className="employee-details">
                <h3>{employee.name}</h3>
                <p>
                  <strong>ID:</strong> {employee.employeeId}
                </p>
                <p>
                  <strong>Position:</strong> {employee.position}
                </p>
                <p>
                  <strong>Department:</strong> {employee.department}
                </p>
                <p>
                  <strong>Email:</strong> {employee.email}
                </p>
                <p>
                  <strong>Phone:</strong> {employee.phoneNumber}
                </p>
                <p>
                  <strong>Salary:</strong> ₹{employee.salary}
                </p>
                <p>
                  <strong>Date of Joining:</strong> {employee.dateOfJoining}
                </p>
                <p>
                  <strong>Experience:</strong> {employee.experience} years
                </p>
                <p>
                  <strong>Address:</strong> {employee.address}
                </p>
              </div>
              <div className="card-buttons">
                <button
                  className="edit-btn"
                  onClick={() => setEditEmployee(employee)}
                >
                  Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(employee.employeeId)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EmployeeList;
