import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Paper,
  Box,
  Chip,
  Button,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  Checkbox,
  Divider,
  Grid,
  Card,
  CardContent,
  Tooltip,
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { getRFPById } from '../services/rfpService';
import { getAllVendors } from '../services/vendorService';
import { sendRFPToVendors } from '../services/emailService';
import { getComparison } from '../services/proposalService';
import ProposalComparison from '../components/ProposalComparison';
import { getRfpStatusConfig } from '../types/enums';

const RfpDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [rfp, setRfp] = useState<any>(null);
  const [vendors, setVendors] = useState<any[]>([]);
  const [selectedVendors, setSelectedVendors] = useState<string[]>([]);
  const [comparison, setComparison] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [loadingVendors, setLoadingVendors] = useState(false);
  const [loadingComparison, setLoadingComparison] = useState(false);
  const [sendDialogOpen, setSendDialogOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadRFP();
  }, [id]);

  const loadRFP = async () => {
    try {
      const rfpResponse = await getRFPById(id!);

      if (rfpResponse.success) {
        setRfp(rfpResponse.data);
      }
    } catch (err) {
      setError('Failed to load RFP');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadVendors = async () => {
    setLoadingVendors(true);
    try {
      const vendorsResponse = await getAllVendors();
      if (vendorsResponse.success) {
        setVendors(vendorsResponse.data);
      }
    } catch (err) {
      setError('Failed to load vendors');
      console.error(err);
    } finally {
      setLoadingVendors(false);
    }
  };

  const handleOpenSendDialog = () => {
    setSendDialogOpen(true);
    // Load vendors only when dialog is opened
    if (vendors.length === 0) {
      loadVendors();
    }
  };

  const handleSendToVendors = async () => {
    setSending(true);
    setError('');

    try {
      const response = await sendRFPToVendors(id!, selectedVendors);
      if (response.success) {
        setSuccess(`RFP sent to ${selectedVendors.length} vendor(s)`);
        setSendDialogOpen(false);
        loadRFP(); // Reload RFP data only
      } else {
        setError(response.error || 'Failed to send RFP');
      }
    } catch (err) {
      setError('An error occurred while sending the RFP');
      console.error(err);
    } finally {
      setSending(false);
    }
  };

  const handleLoadComparison = async () => {
    setLoadingComparison(true);
    setError('');
    try {
      const response = await getComparison(id!);
      if (response.success) {
        setComparison(response.data);
      } else {
        setError(response.error || 'Failed to load comparison');
      }
    } catch (err) {
      setError('An error occurred while loading comparison');
      console.error(err);
    } finally {
      setLoadingComparison(false);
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
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess('')}>
          {success}
        </Alert>
      )}

      <Paper elevation={3} sx={{ p: 4, mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h4" component="h1">
            {rfp.title}
          </Typography>
          <Chip
            label={getRfpStatusConfig(rfp.status).label}
            color={getRfpStatusConfig(rfp.status).color}
          />
        </Box>

        <Typography variant="body1" paragraph>
          {rfp.descriptionRaw}
        </Typography>

        <Divider sx={{ my: 2 }} />

        <Typography variant="h6" gutterBottom>
          Line Items
        </Typography>
        <Grid container spacing={2}>
          {rfp.lineItems?.map((item: any, index: number) => (
            <Grid item xs={12} md={6} key={index}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle1" fontWeight="bold">
                    {item.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Quantity: {item.quantity}
                  </Typography>
                  {item.specifications && (
                    <Typography variant="body2" color="text.secondary">
                      Specs: {item.specifications}
                    </Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Divider sx={{ my: 2 }} />

        <Typography variant="h6" gutterBottom>
          Requirements & Terms
        </Typography>
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card variant="outlined">
              <CardContent>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Budget
                </Typography>
                <Typography variant="h6" fontWeight="bold">
                  {rfp.currency === 'INR' ? '₹' : rfp.currency === 'USD' ? '$' : ''}
                  {rfp.budget?.toLocaleString() || 'Not specified'}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Card variant="outlined">
              <CardContent>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Delivery Time
                </Typography>
                <Typography variant="h6" fontWeight="bold">
                  {rfp.deliveryDays ? `${rfp.deliveryDays} days` : 'Not specified'}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Card variant="outlined">
              <CardContent>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Payment Terms
                </Typography>
                <Typography variant="h6" fontWeight="bold">
                  {rfp.paymentTerms || 'Not specified'}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Card variant="outlined">
              <CardContent>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Warranty
                </Typography>
                <Typography variant="h6" fontWeight="bold">
                  {rfp.warrantyMonths ? `${rfp.warrantyMonths} months` : 'Not specified'}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {rfp.deadline && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            <strong>Deadline:</strong> {new Date(rfp.deadline).toLocaleDateString()}
          </Typography>
        )}

        {rfp.structuredJson && (() => {
          // Filter out fields that are already displayed in the UI
          const displayedFields = ['title', 'budget', 'lineItems', 'deliveryDays', 'paymentTerms', 'warrantyMonths', 'currency'];
          const additionalFields = Object.keys(rfp.structuredJson).filter(
            key => !displayedFields.includes(key) && rfp.structuredJson[key] != null && rfp.structuredJson[key] !== ''
          );
          
          if (additionalFields.length === 0) return null;
          
          return (
            <>
              <Divider sx={{ my: 2 }} />
              <Typography variant="h6" gutterBottom>
                Additional Requirements
              </Typography>
              <Card variant="outlined" sx={{ mb: 3 }}>
                <CardContent>
                  <Grid container spacing={2}>
                    {additionalFields.map((key) => (
                      <Grid item xs={12} key={key}>
                        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                          {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                        </Typography>
                        <Typography variant="body1">
                          {typeof rfp.structuredJson[key] === 'object' 
                            ? JSON.stringify(rfp.structuredJson[key], null, 2)
                            : String(rfp.structuredJson[key])
                          }
                        </Typography>
                      </Grid>
                    ))}
                  </Grid>
                </CardContent>
              </Card>
            </>
          );
        })()}

        <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
          <Button
            variant="contained"
            onClick={handleOpenSendDialog}
          >
            Send to Vendors
          </Button>
          <Tooltip 
            title="Submit vendor responses for testing. If the same vendor submits again, it will replace their previous proposal."
            arrow
            placement="top"
          >
            <Button
              variant="outlined"
              onClick={() => navigate(`/simulate/${id}`)}
            >
              Simulate Vendor Response
            </Button>
          </Tooltip>
          {rfp.proposals?.length > 0 && (
            <Tooltip 
              title={comparison 
                ? "Comparison already loaded. Scroll down to view results."
                : "Comparison results are cached. Cache automatically refreshes when a new proposal is received."
              }
              arrow
              placement="top"
            >
              <span>
                <Button 
                  variant="outlined" 
                  onClick={handleLoadComparison}
                  disabled={loadingComparison || comparison !== null}
                >
                  {loadingComparison ? (
                    <>
                      <CircularProgress size={20} sx={{ mr: 1 }} />
                      Loading Comparison...
                    </>
                  ) : comparison ? (
                    `Comparison Loaded (${rfp.proposals.length}) Proposal${rfp.proposals.length > 1 ? 's' : ''}`
                  ) : (
                    `Compare (${rfp.proposals.length}) Received Proposal${rfp.proposals.length > 1 ? 's' : ''}`
                  )}
                </Button>
              </span>
            </Tooltip>
          )}
        </Box>
      </Paper>

      {comparison && <ProposalComparison comparison={comparison} />}

      <Dialog
        open={sendDialogOpen}
        onClose={() => !sending && setSendDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Select Vendors</DialogTitle>
        <DialogContent sx={{ minHeight: '200px', maxHeight: '400px', overflowY: 'auto', p: 0 }}>
          {loadingVendors ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 4 }}>
              <CircularProgress />
            </Box>
          ) : vendors.length === 0 ? (
            <Typography variant="body2" color="text.secondary" sx={{ py: 2, textAlign: 'center' }}>
              No vendors available
            </Typography>
          ) : (
            <List sx={{ py: 0 }}>
              {vendors.map((vendor) => (
                <ListItem
                  key={vendor.id}
                  button
                  onClick={() => {
                    setSelectedVendors((prev) =>
                      prev.includes(vendor.id)
                        ? prev.filter((id) => id !== vendor.id)
                        : [...prev, vendor.id]
                    );
                  }}
                  sx={{ 
                    borderBottom: '1px solid',
                    borderColor: 'divider',
                    '&:last-child': { borderBottom: 'none' }
                  }}
                >
                  <Checkbox
                    checked={selectedVendors.includes(vendor.id)}
                    disabled={sending}
                  />
                  <ListItemText
                    primary={vendor.name}
                    secondary={vendor.email}
                  />
                </ListItem>
              ))}
            </List>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSendDialogOpen(false)} disabled={sending}>
            Cancel
          </Button>
          <Button
            onClick={handleSendToVendors}
            variant="contained"
            disabled={sending || selectedVendors.length === 0}
          >
            {sending ? <CircularProgress size={24} /> : 'Send'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default RfpDetailPage;
