import { useState } from 'react';
import './App.css';

const initialStudents = [
  { id: 1, mark: 50 },
  { id: 2, mark: 30 },
  { id: 3, mark: 40 },
  { id: 4, mark: 60 },
];

function App() {
  const [students, setStudents] = useState(initialStudents);
  const [idInput, setIdInput] = useState('');
  const [markInput, setMarkInput] = useState('');
  const [editingId, setEditingId] = useState(null);

  const handleIdChange = (e) => setIdInput(e.target.value);
  const handleMarkChange = (e) => setMarkInput(e.target.value);

  // Add student
  const addStudent = () => {
    const id = parseInt(idInput);
    const mark = parseInt(markInput);

    if (!isNaN(id) || !isNaN(mark)) {
        const newStudent=  {id, mark}; // create a new student object
     setStudents(students.concat(newStudent)); //  Add to the array using Concat
     setIdInput(''); // clear inputs
     setMarkInput('');
    }else{
      alert ('please enter a valid ID and New Value')
    }
    

    // check for duplicate id manually
    let exists = false;
    for (let i = 0; i < students.length; i++) {
      if (students[i].id === id) {
        exists = true;
        break;
      }
    }
    if (exists) {
      alert('ID already exists');
      return;
    }
  }
      
  // Edit button clicked, fill inputs
  const startEdit = (student) => {
    setEditingId(student.id);
    setIdInput(student.id.toString());
    setMarkInput(student.mark.toString());
  };

  // Update student 
  const updateStudent = () => {
    const idToUpdate = parseInt(idInput);
    const newMarkValue = parseInt(markInput);

    if (isNaN(idToUpdate) || isNaN(newMarkValue)) {
      alert('please enter a valid ID and New Value');
      return;
    }

    const updatedStudents = students.map((student) => {
      if (student.id === idToUpdate) {
        student.mark = newMarkValue; // direct property change 
      }
      return student;
    });

    setStudents(updatedStudents);
    setEditingId(null);
    setIdInput('');
    setMarkInput('');
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingId(null);
    setIdInput('');
    setMarkInput('');
  };

  // Delete student 
  const deleteStudent = (id) => {
    const updatedStudents = students.filter((student) => student.id !== id);
    setStudents(updatedStudents);

    if (editingId === id) {
      cancelEdit();
    }
  };
  return (
    <div>
      <h2>Student List</h2>
      <ul>
        {students.map((student) => (
          <li key={student.id}>
            Id: {student.id} - mark {student.mark}{' '}
            <button onClick={() => startEdit(student)}>Edit</button>{' '}
            <button onClick={() => deleteStudent(student.id)}>Delete</button>
          </li>
        ))}
      </ul>
      {editingId === null ? (
        <>
          <h3>Add a student's mark with ID</h3>
          <input
            type="number"
            value={idInput}
            onChange={handleIdChange}
            placeholder="Enter a student ID"
          />
          <input
            type="number"
            value={markInput}
            onChange={handleMarkChange}
            placeholder="Enter a new mark"
          />
          <button onClick={addStudent}>Add</button>
        </>
      ) : (
        <>
          <h3>Update a student's mark by ID</h3>
          <input
            type="number"
            value={idInput}
            onChange={handleIdChange}
            placeholder="Enter a student ID"
          />
          <input
            type="number"
            value={markInput}
            onChange={handleMarkChange}
            placeholder="Enter a new mark"
          />
          <button onClick={updateStudent}>Update</button>
          <button onClick={cancelEdit}>Cancel</button>
        </>
      )}
    </div>
  );
}
export default App;