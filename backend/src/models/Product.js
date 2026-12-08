// Model: Product (Diagnostic Product)
import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  product_id:    { type: String, unique: true },
  project_id:    { type: String, required: true },
  name:          { type: String, required: true, trim: true },
  diagnostic_category:   { type: String },
  clinical_application:  { type: String },
  testing_methodology:   { type: String },
  required_laboratory_capabilities: [{ type: String }],
  sample_type:        { type: String },
  sample_requirements: { type: String },
  turnaround_time:    { type: String },
  pricing_usd:        { type: Number },
  partner_pricing_usd: { type: Number },
  target_customers:   { type: String },
  target_countries:   [{ type: String }],
  regulatory_info:    { type: String },
  product_status: {
    type: String,
    enum: ['Draft','Commercial Launch','Active','Under Regulatory Review','Discontinued'],
    default: 'Active',
  },
}, { timestamps: true });

productSchema.pre('save', async function (next) {
  if (!this.product_id) {
    const count = await mongoose.model('Product').countDocuments();
    this.product_id = `PRD-${String(count + 1).padStart(3, '0')}`;
  }
  next();
});

export default mongoose.model('Product', productSchema);
