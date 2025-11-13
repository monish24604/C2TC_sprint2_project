import React, { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "logesh", course: "AI & ML", score: 95 },
    { id: 2, name: "monish", course: "Data Science", score: 89 },
    { id: 3, name: "Priya", course: "Web Dev", score: 92 },
  ]);

  const [newName, setNewName] = useState("");
  const [newCourse, setNewCourse] = useState("");
  const [newScore, setNewScore] = useState("");

  const addStudent = () => {
    if (!newName || !newCourse || !newScore) return;
    const newStudent = {
      id: students.length + 1,
      name: newName,
      course: newCourse,
      score: parseInt(newScore),
    };
    setStudents([...students, newStudent]);
    setNewName("");
    setNewCourse("");
    setNewScore("");
  };

  return (
    <div className="App">
      <h1>🎓 C2TC Sprint 2 - Student Dashboard</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Enter Name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter Course"
          value={newCourse}
          onChange={(e) => setNewCourse(e.target.value)}
        />
        <input
          type="number"
          placeholder="Enter Score"
          value={newScore}
          onChange={(e) => setNewScore(e.target.value)}
        />
        <button onClick={addStudent}>Add Student</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Course</th>
            <th>Score</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.course}</td>
              <td>{s.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
