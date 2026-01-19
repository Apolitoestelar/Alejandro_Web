export function Expertise() {
  const coreExpertise = [
    {
      title: 'Regulatory Compliance',
      description: 'Design and implementation of compliance frameworks aligned with federal and state regulations.'
    },
    {
      title: 'Enterprise & Operational Risk',
      description: 'Identification, assessment, and mitigation of enterprise, operational, and compliance risk.'
    },
    {
      title: 'Anti-Money Laundering & Financial Crime',
      description: 'AML programs, transaction monitoring, regulatory reporting, and financial crime risk management.'
    },
    {
      title: 'Technology, Data & AI in Compliance',
      description: 'Use of data analytics, dashboards, and emerging technologies to enhance compliance effectiveness.'
    }
  ];

  const industries = ['Banking', 'Financial Services', 'Payments', 'Consumer Credit'];
  
  const languages = [
    { language: 'Spanish', level: 'Native' },
    { language: 'English', level: 'Professional' },
    { language: 'Portuguese', level: 'Professional' }
  ];

  return (
    <section id="expertise" className="py-16 sm:py-24 lg:py-32 bg-[#f3f4f5]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Core Expertise */}
        <div className="mb-16 sm:mb-24">
          <h2 className="text-2xl sm:text-3xl mb-12 sm:mb-16 text-[#244876] font-light">Core Expertise</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-8 sm:gap-y-12">
            {coreExpertise.map((item, index) => (
              <div key={index}>
                <h3 className="text-base sm:text-lg mb-3 text-[#244876] font-normal">{item.title}</h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16">
          {/* Industries */}
          <div>
            <h2 className="text-xl sm:text-2xl mb-6 sm:mb-8 text-[#244876] font-light">Industries</h2>
            <ul className="space-y-3">
              {industries.map((industry, index) => (
                <li key={index} className="text-sm sm:text-base text-gray-700 font-light">{industry}</li>
              ))}
            </ul>
          </div>

          {/* Languages */}
          <div>
            <h2 className="text-xl sm:text-2xl mb-6 sm:mb-8 text-[#244876] font-light">Languages</h2>
            <ul className="space-y-3">
              {languages.map((item, index) => (
                <li key={index} className="text-sm sm:text-base text-gray-700 font-light">
                  {item.language} — {item.level}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}