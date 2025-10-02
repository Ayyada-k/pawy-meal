import connectDB from '@/lib/db';
import Meal from '@/models/Meal';
import { NextResponse } from 'next/server';

// GET /api/menu - Get all meals with optional filtering
export async function GET(request) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const primaryProtein = searchParams.get('primaryProtein');
    const category = searchParams.get('category');
    const size = searchParams.get('size');
    const activityLevel = searchParams.get('activityLevel');
    const allergens = searchParams.get('allergens');
    const minPrice = parseFloat(searchParams.get('minPrice')) || 0;
    const maxPrice = parseFloat(searchParams.get('maxPrice')) || Number.MAX_VALUE;
    const difficulty = searchParams.get('difficulty');
    const minRating = parseFloat(searchParams.get('minRating')) || 0;
    const page = parseInt(searchParams.get('page')) || 1;
    const limit = parseInt(searchParams.get('limit')) || 12;
    const sortBy = searchParams.get('sortBy') || 'createdAt';
    const sortOrder = searchParams.get('sortOrder') === 'asc' ? 1 : -1;
    const skip = (page - 1) * limit;

    // Build filter object
    const filter = { isAvailable: true };
    
    if (primaryProtein) filter.primaryProtein = primaryProtein;
    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;
    if (size) filter['suitableFor.sizes'] = { $in: [size] };
    if (activityLevel) filter['suitableFor.activityLevels'] = { $in: [activityLevel] };
    if (allergens) filter.allergens = { $nin: allergens.split(',') };
    
    filter.price = { $gte: minPrice, $lte: maxPrice };
    filter.rating = { $gte: minRating };

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder;

    // Get meals with pagination
    const meals = await Meal.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(limit);

    // Get total count for pagination
    const total = await Meal.countDocuments(filter);

    return NextResponse.json({
      success: true,
      data: meals,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    }, { status: 200 });

  } catch (error) {
    console.error('GET /api/menu error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch meals'
    }, { status: 500 });
  }
}

// POST /api/menu - Create a new meal
export async function POST(request) {
  try {
    await connectDB();
    
    const body = await request.json();
    
    // Validate required fields
    const requiredFields = ['name', 'description', 'primaryProtein', 'ingredients', 'nutrition', 'price', 'servingSize', 'preparationTime', 'category'];
    const missingFields = requiredFields.filter(field => !body[field]);
    
    if (missingFields.length > 0) {
      return NextResponse.json({
        success: false,
        error: `Missing required fields: ${missingFields.join(', ')}`
      }, { status: 400 });
    }

    // Create new meal
    const meal = new Meal(body);
    await meal.save();

    return NextResponse.json({
      success: true,
      data: meal,
      message: 'Meal created successfully'
    }, { status: 201 });

  } catch (error) {
    console.error('POST /api/menu error:', error);
    
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return NextResponse.json({
        success: false,
        error: 'Validation error',
        details: errors
      }, { status: 400 });
    }

    return NextResponse.json({
      success: false,
      error: 'Failed to create meal'
    }, { status: 500 });
  }
}

// PUT /api/menu - Update multiple meals (bulk update)
export async function PUT(request) {
  try {
    await connectDB();
    
    const body = await request.json();
    const { ids, updateData } = body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return NextResponse.json({
        success: false,
        error: 'Meal IDs array is required'
      }, { status: 400 });
    }

    // Update multiple meals
    const result = await Meal.updateMany(
      { _id: { $in: ids }, isAvailable: true },
      { $set: updateData },
      { new: true, runValidators: true }
    );

    return NextResponse.json({
      success: true,
      data: {
        matchedCount: result.matchedCount,
        modifiedCount: result.modifiedCount
      },
      message: `${result.modifiedCount} meals updated successfully`
    }, { status: 200 });

  } catch (error) {
    console.error('PUT /api/menu error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to update meals'
    }, { status: 500 });
  }
}

// DELETE /api/menu - Soft delete multiple meals
export async function DELETE(request) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const idsParam = searchParams.get('ids');

    if (!idsParam) {
      return NextResponse.json({
        success: false,
        error: 'Meal IDs are required'
      }, { status: 400 });
    }

    const ids = idsParam.split(',');

    // Soft delete (mark as unavailable)
    const result = await Meal.updateMany(
      { _id: { $in: ids } },
      { $set: { isAvailable: false } }
    );

    return NextResponse.json({
      success: true,
      data: {
        deletedCount: result.modifiedCount
      },
      message: `${result.modifiedCount} meals deleted successfully`
    }, { status: 200 });

  } catch (error) {
    console.error('DELETE /api/menu error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to delete meals'
    }, { status: 500 });
  }
}