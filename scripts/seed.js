import connectDB from '../src/lib/db.js';
import User from '../src/models/User.js';
import Pet from '../src/models/Pet.js';
import Meal from '../src/models/Meal.js';
import Order from '../src/models/Order.js';

// Sample Users
const sampleUsers = [
  {
    username: 'admin',
    email: 'admin@pawymeals.com',
    password: 'admin123',
    firstName: 'Admin',
    lastName: 'User',
    phone: '+1234567890',
    role: 'admin',
    permissions: ['users', 'orders', 'meals', 'reports', 'system']
  },
  {
    username: 'chef_mario',
    email: 'mario@pawymeals.com',
    password: 'chef123',
    firstName: 'Mario',
    lastName: 'Rossi',
    phone: '+1234567891',
    role: 'chef',
    specialties: ['Chicken Recipes', 'Fish Dishes', 'Grain-Free Meals'],
    experience: 5
  },
  {
    username: 'customer1',
    email: 'john@example.com',
    password: 'customer123',
    firstName: 'John',
    lastName: 'Doe',
    phone: '+1234567892',
    role: 'customer',
    address: {
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA'
    }
  },
  {
    username: 'driver1',
    email: 'driver@pawymeals.com',
    password: 'driver123',
    firstName: 'Mike',
    lastName: 'Johnson',
    phone: '+1234567893',
    role: 'delivery',
    vehicleInfo: {
      type: 'car',
      licensePlate: 'ABC123',
      model: 'Toyota Prius'
    },
    deliveryZones: ['Manhattan', 'Brooklyn']
  }
];

// Sample Pets
const samplePets = [
  {
    name: 'Buddy',
    breed: 'Golden Retriever',
    age: 3,
    weight: 30,
    size: 'Large',
    activityLevel: 'High',
    allergies: ['Chicken'],
    preferredProteins: ['Beef', 'Fish'],
    ownerId: 'customer1' // Will be replaced with actual user ID
  },
  {
    name: 'Whiskers',
    breed: 'Persian Cat',
    age: 2,
    weight: 4,
    size: 'Small',
    activityLevel: 'Low',
    allergies: [],
    preferredProteins: ['Fish', 'Turkey'],
    ownerId: 'customer1'
  },
  {
    name: 'Max',
    breed: 'German Shepherd',
    age: 5,
    weight: 35,
    size: 'Large',
    activityLevel: 'Very High',
    allergies: ['Dairy'],
    preferredProteins: ['Chicken', 'Beef'],
    ownerId: 'customer1'
  }
];

