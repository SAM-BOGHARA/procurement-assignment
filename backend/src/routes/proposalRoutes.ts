import { Router, Request, Response, NextFunction } from 'express';
import { proposalService } from '../services/proposalService';

const router = Router();

// Get proposals for an RFP
router.get('/rfp/:rfpId', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { rfpId } = req.params;
    const proposals = await proposalService.getProposalsByRFP(rfpId);

    res.json({
      success: true,
      data: proposals,
    });
  } catch (error) {
    next(error);
  }
});

// Get proposal by ID
router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const proposal = await proposalService.getProposalById(id);

    if (!proposal) {
      return res.status(404).json({
        success: false,
        error: 'Proposal not found',
      });
    }

    res.json({
      success: true,
      data: proposal,
    });
  } catch (error) {
    next(error);
  }
});

// Update proposal
router.put('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const proposal = await proposalService.updateProposal(id, req.body);

    res.json({
      success: true,
      data: proposal,
    });
  } catch (error) {
    next(error);
  }
});

// Simulate vendor response (for demo)
router.post('/simulate', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { rfpId, vendorId, responseText } = req.body;

    if (!rfpId || !vendorId || !responseText) {
      return res.status(400).json({
        success: false,
        error: 'rfpId, vendorId, and responseText are required',
      });
    }

    const proposal = await proposalService.simulateVendorResponse(
      rfpId,
      vendorId,
      responseText
    );

    res.json({
      success: true,
      data: proposal,
      message: 'Vendor response processed successfully',
    });
  } catch (error) {
    next(error);
  }
});

export default router;
