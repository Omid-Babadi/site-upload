export function TrustedBy() {
  const companies = [
    { name: "Vercel", logo: "VERCEL" },
    { name: "Linear", logo: "LINEAR" },
    { name: "Notion", logo: "NOTION" },
    { name: "Stripe", logo: "STRIPE" },
    { name: "Figma", logo: "FIGMA" },
  ]

  return (
    <section className="border-y border-cyan-200 bg-cyan-50/20 py-8" aria-labelledby="trusted-by-heading">
      <div className="px-6 lg:px-12">
        <p
          id="trusted-by-heading"
          className="text-center text-xs font-medium uppercase tracking-widest text-cyan-600 mb-6"
        >
          مورد اعتماد رهبران صنعت
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16">
          {companies.map((company) => (
            <div
              key={company.name}
              className="text-cyan-500/70 font-semibold tracking-wider text-sm hover:text-cyan-600 transition-colors group"
            >
              {company.logo}
              <div className="w-0 h-0.5 bg-gradient-to-r from-cyan-500 to-transparent group-hover:w-full transition-all duration-300 mx-auto mt-1" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}