// Route: /api/product-interest
import { Router } from 'express';
import ProductInterest from '../models/ProductInterest.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', requireAuth, async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.company_id) filter.company_id = req.query.company_id;
    if (req.query.product_id) filter.product_id = req.query.product_id;
    const interests = await ProductInterest.find(filter);
    res.json(interests);
  } catch (err) { next(err); }
});

// PUT — upsert by company+product
router.put('/', requireAuth, async (req, res, next) => {
  try {
    const { company_id, product_id, interest_level, notes } = req.body;
    if (!company_id || !product_id || !interest_level) {
      return res.status(400).json({ error: 'company_id, product_id, and interest_level are required' });
    }
    const interest = await ProductInterest.findOneAndUpdate(
      { company_id, product_id },
      { interest_level, notes: notes || '', last_updated_at: new Date() },
      { upsert: true, new: true, runValidators: true }
    );
    res.json(interest);
  } catch (err) { next(err); }
});

export default router;
