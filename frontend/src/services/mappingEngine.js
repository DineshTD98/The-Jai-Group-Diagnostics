/**
 * JAI GROUP – AUTOMATED COMPANY-PROJECT MAPPING ENGINE
 * Computes deterministic 0-100 match scores based on structured database parameters:
 * 1. Diagnostic Specialization (Configurable weight, default 25%)
 * 2. Testing Capabilities (Configurable weight, default 25%)
 * 3. Product Relevance (Configurable weight, default 20%)
 * 4. Country Suitability (Configurable weight, default 10%)
 * 5. Previous Interest & History (Configurable weight, default 10%)
 * 6. Existing Relationship with Jai Group (Configurable weight, default 10%)
 */

export function calculateCompanyProjectMatch(company, project, products = [], productInterests = [], activities = [], companyProjects = []) {
  if (!company || !project) {
    return {
      match_score: 0,
      match_priority: 'Low-Priority',
      match_explanation: getEmptyExplanation(),
    };
  }

  const weights = project.weights || {
    weight_specialization: 25,
    weight_capabilities: 25,
    weight_products: 20,
    weight_country: 10,
    weight_previous_interest: 10,
    weight_relationship: 10,
  };

  // 1. Diagnostic Specialization Score (0 to 1)
  const projCategories = (project.diagnostic_categories || []).map(c => c.toLowerCase());
  const compSpecializations = (company.diagnostic_specializations || []).map(s => s.toLowerCase());
  
  let matchedSpecializations = [];
  if (projCategories.length > 0) {
    matchedSpecializations = (company.diagnostic_specializations || []).filter(spec => {
      const s = spec.toLowerCase();
      return projCategories.some(cat => cat.includes(s) || s.includes(cat) || 
        (s.includes('ngs') && cat.includes('sequencing')) ||
        (s.includes('oncology') && cat.includes('oncology')) ||
        (s.includes('genetics') && cat.includes('genomics')) ||
        (s.includes('pathology') && cat.includes('pathology'))
      );
    });
  }

  const specializationRatio = projCategories.length > 0 
    ? Math.min(1, matchedSpecializations.length / Math.max(1, Math.min(projCategories.length, 3)))
    : 0.5;
  const scoreSpecialization = specializationRatio * weights.weight_specialization;

  // 2. Testing Capabilities Score (0 to 1)
  const reqCaps = project.required_laboratory_capabilities || {};
  let totalCapChecked = 0;
  let matchedCapCount = 0;
  const matchedCapabilities = [];
  const missingCapabilities = [];

  const capChecks = [
    { key: 'ngs', label: 'Next-Generation Sequencing (NGS)', has: company.ngs_capability },
    { key: 'genetic_testing', label: 'Genetic Testing Capability', has: company.genetic_testing_capability },
    { key: 'molecular', label: 'Molecular Diagnostics', has: company.molecular_diagnostics_capability },
    { key: 'oncology', label: 'Oncology Testing Capability', has: company.oncology_testing_capability },
    { key: 'pathology', label: 'Pathology Services', has: company.pathology_services },
    { key: 'sample_processing', label: 'Sample Processing Logistics', has: company.sample_processing_capability },
  ];

  capChecks.forEach(check => {
    if (reqCaps[check.key]) {
      totalCapChecked++;
      if (check.has) {
        matchedCapCount++;
        matchedCapabilities.push(check.label);
      } else {
        missingCapabilities.push(`Lacks required ${check.label}`);
      }
    } else if (check.has) {
      // Bonus if company has capability even if not explicitly demanded
      matchedCapabilities.push(`${check.label} (Complementary)`);
    }
  });

  if (reqCaps.in_house_lab_required) {
    totalCapChecked++;
    if (company.in_house_laboratory === 'Yes') {
      matchedCapCount++;
      matchedCapabilities.push('Verified In-house Laboratory');
    } else if (company.in_house_laboratory === 'Unknown') {
      missingCapabilities.push('In-house laboratory verification pending');
    } else {
      missingCapabilities.push('Lacks verified in-house laboratory');
    }
  }

  const capabilitiesRatio = totalCapChecked > 0 ? (matchedCapCount / totalCapChecked) : 0.8;
  const scoreCapabilities = capabilitiesRatio * weights.weight_capabilities;

  // 3. Product Relevance Score (0 to 1)
  const projectProducts = products.filter(p => p.project_id === project.id);
  const matchedProducts = [];
  
  projectProducts.forEach(prod => {
    const targetCountries = (prod.target_countries || []).map(c => c.toLowerCase());
    const compCountry = (company.country || '').toLowerCase();
    const isCountryTargeted = targetCountries.length === 0 || targetCountries.includes(compCountry);
    
    // Check if company has the required capabilities for this product
    const prodReqs = prod.required_laboratory_capabilities || [];
    const meetsProdReqs = prodReqs.every(req => {
      const r = req.toLowerCase();
      if (r.includes('ngs')) return company.ngs_capability;
      if (r.includes('genetic')) return company.genetic_testing_capability;
      if (r.includes('molecular')) return company.molecular_diagnostics_capability;
      if (r.includes('oncology')) return company.oncology_testing_capability;
      if (r.includes('pathology')) return company.pathology_services;
      return true;
    });

    if (isCountryTargeted && meetsProdReqs) {
      matchedProducts.push(prod.name);
    }
  });

  const productsRatio = projectProducts.length > 0 
    ? Math.min(1, matchedProducts.length / Math.max(1, projectProducts.length))
    : 0.7;
  const scoreProducts = productsRatio * weights.weight_products;

  // 4. Country Suitability Score (0 to 1)
  const targetCountries = (project.target_countries || []).map(c => c.toLowerCase());
  const companyCountry = (company.country || '').toLowerCase();
  const countryMatch = targetCountries.length === 0 || targetCountries.includes(companyCountry);
  const countryScore = countryMatch ? weights.weight_country : (weights.weight_country * 0.2);

  // 5. Previous Interest & Interaction History Score (0 to 1)
  const compProductInterests = productInterests.filter(pi => pi.company_id === company.id);
  const compActivities = activities.filter(act => act.company_id === company.id);
  
  let interestScoreMultiplier = 0.3; // Default baseline if no record
  let previousInterestNotes = [];

  const positiveStatuses = ['Ordered', 'Proposal Requested', 'Commercially Interested', 'Technically Interested'];
  const hasHighInterest = compProductInterests.some(pi => positiveStatuses.includes(pi.interest_level));
  const hasAnyInterest = compProductInterests.some(pi => pi.interest_level === 'Discussion Started' || pi.interest_level === 'Catalogue Shared');
  
  if (hasHighInterest) {
    interestScoreMultiplier = 1.0;
    compProductInterests
      .filter(pi => positiveStatuses.includes(pi.interest_level))
      .forEach(pi => previousInterestNotes.push(`Showed '${pi.interest_level}' in related diagnostic offerings`));
  } else if (hasAnyInterest) {
    interestScoreMultiplier = 0.75;
    previousInterestNotes.push('Previously received product catalogue / discussions initiated');
  } else if (compActivities.length > 0) {
    interestScoreMultiplier = 0.6;
    previousInterestNotes.push(`Logged ${compActivities.length} interaction(s) on record`);
  }

  const scorePreviousInterest = interestScoreMultiplier * weights.weight_previous_interest;

  // 6. Existing Relationship with Jai Group Score (0 to 1)
  let relationshipMultiplier = 0.2;
  switch (company.relationship_status) {
    case 'Active Partner':
      relationshipMultiplier = 1.0;
      break;
    case 'Evaluating Proposal':
    case 'In Discussion':
      relationshipMultiplier = 0.8;
      break;
    case 'Contacted':
      relationshipMultiplier = 0.5;
      break;
    case 'Not Contacted':
      relationshipMultiplier = 0.3;
      break;
    case 'Inactive Partner':
    case 'Dormant':
      relationshipMultiplier = 0.3;
      break;
    case 'Do Not Contact':
      relationshipMultiplier = 0.0;
      break;
    default:
      relationshipMultiplier = 0.2;
  }
  const scoreRelationship = relationshipMultiplier * weights.weight_relationship;

  // Total Score Calculation (Capped at 100)
  const totalRaw = scoreSpecialization + scoreCapabilities + scoreProducts + countryScore + scorePreviousInterest + scoreRelationship;
  const matchScore = Math.min(100, Math.max(0, Math.round(totalRaw * 10) / 10));

  // Determine Match Priority Category
  let matchPriority = 'Low-Priority';
  if (matchScore >= 75) {
    matchPriority = 'High-Priority';
  } else if (matchScore >= 50) {
    matchPriority = 'Potential';
  }

  // Identify Previous Projects
  const pastProjects = companyProjects
    .filter(cp => cp.company_id === company.id && cp.project_id !== project.id)
    .map(cp => cp.project_name || 'Previous Project');

  // Recommendation Summary & Next Action
  let recSummary = '';
  let nextAction = '';

  if (matchPriority === 'High-Priority') {
    recSummary = `Strong strategic fit in ${company.country}. Aligned specializations (${matchedSpecializations.join(', ') || 'Diagnostics'}) with verified laboratory capabilities.`;
    if (company.relationship_status === 'Active Partner') {
      nextAction = `Leverage existing partnership to introduce ${project.principal_company} product catalogue and schedule commercial addendum review.`;
    } else if (company.relationship_status === 'In Discussion') {
      nextAction = `Accelerate technical presentation for ${project.name} during next scheduled touchpoint.`;
    } else {
      nextAction = `Initiate executive contact with ${company.contact_person || 'Laboratory Director'} regarding ${project.name} reference testing.`;
    }
  } else if (matchPriority === 'Potential') {
    recSummary = `Viable diagnostic candidate in ${company.country}. Has relevant capabilities but requires confirmation on specific workflow requirements.`;
    nextAction = `Share product catalogue and verify sample transport logistics from ${company.city}.`;
  } else {
    recSummary = `Low direct alignment. Company may lack required sequencers/capabilities or country is not a primary target for ${project.name}.`;
    nextAction = `Keep on file for future regional diagnostic initiatives or secondary distribution.`;
  }

  const missingInfo = [];
  if (!company.contact_person) missingInfo.push('Direct contact person not assigned');
  if (!company.email && !company.phone_whatsapp) missingInfo.push('Direct email/phone missing');
  if (company.in_house_laboratory === 'Unknown') missingInfo.push('In-house lab operational status unverified');

  const matchExplanation = {
    recommendation_summary: recSummary,
    matched_capabilities: matchedCapabilities,
    matched_specializations: matchedSpecializations,
    matched_products: matchedProducts,
    country_match: countryMatch,
    type_match: (project.target_company_types || []).includes(company.company_type),
    previous_projects: pastProjects,
    previous_interactions_count: compActivities.length,
    missing_capabilities: missingCapabilities,
    missing_information: missingInfo,
    recommended_next_action: nextAction,
    score_breakdown: {
      specialization: Math.round(scoreSpecialization * 10) / 10,
      capabilities: Math.round(scoreCapabilities * 10) / 10,
      products: Math.round(scoreProducts * 10) / 10,
      country: Math.round(countryScore * 10) / 10,
      previous_interest: Math.round(scorePreviousInterest * 10) / 10,
      relationship: Math.round(scoreRelationship * 10) / 10,
      total: matchScore,
    }
  };

  return {
    match_score: matchScore,
    match_priority: matchPriority,
    match_explanation: matchExplanation,
  };
}

