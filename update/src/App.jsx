import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const initialStudents=[
  {id:1, mark:50},
  {id:2, mark:30},
  {id:3, mark:40},
  {id:4, mark:60},
]

function App() {
  const [students, setStudents] = useState(initialStudents)
  const [inputId, setInputId]=useState('')
  const [newMark, setNewMark]=useState('')

const handleIdChange=(e)=> setInputId(e.target.value)
const handleMarkChange=(e)=> setNewMark(e.target.value)

const updateStudentMark =()=>{
  const idToUpdate=parseInt(inputId);
  const markValue=parseInt(newMark);

  if(!isNaN(idToUpdate) && !isNaN(markValue)){
     const updatedStudents= students.map((student)=>{
      if (student.id === idToUpdate){
        student.mark=markValue;
      }
      return student;
     });
     setStudents(updatedStudents);
     setInputId();
     setNewMark();
    }else{
      alert ('please enter a valid ID and New Value')
    }
};

  return (
    
      <div>
         <h2>Students list</h2>
         <ul>
          {students.map((student)=>(
            <li key={student.id}>Id:{student.id} - mark {student.mark}</li>
          ))}
         </ul>
         <h3>Update a student's mark by ID</h3>
         <input
          type='number'
          value={inputId}
          onChange={handleIdChange}
          placeholder='Enter astudent ID'
         />
         <input
           type='number'
           value={newMark}
           onChange={handleMarkChange}
           placeholder='Enter a new mark'
         />
         <button onClick={updateStudentMark}>update</button>
      </div>
        
  )
}

export default App
