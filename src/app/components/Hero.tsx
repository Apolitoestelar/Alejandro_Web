import alejandroImage from '../../assets/189674d0840156858dc38156dc87db0d4cb9348f.png';

export function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="pt-20 sm:pt-32 pb-16 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="mb-16 sm:mb-32 flex flex-col sm:flex-row items-center gap-8 sm:gap-16">
          {/* Photo */}
          <div className="flex-shrink-0">
            <div className="w-32 h-32 sm:w-48 sm:h-48 rounded-full overflow-hidden border-2 border-[#244876]">
              <img 
                src={alejandroImage} 
                alt="Alejandro Murcia" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          {/* Content */}
          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl tracking-tight mb-2 sm:mb-3 text-[#244876] font-light">
              Alejandro Murcia, CRCM, CAMS, AMLCA, PMP
            </h1>
            <p className="text-xl sm:text-2xl text-[#53b7e8] mb-6 sm:mb-8 font-light">
              Senior Compliance & Risk Leader
            </p>
            <p className="text-lg sm:text-xl text-gray-600 mb-8 sm:mb-10 leading-relaxed font-light">
              20+ years advising financial institutions on regulatory compliance, risk management, and governance
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-start">
              <button
                onClick={() => scrollToSection('profile')}
                className="px-6 py-3 border border-[#244876] text-[#244876] text-sm tracking-wide hover:bg-[#244876] hover:text-white transition-colors duration-300"
              >
                View Profile
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="px-6 py-3 bg-[#244876] text-white text-sm tracking-wide hover:bg-[#53b7e8] transition-colors duration-300"
              >
                Contact
              </button>
            </div>
          </div>
        </div>

        {/* Trust Strip */}
        <div className="py-12 sm:py-16 mb-16 sm:mb-32 border-t border-b border-[#244876]/20">
          <div className="grid grid-cols-2 sm:flex sm:justify-between items-center gap-6 sm:gap-4 opacity-50">
            <div className="text-xs sm:text-sm tracking-[0.2em] text-[#244876] font-light text-center">CAPITAL ONE</div>
            <div className="text-xs sm:text-sm tracking-[0.2em] text-[#244876] font-light text-center">DISCOVER</div>
            <div className="text-xs sm:text-sm tracking-[0.2em] text-[#244876] font-light text-center">DELL FINANCIAL SERVICES</div>
            <div className="text-xs sm:text-sm tracking-[0.2em] text-[#244876] font-light text-center">MONEYGRAM</div>
          </div>
        </div>

        {/* Value Snapshot */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 lg:gap-16 mb-16 sm:mb-32">
          <div>
            <h3 className="text-lg mb-4 text-[#244876] font-normal">Regulatory Compliance</h3>
            <p className="text-gray-600 leading-relaxed font-light">
              Designing and strengthening compliance frameworks in highly regulated environments.
            </p>
          </div>
          <div>
            <h3 className="text-lg mb-4 text-[#244876] font-normal">Risk Management</h3>
            <p className="text-gray-600 leading-relaxed font-light">
              Identifying, assessing, and managing enterprise and operational risk at scale.
            </p>
          </div>
          <div>
            <h3 className="text-lg mb-4 text-[#244876] font-normal">Technology & Innovation</h3>
            <p className="text-gray-600 leading-relaxed font-light">
              Applying data, analytics, and emerging technologies to modern compliance.
            </p>
          </div>
        </div>

        {/* Closing Line */}
        <div className="max-w-3xl mx-auto text-center py-12 sm:py-16 px-4">
          <p className="text-base sm:text-lg text-[#244876] leading-relaxed font-light italic">
            Effective compliance is not about control. It is about trust, clarity, and long-term resilience.
          </p>
        </div>
      </div>
    </section>
  );
}