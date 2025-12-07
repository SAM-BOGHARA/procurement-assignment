import React from 'react';
import {
  Paper,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Alert,
  Card,
  CardContent,
  Divider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import { CheckCircle, Warning, Error as ErrorIcon, ExpandMore } from '@mui/icons-material';

interface ProposalComparisonProps {
  comparison: {
    proposals: any[];
    analysis: string;
    recommendation: {
      vendorId: string;
      reasoning: string;
    };
  };
}

const ProposalComparison: React.FC<ProposalComparisonProps> = ({ comparison }) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'success';
    if (score >= 60) return 'warning';
    return 'error';
  };

  const getScoreIcon = (score: number) => {
    if (score >= 80) return <CheckCircle />;
    if (score >= 60) return <Warning />;
    return <ErrorIcon />;
  };

  // Find recommended proposal by vendorId or vendor name (AI sometimes returns name instead of ID)
  const recommendedProposal = comparison.proposals.find(
    (p) => p.vendorId === comparison.recommendation?.vendorId || 
           p.vendor?.name === comparison.recommendation?.vendorId
  );

  return (
    <Box sx={{ mt: 3 }}>
      <Typography variant="h5" gutterBottom>
        Proposal Comparison
      </Typography>

      {recommendedProposal && (
        <Alert
          severity="success"
          icon={<CheckCircle />}
          sx={{ mb: 3 }}
        >
          <Typography variant="subtitle1" fontWeight="bold">
            Recommended Vendor: {recommendedProposal.vendor?.name || 'N/A'}
          </Typography>
          <Typography variant="body2">
            {comparison.recommendation.reasoning}
          </Typography>
        </Alert>
      )}

      <TableContainer component={Paper} sx={{ mb: 3 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Vendor</TableCell>
              <TableCell>Total Price</TableCell>
              <TableCell>Delivery Time</TableCell>
              <TableCell align="center">AI Score</TableCell>
              <TableCell align="center">Completeness</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {comparison.proposals.map((proposal) => (
              <TableRow
                key={proposal.id}
                sx={{
                  bgcolor: proposal.vendorId === comparison.recommendation.vendorId
                    ? 'rgba(46, 125, 50, 0.08)'
                    : 'inherit',
                }}
              >
                <TableCell>
                  <Typography fontWeight="bold">{proposal.vendor?.name || 'N/A'}</Typography>
                </TableCell>
                <TableCell>
                  {proposal.currency === 'INR' ? '₹' : proposal.currency === 'USD' ? '$' : ''}{proposal.totalPrice?.toLocaleString() || 'N/A'}
                </TableCell>
                <TableCell>{proposal.deliveryDays ? `${proposal.deliveryDays} days` : 'N/A'}</TableCell>
                <TableCell align="center">
                  <Chip
                    label={proposal.aiScore || 0}
                    color={getScoreColor(proposal.aiScore || 0)}
                    size="small"
                    icon={getScoreIcon(proposal.aiScore || 0)}
                  />
                </TableCell>
                <TableCell align="center">
                  <Chip
                    label={`${proposal.completenessScore || 0}%`}
                    color={getScoreColor(proposal.completenessScore || 0)}
                    size="small"
                    icon={getScoreIcon(proposal.completenessScore || 0)}
                  />
                </TableCell>
                <TableCell>
                  {(proposal.vendorId === comparison.recommendation?.vendorId || 
                    proposal.vendor?.name === comparison.recommendation?.vendorId) ? (
                    <Chip label="Top Choice" color="success" size="small" icon={<CheckCircle />} />
                  ) : (
                    <Chip label="Under Review" color="default" size="small" />
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            AI Analysis
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
            {comparison.analysis}
          </Typography>
        </CardContent>
      </Card>

      {comparison.proposals.map((proposal, index) => (
        <Card 
          key={proposal.id} 
          sx={{ 
            mt: index === 0 ? 3 : 4,
            mb: 2,
            transition: 'all 0.3s ease',
            '&:hover': {
              boxShadow: 6,
              transform: 'translateY(-4px)',
              bgcolor: 'action.hover',
            },
          }}
        >
          <CardContent>
            <Box sx={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              mb: 2 
            }}>
              <Typography variant="h6" fontWeight="bold" color="primary">
                {proposal.vendor?.name || 'N/A'} - Detailed Breakdown
              </Typography>
              {proposal.vendorId === comparison.recommendation?.vendorId && (
                <Chip 
                  label="RECOMMENDED" 
                  color="success" 
                  size="small" 
                  icon={<CheckCircle />}
                />
              )}
            </Box>
            <Divider sx={{ mb: 2 }} />
            
            {/* Collapsible Raw Response */}
            <Accordion sx={{ mb: 2 }}>
              <AccordionSummary
                expandIcon={<ExpandMore />}
                aria-controls="raw-response-content"
                id="raw-response-header"
              >
                <Typography variant="subtitle2" color="primary">
                  View Raw Vendor Response
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Box
                  sx={{
                    bgcolor: 'grey.100',
                    p: 2,
                    borderRadius: 1,
                    maxHeight: '300px',
                    overflow: 'auto',
                  }}
                >
                  <Typography
                    variant="body2"
                    component="pre"
                    sx={{
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-word',
                      fontFamily: 'monospace',
                      fontSize: '0.875rem',
                    }}
                  >
                    {proposal.content || 'No raw response available'}
                  </Typography>
                </Box>
              </AccordionDetails>
            </Accordion>

            {proposal.lineItems && proposal.lineItems.length > 0 ? (
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Item</TableCell>
                      <TableCell>Quantity</TableCell>
                      <TableCell align="right">Unit Price</TableCell>
                      <TableCell align="right">Total</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {proposal.lineItems.map((item: any, index: number) => (
                      <TableRow key={index}>
                        <TableCell>{item.name}</TableCell>
                        <TableCell>{item.quantity}</TableCell>
                        <TableCell align="right">
                          {proposal.currency === 'INR' ? '₹' : proposal.currency === 'USD' ? '$' : ''}{item.unitPrice?.toLocaleString()}
                        </TableCell>
                        <TableCell align="right">
                          {proposal.currency === 'INR' ? '₹' : proposal.currency === 'USD' ? '$' : ''}{((item.quantity || 0) * (item.unitPrice || 0)).toLocaleString()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            ) : (
              <Typography variant="body2" color="text.secondary">
                No detailed breakdown available
              </Typography>
            )}
          </CardContent>
        </Card>
      ))}
    </Box>
  );
};

export default ProposalComparison;
