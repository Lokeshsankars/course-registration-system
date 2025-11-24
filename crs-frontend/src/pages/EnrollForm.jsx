import React, { useState, useEffect } from 'react'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import api from '../api/api'
import Alert from '@mui/material/Alert'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'

export default function EnrollForm({ open, onClose, defaultCourseName, courses }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [courseName, setCourseName] = useState(defaultCourseName || '')
  const [status, setStatus] = useState(null)

  useEffect(() => {
    setCourseName(defaultCourseName || '')
  }, [defaultCourseName])

  const handleSubmit = async () => {
    setStatus(null)
    try {
      const payload = { name, emailId: email, courseName }
      await api.post('/courses/register', payload)
      setStatus({ ok: true, msg: `Enrollment successful for ${courseName}` })
      setName(''); setEmail('')
      setTimeout(() => onClose(), 900)
    } catch (err) {
      console.error(err)
      const msg = err.response?.data || err.message
      setStatus({ ok: false, msg })
    }
  }

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Enroll in Course</DialogTitle>
      <DialogContent sx={{ minWidth: 360, display: 'grid', gap: 2, mt: 1 }}>
        {status && <Alert severity={status.ok ? 'success' : 'error'}>{status.msg}</Alert>}

        <TextField
          label="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <TextField
          label="Email ID"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {/* 🔽 DROPDOWN FOR COURSE */}
        <FormControl fullWidth>
          <InputLabel>Select Course</InputLabel>
          <Select
            value={courseName}
            label="Select Course"
            onChange={(e) => setCourseName(e.target.value)}
            required
          >
            {courses.map((course) => (
              <MenuItem key={course.courseId} value={course.courseName}>
                {course.courseName}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit}>Enroll</Button>
      </DialogActions>
    </Dialog>
  )
}
