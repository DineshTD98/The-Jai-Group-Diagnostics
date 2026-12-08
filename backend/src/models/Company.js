// Model: Company (Master Database)
import mongoose from 'mongoose';

const companySchema = new mongoose.Schema({
  company_id:   { type: String, unique: true },
  name:         { type: String, required: true, trim: true },
  country:      { type: String, default: '' },
  country_code: { type: String, default: '' },
  state_region: { type: String },
  city:         { type: String, default: '' },
  website:      { type: String },
  linkedin_url: { type: String },
  company_type: {
    type: String,
    enum: ['Diagnostic Laboratory','Genetic Testing Company','Pathology Laboratory','Hospital Laboratory','Reference Laboratory','Research Institute','Specialty Clinic','Distributor / Channel Partner'],
    default: 'Diagnostic Laboratory',
  },
  services: [{ type: String }],
  diagnostic_specializations: [{ type: String }],

  // Capabilities
  genetic_testing_capability:        { type: Boolean, default: false },
  ngs_capability:                    { type: Boolean, default: false },
  molecular_diagnostics_capability:  { type: Boolean, default: false },
  oncology_testing_capability:       { type: Boolean, default: false },
  pathology_services:                { type: Boolean, default: false },
  sample_processing_capability:      { type: Boolean, default: false },
  in_house_laboratory:               { type: String, enum: ['Yes','No','Unknown'], default: 'Unknown' },
  outsourcing_capability:            { type: Boolean, default: false },

  accreditations_certifications: [{ type: String }],
  contact_person:     { type: String },
  designation:        { type: String },
  email:              { type: String },
  phone_whatsapp:     { type: String },
  linkedin_profile:   { type: String },
  lead_source:        { type: String },
  relationship_status: {
    type: String,
    enum: ['Not Contacted','Contacted','In Discussion','Evaluating Proposal','Active Partner','Inactive Partner','Dormant','Do Not Contact'],
    default: 'Not Contacted',
  },
  assigned_employee:  { type: String, default: 'Dinesh Thangavel' },
  last_contact_date:  { type: Date },
  remarks:            { type: String },
  is_verified:        { type: Boolean, default: true },
}, { timestamps: true });

// Auto-generate company_id before saving
companySchema.pre('save', async function (next) {
  if (!this.company_id) {
    const code = this.country_code || (this.country ? this.country.substring(0, 2).toUpperCase() : 'LA');
    const count = await mongoose.model('Company').countDocuments();
    this.company_id = `JG-${code}-${String(count + 1).padStart(3, '0')}`;
  }
  next();
});

// Full-text search index
companySchema.index({ name: 'text', city: 'text', contact_person: 'text', remarks: 'text' });
companySchema.index({ country: 1 });
companySchema.index({ relationship_status: 1 });
companySchema.index({ company_type: 1 });

export default mongoose.model('Company', companySchema);
