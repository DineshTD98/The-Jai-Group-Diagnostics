// Model: Followup (Tasks)
import mongoose from 'mongoose';

const followupSchema = new mongoose.Schema({
  title:        { type: String, required: true, trim: true },
  description:  { type: String },
  company_id:   { type: String },
  company_name: { type: String },
  project_id:   { type: String },
  project_name: { type: String },
  assigned_to:  { type: String, default: 'Dinesh Thangavel' },
  due_date:     { type: Date, required: true },
  priority: {
    type: String,
    enum: ['Low','Medium','High','Urgent'],
    default: 'Medium',
  },
  status: {
    type: String,
    enum: ['Pending','In Progress','Completed','Cancelled'],
    default: 'Pending',
  },
  completed_at: { type: Date },
}, { timestamps: true });

followupSchema.index({ due_date: 1 });
followupSchema.index({ status: 1 });

export default mongoose.model('Followup', followupSchema);
