// src/pages/Home.jsx
import React from 'react'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'

export default function Home() {
  return (
    <Container sx={{ mt: 4 }}>
      <Box sx={{ mb: 2 }}>
        <Typography variant="h4" gutterBottom>Welcome</Typography>
        <Typography>Browse available courses and register. Admins can manage courses and users via the Admin dashboard.</Typography>
      </Box>
    </Container>
  )
}
