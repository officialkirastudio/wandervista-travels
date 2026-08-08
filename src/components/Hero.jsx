import { useState } from "react"
import { MapPin, CalendarDays, Users, Search, ArrowRight } from "lucide-react"

export default function Hero() {
  const [destination, setDestination] = useState("")
  const [date, setDate] = useState("")
  const [travelers, setTravelers] = useState("2 Travelers")
  const [submitted, setSubmitted] = useState(false)

  const handleSearch = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3200)
  }

  return (
    <section id="home" className="relative">
      <div className="relative h-[92vh] min-h-[640px] w-full overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1920&auto=format&fit=crop"
          alt="Traveler overlooking misty mountain valley at sunrise"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/80 via-navy-950/55 to-navy-950/90" />

        <div className="relative z-10 max-w-7xl mx-auto h-full px-5 sm:px-8 flex flex-col justify-center pt-20">
          <p className="eyebrow text-teal-300 font-semibold text-sm uppercase mb-5">
            International Holiday Packages &middot; Est. Trust of 5,000+ Travelers
          </p>
          <h1 className="font-display text-white text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.08] max-w-3xl">
            Explore More. Travel Better. Create Memories.
          </h1>
          <p className="text-white/85 text-lg mt-6 max-w-xl">
            Discover unforgettable destinations, carefully planned journeys and experiences designed around you.
          </p>

          <div className="flex flex-wrap gap-4 mt-9">
            <a
              href="#destinations"
              className="inline-flex items-center gap-2 rounded-full bg-white text-navy-900 font-semibold px-6 py-3.5 hover:bg-teal-50 transition-colors shadow-card"
            >
              Explore Destinations <ArrowRight size={18} />
            </a>
            <a
              href="#trip-search"
              className="inline-flex items-center gap-2 rounded-full bg-gold-500 text-navy-900 font-semibold px-6 py-3.5 hover:bg-gold-600 transition-colors shadow-card"
            >
              Plan My Trip
            </a>
          </div>
        </div>
      </div>

      {/* Floating trip search card */}
      <div id="trip-search" className="relative z-20 max-w-5xl mx-auto px-5 sm:px-8 -mt-16 sm:-mt-20 scroll-mt-24">
        <form
          onSubmit={handleSearch}
          className="bg-white rounded-2xl shadow-soft border border-navy-50 p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_auto] gap-4"
          aria-label="Search trips"
        >
          <label className="flex items-center gap-3 rounded-xl border border-navy-100 px-4 py-3 focus-within:ring-2 focus-within:ring-teal-400">
            <MapPin className="text-teal-500 shrink-0" size={20} />
            <span className="flex flex-col w-full">
              <span className="text-xs font-medium text-navy-400">Destination</span>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Where to? e.g. Bali"
                className="w-full text-sm font-semibold text-navy-900 placeholder:font-normal placeholder:text-navy-300 outline-none"
              />
            </span>
          </label>

          <label className="flex items-center gap-3 rounded-xl border border-navy-100 px-4 py-3 focus-within:ring-2 focus-within:ring-teal-400">
            <CalendarDays className="text-teal-500 shrink-0" size={20} />
            <span className="flex flex-col w-full">
              <span className="text-xs font-medium text-navy-400">Travel Date</span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full text-sm font-semibold text-navy-900 outline-none"
              />
            </span>
          </label>

          <label className="flex items-center gap-3 rounded-xl border border-navy-100 px-4 py-3 focus-within:ring-2 focus-within:ring-teal-400">
            <Users className="text-teal-500 shrink-0" size={20} />
            <span className="flex flex-col w-full">
              <span className="text-xs font-medium text-navy-400">Travelers</span>
              <select
                value={travelers}
                onChange={(e) => setTravelers(e.target.value)}
                className="w-full text-sm font-semibold text-navy-900 outline-none bg-transparent"
              >
                <option>1 Traveler</option>
                <option>2 Travelers</option>
                <option>3-4 Travelers</option>
                <option>5+ Travelers</option>
              </select>
            </span>
          </label>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-semibold px-6 py-3 transition-colors"
          >
            <Search size={18} />
            Search Trips
          </button>

          {submitted && (
            <p role="status" className="sm:col-span-2 lg:col-span-4 text-sm text-teal-700 bg-teal-50 rounded-lg px-4 py-2">
              Thanks{destination ? `, searching trips to ${destination}` : ""}! A travel expert will follow up with matching packages shortly.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
