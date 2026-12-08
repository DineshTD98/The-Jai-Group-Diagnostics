// Route: /api/opportunities
import { Router } from 'express';
import Opportunity from '../models/Opportunity.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', requireAuth, async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.project_id) filter.project_id = req.query.project_id;
    if (req.query.company_id) filter.company_id = req.query.company_id;
    if (req.query.deal_status) filter.deal_status = req.query.deal_status;
    const opps = await Opportunity.find(filter).sort({ createdAt: -1 });
    res.json(opps);
  } catch (err) { next(err); }
});

router.get('/:id', requireAuth, async (req, res, next) => {
  try {
    const opp = await Opportunity.findById(req.params.id);
    if (!opp) return res.status(404).json({ error: 'Opportunity not found' });
    res.json(opp);
  } catch (err) { next(err); }
});

router.post('/', requireAuth, async (req, res, next) => {
  try {
    const opp = await Opportunity.create(req.body);
    res.status(201).json(opp);
  } catch (err) { next(err); }
});

router.patch('/:id', requireAuth, async (req, res, next) => {
  try {
    const opp = await Opportunity.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!opp) return res.status(404).json({ error: 'Opportunity not found' });
    res.json(opp);
  } catch (err) { next(err); }
});

router.delete('/:id', requireAuth, async (req, res, next) => {
  try {
    await Opportunity.findByIdAndDelete(req.params.id);
    res.json({ success: true, id: req.params.id });
  } catch (err) { next(err); }
});

export default router;
