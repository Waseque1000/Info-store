import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import File from '@/models/File';
import Group from '@/models/Group';
import User from '@/models/User';
import { sendToDiscord, sendToWhatsApp } from '@/lib/webhooks';
import cloudinary from '@/lib/cloudinary';

export async function POST(request: NextRequest) {
  try {
    console.log('=== Starting file upload ===');
    console.log('Cloudinary config check:', {
      cloud_name: !!process.env.CLOUDINARY_CLOUD_NAME,
      api_key: !!process.env.CLOUDINARY_API_KEY,
      api_secret: !!process.env.CLOUDINARY_API_SECRET
    });
    await connectDB();
    console.log('Connected to MongoDB');
    
    // Parse form data
    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    const uploadedBy = formData.get('uploadedBy') as string;
    const groupId = formData.get('groupId') as string;

    console.log('Form data parsed:', { hasFile: !!file, uploadedBy, groupId });

    if (!file || !uploadedBy || !groupId) {
      return NextResponse.json(
        { error: 'File, uploadedBy, and groupId are required' },
        { status: 400 }
      );
    }

    // Validate file type and size
    const allowedTypes = [
      'image/png', 'image/jpeg', 'image/gif', 'image/webp',
      'application/pdf', 'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/zip', 'application/x-rar-compressed'
    ];

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Invalid file type' },
        { status: 400 }
      );
    }

    if (file.size > 10 * 1024 * 1024) { // 10MB limit
      return NextResponse.json(
        { error: 'File size too large (max 10MB)' },
        { status: 400 }
      );
    }

    console.log('File validated:', { name: file.name, type: file.type, size: file.size });

    // Convert file to base64
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64 = `data:${file.type};base64,${buffer.toString('base64')}`;

    console.log('File converted to base64');

    // Upload to Cloudinary
    console.log('Uploading to Cloudinary...');
    const uploadResult = await cloudinary.uploader.upload(base64, {
      folder: `groups/${groupId}`,
      resource_type: 'auto'
    });
    console.log('Cloudinary upload successful:', uploadResult.secure_url);

    // Save file info to MongoDB
    console.log('Saving file info to MongoDB...');
    const newFile = new File({
      fileName: file.name,
      fileUrl: uploadResult.secure_url,
      fileType: file.type,
      fileSize: file.size,
      uploadedBy,
      groupId,
    });

    await newFile.save();
    console.log('File info saved to MongoDB');

    // Send notifications to configured webhooks
    console.log('Fetching group and user for webhooks...');
    const [group, user] = await Promise.all([
      Group.findById(groupId),
      User.findOne({ uid: uploadedBy })
    ]);

    if (group && user) {
      const uploaderName = user.name;
      console.log('Sending webhooks...');
      
      if (group.discordWebhookUrl) {
        await sendToDiscord({
          webhookUrl: group.discordWebhookUrl,
          fileName: file.name,
          fileUrl: uploadResult.secure_url,
          fileType: file.type,
          uploadedBy: uploaderName,
          groupName: group.groupName
        });
        console.log('Discord webhook sent');
      }
      
      if (group.whatsappWebhookUrl) {
        await sendToWhatsApp({
          webhookUrl: group.whatsappWebhookUrl,
          fileName: file.name,
          fileUrl: uploadResult.secure_url,
          fileType: file.type,
          uploadedBy: uploaderName,
          groupName: group.groupName
        });
        console.log('WhatsApp webhook sent');
      }
    }

    console.log('=== File upload complete ===');
    return NextResponse.json({ file: newFile }, { status: 201 });
  } catch (error) {
    console.error('=== Error saving file ===');
    console.error('Error details:', error);
    return NextResponse.json(
      { error: 'Failed to save file', details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const groupId = searchParams.get('groupId');
    const uid = searchParams.get('uid');

    if (groupId) {
      const files = await File.find({ groupId }).sort({ createdAt: -1 });
      return NextResponse.json({ files }, { status: 200 });
    }

    if (uid) {
      // Get recent files for user dashboard
      const files = await File.find({ uploadedBy: uid })
        .sort({ createdAt: -1 })
        .limit(10);
      return NextResponse.json({ files }, { status: 200 });
    }

    return NextResponse.json(
      { error: 'Group ID or UID is required' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Error fetching files:', error);
    return NextResponse.json(
      { error: 'Failed to fetch files' },
      { status: 500 }
    );
  }
}