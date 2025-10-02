import connectDB from '@/lib/db';
import User from '@/models/User';
import { NextResponse } from 'next/server';

// GET /api/user/[id] - Get a specific user by ID
export async function GET(request, { params }) {
  try {
    await connectDB();
    
    const { id } = params;
    
    const user = await User.findById(id).select('-password');
    
    if (!user || !user.isActive) {
      return NextResponse.json({
        success: false,
        error: 'User not found'
      }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: user
    }, { status: 200 });

  } catch (error) {
    console.error('GET /api/user/[id] error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch user'
    }, { status: 500 });
  }
}

// PUT /api/user/[id] - Update a specific user
export async function PUT(request, { params }) {
  try {
    await connectDB();
    
    const { id } = params;
    const body = await request.json();
    
    // Remove fields that shouldn't be updated
    delete body._id;
    delete body.password; // Don't allow password updates via this route
    delete body.createdAt;
    delete body.updatedAt;
    
    const user = await User.findByIdAndUpdate(
      id,
      { $set: body },
      { new: true, runValidators: true }
    ).select('-password');
    
    if (!user) {
      return NextResponse.json({
        success: false,
        error: 'User not found'
      }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: user,
      message: 'User updated successfully'
    }, { status: 200 });

  } catch (error) {
    console.error('PUT /api/user/[id] error:', error);
    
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
      error: 'Failed to update user'
    }, { status: 500 });
  }
}

// DELETE /api/user/[id] - Soft delete a specific user
export async function DELETE(request, { params }) {
  try {
    await connectDB();
    
    const { id } = params;
    
    const user = await User.findByIdAndUpdate(
      id,
      { $set: { isActive: false } },
      { new: true }
    ).select('-password');
    
    if (!user) {
      return NextResponse.json({
        success: false,
        error: 'User not found'
      }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: user,
      message: 'User deleted successfully'
    }, { status: 200 });

  } catch (error) {
    console.error('DELETE /api/user/[id] error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to delete user'
    }, { status: 500 });
  }
}