import mongoose, { Schema } from 'mongoose';

const adminSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    permissions: [{ type: String, default: ['manage_content'] }],
    title: { type: String, default: 'Platform Admin' }
  },
  { timestamps: true }
);

export const Admin = mongoose.model('Admin', adminSchema);
