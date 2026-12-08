// Route: /api/dashboard/metrics
import { Router } from 'express';
import Company from '../models/Company.js';
import Project from '../models/Project.js';
import Product from '../models/Product.js';
import Followup from '../models/Followup.js';
import Activity from '../models/Activity.js';
import Opportunity from '../models/Opportunity.js';
import ProductInterest from '../models/ProductInterest.js';
import CompanyProject from '../models/CompanyProject.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/metrics', requireAuth, async (req, res, next) => {
  try {
    const today = new Date().toISOString().split('T')[0];

    const [companies, projects, products, followups, activities, opportunities, productInterests, mappings] =
      await Promise.all([
        Company.find().lean(),
        Project.find().lean(),
        Product.find().lean(),
        Followup.find().lean(),
        Activity.find().lean(),
        Opportunity.find().lean(),
        ProductInterest.find().lean(),
        CompanyProject.find().lean(),
      ]);

    // Country distribution
    const countryMap = {};
    companies.forEach(c => {
      const country = c.country || 'Other';
      countryMap[country] = (countryMap[country] || 0) + 1;
    });
    const companiesByCountry = Object.entries(countryMap)
      .map(([country, count]) => ({ country, count }))
      .sort((a, b) => b.count - a.count);

    // Specialization distribution
    const specMap = {};
    companies.forEach(c => {
      (c.diagnostic_specializations || []).forEach(s => {
        specMap[s] = (specMap[s] || 0) + 1;
      });
    });

    // Product interest breakdown
    const piMap = {};
    productInterests.forEach(pi => { piMap[pi.interest_level] = (piMap[pi.interest_level] || 0) + 1; });

    // Project mapping summary
    const projectMappingSummary = projects.map(p => {
      const pm = mappings.filter(m => m.project_id === String(p._id) || m.project_id === p.project_id);
      return {
        project: p.name.split(' ').slice(0, 2).join(' '),
        mapped: pm.length,
        approved: pm.filter(m => m.is_approved).length,
        in_discussion: pm.filter(m => (m.outreach_status || '').match(/Discussion|Meeting/)).length,
      };
    });

    res.json({
      total_companies: companies.length,
      companies_by_country: companiesByCountry,
      total_contacted: companies.filter(c => c.relationship_status !== 'Not Contacted').length,
      total_not_contacted: companies.filter(c => c.relationship_status === 'Not Contacted').length,
      total_interested: companies.filter(c => ['In Discussion','Evaluating Proposal','Active Partner'].includes(c.relationship_status)).length,
      total_active_partners: companies.filter(c => c.relationship_status === 'Active Partner').length,
      total_projects: projects.length,
      active_projects: projects.filter(p => p.project_status === 'Active').length,
      total_products: products.length,
      upcoming_followups: followups.filter(f => f.status !== 'Completed' && new Date(f.due_date).toISOString().split('T')[0] >= today).length,
      overdue_followups: followups.filter(f => f.status !== 'Completed' && new Date(f.due_date).toISOString().split('T')[0] < today).length,
      meetings_scheduled: activities.filter(a => (a.activity_type || '').includes('Meeting')).length,
      potential_business_opportunities_usd: opportunities.reduce((s, o) => s + (o.expected_annual_revenue || 0), 0),
      actual_revenue_usd: opportunities.reduce((s, o) => s + (o.actual_revenue_collected || 0), 0),
      expected_commissions_usd: opportunities.reduce((s, o) => s + (o.expected_jai_commission || 0), 0),
      specialization_distribution: Object.entries(specMap).map(([name, value]) => ({ name, value })),
      product_interest_breakdown: Object.entries(piMap).map(([status, count]) => ({ status, count })),
      project_mapping_summary: projectMappingSummary,
    });
  } catch (err) { next(err); }
});

export default router;
