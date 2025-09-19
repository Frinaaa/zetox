import { AppBar, Button, IconButton, Toolbar } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
      <div>
          <AppBar sx={{ background: '#BA361C' }}>
                  <Toolbar>
                      <IconButton
                          size="large"
                          edge="start"
                          color="secondary"
                          aria-label="menu"
                          sx={{ mr: 2 }}
                      >
                      </IconButton>
                  <h3 style={{ marginRight: '85%' }}>Zetox</h3>&nbsp;
                       
                      <Link to="/Add">
                      <Button sx={{ background: '#B55E4C' }} variant='contained'>Add</Button> </Link>&nbsp;
                      <Link to="/View">
                      <Button sx={{ background: '#B55E4C' }} variant='contained'>View</Button></Link>&nbsp;
                  </Toolbar>
          </AppBar>
    </div>
  )
}

export default Navbar