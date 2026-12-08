// Model: User
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  email:     { type: String, required: true, unique: true, lowercase: true, trim: true },
  password:  { type: String, required: true, select: false },
  full_name: { type: String, required: true, trim: true },
  role: {
    type: String,
    enum: ['Administrator','Managing Director','Project Manager','Business Development Manager','Business Analyst','Sales Executive'],
    default: 'Business Analyst',
  },
  phone:      { type: String },
  avatar_url: { type: String },
  is_active:  { type: Boolean, default: true },
}, { timestamps: true });

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = function (plain) {
  return bcrypt.compare(plain, this.password);
};

// Never return password
userSchema.set('toJSON', {
  transform(_, obj) { delete obj.password; return obj; },
});

export default mongoose.model('User', userSchema);
