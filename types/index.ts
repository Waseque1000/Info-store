export interface User {
  _id?: string;
  uid: string;
  name: string;
  email: string;
  profileImage: string;
  createdAt: Date;
}

export interface Group {
  _id?: string;
  groupName: string;
  groupCode: string;
  createdBy: string;
  members: string[];
  discordWebhookUrl?: string;
  whatsappWebhookUrl?: string;
  createdAt: Date;
}

export interface FileDocument {
  _id?: string;
  fileName: string;
  fileUrl: string;
  fileType: string;
  fileSize: number;
  uploadedBy: string;
  groupId: string;
  createdAt: Date;
}

export interface FileUpload {
  file: File;
  progress: number;
  status: 'uploading' | 'completed' | 'error';
}

export interface GroupMember {
  _id: string;
  uid: string;
  name: string;
  email: string;
  profileImage: string;
  role: 'admin' | 'member';
}

export interface StorageUsage {
  totalFiles: number;
  totalSize: number;
  usedSpace: string;
}