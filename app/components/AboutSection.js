import Image from 'next/image';

const snapshotCards = [
  {
    src: '/about/navy-experience.png',
    alt: '14 Years Navy Experience — Leadership, Operations & Logistics',
  },
  {
    src: '/about/multimodal.png',
    alt: 'Multimodal Connectivity — Road, Rail, Ocean',
  },
  {
    src: '/about/exim.png',
    alt: '360° Integrated EXIM Solutions',
  },
];

const bullets = [
  {
    title: 'Global Markets & Sourcing',
    description: 'Reliable supply with vetted producers and partners',
  },
  {
    title: 'Compliance & Logistics Management',
    description: 'Documentation, certifications and multimodal movement',
  },
  {
    title: 'Ethical & Sustainable Practices',
    description: 'Responsible sourcing and operational excellence',
  },
];

const highlights = [
  {
    title: 'Single-Point Coordination',
    description: 'One dedicated logistics partner from origin to destination.',
    tone: 'alert-info',
  },
  {
    title: 'Cost Optimisation',
    description: 'Efficient transport planning through integrated road and rail networks.',
    tone: 'alert-success',
  },
  {
    title: 'Multimodal Connectivity',
    description: 'Connecting manufacturing hubs, inland terminals and international seaports.',
    tone: 'alert-warning',
  },
  {
    title: 'Cargo Visibility',
    description: 'Shipment monitoring, milestone updates and transparent communication.',
    tone: 'bg-base-100 text-base-content border border-base-300',
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-base-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6">Who We Are</h2>
          <div className="divider w-24 mx-auto"></div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-lg leading-relaxed mb-4">
              Bluemarg Shipping is a trusted partner in international trade and logistics. We focus on dry-bulk cargo — minerals, agricultural commodities, and fertilisers — delivering end-to-end movement from origin to ports and global markets.
            </p>
            <p className="text-lg leading-relaxed mb-6">
              Backed by <span className="font-semibold">14 years of Navy experience</span> in operations and logistics, we combine discipline, reliability and a solutions-driven approach to build efficient, compliant and sustainable supply chains for our partners.
            </p>

            <div className="space-y-4">
              {bullets.map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <div className="badge badge-primary badge-lg">✓</div>
                  <div>
                    <h4 className="font-semibold">{item.title}</h4>
                    <p className="text-sm text-base-content/70">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:-mt-10">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-start">
              {snapshotCards.map((card) => (
                <div key={card.src} className="relative mx-auto aspect-[197/318] w-full max-w-[197px] -mt-2 sm:mt-0">
                  <Image
                    src={card.src}
                    alt={card.alt}
                    fill
                    sizes="197px"
                    quality={95}
                    className="object-contain object-top"
                  />
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-3">
              {highlights.map((item) => (
                <div key={item.title} className={`alert ${item.tone} items-start`}>
                  <div>
                    <h4 className="font-semibold">{item.title}</h4>
                    <p className="text-sm opacity-90">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
