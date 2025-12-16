import { Link } from "wouter";
import { ArrowRight, Anchor, Truck, Package, FileCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import heroImage from "@assets/stock_images/large_container_ship_e0bc1116.jpg";
import truckImage from "@assets/stock_images/semi_truck_driving_o_64a68552.jpg";

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Global Logistics" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl animate-in slide-in-from-left-10 duration-700 fade-in">
            <div className="inline-block bg-secondary px-3 py-1 rounded text-white text-xs font-bold tracking-wider mb-6 uppercase">
              Est. 2019 • GST Registered • MSME Registered
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6 leading-tight">
              Total Logistics Solutions for Your <span className="text-secondary">Business</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 leading-relaxed">
              Expertise in Import/Export Clearance, Transportation, Freight Forwarding & Warehousing. We move your business forward with reliability and speed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90 text-white text-lg px-8 py-6 shadow-xl hover:shadow-2xl transition-all">
                <Link href="/contact">
                  Get a Quote
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary text-lg px-8 py-6 backdrop-blur-sm">
                <Link href="/services">
                  Our Services
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats / Features Stripe */}
      <section className="bg-white py-8 border-b border-slate-100 -mt-8 relative z-20 container mx-auto rounded-t-lg shadow-lg md:mt-0 md:rounded-none md:shadow-none">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="p-4 border-r border-slate-100 last:border-0">
              <div className="text-3xl font-bold text-primary mb-1">15+</div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wide">Years Experience</div>
            </div>
            <div className="p-4 border-r border-slate-100 last:border-0">
              <div className="text-3xl font-bold text-primary mb-1">Pan-India</div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wide">Transportation</div>
            </div>
            <div className="p-4 border-r border-slate-100 last:border-0">
              <div className="text-3xl font-bold text-primary mb-1">24/7</div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wide">Support</div>
            </div>
            <div className="p-4 border-r border-slate-100 last:border-0">
              <div className="text-3xl font-bold text-primary mb-1">100%</div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wide">Reliability</div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Preview */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-secondary font-bold tracking-wider uppercase text-sm mb-3">What We Do</h2>
            <h3 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">Comprehensive Logistics Services</h3>
            <p className="text-slate-600 text-lg">From custom clearance to final delivery, we handle every step of your supply chain with precision.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <FileCheck className="w-10 h-10 text-secondary" />,
                title: "Customs Clearance",
                desc: "Expert handling of Import/Export documentation, central excise, and DGFT formalities.",
                link: "/services"
              },
              {
                icon: <Anchor className="w-10 h-10 text-secondary" />,
                title: "Sea Freight",
                desc: "FCL & LCL shipments, project cargo, and worldwide forwarding with competitive pricing.",
                link: "/services"
              },
              {
                icon: <Truck className="w-10 h-10 text-secondary" />,
                title: "Road Transportation",
                desc: "FTL, LTL, ODC, and specialized cargo transportation across India.",
                link: "/services"
              }
            ].map((service, idx) => (
              <Card key={idx} className="group hover:shadow-xl transition-all duration-300 border-none shadow-md overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                <CardContent className="p-8">
                  <div className="mb-6 bg-primary/5 w-20 h-20 rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    {service.icon}
                  </div>
                  <h4 className="text-xl font-bold text-primary mb-3">{service.title}</h4>
                  <p className="text-slate-600 mb-6 leading-relaxed">{service.desc}</p>
                  <Link href={service.link} className="inline-flex items-center text-secondary font-semibold group-hover:translate-x-2 transition-transform cursor-pointer">
                    Read More <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About / Trust Section */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <div className="relative rounded-lg overflow-hidden shadow-2xl">
                <img src={truckImage} alt="Nikita Logistics Truck" className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-primary p-8 rounded shadow-xl hidden md:block max-w-xs">
                <h4 className="text-white font-bold text-xl mb-2">Why Choose Us?</h4>
                <p className="text-slate-300 text-sm">We combine years of industry experience with modern logistics solutions to deliver excellence.</p>
              </div>
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-6">Your Trusted Partner in Global Logistics</h2>
              <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                Established in 2019, Nikita Logistics has rapidly grown into a premier service provider. Under the leadership of Mr. Yogesh S. Thorat and Mr. Baliram D. Govale, we bring over 15 years of promoter experience in Customs House, Central Excise, and DGFT operations.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "End-to-end supply chain management",
                  "Specialized in Textile, Agro, Chemicals & Engineering sectors",
                  "Seamless documentation and legal compliance",
                  "Network of reliable global partners"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                    <div className="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center text-secondary text-xs">✓</div>
                    {item}
                  </li>
                ))}
              </ul>
              <Button asChild className="bg-primary hover:bg-primary/90 text-white px-8">
                <Link href="/about">
                  Learn More About Us
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-heading font-bold mb-4">Ready to Optimize Your Supply Chain?</h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">Get a competitive quote for your next shipment. Our team is ready to assist you with customized logistics solutions.</p>
          <Button asChild size="lg" className="bg-white text-secondary hover:bg-slate-100 font-bold shadow-lg border-2 border-transparent hover:border-white/20">
            <Link href="/contact">
              Contact Us Today
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}