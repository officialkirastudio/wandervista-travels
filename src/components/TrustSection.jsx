import { BadgeCheck, LockKeyhole, MessagesSquare, Compass } from "lucide-react"

const points = [
  {
    icon: BadgeCheck,
    title: "Verified travel partners",
    description: "Every hotel and local operator is site-visited and re-verified each season.",
  },
  {
    icon: LockKeyhole,
    title: "Secure booking",
    description: "PCI-compliant checkout and instant, itemized booking confirmations by email.",
  },
  {
    icon: MessagesSquare,
    title: "Genuine customer reviews",
    description: "Reviews are collected only from verified travelers after their trip is completed.",
  },
  {
    icon: Compass,
    title: "Expert travel planning",
    description: "Planners with on-ground experience in every region we sell packages for.",
  },
]

export default function TrustSection() {
  return (
    <section className="py-24 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-14 items-center">
        <div>
          <p className="eyebrow text-teal-600 font-semibold text-sm uppercase mb-3">Travel With Confidence</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-navy-900">
            Built on verified partners, not just good photos
          </h2>
          <p className="text-navy-500 mt-4 leading-relaxed">
            As a newer agency, we know trust has to be earned twice as fast — so every listing on this site is backed
            by a real, checkable source: a verified partner, a secured payment or a genuine traveler review.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {points.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex gap-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-teal-300 shrink-0">
                <Icon size={20} />
              </span>
              <div>
                <h3 className="font-semibold text-navy-900 text-sm">{title}</h3>
                <p className="text-navy-500 text-sm mt-1 leading-relaxed">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
