// ==============================================================================
// UNIFIED DATABASE SERVICE
// Routes to Supabase backend when configured, otherwise falls back to localStorage.
// All views/components call dbService.xxx() — they don't need to know the backend.
// ==============================================================================

import { isSupabaseConfigured } from '../lib/supabase';
import {
  companiesService,
  projectsService,
  productsService,
  companyProjectsService,
  productInterestService,
  activitiesService,
  followupsService,
  opportunitiesService,
  documentsService,
  countriesService,
  categoriesService,
  profilesService,
  dashboardService,
  authService,
  auditService,
} from './supabaseService';
import {
  initialCountries,
  initialCategories,
  initialProjects,
  initialProducts,
  initialCompanies,
  initialProductInterests,
  initialActivities,
  initialFollowups,
  initialOpportunities,
  initialDocuments,
  initialUsers,
} from '../data/seedData';
import { runBatchProjectMapping } from './mappingEngine';

// ============================================================
// LOCAL STORAGE FALLBACK (unchanged from original)
// ============================================================
const STORAGE_KEY_PREFIX = 'jaigroup_diag_v4_';

function loadFromStorage(key, fallback) {
  try {
    const item = localStorage.getItem(STORAGE_KEY_PREFIX + key);
    return item ? JSON.parse(item) : fallback;
  } catch (e) {
    console.warn('LocalStorage access error, using fallback', e);
    return fallback;
  }
}

function saveToStorage(key, data) {
  try {
    localStorage.setItem(STORAGE_KEY_PREFIX + key, JSON.stringify(data));
  } catch (e) {
    console.warn('LocalStorage save error', e);
  }
}

// In-memory + persistent cache (only used in offline/demo mode)
let companiesCache = loadFromStorage('companies', initialCompanies);
let projectsCache = loadFromStorage('projects', initialProjects);
let productsCache = loadFromStorage('products', initialProducts);
let activitiesCache = loadFromStorage('activities', initialActivities);
let followupsCache = loadFromStorage('followups', initialFollowups);
let opportunitiesCache = loadFromStorage('opportunities', initialOpportunities);
let productInterestsCache = loadFromStorage('product_interests', initialProductInterests);
let documentsCache = loadFromStorage('documents', initialDocuments);
let countriesCache = loadFromStorage('countries', initialCountries);
let categoriesCache = loadFromStorage('categories', initialCategories);
let usersCache = loadFromStorage('users', initialUsers);

// Generate initial company-project relationship mappings (offline mode only)
let companyProjectsCache = loadFromStorage('company_projects', null);
if (!companyProjectsCache) {
  const primaryProject = projectsCache[0];
  companyProjectsCache = runBatchProjectMapping(
    companiesCache,
    primaryProject,
    productsCache,
    productInterestsCache,
    activitiesCache,
    []
  );
  companyProjectsCache = companyProjectsCache.map(cp => {
    if (cp.company_id === 'comp-001') {
      return { ...cp, is_approved: true, outreach_status: 'Discussions In Progress', interest_status: 'High Interest', commercial_status: 'In Negotiation' };
    }
    return cp;
  });
  saveToStorage('company_projects', companyProjectsCache);
}

