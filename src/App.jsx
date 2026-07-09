import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import Navbar from './components/Navbar'
import Home from './components/Home'
import AddStudent from './components/AddStudent'
import ViewStudents from './components/ViewStudents'
import {Route, Routes } from 'react-router-dom'



function App() {
  const [count, setCount] = useState(0)
  const [students , setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);

  return (
    <>
   <h2> Student Management System </h2> 

   <Navbar/>

   <Routes>
        <Route path='/' element= {<Home/>}/>

        <Route path='/add' element= {<AddStudent students={students}
                    setStudents={setStudents}
                    editStudent={editStudent}
                    setEditStudent={setEditStudent}
                    />
        }/>
        
        <Route path='/view' element= {<ViewStudents
                    students={students}
                    setStudents={setStudents}

                    setEditStudent={setEditStudent}
        />}/>

   </Routes>
   </>
  )
}

export default App