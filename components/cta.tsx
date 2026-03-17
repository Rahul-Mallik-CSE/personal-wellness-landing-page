import { Button } from '@/components/ui/button';

export function CTA() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-2xl border border-border/40 bg-gradient-to-br from-primary/5 to-secondary/5 p-12 text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold text-foreground sm:text-4xl">
            Ready to Transform Your Skin?
          </h2>
          <p className="mb-8 text-pretty text-lg text-foreground/60">
            Join thousands of users already tracking their skin journey with SkinSpired. Download the app today and get personalized skincare recommendations.
          </p>
          
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              Download on iOS
            </Button>
            <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
              Download on Android
            </Button>
          </div>

          <p className="mt-8 text-sm text-foreground/50">
            Free to download. No credit card required. 7-day free trial of premium features.
          </p>
        </div>
      </div>
    </section>
  );
}
