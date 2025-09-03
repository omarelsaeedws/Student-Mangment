import { TextField, Paper, Button } from "@mui/material" // import MUI components for input, button, and paper container
import { useState } from "react" // import useState hook
import { v4 as uuidv4 } from "uuid"; // import uuid to generate unique ids for each student
import './Main.css';
export const AddStudents = ({students, setStudents}) => {

    // state to store form input values
    const [formData, setFormData] = useState({
        id: uuidv4(), // unique id for each student
        FullName: "",  // student name
        age: "",       // student age
        email: "",     // student email
        class: ""      // student class
    })

    // function to update formData when typing in input fields
    const handleChange = (e) => {
        setFormData({
            ...formData, // keep other fields as they are
            [e.target.name]: e.target.value // update the field that changed
        })
    }

    // function to add new student
    const handleSubmit = () => {
        setStudents([...students, formData]) // add the new student to students array
        // reset the form after adding
        setFormData({
            id: uuidv4(), 
            FullName: "",
            age: "",
            email: "",
            class: ""
        })
    }

    return (
        <>
            <h2>Student Form</h2>
            {/* form container */}
            <Paper sx={{ padding: 3, marginTop: 2, display: "flex", flexDirection: "column", gap: 2 }}>
                {/* input fields */}
                <TextField label="Full Name" name="FullName" value={formData.FullName} onChange={handleChange} />
                <TextField label="Age" name="age" value={formData.age} onChange={handleChange} />
                <TextField label="Email" name="email" value={formData.email} onChange={handleChange} />
                <TextField label="Class" name="class" value={formData.class} onChange={handleChange} />

                {/* Add button */}
                <Button onClick={handleSubmit}  variant="contained">Add Student</Button>
            </Paper>
        </>
    )
}
