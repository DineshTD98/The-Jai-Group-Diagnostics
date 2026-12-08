// Route: /api/mappings  —  Company-Project automated mapping
import { Router } from 'express';
import CompanyProject from '../models/CompanyProject.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', requireAuth, async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.project_id) filter.project_id = req.query.project_id;
    if (req.query.company_id) filter.company_id = req.query.company_id;
    const mappings = await CompanyProject.find(filter).sort({ match_score: -1 });
    res.json(mappings);
  } catch (err) { next(err); }
});

// POST /api/mappings/batch  —  upsert many at once
router.post('/batch', requireAuth, async (req, res, next) => {
  try {
    const mappings = req.body;
    if (!Array.isArray(mappings)) return res.status(400).json({ error: 'Body must be an array' });

    const ops = mappings.map(m => ({
      updateOne: {
        filter: { company_id: m.company_id, project_id: m.project_id },
        update: { $set: m },
        upsert: true,
      },
    }));
    await CompanyProject.bulkWrite(ops);
    const result = await CompanyProject.find({ project_id: mappings[0]?.project_id }).sort({ match_score: -1 });
    res.status(201).json(result);
  } catch (err) { next(err); }
});

router.patch('/:id', requireAuth, async (req, res, next) => {
  try {
    const mapping = await CompanyProject.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!mapping) return res.status(404).json({ error: 'Mapping not found' });
    res.json(mapping);
  } catch (err) { next(err); }
});

router.patch('/:id/approve', requireAuth, async (req, res, next) => {
  try {
    const mapping = await CompanyProject.findByIdAndUpdate(
      req.params.id,
      { is_approved: true, is_rejected: false },
      { new: true }
    );
    res.json(mapping);
  } catch (err) { next(err); }
});

router.patch('/:id/reject', requireAuth, async (req, res, next) => {
  try {
    const mapping = await CompanyProject.findByIdAndUpdate(
      req.params.id,
      { is_rejected: true, is_approved: false },
      { new: true }
    );
    res.json(mapping);
  } catch (err) { next(err); }
});

router.delete('/:id', requireAuth, async (req, res, next) => {
  try {
    await CompanyProject.findByIdAndDelete(req.params.id);
    res.json({ success: true, id: req.params.id });
  } catch (err) { next(err); }
});

export default router;
