// ==============================================================================
// Supabase Backend Service — Real PostgreSQL CRUD Operations
// When Supabase is configured, ALL reads/writes go through this service.
// When not configured, the app falls back to the localStorage-based db.js service.
// ==============================================================================

import { supabase, isSupabaseConfigured } from '../lib/supabase';

// ============================================================
// HELPER: Throw on Supabase error
// ============================================================
function throwIfError(result, context) {
  if (result.error) {
    console.error(`[Supabase] ${context}:`, result.error);
    throw new Error(`${context}: ${result.error.message}`);
  }
  return result.data;
}

// ============================================================
// AUTH SERVICE
// ============================================================
export const authService = {
  async signUp(email, password, fullName) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
      },
    });
    if (error) throw error;
    return data;
  },

  async signIn(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    return data;
  },

  async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  async getSession() {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    return data.session;
  },

  async getUser() {
    const { data, error } = await supabase.auth.getUser();
    if (error) throw error;
    return data.user;
  },

  onAuthStateChange(callback) {
    return supabase.auth.onAuthStateChange(callback);
  },
};

// ============================================================
// PROFILES SERVICE
// ============================================================
export const profilesService = {
  async getAll() {
    const result = await supabase
      .from('profiles')
      .select('*')
      .order('full_name');
    return throwIfError(result, 'getAll profiles');
  },

  async getById(id) {
    const result = await supabase
      .from('profiles')
      .select('*')
      .eq('id', id)
      .single();
    return throwIfError(result, 'getById profile');
  },

  async upsert(profileData) {
    const result = await supabase
      .from('profiles')
      .upsert(profileData, { onConflict: 'id' })
      .select()
      .single();
    return throwIfError(result, 'upsert profile');
  },
};

// ============================================================
// COUNTRIES SERVICE
// ============================================================
export const countriesService = {
  async getAll() {
    const result = await supabase
      .from('countries')
      .select('*')
      .order('name');
    return throwIfError(result, 'getAll countries');
  },

  async add(countryData) {
    const result = await supabase
      .from('countries')
      .insert(countryData)
      .select()
      .single();
    return throwIfError(result, 'add country');
  },
};

// ============================================================
// DIAGNOSTIC CATEGORIES SERVICE
// ============================================================
export const categoriesService = {
  async getAll() {
    const result = await supabase
      .from('diagnostic_categories')
      .select('*')
      .order('name');
    return throwIfError(result, 'getAll categories');
  },

  async add(categoryData) {
    const result = await supabase
      .from('diagnostic_categories')
      .insert(categoryData)
      .select()
      .single();
    return throwIfError(result, 'add category');
  },
};

