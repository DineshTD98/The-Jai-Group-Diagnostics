export const initialCountries = [
  { id: 'c-br', code: 'BR', name: 'Brazil', region: 'LATAM', dial_code: '+55', currency: 'BRL' },
  { id: 'c-mx', code: 'MX', name: 'Mexico', region: 'LATAM', dial_code: '+52', currency: 'MXN' },
  { id: 'c-co', code: 'CO', name: 'Colombia', region: 'LATAM', dial_code: '+57', currency: 'COP' },
  { id: 'c-cl', code: 'CL', name: 'Chile', region: 'LATAM', dial_code: '+56', currency: 'CLP' },
  { id: 'c-pe', code: 'PE', name: 'Peru', region: 'LATAM', dial_code: '+51', currency: 'PEN' },
  { id: 'c-ar', code: 'AR', name: 'Argentina', region: 'LATAM', dial_code: '+54', currency: 'ARS' },
  { id: 'c-ec', code: 'EC', name: 'Ecuador', region: 'LATAM', dial_code: '+593', currency: 'USD' },
  { id: 'c-uy', code: 'UY', name: 'Uruguay', region: 'LATAM', dial_code: '+598', currency: 'UYU' },
  { id: 'c-py', code: 'PY', name: 'Paraguay', region: 'LATAM', dial_code: '+595', currency: 'PYG' },
  { id: 'c-bo', code: 'BO', name: 'Bolivia', region: 'LATAM', dial_code: '+591', currency: 'BOB' },
];

export const initialCategories = [
  { id: 'cat-ngs', code: 'NGS', name: 'Next-Generation Sequencing (NGS)', description: 'High-throughput sequencing platforms for genomics, targeted panels and exomes' },
  { id: 'cat-her-cancer', code: 'HER-CANCER', name: 'Hereditary Cancer Diagnostics', description: 'BRCA1/2, Lynch Syndrome, and hereditary cancer predisposition panels' },
  { id: 'cat-som-onc', code: 'SOM-ONC', name: 'Somatic Oncology & Liquid Biopsy', description: 'Cell-free circulating tumor DNA (ctDNA) and solid tumor tissue profiling' },
  { id: 'cat-path', code: 'PATH', name: 'Clinical Pathology & Histopathology', description: 'Tissue biopsy processing, IHC, digital tele-pathology, and cytology' },
];

// Single clean example project: MedGenome
export const initialProjects = [
  {
    id: 'prj-001',
    project_id: 'PRJ-MEDGENOME-01',
    name: 'MedGenome LATAM Precision Oncology Expansion',
    principal_company: 'MedGenome',
    description: 'Strategic commercialization and reference lab network setup for comprehensive 500-gene solid tumor profiling, liquid biopsy ctDNA, and hereditary cancer panels across tier-1 laboratories in LATAM.',
    website: 'https://medgenome.com',
    diagnostic_categories: ['Next-Generation Sequencing (NGS)', 'Somatic Oncology & Liquid Biopsy', 'Hereditary Cancer Diagnostics', 'Clinical Pathology & Histopathology'],
    target_countries: ['Brazil', 'Mexico', 'Colombia', 'Chile'],
    target_company_types: ['Diagnostic Laboratory', 'Reference Laboratory'],
    required_laboratory_capabilities: {
      ngs: true,
      genetic_testing: true,
      molecular: true,
      oncology: true,
      pathology: true,
      sample_processing: true,
      in_house_lab_required: true,
    },
    sample_requirements: 'FFPE tissue blocks/slides (>=20% tumor content), Streck cfDNA blood tubes for liquid biopsy',
    technical_requirements: 'NGS sample extraction capabilities, cold-chain international specimen logistics, pathology review',
    regulatory_requirements: 'National health authority clearance (ANVISA in Brazil, COFEPRIS in Mexico, INVIMA in Colombia)',
    commercial_requirements: 'Partner reference pricing with tiered volume rebates; 15% Jai Group commission on gross test sales',
    project_manager: 'Dinesh Thangavel',
    project_manager_id: 'usr-admin-1',
    start_date: '2026-01-15',
    project_status: 'Active',
    weights: {
      weight_specialization: 25,
      weight_capabilities: 25,
      weight_products: 20,
      weight_country: 10,
      weight_previous_interest: 10,
      weight_relationship: 10,
    },
    created_at: '2026-01-15T09:00:00Z',
    updated_at: '2026-02-10T14:30:00Z',
  }
];

