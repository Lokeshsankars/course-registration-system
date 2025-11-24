// src/pages/admin/AdminEnrolled.jsx
import React, { useEffect, useState } from 'react'
import api from '../../api/api'
import Typography from '@mui/material/Typography'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import DeleteIcon from '@mui/icons-material/Delete'
import Alert from '@mui/material/Alert'

export default function AdminEnrolled() {
  const [records, setRecords] = useState([])
  const [message, setMessage] = useState(null)

  function loadEnrolled() {
    api.get('/admin/course-enrolled')
      .then(r => setRecords(r.data || []))
      .catch(e => setRecords([]))
  }

  useEffect(() => {
    loadEnrolled()
  }, [])

  // 🔥 DELETE HANDLER
  const handleDelete = async (id) => {
    try {
      await api.delete(`/admin/delete-student/${id}`)
      setMessage({ type: 'success', text: `Deleted student #${id}` })
      loadEnrolled()  // refresh list
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data || err.message })
    }
  }

  return (
    <Box>
      <Typography variant="h6" sx={{ mb: 2 }}>Enrolled Students</Typography>
      
      {message && (
        <Alert severity={message.type} sx={{ mb: 2 }}>
          {message.text}
        </Alert>
      )}

      <List>
        {records.map(r => (
          <ListItem
            key={r.id}
            secondaryAction={
              <IconButton edge="end" color="error" onClick={() => handleDelete(r.id)}>
                <DeleteIcon />
              </IconButton>
            }
          >
            <ListItemText
              primary={`${r.name} — ${r.emailId}`}
              secondary={`Course: ${r.courseName}`}
            />
          </ListItem>
        ))}
      </List>
    </Box>
  )
}
