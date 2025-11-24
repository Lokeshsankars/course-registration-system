// src/components/NavBar.jsx
import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import { AuthContext } from '../contexts/AuthContext'
import Box from '@mui/material/Box'

export default function NavBar() {
  const { user, logout } = useContext(AuthContext)
  const navigate = useNavigate()

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Course Registration
        </Typography>

        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button color="inherit" component={Link} to="/">Home</Button>
          <Button color="inherit" component={Link} to="/courses">Courses</Button>
          {user ? (
            <>
              <Button color="inherit" component={Link} to="/admin">Admin</Button>
              <Button color="inherit" onClick={() => { logout(); navigate('/') }}>Logout</Button>
            </>
          ) : (
            <Button color="inherit" component={Link} to="/login">Login</Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  )
}
