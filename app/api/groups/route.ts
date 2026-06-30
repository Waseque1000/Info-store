import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Group from '@/models/Group';
import User from '@/models/User';
import { generateGroupCode } from '@/lib/utils';

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    
    const { groupName, createdBy } = await request.json();

    if (!groupName || !createdBy) {
      return NextResponse.json(
        { error: 'Group name and creator are required' },
        { status: 400 }
      );
    }

    const groupCode = generateGroupCode();

    const group = new Group({
      groupName,
      groupCode,
      createdBy,
      members: [createdBy],
    });

    await group.save();

    return NextResponse.json({ group }, { status: 201 });
  } catch (error) {
    console.error('Error creating group:', error);
    return NextResponse.json(
      { error: 'Failed to create group' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const uid = searchParams.get('uid');

    if (!uid) {
      return NextResponse.json(
        { error: 'UID is required' },
        { status: 400 }
      );
    }

    const groups = await Group.find({ members: uid });

    return NextResponse.json({ groups }, { status: 200 });
  } catch (error) {
    console.error('Error fetching groups:', error);
    return NextResponse.json(
      { error: 'Failed to fetch groups' },
      { status: 500 }
    );
  }
}