import { Users, Globe2, Package, Star } from "lucide-react"

const stats = [
  { icon: Users, value: "5,000+", label: "Happy Travelers" },
  { icon: Globe2, value: "50+", label: "Destinations" },
  { icon: Package, value: "100+", label: "Travel Packages" },
  { icon: Star, value: "4.9/5", label: "Customer Rating" },
]

export default function Stats() {
  return (
    <section className="relative py-24 sm:py-28 overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1920&auto=format&fit=crop"
        alt="Traveler with backpack looking out over a scenic valley"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-navy-950/85" />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 text-center">
        <p className="eyebrow text-gold-400 font-semibold text-sm uppercase mb-3">Your Journey Starts Here</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white max-w-2xl mx-auto">
          Trusted by travelers who wanted more than a checklist
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col items-center">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/10 border border-white/15 mb-4">
                <Icon className="text-teal-300" size={24} />
              </span>
              <span className="font-display text-3xl sm:text-4xl font-semibold text-white">{value}</span>
              <span className="text-navy-200 text-sm mt-1">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
