import teamImage from "@assets/stock_images/professional_logisti_e5be5313.jpg";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <main className="pt-0">
      {/* Page Header */}
      <section className="bg-primary py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute right-0 top-0 w-96 h-96 bg-secondary rounded-full filter blur-3xl translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute left-0 bottom-0 w-64 h-64 bg-white rounded-full filter blur-3xl -translate-x-1/2 translate-y-1/2"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">About Us</h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">Discover the story behind Nikita Logistics and our commitment to excellence.</p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-secondary font-bold tracking-wider uppercase text-sm mb-3">Our Vision</h2>
              <h3 className="text-3xl font-heading font-bold text-primary mb-6">Leading the Way in Total Logistics</h3>
              <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                To become a leading total logistics and transport service provider by understanding client requirements and offering end-to-end logistics solutions including transportation, warehousing, import/export clearance, and freight forwarding.
              </p>
              <div className="bg-slate-50 p-6 rounded-lg border-l-4 border-secondary">
                <p className="text-primary font-medium italic">
                  "We don't just move cargo; we deliver promises. Our growth is driven by the trust our clients place in us."
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-primary/5 p-6 rounded-lg text-center transform translate-y-8">
                <h4 className="text-4xl font-bold text-secondary mb-2">2019</h4>
                <p className="text-slate-600 font-medium">Established</p>
              </div>
              <div className="bg-primary/5 p-6 rounded-lg text-center">
                <h4 className="text-4xl font-bold text-secondary mb-2">15+</h4>
                <p className="text-slate-600 font-medium">Years Experience</p>
              </div>
              <div className="bg-primary/5 p-6 rounded-lg text-center transform translate-y-8">
                <h4 className="text-4xl font-bold text-secondary mb-2">7+</h4>
                <p className="text-slate-600 font-medium">Industries Served</p>
              </div>
              <div className="bg-primary/5 p-6 rounded-lg text-center">
                <h4 className="text-4xl font-bold text-secondary mb-2">100%</h4>
                <p className="text-slate-600 font-medium">Client Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team & History */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2">
              <img src={teamImage} alt="Our Team" className="rounded-lg shadow-xl w-full" />
            </div>
            <div className="md:w-1/2">
              <h2 className="text-3xl font-heading font-bold text-primary mb-6">Management & Expertise</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Nikita Logistics is helmed by industry veterans <strong>Mr. Yogesh S. Thorat</strong> (Director) and <strong>Mr. Baliram D. Govale</strong> (General Manager). 
              </p>
              <p className="text-slate-600 mb-6 leading-relaxed">
                With over 15 years of hands-on experience in Customs House, Central Excise, DGFT, Octroi, and documentation, our promoters bring deep regulatory knowledge that ensures smooth clearance and transit for your goods.
              </p>
              
              <h3 className="text-xl font-bold text-primary mb-4">Industries We Serve</h3>
              <div className="grid grid-cols-2 gap-3">
                {["Textile", "Agro Products", "Paper", "Chemicals", "Engineering Goods", "Plastics", "Handicrafts"].map((ind) => (
                  <div key={ind} className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-secondary" />
                    <span>{ind}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}