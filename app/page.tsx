'use client';

export const dynamic = 'force-dynamic';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { CircularProgress } from '@/components/ui/CircularProgress';
import { CheckCircle, Shield, Zap, BarChart3, Globe, Clock, Star, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface ValidationResult {
  email: string;
  status: string;
  sub_status: string;
  domain: string;
  mx_found: boolean;
  free_email: boolean;
  smtp_provider: string | null;
  did_you_mean: string | null;
  account: string;
  processed_at: string;
}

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

export default function HomePage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);
  const [isValidating, setIsValidating] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleValidate = async () => {
    if (!email) return;
    
    setIsValidating(true);
    setProgress(0);
    
    // Simulate progress animation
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
        body: JSON.stringify({ email })
      });
      const data = await response.json();
      if (data.success) {
        setProgress(100);
        setTimeout(() => {
          setValidationResult(data.data);
          setIsValidating(false);
        }, 300);
      }
    } catch (error) {
      console.error('Validation error:', error);
      setIsValidating(false);
    } finally {
      clearInterval(progressInterval);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/90 via-purple-600/90 to-cyan-500/90 dark:from-indigo-950/95 dark:via-purple-950/95 dark:to-cyan-950/95 gradient-animate"></div>
        
        {/* Animated background elements */}
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              className="text-center lg:text-left"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass mb-6"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Sparkles className="h-4 w-4 text-yellow-400" />
                <span className="text-sm text-white font-medium">99.6% Accuracy Guaranteed</span>
              </motion.div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-white font-poppins leading-tight">
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="block"
                >
                  Accurate, fast
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="block bg-gradient-to-r from-yellow-400 to-yellow-200 bg-clip-text text-transparent"
                >
                  and secure
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="block"
                >
                  email verification
                </motion.span>
              </h1>
              
              <motion.p 
                className="text-xl md:text-2xl mb-8 text-purple-100"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                We help you find valid emails and connect with customers. Our 99.6% accurate real-time email validation and deliverability tools boost your inbox placement and open rates.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <Card className="p-8 mb-6">
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Input
                        type="email"
                        placeholder="email@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="flex-1"
                        disabled={isValidating}
                      />
                      <Button 
                        onClick={handleValidate}
                        disabled={isValidating || !email}
                        className="sm:w-auto w-full"
                        size="lg"
                        variant="gradient"
                      >
                        {isValidating ? 'Validating...' : 'Verify Email'}
                      </Button>
                    </div>
                    
                    {isValidating && (
                      <motion.div 
                        className="flex justify-center py-4"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                      >
                        <CircularProgress percentage={progress} label="Validating" />
                      </motion.div>
                    )}

                    {validationResult && !isValidating && (
                      <motion.div 
                        className="mt-4 p-6 glass rounded-lg"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <div className="flex items-center justify-between mb-4">
                          <span className="font-semibold text-gray-700 dark:text-gray-300">Status:</span>
                          <motion.span 
                            className={`px-4 py-2 rounded-full text-sm font-bold ${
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
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-600 dark:text-gray-400">Domain:</span>
                            <p className="font-semibold text-gray-900 dark:text-white">{validationResult.domain}</p>
                          </div>
                          <div>
                            <span className="text-gray-600 dark:text-gray-400">MX Found:</span>
                            <p className="font-semibold text-gray-900 dark:text-white">{validationResult.mx_found ? 'Yes' : 'No'}</p>
                          </div>
                          <div>
                            <span className="text-gray-600 dark:text-gray-400">Free Email:</span>
                            <p className="font-semibold text-gray-900 dark:text-white">{validationResult.free_email ? 'Yes' : 'No'}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </Card>

                <div className="text-purple-100 text-center lg:text-left">
                  <p className="text-lg">
                    100 free monthly email verifications when you sign up with a business domain
                  </p>
                </div>
              </motion.div>
            </motion.div>
            
            <motion.div 
              className="flex justify-center lg:justify-end"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.div 
                className="relative"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <img 
                  src="/images/premium_dashboard_hero.png" 
                  alt="Premium email validation dashboard with advanced analytics and real-time verification results" 
                  className="rounded-2xl shadow-2xl w-full max-w-lg hover-glow object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl"></div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4 font-poppins">
              The No. 1 email validation service
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">Trusted by over 500,000 clients worldwide</p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { icon: CheckCircle, title: 'Email Validation', desc: 'Verify email addresses with 99.6% accuracy to reduce bounce rates and improve deliverability', color: 'from-green-500 to-emerald-500' },
              { icon: Shield, title: 'Security First', desc: 'SOC 2 Type 2, ISO-27001, GDPR, HIPAA, and CCPA compliant for complete data security', color: 'from-blue-500 to-cyan-500' },
              { icon: Zap, title: 'Lightning Fast', desc: '99.99% API uptime with 1.09s average response time for instant email validation', color: 'from-yellow-500 to-orange-500' }
            ].map((feature, i) => (
              <motion.div key={i} variants={itemVariants}>
                <Card className="text-center h-full">
                  <motion.div 
                    className="mb-6 flex justify-center"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <div className={`p-4 rounded-2xl bg-gradient-to-r ${feature.color}`}>
                      <feature.icon className="h-12 w-12 text-white" />
                    </div>
                  </motion.div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white font-poppins">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {feature.desc}
                  </p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4 font-poppins">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">Simple 3-step process</p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { step: 1, title: 'Create an Account', desc: 'Sign up in seconds and get 100 free credits' },
              { step: 2, title: 'Upload Your List', desc: 'Upload your email list or use our API' },
              { step: 3, title: 'Download Clean List', desc: 'Get your validated list in minutes' }
            ].map((item, i) => (
              <motion.div 
                key={i}
                className="text-center"
                variants={itemVariants}
              >
                <motion.div 
                  className="w-20 h-20 bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 text-white rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6 shadow-lg"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  {item.step}
                </motion.div>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white font-poppins">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img 
                src="/images/bounce_reduction_chart.png" 
                alt="Premium analytics chart showing 95% reduction in email bounce rates with detailed deliverability metrics" 
                className="rounded-2xl shadow-2xl w-full hover-glow"
              />
            </motion.div>
            
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl md:text-4xl font-bold gradient-text font-poppins">95% Reduction in Bounce Rates</h3>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                Our customers typically see dramatic improvements in email deliverability and engagement rates. 
                By removing invalid, risky, and problematic email addresses before sending campaigns, 
                you protect your sender reputation and maximize inbox placement.
              </p>
              
              <div className="grid grid-cols-2 gap-6 pt-4">
                {[
                  { value: '95%', label: 'Bounce Rate Reduction' },
                  { value: '99.6%', label: 'Accuracy Rate' },
                  { value: '500K+', label: 'Happy Customers' },
                  { value: '24/7', label: 'Customer Support' }
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    className="text-center p-4 glass rounded-xl"
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="text-4xl font-bold gradient-text mb-2 font-poppins">{stat.value}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4 font-poppins">
              What Our Customers Say
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">Trusted by businesses worldwide</p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { img: '/images/testimonial_photos_2.jpg', name: 'Sarah Johnson', role: 'Marketing Director', text: 'ZeroBounce has transformed our email marketing. Our bounce rates dropped by 90% and our deliverability improved dramatically. The API is incredibly fast and reliable.' },
              { img: '/images/testimonial_photos_6.jpg', name: 'Michael Chen', role: 'CEO, TechStart', text: 'The accuracy is outstanding. We\'ve tried other services, but ZeroBounce consistently delivers the best results. The customer support team is also exceptional.' },
              { img: '/images/testimonial_photos_9.webp', name: 'Emma Rodriguez', role: 'CRM Manager', text: 'Integration was seamless and the real-time validation has saved us countless hours. Our email campaigns now reach genuine customers instead of bouncing back.' }
            ].map((testimonial, i) => (
              <motion.div key={i} variants={itemVariants}>
                <Card className="p-6 h-full">
                  <div className="flex items-center mb-4">
                    <img 
                      src={testimonial.img}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover mr-4 ring-4 ring-purple-500/20"
                    />
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white">{testimonial.name}</h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">{testimonial.role}</p>
                    </div>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 italic leading-relaxed mb-4">
                    &quot;{testimonial.text}&quot;
                  </p>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Additional Features */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { icon: Globe, title: 'Global Coverage', desc: 'Validates emails from 200+ countries' },
              { icon: Clock, title: '24/7 Support', desc: 'Round-the-clock customer assistance' },
              { icon: BarChart3, title: 'Detailed Reports', desc: 'Comprehensive validation analytics' },
              { icon: Star, title: '4.8/5 Rating', desc: 'Based on 2,565+ reviews' }
            ].map((item, i) => (
              <motion.div key={i} variants={itemVariants}>
                <Card>
                  <div className="flex items-start space-x-4">
                    <div className="p-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600">
                      <item.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-1">{item.title}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{item.desc}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-500 dark:from-indigo-950 dark:via-purple-950 dark:to-cyan-950 gradient-animate">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white font-poppins">
              Ready to improve your email deliverability?
            </h2>
            <p className="text-xl mb-8 text-purple-100">
              Join over 500,000 satisfied customers and start validating emails today
            </p>
            <Button onClick={() => router.push('/register')} size="lg" variant="primary" className="text-lg px-10">
              Get Started Free
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
