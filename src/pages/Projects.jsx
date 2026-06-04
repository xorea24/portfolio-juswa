import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Projects() {
  useEffect(() => {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('opacity-100', 'translate-y-0');
                entry.target.classList.remove('opacity-0', 'translate-y-10');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-group').forEach(el => {
        el.classList.add('opacity-0', 'translate-y-10', 'transition-all', 'duration-1000', 'ease-out');
        observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        .project-card:hover .project-image {
            transform: scale(1.05);
        }
      `}</style>
      
      {/* Hero Section */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-section-padding pt-10">
        <div className="flex flex-col gap-stack-md">
          <span className="text-primary font-label-sm text-label-sm uppercase tracking-widest">Portfolio</span>
          <h1 className="font-hero-display-mobile md:font-hero-display text-hero-display-mobile md:text-hero-display max-w-4xl text-on-surface">
            Crafting digital narratives through <span className="text-primary">precise</span> design.
          </h1>
        </div>
      </section>

      {/* Project Grid */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto pb-section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-20 gap-x-gutter">
          {/* Project 01 (Wide) */}
          <div className="lg:col-span-12 group cursor-pointer animate-group">
            <div className="relative overflow-hidden aspect-[21/9] rounded-lg bg-surface-container-high mb-stack-md border border-outline-variant/30 group-hover:border-primary transition-colors duration-500 shadow-sm group-hover:shadow-md project-card">
              <img className="project-image w-full h-full object-cover transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJ90q-YeF9cBj1DfuVGIblw5dXmeEAFG4ttfiPUCIkU1au4rWut6tWOUAOUzMinwGqOpkkXm6ZAaIP3oY8o2R4ifOHT2x797XA07NDbTGGZnPzpTPEFK_cBLScZCxrGK1531jYqY2N1M4eUQItnsGvQIPt6_PLGipnU_eqXMk0wXBfQMWRw0AoWSHx3DaDe4hNi9Nsq98LrSDXXyeqzvH4c_rxcAbFTHvOWZdbZYRwhImoDhFeKTSW6c-Bw75zfXnWp6LdYUCQXE8e" alt="Project"/>
            </div>
            <div className="flex flex-col gap-2">
              <p className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">Architecture / 2024</p>
              <h3 className="font-headline-md text-headline-md text-on-surface group-hover:text-primary transition-colors duration-300">Monolith Visual Identity</h3>
            </div>
          </div>

          {/* Project 02 (Grid) */}
          <div className="lg:col-span-7 group cursor-pointer animate-group">
            <div className="relative overflow-hidden aspect-square rounded-lg bg-surface-container-high mb-stack-md border border-outline-variant/30 group-hover:border-primary transition-colors duration-500 shadow-sm group-hover:shadow-md project-card">
              <img className="project-image w-full h-full object-cover transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXKU0Iy5Ciu11xWBcb9r0AotE_xy62keSvEpMgcLJJmOGryRS9GgUepdhr2O6UlF0qii75zkXWfgsAC6Ajvi1mwSSbsRq3l78VlKxH4DXKUyYak6P4EfguD10VjVeWePmRZEr1vReJwGqS4axrxN_BfZx6lfNMFHdHUYRLgush0retC7WcNoyWjY8nLLjKQO7iOG7Zbn31ojdVCaVuJmiC0iIMhJprIUutUfwxBchPS3fRYgS9humQr6pybh4O1Qksej1_LDW97jHy" alt="Project"/>
            </div>
            <div className="flex flex-col gap-2">
              <p className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">Tech / Product</p>
              <h3 className="font-title-lg text-title-lg text-on-surface group-hover:text-primary transition-colors duration-300">Synthetix Core Interface</h3>
            </div>
          </div>

          {/* Project 03 (Grid) */}
          <div className="lg:col-span-5 group cursor-pointer animate-group">
            <div className="relative overflow-hidden aspect-[4/5] rounded-lg bg-surface-container-high mb-stack-md border border-outline-variant/30 group-hover:border-primary transition-colors duration-500 shadow-sm group-hover:shadow-md project-card">
              <img className="project-image w-full h-full object-cover transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBH4TMpBQF64hlxnrx7VdOCmWxDdDoUwDfNlVvGPkJDuRF6u7z8pOooXq_3vzUK8cHATqaY43oPUbHJBEfeG4r95atSDEkCzFmUbY0xqKj6-7-BXRFwmecpY_Irehqq9VkLc43RefU2OPbrQJZ0cTq0qlFRLOT_2qrliFY-OrH5Bkt6fJtMJq97ARgoZvLFlopAhp3NH0y8g_X3Vm2A_PvYtSekHIxNAMDQoQNx0O3GGrWakPxoGHbANyXTXR-qBkq1j2MWoUH5JG9" alt="Project"/>
            </div>
            <div className="flex flex-col gap-2">
              <p className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">Motion / Art</p>
              <h3 className="font-title-lg text-title-lg text-on-surface group-hover:text-primary transition-colors duration-300">Fluidity Motion Studies</h3>
            </div>
          </div>

          {/* Project 04 (Grid) */}
          <div className="lg:col-span-5 group cursor-pointer animate-group">
            <div className="relative overflow-hidden aspect-[4/5] rounded-lg bg-surface-container-high mb-stack-md border border-outline-variant/30 group-hover:border-primary transition-colors duration-500 shadow-sm group-hover:shadow-md project-card">
              <img className="project-image w-full h-full object-cover transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvvPPV_hMGKb21n3Iuraz35QKEHozvEA9I8nHPEVFGYm9qhGNUuh3Y7dANNg6DMAeq6rHqpnwcarOtu7tri-3hZiKl3YFG39-0WKM4_ar8TTaCergv_LalMNfLeSh5Tiw7JHriPdJ_GSQFFX4RLwbgXj-m0fshLv_5jDmeAxtXW1vZlfYQgSREcnYkjR0bxdLJ_-SKd07bLZ5JwsWMuAn9tkwgBybiKOG3lDTxGlAdBRtf52_GKw9qVIqYDSc7P1IAb51-L-ZY5Z2W" alt="Project"/>
            </div>
            <div className="flex flex-col gap-2">
              <p className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">Branding / Web</p>
              <h3 className="font-title-lg text-title-lg text-on-surface group-hover:text-primary transition-colors duration-300">Prism Agency Redesign</h3>
            </div>
          </div>

          {/* Project 05 (Grid) */}
          <div className="lg:col-span-7 group cursor-pointer animate-group">
            <div className="relative overflow-hidden aspect-square rounded-lg bg-surface-container-high mb-stack-md border border-outline-variant/30 group-hover:border-primary transition-colors duration-500 shadow-sm group-hover:shadow-md project-card">
              <img className="project-image w-full h-full object-cover transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHNOE5nnhgygQzeEXtihqv6U7leMWCRsoFRTCDOhhN0pU8o4ZiyLoPpRbv7b-Aq2YmAdZ9S7RMEjSqbmn5jpxBiAilblJ2ysbEjwq1PeG6bQbecW-vQugY69dgLtcD4-_cPI_f9G1nEXYVOjbFS1SsH8KGKE9WxWuXrKHOHYDwYa1WPUORbdLTN8EjL8aS0YeRmX2OMHEihe1dACRqEd-N29V01LRwCfyi5WG6ZeRCn03F6xlAuQHHsYIfoup0lkBf2PFME3U8WC7G" alt="Project"/>
            </div>
            <div className="flex flex-col gap-2">
              <p className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">System / Data</p>
              <h3 className="font-title-lg text-title-lg text-on-surface group-hover:text-primary transition-colors duration-300">Nexus Global Dashboard</h3>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-surface-container py-section-padding px-margin-mobile md:px-margin-desktop">
        <div className="max-w-container-max mx-auto text-center flex flex-col items-center gap-stack-lg animate-group">
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg max-w-2xl text-on-surface">
            Ready to build something <span className="text-primary">extraordinary</span>?
          </h2>
          <Link to="/contact" className="bg-primary text-on-primary px-10 py-4 rounded-full font-label-sm text-label-sm uppercase tracking-widest hover:opacity-90 transition-all hover:shadow-[0_10px_30px_rgba(107,56,212,0.3)] duration-500 group flex items-center gap-4">
            Get in touch
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </Link>
        </div>
      </section>
    </>
  );
}
