interface SendToDiscordOptions {
  webhookUrl: string;
  fileName: string;
  fileUrl: string;
  fileType: string;
  uploadedBy: string;
  groupName: string;
}

export async function sendToDiscord({ 
  webhookUrl, 
  fileName, 
  fileUrl, 
  fileType, 
  uploadedBy, 
  groupName 
}: SendToDiscordOptions) {
  try {
    const isImage = fileType.startsWith('image/');
    
    const payload = {
      content: `📄 New file uploaded to **${groupName}**!`,
      embeds: [
        {
          title: fileName,
          url: fileUrl,
          color: isImage ? 0x5865F2 : 0x10B981,
          fields: [
            {
              name: 'Uploaded by',
              value: uploadedBy,
              inline: true,
            },
            {
              name: 'File Type',
              value: fileType,
              inline: true,
            },
          ],
          image: isImage ? { url: fileUrl } : undefined,
          timestamp: new Date().toISOString(),
        },
      ],
    };

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      console.error('Discord webhook error:', response.status, response.statusText);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error sending to Discord:', error);
    return false;
  }
}

interface SendToWhatsAppOptions {
  webhookUrl: string;
  fileName: string;
  fileUrl: string;
  fileType: string;
  uploadedBy: string;
  groupName: string;
}

export async function sendToWhatsApp({ 
  webhookUrl, 
  fileName, 
  fileUrl, 
  fileType, 
  uploadedBy, 
  groupName 
}: SendToWhatsAppOptions) {
  try {
    // This is a placeholder - you'll need to use a service like Twilio, WhatsApp Business API, or a custom webhook
    console.log('Sending to WhatsApp:', { fileName, fileUrl, groupName, uploadedBy });
    
    // Example for Twilio (you'd need to add your Twilio credentials to .env)
    /*
    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const authToken = process.env.TWILIO_AUTH_TOKEN;
    const fromWhatsAppNumber = process.env.TWILIO_WHATSAPP_NUMBER;
    
    const client = require('twilio')(accountSid, authToken);
    
    await client.messages.create({
      body: `📄 New file uploaded to ${groupName}!\n\nFile: ${fileName}\nUploaded by: ${uploadedBy}\nDownload: ${fileUrl}`,
      from: `whatsapp:${fromWhatsAppNumber}`,
      to: `whatsapp:${webhookUrl}`, // This would be the recipient's WhatsApp number
    });
    */
    
    return true;
  } catch (error) {
    console.error('Error sending to WhatsApp:', error);
    return false;
  }
}
