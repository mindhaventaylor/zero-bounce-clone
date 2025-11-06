'use client';

export const dynamic = 'force-dynamic';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { CircularProgress } from '@/components/ui/CircularProgress';
import { getAuth, isAuthenticated, User } from '@/lib/auth';
import { CheckCircle, XCircle, AlertCircle, Mail, TrendingUp, Clock, Search, BarChart3, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import { AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ValidationResult {
  email: string;
  status: string;
  sub_status: string;
  domain: string;
  mx_found: boolean;
  free_email: boolean;
  smtp_provider: string | null;
  did_you_mean: string | null;
  processed_at: string;
}

interface Stats {
  totalValidations: number;
  validEmails: number;
  invalidEmails: number;
  catchAllEmails: number;
  unknownEmails: number;
  spamtraps: number;
  creditsRemaining: number;
  plan: string;
  recentValidations: ValidationResult[];
}

const chartColors = {
  indigo: '#6366f1',
  purple: '#a855f7',
  cyan: '#06b6d4',
  green: '#10b981',
  red: '#ef4444',
  yellow: '#f59e0b'
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1
  }
};

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [stats, setStats] = useState<Stats | null>(null);
  const [email, setEmail] = useState('');
  const [isValidating, setIsValidating] = useState(false);
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }

    const { user: authUser } = getAuth();
    setUser(authUser);

    if (authUser) {
      fetch(`/api/user/stats?userId=${authUser.id}`)
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            setStats(data.stats);
          }
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [router]);

  const handleValidate = async () => {
    if (!email || !user) return;
    
    setIsValidating(true);
    setProgress(0);
    setValidationResult(null);
    
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 10;
      });
    }, 100);

    try {
      const response = await fetch('/api/validate/email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, userId: user.id })
      });
      const data = await response.json();
      if (data.success) {
        setProgress(100);
        setTimeout(() => {
          setValidationResult(data.data);
          setEmail('');
        }, 300);
        
        fetch(`/api/user/stats?userId=${user.id}`)
          .then(res => res.json())
          .then(data => {
            if (data.success) {
              setStats(data.stats);
            }
          });
      }
    } catch (error) {
      console.error('Validation error:', error);
    } finally {
      clearInterval(progressInterval);
      setTimeout(() => setIsValidating(false), 500);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <CircularProgress percentage={75} label="Loading" />
        </motion.div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  // Chart data
  const emailStatusData = [
    { name: 'Valid', value: stats?.validEmails || 0, color: chartColors.green },
    { name: 'Invalid', value: stats?.invalidEmails || 0, color: chartColors.red },
    { name: 'Catch-All', value: stats?.catchAllEmails || 0, color: chartColors.yellow },
    { name: 'Unknown', value: stats?.unknownEmails || 0, color: chartColors.purple }
  ];

  const weeklyData = [
    { day: 'Mon', validations: 45 },
    { day: 'Tue', validations: 52 },
    { day: 'Wed', validations: 38 },
    { day: 'Thu', validations: 61 },
    { day: 'Fri', validations: 55 },
    { day: 'Sat', validations: 28 },
    { day: 'Sun', validations: 35 }
  ];



  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold gradient-text font-poppins">Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2 text-lg">Welcome back, <span className="font-semibold">{user.name}</span>!</p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {[
            { icon: Mail, label: 'Credits Remaining', value: stats?.creditsRemaining || 0, color: 'from-indigo-600 to-purple-600', textColor: 'text-indigo-600 dark:text-indigo-400' },
            { icon: TrendingUp, label: 'Total Validations', value: stats?.totalValidations || 0, color: 'from-green-500 to-emerald-600', textColor: 'text-green-600 dark:text-green-400' },
            { icon: CheckCircle, label: 'Valid Emails', value: stats?.validEmails || 0, color: 'from-blue-500 to-cyan-600', textColor: 'text-blue-600 dark:text-blue-400' },
            { icon: XCircle, label: 'Invalid Emails', value: stats?.invalidEmails || 0, color: 'from-red-500 to-rose-600', textColor: 'text-red-600 dark:text-red-400' }
          ].map((stat, i) => (
            <motion.div key={i} variants={itemVariants}>
              <Card hover={true}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{stat.label}</p>
                      <p className={`text-3xl md:text-4xl font-bold ${stat.textColor} font-poppins`}>
                        <AnimatedCounter value={stat.value} />
                      </p>
                    </div>
                    <motion.div
                      className={`p-4 rounded-2xl bg-gradient-to-r ${stat.color} shadow-lg`}
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <stat.icon className="h-8 w-8 text-white" />
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Validation Section & Charts */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Search className="h-6 w-6 mr-2 text-indigo-600" />
                    Validate Email Address
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Input
                        type="email"
                        placeholder="email@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="flex-1"
                        onKeyPress={(e) => e.key === 'Enter' && handleValidate()}
                        disabled={isValidating}
                      />
                      <Button 
                        onClick={handleValidate}
                        disabled={isValidating || !email}
                        className="sm:w-auto w-full"
                        variant="gradient"
                        size="lg"
                      >
                        {isValidating ? 'Validating...' : 'Validate'}
                      </Button>
                    </div>

                    {isValidating && (
                      <motion.div 
                        className="flex justify-center py-4"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                      >
                        <CircularProgress percentage={progress} label="Processing" />
                      </motion.div>
                    )}

                    {validationResult && !isValidating && (
                      <motion.div 
                        className="p-6 glass rounded-xl"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <div className="flex items-center justify-between mb-6">
                          <span className="font-semibold text-gray-700 dark:text-gray-300 text-lg">Validation Result:</span>
                          <motion.span 
                            className={`px-5 py-2 rounded-full text-sm font-bold shadow-lg ${
                              validationResult.status === 'valid' ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white' : 
                              validationResult.status === 'invalid' ? 'bg-gradient-to-r from-red-500 to-rose-500 text-white' : 
                              'bg-gradient-to-r from-yellow-500 to-orange-500 text-white'
                            }`}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                          >
                            {validationResult.status.toUpperCase()}
                          </motion.span>
                        </div>
                        <div className="grid grid-cols-2 gap-6 text-sm">
                          {[
                            { label: 'Email', value: validationResult.email },
                            { label: 'Domain', value: validationResult.domain },
                            { label: 'MX Record', value: validationResult.mx_found ? 'Found' : 'Not Found' },
                            { label: 'Free Email', value: validationResult.free_email ? 'Yes' : 'No' },
                            { label: 'SMTP Provider', value: validationResult.smtp_provider || 'N/A' },
                            { label: 'Sub-status', value: validationResult.sub_status }
                          ].map((item, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.05 }}
                            >
                              <span className="text-gray-600 dark:text-gray-400 block mb-1">{item.label}:</span>
                              <p className="font-semibold text-gray-900 dark:text-white">{item.value}</p>
                            </motion.div>
                          ))}
                        </div>
                        {validationResult.did_you_mean && (
                          <motion.div 
                            className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950/50 dark:to-cyan-950/50 rounded-xl border border-blue-200 dark:border-blue-800"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                          >
                            <div className="flex items-start space-x-3">
                              <AlertCircle className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                              <div>
                                <span className="text-sm text-blue-900 dark:text-blue-200">
                                  Did you mean: <strong className="font-bold">{validationResult.did_you_mean}</strong>?
                                </span>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </motion.div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="h-5 w-5 mr-2 text-purple-600" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                {stats?.recentValidations && stats.recentValidations.length > 0 ? (
                  <div className="space-y-3">
                    {stats.recentValidations.map((validation: ValidationResult, idx: number) => (
                      <motion.div 
                        key={idx} 
                        className="flex items-start space-x-3 p-3 glass rounded-lg hover-glow"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        whileHover={{ x: 5 }}
                      >
                        {validation.status === 'valid' ? (
                          <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                        ) : validation.status === 'invalid' ? (
                          <XCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                        ) : (
                          <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                            {validation.email}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {new Date(validation.processed_at).toLocaleDateString()}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 dark:text-gray-400 text-sm text-center py-8">
                    No validation history yet. Validate your first email above!
                  </p>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Premium Analytics Section */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <Card className="overflow-hidden">
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="h-6 w-6 mr-2 text-purple-600" />
                Premium Analytics Dashboard
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="relative">
                <img 
                  src="/images/analytics_dashboard_premium.png" 
                  alt="Advanced email validation analytics dashboard with real-time metrics, performance insights, and deliverability tracking" 
                  className="w-full h-64 object-cover hover-glow"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-lg font-bold mb-1">Real-time Analytics</h3>
                  <p className="text-sm text-gray-200">Advanced insights for email validation performance</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Charts Section */}
        <motion.div 
          className="grid lg:grid-cols-2 gap-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="h-5 w-5 mr-2 text-cyan-600" />
                Weekly Validation Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={weeklyData}>
                  <defs>
                    <linearGradient id="colorValidations" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={chartColors.indigo} stopOpacity={0.8}/>
                      <stop offset="95%" stopColor={chartColors.purple} stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                  <XAxis dataKey="day" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(17, 24, 39, 0.9)',
                      border: '1px solid rgba(99, 102, 241, 0.3)',
                      borderRadius: '8px',
                      backdropFilter: 'blur(10px)'
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="validations" 
                    stroke={chartColors.indigo} 
                    fillOpacity={1} 
                    fill="url(#colorValidations)"
                    strokeWidth={3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Award className="h-5 w-5 mr-2 text-yellow-600" />
                Email Status Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={emailStatusData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry: { name: string; percent: number }) => `${entry.name} ${(entry.percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {emailStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(17, 24, 39, 0.9)',
                      border: '1px solid rgba(99, 102, 241, 0.3)',
                      borderRadius: '8px',
                      backdropFilter: 'blur(10px)'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Bottom Cards */}
        <motion.div 
          className="grid md:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white border-0" hover={false}>
            <CardContent className="pt-6">
              <h3 className="text-xl font-bold mb-2 font-poppins">Current Plan</h3>
              <p className="text-4xl font-bold mb-4 text-yellow-300 font-poppins">
                {stats?.plan?.toUpperCase() || 'FREE'}
              </p>
              <Button variant="primary" className="mt-4 w-full" onClick={() => router.push('/pricing')}>
                Upgrade Plan
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 font-poppins">Accuracy Rate</h3>
              <div className="flex justify-center">
                <CircularProgress percentage={99.6} size={100} label="Accuracy" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 text-center mt-4">Industry-leading accuracy</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 font-poppins">API Status</h3>
              <div className="flex items-center space-x-3 mb-4">
                <motion.div 
                  className="w-4 h-4 bg-green-500 rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <span className="text-3xl font-bold text-green-600 dark:text-green-400 font-poppins">Online</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">99.99% uptime guarantee</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
