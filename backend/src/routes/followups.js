// Route: /api/followups
import { Router } from 'express';
import Followup from '../models/Followup.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', requireAuth, async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.priority) filter.priority = req.query.priority;
    if (req.query.company_id) filter.company_id = req.query.company_id;
    const followups = await Followup.find(filter).sort({ due_date: 1 });
    res.json(followups);
  } catch (err) { next(err); }
});

router.get('/:id', requireAuth, async (req, res, next) => {
  try {
    const f = await Followup.findById(req.params.id);
    if (!f) return res.status(404).json({ error: 'Follow-up not found' });
    res.json(f);
  } catch (err) { next(err); }
});

router.post('/', requireAuth, async (req, res, next) => {
  try {
    const followup = await Followup.create(req.body);
    res.status(201).json(followup);
  } catch (err) { next(err); }
});

router.patch('/:id', requireAuth, async (req, res, next) => {
  try {
    const f = await Followup.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!f) return res.status(404).json({ error: 'Follow-up not found' });
    res.json(f);
  } catch (err) { next(err); }
});

// PATCH /api/followups/:id/toggle
router.patch('/:id/toggle', requireAuth, async (req, res, next) => {
  try {
    const f = await Followup.findById(req.params.id);
    if (!f) return res.status(404).json({ error: 'Follow-up not found' });
    const nextStatus = f.status === 'Completed' ? 'Pending' : 'Completed';
    f.status = nextStatus;
    f.completed_at = nextStatus === 'Completed' ? new Date() : null;
    await f.save();
    res.json(f);
  } catch (err) { next(err); }
});

router.delete('/:id', requireAuth, async (req, res, next) => {
  try {
    await Followup.findByIdAndDelete(req.params.id);
    res.json({ success: true, id: req.params.id });
  } catch (err) { next(err); }
});

export default router;
