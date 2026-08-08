import { Sparkles, BadgePercent, Headset, Handshake, ShieldCheck, GraduationCap } from "lucide-react"

const reasons = [
  {
    icon: Sparkles,
    title: "Customized Travel Plans",
    description: "Every itinerary starts as a template and is adjusted around your pace, budget and interests.",
  },
  {
    icon: BadgePercent,
    title: "Best Price Guarantee",
    description: "Find the same package cheaper elsewhere within 24 hours of booking and we match it.",
  },
  {
    icon: Headset,
    title: "24/7 Travel Support",
    description: "A real person, not a bot, answers emergency calls and message queries around the clock.",
  },
  {
    icon: Handshake,
    title: "Trusted Local Partners",
    description: "Hotels, guides and drivers vetted directly by our on-ground teams in each destination.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Booking",
    description: "Encrypted payments and instant confirmation, with a clear cancellation policy on every package.",
  },
  {
    icon: GraduationCap,
    title: "Experienced Travel Experts",
    description: "Planners who have personally visited the destinations they recommend to you.",
  },
]

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="scroll-mt-24 py-24 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="eyebrow text-teal-600 font-semibold text-sm uppercase mb-3">Why Choose Us</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-navy-900">
            Planning a trip shouldn't feel like a second job
          </h2>
          <p className="text-navy-500 mt-4">
            WanderVista handles the logistics, so the only decision left is which window seat to pick.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-navy-50 p-7 hover:shadow-card hover:border-teal-100 transition-all duration-300"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600 mb-5">
                <Icon size={22} strokeWidth={2} />
              </span>
              <h3 className="font-display text-lg font-semibold text-navy-900">{title}</h3>
              <p className="text-navy-500 text-sm mt-2 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