function getEmptyExplanation() {
  return {
    recommendation_summary: 'Not calculated',
    matched_capabilities: [],
    matched_specializations: [],
    matched_products: [],
    country_match: false,
    type_match: false,
    previous_projects: [],
    previous_interactions_count: 0,
    missing_capabilities: [],
    missing_information: [],
    recommended_next_action: 'Perform manual assessment',
    score_breakdown: {
      specialization: 0,
      capabilities: 0,
      products: 0,
      country: 0,
      previous_interest: 0,
      relationship: 0,
      total: 0,
    }
  };
}

/**
 * Runs matching engine for all companies against a target project
 */
export function runBatchProjectMapping(companies, project, products, productInterests, activities, companyProjects) {
  return companies.map(company => {
    const match = calculateCompanyProjectMatch(company, project, products, productInterests, activities, companyProjects);
    
    // Check if an existing relationship record exists
    const existing = companyProjects.find(cp => cp.company_id === company.id && cp.project_id === project.id);
    
    return {
      id: existing ? existing.id : `cp-${company.id}-${project.id}`,
      company_id: company.id,
      company_name: company.name,
      company_country: company.country,
      company_city: company.city,
      company_type: company.company_type,
      project_id: project.id,
      project_name: project.name,
      match_score: match.match_score,
      match_priority: match.match_priority,
      match_explanation: match.match_explanation,
      is_approved: existing ? existing.is_approved : false,
      is_rejected: existing ? existing.is_rejected : false,
      outreach_status: existing ? existing.outreach_status : 'Not Contacted',
      interest_status: existing ? existing.interest_status : 'Unknown',
      commercial_status: existing ? existing.commercial_status : 'Prospect',
      assigned_employee: existing ? existing.assigned_employee : (company.assigned_employee || 'Dinesh Thangavel'),
      last_contact_date: existing ? existing.last_contact_date : (company.last_contact_date || ''),
      next_follow_up_date: existing ? existing.next_follow_up_date : '',
      meeting_status: existing ? existing.meeting_status : 'No Meetings',
      remarks: existing ? existing.remarks : '',
      updated_at: new Date().toISOString(),
    };
  });
}
