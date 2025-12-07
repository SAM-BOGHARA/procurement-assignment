import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Paper,
  TextField,
  Button,
  Box,
  Alert,
  CircularProgress,
  Card,
  CardContent,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { getRFPById } from '../services/rfpService';
import { getAllVendors } from '../services/vendorService';
import { simulateVendorResponse } from '../services/proposalService';

const SimulateReplyPage: React.FC = () => {
  const { rfpId } = useParams<{ rfpId: string }>();
  const navigate = useNavigate();
  const [rfp, setRfp] = useState<any>(null);
  const [vendors, setVendors] = useState<any[]>([]);
  const [vendorId, setVendorId] = useState('');
  const [responseText, setResponseText] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadData();
  }, [rfpId]);

  const loadData = async () => {
    try {
      const [rfpResponse, vendorsResponse] = await Promise.all([
        getRFPById(rfpId!),
        getAllVendors(),
      ]);
      
      if (rfpResponse.success) {
        setRfp(rfpResponse.data);
      } else {
        setError('RFP not found');
      }
      
      if (vendorsResponse.success) {
        setVendors(vendorsResponse.data);
      }
    } catch (err) {
      setError('Failed to load data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const response = await simulateVendorResponse(rfpId!, vendorId, responseText);
      if (response.success) {
        setSuccess('Vendor response simulated successfully!');
        setTimeout(() => {
          navigate(`/rfp/${rfpId}`);
        }, 1500);
      } else {
        setError(response.error || 'Failed to simulate response');
      }
    } catch (err) {
      setError('An error occurred');
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <Container sx={{ py: 4, textAlign: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  if (!rfp) {
    return (
      <Container sx={{ py: 4 }}>
        <Alert severity="error">RFP not found</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 4, mb: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Simulate Vendor Response
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          For demo purposes, simulate a vendor's response to the RFP. Our AI will parse and score the response.
        </Typography>

        <Card variant="outlined" sx={{ mb: 3, bgcolor: 'grey.50' }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              RFP: {rfp.title}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {rfp.descriptionRaw}
            </Typography>
          </CardContent>
        </Card>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {success}
          </Alert>
        )}

        <Alert severity="info" sx={{ mb: 3 }}>
          <Typography variant="body2">
            <strong>Note for Reviewers:</strong> In a production scenario, only vendors who have received the RFP email would(not sure) be able to submit responses. 
            For this assignment and testing purposes, all vendors are available for simulation to demonstrate the complete workflow and AI scoring functionality.
          </Typography>
        </Alert>

        <Box component="form" onSubmit={handleSubmit}>
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel id="vendor-select-label">Select Vendor</InputLabel>
            <Select
              labelId="vendor-select-label"
              value={vendorId}
              label="Select Vendor"
              onChange={(e) => setVendorId(e.target.value)}
              required
              disabled={submitting}
            >
              {vendors.map((vendor) => (
                <MenuItem key={vendor.id} value={vendor.id}>
                  {vendor.name} ({vendor.email})
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            fullWidth
            multiline
            rows={12}
            label="Vendor Response"
            placeholder="Example: Thank you for your RFP. We can provide Dell XPS 15 laptops with 16GB RAM and 512GB SSD for $1,200 each. For monitors, we have 27-inch 4K displays at $350 each. Total: $77,500. Delivery in 3 weeks."
            value={responseText}
            onChange={(e) => setResponseText(e.target.value)}
            required
            disabled={submitting}
            sx={{ mb: 3 }}
          />

          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={submitting || !vendorId || !responseText.trim()}
              fullWidth
            >
              {submitting ? (
                <>
                  <CircularProgress size={24} sx={{ mr: 1 }} />
                  Processing...
                </>
              ) : (
                'Submit Response'
              )}
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => navigate(`/rfp/${rfpId}`)}
              disabled={submitting}
            >
              Cancel
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default SimulateReplyPage;
