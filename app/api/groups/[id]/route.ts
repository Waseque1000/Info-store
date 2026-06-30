import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Group from '@/models/Group';
import User from '@/models/User';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await connectDB();
    
    const group = await Group.findById(id);

    if (!group) {
      return NextResponse.json(
        { error: 'Group not found' },
        { status: 404 }
      );
    }

    // Get member details
    const members = await User.find({ uid: { $in: group.members } });
    const membersWithRoles = members.map(member => ({
      ...member.toObject(),
      role: member.uid === group.createdBy ? 'admin' : 'member'
    }));

    return NextResponse.json({ 
      group: group.toObject(), 
      members: membersWithRoles 
    }, { status: 200 });
  } catch (error) {
    console.error('Error fetching group:', error);
    return NextResponse.json(
      { error: 'Failed to fetch group' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const uid = searchParams.get('uid');

    if (!uid) {
      return NextResponse.json(
        { error: 'UID is required' },
        { status: 400 }
      );
    }

    const group = await Group.findById(id);

    if (!group) {
      return NextResponse.json(
        { error: 'Group not found' },
        { status: 404 }
      );
    }

    // Check if user is admin (creator)
    if (group.createdBy !== uid) {
      return NextResponse.json(
        { error: 'Only group admin can delete the group' },
        { status: 403 }
      );
    }

    await Group.findByIdAndDelete(id);

    return NextResponse.json({ message: 'Group deleted successfully' }, { status: 200 });
  } catch (error) {
    console.error('Error deleting group:', error);
    return NextResponse.json(
      { error: 'Failed to delete group' },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await connectDB();
    
    const { action, uid, targetUid, discordWebhookUrl, whatsappWebhookUrl } = await request.json();

    const group = await Group.findById(id);

    if (!group) {
      return NextResponse.json(
        { error: 'Group not found' },
        { status: 404 }
      );
    }

    if (action === 'leave') {
      // Remove user from group
      group.members = group.members.filter(member => member !== uid);
      await group.save();
      return NextResponse.json({ group }, { status: 200 });
    }

    if (action === 'remove_member') {
      // Check if user is admin
      if (group.createdBy !== uid) {
        return NextResponse.json(
          { error: 'Only group admin can remove members' },
          { status: 403 }
        );
      }

      // Remove target user from group
      group.members = group.members.filter(member => member !== targetUid);
      await group.save();
      return NextResponse.json({ group }, { status: 200 });
    }

    if (action === 'update_webhooks') {
      // Check if user is admin
      if (group.createdBy !== uid) {
        return NextResponse.json(
          { error: 'Only group admin can update webhooks' },
          { status: 403 }
        );
      }

      // Update webhook URLs
      if (discordWebhookUrl !== undefined) {
        group.discordWebhookUrl = discordWebhookUrl;
      }
      if (whatsappWebhookUrl !== undefined) {
        group.whatsappWebhookUrl = whatsappWebhookUrl;
      }

      await group.save();
      return NextResponse.json({ group }, { status: 200 });
    }

    return NextResponse.json(
      { error: 'Invalid action' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Error updating group:', error);
    return NextResponse.json(
      { error: 'Failed to update group' },
      { status: 500 }
    );
  }
}