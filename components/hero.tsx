import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-balance text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
                Transform Your Skin <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Journey</span>
              </h1>
              <p className="text-pretty text-lg text-foreground/70 sm:text-xl">
                Track your skin health with personalized recommendations, intelligent routines, and visual progress tracking. Your dermatologist-inspired companion.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Download App
              </Button>
              <Button size="lg" variant="outline">
                Watch Demo
              </Button>
            </div>

            <div className="flex gap-8 pt-8">
              <div className="space-y-1">
                <div className="text-2xl font-bold text-primary">50K+</div>
                <div className="text-sm text-foreground/60">Active Users</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-bold text-primary">4.8★</div>
                <div className="text-sm text-foreground/60">App Rating</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-bold text-primary">98%</div>
                <div className="text-sm text-foreground/60">Skin Improvement</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 blur-3xl" />
            <div className="relative rounded-2xl border border-border/40 bg-gradient-to-br from-background to-card p-8">
              <div className="space-y-6">
                <div className="flex items-center gap-3 rounded-lg bg-background p-4">
                  <div className="h-12 w-12 rounded-lg bg-accent/20" />
                  <div className="space-y-1">
                    <div className="text-sm font-medium text-foreground">Your Skin Profile</div>
                    <div className="text-xs text-foreground/60">Personalized Analysis</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-lg bg-background p-4">
                  <div className="h-12 w-12 rounded-lg bg-secondary/20" />
                  <div className="space-y-1">
                    <div className="text-sm font-medium text-foreground">Smart Routine</div>
                    <div className="text-xs text-foreground/60">AI-Powered Plans</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-lg bg-background p-4">
                  <div className="h-12 w-12 rounded-lg bg-accent/20" />
                  <div className="space-y-1">
                    <div className="text-sm font-medium text-foreground">Progress Photos</div>
                    <div className="text-xs text-foreground/60">Before & After</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
