import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Switch } from './ui/switch'
import { Badge } from './ui/badge'
import { Alert, AlertDescription } from './ui/alert'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { 
  Users, 
  Settings, 
  Database, 
  Shield, 
  TrendingUp, 
  Download,
  RefreshCw,
  AlertCircle,
  CheckCircle,
  Clock,
  Globe
} from 'lucide-react'
import { adminService, applicationService } from '../lib/supabase'
import { submissionTracker } from '../lib/ipTracking'
import { toast } from 'react-toastify'

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalApplications: 0,
    submissionLimit: 1000,
    allowMultiple: false,
    uniqueIPs: 0,
    todaySubmissions: 0
  })
  
  const [applications, setApplications] = useState([])
  const [ipTracking, setIpTracking] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [newLimit, setNewLimit] = useState('')

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    setIsLoading(true)
    try {
      // Load all data in parallel
      const [
        totalCount,
        submissionLimit,
        allowMultiple,
        allApplications,
        submissionStats
      ] = await Promise.all([
        adminService.getCurrentSubmissionCount(),
        adminService.getSubmissionLimit(),
        adminService.getAllowMultipleSubmissions(),
        applicationService.getAllApplications(),
        submissionTracker.getSubmissionStats()
      ])

      // Calculate today's submissions
      const today = new Date().toDateString()
      const todaySubmissions = allApplications.filter(app => 
        new Date(app.submitted_at).toDateString() === today
      ).length

      setStats({
        totalApplications: totalCount,
        submissionLimit,
        allowMultiple,
        uniqueIPs: submissionStats.length,
        todaySubmissions
      })

      setApplications(allApplications)
      setIpTracking(submissionStats)
      setNewLimit(submissionLimit.toString())

    } catch (error) {
      console.error('Error loading dashboard data:', error)
      toast.error('Failed to load dashboard data')
    } finally {
      setIsLoading(false)
    }
  }

  const handleUpdateLimit = async () => {
    const limit = parseInt(newLimit)
    if (isNaN(limit) || limit < 0) {
      toast.error('Please enter a valid number')
      return
    }

    try {
      const success = await adminService.updateSubmissionLimit(limit)
      if (success) {
        setStats(prev => ({ ...prev, submissionLimit: limit }))
        toast.success('Submission limit updated successfully')
      } else {
        toast.error('Failed to update submission limit')
      }
    } catch (error) {
      console.error('Error updating limit:', error)
      toast.error('Failed to update submission limit')
    }
  }

  const handleToggleMultiple = async (checked) => {
    try {
      const success = await adminService.toggleMultipleSubmissions(checked)
      if (success) {
        setStats(prev => ({ ...prev, allowMultiple: checked }))
        toast.success(`Multiple submissions ${checked ? 'enabled' : 'disabled'}`)
      } else {
        toast.error('Failed to update multiple submission setting')
      }
    } catch (error) {
      console.error('Error toggling multiple submissions:', error)
      toast.error('Failed to update setting')
    }
  }

  const exportApplications = () => {
    const csvContent = [
      // CSV headers
      ['ID', 'First Name', 'Middle Name', 'Last Name', 'ID Number', 'Displaced Place', 'Situation', 'Submitted At', 'IP Address'].join(','),
      // CSV data
      ...applications.map(app => [
        app.id,
        app.first_name,
        app.middle_name || '',
        app.last_name,
        app.id_number,
        app.displaced_place,
        `"${app.situation.replace(/"/g, '""')}"`, // Escape quotes in situation
        new Date(app.submitted_at).toLocaleString(),
        app.ip_address || ''
      ].join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `relief-applications-${new Date().toISOString().split('T')[0]}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
    
    toast.success('Applications exported successfully')
  }

  const getStatusColor = () => {
    const percentage = (stats.totalApplications / stats.submissionLimit) * 100
    if (percentage >= 90) return 'bg-red-500'
    if (percentage >= 70) return 'bg-yellow-500'
    return 'bg-green-500'
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString()
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <RefreshCw className="h-8 w-8 animate-spin text-green-600" />
        <span className="ml-2 text-lg">Loading dashboard...</span>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-green-700">Admin Dashboard</h1>
          <p className="text-gray-600">Manage relief program applications and settings</p>
        </div>
        <Button onClick={loadDashboardData} variant="outline">
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Applications</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalApplications}</div>
            <div className="flex items-center mt-2">
              <div className={`h-2 w-full bg-gray-200 rounded-full overflow-hidden`}>
                <div 
                  className={`h-full ${getStatusColor()} transition-all duration-300`}
                  style={{ width: `${Math.min((stats.totalApplications / stats.submissionLimit) * 100, 100)}%` }}
                />
              </div>
              <span className="ml-2 text-sm text-gray-600">
                {Math.round((stats.totalApplications / stats.submissionLimit) * 100)}%
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Submission Limit</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.submissionLimit}</div>
            <p className="text-xs text-muted-foreground">
              {stats.submissionLimit - stats.totalApplications} remaining
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Submissions</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.todaySubmissions}</div>
            <p className="text-xs text-muted-foreground">
              New applications today
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Unique Devices</CardTitle>
            <Globe className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.uniqueIPs}</div>
            <p className="text-xs text-muted-foreground">
              Different IP addresses
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Capacity Alert */}
      {stats.totalApplications >= stats.submissionLimit * 0.9 && (
        <Alert className="border-orange-200 bg-orange-50">
          <AlertCircle className="h-4 w-4 text-orange-600" />
          <AlertDescription className="text-orange-800">
            <strong>Capacity Warning:</strong> The program is at {Math.round((stats.totalApplications / stats.submissionLimit) * 100)}% capacity. 
            Consider increasing the limit or preparing closure messaging.
          </AlertDescription>
        </Alert>
      )}

      <Tabs defaultValue="settings" className="space-y-4">
        <TabsList>
          <TabsTrigger value="settings">Settings</TabsTrigger>
          <TabsTrigger value="applications">Applications</TabsTrigger>
          <TabsTrigger value="tracking">IP Tracking</TabsTrigger>
        </TabsList>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Settings className="h-5 w-5 mr-2" />
                Program Settings
              </CardTitle>
              <CardDescription>
                Configure submission limits and permissions
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="submissionLimit">Maximum Submissions</Label>
                <div className="flex space-x-2">
                  <Input
                    id="submissionLimit"
                    type="number"
                    value={newLimit}
                    onChange={(e) => setNewLimit(e.target.value)}
                    placeholder="Enter new limit"
                    min="0"
                  />
                  <Button onClick={handleUpdateLimit}>Update</Button>
                </div>
                <p className="text-sm text-gray-600">
                  Current limit: {stats.submissionLimit} applications
                </p>
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="allowMultiple">Allow Multiple Submissions</Label>
                  <p className="text-sm text-gray-600">
                    Allow the same device/IP to submit multiple applications
                  </p>
                </div>
                <Switch
                  id="allowMultiple"
                  checked={stats.allowMultiple}
                  onCheckedChange={handleToggleMultiple}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="applications" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Applications</CardTitle>
                <CardDescription>
                  View and export all submitted applications
                </CardDescription>
              </div>
              <Button onClick={exportApplications} variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {applications.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">No applications submitted yet</p>
                ) : (
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {applications.map((app) => (
                      <div key={app.id} className="border rounded-lg p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold">
                            {app.first_name} {app.middle_name} {app.last_name}
                          </h4>
                          <Badge variant="outline">
                            {formatDate(app.submitted_at)}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="font-medium">ID:</span> {app.id_number}
                          </div>
                          <div>
                            <span className="font-medium">Displaced from:</span> {app.displaced_place}
                          </div>
                        </div>
                        <div className="text-sm">
                          <span className="font-medium">Situation:</span>
                          <p className="mt-1 text-gray-600 line-clamp-2">{app.situation}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tracking" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="h-5 w-5 mr-2" />
                IP Tracking
              </CardTitle>
              <CardDescription>
                Monitor submission attempts by IP address
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {ipTracking.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">No tracking data available</p>
                ) : (
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {ipTracking.map((track, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded">
                        <div>
                          <span className="font-mono text-sm">{track.ip_address}</span>
                          <p className="text-xs text-gray-600">
                            Last submission: {formatDate(track.last_submission)}
                          </p>
                        </div>
                        <Badge variant={track.submission_count > 1 ? "destructive" : "default"}>
                          {track.submission_count} submission{track.submission_count !== 1 ? 's' : ''}
                        </Badge>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default AdminDashboard
