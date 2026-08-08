import { ArrowUpRight, Star } from "lucide-react"
import { destinations } from "../data/destinations"

export default function Destinations() {
  return (
    <section id="destinations" className="scroll-mt-24 py-24 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="eyebrow text-teal-600 font-semibold text-sm uppercase mb-3">Popular Destinations</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-navy-900">
            Where WanderVista travelers go next
          </h2>
          <p className="text-navy-500 mt-4">
            Six of our most-booked international destinations, each backed by local partners and a dedicated trip planner.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {destinations.map((d) => (
            <article
              key={d.id}
              className="group rounded-2xl overflow-hidden bg-white border border-navy-50 shadow-card hover:shadow-soft hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={d.image}
                  alt={d.alt}
                  loading="lazy"
                  className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-white/95 text-navy-900 text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1">
                  <Star size={13} className="fill-gold-500 text-gold-500" />
                  {d.rating}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-navy-900">{d.name}</h3>
                <p className="text-teal-600 text-sm font-medium mt-1">{d.tagline}</p>
                <p className="text-navy-500 text-sm mt-3 leading-relaxed">{d.description}</p>
                <div className="flex items-center justify-between mt-6 pt-5 border-t border-navy-50">
                  <span className="text-sm text-navy-400">
                    from <span className="text-navy-900 font-semibold text-base">{d.price}</span>
                  </span>
                  <a
                    href="#packages"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-navy-900 hover:text-teal-600 transition-colors"
                  >
                    Explore <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
