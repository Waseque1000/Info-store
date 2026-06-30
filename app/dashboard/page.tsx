'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  Cloud, 
  Plus, 
  Users, 
  FileText, 
  HardDrive, 
  Settings, 
  LogOut,
  FolderOpen,
  Upload,
  Search,
  Copy,
  Check,
  Sparkles,
  Zap,
  TrendingUp,
  Star,
  Bell,
  Menu
} from 'lucide-react';
import { Group, FileDocument, StorageUsage } from '@/types';
import { formatFileSize, formatDate, getFileTypeIcon } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const [groups, setGroups] = useState<Group[]>([]);
  const [recentFiles, setRecentFiles] = useState<FileDocument[]>([]);
  const [storageUsage, setStorageUsage] = useState<StorageUsage>({ totalFiles: 0, totalSize: 0, usedSpace: '0 B' });
  const [showCreateGroup, setShowCreateGroup] = useState(false);
  const [showJoinGroup, setShowJoinGroup] = useState(false);
  const [groupName, setGroupName] = useState('');
  const [groupCode, setGroupCode] = useState('');
  const [copiedGroupCode, setCopiedGroupCode] = useState<string | null>(null);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/');
      return;
    }

    if (user) {
      fetchDashboardData();
    }
  }, [user, loading, router]);

  const fetchDashboardData = async () => {
    try {
      const [groupsRes, filesRes, storageRes] = await Promise.all([
        fetch(`/api/groups?uid=${user?.uid}`),
        fetch(`/api/files?uid=${user?.uid}`),
        fetch(`/api/storage/usage?uid=${user?.uid}`)
      ]);

      const groupsData = await groupsRes.json();
      const filesData = await filesRes.json();
      const storageData = await storageRes.json();

      setGroups(groupsData.groups || []);
      setRecentFiles(filesData.files || []);
      setStorageUsage(storageData);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoadingData(false);
    }
  };

  const createGroup = async () => {
    if (!groupName.trim()) {
      toast.error('Please enter a group name');
      return;
    }

    try {
      const response = await fetch('/api/groups', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          groupName: groupName.trim(),
          createdBy: user?.uid
        })
      });

      const data = await response.json();

      if (response.ok) {
        setGroups([...groups, data.group]);
        setGroupName('');
        setShowCreateGroup(false);
        toast.success('Group created successfully!');
      } else {
        toast.error(data.error || 'Failed to create group');
      }
    } catch (error) {
      console.error('Error creating group:', error);
      toast.error('Failed to create group');
    }
  };

  const joinGroup = async () => {
    if (!groupCode.trim()) {
      toast.error('Please enter a group code');
      return;
    }

    try {
      const response = await fetch('/api/groups/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          groupCode: groupCode.trim().toUpperCase(),
          uid: user?.uid
        })
      });

      const data = await response.json();

      if (response.ok) {
        fetchDashboardData();
        setGroupCode('');
        setShowJoinGroup(false);
        toast.success('Joined group successfully!');
      } else {
        toast.error(data.error || 'Failed to join group');
      }
    } catch (error) {
      console.error('Error joining group:', error);
      toast.error('Failed to join group');
    }
  };

  const copyGroupCode = async (code: string) => {
    await navigator.clipboard.writeText(code);
    setCopiedGroupCode(code);
    toast.success('Group code copied to clipboard!');
    setTimeout(() => setCopiedGroupCode(null), 2000);
  };

  if (loading || loadingData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
        <div className="text-center">
          <div className="relative mb-8">
            <div className="animate-spin rounded-full h-20 w-20 border-4 border-transparent border-t-white border-r-white mx-auto"></div>
            <div className="absolute inset-0 animate-ping rounded-full h-20 w-20 border-4 border-white opacity-20"></div>
          </div>
          <p className="text-white/80 text-lg">Loading your workspace...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-gray-200 shadow-sm sticky top-0 z-50">
        <div className="px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
                  <Cloud className="h-8 w-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  CloudStore
                </h1>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3 bg-white/70 rounded-full px-4 py-2 border border-gray-200 shadow-sm">
                <img
                  src={user.photoURL || ''}
                  alt={user.displayName || ''}
                  className="w-8 h-8 rounded-full"
                />
                <span className="text-sm font-medium text-gray-700">
                  {user.displayName}
                </span>
              </div>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={logout}
                className="text-gray-600 hover:text-gray-900 hover:bg-red-50"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="p-6 max-w-7xl mx-auto">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-8 text-white shadow-xl">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-4xl font-bold mb-3">
                    Welcome back, {user.displayName?.split(' ')[0]}! 👋
                  </h2>
                  <p className="text-xl text-white/90 mb-6">
                    Ready to manage your files and collaborate with your team?
                  </p>
                  <div className="flex items-center space-x-6 text-white/80">
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-5 h-5" />
                      <span>All systems running smoothly</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Star className="w-5 h-5 text-yellow-400" />
                      <span>Premium features enabled</span>
                    </div>
                  </div>
                </div>
                <div className="hidden md:block">
                  <div className="w-32 h-32 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <Zap className="w-16 h-16 text-yellow-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Your Groups</CardTitle>
              <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg">
                <Users className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{groups.length}</div>
              <p className="text-xs text-gray-500 flex items-center mt-1">
                <TrendingUp className="w-3 h-3 mr-1 text-green-500" />
                Active collaborations
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Files Uploaded</CardTitle>
              <div className="p-2 bg-gradient-to-br from-green-500 to-green-600 rounded-lg">
                <FileText className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{storageUsage.totalFiles}</div>
              <p className="text-xs text-gray-500 flex items-center mt-1">
                <Upload className="w-3 h-3 mr-1 text-blue-500" />
                Total contributions
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Storage Used</CardTitle>
              <div className="p-2 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg">
                <HardDrive className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{storageUsage.usedSpace}</div>
              <p className="text-xs text-gray-500 flex items-center mt-1">
                <Zap className="w-3 h-3 mr-1 text-yellow-500" />
                Out of 5GB free
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 mb-8">
          {groups.length > 0 && (
            <Button
              onClick={() => router.push(`/group/${groups[0]._id}`)}
              className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 px-6 py-3 rounded-full"
            >
              <Upload className="h-5 w-5 mr-2" />
              Upload Now
            </Button>
          )}

          <Dialog open={showCreateGroup} onOpenChange={setShowCreateGroup}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 px-6 py-3 rounded-full">
                <Plus className="h-5 w-5 mr-2" />
                Create New Group
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-gray-900">Create New Group</DialogTitle>
                <DialogDescription className="text-gray-600">
                  Start collaborating with your team by creating a new group workspace.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <Input
                  placeholder="Enter an awesome group name..."
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && createGroup()}
                  className="border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                />
                <div className="flex space-x-2">
                  <Button onClick={createGroup} className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Create Group
                  </Button>
                  <Button variant="outline" onClick={() => setShowCreateGroup(false)} className="border-gray-300">
                    Cancel
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={showJoinGroup} onOpenChange={setShowJoinGroup}>
            <DialogTrigger asChild>
              <Button variant="outline" className="border-blue-200 text-blue-600 hover:bg-blue-50 shadow-md hover:shadow-lg transition-all duration-300 px-6 py-3 rounded-full">
                <Users className="h-5 w-5 mr-2" />
                Join Existing Group
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-gray-900">Join Group</DialogTitle>
                <DialogDescription className="text-gray-600">
                  Enter the invite code shared by your team to join their workspace.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <Input
                  placeholder="Enter group code (e.g., ABC12345)"
                  value={groupCode}
                  onChange={(e) => setGroupCode(e.target.value.toUpperCase())}
                  onKeyPress={(e) => e.key === 'Enter' && joinGroup()}
                  className="border-gray-200 focus:border-blue-500 focus:ring-blue-500 font-mono text-center text-lg tracking-widest"
                />
                <div className="flex space-x-2">
                  <Button onClick={joinGroup} className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700">
                    <Users className="w-4 h-4 mr-2" />
                    Join Group
                  </Button>
                  <Button variant="outline" onClick={() => setShowJoinGroup(false)} className="border-gray-300">
                    Cancel
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Groups Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="h-5 w-5 mr-2" />
                Your Groups
              </CardTitle>
              <CardDescription>
                Groups you're a member of
              </CardDescription>
            </CardHeader>
            <CardContent>
              {groups.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <FolderOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No groups yet</p>
                  <p className="text-sm">Create or join a group to get started</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {groups.map((group) => (
                    <div
                      key={group._id}
                      className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                      onClick={() => router.push(`/group/${group._id}`)}
                    >
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{group.groupName}</h3>
                        <p className="text-sm text-gray-500">
                          {group.members.length} member{group.members.length !== 1 ? 's' : ''}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <code className="px-2 py-1 bg-gray-100 rounded text-sm font-mono">
                          {group.groupCode}
                        </code>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            copyGroupCode(group.groupCode);
                          }}
                        >
                          {copiedGroupCode === group.groupCode ? (
                            <Check className="h-4 w-4 text-green-600" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Files Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Recent Files
              </CardTitle>
              <CardDescription>
                Files you've recently uploaded
              </CardDescription>
            </CardHeader>
            <CardContent>
              {recentFiles.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Upload className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No files uploaded yet</p>
                  <p className="text-sm">Upload files to groups to see them here</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {recentFiles.map((file) => (
                    <div
                      key={file._id}
                      className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">
                          {getFileTypeIcon(file.fileType)}
                        </span>
                        <div>
                          <h3 className="font-medium text-gray-900 truncate max-w-48">
                            {file.fileName}
                          </h3>
                          <p className="text-sm text-gray-500">
                            {formatFileSize(file.fileSize)} • {formatDate(file.createdAt)}
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => window.open(file.fileUrl, '_blank')}
                      >
                        View
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}