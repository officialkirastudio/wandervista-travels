import { useState } from "react"
import { Compass, Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube, Send } from "lucide-react"

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Destinations", href: "#destinations" },
  { label: "Packages", href: "#packages" },
  { label: "About Us", href: "#why-us" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
]

const popularDestinations = ["Bali", "Dubai", "Paris", "Maldives", "Singapore", "Switzerland"]

const resources = [
  "Travel Guides",
  "Honeymoon Planning",
  "Budget Travel Tips",
  "Visa Information",
  "Travel Insurance",
  "Destination FAQs",
]

export default function Footer() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email) return
    setSubscribed(true)
    setEmail("")
  }

  return (
    <footer id="contact" className="scroll-mt-24 bg-navy-950 text-navy-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
              <Compass className="text-teal-300" size={20} />
            </span>
            <span className="font-display text-lg font-semibold text-white">
              WanderVista <span className="text-gold-400">Travels</span>
            </span>
          </div>
          <p className="text-sm mt-4 leading-relaxed max-w-sm">
            Handcrafted international holiday packages and destination guides, planned by travel experts who've
            actually been there.
          </p>

          <form onSubmit={handleSubscribe} className="mt-6">
            <label htmlFor="newsletter-email" className="text-sm font-medium text-white">
              Get travel deals in your inbox
            </label>
            <div className="flex mt-2 max-w-sm">
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="flex-1 rounded-l-full bg-white/10 border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-navy-400 outline-none focus:border-teal-400"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="rounded-r-full bg-teal-500 hover:bg-teal-600 px-4 flex items-center justify-center transition-colors"
              >
                <Send size={16} className="text-white" />
              </button>
            </div>
            {subscribed && <p className="text-xs text-teal-300 mt-2">You're subscribed — welcome aboard!</p>}
          </form>

          <div className="flex items-center gap-3 mt-6">
            {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#contact"
                aria-label="WanderVista Travels on social media"
                className="h-9 w-9 rounded-full bg-white/10 hover:bg-teal-500 flex items-center justify-center transition-colors"
              >
                <Icon size={16} className="text-white" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-white font-semibold text-sm mb-4">Quick Links</h3>
          <ul className="space-y-2.5 text-sm">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-teal-300 transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold text-sm mb-4">Popular Destinations</h3>
          <ul className="space-y-2.5 text-sm">
            {popularDestinations.map((d) => (
              <li key={d}>
                <a href="#destinations" className="hover:text-teal-300 transition-colors">
                  {d} Travel Packages
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold text-sm mb-4">Travel Resources</h3>
          <ul className="space-y-2.5 text-sm">
            {resources.map((r) => (
              <li key={r}>
                <a href="#blog" className="hover:text-teal-300 transition-colors">
                  {r}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <Mail size={15} className="text-teal-400" /> hello@wandervistatravels.com
            </li>
            <li className="flex items-center gap-2">
              <Phone size={15} className="text-teal-400" /> +91 98765 43210
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={15} className="text-teal-400" /> MG Road, Bengaluru, Karnataka, India
            </li>
          </ul>
          <p className="text-xs text-navy-400 sm:text-right self-end">
            &copy; {new Date().getFullYear()} WanderVista Travels. All rights reserved. &middot; Built as an academic
            SEO case-study project.
          </p>
        </div>
      </div>
    </footer>
  )
}
