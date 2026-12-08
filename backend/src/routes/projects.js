// Route: /api/projects
import { Router } from 'express';
import Project from '../models/Project.js';
import CompanyProject from '../models/CompanyProject.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

// GET /api/projects
router.get('/', requireAuth, async (req, res, next) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (err) { next(err); }
});

// GET /api/projects/:id
router.get('/:id', requireAuth, async (req, res, next) => {
  try {
    const project = await Project.findOne({
      $or: [{ _id: req.params.id.match(/^[0-9a-fA-F]{24}$/) ? req.params.id : null }, { project_id: req.params.id }]
    });
    if (!project) return res.status(404).json({ error: 'Project not found' });
    res.json(project);
  } catch (err) { next(err); }
});

// POST /api/projects
router.post('/', requireAuth, async (req, res, next) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json(project);
  } catch (err) { next(err); }
});

// PATCH /api/projects/:id
router.patch('/:id', requireAuth, async (req, res, next) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!project) return res.status(404).json({ error: 'Project not found' });
    res.json(project);
  } catch (err) { next(err); }
});

// DELETE /api/projects/:id
router.delete('/:id', requireAuth, async (req, res, next) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    // Also delete associated mappings
    await CompanyProject.deleteMany({ project_id: req.params.id });
    res.json({ success: true, id: req.params.id });
  } catch (err) { next(err); }
});

// GET /api/projects/:id/mappings
router.get('/:id/mappings', requireAuth, async (req, res, next) => {
  try {
    const mappings = await CompanyProject.find({ project_id: req.params.id }).sort({ match_score: -1 });
    res.json(mappings);
  } catch (err) { next(err); }
});

export default router;
