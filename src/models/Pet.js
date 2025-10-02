import mongoose from 'mongoose';

const PetSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Pet name is required'],
    trim: true,
    maxlength: [50, 'Pet name cannot exceed 50 characters']
  },
  breed: {
    type: String,
    required: [true, 'Pet breed is required'],
    trim: true
  },
  age: {
    type: Number,
    required: [true, 'Pet age is required'],
    min: [0, 'Age cannot be negative'],
    max: [30, 'Age cannot exceed 30 years']
  },
  weight: {
    type: Number,
    required: [true, 'Pet weight is required'],
    min: [0.1, 'Weight must be at least 0.1 kg']
  },
  size: {
    type: String,
    enum: ['Small', 'Medium', 'Large', 'Extra Large'],
    required: [true, 'Pet size is required']
  },
  activityLevel: {
    type: String,
    enum: ['Low', 'Moderate', 'High', 'Very High'],
    required: [true, 'Activity level is required']
  },
  allergies: [{
    type: String,
    trim: true
  }],
  medicalConditions: [{
    type: String,
    trim: true
  }],
  preferredProteins: [{
    type: String,
    enum: ['Chicken', 'Beef', 'Fish', 'Turkey', 'Lamb', 'Duck', 'Vegetarian']
  }],
  dietaryRestrictions: [{
    type: String,
    trim: true
  }],
  ownerId: {
    type: String,
    required: [true, 'Owner ID is required']
  },
  profileImage: {
    type: String,
    default: null
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Index for efficient queries
PetSchema.index({ ownerId: 1 });
PetSchema.index({ breed: 1 });
PetSchema.index({ size: 1, activityLevel: 1 });

export default mongoose.models.Pet || mongoose.model('Pet', PetSchema);