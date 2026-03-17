export function Features() {
  const features = [
    {
      icon: '📸',
      title: 'Photo Progress Tracking',
      description: 'Capture before & after photos to visualize your skin transformation over time with intelligent timeline comparisons.',
    },
    {
      icon: '🎯',
      title: 'Personalized Routines',
      description: 'Get AI-powered skincare routines tailored to your skin type, concerns, and goals with smart scheduling.',
    },
    {
      icon: '💊',
      title: 'Smart Product Database',
      description: 'Access 10000+ skincare products with detailed ingredients, how-to guides, and allergy information.',
    },
    {
      icon: '📊',
      title: 'Progress Analytics',
      description: 'Track routine consistency with detailed charts showing your skin improvement journey over time.',
    },
    {
      icon: '🔔',
      title: 'Smart Reminders',
      description: 'Receive intelligent push notifications and reminders to stay consistent with your routines.',
    },
    {
      icon: '❓',
      title: 'AI-Guided Questions',
      description: 'Answer guided questions to improve app personalization and get better product recommendations.',
    },
  ];

  return (
    <section id="features" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 space-y-4 text-center">
          <h2 className="text-balance text-3xl font-bold text-foreground sm:text-4xl">
            Everything You Need for Healthy Skin
          </h2>
          <p className="text-pretty text-lg text-foreground/60">
            Comprehensive skincare tracking and management in one beautiful app
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-xl border border-border/40 bg-card p-6 transition-all hover:border-border/80 hover:shadow-lg"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="text-foreground/60">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
