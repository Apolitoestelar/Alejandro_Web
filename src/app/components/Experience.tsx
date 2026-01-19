import { useState } from 'react';

export function Experience() {
  const [showEarlierRoles, setShowEarlierRoles] = useState(false);

  const featuredRoles = [
    {
      title: 'Principal Compliance Specialist',
      company: 'Capital One',
      description: 'Advisory role supporting regulatory compliance, enterprise risk management, and governance initiatives within a large financial institution. Focused on regulatory alignment, risk assessment, and responsible adoption of emerging technologies.'
    },
    {
      title: 'Principal Compliance Specialist',
      company: 'Discover Financial Services',
      description: 'Provided regulatory advisory support across data ecosystems, consumer protection laws, and compliance risk assessments. Developed compliance dashboards, monitoring tools, and data-driven insights to identify emerging regulatory risks.'
    },
    {
      title: 'Compliance Consultant',
      company: 'Dell Financial Services (Dell Technologies)',
      description: 'Led compliance reviews, risk assessments, and control design across global financial operations. Collaborated with legal and business teams to interpret regulations, strengthen controls, and improve compliance processes through analytics and data.'
    },
    {
      title: 'Compliance Manager',
      company: 'MoneyGram International',
      description: 'Managed regional compliance programs and teams, overseeing AML frameworks and regulatory relationships. Developed localized compliance strategies to mitigate financial crime and operational risk.'
    }
  ];

  return (
    <section id="experience" className="py-16 sm:py-24 lg:py-32 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl mb-12 sm:mb-16 text-[#244876] font-light">Featured Roles</h2>
        
        <div className="space-y-12 sm:space-y-16">
          {featuredRoles.map((role, index) => (
            <div key={index} className="pb-12 sm:pb-16 border-b border-[#244876]/20 last:border-b-0">
              <h3 className="text-lg sm:text-xl mb-2 text-[#244876] font-normal">{role.title}</h3>
              <p className="text-xs sm:text-sm text-[#53b7e8] mb-4 tracking-wide">{role.company}</p>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light">{role.description}</p>
            </div>
          ))}
        </div>

        {/* Earlier Experience */}
        <div className="mt-12 sm:mt-16 pt-12 sm:pt-16 border-t border-[#244876]/20">
          <button
            onClick={() => setShowEarlierRoles(!showEarlierRoles)}
            className="text-sm sm:text-base text-gray-600 hover:text-[#244876] transition-colors duration-200 font-light flex items-center gap-2"
          >
            <span>{showEarlierRoles ? '−' : '+'}</span>
            <span>Earlier Experience</span>
          </button>
          
          {showEarlierRoles && (
            <div className="mt-6 sm:mt-8">
              <p className="text-sm sm:text-base text-gray-700 font-light">
                Earlier roles in compliance and business development (2000–2008)
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}