// Single clean example product: OncoScreen 500
export const initialProducts = [
  {
    id: 'prod-001',
    product_id: 'PRD-ONCO-500',
    name: 'OncoScreen 500 Comprehensive Solid Tumor Panel',
    project_id: 'prj-001',
    project_name: 'MedGenome LATAM Precision Oncology Expansion',
    diagnostic_category: 'Somatic Oncology & Liquid Biopsy',
    clinical_application: 'Genomic profiling of 523 genes for SNVs, indels, CNVs, RNA fusions, TMB, and MSI for targeted therapies (PARP, EGFR, ALK, immunotherapy)',
    testing_methodology: 'Illumina NovaSeq NGS 500x mean coverage, hybrid-capture chemistry',
    required_laboratory_capabilities: ['Next-Generation Sequencing (NGS)', 'Molecular Diagnostics', 'Oncology Testing', 'Pathology Services'],
    sample_type: 'FFPE Tissue Block / 10-15 unstained slides',
    sample_requirements: 'Tumor content >= 20%, section thickness 4-5 microns',
    turnaround_time: '14 calendar days',
    pricing_usd: 1850.00,
    partner_pricing_usd: 1250.00,
    target_customers: 'Oncology Reference Laboratories, Cancer Centers, University Hospitals',
    target_countries: ['Brazil', 'Mexico', 'Colombia', 'Chile'],
    regulatory_info: 'CAP & CLIA certified clinical report; CE-IVD components',
    product_status: 'Active',
    created_at: '2026-01-16T10:00:00Z',
    updated_at: '2026-01-20T10:00:00Z',
  }
];

// Single clean example company: Dasa (Largest diagnostic network in LATAM)
export const initialCompanies = [
  {
    id: 'comp-001',
    company_id: 'JG-BR-001',
    name: 'Dasa (Diagnósticos da América S.A.)',
    country: 'Brazil',
    country_code: 'BR',
    state_region: 'São Paulo',
    city: 'Barueri / São Paulo',
    website: 'https://dasa.com.br',
    linkedin_url: 'https://www.linkedin.com/company/dasaoficial',
    company_type: 'Diagnostic Laboratory',
    diagnostic_specializations: ['Next-Generation Sequencing (NGS)', 'Somatic Oncology & Liquid Biopsy', 'Hereditary Cancer Diagnostics', 'Clinical Pathology & Histopathology'],
    genetic_testing_capability: true,
    ngs_capability: true,
    molecular_diagnostics_capability: true,
    oncology_testing_capability: true,
    pathology_services: true,
    sample_processing_capability: true,
    in_house_laboratory: 'Yes',
    outsourcing_capability: true,
    accreditations_certifications: ['CAP', 'PALC', 'ISO 15189', 'ONA'],
    contact_person: 'Dr. Emerson Gasparetto',
    designation: 'VP of Medical & Scientific Innovation',
    email: 'emerson.gasparetto@dasa.com.br',
    phone_whatsapp: '+55 11 98765-4321',
    linkedin_profile: 'https://www.linkedin.com/in/egasparetto',
    lead_source: 'Industry Conference (Hospitalar SP)',
    relationship_status: 'In Discussion',
    assigned_employee: 'Dinesh Thangavel',
    last_contact_date: '2026-02-14',
    remarks: 'Largest diagnostic network in LATAM. Strong interest in MedGenome 500-gene oncology panel and liquid biopsy outsourcing to support GeneOne genetics division.',
    is_verified: true,
    created_at: '2026-01-10T10:00:00Z',
    updated_at: '2026-02-14T15:00:00Z',
  }
];

// Single clean product interest example
export const initialProductInterests = [
  {
    id: 'pi-001',
    company_id: 'comp-001',
    product_id: 'prod-001',
    interest_level: 'Technically Interested',
    notes: 'Evaluating 500-gene panel validation concordances with NovaSeq data',
    last_updated_at: '2026-02-14',
  }
];

