const industries = [
  {
    icon: '🌾',
    title: 'Agriculture & Food Commodities',
  },
  {
    icon: '⛏️',
    title: 'Minerals & Raw Materials',
  },
  {
    icon: '⚙️',
    title: 'Industrial & Engineering Goods',
  },
  {
    icon: '🧪',
    title: 'Chemicals & Fertilisers',
  },
  {
    icon: '📦',
    title: 'Consumer & Manufactured Goods',
  },
  {
    icon: '🌐',
    title: 'Importers, Exporters & Trading Houses',
  },
];

const IndustriesSection = () => {
  return (
    <section id="industries" className="py-20 bg-base-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6">Industries We Serve</h2>
          <div className="divider w-24 mx-auto"></div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {industries.map((industry) => (
            <div key={industry.title} className="card bg-base-200 shadow-xl">
              <div className="card-body items-center text-center">
                <div className="text-4xl">{industry.icon}</div>
                <h3 className="card-title justify-center text-primary">{industry.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
