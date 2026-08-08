import { Star, Quote } from "lucide-react"
import { testimonials } from "../data/testimonials"

export default function Testimonials() {
  return (
    <section className="py-24 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="eyebrow text-teal-600 font-semibold text-sm uppercase mb-3">Customer Reviews</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-navy-900">
            What travelers say after they land back home
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="rounded-2xl border border-navy-50 p-6 flex flex-col hover:shadow-card transition-shadow duration-300"
            >
              <Quote className="text-teal-200" size={28} />
              <blockquote className="text-navy-600 text-sm mt-3 leading-relaxed flex-1">"{t.review}"</blockquote>
              <div className="flex items-center gap-1 mt-4" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} className={i < t.rating ? "fill-gold-500 text-gold-500" : "text-navy-100"} />
                ))}
              </div>
              <figcaption className="flex items-center gap-3 mt-4 pt-4 border-t border-navy-50">
                <img
                  src={t.image}
                  alt={`Portrait of ${t.name}`}
                  loading="lazy"
                  className="h-11 w-11 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-navy-900">{t.name}</p>
                  <p className="text-xs text-navy-400">
                    {t.location} &middot; {t.trip}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
