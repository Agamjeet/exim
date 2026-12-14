const ChallengesSection = () => {
  const challenges = [
    {
      title: "Rising Transportation Costs",
      description: "Dependence on long-haul road transportation, fluctuating freight rates and inefficient route planning increase overall logistics expenditure."
    },
    {
      title: "Fragmented Logistics Networks",
      description: "Managing multiple transporters, railway terminals, container providers and shipping lines creates operational complexity and coordination gaps."
    },
    {
      title: "Cargo Delays & Capacity Constraints",
      description: "Limited container availability, unpredictable transit schedules and terminal congestion disrupt supply chains and delivery commitments."
    },
    {
      title: "Limited Visibility & Accountability",
      description: "Inadequate shipment updates, fragmented documentation and multiple service providers make cargo monitoring and accountability difficult."
    }
  ];

  return (
    <section className="py-20 bg-base-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6 text-error">The Challenges in Modern Logistics</h2>
          <p className="text-xl text-base-content/70 max-w-3xl mx-auto">
            Moving cargo across multiple transport networks requires careful planning, cost control and seamless coordination.
          </p>
          <div className="divider w-24 mx-auto"></div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {challenges.map((challenge, index) => (
            <div key={index} className="card bg-error/10 border border-error/20">
              <div className="card-body">
                <h3 className="card-title text-error">{index + 1}. {challenge.title}</h3>
                <p>{challenge.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChallengesSection;
