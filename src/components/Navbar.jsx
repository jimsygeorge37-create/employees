import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div>
         <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            size="large"
            edge="end"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Welcome to Empolyee site
          </Typography>
          <Button color="inherit">
            <Link to={'/h'}style={{color:'white'}}>Home</Link>
        </Button>
        
          <Button color="inherit">
            <Link to={'/a'}style={{color:'white'}}>Add Employee</Link>
        </Button>
        
        <Button color="inherit">
            <Link to={'/v'}style={{color:'white'}}>View Employee</Link>
        </Button>
           
        </Toolbar>
      </AppBar>
    </Box>
      
    </div>
  )
}

export default Navbar
