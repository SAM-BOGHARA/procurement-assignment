import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Container, Box, CssBaseline, ThemeProvider } from '@mui/material';
import Navigation from './components/Navigation';
import { theme } from './theme/theme';
import RfpCreatePage from './pages/RfpCreatePage';
import RfpListPage from './pages/RfpListPage';
import RfpDetailPage from './pages/RfpDetailPage';
import VendorsPage from './pages/VendorsPage';
import SimulateReplyPage from './pages/SimulateReplyPage';

const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Navigation />

        <Container>
          <Box sx={{ py: 4 }}>
            <Routes>
              <Route path="/" element={<RfpCreatePage />} />
              <Route path="/rfps" element={<RfpListPage />} />
              <Route path="/rfp/:id" element={<RfpDetailPage />} />
              <Route path="/vendors" element={<VendorsPage />} />
              <Route path="/simulate/:rfpId" element={<SimulateReplyPage />} />
            </Routes>
          </Box>
        </Container>
      </Router>
    </ThemeProvider>
  );
};

export default App;
