import React from 'react';
import Student from './Student';

function StudentList({ students, onDelete, onEdit }) {
  return (
    <div className="student-list">
      <h2>Student List</h2>
      {students.map((student, index) => (
        <Student
          key={index}
          name={student.name}
          grade={student.grade}
          onDelete={() => onDelete(index)}
          onEdit={() => onEdit(index)}
        />
      ))}
    </div>
  );
}

export default StudentList;
