import mongoose from 'mongoose';

const NutritionSchema = new mongoose.Schema({
  calories: {
    type: Number,
    required: true,
    min: 0
  },
  protein: {
    type: Number,
    required: true,
    min: 0
  },
  fat: {
    type: Number,
    required: true,
    min: 0
  },
  carbohydrates: {
    type: Number,
    required: true,
    min: 0
  },
  fiber: {
    type: Number,
    required: true,
    min: 0
  },
  calcium: {
    type: Number,
    default: 0
  },
  phosphorus: {
    type: Number,
    default: 0
  }
}, { _id: false });

const IngredientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  quantity: {
    type: String,
    required: true
  },
  unit: {
    type: String,
    required: true,
    enum: ['grams', 'cups', 'pieces', 'tablespoons', 'teaspoons', 'ounces']
  }
}, { _id: false });

const MealSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Meal name is required'],
    trim: true,
    maxlength: [100, 'Meal name cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Meal description is required'],
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  primaryProtein: {
    type: String,
    required: [true, 'Primary protein is required'],
    enum: ['Chicken', 'Beef', 'Fish', 'Turkey', 'Lamb', 'Duck', 'Vegetarian']
  },
  suitableFor: {
    sizes: [{
      type: String,
      enum: ['Small', 'Medium', 'Large', 'Extra Large']
    }],
    activityLevels: [{
      type: String,
      enum: ['Low', 'Moderate', 'High', 'Very High']
    }],
    ageGroups: [{
      type: String,
      enum: ['Puppy', 'Adult', 'Senior']
    }]
  },
  ingredients: [IngredientSchema],
  nutrition: {
    type: NutritionSchema,
    required: true
  },
  allergens: [{
    type: String,
    trim: true
  }],
  price: {
    type: Number,
    required: [true, 'Meal price is required'],
    min: [0, 'Price cannot be negative']
  },
  servingSize: {
    type: String,
    required: [true, 'Serving size is required']
  },
  preparationTime: {
    type: Number,
    required: [true, 'Preparation time is required'],
    min: [1, 'Preparation time must be at least 1 minute']
  },
  cookingInstructions: [{
    step: {
      type: Number,
      required: true
    },
    instruction: {
      type: String,
      required: true,
      trim: true
    }
  }],
  imageUrl: {
    type: String,
    default: null
  },
  category: {
    type: String,
    enum: ['Breakfast', 'Lunch', 'Dinner', 'Snack', 'Treat'],
    required: [true, 'Meal category is required']
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    default: 'Medium'
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  tags: [{
    type: String,
    trim: true
  }],
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0
  },
  reviewCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Indexes for efficient queries
MealSchema.index({ primaryProtein: 1 });
MealSchema.index({ 'suitableFor.sizes': 1 });
MealSchema.index({ 'suitableFor.activityLevels': 1 });
MealSchema.index({ category: 1 });
MealSchema.index({ price: 1 });
MealSchema.index({ rating: -1 });
MealSchema.index({ isAvailable: 1 });

export default mongoose.models.Meal || mongoose.model('Meal', MealSchema);