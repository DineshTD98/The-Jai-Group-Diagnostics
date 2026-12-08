// Route: /api/activities
import { Router } from 'express';
import Activity from '../models/Activity.js';
import Company from '../models/Company.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', requireAuth, async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.company_id) filter.company_id = req.query.company_id;
    if (req.query.project_id) filter.project_id = req.query.project_id;
    const activities = await Activity.find(filter).sort({ activity_date: -1 });
    res.json(activities);
  } catch (err) { next(err); }
});

router.get('/:id', requireAuth, async (req, res, next) => {
  try {
    const activity = await Activity.findById(req.params.id);
    if (!activity) return res.status(404).json({ error: 'Activity not found' });
    res.json(activity);
  } catch (err) { next(err); }
});

router.post('/', requireAuth, async (req, res, next) => {
  try {
    const activity = await Activity.create(req.body);
    // Auto-update company last_contact_date
    if (req.body.company_id && req.body.activity_date) {
      await Company.findByIdAndUpdate(req.body.company_id, {
        last_contact_date: new Date(req.body.activity_date),
      });
    }
    res.status(201).json(activity);
  } catch (err) { next(err); }
});

router.patch('/:id', requireAuth, async (req, res, next) => {
  try {
    const activity = await Activity.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!activity) return res.status(404).json({ error: 'Activity not found' });
    res.json(activity);
  } catch (err) { next(err); }
});

router.delete('/:id', requireAuth, async (req, res, next) => {
  try {
    await Activity.findByIdAndDelete(req.params.id);
    res.json({ success: true, id: req.params.id });
  } catch (err) { next(err); }
});

export default router;
