// Model: CompanyProject (Automated Mapping)
import mongoose from 'mongoose';

const companyProjectSchema = new mongoose.Schema({
  company_id:   { type: String, required: true },
  company_name: { type: String },
  project_id:   { type: String, required: true },
  match_score:  { type: Number, default: 0 },
  match_priority: {
    type: String,
    enum: ['High-Priority','Potential','Low-Priority'],
    default: 'Potential',
  },
  match_explanation: { type: mongoose.Schema.Types.Mixed, default: {} },
  is_approved:  { type: Boolean, default: false },
  is_rejected:  { type: Boolean, default: false },
  outreach_status: {
    type: String,
    enum: ['Not Contacted','Contacted','Follow-up Sent','Meeting Scheduled','Call Completed','Discussions In Progress','Declined'],
    default: 'Not Contacted',
  },
  interest_status: {
    type: String,
    enum: ['Unknown','High Interest','Moderate Interest','Evaluating','No Current Interest','Future Project Interest'],
    default: 'Unknown',
  },
  commercial_status: {
    type: String,
    enum: ['Prospect','In Negotiation','Terms Agreed','MoU Signed','Active Commercial Partner','Lost Opportunity'],
    default: 'Prospect',
  },
  assigned_employee:   { type: String, default: 'Dinesh Thangavel' },
  last_contact_date:   { type: Date },
  next_follow_up_date: { type: Date },
  meeting_status:      { type: String, default: 'No Meetings' },
  remarks:             { type: String },
}, { timestamps: true });

companyProjectSchema.index({ company_id: 1, project_id: 1 }, { unique: true });
companyProjectSchema.index({ match_score: -1 });

export default mongoose.model('CompanyProject', companyProjectSchema);
