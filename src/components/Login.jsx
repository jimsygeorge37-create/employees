import React from 'react'
import { TextField,Typography,Button } from '@mui/material'

const Login = () => {
  return (
    <div>
      
      <input type="text" placeholder='Username'/>
    <br /><br />
    <input type="text" placeholder='Password' />
    <br /><br />
    <button>Login</button>
    <br /><br />
    <Typography variant="h1">Login Page</Typography><br />
    <TextField label="Username" variant="outlined" />
    <TextField label="Password" variant="filled" />
    <TextField label="Email-ID" variant="standard" /><br />
    <Button variant="text">Login</Button>
    <Button variant="contained">sign in</Button>
    <Button variant="outlined">sign up</Button>
    </div>
  )
}

export default Login
