export const dynamic = 'force-dynamic';

import { Card } from '@/components/ui/Card';
import { CheckCircle, Shield, Zap, Mail, BarChart3, Users, Globe, Settings, AlertCircle, TrendingUp, FileCheck, Clock } from 'lucide-react';

export default function FeaturesPage() {
  const features = [
    {
      icon: <CheckCircle className="h-10 w-10 text-[#4A148C]" />,
      title: "Email Validation",
      description: "Verify email addresses with 99.6% accuracy using advanced algorithms and multi-level checks including MX, DNS, SMTP validation."
    },
    {
      icon: <Shield className="h-10 w-10 text-[#4A148C]" />,
      title: "Spam Trap Detection",
      description: "Automatically detect and remove spam traps, abuse emails, and disposable addresses to protect your sender reputation."
    },
    {
      icon: <Zap className="h-10 w-10 text-[#4A148C]" />,
      title: "Real-Time API",
      description: "Integrate our lightning-fast API with 99.99% uptime and 1.09s average response time into your applications seamlessly."
    },
    {
      icon: <Mail className="h-10 w-10 text-[#4A148C]" />,
      title: "Email Scoring",
      description: "Get detailed quality scores for each email address based on activity data, engagement patterns, and deliverability metrics."
    },
    {
      icon: <BarChart3 className="h-10 w-10 text-[#4A148C]" />,
      title: "Detailed Analytics",
      description: "Access comprehensive reports with validation statistics, bounce rates, and deliverability insights to optimize your campaigns."
    },
    {
      icon: <Users className="h-10 w-10 text-[#4A148C]" />,
      title: "Bulk Validation",
      description: "Upload and validate large email lists with up to millions of addresses, processed efficiently with detailed reporting."
    },
    {
      icon: <Globe className="h-10 w-10 text-[#4A148C]" />,
      title: "Global Coverage",
      description: "Validate emails from 200+ countries with international domain support and regional validation servers."
    },
    {
      icon: <Settings className="h-10 w-10 text-[#4A148C]" />,
      title: "Easy Integration",
      description: "Compatible with 60+ popular platforms including Mailchimp, Salesforce, HubSpot, and custom integrations via API."
    },
    {
      icon: <AlertCircle className="h-10 w-10 text-[#4A148C]" />,
      title: "Catch-All Detection",
      description: "Identify catch-all email servers that accept all addresses, helping you make informed decisions about email validity."
    },
    {
      icon: <TrendingUp className="h-10 w-10 text-[#4A148C]" />,
      title: "Email Activity Data",
      description: "Get insights into email engagement with activity timestamps, helping you identify active subscribers."
    },
    {
      icon: <FileCheck className="h-10 w-10 text-[#4A148C]" />,
      title: "Typo Correction",
      description: "Automatically detect and suggest corrections for common email typos and misspellings to recover valid addresses."
    },
    {
      icon: <Clock className="h-10 w-10 text-[#4A148C]" />,
      title: "24/7 Support",
      description: "Round-the-clock customer support with 20s average live chat response time and 17-minute email reply time."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-[#4A148C] to-[#7B1FA2] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Powerful Features for Email Validation
              </h1>
              <p className="text-xl md:text-2xl text-purple-100">
                Everything you need to maintain a clean email list and maximize deliverability
              </p>
            </div>
            <div className="flex justify-center">
              <img 
                src="/images/validation_process_flow.png" 
                alt="Premium email validation and verification process flow with advanced analytics and real-time checks" 
                className="rounded-lg shadow-2xl w-full max-w-lg hover-glow object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow duration-300">
                <div className="flex flex-col">
                  <div className="mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold mb-3 text-[#1a0b2e]">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1a0b2e] mb-4">
              Deliverability Excellence
            </h2>
            <p className="text-xl text-gray-600">Boost your inbox placement and engagement rates</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-[#1a0b2e]">Maximize Your Email ROI</h3>
              <p className="text-lg text-gray-600">
                Our advanced deliverability tools ensure your emails reach the inbox, not the spam folder. 
                By validating email addresses and identifying risky domains, you maintain a excellent sender reputation.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                  Inbox placement optimization
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                  Sender reputation monitoring
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                  Engagement tracking and insights
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                  Domain health monitoring
                </li>
              </ul>
            </div>
            <div>
              <img 
                src="/images/deliverability_optimization.png" 
                alt="Premium email deliverability optimization dashboard with inbox placement analytics and ROI insights" 
                className="rounded-lg shadow-xl w-full hover-glow"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="/images/email_security_visual.png" 
                alt="Premium email security and verification dashboard with advanced threat detection and compliance metrics" 
                className="rounded-lg shadow-xl w-full hover-glow"
              />
            </div>
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-[#1a0b2e]">Enterprise-Grade Security</h3>
              <p className="text-lg text-gray-600">
                Your data security is our top priority. We maintain the highest industry standards 
                with SOC 2 Type 2 certification, ISO-27001 compliance, and robust data protection measures.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <img 
                    src="/images/data_accuracy_verification.png" 
                    alt="Premium data accuracy verification dashboard with certification badges and compliance metrics" 
                    className="w-20 h-20 mx-auto mb-2 rounded-lg shadow-lg hover-glow"
                  />
                  <p className="text-sm font-semibold text-[#1a0b2e]">Enterprise Grade</p>
                </div>
                <div className="text-center">
                  <img 
                    src="/images/data_accuracy_verification.png" 
                    alt="Advanced data verification analytics with compliance reporting" 
                    className="w-20 h-20 mx-auto mb-2 rounded-lg shadow-lg hover-glow"
                  />
                  <p className="text-sm font-semibold text-[#1a0b2e]">Compliance Ready</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-8">
            <h2 className="text-3xl font-bold text-[#1a0b2e] mb-6">Security & Compliance</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-bold text-lg text-[#1a0b2e] mb-2">Certifications</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span>SOC 2 Type 2 Certified</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span>ISO-27001 Compliant</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span>GDPR Compliant</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span>HIPAA Compliant</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-lg text-[#1a0b2e] mb-2">Data Protection</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span>End-to-end encryption</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Secure data centers</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Regular security audits</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span>CCPA Compliant</span>
                  </li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
