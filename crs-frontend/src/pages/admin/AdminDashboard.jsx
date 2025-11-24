// src/pages/admin/AdminDashboard.jsx
import React from 'react'
import Container from '@mui/material/Container'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import Box from '@mui/material/Box'
import AdminCourses from './AdminCourses'
import AdminUsers from './AdminUsers'
import AdminEnrolled from './AdminEnrolled'

export default function AdminDashboard() {
  const [tab, setTab] = React.useState(0)
  return (
    <Container sx={{ mt: 4 }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={tab} onChange={(e, v) => setTab(v)}>
          <Tab label="Courses" />
          <Tab label="Users" />
          <Tab label="Enrolled" />
        </Tabs>
      </Box>
      <Box sx={{ mt: 2 }}>
        {tab === 0 && <AdminCourses />}
        {tab === 1 && <AdminUsers />}
        {tab === 2 && <AdminEnrolled />}
      </Box>
    </Container>
  )
}
