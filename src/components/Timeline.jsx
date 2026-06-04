import { useEffect, useRef } from 'react';

export default function Timeline() {
  const cardsRef = useRef([]);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-10');
        }
      });
    }, observerOptions);

    cardsRef.current.forEach(el => {
      if (el) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-section-padding">
      <div className="text-center mb-section-padding">
        <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest block mb-stack-sm">The Journey</span>
        <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">Milestones & History</h2>
      </div>
      <div className="space-y-gutter relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-outline-variant before:to-transparent">
        {/* Item 1 */}
        <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
          <div className="flex items-center justify-center w-10 h-10 rounded-full border border-primary bg-background text-primary shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 shadow-sm shadow-primary/20">
            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>circle</span>
          </div>
          <div ref={el => cardsRef.current[0] = el} className="opacity-0 translate-y-10 duration-700 w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-8 rounded-xl violet-glow transition-all border border-outline-variant/20">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-stack-sm">
              <time className="font-label-sm text-label-sm text-primary">2021 — PRESENT</time>
              <span className="font-label-sm text-label-sm text-on-surface-variant">London, UK</span>
            </div>
            <h4 className="font-title-lg text-title-lg text-on-surface mb-1">Principal Design Lead</h4>
            <p className="font-body-md text-body-md text-primary font-semibold mb-stack-md">Nexus Digital Studio</p>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Leading a multidisciplinary team of 15 designers and developers to ship high-impact digital solutions for Fortune 500 clients.
            </p>
          </div>
        </div>
        {/* Item 2 */}
        <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
          <div className="flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-background text-on-surface-variant shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
            <span className="material-symbols-outlined text-sm">circle</span>
          </div>
          <div ref={el => cardsRef.current[1] = el} className="opacity-0 translate-y-10 duration-700 delay-100 w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-8 rounded-xl transition-all border border-outline-variant/20">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-stack-sm">
              <time className="font-label-sm text-label-sm text-on-surface-variant">2018 — 2021</time>
              <span className="font-label-sm text-label-sm text-on-surface-variant">Remote</span>
            </div>
            <h4 className="font-title-lg text-title-lg text-on-surface mb-1">Senior UI/UX Architect</h4>
            <p className="font-body-md text-body-md text-secondary font-semibold mb-stack-md">Vanguard Systems</p>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Pioneered the company's first unified design system, reducing design-to-code friction by 40% across three flagship products.
            </p>
          </div>
        </div>
        {/* Item 3 */}
        <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
          <div className="flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-background text-on-surface-variant shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
            <span className="material-symbols-outlined text-sm">circle</span>
          </div>
          <div ref={el => cardsRef.current[2] = el} className="opacity-0 translate-y-10 duration-700 delay-200 w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-8 rounded-xl transition-all border border-outline-variant/20">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-stack-sm">
              <time className="font-label-sm text-label-sm text-on-surface-variant">2015 — 2018</time>
              <span className="font-label-sm text-label-sm text-on-surface-variant">Berlin, GER</span>
            </div>
            <h4 className="font-title-lg text-title-lg text-on-surface mb-1">Creative Technologist</h4>
            <p className="font-body-md text-body-md text-secondary font-semibold mb-stack-md">Art + Code Lab</p>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Developed interactive installations and experimental web projects for boutique fashion brands and cultural institutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
