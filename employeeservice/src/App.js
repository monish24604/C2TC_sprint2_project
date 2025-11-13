import React, { useEffect, useState } from "react";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import "./App.css";
import api from "./api";

const App = () => {
  const [employees, setEmployees] = useState([]);
  const [editEmployee, setEditEmployee] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await api.get("");
      const data = res.data;
      setEmployees(data);
    } catch (error) {
      console.error("Error while fetching employees: ", error);
    }
  };

  // Toggle dark mode
  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle("dark-mode", !darkMode);
  };

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <h1>Employee Management System</h1>
        <button className="theme-toggle" onClick={toggleTheme}>
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </header>

      <div className={`main-container ${darkMode ? "dark" : ""}`}>
        <EmployeeForm
          fetchEmployees={fetchEmployees}
          editEmployee={editEmployee}
          setEditEmployee={setEditEmployee}
        />

        <EmployeeList
          employees={employees}
          fetchEmployees={fetchEmployees}
          setEditEmployee={setEditEmployee}
        />
      </div>
    </div>
  );
};

export default App;
