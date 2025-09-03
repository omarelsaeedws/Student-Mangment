import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField } from "@mui/material"; // import MUI components for dialog, buttons, and text fields
import { useState, useEffect } from "react"; // import React hooks

export const Editstudent = ({ open, onClose, student, students, setStudents }) => {

  // state to store the editable student data
  const [editData, setEditData] = useState({
    FullName: "",
    age: "",
    email: "",
    class: ""
  });

  // when the dialog opens, copy the selected student's data into editData
  useEffect(() => {
    if (student) {
      setEditData(student);
    }
  }, [student]); // runs every time the selected student changes

  // function to update editData while typing
  const handleChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  // function to save changes
  const handleSave = () => {
    const updatedStudents = students.map((s) =>
      s.id === student.id ? editData : s // replace the old student data with the new edited data
    );
    setStudents(updatedStudents); // update the main students array
    onClose(); // close the dialog
  };

  return (
    <Dialog open={open} onClose={onClose}> {/* Dialog opens when 'open' is true */}
      <DialogTitle>Edit Student</DialogTitle> {/* Title of the popup */}
      <DialogContent>
        {/* Input fields for editing */}
        <TextField
          label="Full Name"
          name="FullName"
          fullWidth
          margin="dense"
          value={editData.FullName}
          onChange={handleChange}
        />
        <TextField
          label="Age"
          name="age"
          fullWidth
          margin="dense"
          value={editData.age}
          onChange={handleChange}
        />
        <TextField
          label="Email"
          name="email"
          fullWidth
          margin="dense"
          value={editData.email}
          onChange={handleChange}
        />
        <TextField
          label="Class"
          name="class"
          fullWidth
          margin="dense"
          value={editData.class}
          onChange={handleChange}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button> {/* close without saving */}
        <Button variant="contained" onClick={handleSave}>Save</Button> {/* save changes */}
      </DialogActions>
    </Dialog>
  );
}
