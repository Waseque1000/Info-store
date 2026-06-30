import mongoose, { Schema, Document } from 'mongoose';

export interface IGroup extends Document {
  groupName: string;
  groupCode: string;
  createdBy: string;
  members: string[];
  discordWebhookUrl?: string;
  whatsappWebhookUrl?: string;
  createdAt: Date;
}

const GroupSchema = new Schema<IGroup>({
  groupName: {
    type: String,
    required: true,
  },
  groupCode: {
    type: String,
    required: true,
    unique: true,
  },
  createdBy: {
    type: String,
    required: true,
  },
  members: [{
    type: String,
    required: true,
  }],
  discordWebhookUrl: {
    type: String,
    default: '',
  },
  whatsappWebhookUrl: {
    type: String,
    default: '',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Group || mongoose.model<IGroup>('Group', GroupSchema);