import React, { useState } from 'react';
import {
  Container,
  Typography,
  Paper,
  TextField,
  Button,
  Box,
  Alert,
  CircularProgress,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { createRFP } from '../services/rfpService';

const RfpCreatePage: React.FC = () => {
  const navigate = useNavigate();
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await createRFP(description);
      if (response.success) {
        navigate(`/rfp/${response.data.id}`);
      } else {
        setError(response.error || 'Failed to create RFP');
      }
    } catch (err) {
      setError('An error occurred while creating the RFP');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Create New RFP
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          Describe your procurement needs in natural language, and our AI will
          create a structured RFP for you.
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            fullWidth
            multiline
            rows={10}
            label="Describe your requirements"
            placeholder="Example: I need to procure 50 laptops with at least 16GB RAM, 512GB SSD, and 15-inch displays. Also need 50 external monitors (27-inch, 4K resolution). Budget is around $150,000. Delivery needed by end of Q1 2024."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            disabled={loading}
            sx={{ mb: 3 }}
          />

          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={loading || !description.trim()}
            fullWidth
          >
            {loading ? (
              <>
                <CircularProgress size={24} sx={{ mr: 1 }} />
                Creating RFP...
              </>
            ) : (
              'Create RFP'
            )}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default RfpCreatePage;
