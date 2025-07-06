import React from 'react';
import { Shield, Cloud, Zap, Users, BarChart3, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Cross-Account Security", 
      description: "Secure access to multiple AWS accounts using IAM roles and STS without long-term keys"
    },
    {
      icon: <Cloud className="h-6 w-6" />,
      title: "Complete S3 Management",
      description: "Full S3 console functionality including buckets, objects, lifecycle, and permissions"
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Real-time Operations",
      description: "Live progress tracking for bulk operations with WebSocket connections"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Team Collaboration",
      description: "Cognito authentication with role-based access and audit logging"
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Storage Analytics",
      description: "Cost insights and storage analytics with AWS Storage Lens integration"
    },
    {
      icon: <Lock className="h-6 w-6" />,
      title: "Enterprise Security",
      description: "OWASP compliant with WAF, rate limiting, and comprehensive audit trails"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Shield className="h-8 w-8 text-blue-400" />
              <span className="ml-2 text-xl font-bold text-white">S3 Control Tower</span>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" className="text-slate-300 hover:text-white">
                Documentation
              </Button>
              <Button 
                className="bg-blue-600 hover:bg-blue-700"
                onClick={() => navigate('/dashboard')}
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Multi-Account S3
              <span className="block text-blue-400">Control Tower</span>
            </h1>
            <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto">
              Secure, serverless dashboard for managing S3 operations across multiple AWS accounts. 
              Perform every S3 action from one unified interface without compromising security.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3"
                onClick={() => navigate('/dashboard')}
              >
                Launch Dashboard
              </Button>
              <Button size="lg" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800 text-lg px-8 py-3">
                View Demo
              </Button>
            </div>
          </div>

          {/* Architecture Preview */}
          <div className="mt-16 relative">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div className="space-y-3">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto">
                    <Shield className="h-6 w-6 text-blue-400" />
                  </div>
                  <h3 className="text-white font-semibold">Secure Authentication</h3>
                  <p className="text-slate-400 text-sm">Cognito + IAM Identity Center</p>
                </div>
                <div className="space-y-3">
                  <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto">
                    <Zap className="h-6 w-6 text-green-400" />
                  </div>
                  <h3 className="text-white font-semibold">Serverless Backend</h3>
                  <p className="text-slate-400 text-sm">Lambda + API Gateway + DynamoDB</p>
                </div>
                <div className="space-y-3">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto">
                    <Cloud className="h-6 w-6 text-purple-400" />
                  </div>
                  <h3 className="text-white font-semibold">Modern Frontend</h3>
                  <p className="text-slate-400 text-sm">React + TypeScript + Amplify UI</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="py-24 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Enterprise-Grade S3 Management
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Built with AWS Well-Architected principles and OWASP security guidelines
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
                <CardHeader>
                  <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
                    <div className="text-blue-400">
                      {feature.icon}
                    </div>
                  </div>
                  <CardTitle className="text-white">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-slate-300">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Technical Specifications */}
      <div className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Technical Architecture
            </h2>
            <p className="text-xl text-slate-300">
              Modern serverless architecture with comprehensive security
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white mb-6">Core Capabilities</h3>
              <div className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="text-white font-semibold">Cross-Account Operations</h4>
                  <p className="text-slate-400">Secure copy/move operations between AWS accounts using STS AssumeRole</p>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <h4 className="text-white font-semibold">Real-time Progress</h4>
                  <p className="text-slate-400">WebSocket connections for live job status and bulk operation progress</p>
                </div>
                <div className="border-l-4 border-purple-500 pl-4">
                  <h4 className="text-white font-semibold">Advanced Analytics</h4>
                  <p className="text-slate-400">Storage Lens integration and Cost Explorer for comprehensive insights</p>
                </div>
                <div className="border-l-4 border-orange-500 pl-4">
                  <h4 className="text-white font-semibold">Compliance & Audit</h4>
                  <p className="text-slate-400">Complete audit trails with CloudTrail integration and security scanning</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white mb-6">Technology Stack</h3>
              <div className="bg-slate-800/30 rounded-lg p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-slate-400">Frontend:</span>
                    <span className="text-white ml-2">React 18 + TypeScript</span>
                  </div>
                  <div>
                    <span className="text-slate-400">UI Library:</span>
                    <span className="text-white ml-2">Amplify UI + Tailwind</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Authentication:</span>
                    <span className="text-white ml-2">Cognito + IAM Identity Center</span>
                  </div>
                  <div>
                    <span className="text-slate-400">API:</span>
                    <span className="text-white ml-2">API Gateway + Lambda</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Database:</span>
                    <span className="text-white ml-2">DynamoDB</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Infrastructure:</span>
                    <span className="text-white ml-2">AWS CDK v2</span>
                  </div>
                  <div>
                    <span className="text-slate-400">CI/CD:</span>
                    <span className="text-white ml-2">GitHub Actions</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Monitoring:</span>
                    <span className="text-white ml-2">CloudWatch + X-Ray</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="py-24 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Streamline Your S3 Operations?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Deploy in minutes with our comprehensive CDK infrastructure and start managing 
            your multi-account S3 environment securely.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-3"
              onClick={() => navigate('/dashboard')}
            >
              Deploy Now
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 text-lg px-8 py-3">
              View GitHub
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <Shield className="h-6 w-6 text-blue-400" />
              <span className="ml-2 text-lg font-semibold text-white">S3 Control Tower</span>
            </div>
            <div className="text-slate-400 text-sm">
              Built with AWS Well-Architected principles • OWASP Security Guidelines
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
