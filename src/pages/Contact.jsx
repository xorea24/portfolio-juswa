import { useState } from 'react';

export default function Contact() {
  const [status, setStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      e.target.reset();
      setTimeout(() => {
        setStatus('idle');
      }, 3000);
    }, 1500);
  };

  return (
    <>
      <style>{`
        .primary-glow:hover {
            box-shadow: 0 0 30px rgba(107, 56, 212, 0.2);
        }
      `}</style>
      
      <section className="pt-10 pb-section-padding px-margin-mobile md:px-margin-desktop">
        <div className="max-w-container-max mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
            {/* Left Column: Identity & Socials */}
            <div className="lg:col-span-5 flex flex-col gap-stack-lg">
              <div className="flex flex-col gap-stack-md">
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary">Get in touch</span>
                <h1 className="hidden md:block font-hero-display text-hero-display text-on-surface">Let's create something iconic.</h1>
                <h1 className="md:hidden font-hero-display-mobile text-hero-display-mobile text-on-surface">Let's create something iconic.</h1>
              </div>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md">
                Currently accepting new projects and creative collaborations. If you have an idea that needs a precise digital vision, I'm ready to listen.
              </p>
              
              <div className="flex flex-col gap-stack-md mt-8">
                <div className="flex items-center gap-4 text-on-surface">
                  <span className="material-symbols-outlined text-primary">mail</span>
                  <span className="font-title-lg text-title-lg">hello@creative.dir</span>
                </div>
                <div className="flex items-center gap-4 text-on-surface">
                  <span className="material-symbols-outlined text-primary">location_on</span>
                  <span className="font-title-lg text-title-lg">London, United Kingdom</span>
                </div>
              </div>

              <div className="mt-12">
                <h3 className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant mb-6">Social Networks</h3>
                <div className="flex gap-6">
                  <a className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary transition-all duration-300" href="#">
                    <span className="material-symbols-outlined">captive_portal</span>
                  </a>
                  <a className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary transition-all duration-300" href="#">
                    <span className="material-symbols-outlined">brush</span>
                  </a>
                  <a className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary transition-all duration-300" href="#">
                    <span className="material-symbols-outlined">link</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7 mt-12 lg:mt-0">
              <div className="glass-card p-10 md:p-16 rounded-xl relative overflow-hidden bg-white/50 border-outline-variant/30">
                {/* Decorative glow */}
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
                
                <form className="relative z-10 flex flex-col gap-stack-lg" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-lg">
                    <div className="flex flex-col gap-stack-sm">
                      <label className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant" htmlFor="name">Full Name</label>
                      <input className="bg-transparent border-0 border-b border-outline-variant py-4 px-0 text-on-surface focus:ring-0 focus:border-primary transition-colors placeholder:text-outline/40 font-body-md text-body-md" id="name" name="name" placeholder="John Doe" type="text" required/>
                    </div>
                    <div className="flex flex-col gap-stack-sm">
                      <label className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant" htmlFor="email">Email Address</label>
                      <input className="bg-transparent border-0 border-b border-outline-variant py-4 px-0 text-on-surface focus:ring-0 focus:border-primary transition-colors placeholder:text-outline/40 font-body-md text-body-md" id="email" name="email" placeholder="john@example.com" type="email" required/>
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-stack-sm">
                    <label className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant" htmlFor="subject">Subject</label>
                    <div className="relative">
                      <select className="w-full bg-transparent border-0 border-b border-outline-variant py-4 px-0 text-on-surface focus:ring-0 focus:border-primary transition-colors font-body-md text-body-md appearance-none" id="subject" name="subject">
                        <option className="bg-surface text-on-surface">New Project Inquiry</option>
                        <option className="bg-surface text-on-surface">Collaboration</option>
                        <option className="bg-surface text-on-surface">General Question</option>
                        <option className="bg-surface text-on-surface">Press</option>
                      </select>
                      <span className="material-symbols-outlined absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-outline-variant">expand_more</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-stack-sm">
                    <label className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant" htmlFor="message">Message</label>
                    <textarea className="bg-transparent border-0 border-b border-outline-variant py-4 px-0 text-on-surface focus:ring-0 focus:border-primary transition-colors placeholder:text-outline/40 font-body-md text-body-md resize-none" id="message" name="message" placeholder="Tell me about your vision..." rows="5" required></textarea>
                  </div>
                  
                  <div className="mt-8">
                    <button 
                      className={`w-full md:w-auto text-on-primary px-12 py-5 rounded-lg font-label-sm text-label-sm uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-3 group primary-glow ${status === 'sent' ? 'bg-green-600' : 'bg-primary'} ${status === 'sending' ? 'opacity-50 pointer-events-none' : 'hover:opacity-90'}`} 
                      type="submit"
                      disabled={status === 'sending'}
                    >
                      {status === 'sending' ? (
                        <><span className="material-symbols-outlined animate-spin">progress_activity</span> Sending...</>
                      ) : status === 'sent' ? (
                        <><span className="material-symbols-outlined">check_circle</span> Message Sent!</>
                      ) : (
                        <>
                          Send Message
                          <span className="material-symbols-outlined transition-transform duration-300 group-hover:translate-x-1">arrow_forward</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
              
              {/* Ambient Image Grid */}
              <div className="mt-gutter grid grid-cols-2 gap-4 h-48">
                <div className="rounded-xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 shadow-sm border border-outline-variant/10">
                  <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzbDpx802O50XCAwwjeoksNwj8W85q2cDkusnMmgPRacdPD2jx6tso_Uqr5VebI0WwWfAA6AMeDyCKQ2_Ukoe8E7MCfzAOgKUNWuVnvR9OcKQDGeQ2B5iaRZ4oSy9PBP3tUtZRV4ONopKfuE_vqu_DXJ3YM9rhnBDs7mHWOCuxEQWc7RlWSVeDXiEikoq5quU3qYD-yWBek7xaIhp8Do_q6i1uALWM3WFKHNRFUjNfJgtXuyFQ6PJHbouUE5dAr4RRg73q02GpM1Lz" alt="Workspace"/>
                </div>
                <div className="rounded-xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 shadow-sm border border-outline-variant/10">
                  <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCs3ojJ0OxkbmwiMlAJUB9fxJSiAgCBq4KemScC0TUMv26X_t882A0GD7A7VCPp-jDYwgFec83gnoZywMUl6KhVKbRgdkCPyCmAMBdRx6CqO9Almtzzk8ZuDiW9n-tmLj3EzmwksFhAKP9PbR0wCyrXnM2-AHoRk4iehzQif8eZ-NEWTe2vPkNYpkJnRgHmVguuuef8X-RLpBoWG1RRzQ-AW9ah2HW0M6V0H9awDwqoa2NfwwNpCiVWm3ZZf6S-DYWy6AJTDpdwNYQr" alt="Abstract Glass"/>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
