const VerticalsSection = () => {
  const verticals = [
    {
      title: "Domestic Logistics",
      flow: "Factory / mill → Road → ICD → Rail → Destination terminal / Indian port",
      quotation: "Separate domestic quotation"
    },
    {
      title: "International Logistics",
      flow: "Indian port → Export coordination → Ocean freight → Overseas port / consignee",
      quotation: "Separate international quotation"
    }
  ];

  return (
    <section id="verticals" className="py-20 bg-base-200">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6">Two Independent Business Verticals</h2>
          <div className="divider w-24 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {verticals.map((v, index) => (
            <div key={index} className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <h3 className="card-title text-primary uppercase">{v.title}</h3>
                <p className="text-base-content/80">{v.flow}</p>
                <div className="card-actions mt-4">
                  <div className="badge badge-primary badge-lg">{v.quotation}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VerticalsSection;
