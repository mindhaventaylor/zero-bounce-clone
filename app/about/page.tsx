export const dynamic = 'force-dynamic';

import { Card } from '@/components/ui/Card';
import { Users, Target, Award, Globe } from 'lucide-react';

export default function AboutPage() {
  const stats = [
    { label: 'Happy Customers', value: '500,000+' },
    { label: 'Countries Served', value: '200+' },
    { label: 'Email Validations', value: '10B+' },
    { label: 'Years of Excellence', value: '12+' }
  ];

  const values = [
    {
      icon: <Target className="h-8 w-8 text-[#4A148C]" />,
      title: "Accuracy First",
      description: "We maintain 99.6% accuracy through continuous improvements and advanced validation algorithms."
    },
    {
      icon: <Users className="h-8 w-8 text-[#4A148C]" />,
      title: "Customer Success",
      description: "Our customers' success is our success. We provide 24/7 support to help you achieve your goals."
    },
    {
      icon: <Globe className="h-8 w-8 text-[#4A148C]" />,
      title: "Global Reach",
      description: "Serving customers worldwide with local support and region-specific validation capabilities."
    },
    {
      icon: <Award className="h-8 w-8 text-[#4A148C]" />,
      title: "Industry Leading",
      description: "Recognized as the most trusted email validation service with industry-leading certifications."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-[#4A148C] to-[#7B1FA2] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                About ZeroBounce
              </h1>
              <p className="text-xl md:text-2xl text-purple-100 mb-8">
                We&apos;re on a mission to help businesses connect with their customers through clean, validated email addresses.
              </p>
              <p className="text-lg text-purple-100">
                Since 2012, we&apos;ve been the trusted email validation partner for over 500,000 businesses worldwide, 
                ensuring your messages reach the right inbox every time.
              </p>
            </div>
            <div className="flex justify-center">
              <img 
                src="/images/team_collaboration_premium.png" 
                alt="Premium team collaboration workspace with diverse professionals working on email validation projects" 
                className="rounded-lg shadow-2xl w-full max-w-lg hover-glow object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1a0b2e] mb-4">
              Our Mission
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              To empower businesses with the most accurate email validation technology, 
              helping them build meaningful relationships with their customers while protecting their sender reputation.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-[#1a0b2e]">Why Choose ZeroBounce?</h3>
              <p className="text-lg text-gray-600">
                We&apos;ve built the most comprehensive email validation platform in the industry. 
                Our team of experts works around the clock to ensure your emails deliver successfully 
                and your sender reputation remains pristine.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center text-gray-700">
                  <div className="w-2 h-2 bg-[#4A148C] rounded-full mr-3"></div>
                  <span>Industry-leading 99.6% accuracy rate</span>
                </li>
                <li className="flex items-center text-gray-700">
                  <div className="w-2 h-2 bg-[#4A148C] rounded-full mr-3"></div>
                  <span>Real-time API with 99.99% uptime</span>
                </li>
                <li className="flex items-center text-gray-700">
                  <div className="w-2 h-2 bg-[#4A148C] rounded-full mr-3"></div>
                  <span>SOC 2 Type 2 and ISO-27001 certified</span>
                </li>
                <li className="flex items-center text-gray-700">
                  <div className="w-2 h-2 bg-[#4A148C] rounded-full mr-3"></div>
                  <span>24/7 customer support</span>
                </li>
              </ul>
            </div>
            <div>
              <img 
                src="/images/team_collaboration_premium.png" 
                alt="Premium team meeting discussing advanced email validation strategies and customer success optimization" 
                className="rounded-lg shadow-xl w-full hover-glow"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1a0b2e] mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600">The principles that drive everything we do</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-xl transition-shadow duration-300">
                <div className="mb-4 flex justify-center">{value.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-[#1a0b2e]">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1a0b2e] mb-4">
              By the Numbers
            </h2>
            <p className="text-xl text-gray-600">Our impact on email deliverability worldwide</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl font-bold text-[#4A148C] mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-[#4A148C] to-[#7B1FA2] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Ready to Transform Your Email Marketing?
          </h2>
          <p className="text-xl mb-8 text-purple-100">
            Join hundreds of thousands of businesses who trust ZeroBounce for their email validation needs
          </p>
          <div className="flex justify-center">
            <img 
              src="/images/team_collaboration_premium.png" 
              alt="Elite team of email validation experts and data scientists working collaboratively to deliver premium customer experiences" 
              className="rounded-lg shadow-2xl w-full max-w-2xl hover-glow"
            />
          </div>
        </div>
      </section>
    </div>
  );
}