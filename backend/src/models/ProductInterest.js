// Model: ProductInterest (Company ↔ Product interest tracking)
import mongoose from 'mongoose';

const productInterestSchema = new mongoose.Schema({
  company_id:  { type: String, required: true },
  product_id:  { type: String, required: true },
  interest_level: {
    type: String,
    enum: ['Not Evaluated','Not Contacted','Catalogue Shared','Discussion Started','Technically Interested','Commercially Interested','Proposal Requested','Ordered','Not Interested'],
    default: 'Not Evaluated',
  },
  notes:          { type: String },
  last_updated_at:{ type: Date, default: Date.now },
}, { timestamps: true });

productInterestSchema.index({ company_id: 1, product_id: 1 }, { unique: true });

export default mongoose.model('ProductInterest', productInterestSchema);
