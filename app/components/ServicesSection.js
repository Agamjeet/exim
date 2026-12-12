import Image from 'next/image';

const ServicesSection = () => {
  const services = [
    {
      icon: "🚆",
      title: "Domestic Rail Logistics",
      description: "Containerised rail cargo movement across India.",
      image: "/services/domestic-rail.jpg"
    },
    {
      icon: "🔀",
      title: "Multimodal Transportation",
      description: "Coordinated road, rail and ocean connectivity.",
      image: "/services/multimodal.jpg"
    },
    {
      icon: "🚢",
      title: "International Freight Forwarding",
      description: "Ocean freight, shipping line coordination and bookings.",
      image: "/services/freight-forwarding.jpg"
    },
    {
      icon: "🚛",
      title: "First & Last Mile Connectivity",
      description: "Factory, warehouse, terminal and port transportation.",
      image: "/services/first-last-mile.jpg"
    },
    {
      icon: "📦",
      title: "Container & Inland Logistics",
      description: "Container sourcing, positioning and empty management.",
      image: "/services/container-inland.jpg"
    },
    {
      icon: "🌾",
      title: "Commodity & Bulk Cargo Logistics",
      description: "Agricultural, food, mineral and industrial cargo.",
      image: "/services/commodity-bulk.jpg"
    },
    {
      icon: "📋",
      title: "Integrated EXIM Solutions",
      description: "Documentation and authorised customs broker coordination.",
      image: "/services/integrated-exim.jpg"
    },
    {
      icon: "🧭",
      title: "Supply Chain Management",
      description: "Route planning, consolidation and shipment coordination.",
      image: "/services/supply-chain.jpg"
    },
  ];

  return (
    <section id="services" className="py-20 bg-base-200">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6">Core Services</h2>
          <p className="text-xl text-base-content/70">Comprehensive logistics solutions tailored for your needs</p>
          <div className="divider w-24 mx-auto"></div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`relative group card bg-base-100 shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl rounded-xl h-64 ${service.image ? '' : 'bg-gradient-to-br from-primary to-sky-700'}`}
            >
              {/* Background image */}
              {service.image && (
                <Image 
                  src={service.image} 
                  alt={service.title} 
                  fill
                  className="object-cover" 
                />
              )}
              {/* Gradient overlays: subtle base + darker on hover */}
              <div className="pointer-events-none absolute inset-0 opacity-30 transition-opacity duration-300 bg-gradient-to-br from-sky-700/50 via-cyan-600/40 to-teal-500/30"></div>
              <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-90 transition-opacity duration-300 bg-gradient-to-br from-sky-900/70 via-cyan-900/60 to-teal-900/60"></div>

              <div className="card-body relative z-[1] h-full flex flex-col justify-end p-6">
                {/* Always visible title */}
                <h3 className="card-title text-white font-semibold tracking-wide transition-colors duration-300 drop-shadow-md">{service.title}</h3>

                {/* Reveal details on hover */}
                <div className="opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-40 transition-all duration-300 overflow-hidden">
                  <div className="text-4xl my-2">{service.icon}</div>
                  <p className="text-sm text-white/90 transition-colors duration-300">{service.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-base-content/60 mt-8">
          Customs clearance, stevedoring and chartering may be coordinated through authorised partners where required.
        </p>
      </div>
    </section>
  );
};

export default ServicesSection;
