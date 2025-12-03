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
        <Typography variant="h3"></Typography>
      <AppBar position="fixed" sx={{backgroundColor:"purple"}}>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
            style={{color:"black"}
            }
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="div" sx={{flexGrow: 1 }} style={{color:"black"}}>
            Student App
          </Typography>
          <Button color="inherit"><Link to ={'/'} style={{color:"black"}}>view student</Link></Button>
           <Button color="inherit"><Link to ={'/s'} style={{color:"black"}}>add student</Link></Button>
        </Toolbar>
      </AppBar>
    
</div>
  )
}

export default Navbar