import React from 'react'
import { Typography,TextField,Button } from '@mui/material'
const Add_emp = () => {
  return (
    <div>
      <Typography variant="h3">Add Employee Details</Typography><br />
      <TextField label="Name" variant="outlined" /><br /><br />
      <TextField label="Place" variant="outlined" /><br /><br />
      <TextField label="Contact No." variant="outlined" /><br /><br />
      <TextField label="Email" variant="outlined" /><br /><br />
      
       <Button variant="outlined">SUBMIT</Button>
    </div>
  )
}

export default Add_emp
