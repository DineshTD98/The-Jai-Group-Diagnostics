-- ==============================================================================
-- JAI GROUP – DIAGNOSTIC INTELLIGENCE PORTAL
-- Complete Database Migration Schema (PostgreSQL / Supabase)
-- Version: 2.0 – Production-Ready with Full RLS
-- ==============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- ENUM TYPES
-- ============================================================

CREATE TYPE user_role AS ENUM (
  'Administrator',
  'Managing Director',
  'Project Manager',
  'Business Development Manager',
  'Business Analyst',
  'Sales Executive'
);

CREATE TYPE company_type AS ENUM (
  'Diagnostic Laboratory',
  'Genetic Testing Company',
  'Pathology Laboratory',
  'Hospital Laboratory',
  'Reference Laboratory',
  'Research Institute',
  'Specialty Clinic',
  'Distributor / Channel Partner'
);

CREATE TYPE relationship_status AS ENUM (
  'Not Contacted',
  'Contacted',
  'In Discussion',
  'Evaluating Proposal',
  'Active Partner',
  'Inactive Partner',
  'Dormant',
  'Do Not Contact'
);

CREATE TYPE project_status AS ENUM (
  'Planning',
  'Active',
  'On Hold',
  'Completed',
  'Archived'
);

CREATE TYPE product_status AS ENUM (
  'Draft',
  'Commercial Launch',
  'Active',
  'Under Regulatory Review',
  'Discontinued'
);

CREATE TYPE match_priority AS ENUM ('High-Priority', 'Potential', 'Low-Priority');

CREATE TYPE outreach_status AS ENUM (
  'Not Contacted',
  'Contacted',
  'Follow-up Sent',
  'Meeting Scheduled',
  'Call Completed',
  'Discussions In Progress',
  'Declined'
);

CREATE TYPE interest_status AS ENUM (
  'Unknown',
  'High Interest',
  'Moderate Interest',
  'Evaluating',
  'No Current Interest',
  'Future Project Interest'
);

CREATE TYPE commercial_status AS ENUM (
  'Prospect',
  'In Negotiation',
  'Terms Agreed',
  'MoU Signed',
  'Active Commercial Partner',
  'Lost Opportunity'
);

CREATE TYPE product_interest_level AS ENUM (
  'Not Evaluated',
  'Not Contacted',
  'Catalogue Shared',
  'Discussion Started',
  'Technically Interested',
  'Commercially Interested',
  'Proposal Requested',
  'Ordered',
  'Not Interested'
);

CREATE TYPE activity_type AS ENUM (
  'LinkedIn Connection',
  'LinkedIn Message',
  'Email Sent',
  'Email Received',
  'Phone Call',
  'WhatsApp Communication',
  'Online Meeting',
  'Physical Meeting',
  'Catalogue Shared',
  'Proposal Sent',
  'Technical Discussion',
  'Commercial Discussion'
);

CREATE TYPE deal_status AS ENUM (
  'Prospecting',
  'Qualification',
  'Proposal Sent',
  'Technical Evaluation',
  'Contract Negotiation',
  'Closed Won',
  'Closed Lost'
);

CREATE TYPE payment_status AS ENUM (
  'Pending',
  'Invoiced',
  'Partially Paid',
  'Paid in Full',
  'Overdue'
);

CREATE TYPE task_priority AS ENUM ('Low', 'Medium', 'High', 'Urgent');
CREATE TYPE task_status AS ENUM ('Pending', 'In Progress', 'Completed', 'Cancelled');

-- ============================================================
-- 1. USER PROFILES & ROLES
-- ============================================================
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  role user_role NOT NULL DEFAULT 'Business Analyst',
  avatar_url TEXT,
  phone TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 2. COUNTRIES (LATAM Primary Focus)
-- ============================================================
CREATE TABLE IF NOT EXISTS countries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code CHAR(2) NOT NULL UNIQUE,
  name TEXT NOT NULL UNIQUE,
  region TEXT NOT NULL DEFAULT 'LATAM',
  currency TEXT NOT NULL DEFAULT 'USD',
  dial_code TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 3. DIAGNOSTIC CATEGORIES & SPECIALIZATIONS
-- ============================================================
CREATE TABLE IF NOT EXISTS diagnostic_categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL UNIQUE,
  code TEXT NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 4. MASTER COMPANIES
