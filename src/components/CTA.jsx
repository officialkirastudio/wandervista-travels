export default function CTA() {
  return (
    <section className="relative py-24 sm:py-28 overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1920&auto=format&fit=crop"
        alt="Hot air balloons over Cappadocia at sunrise"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/70 to-navy-950/40" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-xl">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white leading-tight">
            Ready to Start Your Next Adventure?
          </h2>
          <p className="text-navy-200 mt-4">
            Tell us where you'd love to go, and a WanderVista planner will have a custom itinerary in your inbox
            within 24 hours.
          </p>
          <a
            href="#trip-search"
            className="inline-flex items-center gap-2 rounded-full bg-gold-500 hover:bg-gold-600 text-navy-900 font-semibold px-7 py-3.5 mt-8 transition-colors shadow-card"
          >
            Plan My Trip
          </a>
        </div>
      </div>
    </section>
  )
}
