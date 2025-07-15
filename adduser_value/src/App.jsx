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
  const [newId, setNewId]=useState('')
  const [newMark, setNewMark]=useState('')

  
  const handleIdChange=(e)=> setNewId(e.target.value)
  const handleMarkChange=(e)=> setNewMark(e.target.value)
 
  const addStudent =()=>{
  const id=parseInt(newId);
  const mark=parseInt(newMark);

  //validate inputs
  if(!isNaN(id) && !isNaN(mark)){
     const newStudent=  {id, mark}; // create a new student object
     setStudents(students.concat(newStudent)); //  Add to the array using Concat
     setNewId(''); // clear inputs
     setNewMark('');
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
         <h3>Add a student's mark with ID </h3>
         <input
          type='number'
          value={newId}
          onChange={handleIdChange}
          placeholder='Enter a student ID'
         />
         <input
           type='number'
           value={newMark}
           onChange={handleMarkChange}
           placeholder='Enter a new mark'
         />
         <button onClick={addStudent}>Add</button>
      </div>  
  )
}
export default App;