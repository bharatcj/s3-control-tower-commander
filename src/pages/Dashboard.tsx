
import React, { useState } from 'react';
import { Shield, FolderOpen, Plus, Upload, Settings, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const Dashboard = () => {
  const [selectedAccount, setSelectedAccount] = useState('123456789012');
  const [currentPath, setCurrentPath] = useState('');

  // Mock data for demonstration
  const accounts = [
    { id: '123456789012', name: 'Production Account' },
    { id: '234567890123', name: 'Development Account' },
    { id: '345678901234', name: 'Staging Account' },
  ];

  const buckets = [
    { name: 'prod-data-bucket', region: 'us-east-1', created: '2024-01-15', size: '2.3 GB' },
    { name: 'backup-storage', region: 'us-west-2', created: '2024-01-20', size: '15.7 GB' },
    { name: 'logs-archive', region: 'us-east-1', created: '2024-02-01', size: '890 MB' },
  ];

  const recentJobs = [
    { id: '1', type: 'Cross-account copy', status: 'Completed', progress: 100, timestamp: '2 hours ago' },
    { id: '2', type: 'Bulk delete', status: 'In Progress', progress: 65, timestamp: '5 minutes ago' },
    { id: '3', type: 'Sync operation', status: 'Failed', progress: 30, timestamp: '1 day ago' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Shield className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">S3 Control Tower</span>
            </div>
            <div className="flex items-center space-x-4">
              <select 
                value={selectedAccount} 
                onChange={(e) => setSelectedAccount(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm"
              >
                {accounts.map(account => (
                  <option key={account.id} value={account.id}>
                    {account.name} ({account.id})
                  </option>
                ))}
              </select>
              <Button variant="ghost" size="sm">
                <Settings className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="buckets" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="buckets">Buckets</TabsTrigger>
            <TabsTrigger value="objects">Objects</TabsTrigger>
            <TabsTrigger value="jobs">Jobs</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="buckets" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">S3 Buckets</h2>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Create Bucket
              </Button>
            </div>

            <div className="grid gap-4">
              {buckets.map((bucket) => (
                <Card key={bucket.name} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <FolderOpen className="h-5 w-5 text-blue-600" />
                        <div>
                          <CardTitle className="text-lg">{bucket.name}</CardTitle>
                          <CardDescription>
                            {bucket.region} • Created {bucket.created} • {bucket.size}
                          </CardDescription>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Browse
                      </Button>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="objects" className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Object Browser</h2>
                <p className="text-gray-600">
                  {selectedAccount} / {currentPath || 'Select a bucket to browse objects'}
                </p>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload
                </Button>
                <Button variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Folder
                </Button>
              </div>
            </div>

            <Card>
              <CardContent className="p-6">
                <div className="text-center text-gray-500 py-12">
                  <FolderOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Select a bucket from the Buckets tab to browse its contents</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="jobs" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Recent Jobs</h2>
              <Button variant="outline">View All</Button>
            </div>

            <div className="space-y-4">
              {recentJobs.map((job) => (
                <Card key={job.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">{job.type}</h3>
                        <p className="text-sm text-gray-500">{job.timestamp}</p>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-sm font-medium">{job.status}</p>
                          <p className="text-sm text-gray-500">{job.progress}% complete</p>
                        </div>
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{ width: `${job.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Storage Analytics</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Total Storage</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-blue-600">18.9 GB</p>
                  <p className="text-sm text-gray-500">Across all buckets</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Monthly Cost</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-green-600">$4.23</p>
                  <p className="text-sm text-gray-500">Last 30 days</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Total Objects</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-purple-600">1,247</p>
                  <p className="text-sm text-gray-500">All storage classes</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Storage Trends</CardTitle>
                <CardDescription>Coming soon - integrated with AWS Storage Lens</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center text-gray-500">
                  <p>Chart visualization will be implemented here</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;
