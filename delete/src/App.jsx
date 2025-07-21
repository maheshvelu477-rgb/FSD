import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const initialStudents =[
  {id:1,mark: 20},
  {id:2,mark: 50},
  {id:3,mark: 30},
  {id:4,mark: 23},
  {id:5,mark: 15},
  {id:6,mark: 60}
]

function App() {
  // state to hold the student data
  const [students,setStudents]=useState(initialStudents);

  // function to delete the students
  const deleteStudent=(id)=>{ 
    const updatedStudents=students.filter((student) =>student.id !==id);
    setStudents (updatedStudents);
  };
  return (
      <div>
        <h2>Student List</h2>
        <ul>
          {students.map((student)=>(
            <li key={student.id}> 
            Mark: {student.mark}
            <button onClick={()=>deleteStudent(student.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
  )
}
export default App;