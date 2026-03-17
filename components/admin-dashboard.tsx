/** @format */

"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      label: "User Management",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-JNkaV3gG9QGVw8piN14Kk5kNANNagM.png",
    },
    {
      label: "Product Management",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-0scGStCj9P8wdvqtZDVFtbnCChkPzI.png",
    },
  ];

  return (
    <section id="admin" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 space-y-4 text-center">
          <h2 className="text-balance text-3xl font-bold text-foreground sm:text-4xl">
            Powerful Admin Dashboard
          </h2>
          <p className="text-pretty text-lg text-foreground/60">
            Manage users, categories, and products with an intuitive admin
            interface
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="space-y-3">
              {tabs.map((tab, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={`w-full rounded-lg p-4 text-left transition-all ${
                    activeTab === index
                      ? "border border-primary bg-primary/10"
                      : "border border-border/40 hover:bg-card"
                  }`}
                >
                  <div className="font-semibold text-foreground">
                    {tab.label}
                  </div>
                </button>
              ))}
            </div>

            <div className="space-y-4 rounded-lg border border-border/40 bg-card p-6">
              <h3 className="font-semibold text-foreground">Key Features</h3>
              <ul className="space-y-3 text-sm text-foreground/70">
                <li className="flex items-center gap-3">
                  <span className="inline-flex h-2 w-2 rounded-full bg-primary" />
                  View detailed user profiles and analytics
                </li>
                <li className="flex items-center gap-3">
                  <span className="inline-flex h-2 w-2 rounded-full bg-secondary" />
                  Create and manage skincare categories
                </li>
                <li className="flex items-center gap-3">
                  <span className="inline-flex h-2 w-2 rounded-full bg-accent" />
                  Add products with ingredients and details
                </li>
                <li className="flex items-center gap-3">
                  <span className="inline-flex h-2 w-2 rounded-full bg-primary" />
                  Track user engagement and growth metrics
                </li>
              </ul>
            </div>

            {/* <Button size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
              Access Admin Dashboard
            </Button> */}
          </div>

          <div className="relative rounded-xl border border-border/40 overflow-hidden">
            <Image
              src={tabs[activeTab].image}
              alt={tabs[activeTab].label}
              width={600}
              height={600}
              className="h-auto w-full object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
