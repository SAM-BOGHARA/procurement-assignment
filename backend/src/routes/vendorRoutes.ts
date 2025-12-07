import { Router, Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// Create vendor
router.post('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const vendor = await prisma.vendor.create({
      data: req.body,
    });

    res.status(201).json({
      success: true,
      data: vendor,
    });
  } catch (error) {
    next(error);
  }
});

// Get all vendors
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const vendors = await prisma.vendor.findMany({
      orderBy: { name: 'asc' },
      include: {
        _count: {
          select: { proposals: true },
        },
      },
    });

    res.json({
      success: true,
      data: vendors,
    });
  } catch (error) {
    next(error);
  }
});

// Get vendor by ID
router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const vendor = await prisma.vendor.findUnique({
      where: { id },
      include: {
        proposals: {
          include: {
            rfp: true,
          },
        },
      },
    });

    if (!vendor) {
      return res.status(404).json({
        success: false,
        error: 'Vendor not found',
      });
    }

    res.json({
      success: true,
      data: vendor,
    });
  } catch (error) {
    next(error);
  }
});

// Update vendor
router.put('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const vendor = await prisma.vendor.update({
      where: { id },
      data: req.body,
    });

    res.json({
      success: true,
      data: vendor,
    });
  } catch (error) {
    next(error);
  }
});

// Delete vendor
router.delete('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    
    // Check if vendor has any proposals
    const proposalCount = await prisma.proposal.count({
      where: { vendorId: id },
    });

    if (proposalCount > 0) {
      return res.status(400).json({
        success: false,
        error: `Cannot delete vendor with ${proposalCount} existing proposal${proposalCount > 1 ? 's' : ''}. Please delete the proposals first.`,
      });
    }

    await prisma.vendor.delete({
      where: { id },
    });

    res.json({
      success: true,
      message: 'Vendor deleted successfully',
    });
  } catch (error) {
    next(error);
  }
});

export default router;
