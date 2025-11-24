// src/pages/admin/AdminUsers.jsx
import React, { useEffect, useState } from 'react'
import api from '../../api/api'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import Alert from '@mui/material/Alert'

export default function AdminUsers() {
  const [users, setUsers] = useState([])
  const [form, setForm] = useState({ username: '', password: '', role: 'USER' })
  const [message, setMessage] = useState(null)

  useEffect(() => {
    fetchUsers()
  }, [])

  function fetchUsers() {
    api.get('/admin/users').then(r => setUsers(r.data || [])).catch(e => { console.error(e); setUsers([]) })
  }

  async function handleAddUser() {
    try {
      await api.post('/admin/add-user', form)
      setMessage({ type: 'success', text: 'User added' })
      setForm({ username: '', password: '', role: 'USER' })
      fetchUsers()
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data || err.message })
    }
  }

  return (
    <Box>
      <Typography variant="h6">Manage Users</Typography>
      {message && <Alert severity={message.type} sx={{ my: 2 }}>{message.text}</Alert>}
      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 2, mb: 2 }}>
        <Box>
          <List>
            {users.map(u => (
              <ListItem key={u.id}>
                <ListItemText primary={u.username} secondary={`Role: ${u.role || 'USER'}`} />
              </ListItem>
            ))}
          </List>
        </Box>
        <Box>
          <TextField label="Username" fullWidth value={form.username} onChange={(e) => setForm({...form, username: e.target.value})} sx={{ mb: 1 }} />
          <TextField label="Password" fullWidth type="password" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} sx={{ mb: 1 }} />
          <TextField label="Role" fullWidth value={form.role} onChange={(e) => setForm({...form, role: e.target.value})} sx={{ mb: 1 }} helperText="Use ADMIN to make admin" />
          <Button variant="contained" onClick={handleAddUser}>Add User</Button>
        </Box>
      </Box>
    </Box>
  )
}
