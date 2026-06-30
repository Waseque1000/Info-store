import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Group from '@/models/Group';

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    
    const { groupCode, uid } = await request.json();

    if (!groupCode || !uid) {
      return NextResponse.json(
        { error: 'Group code and UID are required' },
        { status: 400 }
      );
    }

    const group = await Group.findOne({ groupCode });

    if (!group) {
      return NextResponse.json(
        { error: 'Group not found' },
        { status: 404 }
      );
    }

    if (group.members.includes(uid)) {
      return NextResponse.json(
        { error: 'Already a member of this group' },
        { status: 400 }
      );
    }

    group.members.push(uid);
    await group.save();

    return NextResponse.json({ group }, { status: 200 });
  } catch (error) {
    console.error('Error joining group:', error);
    return NextResponse.json(
      { error: 'Failed to join group' },
      { status: 500 }
    );
  }
}