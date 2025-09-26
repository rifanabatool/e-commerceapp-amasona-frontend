import { Box, Button, Typography } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const Logout = () => {
  return (
    <div>
      <Box p={4} textAlign="center">
        <Typography variant="h5" mb={2}>
          You want to log out?
        </Typography>
        <Button
          variant="contained"
          href="/login"
          sx={{
            backgroundColor: '#FFA500',
            color: '#fff',
            borderRadius: '30px',
            textTransform: 'none',
            fontWeight: 'bold',
            '&:hover': {
              backgroundColor: '#e69500',
            },
          }}
        >
          log out
        </Button>
      </Box>
    </div>
  )
}

export default Logout
