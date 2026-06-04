import { useEffect, useRef } from 'react';

export default function Services() {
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
    <section className="bg-surface-container py-section-padding">
      <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="mb-section-padding">
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-stack-md">My Craft</h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
            My approach is rooted in the belief that great design is not just seen, but felt. I bridge the gap between abstract concepts and functional reality.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {/* Skill 1 */}
          <div ref={el => cardsRef.current[0] = el} className="opacity-0 translate-y-10 group p-8 glass-card rounded-xl violet-glow transition-all duration-700 border border-outline-variant/20">
            <span className="material-symbols-outlined text-primary text-4xl mb-stack-lg">architecture</span>
            <h3 className="font-title-lg text-title-lg text-on-surface mb-stack-md group-hover:text-primary transition-colors">Visual Systems</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Building scalable design languages that maintain consistency across every touchpoint, from mobile apps to physical installations.
            </p>
          </div>
          {/* Skill 2 */}
          <div ref={el => cardsRef.current[1] = el} className="opacity-0 translate-y-10 group p-8 glass-card rounded-xl violet-glow transition-all duration-700 border border-outline-variant/20 delay-100">
            <span className="material-symbols-outlined text-primary text-4xl mb-stack-lg">terminal</span>
            <h3 className="font-title-lg text-title-lg text-on-surface mb-stack-md group-hover:text-primary transition-colors">Creative Engineering</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Bridging the divide between design intent and technical feasibility, ensuring pixel-perfect execution in the browser.
            </p>
          </div>
          {/* Skill 3 */}
          <div ref={el => cardsRef.current[2] = el} className="opacity-0 translate-y-10 group p-8 glass-card rounded-xl violet-glow transition-all duration-700 border border-outline-variant/20 delay-200">
            <span className="material-symbols-outlined text-primary text-4xl mb-stack-lg">insights</span>
            <h3 className="font-title-lg text-title-lg text-on-surface mb-stack-md group-hover:text-primary transition-colors">Product Strategy</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Aligning business objectives with user needs to create digital products that don't just look good, but drive meaningful results.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