// ============================================================
// COMPANIES SERVICE
// ============================================================
export const companiesService = {
  async getAll(filters = {}) {
    let query = supabase
      .from('companies')
      .select('*')
      .order('created_at', { ascending: false });

    if (filters.country) {
      query = query.eq('country', filters.country);
    }
    if (filters.company_type) {
      query = query.eq('company_type', filters.company_type);
    }
    if (filters.relationship_status) {
      query = query.eq('relationship_status', filters.relationship_status);
    }
    if (filters.search) {
      query = query.or(
        `name.ilike.%${filters.search}%,company_id.ilike.%${filters.search}%,city.ilike.%${filters.search}%,contact_person.ilike.%${filters.search}%`
      );
    }
    if (filters.requires_ngs) {
      query = query.eq('ngs_capability', true);
    }
    if (filters.requires_genetic) {
      query = query.eq('genetic_testing_capability', true);
    }
    if (filters.requires_molecular) {
      query = query.eq('molecular_diagnostics_capability', true);
    }
    if (filters.requires_oncology) {
      query = query.eq('oncology_testing_capability', true);
    }
    if (filters.requires_in_house_lab) {
      query = query.eq('in_house_laboratory', 'Yes');
    }

    const result = await query;
    return throwIfError(result, 'getAll companies');
  },

  async getById(id) {
    const result = await supabase
      .from('companies')
      .select('*')
      .or(`id.eq.${id},company_id.eq.${id}`)
      .single();
    return throwIfError(result, 'getById company');
  },

  async add(companyData) {
    const result = await supabase
      .from('companies')
      .insert({
        ...companyData,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .select()
      .single();
    return throwIfError(result, 'add company');
  },

  async update(id, updates) {
    const result = await supabase
      .from('companies')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();
    return throwIfError(result, 'update company');
  },

  async delete(id) {
    const result = await supabase
      .from('companies')
      .delete()
      .eq('id', id);
    return throwIfError(result, 'delete company');
  },

  async checkDuplicates(name, city, country) {
    if (!name) return [];
    const result = await supabase
      .from('companies')
      .select('id, company_id, name, city, country')
      .or(`name.ilike.%${name}%`);
    
    const data = throwIfError(result, 'checkDuplicates');
    return data.filter(c => {
      const matchCity = city && c.city && c.city.toLowerCase() === city.toLowerCase();
      const matchCountry = country && c.country && c.country.toLowerCase() === country.toLowerCase();
      return true || (matchCity && matchCountry);
    });
  },
};

// ============================================================
// PROJECTS SERVICE
// ============================================================
export const projectsService = {
  async getAll() {
    const result = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });
    return throwIfError(result, 'getAll projects');
  },

  async getById(id) {
    const result = await supabase
      .from('projects')
      .select('*')
      .or(`id.eq.${id},project_id.eq.${id}`)
      .single();
    return throwIfError(result, 'getById project');
  },

  async add(projectData) {
    const result = await supabase
      .from('projects')
      .insert({
        ...projectData,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .select()
      .single();
    return throwIfError(result, 'add project');
  },

  async update(id, updates) {
    const result = await supabase
      .from('projects')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();
    return throwIfError(result, 'update project');
  },

  async delete(id) {
    const result = await supabase
      .from('projects')
      .delete()
      .eq('id', id);
    return throwIfError(result, 'delete project');
  },
};

// ============================================================
// PRODUCTS SERVICE
// ============================================================
export const productsService = {
  async getAll(projectId = null) {
    let query = supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (projectId) {
      query = query.eq('project_id', projectId);
    }

    const result = await query;
    return throwIfError(result, 'getAll products');
  },

  async getById(id) {
    const result = await supabase
      .from('products')
      .select('*')
      .or(`id.eq.${id},product_id.eq.${id}`)
      .single();
    return throwIfError(result, 'getById product');
  },

  async add(productData) {
    const result = await supabase
      .from('products')
      .insert({
        ...productData,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .select()
      .single();
    return throwIfError(result, 'add product');
  },

  async update(id, updates) {
    const result = await supabase
      .from('products')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();
    return throwIfError(result, 'update product');
  },

  async delete(id) {
    const result = await supabase
      .from('products')
      .delete()
      .eq('id', id);
    return throwIfError(result, 'delete product');
  },
};

// ============================================================
// COMPANY-PROJECT MAPPINGS SERVICE
// ============================================================
export const companyProjectsService = {
  async getByProject(projectId) {
    const result = await supabase
      .from('company_projects')
      .select('*')
      .eq('project_id', projectId)
      .order('match_score', { ascending: false });
    return throwIfError(result, 'getByProject mappings');
  },

  async getByCompany(companyId) {
    const result = await supabase
      .from('company_projects')
      .select('*')
      .eq('company_id', companyId);
    return throwIfError(result, 'getByCompany mappings');
  },

  async upsertBatch(mappings) {
    const result = await supabase
      .from('company_projects')
      .upsert(mappings, { onConflict: 'company_id,project_id' })
      .select();
    return throwIfError(result, 'upsertBatch mappings');
  },

  async updateStatus(id, updates) {
    const result = await supabase
      .from('company_projects')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();
    return throwIfError(result, 'updateStatus mapping');
  },

  async delete(id) {
    const result = await supabase
      .from('company_projects')
      .delete()
      .eq('id', id);
    return throwIfError(result, 'delete mapping');
  },
};

// ============================================================
// PRODUCT INTEREST SERVICE
// ============================================================
export const productInterestService = {
  async getAll(companyId = null, productId = null) {
    let query = supabase
      .from('product_interest')
      .select('*');

    if (companyId) query = query.eq('company_id', companyId);
    if (productId) query = query.eq('product_id', productId);

    const result = await query;
    return throwIfError(result, 'getAll productInterest');
  },

  async upsert(companyId, productId, interestLevel, notes = '') {
    const result = await supabase
      .from('product_interest')
      .upsert(
        {
          company_id: companyId,
          product_id: productId,
          interest_level: interestLevel,
          notes,
          last_updated_at: new Date().toISOString(),
        },
        { onConflict: 'company_id,product_id' }
      )
      .select()
      .single();
    return throwIfError(result, 'upsert productInterest');
  },
};

// ============================================================
// ACTIVITIES SERVICE
// ============================================================
export const activitiesService = {
  async getAll(companyId = null, projectId = null) {
    let query = supabase
      .from('activities')
      .select('*')
      .order('activity_date', { ascending: false });

    if (companyId) query = query.eq('company_id', companyId);
    if (projectId) query = query.eq('project_id', projectId);

    const result = await query;
    return throwIfError(result, 'getAll activities');
  },

  async add(activityData) {
    const result = await supabase
      .from('activities')
      .insert({
        ...activityData,
        created_at: new Date().toISOString(),
      })
      .select()
      .single();
    return throwIfError(result, 'add activity');
  },

  async update(id, updates) {
    const result = await supabase
      .from('activities')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    return throwIfError(result, 'update activity');
  },

  async delete(id) {
    const result = await supabase
      .from('activities')
      .delete()
      .eq('id', id);
    return throwIfError(result, 'delete activity');
  },
};

// ============================================================
// FOLLOWUPS SERVICE
// ============================================================
export const followupsService = {
  async getAll(filters = {}) {
    let query = supabase
      .from('followups')
      .select('*')
      .order('due_date', { ascending: true });

    if (filters.status) query = query.eq('status', filters.status);
    if (filters.priority) query = query.eq('priority', filters.priority);
    if (filters.company_id) query = query.eq('company_id', filters.company_id);

    const result = await query;
    return throwIfError(result, 'getAll followups');
  },

  async add(followupData) {
    const result = await supabase
      .from('followups')
      .insert({
        ...followupData,
        status: followupData.status || 'Pending',
        priority: followupData.priority || 'Medium',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .select()
      .single();
    return throwIfError(result, 'add followup');
  },

  async update(id, updates) {
    const result = await supabase
      .from('followups')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();
    return throwIfError(result, 'update followup');
  },

  async delete(id) {
    const result = await supabase
      .from('followups')
      .delete()
      .eq('id', id);
    return throwIfError(result, 'delete followup');
  },

  async toggleStatus(id) {
    // First get current status
    const getResult = await supabase
      .from('followups')
      .select('status')
      .eq('id', id)
      .single();
    const current = throwIfError(getResult, 'get followup for toggle');

    const nextStatus = current.status === 'Completed' ? 'Pending' : 'Completed';
    const result = await supabase
      .from('followups')
      .update({
        status: nextStatus,
        completed_at: nextStatus === 'Completed' ? new Date().toISOString() : null,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();
    return throwIfError(result, 'toggleStatus followup');
  },
};

// ============================================================
// OPPORTUNITIES SERVICE
// ============================================================
export const opportunitiesService = {
  async getAll() {
    const result = await supabase
      .from('opportunities')
      .select('*')
      .order('created_at', { ascending: false });
    return throwIfError(result, 'getAll opportunities');
  },

  async add(oppData) {
    const expectedRevenue = Number(oppData.expected_annual_revenue) ||
      (Number(oppData.estimated_monthly_volume || 0) * Number(oppData.selling_price_usd || 0) * 12);
    const commPct = Number(oppData.commission_percentage) || 15;
    const expectedCommission = (expectedRevenue * commPct) / 100;

    const result = await supabase
      .from('opportunities')
      .insert({
        ...oppData,
        expected_annual_revenue: expectedRevenue,
        expected_jai_commission: expectedCommission,
        actual_revenue_collected: Number(oppData.actual_revenue_collected) || 0,
        deal_status: oppData.deal_status || 'Prospecting',
        payment_status: oppData.payment_status || 'Pending',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .select()
      .single();
    return throwIfError(result, 'add opportunity');
  },

  async update(id, updates) {
    const result = await supabase
      .from('opportunities')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();
    return throwIfError(result, 'update opportunity');
  },

  async delete(id) {
    const result = await supabase
      .from('opportunities')
      .delete()
      .eq('id', id);
    return throwIfError(result, 'delete opportunity');
  },
};

// ============================================================
// DOCUMENTS SERVICE
// ============================================================
export const documentsService = {
  async getAll() {
    const result = await supabase
      .from('documents')
      .select('*')
      .order('created_at', { ascending: false });
    return throwIfError(result, 'getAll documents');
  },

  async add(docData) {
    const result = await supabase
      .from('documents')
      .insert({
        ...docData,
        created_at: new Date().toISOString(),
      })
      .select()
      .single();
    return throwIfError(result, 'add document');
  },

  async update(id, updates) {
    const result = await supabase
      .from('documents')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    return throwIfError(result, 'update document');
  },

  async delete(id) {
    const result = await supabase
      .from('documents')
      .delete()
      .eq('id', id);
    return throwIfError(result, 'delete document');
  },

  // File upload to Supabase Storage
  async uploadFile(file, path) {
    const result = await supabase.storage
      .from('documents')
      .upload(path, file, {
        cacheControl: '3600',
        upsert: false,
      });
    return throwIfError(result, 'upload file');
  },

  // Get public/signed URL for a file
  async getFileUrl(path) {
    const { data } = supabase.storage
      .from('documents')
      .getPublicUrl(path);
    return data.publicUrl;
  },

  // Delete file from storage
  async deleteFile(path) {
    const result = await supabase.storage
      .from('documents')
      .remove([path]);
    return throwIfError(result, 'delete file');
  },
};

// ============================================================
// AUDIT LOGS SERVICE
// ============================================================
export const auditService = {
  async log(tableName, recordId, action, oldData = null, newData = null, performedBy = null) {
    const result = await supabase
      .from('audit_logs')
      .insert({
        table_name: tableName,
        record_id: recordId,
        action,
        old_data: oldData,
        new_data: newData,
        performed_by: performedBy,
        performed_at: new Date().toISOString(),
      });
    // Don't throw on audit errors, just log
    if (result.error) {
      console.warn('[Audit] Failed to log:', result.error);
    }
  },

  async getByRecord(tableName, recordId) {
    const result = await supabase
      .from('audit_logs')
      .select('*')
      .eq('table_name', tableName)
      .eq('record_id', recordId)
      .order('performed_at', { ascending: false });
    return throwIfError(result, 'getByRecord audit logs');
  },

  async getRecent(limit = 50) {
    const result = await supabase
      .from('audit_logs')
      .select('*')
      .order('performed_at', { ascending: false })
      .limit(limit);
    return throwIfError(result, 'getRecent audit logs');
  },
};

// ============================================================
// DASHBOARD METRICS (Aggregated from Supabase)
// ============================================================
export const dashboardService = {
  async getMetrics() {
    // Fetch all data in parallel for the dashboard
    const [
      companiesRes,
      projectsRes,
      productsRes,
      followupsRes,
      activitiesRes,
      opportunitiesRes,
      productInterestRes,
      mappingsRes,
    ] = await Promise.all([
      supabase.from('companies').select('*'),
      supabase.from('projects').select('*'),
      supabase.from('products').select('*'),
      supabase.from('followups').select('*'),
      supabase.from('activities').select('*'),
      supabase.from('opportunities').select('*'),
      supabase.from('product_interest').select('*'),
      supabase.from('company_projects').select('*'),
    ]);

    const companies = companiesRes.data || [];
    const projects = projectsRes.data || [];
    const products = productsRes.data || [];
    const followups = followupsRes.data || [];
    const activities = activitiesRes.data || [];
    const opportunities = opportunitiesRes.data || [];
    const productInterests = productInterestRes.data || [];
    const mappings = mappingsRes.data || [];

    const today = new Date().toISOString().split('T')[0];

    // Country distribution
    const countryMap = {};
    companies.forEach(c => {
      const country = c.country || 'Other';
      countryMap[country] = (countryMap[country] || 0) + 1;
    });
    const companiesByCountry = Object.entries(countryMap)
      .map(([country, count]) => ({
        country,
        count,
        code: companies.find(c => c.country === country)?.country_code || 'LA',
      }))
      .sort((a, b) => b.count - a.count);

    // Specialization distribution
    const specMap = {};
    companies.forEach(c => {
      (c.diagnostic_specializations || []).forEach(spec => {
        specMap[spec] = (specMap[spec] || 0) + 1;
      });
    });
    const specializationDistribution = Object.entries(specMap).map(([name, value]) => ({ name, value }));

    // Product interest breakdown
    const piMap = {};
    productInterests.forEach(pi => {
      piMap[pi.interest_level] = (piMap[pi.interest_level] || 0) + 1;
    });
    const productInterestBreakdown = Object.entries(piMap).map(([status, count]) => ({ status, count }));

    // Project mapping summary
    const projectMappingSummary = projects.map(p => {
      const pMappings = mappings.filter(cp => cp.project_id === p.id);
      return {
        project: p.name.split(' ').slice(0, 2).join(' '),
        mapped: pMappings.length,
        approved: pMappings.filter(m => m.is_approved).length,
        in_discussion: pMappings.filter(m =>
          (m.outreach_status || '').includes('Discussion') || (m.outreach_status || '').includes('Meeting')
        ).length,
      };
    });

    return {
      total_companies: companies.length,
      companies_by_country: companiesByCountry,
      total_contacted: companies.filter(c => c.relationship_status !== 'Not Contacted').length,
      total_not_contacted: companies.filter(c => c.relationship_status === 'Not Contacted').length,
      total_interested: companies.filter(c =>
        ['In Discussion', 'Evaluating Proposal', 'Active Partner'].includes(c.relationship_status)
      ).length,
      total_active_partners: companies.filter(c => c.relationship_status === 'Active Partner').length,
      total_projects: projects.length,
      active_projects: projects.filter(p => p.project_status === 'Active').length,
      total_products: products.length,
      upcoming_followups: followups.filter(f => f.status !== 'Completed' && f.due_date >= today).length,
      overdue_followups: followups.filter(f => f.status !== 'Completed' && f.due_date < today).length,
      meetings_scheduled: activities.filter(a => (a.activity_type || '').includes('Meeting')).length,
      potential_business_opportunities_usd: opportunities.reduce((sum, o) => sum + (Number(o.expected_annual_revenue) || 0), 0),
      actual_revenue_usd: opportunities.reduce((sum, o) => sum + (Number(o.actual_revenue_collected) || 0), 0),
      expected_commissions_usd: opportunities.reduce((sum, o) => sum + (Number(o.expected_jai_commission) || 0), 0),
      specialization_distribution: specializationDistribution,
      product_interest_breakdown: productInterestBreakdown,
      project_mapping_summary: projectMappingSummary,
    };
  },
};

// ============================================================
// EXPORT: Check if Supabase backend is active
// ============================================================
export const isBackendActive = isSupabaseConfigured;
