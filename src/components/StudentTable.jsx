import Table from '@mui/material/Table'; // import Table component from MUI
import TableBody from '@mui/material/TableBody'; // import table body
import TableCell from '@mui/material/TableCell'; // import table cell
import TableContainer from '@mui/material/TableContainer'; // container for table
import TableHead from '@mui/material/TableHead'; // table header
import TableRow from '@mui/material/TableRow'; // table row
import Button from '@mui/material/Button'; // button component
import { Paper } from '@mui/material'; // paper component to wrap table
import { useState } from 'react'; // useState hook
import { Editstudent } from './Editstudent'; // import the edit dialog component
import './Main.css';



export const StudentTable = ({ students, setStudents}) => {

  // function to delete a student by id
  const handleDelete = (id) => {
    setStudents(students.filter((s) => s.id !== id)); 
  };

  // state to control opening of the Edit Dialog
  const [open, setOpen] = useState(false)
  // state to keep track of the student being edited
  const [selectedStudent, setSelectedStudent] = useState(null)

  return (
    <>
      {/* table container */}
      <h2>Student Table</h2>
      <TableContainer component={Paper} sx={{ marginTop: 2 }}>
        <Table>
          <TableHead>
            <TableRow sx={{backgroundColor: "#e4dadaff"}}>
              <TableCell sx={{color: "white" , fontSize: "20px"}} className='tc'>Name</TableCell>
              <TableCell sx={{color: "white", fontSize: "20px"}} className='tc'>Age</TableCell>
              <TableCell sx={{color: "white", fontSize: "20px"}} className='tc'>Email</TableCell>
              <TableCell sx={{color: "white", fontSize: "20px"}} className='tc'>Class</TableCell>
              <TableCell sx={{color: "white", fontSize: "20px"}} className='tc'>Actions</TableCell> {/*actions column*/}
            </TableRow>
          </TableHead>

          <TableBody>
            {/* loop through students and create a row for each */}
            {students.map((student) => {
              return(
                <TableRow key={student.id}>
                  <TableCell>{student.FullName}</TableCell>
                  <TableCell>{student.age}</TableCell>
                  <TableCell>{student.email}</TableCell>
                  <TableCell>{student.class}</TableCell>
                  <TableCell id='action'>  
                    
                    {/* Edit button */}
                    <Button  
                      variant="contained" 
                      sx={{ mr: 1 }} 
                      onClick={() => {
                        setSelectedStudent(student); // save the student to edit
                        setOpen(true); // open the edit dialog
                      }}
                    >
                      Edit
                    </Button>

                    {/* Delete button */}
                    <Button 
                      onClick={() => handleDelete(student.id)} 
                      sx={{ backgroundColor: "red" }} 
                      variant="contained"
                    > Delete
                    </Button>
                  </TableCell>
                </TableRow>  
              ) 
            })}
          </TableBody>
        </Table>
      </TableContainer>

      {/* the Edit Dialog component */}
      <Editstudent 
        open={open} 
        onClose={() => setOpen(false)} 
        student={selectedStudent} 
        students={students}
        setStudents={setStudents}
      />
    </>
  )
}
