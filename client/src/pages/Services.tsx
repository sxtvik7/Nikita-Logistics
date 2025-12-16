import { 
  Ship, 
  Truck, 
  FileText, 
  Package, 
  Globe, 
  ShieldCheck,
  Warehouse,
  Anchor
} from "lucide-react";
import ContainerSpecs from "@/components/ContainerSpecs";
import warehouseImage from "@assets/stock_images/industrial_warehouse_54708f37.jpg";

export default function Services() {
  return (
    <main className="pt-0">
      {/* Page Header */}
      <section className="bg-primary py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={warehouseImage} alt="Services Background" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-primary/80"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">Our Services</h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">Comprehensive logistics solutions tailored to your business needs.</p>
        </div>
      </section>

      {/* Main Services List */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          
          {/* 1. Logistics Services */}
          <div className="mb-20">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-secondary/10 rounded-lg">
                <FileText className="w-8 h-8 text-secondary" />
              </div>
              <h2 className="text-3xl font-heading font-bold text-primary">Logistics & Customs Clearance</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                "Import & Export Clearance",
                "Inland Transportation",
                "ODC Cargo Handling",
                "Documentation & Insurance",
                "Warehousing Solutions",
                "Door-to-Door Delivery",
                "Packing & Palletizing",
                "Certificate of Origin"
              ].map((item, i) => (
                <div key={i} className="border border-slate-100 p-6 rounded-lg hover:shadow-md transition-shadow hover:border-secondary/30 group bg-slate-50/50">
                  <div className="w-2 h-2 bg-secondary rounded-full mb-4 group-hover:scale-150 transition-transform"></div>
                  <h3 className="font-bold text-slate-800">{item}</h3>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Sea Freight */}
          <div className="mb-20">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Ship className="w-8 h-8 text-blue-600" />
              </div>
              <h2 className="text-3xl font-heading font-bold text-primary">Sea Freight Services</h2>
            </div>
            <div className="bg-slate-900 rounded-2xl p-8 md:p-12 text-white relative overflow-hidden">
              <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 bg-[url('https://images.unsplash.com/photo-1500916434205-0c77489c6cf7?auto=format&fit=crop&q=80')] bg-cover"></div>
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold mb-4 text-secondary">Global Reach</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3"><Globe className="w-5 h-5 text-slate-400" /> Worldwide Forwarding</li>
                    <li className="flex items-center gap-3"><Anchor className="w-5 h-5 text-slate-400" /> LCL Consolidation</li>
                    <li className="flex items-center gap-3"><Package className="w-5 h-5 text-slate-400" /> FCL & LCL Shipments</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-4 text-secondary">Specialized Handling</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3"><ShieldCheck className="w-5 h-5 text-slate-400" /> Project Cargo</li>
                    <li className="flex items-center gap-3"><FileText className="w-5 h-5 text-slate-400" /> Competitive Pricing</li>
                    <li className="flex items-center gap-3"><FileText className="w-5 h-5 text-slate-400" /> Issuing Certificate of Origin</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Road Transportation */}
          <div className="mb-12">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-orange-100 rounded-lg">
                <Truck className="w-8 h-8 text-orange-600" />
              </div>
              <h2 className="text-3xl font-heading font-bold text-primary">Road Transportation</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-all">
                <h3 className="text-xl font-bold text-primary mb-3">Truck Load Services</h3>
                <p className="text-slate-600 text-sm mb-4">Flexible options for all shipment sizes.</p>
                <ul className="space-y-2 text-sm font-medium text-slate-700">
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-secondary rounded-full"></div> FTL (Full Truck Load)</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-secondary rounded-full"></div> LTL (Less Than Truck Load)</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-secondary rounded-full"></div> Express Transportation</li>
                </ul>
              </div>
              
              <div className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-all">
                <h3 className="text-xl font-bold text-primary mb-3">Specialized Cargo</h3>
                <p className="text-slate-600 text-sm mb-4">Handling complex transport requirements.</p>
                <ul className="space-y-2 text-sm font-medium text-slate-700">
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-secondary rounded-full"></div> ODC (Over Dimensional Cargo)</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-secondary rounded-full"></div> Hazardous Materials</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-secondary rounded-full"></div> Heavy Machinery</li>
                </ul>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-all">
                <h3 className="text-xl font-bold text-primary mb-3">Cold Chain</h3>
                <p className="text-slate-600 text-sm mb-4">Temperature controlled logistics.</p>
                <ul className="space-y-2 text-sm font-medium text-slate-700">
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-secondary rounded-full"></div> Reefer Trucks</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-secondary rounded-full"></div> Temperature Monitoring</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-secondary rounded-full"></div> Perishable Goods Handling</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Container Specs Component */}
      <ContainerSpecs />
    </main>
  );
}