-- ============================================================
CREATE TABLE IF NOT EXISTS companies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  country TEXT NOT NULL DEFAULT '',
  country_code TEXT DEFAULT '',
  state_region TEXT,
  city TEXT NOT NULL DEFAULT '',
  website TEXT,
  linkedin_url TEXT,
  company_type TEXT NOT NULL DEFAULT 'Diagnostic Laboratory',
  diagnostic_specializations TEXT[] DEFAULT '{}',

  -- Capabilities
  genetic_testing_capability BOOLEAN NOT NULL DEFAULT false,
  ngs_capability BOOLEAN NOT NULL DEFAULT false,
  molecular_diagnostics_capability BOOLEAN NOT NULL DEFAULT false,
  oncology_testing_capability BOOLEAN NOT NULL DEFAULT false,
  pathology_services BOOLEAN NOT NULL DEFAULT false,
  sample_processing_capability BOOLEAN NOT NULL DEFAULT false,
  in_house_laboratory TEXT NOT NULL DEFAULT 'Unknown',
  outsourcing_capability BOOLEAN NOT NULL DEFAULT false,

  -- Certifications & Details
  accreditations_certifications TEXT[] DEFAULT '{}',
  contact_person TEXT,
  designation TEXT,
  email TEXT,
  phone_whatsapp TEXT,
  linkedin_profile TEXT,
  lead_source TEXT,
  relationship_status TEXT NOT NULL DEFAULT 'Not Contacted',
  assigned_employee TEXT,
  last_contact_date DATE,
  remarks TEXT,
  is_verified BOOLEAN NOT NULL DEFAULT true,

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 5. COMPANY CONTACTS (Multiple contacts per company)
-- ============================================================
CREATE TABLE IF NOT EXISTS company_contacts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  designation TEXT,
  email TEXT,
  phone_whatsapp TEXT,
  linkedin_url TEXT,
  is_primary BOOLEAN NOT NULL DEFAULT false,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 6. DIAGNOSTIC PROJECTS
-- ============================================================
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  principal_company TEXT NOT NULL,
  description TEXT,
  website TEXT,
  diagnostic_categories TEXT[] DEFAULT '{}',
  target_countries TEXT[] DEFAULT '{}',
  target_company_types TEXT[] DEFAULT '{}',
  required_laboratory_capabilities JSONB DEFAULT '{}',
  weights JSONB DEFAULT '{"weight_specialization": 25, "weight_capabilities": 25, "weight_products": 20, "weight_country": 10, "weight_previous_interest": 10, "weight_relationship": 10}',
  sample_requirements TEXT,
  technical_requirements TEXT,
  regulatory_requirements TEXT,
  commercial_requirements TEXT,
  project_manager TEXT,
  start_date DATE NOT NULL DEFAULT CURRENT_DATE,
  end_date DATE,
  project_status TEXT NOT NULL DEFAULT 'Active',

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 7. DIAGNOSTIC PRODUCTS
-- ============================================================
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id TEXT NOT NULL UNIQUE,
  project_id TEXT NOT NULL,
  name TEXT NOT NULL,
  diagnostic_category TEXT,
  clinical_application TEXT,
  testing_methodology TEXT,
  required_laboratory_capabilities TEXT[] DEFAULT '{}',
  sample_type TEXT,
  sample_requirements TEXT,
  turnaround_time TEXT,
  pricing_usd NUMERIC(12,2),
  partner_pricing_usd NUMERIC(12,2),
  target_customers TEXT,
  target_countries TEXT[] DEFAULT '{}',
  regulatory_info TEXT,
  product_status TEXT NOT NULL DEFAULT 'Active',

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 8. COMPANY-PROJECT MAPPINGS (Automated + Manual)
-- ============================================================
CREATE TABLE IF NOT EXISTS company_projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id TEXT NOT NULL,
  company_name TEXT,
  project_id TEXT NOT NULL,
  match_score NUMERIC(5,2) NOT NULL DEFAULT 0.00,
  match_priority TEXT NOT NULL DEFAULT 'Potential',
  match_explanation JSONB DEFAULT '{}',
  is_approved BOOLEAN NOT NULL DEFAULT false,
  is_rejected BOOLEAN NOT NULL DEFAULT false,

  outreach_status TEXT NOT NULL DEFAULT 'Not Contacted',
  interest_status TEXT NOT NULL DEFAULT 'Unknown',
  commercial_status TEXT NOT NULL DEFAULT 'Prospect',
  assigned_employee TEXT,
  last_contact_date DATE,
  next_follow_up_date DATE,
  meeting_status TEXT DEFAULT 'No Meetings',
  remarks TEXT,

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(company_id, project_id)
);

-- ============================================================
-- 9. PRODUCT INTEREST TRACKER
-- ============================================================
CREATE TABLE IF NOT EXISTS product_interest (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id TEXT NOT NULL,
  product_id TEXT NOT NULL,
  interest_level TEXT NOT NULL DEFAULT 'Not Evaluated',
  notes TEXT,
  last_updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(company_id, product_id)
);

-- ============================================================
-- 10. ACTIVITIES (Chronological Interactions)
-- ============================================================
CREATE TABLE IF NOT EXISTS activities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id TEXT NOT NULL,
  company_name TEXT,
  project_id TEXT,
  project_name TEXT,
  activity_type TEXT NOT NULL,
  activity_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  description TEXT NOT NULL,
  meeting_summary TEXT,
  action_items TEXT,
  responsible_employee TEXT,
  next_follow_up DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 11. FOLLOW-UPS & TASKS
