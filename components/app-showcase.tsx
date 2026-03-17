'use client';

import Image from 'next/image';
import { useState } from 'react';

export function AppShowcase() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      label: 'Progress Tracking',
      description: 'Track your skin journey with photo comparisons and progress timelines.',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-wgw4lfMe88xNkXjioG4ljACUpuI22q.png',
    },
    {
      label: 'Skin Conditions',
      description: 'Explore detailed information about different skin conditions and treatments.',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-upzrsanTERLD7u3u9WdZB6S9nDjRTk.png',
    },
    {
      label: 'Browse & Explore',
      description: 'Discover skincare products and conditions with intelligent recommendations.',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-VIzvwKbKR0CrmKW4qhN395U5yW4dsZ.png',
    },
  ];

  return (
    <section id="app" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 space-y-4 text-center">
          <h2 className="text-balance text-3xl font-bold text-foreground sm:text-4xl">
            Beautiful Mobile Experience
          </h2>
          <p className="text-pretty text-lg text-foreground/60">
            Intuitive interface designed for easy skincare management on the go
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-6">
            <div className="grid gap-3">
              {tabs.map((tab, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={`rounded-lg p-4 text-left transition-all ${
                    activeTab === index
                      ? 'border-primary bg-primary/10 border'
                      : 'border border-border/40 hover:bg-card'
                  }`}
                >
                  <div className="font-semibold text-foreground">{tab.label}</div>
                  <div className="mt-1 text-sm text-foreground/60">{tab.description}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="relative h-96 w-56 rounded-3xl border-8 border-primary shadow-2xl overflow-hidden bg-card">
              <Image
                src={tabs[activeTab].image}
                alt={tabs[activeTab].label}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
