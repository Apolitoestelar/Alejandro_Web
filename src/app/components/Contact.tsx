import { useState } from 'react';
import { supabase } from '@/lib/supabase';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const { error } = await supabase
        .from('contact_submissions')
        .insert([
          {
            name: formData.name,
            email: formData.email,
            company: formData.company,
            message: formData.message,
            created_at: new Date().toISOString()
          }
        ]);

      if (error) throw error;

      setStatus('success');
      setFormData({ name: '', email: '', company: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'An error occurred');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="py-16 sm:py-24 lg:py-32 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-base sm:text-lg text-gray-600 mb-12 sm:mb-16 font-light">
            For professional inquiries and advisory engagements.
          </p>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6 mb-12 sm:mb-16">
            <div>
              <label htmlFor="name" className="block text-sm text-[#244876] mb-2 font-light">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-[#244876]/20 focus:border-[#244876] focus:outline-none transition-colors font-light text-sm sm:text-base"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm text-[#244876] mb-2 font-light">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-[#244876]/20 focus:border-[#244876] focus:outline-none transition-colors font-light text-sm sm:text-base"
              />
            </div>

            <div>
              <label htmlFor="company" className="block text-sm text-[#244876] mb-2 font-light">
                Company / Organization
              </label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-[#244876]/20 focus:border-[#244876] focus:outline-none transition-colors font-light text-sm sm:text-base"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm text-[#244876] mb-2 font-light">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 border border-[#244876]/20 focus:border-[#244876] focus:outline-none transition-colors font-light resize-none text-sm sm:text-base"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full sm:w-auto px-8 py-3 bg-[#244876] text-white text-sm tracking-wide hover:bg-[#53b7e8] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === 'loading' ? 'Sending...' : 'Send Message'}
            </button>

            {status === 'success' && (
              <p className="text-sm text-[#244876] font-light">
                Message sent successfully. We'll be in touch soon.
              </p>
            )}

            {status === 'error' && (
              <p className="text-sm text-[#d82520] font-light">
                Error: {errorMessage}. Please try again.
              </p>
            )}
          </form>

          {/* Contact Information */}
          <div className="space-y-6 sm:space-y-8 pt-8 border-t border-[#244876]/20">
            <div>
              <h3 className="text-sm tracking-wide text-[#53b7e8] mb-2">Email</h3>
              <p className="text-base sm:text-lg text-[#244876] font-light break-all">
                <a href="mailto:contact@alejandromurcia.com" className="hover:text-[#53b7e8] transition-colors">
                  contact@alejandromurcia.com
                </a>
              </p>
            </div>

            <div>
              <h3 className="text-sm tracking-wide text-[#53b7e8] mb-2">LinkedIn</h3>
              <p className="text-base sm:text-lg text-[#244876] font-light break-all">
                <a 
                  href="https://www.linkedin.com/in/alejandro-murcia/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-[#53b7e8] transition-colors"
                >
                  linkedin.com/in/alejandro-murcia
                </a>
              </p>
            </div>

            <div>
              <h3 className="text-sm tracking-wide text-[#53b7e8] mb-2">Location</h3>
              <p className="text-base sm:text-lg text-[#244876] font-light">United States</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 sm:mt-32 pt-8 border-t border-[#244876]/20">
          <p className="text-xs sm:text-sm text-gray-500 font-light text-center sm:text-left">
            © {new Date().getFullYear()} Alejandro Murcia. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}