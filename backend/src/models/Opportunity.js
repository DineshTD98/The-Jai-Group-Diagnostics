// Model: Opportunity (Sales & Revenue)
import mongoose from 'mongoose';

const opportunitySchema = new mongoose.Schema({
  opportunity_id: { type: String, unique: true },
  company_id:     { type: String, required: true },
  company_name:   { type: String },
  project_id:     { type: String, required: true },
  project_name:   { type: String },
  product_id:     { type: String },
  product_name:   { type: String },
  deal_title:     { type: String, required: true },
  estimated_monthly_volume: { type: Number, default: 10 },
  selling_price_usd:        { type: Number, default: 0 },
  partner_price_usd:        { type: Number, default: 0 },
  expected_annual_revenue:  { type: Number, default: 0 },
  actual_revenue_collected: { type: Number, default: 0 },
  commission_percentage:    { type: Number, default: 15 },
  expected_jai_commission:  { type: Number, default: 0 },
  deal_status: {
    type: String,
    enum: ['Prospecting','Qualification','Proposal Sent','Technical Evaluation','Contract Negotiation','Closed Won','Closed Lost'],
    default: 'Prospecting',
  },
  payment_status: {
    type: String,
    enum: ['Pending','Invoiced','Partially Paid','Paid in Full','Overdue'],
    default: 'Pending',
  },
  target_close_date:  { type: Date },
  assigned_employee:  { type: String, default: 'Dinesh Thangavel' },
  remarks:            { type: String },
}, { timestamps: true });

opportunitySchema.pre('save', async function (next) {
  if (!this.opportunity_id) {
    const count = await mongoose.model('Opportunity').countDocuments();
    this.opportunity_id = `OPP-${new Date().getFullYear()}-${String(count + 1).padStart(3, '0')}`;
  }
  if (!this.expected_annual_revenue) {
    this.expected_annual_revenue = this.estimated_monthly_volume * this.selling_price_usd * 12;
  }
  this.expected_jai_commission = (this.expected_annual_revenue * this.commission_percentage) / 100;
  next();
});

opportunitySchema.index({ project_id: 1 });

export default mongoose.model('Opportunity', opportunitySchema);
