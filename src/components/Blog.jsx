import { Clock, User, ArrowRight, Facebook, Twitter, Linkedin, ChevronDown } from "lucide-react"
import { useState } from "react"
import { blogPosts, blogFaqs } from "../data/blog"

export default function Blog() {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <section id="blog" className="scroll-mt-24 py-24 sm:py-28 bg-navy-50/40">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="eyebrow text-teal-600 font-semibold text-sm uppercase mb-3">Travel Guides &amp; Resources</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-navy-900">
            Destination guides worth bookmarking
          </h2>
          <p className="text-navy-500 mt-4">
            In-depth, regularly updated guides written by our travel experts — the kind other travel blogs and
            tourism boards link back to.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="rounded-2xl overflow-hidden bg-white border border-navy-50 shadow-card hover:shadow-soft transition-shadow duration-300 flex flex-col"
            >
              <div className="relative h-48">
                <img src={post.image} alt={post.alt} loading="lazy" className="h-full w-full object-cover" />
                <span className="absolute top-4 left-4 bg-navy-900/90 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                  {post.category}
                </span>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-3 text-xs text-navy-400">
                  <time>{post.date}</time>
                  <span aria-hidden="true">&middot;</span>
                  <span className="flex items-center gap-1">
                    <Clock size={13} /> {post.readTime}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-navy-900 mt-3 leading-snug">{post.title}</h3>
                <p className="text-navy-500 text-sm mt-2.5 leading-relaxed flex-1">{post.description}</p>

                <div className="flex items-center justify-between mt-5 pt-4 border-t border-navy-50">
                  <span className="flex items-center gap-1.5 text-xs text-navy-500">
                    <User size={13} /> {post.author}
                  </span>
                  <a href={`#blog`} className="inline-flex items-center gap-1 text-sm font-semibold text-teal-600 hover:text-teal-700">
                    Read More <ArrowRight size={14} />
                  </a>
                </div>

                <div className="flex items-center gap-2 mt-4" aria-label="Share this article">
                  <span className="text-xs text-navy-400 mr-1">Share:</span>
                  <button aria-label="Share on Facebook" className="h-7 w-7 rounded-full bg-navy-50 hover:bg-teal-50 flex items-center justify-center text-navy-500 hover:text-teal-600 transition-colors">
                    <Facebook size={13} />
                  </button>
                  <button aria-label="Share on Twitter" className="h-7 w-7 rounded-full bg-navy-50 hover:bg-teal-50 flex items-center justify-center text-navy-500 hover:text-teal-600 transition-colors">
                    <Twitter size={13} />
                  </button>
                  <button aria-label="Share on LinkedIn" className="h-7 w-7 rounded-full bg-navy-50 hover:bg-teal-50 flex items-center justify-center text-navy-500 hover:text-teal-600 transition-colors">
                    <Linkedin size={13} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Related articles / internal linking */}
        <div className="mt-14 rounded-2xl border border-navy-100 bg-white p-7">
          <h3 className="font-display text-lg font-semibold text-navy-900 mb-4">Related reading</h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
            {blogPosts.map((p) => (
              <li key={p.id}>
                <a href="#blog" className="text-sm text-navy-600 hover:text-teal-600 underline decoration-navy-200 underline-offset-4">
                  {p.title}
                </a>
              </li>
            ))}
            <li>
              <a href="#packages" className="text-sm text-navy-600 hover:text-teal-600 underline decoration-navy-200 underline-offset-4">
                See all travel packages mentioned in these guides
              </a>
            </li>
          </ul>
        </div>

        {/* FAQ */}
        <div className="mt-14 max-w-3xl">
          <h3 className="font-display text-2xl font-semibold text-navy-900 mb-6">Frequently Asked Questions</h3>
          <div className="space-y-3">
            {blogFaqs.map((faq, i) => (
              <div key={faq.q} className="rounded-xl border border-navy-100 bg-white overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={openFaq === i}
                >
                  <span className="font-medium text-navy-900 text-sm">{faq.q}</span>
                  <ChevronDown
                    size={18}
                    className={`text-navy-400 shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`}
                  />
                </button>
                {openFaq === i && <p className="px-5 pb-4 text-sm text-navy-500 leading-relaxed">{faq.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
