export function Profile() {
  return (
    <section id="profile" className="py-16 sm:py-24 lg:py-32 bg-[#f3f4f5]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Intro Narrative */}
        <div className="mb-16 sm:mb-24">
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-6 font-light">
            Alejandro Murcia is a senior compliance and risk management professional with over 20 years of experience supporting financial institutions in navigating complex regulatory environments.
          </p>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-6 font-light">
            Throughout his career, he has worked at the intersection of regulation, business strategy, and technology, helping organizations anticipate regulatory change, strengthen governance frameworks, and manage risk in highly regulated industries.
          </p>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed font-light">
            His experience spans banking, financial services, payments, and consumer credit, with a strong focus on anti-money laundering, regulatory compliance, enterprise risk management, and operational controls. Alejandro brings a pragmatic, data-driven approach to compliance—viewing it not as a constraint, but as a strategic enabler of sustainable growth and institutional trust.
          </p>
        </div>

        {/* Key Credentials */}
        <div className="mb-16 sm:mb-24">
          <h2 className="text-xl sm:text-2xl mb-6 sm:mb-8 text-[#244876] font-light">Key Credentials</h2>
          <ul className="space-y-3">
            <li className="text-sm sm:text-base text-gray-700 font-light">Certified Regulatory Compliance Manager (CRCM)</li>
            <li className="text-sm sm:text-base text-gray-700 font-light">Certified Anti-Money Laundering Specialist (CAMS)</li>
            <li className="text-sm sm:text-base text-gray-700 font-light">Project Management Professional (PMP)</li>
            <li className="text-sm sm:text-base text-gray-700 font-light">Master of Science in Cybersecurity (In Progress)</li>
          </ul>
        </div>

        {/* Professional Philosophy */}
        <div className="border-l-2 border-[#53b7e8] pl-6 sm:pl-8">
          <h2 className="text-xl sm:text-2xl mb-4 sm:mb-6 text-[#244876] font-light">Professional Philosophy</h2>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-4 font-light">
            Compliance is most effective when it enables informed decision-making, protects institutional integrity, and supports long-term value creation.
          </p>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed font-light">
            Risk should be managed strategically—not avoided—and technology should be leveraged responsibly to enhance transparency, efficiency, and control.
          </p>
        </div>
      </div>
    </section>
  );
}