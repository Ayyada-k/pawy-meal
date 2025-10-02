import connectDB from '@/lib/db';
import User from '@/models/User';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    await connectDB();
    
    const { email, password, username } = await request.json();
    
    // Allow login with either email or username
    if ((!email && !username) || !password) {
      return NextResponse.json({
        success: false,
        error: 'Email/username and password are required'
      }, { status: 400 });
    }

    // Find user by email or username
    const query = email 
      ? { email: email.toLowerCase() }
      : { username: username };
    
    const user = await User.findOne(query);
    
    if (!user || !user.isActive) {
      return NextResponse.json({
        success: false,
        error: 'Invalid credentials'
      }, { status: 401 });
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    
    if (!isPasswordValid) {
      return NextResponse.json({
        success: false,
        error: 'Invalid credentials'
      }, { status: 401 });
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    // Return user data without password
    const userResponse = user.toJSON();

    return NextResponse.json({
      success: true,
      data: userResponse,
      message: `Welcome ${user.firstName}! Logged in as ${user.role}`
    }, { status: 200 });

  } catch (error) {
    console.error('POST /api/login error:', error);
    return NextResponse.json({
      success: false,
      error: 'Authentication failed'
    }, { status: 500 });
  }
}