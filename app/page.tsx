'use client';

import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { Features } from '@/components/features';
import { AppShowcase } from '@/components/app-showcase';
import { AdminDashboard } from '@/components/admin-dashboard';
import { CTA } from '@/components/cta';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Header />
      <Hero />
      <Features />
      <AppShowcase />
      <AdminDashboard />
      <CTA />
      <Footer />
    </main>
  );
}
