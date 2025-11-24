// src/pages/admin/AdminCourses.jsx
import React, { useEffect, useState } from 'react'
import api from '../../api/api'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import IconButton from '@mui/material/IconButton'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import Alert from '@mui/material/Alert'

export default function AdminCourses() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ courseName: '', trainer: '', durationInWeeks: 4 })
  const [editingId, setEditingId] = useState(null)
  const [message, setMessage] = useState(null)

  useEffect(() => {
    fetchCourses()
  }, [])

  function fetchCourses() {
    setLoading(true)
    api.get('/courses').then(r => { setCourses(r.data || []); setLoading(false) }).catch(e => { console.error(e); setLoading(false) })
  }

  async function handleAddOrUpdate() {
    setMessage(null)
    try {
      if (editingId) {
        await api.put(`/admin/update-course/${editingId}`, null, {
          params: {
            courseName: form.courseName,
            trainer: form.trainer,
            durationInWeeks: String(form.durationInWeeks)
          }
        })
        setMessage({ type: 'success', text: 'Course updated' })
        setEditingId(null)
      } else {
        const params = new URLSearchParams()
        params.append('courseName', form.courseName)
        params.append('trainer', form.trainer)
        params.append('durationInWeeks', String(form.durationInWeeks))
        await api.post('/admin/add-courses-trainer', params.toString(), {
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
        })
        setMessage({ type: 'success', text: 'Course added' })
      }
      setForm({ courseName: '', trainer: '', durationInWeeks: 4 })
      fetchCourses()
    } catch (err) {
      const txt = err.response?.data || err.message
      setMessage({ type: 'error', text: String(txt) })
    }
  }

  async function handleDelete(id) {
    try {
      await api.delete(`/admin/delete-course/${id}`)
      setMessage({ type: 'success', text: 'Course deleted' })
      fetchCourses()
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data || err.message })
    }
  }

  function startEdit(c) {
    setEditingId(c.courseId)
    setForm({ courseName: c.courseName, trainer: c.trainer, durationInWeeks: c.durationInWeeks })
  }

  return (
    <Box>
      <Typography variant="h6">Manage Courses</Typography>
      {message && <Alert severity={message.type} sx={{ my: 2 }}>{message.text}</Alert>}
      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 2, mb: 2 }}>
        <Box>
          <List>
            {courses.map(c => (
              <ListItem key={c.courseId} secondaryAction={
                <>
                  <IconButton edge="end" onClick={() => startEdit(c)}><EditIcon /></IconButton>
                  <IconButton edge="end" onClick={() => handleDelete(c.courseId)}><DeleteIcon /></IconButton>
                </>
              }>
                <ListItemText primary={c.courseName} secondary={`Trainer: ${c.trainer} • ${c.durationInWeeks} weeks`} />
              </ListItem>
            ))}
          </List>
        </Box>
        <Box>
          <TextField label="Course Name" fullWidth value={form.courseName} onChange={(e) => setForm({...form, courseName: e.target.value})} sx={{ mb: 1 }} />
          <TextField label="Trainer" fullWidth value={form.trainer} onChange={(e) => setForm({...form, trainer: e.target.value})} sx={{ mb: 1 }} />
          <TextField label="Duration (weeks)" type="number" fullWidth value={form.durationInWeeks} onChange={(e) => setForm({...form, durationInWeeks: parseInt(e.target.value || 0)})} sx={{ mb: 1 }} />
          <Button variant="contained" onClick={handleAddOrUpdate}>{editingId ? 'Update' : 'Add'} Course</Button>
        </Box>
      </Box>
    </Box>
  )
}
