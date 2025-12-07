import React from 'react';
import { Link } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';

const Navigation: React.FC = () => {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h5" component="div" sx={{ flexGrow: 1 }}>
          AI-Powered RFP Management
        </Typography>
        <Box sx={{ display: 'flex', gap: 3, position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}>
          <Button 
            variant="outlined"
            color="inherit" 
            component={Link} 
            to="/" 
            sx={{ fontSize: '1.1rem' }}
          >
            Create RFP
          </Button>
          <Button 
            variant="outlined"
            color="inherit" 
            component={Link} 
            to="/rfps" 
            sx={{ fontSize: '1.1rem' }}
          >
            All RFPs
          </Button>
          <Button 
            variant="outlined"
            color="inherit" 
            component={Link} 
            to="/vendors" 
            sx={{ fontSize: '1.1rem' }}
          >
            Vendors
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navigation;
