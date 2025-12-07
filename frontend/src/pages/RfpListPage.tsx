import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Paper,
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  CircularProgress,
  Alert,
} from '@mui/material';
import { Add as AddIcon, Visibility as ViewIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { getAllRFPs } from '../services/rfpService';
import { getRfpStatusConfig } from '../types/enums';

const RfpListPage: React.FC = () => {
  const navigate = useNavigate();
  const [rfps, setRfps] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadRFPs();
  }, []);

  const loadRFPs = async () => {
    try {
      const response = await getAllRFPs();
      if (response.success) {
        setRfps(response.data);
      } else {
        setError(response.error || 'Failed to load RFPs');
      }
    } catch (err) {
      setError('An error occurred while loading RFPs');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container sx={{ py: 4, textAlign: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          All RFPs
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate('/')}
        >
          Create New RFP
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {rfps.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No RFPs found
          </Typography>
          <Typography variant="body2" color="text.secondary" paragraph>
            Create your first RFP to get started
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => navigate('/')}
          >
            Create RFP
          </Button>
        </Paper>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Title</TableCell>
                <TableCell>Budget</TableCell>
                <TableCell>Delivery</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Created</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rfps.map((rfp) => (
                <TableRow key={rfp.id} hover>
                  <TableCell>
                    <Typography fontWeight="bold">{rfp.title}</Typography>
                  </TableCell>
                  <TableCell>
                    {rfp.currency === 'INR' ? '₹' : rfp.currency === 'USD' ? '$' : ''}
                    {rfp.budget?.toLocaleString() || 'N/A'}
                  </TableCell>
                  <TableCell>
                    {rfp.deliveryDays ? `${rfp.deliveryDays} days` : 'N/A'}
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={getRfpStatusConfig(rfp.status).label}
                      color={getRfpStatusConfig(rfp.status).color}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    {new Date(rfp.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell align="right">
                    <Button
                      size="small"
                      startIcon={<ViewIcon />}
                      onClick={() => navigate(`/rfp/${rfp.id}`)}
                    >
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
};

export default RfpListPage;
