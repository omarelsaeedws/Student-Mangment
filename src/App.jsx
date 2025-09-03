import { useEffect, useState } from 'react'  // import React hooks
import { StudentTable } from './components/StudentTable'  // import table component
import { AddStudents } from './components/Addstudents'    // import form component
import { data } from './utils/data'                        // import default data

export const App = () => {
  // get saved data from localStorage or use default data
  const savedData = JSON.parse(localStorage.getItem("student")) || data;
  
  // create state for students
  const [students, setStudents] = useState(savedData)
  
  // every time students change, save them to localStorage
  useEffect(() => {
    localStorage.setItem("student", JSON.stringify(students))
  }, [students])

  return (
    <>
      {/* render the table, pass students and setStudents as props */}
      <StudentTable students={students} setStudents={setStudents} />
      
      {/* render the form to add new students */}
      <AddStudents setStudents={setStudents} students={students} />
    </>
  )
}
