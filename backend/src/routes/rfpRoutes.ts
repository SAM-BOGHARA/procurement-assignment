import { Router, Request, Response, NextFunction } from 'express';
import { rfpService } from '../services/rfpService';
import { proposalService } from '../services/proposalService';

const router = Router();

// Create RFP from natural language
router.post('/create', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { descriptionRaw } = req.body;

    if (!descriptionRaw || descriptionRaw.trim().length < 20) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a detailed description (at least 20 characters)',
      });
    }

    const rfp = await rfpService.createRFP(descriptionRaw);

    res.status(201).json({
      success: true,
      data: rfp,
    });
  } catch (error) {
    next(error);
  }
});

// Get all RFPs
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { status } = req.query;
    const rfps = await rfpService.getAllRFPs(status as string | undefined);

    res.json({
      success: true,
      data: rfps,
    });
  } catch (error) {
    next(error);
  }
});

// Get RFP by ID
router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const rfp = await rfpService.getRFPById(id);

    if (!rfp) {
      return res.status(404).json({
        success: false,
        error: 'RFP not found',
      });
    }

    res.json({
      success: true,
      data: rfp,
    });
  } catch (error) {
    next(error);
  }
});

// Update RFP
router.put('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const rfp = await rfpService.updateRFP(id, req.body);

    res.json({
      success: true,
      data: rfp,
    });
  } catch (error) {
    next(error);
  }
});

// Delete RFP
router.delete('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    await rfpService.deleteRFP(id);

    res.json({
      success: true,
      message: 'RFP deleted successfully',
    });
  } catch (error) {
    next(error);
  }
});

// Get comparison for RFP
router.get('/:id/comparison', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const comparison = await proposalService.getComparison(id);

    res.json({
      success: true,
      data: comparison,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
