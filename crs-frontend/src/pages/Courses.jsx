// src/pages/Courses.jsx
import React, { useEffect, useState } from 'react'
import api from '../api/api'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import EnrollForm from './EnrollForm'
import Box from '@mui/material/Box'

export default function Courses() {
  const [courses, setCourses] = useState([])
  const [openEnroll, setOpenEnroll] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState(null)

  useEffect(() => {
    api.get('/courses')
      .then(res => setCourses(res.data || []))
      .catch(err => {
        console.error(err)
        setCourses([])
      })
  }, [])

  const handleEnrollClick = (courseName) => {
    setSelectedCourse(courseName)
    setOpenEnroll(true)
  }

  return (
    <Container sx={{ mt: 4 }}>
      <Box sx={{ mb: 2 }}>
        <Typography variant="h5">Available Courses</Typography>
      </Box>
      <Grid container spacing={2}>
        {courses.map(c => (
          <Grid item xs={12} sm={6} md={4} key={c.courseId}>
            <Card>
              <CardContent>
                <Typography variant="h6">{c.courseName}</Typography>
                <Typography>Trainer: {c.trainer}</Typography>
                <Typography>Duration: {c.durationInWeeks} weeks</Typography>
                <Button sx={{ mt: 2 }} variant="contained" onClick={() => handleEnrollClick(c.courseName)}>
                  Enroll
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <EnrollForm
        open={openEnroll}
        onClose={() => setOpenEnroll(false)}
        defaultCourseName={selectedCourse}
        courses={courses}
      />
    </Container>
  )
}
