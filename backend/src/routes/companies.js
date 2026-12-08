// Route: /api/companies
import { Router } from 'express';
import Company from '../models/Company.js';
import Activity from '../models/Activity.js';
import CompanyProject from '../models/CompanyProject.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

// GET /api/companies
router.get('/', requireAuth, async (req, res, next) => {
  try {
    const { search, country, company_type, relationship_status,
            requires_ngs, requires_genetic, requires_molecular,
            requires_oncology, requires_in_house_lab } = req.query;

    const filter = {};
    if (search) filter.$text = { $search: search };
    if (country) filter.country = country;
    if (company_type) filter.company_type = company_type;
    if (relationship_status) filter.relationship_status = relationship_status;
    if (requires_ngs === 'true') filter.ngs_capability = true;
    if (requires_genetic === 'true') filter.genetic_testing_capability = true;
    if (requires_molecular === 'true') filter.molecular_diagnostics_capability = true;
    if (requires_oncology === 'true') filter.oncology_testing_capability = true;
    if (requires_in_house_lab === 'true') filter.in_house_laboratory = 'Yes';

    const companies = await Company.find(filter).sort({ createdAt: -1 });
    res.json(companies);
  } catch (err) { next(err); }
});

// GET /api/companies/:id
router.get('/:id', requireAuth, async (req, res, next) => {
  try {
    const company = await Company.findOne({
      $or: [{ _id: req.params.id.match(/^[0-9a-fA-F]{24}$/) ? req.params.id : null }, { company_id: req.params.id }]
    });
    if (!company) return res.status(404).json({ error: 'Company not found' });
    res.json(company);
  } catch (err) { next(err); }
});

// POST /api/companies
router.post('/', requireAuth, async (req, res, next) => {
  try {
    const company = await Company.create(req.body);
    res.status(201).json(company);
  } catch (err) { next(err); }
});

// PATCH /api/companies/:id
router.patch('/:id', requireAuth, async (req, res, next) => {
  try {
    const company = await Company.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!company) return res.status(404).json({ error: 'Company not found' });
    res.json(company);
  } catch (err) { next(err); }
});

// DELETE /api/companies/:id
router.delete('/:id', requireAuth, async (req, res, next) => {
  try {
    await Company.findByIdAndDelete(req.params.id);
    res.json({ success: true, id: req.params.id });
  } catch (err) { next(err); }
});

// GET /api/companies/:id/activities
router.get('/:id/activities', requireAuth, async (req, res, next) => {
  try {
    const activities = await Activity.find({ company_id: req.params.id }).sort({ activity_date: -1 });
    res.json(activities);
  } catch (err) { next(err); }
});

// GET /api/companies/:id/projects
router.get('/:id/projects', requireAuth, async (req, res, next) => {
  try {
    const mappings = await CompanyProject.find({ company_id: req.params.id }).sort({ match_score: -1 });
    res.json(mappings);
  } catch (err) { next(err); }
});

export default router;
