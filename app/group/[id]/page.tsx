'use client';

import { useEffect, useState, useRef, use } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { 
  ArrowLeft,
  Upload,
  Users,
  Settings,
  Search,
  Download,
  Trash2,
  Copy,
  Check,
  MoreVertical,
  FileText,
  X,
  FolderOpen,
  Save
} from 'lucide-react';
import { Group, GroupMember, FileDocument } from '@/types';
import { formatFileSize, formatDate, getFileTypeIcon, isValidFileType } from '@/lib/utils';
import toast from 'react-hot-toast';
import { useDropzone } from 'react-dropzone';

interface GroupPageProps {
  params: { id: string };
}

export default function GroupPage({ params }: GroupPageProps) {
  const { id } = use(params);
  const { user, loading } = useAuth();
  const router = useRouter();
  const [group, setGroup] = useState<Group | null>(null);
  const [members, setMembers] = useState<GroupMember[]>([]);
  const [files, setFiles] = useState<FileDocument[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [discordWebhookUrl, setDiscordWebhookUrl] = useState('');
  const [whatsappWebhookUrl, setWhatsappWebhookUrl] = useState('');
  const [uploadProgress, setUploadProgress] = useState<{ [key: string]: number }>({});
  const [loadingData, setLoadingData] = useState(true);
  const [copiedCode, setCopiedCode] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);

  // Create a hidden file input ref
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/');
      return;
    }

    if (user && id) {
      fetchGroupData();
    }
  }, [user, loading, id, router]);

  useEffect(() => {
    if (group) {
      setDiscordWebhookUrl(group.discordWebhookUrl || '');
      setWhatsappWebhookUrl(group.whatsappWebhookUrl || '');
    }
  }, [group]);

  const saveWebhookSettings = async () => {
    try {
      setSavingSettings(true);
      const response = await fetch(`/api/groups/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'update_webhooks',
          uid: user?.uid,
          discordWebhookUrl,
          whatsappWebhookUrl
        })
      });

      if (response.ok) {
        const data = await response.json();
        setGroup(data.group);
        setShowSettingsModal(false);
        toast.success('Settings saved successfully!');
      } else {
        toast.error('Failed to save settings');
      }
    } catch (error) {
      console.error('Error saving settings:', error);
      toast.error('Failed to save settings');
    } finally {
      setSavingSettings(false);
    }
  };

  const fetchGroupData = async () => {
    try {
      const [groupRes, filesRes] = await Promise.all([
        fetch(`/api/groups/${id}`),
        fetch(`/api/files?groupId=${id}`)
      ]);

      const groupData = await groupRes.json();
      const filesData = await filesRes.json();

      if (groupRes.ok) {
        setGroup(groupData.group);
        setMembers(groupData.members);
        setIsAdmin(groupData.group.createdBy === user?.uid);
      }

      if (filesRes.ok) {
        setFiles(filesData.files || []);
      }
    } catch (error) {
      console.error('Error fetching group data:', error);
      toast.error('Failed to load group data');
    } finally {
      setLoadingData(false);
    }
  };

  // Handle direct file input
  const handleFileInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const fileArray = Array.from(files);
      onDrop(fileArray);
    }
    // Reset the input so the same file can be selected again
    event.target.value = '';
  };

  // Open file picker
  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  const onDrop = async (acceptedFiles: File[]) => {
    console.log('Files dropped:', acceptedFiles.length);
    
    for (const file of acceptedFiles) {
      console.log('Processing file:', file.name, 'Type:', file.type, 'Size:', file.size);
      
      if (!isValidFileType(file.type)) {
        console.log('File type not supported:', file.type);
        toast.error(`${file.name}: File type not supported`);
        continue;
      }

      if (file.size > 10 * 1024 * 1024) { // 10MB limit
        console.log('File too large:', file.size);
        toast.error(`${file.name}: File size too large (max 10MB)`);
        continue;
      }

      console.log('File validated, starting upload...');
      uploadFile(file);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: true,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp'],
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/zip': ['.zip'],
      'application/x-rar-compressed': ['.rar'],
    }
  });

  const uploadFile = async (file: File) => {
    // Check if user is authenticated
    if (!user || !user.uid) {
      toast.error('You must be signed in to upload files');
      return;
    }

    const fileId = Math.random().toString(36).substring(2, 15);
    
    try {
      // Simulate progress (Cloudinary doesn't give client-side progress easily without their SDK)
      setUploadProgress(prev => ({ ...prev, [fileId]: 0 }));
      
      let progress = 0;
      const progressInterval = setInterval(() => {
        progress += Math.random() * 20;
        if (progress > 90) progress = 90;
        setUploadProgress(prev => ({ ...prev, [fileId]: progress }));
      }, 300);

      // Create form data
      const formData = new FormData();
      formData.append('file', file);
      formData.append('uploadedBy', user.uid);
      formData.append('groupId', id);

      // Upload to our API
      const response = await fetch('/api/files', {
        method: 'POST',
        body: formData
      });

      clearInterval(progressInterval);
      setUploadProgress(prev => ({ ...prev, [fileId]: 100 }));

      if (response.ok) {
        const data = await response.json();
        setFiles(prev => [data.file, ...prev]);
        toast.success(`${file.name} uploaded successfully!`);
      } else {
        const errorData = await response.json();
        console.error('Failed to upload file:', errorData);
        toast.error(`Failed to upload ${file.name}: ${errorData.error || 'Unknown error'}`);
      }

      // Remove progress after a short delay
      setTimeout(() => {
        setUploadProgress(prev => {
          const newProgress = { ...prev };
          delete newProgress[fileId];
          return newProgress;
        });
      }, 1000);

    } catch (error) {
      console.error('Error uploading file:', error);
      toast.error(`Failed to upload ${file.name}: ${error instanceof Error ? error.message : 'Unknown error'}`);
      
      // Clear progress
      setUploadProgress(prev => {
        const newProgress = { ...prev };
        delete newProgress[fileId];
        return newProgress;
      });
    }
  };

  const deleteFile = async (fileId: string, fileName: string) => {
    if (!confirm(`Are you sure you want to delete "${fileName}"?`)) return;

    try {
      const response = await fetch(`/api/files/${fileId}?uid=${user?.uid}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        setFiles(prev => prev.filter(f => f._id !== fileId));
        toast.success('File deleted successfully');
      } else {
        const data = await response.json();
        toast.error(data.error || 'Failed to delete file');
      }
    } catch (error) {
      console.error('Error deleting file:', error);
      toast.error('Failed to delete file');
    }
  };

  const leaveGroup = async () => {
    if (!confirm('Are you sure you want to leave this group?')) return;

    try {
      const response = await fetch(`/api/groups/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'leave',
          uid: user?.uid
        })
      });

      if (response.ok) {
        toast.success('Left group successfully');
        router.push('/dashboard');
      } else {
        const data = await response.json();
        toast.error(data.error || 'Failed to leave group');
      }
    } catch (error) {
      console.error('Error leaving group:', error);
      toast.error('Failed to leave group');
    }
  };

  const removeMember = async (targetUid: string, memberName: string) => {
    if (!confirm(`Remove ${memberName} from the group?`)) return;

    try {
      const response = await fetch(`/api/groups/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'remove_member',
          uid: user?.uid,
          targetUid
        })
      });

      if (response.ok) {
        setMembers(prev => prev.filter(m => m.uid !== targetUid));
        toast.success(`${memberName} removed from group`);
      } else {
        const data = await response.json();
        toast.error(data.error || 'Failed to remove member');
      }
    } catch (error) {
      console.error('Error removing member:', error);
      toast.error('Failed to remove member');
    }
  };

  const copyGroupCode = async () => {
    if (group) {
      await navigator.clipboard.writeText(group.groupCode);
      setCopiedCode(true);
      toast.success('Group code copied to clipboard!');
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  const filteredFiles = files.filter(file =>
    file.fileName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading || loadingData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!group) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Group not found</h2>
          <Button onClick={() => router.push('/dashboard')}>
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              onClick={() => router.push('/dashboard')}
              className="p-2"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{group.groupName}</h1>
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <span>{members.length} members</span>
                <span>•</span>
                <code className="px-2 py-1 bg-gray-100 rounded font-mono">
                  {group.groupCode}
                </code>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={copyGroupCode}
                  className="p-1"
                >
                  {copiedCode ? (
                    <Check className="h-4 w-4 text-green-600" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* Hidden file input */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileInputChange}
              multiple
              accept=".png,.jpg,.jpeg,.gif,.webp,.pdf,.doc,.docx,.zip,.rar"
              style={{ display: 'none' }}
            />
            
            <Button
              onClick={openFilePicker}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Upload className="h-4 w-4 mr-2" />
              Upload Files
            </Button>
            
            <Button
              onClick={() => setShowUploadModal(true)}
              variant="outline"
              className="border-blue-200 text-blue-600 hover:bg-blue-50"
            >
              <FolderOpen className="h-4 w-4 mr-2" />
              Drag & Drop
            </Button>
            
            {isAdmin && (
              <Button
                onClick={() => setShowSettingsModal(true)}
                variant="outline"
                className="border-gray-200 text-gray-700 hover:bg-gray-50"
              >
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            )}
            
            {!isAdmin && (
              <Button
                variant="outline"
                onClick={leaveGroup}
                className="text-red-600 hover:text-red-700"
              >
                Leave Group
              </Button>
            )}
          </div>
        </div>
      </header>

      <div className="p-6">
        {/* Search and Stats */}
        <div className="flex justify-between items-center mb-6">
          <div className="relative max-w-md flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search files..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="text-sm text-gray-500">
            {files.length} files • {formatFileSize(files.reduce((sum, f) => sum + f.fileSize, 0))} total
          </div>
        </div>

        {/* Upload Progress Indicator */}
        {Object.keys(uploadProgress).length > 0 && (
          <div className="mb-6">
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-4">
                <h4 className="font-medium text-blue-900 mb-3 flex items-center">
                  <Upload className="h-4 w-4 mr-2" />
                  Uploading Files ({Object.keys(uploadProgress).length})
                </h4>
                {Object.entries(uploadProgress).map(([fileId, progress]) => (
                  <div key={fileId} className="mb-2">
                    <div className="flex justify-between text-sm text-blue-700 mb-1">
                      <span>Uploading...</span>
                      <span>{Math.round(progress)}%</span>
                    </div>
                    <div className="w-full bg-blue-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Files Section */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  Shared Files ({filteredFiles.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                {filteredFiles.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    {searchQuery ? (
                      <div>
                        <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>No files found matching "{searchQuery}"</p>
                      </div>
                    ) : (
                      <div>
                        <Upload className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p className="text-lg mb-2">No files uploaded yet</p>
                        <p className="text-sm mb-4">Upload files to share with group members</p>
                        <Button 
                          onClick={openFilePicker}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          <Upload className="h-4 w-4 mr-2" />
                          Upload Your First File
                        </Button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {filteredFiles.map((file) => {
                      const canDelete = isAdmin || file.uploadedBy === user?.uid;
                      const uploader = members.find(m => m.uid === file.uploadedBy);
                      
                      return (
                        <div
                          key={file._id}
                          className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <span className="text-3xl">
                              {getFileTypeIcon(file.fileType)}
                            </span>
                            {canDelete && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => deleteFile(file._id!, file.fileName)}
                                className="text-red-600 hover:text-red-700 p-1"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                          
                          <h3 className="font-medium text-gray-900 truncate mb-2">
                            {file.fileName}
                          </h3>
                          
                          <div className="text-sm text-gray-500 space-y-1">
                            <p>{formatFileSize(file.fileSize)}</p>
                            <p>Uploaded by {uploader?.name || 'Unknown'}</p>
                            <p>{formatDate(file.createdAt)}</p>
                          </div>
                          
                          <div className="flex space-x-2 mt-4">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => window.open(file.fileUrl, '_blank')}
                              className="flex-1"
                            >
                              <Download className="h-4 w-4 mr-1" />
                              Download
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Members Section */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  Members ({members.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {members.map((member) => (
                    <div
                      key={member._id}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center space-x-3">
                        <img
                          src={member.profileImage}
                          alt={member.name}
                          className="w-8 h-8 rounded-full"
                        />
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {member.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {member.role === 'admin' ? 'Admin' : 'Member'}
                          </p>
                        </div>
                      </div>
                      
                      {isAdmin && member.uid !== user?.uid && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeMember(member.uid, member.name)}
                          className="text-red-600 hover:text-red-700 p-1"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      <Dialog open={showUploadModal} onOpenChange={setShowUploadModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Upload Files</DialogTitle>
            <DialogDescription>
              Drag and drop files or click to browse. Supported: images, PDFs, documents, archives.
            </DialogDescription>
          </DialogHeader>
          
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
              isDragActive
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <input {...getInputProps()} />
            <Upload className="h-12 w-12 mx-auto mb-4 text-gray-400" />
            {isDragActive ? (
              <p>Drop the files here...</p>
            ) : (
              <div>
                <p className="text-lg mb-2">Drag & drop files here</p>
                <p className="text-sm text-gray-500">or click to browse</p>
                <p className="text-xs text-gray-400 mt-2">Max size: 10MB per file</p>
              </div>
            )}
          </div>

          {/* Upload Progress */}
          {Object.keys(uploadProgress).length > 0 && (
            <div className="space-y-2">
              <h4 className="font-medium">Uploading...</h4>
              {Object.entries(uploadProgress).map(([fileId, progress]) => (
                <div key={fileId} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>Uploading file...</span>
                    <span>{Math.round(progress)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Settings Dialog */}
      <Dialog open={showSettingsModal} onOpenChange={setShowSettingsModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Group Settings</DialogTitle>
            <DialogDescription>
              Configure webhook integrations for this group.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Discord Webhook URL
              </label>
              <Input
                type="url"
                placeholder="https://discord.com/api/webhooks/..."
                value={discordWebhookUrl}
                onChange={(e) => setDiscordWebhookUrl(e.target.value)}
              />
              <p className="text-xs text-gray-500 mt-1">
                Uploads will be sent to this Discord channel.
              </p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                WhatsApp Webhook (Optional)
              </label>
              <Input
                type="url"
                placeholder="https://your-whatsapp-webhook-url.com/..."
                value={whatsappWebhookUrl}
                onChange={(e) => setWhatsappWebhookUrl(e.target.value)}
              />
              <p className="text-xs text-gray-500 mt-1">
                Use a service like Twilio or WhatsApp Business API.
              </p>
            </div>
            
            <div className="flex justify-end space-x-2 pt-4">
              <Button
                variant="outline"
                onClick={() => setShowSettingsModal(false)}
                disabled={savingSettings}
              >
                Cancel
              </Button>
              <Button
                onClick={saveWebhookSettings}
                disabled={savingSettings}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {savingSettings ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Save
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}