// Single clean activity example
export const initialActivities = [
  {
    id: 'act-001',
    company_id: 'comp-001',
    company_name: 'Dasa (Diagnósticos da América S.A.)',
    project_id: 'prj-001',
    project_name: 'MedGenome LATAM Precision Oncology Expansion',
    contact_name: 'Dr. Emerson Gasparetto',
    activity_type: 'Online Meeting',
    activity_date: '2026-02-14T14:30:00Z',
    description: 'Executive video conference with Dr. Gasparetto and GeneOne bioinformatics team.',
    meeting_summary: 'Reviewed MedGenome 500-gene OncoScreen panel validation data. Dasa verified their interest in liquid biopsy overflow for cases with low FFPE tissue quantity.',
    action_items: 'Send custom price proposal for monthly test volume commits >= 30 tests. Prepare sample shipping protocol from SP hub.',
    responsible_employee: 'Dinesh Thangavel',
    next_follow_up: '2026-02-22',
    created_at: '2026-02-14T16:00:00Z',
  }
];

// Single clean follow-up task example
export const initialFollowups = [
  {
    id: 'task-001',
    title: 'Review Dasa custom pricing rebate tier for 500-gene panel',
    description: 'Prepare tiered discount proposal (10-25 tests: $1,250; 26-50 tests: $1,150; 50+ tests: $1,050) and email to Dr. Gasparetto.',
    company_id: 'comp-001',
    company_name: 'Dasa (Diagnósticos da América S.A.)',
    project_id: 'prj-001',
    project_name: 'MedGenome LATAM Precision Oncology Expansion',
    assigned_to: 'Dinesh Thangavel',
    due_date: '2026-02-22',
    priority: 'High',
    status: 'Pending',
    created_at: '2026-02-14T16:00:00Z',
  }
];

// Single clean commercial opportunity example
export const initialOpportunities = [
  {
    id: 'opp-001',
    opportunity_id: 'OPP-2026-001',
    company_id: 'comp-001',
    company_name: 'Dasa (Diagnósticos da América S.A.)',
    project_id: 'prj-001',
    project_name: 'MedGenome LATAM Precision Oncology Expansion',
    product_id: 'prod-001',
    product_name: 'OncoScreen 500 Comprehensive Solid Tumor Panel',
    deal_title: 'Dasa Enterprise Oncology Send-out Master Agreement',
    estimated_monthly_volume: 35,
    selling_price_usd: 1850.00,
    partner_price_usd: 1250.00,
    expected_annual_revenue: 525000.00,
    actual_revenue_collected: 0.00,
    commission_percentage: 15.00,
    expected_jai_commission: 78750.00,
    deal_status: 'Contract Negotiation',
    payment_status: 'Pending',
    target_close_date: '2026-03-31',
    assigned_employee: 'Dinesh Thangavel',
    remarks: 'High probability enterprise deal with 35+ monthly tests across Brazil hospital network.',
    created_at: '2026-01-20T10:00:00Z',
    updated_at: '2026-02-14T16:00:00Z',
  }
];

// Single clean document example
export const initialDocuments = [
  {
    id: 'doc-001',
    title: 'MedGenome OncoScreen 500 Technical Validation Dossier',
    file_name: 'MedGenome_OncoScreen500_Analytical_Validation_2026.pdf',
    file_path: '/documents/projects/prj-001/MedGenome_OncoScreen500_Validation.pdf',
    file_size_bytes: 4850000,
    mime_type: 'application/pdf',
    project_id: 'prj-001',
    project_name: 'MedGenome LATAM Precision Oncology Expansion',
    category: 'Technical',
    uploaded_by: 'Dinesh Thangavel',
    created_at: '2026-01-16T10:00:00Z',
  }
];

export const initialUsers = [
  { id: 'usr-admin-1', email: 'dinesh@jaigroup.com', full_name: 'Dinesh Thangavel', role: 'Administrator', avatar_url: '', phone: '+1 415-555-0199', is_active: true },
];
