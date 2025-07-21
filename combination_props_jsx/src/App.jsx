import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Top from './Top'

function Student(props) {
  return(
    <div>
       <Top />
       <h4>Hi, My name is {props.name} and this is my First Website. I'm interested in:</h4>
       <ul>
        <li>Web design</li>
        <li>Coding</li>
        <li>Digital Art</li>
       </ul>
    </div>
  )
}
export default Student;
