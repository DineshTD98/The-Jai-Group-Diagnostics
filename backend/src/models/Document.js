// Model: Document (Metadata — files stored in Supabase Storage or local disk)
import mongoose from 'mongoose';

const documentSchema = new mongoose.Schema({
  title:          { type: String, required: true, trim: true },
  file_name:      { type: String, required: true },
  file_path:      { type: String },
  file_size_bytes:{ type: Number },
  mime_type:      { type: String },
  company_id:     { type: String },
  project_id:     { type: String },
  project_name:   { type: String },
  product_id:     { type: String },
  category: {
    type: String,
    enum: ['Technical','Brochure','Agreement','Protocol','Proposal','Regulatory','Other'],
    default: 'Technical',
  },
  uploaded_by:    { type: String, default: 'Dinesh Thangavel' },
}, { timestamps: true });

documentSchema.index({ project_id: 1 });

export default mongoose.model('Document', documentSchema);