-- ============================================================
CREATE TABLE IF NOT EXISTS followups (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  company_id TEXT,
  company_name TEXT,
  project_id TEXT,
  project_name TEXT,
  assigned_to TEXT,
  due_date DATE NOT NULL,
  priority TEXT NOT NULL DEFAULT 'Medium',
  status TEXT NOT NULL DEFAULT 'Pending',
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 12. SALES OPPORTUNITIES & REVENUE
-- ============================================================
CREATE TABLE IF NOT EXISTS opportunities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  opportunity_id TEXT NOT NULL UNIQUE,
  company_id TEXT NOT NULL,
  company_name TEXT,
  project_id TEXT NOT NULL,
  project_name TEXT,
  product_id TEXT,
  product_name TEXT,
  deal_title TEXT NOT NULL,
  estimated_monthly_volume INT DEFAULT 10,
  selling_price_usd NUMERIC(12,2) NOT NULL DEFAULT 0.00,
  partner_price_usd NUMERIC(12,2) NOT NULL DEFAULT 0.00,
  expected_annual_revenue NUMERIC(14,2) NOT NULL DEFAULT 0.00,
  actual_revenue_collected NUMERIC(14,2) NOT NULL DEFAULT 0.00,
  commission_percentage NUMERIC(5,2) NOT NULL DEFAULT 15.00,
  expected_jai_commission NUMERIC(14,2) NOT NULL DEFAULT 0.00,
  deal_status TEXT NOT NULL DEFAULT 'Prospecting',
  payment_status TEXT NOT NULL DEFAULT 'Pending',
  target_close_date DATE,
  assigned_employee TEXT,
  remarks TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 13. DOCUMENTS
-- ============================================================
CREATE TABLE IF NOT EXISTS documents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  file_name TEXT NOT NULL,
  file_path TEXT,
  file_size_bytes BIGINT,
  mime_type TEXT,
  company_id TEXT,
  project_id TEXT,
  project_name TEXT,
  product_id TEXT,
  category TEXT DEFAULT 'Technical',
  uploaded_by TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 14. AUDIT LOGS
-- ============================================================
CREATE TABLE IF NOT EXISTS audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  table_name TEXT NOT NULL,
  record_id TEXT NOT NULL,
  action TEXT NOT NULL,
  old_data JSONB,
  new_data JSONB,
  performed_by TEXT,
  performed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- INDEXES for Fast Search and Filtering
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_companies_country ON companies(country);
CREATE INDEX IF NOT EXISTS idx_companies_type ON companies(company_type);
CREATE INDEX IF NOT EXISTS idx_companies_rel_status ON companies(relationship_status);
CREATE INDEX IF NOT EXISTS idx_companies_name ON companies USING gin(to_tsvector('english', name));
CREATE INDEX IF NOT EXISTS idx_company_projects_comp ON company_projects(company_id);
CREATE INDEX IF NOT EXISTS idx_company_projects_proj ON company_projects(project_id);
CREATE INDEX IF NOT EXISTS idx_company_projects_score ON company_projects(match_score DESC);
CREATE INDEX IF NOT EXISTS idx_product_interest_comp ON product_interest(company_id);
CREATE INDEX IF NOT EXISTS idx_activities_company ON activities(company_id);
CREATE INDEX IF NOT EXISTS idx_activities_project ON activities(project_id);
CREATE INDEX IF NOT EXISTS idx_followups_due_date ON followups(due_date);
CREATE INDEX IF NOT EXISTS idx_followups_assigned ON followups(assigned_to);
CREATE INDEX IF NOT EXISTS idx_opportunities_project ON opportunities(project_id);
CREATE INDEX IF NOT EXISTS idx_documents_project ON documents(project_id);

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE countries ENABLE ROW LEVEL SECURITY;
ALTER TABLE diagnostic_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE company_contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE company_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_interest ENABLE ROW LEVEL SECURITY;
ALTER TABLE activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE followups ENABLE ROW LEVEL SECURITY;
ALTER TABLE opportunities ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Allow authenticated users full access to all operational tables
CREATE POLICY "auth_all_profiles" ON profiles FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_all_countries" ON countries FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_all_categories" ON diagnostic_categories FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_all_companies" ON companies FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_all_contacts" ON company_contacts FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_all_projects" ON projects FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_all_products" ON products FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_all_mappings" ON company_projects FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_all_product_interest" ON product_interest FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_all_activities" ON activities FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_all_followups" ON followups FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_all_opportunities" ON opportunities FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_all_documents" ON documents FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_all_audit_logs" ON audit_logs FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- ============================================================
-- AUTO-UPDATE updated_at TRIGGER
-- ============================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_companies_updated_at BEFORE UPDATE ON companies FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_projects_updated_at BEFORE UPDATE ON projects FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_products_updated_at BEFORE UPDATE ON products FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_company_projects_updated_at BEFORE UPDATE ON company_projects FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_followups_updated_at BEFORE UPDATE ON followups FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_opportunities_updated_at BEFORE UPDATE ON opportunities FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_profiles_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- SUPABASE STORAGE BUCKET (for document uploads)
-- ============================================================
-- Run this in Supabase SQL Editor separately:
-- INSERT INTO storage.buckets (id, name, public) VALUES ('documents', 'documents', false);
-- CREATE POLICY "auth_upload_docs" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'documents');
-- CREATE POLICY "auth_read_docs" ON storage.objects FOR SELECT TO authenticated USING (bucket_id = 'documents');
-- CREATE POLICY "auth_delete_docs" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'documents');
