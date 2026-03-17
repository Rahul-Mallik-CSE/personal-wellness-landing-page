/** @format */

import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/95 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-secondary" />
            <span className="text-xl font-bold text-foreground">
              SkinSpired Tracking
            </span>
          </div>

          <nav className="hidden gap-8 md:flex">
            <a
              href="#features"
              className="text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
            >
              Features
            </a>
            <a
              href="#app"
              className="text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
            >
              App
            </a>
            <a
              href="#admin"
              className="text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
            >
              Admin
            </a>
          </nav>

          <div className="flex gap-3">
            <Button
              size="sm"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
