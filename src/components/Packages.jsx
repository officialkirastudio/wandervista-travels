import { BedDouble, CalendarRange, CheckCircle2, Star } from "lucide-react"
import { packages } from "../data/packages"

export default function Packages() {
  return (
    <section id="packages" className="scroll-mt-24 py-24 sm:py-28 bg-navy-950">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="eyebrow text-gold-400 font-semibold text-sm uppercase mb-3">Travel Packages</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
            Complete holiday packages, priced upfront
          </h2>
          <p className="text-navy-200 mt-4">
            Flights excluded, everything else planned: stays, activities and transfers bundled into one clear price.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {packages.map((p) => (
            <article
              key={p.id}
              className="rounded-2xl overflow-hidden bg-navy-900 border border-navy-800 hover:border-teal-500/40 transition-colors flex flex-col sm:flex-row"
            >
              <div className="sm:w-2/5 h-52 sm:h-auto relative">
                <img src={p.image} alt={p.alt} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="flex-1 p-6 flex flex-col">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold text-white">{p.name}</h3>
                  <span className="flex items-center gap-1 text-gold-400 text-sm font-semibold shrink-0">
                    <Star size={14} className="fill-gold-400 text-gold-400" />
                    {p.rating} <span className="text-navy-400 font-normal">({p.reviews})</span>
                  </span>
                </div>

                <div className="flex flex-wrap gap-x-5 gap-y-2 mt-3 text-sm text-navy-300">
                  <span className="flex items-center gap-1.5">
                    <CalendarRange size={15} className="text-teal-400" /> {p.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <BedDouble size={15} className="text-teal-400" /> {p.hotel}
                  </span>
                </div>

                <ul className="mt-4 grid grid-cols-1 gap-1.5">
                  {p.activities.map((a) => (
                    <li key={a} className="flex items-start gap-2 text-sm text-navy-200">
                      <CheckCircle2 size={15} className="text-teal-400 mt-0.5 shrink-0" /> {a}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6 flex items-end justify-between">
                  <div>
                    <span className="text-navy-400 text-xs line-through">{p.originalPrice}</span>
                    <p className="text-2xl font-display font-semibold text-white leading-tight">
                      {p.price} <span className="text-navy-400 text-sm font-body font-normal">/ person</span>
                    </p>
                  </div>
                  <button className="rounded-full bg-gold-500 hover:bg-gold-600 text-navy-900 font-semibold text-sm px-5 py-2.5 transition-colors shrink-0">
                    Book Now
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
