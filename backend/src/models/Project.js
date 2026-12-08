// Model: Project
import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  project_id:         { type: String, unique: true },
  name:               { type: String, required: true, trim: true },
  principal_company:  { type: String, required: true },
  description:        { type: String },
  website:            { type: String },
  diagnostic_categories:  [{ type: String }],
  target_countries:       [{ type: String }],
  target_company_types:   [{ type: String }],
  required_laboratory_capabilities: { type: mongoose.Schema.Types.Mixed, default: {} },
  weights: {
    weight_specialization:    { type: Number, default: 25 },
    weight_capabilities:      { type: Number, default: 25 },
    weight_products:          { type: Number, default: 20 },
    weight_country:           { type: Number, default: 10 },
    weight_previous_interest: { type: Number, default: 10 },
    weight_relationship:      { type: Number, default: 10 },
  },
  sample_requirements:     { type: String },
  technical_requirements:  { type: String },
  regulatory_requirements: { type: String },
  commercial_requirements: { type: String },
  project_manager:         { type: String, default: 'Dinesh Thangavel' },
  start_date:              { type: Date, default: Date.now },
  end_date:                { type: Date },
  project_status: {
    type: String,
    enum: ['Planning','Active','On Hold','Completed','Archived'],
    default: 'Active',
  },
}, { timestamps: true });

projectSchema.pre('save', async function (next) {
  if (!this.project_id) {
    const count = await mongoose.model('Project').countDocuments();
    this.project_id = `PRJ-EXP-${String(count + 1).padStart(2, '0')}`;
  }
  next();
});

export default mongoose.model('Project', projectSchema);
