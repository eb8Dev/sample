import React, { useState, useEffect } from 'react';

function StudentForm({ onAddStudent, onUpdateStudent, editingStudent, isEditing }) {
  const [name, setName] = useState('');
  const [grade, setGrade] = useState('');

  useEffect(() => {
    if (isEditing && editingStudent) {
      setName(editingStudent.name);
      setGrade(editingStudent.grade);
    } else {
      setName('');
      setGrade('');
    }
  }, [editingStudent, isEditing]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !grade) return;

    const student = { name, grade };

    if (isEditing) {
      onUpdateStudent(student);
    } else {
      onAddStudent(student);
    }

    setName('');
    setGrade('');
  };

  return (
    <form onSubmit={handleSubmit} className="student-form">
      <input
        type="text"
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Grade"
        value={grade}
        onChange={(e) => setGrade(e.target.value)}
      />
      <button type="submit">{isEditing ? 'Update' : 'Add'} Student</button>
    </form>
  );
}

export default StudentForm;
