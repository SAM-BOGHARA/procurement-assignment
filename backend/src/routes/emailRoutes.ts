import { Router, Request, Response, NextFunction } from 'express';
import { emailService } from '../services/emailService';

const router = Router();

// Send RFP to vendors via email
router.post('/send-rfp', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { rfpId, vendorIds } = req.body;

    if (!rfpId || !vendorIds || !Array.isArray(vendorIds)) {
      return res.status(400).json({
        success: false,
        error: 'rfpId and vendorIds (array) are required',
      });
    }

    const result = await emailService.sendRFPToVendors(rfpId, vendorIds);

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
});

// Check for new emails
router.post('/check-inbox', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await emailService.checkInbox();

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
