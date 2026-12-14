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
            <h3 className="text-2xl font-semibold mb-6 text-primary">Connecting India to Global Markets</h3>
            <p className="text-lg leading-relaxed mb-4">
              Bluemarg Shipping LLP is an integrated logistics and international freight solutions company providing domestic multimodal transportation, containerised rail logistics, freight forwarding and international shipping services.
            </p>
            <p className="text-lg leading-relaxed mb-4">
              We connect production centres, industrial hubs, inland container depots and seaports through coordinated road, rail and maritime transportation, supporting businesses across domestic and international markets.
            </p>
            <p className="text-lg leading-relaxed">
              Our approach combines cost-efficient transportation, operational coordination and supply chain visibility to simplify cargo movement from origin to destination. From first-mile pickup and railway transportation to customs clearance coordination and ocean freight, we provide logistics solutions tailored to individual business requirements.
            </p>
          </div>
          
          <div className="card bg-base-200 shadow-xl">
            <div className="card-body space-y-3">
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
