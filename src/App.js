import React, { useState } from 'react';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import './App.css';
function App() {
  const [students, setStudents] = useState([]);
  const [showList, setShowList] = useState(true);
  const [editingIndex, setEditingIndex] = useState(null);

  const addStudent = (student) => {
    setStudents([...students, student]);
  };

  const updateStudent = (updatedStudent) => {
    const updatedStudents = students.map((s, index) =>
      index === editingIndex ? updatedStudent : s
    );
    setStudents(updatedStudents);
    setEditingIndex(null);
  };

  const deleteStudent = (indexToDelete) => {
    const updatedStudents = students.filter((_, index) => index !== indexToDelete);
    setStudents(updatedStudents);
    if (editingIndex === indexToDelete) {
      setEditingIndex(null);
    }
  };

  const startEdit = (index) => {
    setEditingIndex(index);
  };

  return (
    <div className="container">
      <h1>Student Management System</h1>

      <StudentForm
        onAddStudent={addStudent}
        onUpdateStudent={updateStudent}
        editingStudent={students[editingIndex]}
        isEditing={editingIndex !== null}
      />

      <button onClick={() => setShowList(!showList)}>
        {showList ? 'Hide' : 'Show'} Students
      </button>

      {showList && (
        students.length > 0 ? (
          <StudentList
            students={students}
            onDelete={deleteStudent}
            onEdit={startEdit}
          />
        ) : (
          <p className="info-text">No students added yet.</p>
        )
      )}
    </div>
  );
}

export default App;
