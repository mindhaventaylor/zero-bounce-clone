'use client';

export const dynamic = 'force-dynamic';

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Check } from 'lucide-react';

interface Plan {
  id: string;
  name: string;
  price: number | string;
  credits: number | string;
  pricePerCredit: number | string;
  features: string[];
  popular?: boolean;
}

export default function PricingPage() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/data/pricing-plans.json')
      .then(res => res.json())
      .then(data => {
        setPlans(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-[#4A148C] to-[#7B1FA2] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl md:text-2xl text-purple-100 max-w-3xl mx-auto">
            Choose the perfect plan for your email validation needs. No hidden fees.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <Card 
                key={plan.id}
                className={`relative ${plan.popular ? 'ring-4 ring-[#FFD700] shadow-2xl scale-105' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[#FFD700] text-[#1a0b2e] px-4 py-1 rounded-full text-sm font-bold">
                    Most Popular
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-[#1a0b2e]">
                      {typeof plan.price === 'number' ? `$${plan.price}` : plan.price}
                    </span>
                    {typeof plan.price === 'number' && (
                      <span className="text-gray-600">/month</span>
                    )}
                  </div>
                  <div className="mt-2 text-gray-600">
                    {typeof plan.credits === 'number' 
                      ? `${plan.credits.toLocaleString()} credits/month`
                      : plan.credits
                    }
                  </div>
                  {typeof plan.pricePerCredit === 'number' && (
                    <div className="text-sm text-gray-500">
                      ${plan.pricePerCredit} per credit
                    </div>
                  )}
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <Check className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className="w-full"
                    variant={plan.popular ? 'primary' : 'outline'}
                  >
                    {typeof plan.price === 'number' ? 'Get Started' : 'Contact Sales'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#1a0b2e] mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-bold text-lg text-[#1a0b2e] mb-2">
                What happens when I run out of credits?
              </h3>
              <p className="text-gray-600">
                You can upgrade your plan or purchase additional credits at any time. Your service will not be interrupted.
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-bold text-lg text-[#1a0b2e] mb-2">
                Can I change my plan later?
              </h3>
              <p className="text-gray-600">
                Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-bold text-lg text-[#1a0b2e] mb-2">
                Do you offer refunds?
              </h3>
              <p className="text-gray-600">
                We offer a 30-day money-back guarantee on all plans. If you&apos;re not satisfied, contact us for a full refund.
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-bold text-lg text-[#1a0b2e] mb-2">
                Is there a free trial?
              </h3>
              <p className="text-gray-600">
                Yes! Sign up with a business domain and get 100 free monthly email verifications to test our service.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
