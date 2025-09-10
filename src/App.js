import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import './App.css';

const API_BASE = 'http://localhost:5000';

function App() {
  const [students, setStudents] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const navigate = useNavigate();

  // Load students from backend when app loads
  useEffect(() => {
    fetch(`${API_BASE}/api/students`)
      .then((res) => res.json())
      .then((data) => setStudents(data.students))
      .catch((err) => console.error('Failed to fetch students:', err));
  }, []);

  const addStudent = (student) => {
    const newStudents = [...students, student];
    setStudents(newStudents);
    fetch(`${API_BASE}/api/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(student),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log('API POST response:', data);
        navigate('/students'); // Go to list after adding
      })
      .catch((err) => console.error(err));
  };

  const updateStudent = (updatedStudent) => {
    const updated = students.map((s, i) =>
      i === editingIndex ? updatedStudent : s
    );
    setStudents(updated);
    fetch(`${API_BASE}/api/students/${editingIndex}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedStudent),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log('API PUT response:', data);
        setEditingIndex(null);
        navigate('/students'); // Return to list
      })
      .catch((err) => console.error(err));
  };

  const deleteStudent = (indexToDelete) => {
    const updated = students.filter((_, i) => i !== indexToDelete);
    setStudents(updated);
    if (editingIndex === indexToDelete) setEditingIndex(null);
    fetch(`${API_BASE}/api/students/${indexToDelete}`, {
      method: 'DELETE',
    })
      .then((res) => res.json())
      .then((data) => console.log('API DELETE response:', data))
      .catch((err) => console.error(err));
  };

  const startEdit = (index) => {
    setEditingIndex(index);
    navigate('/'); // Go to form for editing
  };

  return (
    <div className="container">
      <h1>Student Management System</h1>
      <nav>
        <Link to="/">Add Student</Link> |{' '}
        <Link to="/students">View Students</Link>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <StudentForm
              key={editingIndex ?? 'new'}
              onAddStudent={addStudent}
              onUpdateStudent={updateStudent}
              editingStudent={students[editingIndex]}
              isEditing={editingIndex !== null}
            />
          }
        />
        <Route
          path="/students"
          element={
            students.length > 0 ? (
              <StudentList
                students={students}
                onDelete={deleteStudent}
                onEdit={startEdit}
              />
            ) : (
              <p className="info-text">No students added yet.</p>
            )
          }
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

export default App;
