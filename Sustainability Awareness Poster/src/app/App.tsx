export default function App() {
  return (
    <div className="min-h-screen bg-[#fafaf9] font-['Inter'] antialiased">
      {/* Hero Section - Full Bleed */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-[#fafaf9] via-[#f5f5f4] to-[#fafaf9] px-8 md:px-16 py-32">
        {/* Subtle abstract line decoration */}
        <div className="absolute top-32 right-16 w-px h-64 bg-gradient-to-b from-transparent via-[#10b981]/20 to-transparent" />
        <div className="absolute bottom-48 left-20 w-48 h-px bg-gradient-to-r from-transparent via-[#10b981]/20 to-transparent" />
        
        <div className="max-w-[1400px] mx-auto text-center">
          <div className="mb-12 tracking-[0.3em] uppercase text-[11px] text-[#525252] font-medium">
            Arvind Fashions Limited
          </div>
          
          <h1 className="text-[clamp(3rem,12vw,11rem)] leading-[0.95] tracking-[-0.04em] font-bold text-[#171717] mb-8">
            Fashion That<br />
            <span className="text-[#10b981]">Respects</span><br />
            the Future
          </h1>
          
          <div className="w-16 h-px bg-[#10b981] mx-auto mb-8" />
          
          <p className="text-[clamp(1rem,2vw,1.5rem)] text-[#525252] max-w-3xl mx-auto leading-relaxed font-light">
            A manifesto for sustainable supply chains<br />in premium lifestyle fashion
          </p>
        </div>
      </section>

      {/* Problem Statement - Minimal Text Blocks */}
      <section className="py-40 px-8 md:px-16 bg-white">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-4">
              <h2 className="text-[clamp(2.5rem,5vw,4rem)] leading-[1.1] tracking-[-0.03em] font-bold text-[#171717]">
                The<br />Challenge
              </h2>
            </div>
            
            <div className="lg:col-span-8 space-y-16">
              {[
                { title: "Water Intensive", text: "Traditional production consumes massive water resources, impacting ecosystems globally." },
                { title: "Labor Opacity", text: "Complex supply chains obscure worker welfare and fair wage practices across tiers." },
                { title: "Transparency Gap", text: "Consumers demand visibility into origins, materials, and manufacturing processes." },
                { title: "Perception Crisis", text: "Industry reputation suffers from unsustainable fast-fashion associations." }
              ].map((item, index) => (
                <div key={index} className="border-l border-[#e5e5e5] pl-12">
                  <div className="text-[clamp(1.25rem,2.5vw,2rem)] font-semibold text-[#171717] mb-3">
                    {item.title}
                  </div>
                  <p className="text-[clamp(1rem,1.5vw,1.25rem)] text-[#737373] leading-relaxed font-light max-w-2xl">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Data Impact - Clean Numerics */}
      <section className="py-40 px-8 md:px-16 bg-[#fafaf9]">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-32">
            <h2 className="text-[clamp(2.5rem,5vw,4rem)] leading-[1.1] tracking-[-0.03em] font-bold text-[#171717] mb-6">
              Impact Metrics
            </h2>
            <p className="text-[clamp(1rem,1.5vw,1.25rem)] text-[#737373] font-light">
              Measurable progress in environmental responsibility
            </p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-24">
            {[
              { number: "35%", label: "Water usage reduction", accent: "#0ea5e9" },
              { number: "5,000+", label: "Fair wage workers", accent: "#f59e0b" },
              { number: "42%", label: "Sustainable materials", accent: "#10b981" },
              { number: "28%", label: "Carbon reduction", accent: "#8b5cf6" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div 
                  className="text-[clamp(3rem,6vw,5rem)] leading-none font-bold mb-4"
                  style={{ color: stat.accent }}
                >
                  {stat.number}
                </div>
                <div className="w-8 h-px mx-auto mb-4" style={{ backgroundColor: stat.accent }} />
                <p className="text-[clamp(0.875rem,1.25vw,1rem)] text-[#525252] uppercase tracking-[0.15em] font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gaps vs Opportunities - Typographic Contrast */}
      <section className="py-40 px-8 md:px-16 bg-[#171717] text-white">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-32">
            <h2 className="text-[clamp(2.5rem,5vw,4rem)] leading-[1.1] tracking-[-0.03em] font-bold mb-6">
              Where We Stand
            </h2>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-24">
            {/* Gaps */}
            <div>
              <div className="mb-12">
                <div className="inline-block px-6 py-2 border border-red-500/30 rounded-full mb-6">
                  <span className="text-red-400 text-sm uppercase tracking-[0.2em] font-medium">Current Gaps</span>
                </div>
              </div>
              
              <div className="space-y-10">
                {[
                  "Limited consumer awareness of sustainability initiatives",
                  "Incomplete supply chain visibility in tier 2 & 3 suppliers",
                  "Premium pricing perception vs. sustainable value",
                  "Lack of circular fashion programs"
                ].map((gap, index) => (
                  <div key={index}>
                    <p className="text-[clamp(1.125rem,2vw,1.5rem)] text-[#a3a3a3] leading-relaxed font-light">
                      {gap}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Opportunities */}
            <div>
              <div className="mb-12">
                <div className="inline-block px-6 py-2 bg-gradient-to-r from-[#10b981]/20 to-transparent border border-[#10b981]/30 rounded-full mb-6">
                  <span className="text-[#10b981] text-sm uppercase tracking-[0.2em] font-medium">Growth Opportunities</span>
                </div>
              </div>
              
              <div className="space-y-10">
                {[
                  "Expand sustainable product lines with transparent marketing",
                  "Implement blockchain for full supply chain traceability",
                  "Launch consumer education campaigns on sustainable fashion",
                  "Develop circular economy models (rental, resale, repair)"
                ].map((opportunity, index) => (
                  <div key={index}>
                    <p className="text-[clamp(1.125rem,2vw,1.5rem)] text-white leading-relaxed font-light">
                      {opportunity}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Solutions - Four Pillars */}
      <section className="py-40 px-8 md:px-16 bg-white">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-32">
            <h2 className="text-[clamp(2.5rem,5vw,4rem)] leading-[1.1] tracking-[-0.03em] font-bold text-[#171717] mb-6">
              Strategic Solutions
            </h2>
            <p className="text-[clamp(1rem,1.5vw,1.25rem)] text-[#737373] font-light max-w-2xl">
              Four pillars of our sustainability transformation
            </p>
          </div>

          <div className="space-y-32">
            {[
              {
                number: "01",
                title: "Sustainable Communication",
                description: "Authentic storytelling about our environmental and social impact through digital campaigns, in-store experiences, and product labeling.",
                initiatives: ["ESG transparency reports", "Product sustainability tags", "Digital impact hub"]
              },
              {
                number: "02",
                title: "Circular Fashion Economy",
                description: "Transform from linear to circular business models with innovative take-back, repair, and recycling programs.",
                initiatives: ["Garment take-back program", "Repair & refurbishment services", "Resale platform launch"]
              },
              {
                number: "03",
                title: "Expanded Sustainable Products",
                description: "Increase sustainable material sourcing to 80% by 2027 with organic cotton, recycled polyester, and innovative bio-materials.",
                initiatives: ["Organic cotton collections", "Recycled material lines", "Bio-based innovations"]
              },
              {
                number: "04",
                title: "Supply Chain Transparency",
                description: "Full visibility from raw materials to finished products using technology to ensure ethical practices across all tiers.",
                initiatives: ["Blockchain tracking system", "Comprehensive supplier audits", "Worker welfare programs"]
              }
            ].map((pillar, index) => (
              <div key={index} className="grid lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-3">
                  <div className="text-[clamp(4rem,8vw,6rem)] leading-none font-bold text-[#10b981]/10">
                    {pillar.number}
                  </div>
                </div>
                
                <div className="lg:col-span-9">
                  <h3 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold text-[#171717] mb-6">
                    {pillar.title}
                  </h3>
                  <p className="text-[clamp(1rem,1.5vw,1.25rem)] text-[#737373] leading-relaxed font-light mb-8 max-w-3xl">
                    {pillar.description}
                  </p>
                  <div className="flex flex-wrap gap-4">
                    {pillar.initiatives.map((initiative, i) => (
                      <div 
                        key={i} 
                        className="px-6 py-3 bg-[#fafaf9] border border-[#e5e5e5] rounded-full text-sm text-[#525252] font-medium"
                      >
                        {initiative}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action - Bold & Minimal */}
      <section className="py-40 px-8 md:px-16 bg-gradient-to-b from-[#171717] to-[#0a0a0a] text-white">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-32">
            <h2 className="text-[clamp(3rem,8vw,7rem)] leading-[1.05] tracking-[-0.04em] font-bold mb-12">
              Join the<br />Movement
            </h2>
            <p className="text-[clamp(1.125rem,2vw,1.75rem)] text-[#a3a3a3] font-light max-w-3xl mx-auto leading-relaxed">
              Every choice matters. Together, we transform fashion into a force for environmental and social good.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 mb-32">
            {/* For Consumers */}
            <div className="border border-[#262626] p-12 rounded-2xl bg-gradient-to-br from-[#1f1f1f] to-[#171717]">
              <div className="text-sm uppercase tracking-[0.2em] text-[#10b981] mb-8 font-medium">
                For Consumers
              </div>
              <div className="space-y-6 mb-12">
                {[
                  "Choose sustainable fashion collections",
                  "Learn about product origins and impact",
                  "Participate in circular fashion programs",
                  "Share your sustainability journey"
                ].map((item, index) => (
                  <p key={index} className="text-[clamp(1rem,1.5vw,1.25rem)] text-[#d4d4d4] font-light leading-relaxed">
                    {item}
                  </p>
                ))}
              </div>
              <button className="w-full py-5 bg-white text-[#171717] rounded-full hover:bg-[#f5f5f4] transition-colors text-sm uppercase tracking-[0.15em] font-semibold">
                Shop Sustainable
              </button>
            </div>

            {/* For Stakeholders */}
            <div className="border border-[#262626] p-12 rounded-2xl bg-gradient-to-br from-[#1f1f1f] to-[#171717]">
              <div className="text-sm uppercase tracking-[0.2em] text-[#a3a3a3] mb-8 font-medium">
                For Stakeholders
              </div>
              <div className="space-y-6 mb-12">
                {[
                  "Collaborate on sustainable innovations",
                  "Review our ESG performance reports",
                  "Partner in circular economy initiatives",
                  "Invest in fashion's sustainable future"
                ].map((item, index) => (
                  <p key={index} className="text-[clamp(1rem,1.5vw,1.25rem)] text-[#d4d4d4] font-light leading-relaxed">
                    {item}
                  </p>
                ))}
              </div>
              <button className="w-full py-5 bg-transparent border border-[#404040] text-white rounded-full hover:border-[#525252] transition-colors text-sm uppercase tracking-[0.15em] font-semibold">
                View ESG Report
              </button>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center pt-20 border-t border-[#262626]">
            <div className="w-12 h-px bg-[#10b981] mx-auto mb-8" />
            <p className="text-[clamp(1.5rem,3vw,2rem)] mb-4 font-light text-white">
              Fashion That Respects the Future
            </p>
            <p className="text-sm text-[#737373] tracking-[0.15em] uppercase font-medium">
              Arvind Fashions Limited
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