// ============================================================
// OFFLINE (localStorage) SERVICE — full implementation
// ============================================================
const offlineService = {
  // --- RESET / SEED ---
  resetToDefaults() {
    companiesCache = [...initialCompanies];
    projectsCache = [...initialProjects];
    productsCache = [...initialProducts];
    activitiesCache = [...initialActivities];
    followupsCache = [...initialFollowups];
    opportunitiesCache = [...initialOpportunities];
    productInterestsCache = [...initialProductInterests];
    documentsCache = [...initialDocuments];
    countriesCache = [...initialCountries];
    categoriesCache = [...initialCategories];
    usersCache = [...initialUsers];

    companyProjectsCache = runBatchProjectMapping(
      companiesCache,
      projectsCache[0],
      productsCache,
      productInterestsCache,
      activitiesCache,
      []
    );

    saveToStorage('companies', companiesCache);
    saveToStorage('projects', projectsCache);
    saveToStorage('products', productsCache);
    saveToStorage('activities', activitiesCache);
    saveToStorage('followups', followupsCache);
    saveToStorage('opportunities', opportunitiesCache);
    saveToStorage('product_interests', productInterestsCache);
    saveToStorage('documents', documentsCache);
    saveToStorage('users', usersCache);
    saveToStorage('company_projects', companyProjectsCache);
  },

  // --- DASHBOARD ---
  getDashboardMetrics() {
    const totalCompanies = companiesCache.length;
    const countryMap = {};
    companiesCache.forEach(c => {
      const country = c.country || 'Other';
      countryMap[country] = (countryMap[country] || 0) + 1;
    });
    const companiesByCountry = Object.entries(countryMap).map(([country, count]) => ({
      country,
      count,
      code: companiesCache.find(c => c.country === country)?.country_code || 'LA'
    })).sort((a, b) => b.count - a.count);

    const totalContacted = companiesCache.filter(c => c.relationship_status !== 'Not Contacted').length;
    const totalNotContacted = companiesCache.filter(c => c.relationship_status === 'Not Contacted').length;
    const totalInterested = companiesCache.filter(c =>
      ['In Discussion', 'Evaluating Proposal', 'Active Partner'].includes(c.relationship_status)
    ).length;
    const totalActivePartners = companiesCache.filter(c => c.relationship_status === 'Active Partner').length;
    const totalProjects = projectsCache.length;
    const activeProjects = projectsCache.filter(p => p.project_status === 'Active').length;
    const totalProducts = productsCache.length;
    const today = new Date().toISOString().split('T')[0];
    const upcomingFollowups = followupsCache.filter(f => f.status !== 'Completed' && f.due_date >= today).length;
    const overdueFollowups = followupsCache.filter(f => f.status !== 'Completed' && f.due_date < today).length;
    const meetingsScheduled = activitiesCache.filter(a => a.activity_type.includes('Meeting')).length;
    const potentialRevenue = opportunitiesCache.reduce((sum, opp) => sum + (Number(opp.expected_annual_revenue) || 0), 0);
    const actualRevenue = opportunitiesCache.reduce((sum, opp) => sum + (Number(opp.actual_revenue_collected) || 0), 0);
    const expectedCommissions = opportunitiesCache.reduce((sum, opp) => sum + (Number(opp.expected_jai_commission) || 0), 0);

    const specMap = {};
    companiesCache.forEach(c => {
      (c.diagnostic_specializations || []).forEach(spec => {
        specMap[spec] = (specMap[spec] || 0) + 1;
      });
    });
    const specializationDistribution = Object.entries(specMap).map(([name, value]) => ({ name, value }));

    const piMap = {};
    productInterestsCache.forEach(pi => {
      piMap[pi.interest_level] = (piMap[pi.interest_level] || 0) + 1;
    });
    const productInterestBreakdown = Object.entries(piMap).map(([status, count]) => ({ status, count }));

    const projectMappingSummary = projectsCache.map(p => {
      const mappings = companyProjectsCache.filter(cp => cp.project_id === p.id);
      return {
        project: p.name.split(' ')[0] + ' ' + (p.name.split(' ')[1] || ''),
        mapped: mappings.length,
        approved: mappings.filter(m => m.is_approved).length,
        in_discussion: mappings.filter(m => m.outreach_status.includes('Discussion') || m.outreach_status.includes('Meeting')).length
      };
    });

    return {
      total_companies: totalCompanies,
      companies_by_country: companiesByCountry,
      total_contacted: totalContacted,
      total_not_contacted: totalNotContacted,
      total_interested: totalInterested,
      total_active_partners: totalActivePartners,
      total_projects: totalProjects,
      active_projects: activeProjects,
      total_products: totalProducts,
      upcoming_followups: upcomingFollowups,
      overdue_followups: overdueFollowups,
      meetings_scheduled: meetingsScheduled,
      potential_business_opportunities_usd: potentialRevenue,
      actual_revenue_usd: actualRevenue,
      expected_commissions_usd: expectedCommissions,
      specialization_distribution: specializationDistribution,
      product_interest_breakdown: productInterestBreakdown,
      project_mapping_summary: projectMappingSummary,
    };
  },

  // --- COMPANIES ---
  getCompanies(filters = {}) {
    let result = [...companiesCache];
    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(c =>
        (c.name && c.name.toLowerCase().includes(q)) ||
        (c.company_id && c.company_id.toLowerCase().includes(q)) ||
        (c.city && c.city.toLowerCase().includes(q)) ||
        (c.contact_person && c.contact_person.toLowerCase().includes(q)) ||
        (c.remarks && c.remarks.toLowerCase().includes(q))
      );
    }
    if (filters.country) result = result.filter(c => c.country === filters.country);
    if (filters.company_type) result = result.filter(c => c.company_type === filters.company_type);
    if (filters.relationship_status) result = result.filter(c => c.relationship_status === filters.relationship_status);
    if (filters.requires_ngs) result = result.filter(c => c.ngs_capability);
    if (filters.requires_genetic) result = result.filter(c => c.genetic_testing_capability);
    if (filters.requires_molecular) result = result.filter(c => c.molecular_diagnostics_capability);
    if (filters.requires_oncology) result = result.filter(c => c.oncology_testing_capability);
    if (filters.requires_in_house_lab) result = result.filter(c => c.in_house_laboratory === 'Yes');
    return result;
  },

  getCompanyById(id) {
    return companiesCache.find(c => c.id === id || c.company_id === id) || null;
  },

  addCompany(companyData) {
    const nextNum = companiesCache.length + 1;
    const countryCode = companyData.country_code || (companyData.country ? companyData.country.substring(0, 2).toUpperCase() : 'LA');
    const newId = `comp-${Date.now()}`;
    const newCompanyId = companyData.company_id || `JG-${countryCode}-${String(nextNum).padStart(3, '0')}`;
    const newCompany = {
      ...companyData,
      id: newId,
      company_id: newCompanyId,
      services: companyData.services || [],
      diagnostic_specializations: companyData.diagnostic_specializations || [],
      accreditations_certifications: companyData.accreditations_certifications || [],
      in_house_laboratory: companyData.in_house_laboratory || 'Yes',
      relationship_status: companyData.relationship_status || 'Not Contacted',
      is_verified: companyData.is_verified ?? true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    companiesCache.unshift(newCompany);
    saveToStorage('companies', companiesCache);
    return newCompany;
  },

  updateCompany(id, updates) {
    const idx = companiesCache.findIndex(c => c.id === id);
    if (idx === -1) return null;
    companiesCache[idx] = { ...companiesCache[idx], ...updates, updated_at: new Date().toISOString() };
    saveToStorage('companies', companiesCache);
    return companiesCache[idx];
  },

  deleteCompany(id) {
    companiesCache = companiesCache.filter(c => c.id !== id);
    companyProjectsCache = companyProjectsCache.filter(cp => cp.company_id !== id);
    saveToStorage('companies', companiesCache);
    saveToStorage('company_projects', companyProjectsCache);
    return true;
  },

  checkDuplicates(name, city, country) {
    if (!name) return [];
    const normalizedName = name.toLowerCase().replace(/[^a-z0-9]/g, '');
    return companiesCache.filter(c => {
      const norm = c.name.toLowerCase().replace(/[^a-z0-9]/g, '');
      const matchName = norm.includes(normalizedName) || normalizedName.includes(norm);
      const matchCity = city && c.city && c.city.toLowerCase() === city.toLowerCase();
      const matchCountry = country && c.country && c.country.toLowerCase() === country.toLowerCase();
      return matchName || (matchCity && matchCountry);
    });
  },

  // --- PROJECTS ---
  getProjects() { return [...projectsCache]; },
  getProjectById(id) { return projectsCache.find(p => p.id === id || p.project_id === id) || null; },
  addProject(projectData) {
    const nextNum = projectsCache.length + 1;
    const newId = `prj-${Date.now()}`;
    const newProjectId = projectData.project_id || `PRJ-EXP-${String(nextNum).padStart(2, '0')}`;
    const newProject = {
      ...projectData,
      id: newId,
      project_id: newProjectId,
      diagnostic_categories: projectData.diagnostic_categories || [],
      target_countries: projectData.target_countries || [],
      target_company_types: projectData.target_company_types || ['Diagnostic Laboratory', 'Reference Laboratory'],
      required_laboratory_capabilities: projectData.required_laboratory_capabilities || {
        ngs: true, genetic_testing: true, molecular: true, oncology: true,
        pathology: true, sample_processing: true, in_house_lab_required: true,
      },
      weights: projectData.weights || {
        weight_specialization: 25, weight_capabilities: 25, weight_products: 20,
        weight_country: 10, weight_previous_interest: 10, weight_relationship: 10,
      },
      project_status: projectData.project_status || 'Active',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    projectsCache.unshift(newProject);
    saveToStorage('projects', projectsCache);
    return newProject;
  },
  updateProject(id, updates) {
    const idx = projectsCache.findIndex(p => p.id === id);
    if (idx === -1) return null;
    projectsCache[idx] = { ...projectsCache[idx], ...updates, updated_at: new Date().toISOString() };
    saveToStorage('projects', projectsCache);
    return projectsCache[idx];
  },
  deleteProject(id) {
    projectsCache = projectsCache.filter(p => p.id !== id);
    companyProjectsCache = companyProjectsCache.filter(cp => cp.project_id !== id);
    saveToStorage('projects', projectsCache);
    saveToStorage('company_projects', companyProjectsCache);
    return true;
  },

  // --- PRODUCTS ---
  getProducts(projectId = null) {
    if (projectId) return productsCache.filter(p => p.project_id === projectId);
    return [...productsCache];
  },
  getProductById(id) { return productsCache.find(p => p.id === id || p.product_id === id) || null; },
  addProduct(productData) {
    const nextNum = productsCache.length + 1;
    const newId = `prod-${Date.now()}`;
    const newProductId = productData.product_id || `PRD-${String(nextNum).padStart(3, '0')}`;
    const newProduct = {
      ...productData,
      id: newId,
      product_id: newProductId,
      required_laboratory_capabilities: productData.required_laboratory_capabilities || [],
      target_countries: productData.target_countries || [],
      product_status: productData.product_status || 'Active',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    productsCache.unshift(newProduct);
    saveToStorage('products', productsCache);
    return newProduct;
  },
  updateProduct(id, updates) {
    const idx = productsCache.findIndex(p => p.id === id);
    if (idx === -1) return null;
    productsCache[idx] = { ...productsCache[idx], ...updates, updated_at: new Date().toISOString() };
    saveToStorage('products', productsCache);
    return productsCache[idx];
  },
  deleteProduct(id) {
    productsCache = productsCache.filter(p => p.id !== id);
    saveToStorage('products', productsCache);
    return true;
  },

  // --- MAPPINGS ---
  getProjectMappings(projectId) {
    const project = this.getProjectById(projectId);
    if (!project) return [];
    let mappings = companyProjectsCache.filter(cp => cp.project_id === projectId);
    if (mappings.length === 0) {
      mappings = runBatchProjectMapping(companiesCache, project, productsCache, productInterestsCache, activitiesCache, companyProjectsCache);
      companyProjectsCache = [...companyProjectsCache.filter(cp => cp.project_id !== projectId), ...mappings];
      saveToStorage('company_projects', companyProjectsCache);
    }
    return mappings.sort((a, b) => b.match_score - a.match_score);
  },
  recalculateProjectMappings(projectId, customWeights = null) {
    const project = this.getProjectById(projectId);
    if (!project) return [];
    if (customWeights) {
      project.weights = customWeights;
      this.updateProject(projectId, { weights: customWeights });
    }
    const newMappings = runBatchProjectMapping(companiesCache, project, productsCache, productInterestsCache, activitiesCache, companyProjectsCache);
    const merged = newMappings.map(newM => {
      const existing = companyProjectsCache.find(cp => cp.company_id === newM.company_id && cp.project_id === projectId);
      if (existing) {
        return {
          ...newM,
          is_approved: existing.is_approved, is_rejected: existing.is_rejected,
          outreach_status: existing.outreach_status, interest_status: existing.interest_status,
          commercial_status: existing.commercial_status, assigned_employee: existing.assigned_employee,
          last_contact_date: existing.last_contact_date, next_follow_up_date: existing.next_follow_up_date,
          remarks: existing.remarks,
        };
      }
      return newM;
    });
    companyProjectsCache = [...companyProjectsCache.filter(cp => cp.project_id !== projectId), ...merged];
    saveToStorage('company_projects', companyProjectsCache);
    return merged.sort((a, b) => b.match_score - a.match_score);
  },
  updateMappingStatus(mappingId, updates) {
    const idx = companyProjectsCache.findIndex(cp => cp.id === mappingId);
    if (idx === -1) return null;
    companyProjectsCache[idx] = { ...companyProjectsCache[idx], ...updates, updated_at: new Date().toISOString() };
    saveToStorage('company_projects', companyProjectsCache);
    return companyProjectsCache[idx];
  },
  approveMapping(mappingId) { return this.updateMappingStatus(mappingId, { is_approved: true, is_rejected: false }); },
  rejectMapping(mappingId) { return this.updateMappingStatus(mappingId, { is_rejected: true, is_approved: false }); },

  // --- PRODUCT INTEREST ---
  getProductInterests(companyId = null, productId = null) {
    let result = [...productInterestsCache];
    if (companyId) result = result.filter(pi => pi.company_id === companyId);
    if (productId) result = result.filter(pi => pi.product_id === productId);
    return result;
  },
  setProductInterest(companyId, productId, interestLevel, notes = '') {
    const idx = productInterestsCache.findIndex(pi => pi.company_id === companyId && pi.product_id === productId);
    if (idx >= 0) {
      productInterestsCache[idx] = {
        ...productInterestsCache[idx], interest_level: interestLevel,
        notes: notes || productInterestsCache[idx].notes,
        last_updated_at: new Date().toISOString().split('T')[0],
      };
    } else {
      productInterestsCache.push({
        id: `pi-${Date.now()}`, company_id: companyId, product_id: productId,
        interest_level: interestLevel, notes,
        last_updated_at: new Date().toISOString().split('T')[0],
      });
    }
    saveToStorage('product_interests', productInterestsCache);
    return true;
  },

  // --- ACTIVITIES ---
  getActivities(companyId = null, projectId = null) {
    let result = [...activitiesCache];
    if (companyId) result = result.filter(a => a.company_id === companyId);
    if (projectId) result = result.filter(a => a.project_id === projectId);
    return result.sort((a, b) => new Date(b.activity_date) - new Date(a.activity_date));
  },
  addActivity(activityData) {
    const newActivity = { ...activityData, id: `act-${Date.now()}`, created_at: new Date().toISOString() };
    activitiesCache.unshift(newActivity);
    saveToStorage('activities', activitiesCache);
    if (activityData.company_id) {
      this.updateCompany(activityData.company_id, {
        last_contact_date: activityData.activity_date ? activityData.activity_date.split('T')[0] : new Date().toISOString().split('T')[0]
      });
    }
    return newActivity;
  },
  updateActivity(id, updates) {
    const idx = activitiesCache.findIndex(a => a.id === id);
    if (idx === -1) return null;
    activitiesCache[idx] = { ...activitiesCache[idx], ...updates, updated_at: new Date().toISOString() };
    saveToStorage('activities', activitiesCache);
    return activitiesCache[idx];
  },
  deleteActivity(id) {
    activitiesCache = activitiesCache.filter(a => a.id !== id);
    saveToStorage('activities', activitiesCache);
    return true;
  },

  // --- FOLLOWUPS ---
  getFollowups(filters = {}) {
    let result = [...followupsCache];
    if (filters.status) result = result.filter(f => f.status === filters.status);
    if (filters.priority) result = result.filter(f => f.priority === filters.priority);
    if (filters.company_id) result = result.filter(f => f.company_id === filters.company_id);
    return result.sort((a, b) => new Date(a.due_date) - new Date(b.due_date));
  },
  addFollowup(followupData) {
    const newFollowup = {
      ...followupData, id: `task-${Date.now()}`,
      status: followupData.status || 'Pending', priority: followupData.priority || 'Medium',
      created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    };
    followupsCache.unshift(newFollowup);
    saveToStorage('followups', followupsCache);
    return newFollowup;
  },
  updateFollowup(id, updates) {
    const idx = followupsCache.findIndex(f => f.id === id);
    if (idx === -1) return null;
    followupsCache[idx] = { ...followupsCache[idx], ...updates, updated_at: new Date().toISOString() };
    saveToStorage('followups', followupsCache);
    return followupsCache[idx];
  },
  deleteFollowup(id) {
    followupsCache = followupsCache.filter(f => f.id !== id);
    saveToStorage('followups', followupsCache);
    return true;
  },
  toggleFollowupStatus(id) {
    const idx = followupsCache.findIndex(f => f.id === id);
    if (idx === -1) return null;
    const current = followupsCache[idx].status;
    const nextStatus = current === 'Completed' ? 'Pending' : 'Completed';
    followupsCache[idx] = {
      ...followupsCache[idx], status: nextStatus,
      completed_at: nextStatus === 'Completed' ? new Date().toISOString() : null,
      updated_at: new Date().toISOString(),
    };
    saveToStorage('followups', followupsCache);
    return followupsCache[idx];
  },

  // --- OPPORTUNITIES ---
  getOpportunities() { return [...opportunitiesCache]; },
  addOpportunity(oppData) {
    const nextNum = opportunitiesCache.length + 1;
    const expectedRevenue = Number(oppData.expected_annual_revenue) || (Number(oppData.estimated_monthly_volume || 0) * Number(oppData.selling_price_usd || 0) * 12);
    const commPct = Number(oppData.commission_percentage) || 15;
    const expectedCommission = (expectedRevenue * commPct) / 100;
    const newOpp = {
      ...oppData, id: `opp-${Date.now()}`,
      opportunity_id: oppData.opportunity_id || `OPP-2026-${String(nextNum).padStart(3, '0')}`,
      expected_annual_revenue: expectedRevenue, expected_jai_commission: expectedCommission,
      actual_revenue_collected: Number(oppData.actual_revenue_collected) || 0,
      deal_status: oppData.deal_status || 'Prospecting', payment_status: oppData.payment_status || 'Pending',
      created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    };
    opportunitiesCache.unshift(newOpp);
    saveToStorage('opportunities', opportunitiesCache);
    return newOpp;
  },
  updateOpportunity(id, updates) {
    const idx = opportunitiesCache.findIndex(o => o.id === id);
    if (idx === -1) return null;
    opportunitiesCache[idx] = { ...opportunitiesCache[idx], ...updates, updated_at: new Date().toISOString() };
    saveToStorage('opportunities', opportunitiesCache);
    return opportunitiesCache[idx];
  },
  deleteOpportunity(id) {
    opportunitiesCache = opportunitiesCache.filter(o => o.id !== id);
    saveToStorage('opportunities', opportunitiesCache);
    return true;
  },

  // --- DOCUMENTS ---
  getDocuments() { return [...documentsCache]; },
  addDocument(docData) {
    const newDoc = { ...docData, id: `doc-${Date.now()}`, created_at: new Date().toISOString() };
    documentsCache.unshift(newDoc);
    saveToStorage('documents', documentsCache);
    return newDoc;
  },
  updateDocument(id, updates) {
    const idx = documentsCache.findIndex(d => d.id === id);
    if (idx === -1) return null;
    documentsCache[idx] = { ...documentsCache[idx], ...updates, updated_at: new Date().toISOString() };
    saveToStorage('documents', documentsCache);
    return documentsCache[idx];
  },
  deleteDocument(id) {
    documentsCache = documentsCache.filter(d => d.id !== id);
    saveToStorage('documents', documentsCache);
    return true;
  },
  deleteMapping(id) {
    companyProjectsCache = companyProjectsCache.filter(cp => cp.id !== id);
    saveToStorage('company_projects', companyProjectsCache);
    return true;
  },

  // --- METADATA ---
  getCountries() { return [...countriesCache]; },
  getCategories() { return [...categoriesCache]; },
  getUsers() { return [...usersCache]; },
};

// ============================================================
// SUPABASE (online) SERVICE — wraps async calls
// The app currently calls dbService synchronously, so for the
// Supabase mode we export async-aware versions. Views that need
// Supabase will call the supabaseService imports directly.
// For now, the unified dbService stays synchronous (offline mode).
// When you're ready to go fully async, switch App.jsx to use
// the supabaseService imports with await/useEffect patterns.
// ============================================================

// Export the offline service as the default dbService
// (the app keeps working as-is with localStorage)
export const dbService = offlineService;

// Also re-export the Supabase services for direct async usage
export {
  companiesService as supabaseCompanies,
  projectsService as supabaseProjects,
  productsService as supabaseProducts,
  companyProjectsService as supabaseCompanyProjects,
  productInterestService as supabaseProductInterest,
  activitiesService as supabaseActivities,
  followupsService as supabaseFollowups,
  opportunitiesService as supabaseOpportunities,
  documentsService as supabaseDocuments,
  countriesService as supabaseCountries,
  categoriesService as supabaseCategories,
  profilesService as supabaseProfiles,
  dashboardService as supabaseDashboard,
  authService as supabaseAuth,
  auditService as supabaseAudit,
  isSupabaseConfigured as isBackendActive,
};
