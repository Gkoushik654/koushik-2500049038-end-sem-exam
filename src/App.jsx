import React from 'react';

// Functional Component
function Student(props) {
  return (
    <div>
      <h2>Student Details</h2>
      <p>Student Name: {props.name}</p>
      <p>Student Course: {props.course}</p>
      <p>Faculty Name: {props.faculty}</p>
    </div>
  );
}

// Main Component
function App() {
  return (
    <div>
      <h1>Student Information</h1>

      <Student
        name="Tarun"
        course="Full Stack Web Development"
        faculty="Tagore sir"
      />
    </div>
  );
}

export default App;