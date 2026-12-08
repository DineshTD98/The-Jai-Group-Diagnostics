// Model: Activity (Interaction History)
import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema({
  company_id:   { type: String, required: true },
  company_name: { type: String },
  project_id:   { type: String },
  project_name: { type: String },
  activity_type: {
    type: String,
    enum: ['LinkedIn Connection','LinkedIn Message','Email Sent','Email Received','Phone Call','WhatsApp Communication','Online Meeting','Physical Meeting','Catalogue Shared','Proposal Sent','Technical Discussion','Commercial Discussion'],
    required: true,
  },
  activity_date:        { type: Date, default: Date.now },
  description:          { type: String, required: true },
  meeting_summary:      { type: String },
  action_items:         { type: String },
  responsible_employee: { type: String, default: 'Dinesh Thangavel' },
  next_follow_up:       { type: Date },
}, { timestamps: true });

activitySchema.index({ company_id: 1 });
activitySchema.index({ activity_date: -1 });

export default mongoose.model('Activity', activitySchema);