// Sample Meals
const sampleMeals = [
  {
    name: 'Premium Beef Bowl',
    description: 'High-quality grass-fed beef with sweet potatoes and vegetables',
    primaryProtein: 'Beef',
    suitableFor: {
      sizes: ['Medium', 'Large', 'Extra Large'],
      activityLevels: ['Moderate', 'High', 'Very High'],
      ageGroups: ['Adult', 'Senior']
    },
    ingredients: [
      { name: 'Grass-fed beef', quantity: '200', unit: 'grams' },
      { name: 'Sweet potato', quantity: '100', unit: 'grams' },
      { name: 'Carrots', quantity: '50', unit: 'grams' },
      { name: 'Green beans', quantity: '30', unit: 'grams' }
    ],
    nutrition: {
      calories: 450,
      protein: 35,
      fat: 18,
      carbohydrates: 25,
      fiber: 4,
      calcium: 120,
      phosphorus: 200
    },
    price: 12.99,
    servingSize: '380g',
    preparationTime: 25,
    category: 'Dinner',
    cookingInstructions: [
      { step: 1, instruction: 'Brown the beef in a pan' },
      { step: 2, instruction: 'Steam vegetables until tender' },
      { step: 3, instruction: 'Mix together and let cool' }
    ],
    tags: ['High Protein', 'Grain Free', 'Natural']
  },
  {
    name: 'Salmon & Rice Delight',
    description: 'Fresh salmon with brown rice and omega-3 rich ingredients',
    primaryProtein: 'Fish',
    suitableFor: {
      sizes: ['Small', 'Medium', 'Large'],
      activityLevels: ['Low', 'Moderate', 'High'],
      ageGroups: ['Puppy', 'Adult', 'Senior']
    },
    ingredients: [
      { name: 'Fresh salmon', quantity: '150', unit: 'grams' },
      { name: 'Brown rice', quantity: '80', unit: 'grams' },
      { name: 'Broccoli', quantity: '40', unit: 'grams' },
      { name: 'Fish oil', quantity: '1', unit: 'teaspoons' }
    ],
    nutrition: {
      calories: 380,
      protein: 28,
      fat: 15,
      carbohydrates: 30,
      fiber: 3,
      calcium: 80,
      phosphorus: 180
    },
    price: 14.99,
    servingSize: '270g',
    preparationTime: 20,
    category: 'Dinner',
    cookingInstructions: [
      { step: 1, instruction: 'Cook brown rice until fluffy' },
      { step: 2, instruction: 'Pan-sear salmon until flaky' },
      { step: 3, instruction: 'Steam broccoli and mix all ingredients' }
    ],
    tags: ['Omega-3', 'Heart Healthy', 'Easy Digest']
  },
  {
    name: 'Chicken & Vegetable Medley',
    description: 'Lean chicken breast with seasonal vegetables',
    primaryProtein: 'Chicken',
    suitableFor: {
      sizes: ['Small', 'Medium', 'Large'],
      activityLevels: ['Low', 'Moderate', 'High'],
      ageGroups: ['Puppy', 'Adult']
    },
    ingredients: [
      { name: 'Chicken breast', quantity: '180', unit: 'grams' },
      { name: 'Pumpkin', quantity: '60', unit: 'grams' },
      { name: 'Spinach', quantity: '20', unit: 'grams' },
      { name: 'Quinoa', quantity: '40', unit: 'grams' }
    ],
    nutrition: {
      calories: 350,
      protein: 32,
      fat: 8,
      carbohydrates: 28,
      fiber: 5,
      calcium: 100,
      phosphorus: 190
    },
    price: 10.99,
    servingSize: '300g',
    preparationTime: 18,
    category: 'Lunch',
    cookingInstructions: [
      { step: 1, instruction: 'Boil chicken breast until fully cooked' },
      { step: 2, instruction: 'Cook quinoa according to package instructions' },
      { step: 3, instruction: 'Steam vegetables and combine all ingredients' }
    ],
    tags: ['Low Fat', 'High Protein', 'Superfood']
  }
];

async function seedDatabase() {
  try {
    await connectDB();
    
    console.log('🌱 Starting database seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Pet.deleteMany({});
    await Meal.deleteMany({});
    await Order.deleteMany({});
    
    console.log('🗑️ Cleared existing data');

    // Create users
    const createdUsers = await User.insertMany(sampleUsers);
    console.log(`👥 Created ${createdUsers.length} users`);

    // Find customer user for pet creation
    const customer = createdUsers.find(user => user.role === 'customer');
    
    // Update pet owner IDs
    const petsWithOwners = samplePets.map(pet => ({
      ...pet,
      ownerId: customer._id.toString()
    }));

    // Create pets
    const createdPets = await Pet.insertMany(petsWithOwners);
    console.log(`🐾 Created ${createdPets.length} pets`);

    // Create meals
    const createdMeals = await Meal.insertMany(sampleMeals);
    console.log(`🍽️ Created ${createdMeals.length} meals`);

    // Create sample order
    const sampleOrder = {
      customerId: customer._id.toString(),
      customerName: customer.fullName,
      customerEmail: customer.email,
      customerPhone: customer.phone,
      items: [
        {
          mealId: createdMeals[0]._id,
          petId: createdPets[0]._id,
          quantity: 2,
          unitPrice: createdMeals[0].price,
          totalPrice: createdMeals[0].price * 2
        }
      ],
      subtotal: createdMeals[0].price * 2,
      tax: (createdMeals[0].price * 2) * 0.08,
      deliveryFee: 5.99,
      totalAmount: (createdMeals[0].price * 2) + ((createdMeals[0].price * 2) * 0.08) + 5.99,
      paymentMethod: 'Credit Card',
      deliveryAddress: customer.address,
      scheduledDeliveryDate: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
      scheduledDeliveryTime: '2:00 PM - 4:00 PM',
      estimatedPreparationTime: 25
    };

    const createdOrder = await Order.create(sampleOrder);
    console.log(`📦 Created sample order: ${createdOrder.orderNumber}`);

    console.log('✅ Database seeding completed successfully!');
    console.log('\n📋 Login Credentials:');
    console.log('Admin: admin@pawymeals.com / admin123');
    console.log('Chef: mario@pawymeals.com / chef123');
    console.log('Customer: john@example.com / customer123');
    console.log('Driver: driver@pawymeals.com / driver123');
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    process.exit(0);
  }
}

seedDatabase();