import connectDB from '@/lib/db';
import Meal from '@/models/Meal';
import { NextResponse } from 'next/server';

// GET /api/menu/[id] - Get a specific meal by ID
export async function GET(request, { params }) {
  try {
    await connectDB();
    
    const { id } = params;
    
    const meal = await Meal.findById(id);
    
    if (!meal || !meal.isAvailable) {
      return NextResponse.json({
        success: false,
        error: 'Meal not found'
      }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: meal
    }, { status: 200 });

  } catch (error) {
    console.error('GET /api/menu/[id] error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch meal'
    }, { status: 500 });
  }
}

// PUT /api/menu/[id] - Update a specific meal
export async function PUT(request, { params }) {
  try {
    await connectDB();
    
    const { id } = params;
    const body = await request.json();
    
    // Remove fields that shouldn't be updated
    delete body._id;
    delete body.createdAt;
    delete body.updatedAt;
    
    const meal = await Meal.findByIdAndUpdate(
      id,
      { $set: body },
      { new: true, runValidators: true }
    );
    
    if (!meal) {
      return NextResponse.json({
        success: false,
        error: 'Meal not found'
      }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: meal,
      message: 'Meal updated successfully'
    }, { status: 200 });

  } catch (error) {
    console.error('PUT /api/menu/[id] error:', error);
    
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
      error: 'Failed to update meal'
    }, { status: 500 });
  }
}

// DELETE /api/menu/[id] - Soft delete a specific meal
export async function DELETE(request, { params }) {
  try {
    await connectDB();
    
    const { id } = params;
    
    const meal = await Meal.findByIdAndUpdate(
      id,
      { $set: { isAvailable: false } },
      { new: true }
    );
    
    if (!meal) {
      return NextResponse.json({
        success: false,
        error: 'Meal not found'
      }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: meal,
      message: 'Meal deleted successfully'
    }, { status: 200 });

  } catch (error) {
    console.error('DELETE /api/menu/[id] error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to delete meal'
    }, { status: 500 });
  }
}