import { useEffect, useRef } from 'react';

export default function Hero() {
  const imageRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (imageRef.current) {
        const scrolled = window.pageYOffset;
        imageRef.current.style.transform = `translateY(${scrolled * 0.05}px)`;
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-section-padding">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
        <div className="md:col-span-7">
          <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest mb-stack-md block">Architecting Digital Experiences</span>
          <h1 className="font-hero-display-mobile md:font-hero-display text-hero-display-mobile md:text-hero-display text-on-surface mb-stack-lg">
            I craft products that blend <span className="text-primary">form</span> and <span className="text-primary-container">logic</span>.
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            With over a decade of experience at the intersection of design and technology, I help brands navigate the complex digital landscape through intentional aesthetics and robust architectural thinking.
          </p>
        </div>
        <div className="md:col-span-5 relative">
          <div className="aspect-[4/5] rounded-xl overflow-hidden glass-card p-2 border border-outline-variant/30">
            <img 
              ref={imageRef}
              alt="Profile" 
              className="w-full h-full object-cover rounded-lg" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCeDJi6VZITmKtPM0PPWE_O5EvGjV6V2MUjbAKMtP4OsbFHUeKHE8IL8DPrexKAepYfSuWYvDYJ_kvmj2r3lWOFmPB9ABmLuo5xhfqQNIVFJQO-DHDpwSww4rr5mn5T7LVfbMgR8Kgz4K1Q6S5woM22Lt2B_pwuL8TiE7I9PPOsIcyjI9CnZG9DUJXVXy8m3_wfVuwE6g1tbrXjlskuRvDYCRgiN03KtFi4Du9UMrddyIJv-Fg3EjgBrtmgt21LYW5cgBM4jB2dVNNQ"
            />
          </div>
          {/* Decorative element */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 border-r-2 border-b-2 border-primary/20 rounded-br-xl hidden md:block"></div>
        </div>
      </div>
    </section>
  );
}
