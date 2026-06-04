import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  useEffect(() => {
    // Parallax for hero
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const heroBg = document.querySelector('.hero-gradient');
      if(heroBg) {
        heroBg.style.backgroundPositionY = -(scrolled * 0.1) + 'px';
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <style>{`
        .hero-gradient {
            background: radial-gradient(circle at 50% 50%, rgba(107, 56, 212, 0.05) 0%, rgba(249, 249, 255, 0) 70%);
        }
        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(2rem); }
            to { opacity: 1; transform: translateY(0); }
        }
        .project-card:hover .project-image {
            transform: scale(1.05);
        }
      `}</style>
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-center px-margin-mobile md:px-margin-desktop pt-32 pb-section-padding hero-gradient overflow-hidden">
        <div className="max-w-container-max mx-auto w-full relative z-10">
          <div className="inline-flex items-center space-x-4 mb-stack-md opacity-0 translate-y-4" style={{ animation: 'fadeInUp 0.8s forwards 0.2s' }}>
            <span className="w-12 h-[1px] bg-primary"></span>
            <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest">Available for Freelance</span>
          </div>
          <h1 className="font-hero-display-mobile md:font-hero-display text-hero-display-mobile md:text-hero-display text-on-surface max-w-4xl mb-stack-lg leading-tight opacity-0 translate-y-8" style={{ animation: 'fadeInUp 0.8s forwards 0.4s' }}>
            CREATIVE.DIR / <br/>
            <span className="text-primary">DESIGNER & DEVELOPER</span>
          </h1>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter opacity-0 translate-y-8" style={{ animation: 'fadeInUp 0.8s forwards 0.6s' }}>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
              Architecting digital experiences through a lens of premium craftsmanship. I specialize in minimal aesthetics and high-performance development for forward-thinking brands.
            </p>
            <div className="flex items-center space-x-6 mt-stack-lg md:mt-0">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">Scroll to explore</span>
              <div className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center animate-bounce">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 0" }}>arrow_downward</span>
              </div>
            </div>
          </div>
        </div>
        {/* Abstract Background Element */}
        <div className="absolute -right-24 top-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] pointer-events-none"></div>
      </section>

      {/* Featured Work Section */}
      <section className="px-margin-mobile md:px-margin-desktop py-section-padding bg-surface-container-lowest">
        <div className="max-w-container-max mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-section-padding gap-gutter">
            <div className="max-w-2xl">
              <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-stack-md">Featured Projects</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">A curated selection of work where architecture meets digital expression.</p>
            </div>
            <Link to="/projects" className="group flex items-center space-x-3 text-primary font-label-sm text-label-sm uppercase tracking-widest">
              <span>View All Work</span>
              <span className="material-symbols-outlined transition-transform group-hover:translate-x-2">arrow_forward</span>
            </Link>
          </div>

          {/* Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-y-20 md:gap-x-12">
            {/* Project 1 */}
            <div className="md:col-span-8 group project-card">
              <div className="overflow-hidden rounded-xl bg-surface-container border border-outline-variant/30 mb-stack-md relative aspect-[16/9] shadow-sm group-hover:shadow-xl transition-shadow duration-500">
                <img alt="Lumina" className="w-full h-full object-cover project-image transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAN2-6YTpp1nyC9CF5GudOhZ1WrDzbAA1sfpvVLqBZNiIRbjEQo7HvxFNfwLR9YH4gT6cfacmO6PYdnQcJ8HdrGCzjtY7-lIVZ9M55LLLdJIsUP13YZEKRKCrGeXYSsKV7hp89iWWbdFUqkzfSsNOPC4q7nrR2lhlAkHKf0-yxFF2apSiypbYLhxrA9-qJQCbbIfvORff7htvYNIM2_ZmOrPz205W2uLyFGwNN_FLDK6JF8zfuWpqjTXpKX985eMmfM8X7CHv_2Z_Jl"/>
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest mb-2 block">Brand Identity / Web3</span>
                  <h3 className="font-title-lg text-title-lg text-on-surface group-hover:text-primary transition-colors">LUMINA: A Decentralized Future</h3>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">2024</span>
              </div>
            </div>

            {/* Project 2 */}
            <div className="md:col-span-4 group project-card md:mt-24">
              <div className="overflow-hidden rounded-xl bg-surface-container border border-outline-variant/30 mb-stack-md relative aspect-[4/5] shadow-sm group-hover:shadow-xl transition-shadow duration-500">
                <img alt="Aether" className="w-full h-full object-cover project-image transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHfADkERcy2oVSWAcXM_FNZNUteHn2d2fmHM7i0kWECfloEQ2XEYHO3FB--Ga8aIpjg2L5Gh_TL03hxw3jPhcTEIVthIOPYaY-jveywxgKyRmo4zCZ1DziFcqDRNQD1lFGlUV9sACTVDfpph2ldHXRgTBQIytfO1nyDeJt3BTUgMFSF3E7EFgjapbfeTaMx3rCXLF44NbqCB9KCtOWLdAXhEHAVI17ZikIXsF3T46zVc3Ir58tDPbf2pG8M_uvVq2pAj0o_hDOMS-L"/>
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest mb-2 block">Mobile / UX Design</span>
                <h3 className="font-title-lg text-title-lg text-on-surface group-hover:text-primary transition-colors">Aether: Wellness Reimagined</h3>
                <span className="font-label-sm text-label-sm text-on-surface-variant mt-2">2023</span>
              </div>
            </div>

            {/* Project 3 */}
            <div className="md:col-span-5 group project-card">
              <div className="overflow-hidden rounded-xl bg-surface-container border border-outline-variant/30 mb-stack-md relative aspect-[1/1] shadow-sm group-hover:shadow-xl transition-shadow duration-500">
                <img alt="Vantage" className="w-full h-full object-cover project-image transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAA8UuqQfbmVvHEZWGv6xdTwKYxAsoy8DxsV7YedQbaiyazIz3PG_0W5Exyk5VOnu11TnqH9VxY_5q_VJ7U8uPNT8MkOUgwaX-ZQlD_yAjme6xqBJv5yGe5e6xSiKcOe71mtzmjr7zoQrAmKZcmWiWLZD74nVLa29wLRumBMMNNcrch_Ldga5RlkecaIV8LktlRxWFK0kB0BNWt_FcT1BnuUUAKCZlnrOA0blyLx9pvroPuS5qrfUlRVisi8GFjc0gXphPB7sxrV80z"/>
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest mb-2 block">E-Commerce / Architecture</span>
                <h3 className="font-title-lg text-title-lg text-on-surface group-hover:text-primary transition-colors">Vantage: Modern Real Estate</h3>
                <span className="font-label-sm text-label-sm text-on-surface-variant mt-2">2024</span>
              </div>
            </div>

            {/* Project 4 */}
            <div className="md:col-span-7 group project-card md:-mt-12">
              <div className="overflow-hidden rounded-xl bg-surface-container border border-outline-variant/30 mb-stack-md relative aspect-[16/10] shadow-sm group-hover:shadow-xl transition-shadow duration-500">
                <img alt="Pulse" className="w-full h-full object-cover project-image transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgFcMbwfyYWkFy-IFTvB6avTKj5Ak76gJFM3eXiS7Mp1VkGbiB-ji7x-ms34wijRDc0Vmojb_JP1KLaHPfluszNOyd17Dzf8njixSNXBnm7_A7gqtOOgXnlwASO4iKVEmWaPvpPh-bkhMTZv5MwlfbFBqs5e_iUqs1qdaPPD9CytWEyH9THqBAlvTvCJwmg0I1aJwCBh1lAKoFzt2GCJy-3ko2VkO99u3wSEWsd3hqDhgdlqSbTYKPteE2aRsHqr-_-mFWHhmB7AVX"/>
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest mb-2 block">Product Design / IoT</span>
                  <h3 className="font-title-lg text-title-lg text-on-surface group-hover:text-primary transition-colors">Pulse: The Next Gen Wearable</h3>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">2023</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-margin-mobile md:px-margin-desktop py-section-padding bg-surface-container-low">
        <div className="max-w-container-max mx-auto text-center">
          <h2 className="font-hero-display-mobile md:font-hero-display text-hero-display-mobile md:text-hero-display text-on-surface mb-stack-lg">
            Let's create something<br/><span className="text-primary italic">extraordinary.</span>
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-stack-lg">
            I'm currently accepting new projects and collaborations for Q3 2024. Reach out to discuss your vision.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link to="/contact" className="w-full sm:w-auto bg-primary text-on-primary font-label-sm text-label-sm uppercase tracking-widest px-12 py-5 rounded-full hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 violet-glow">Start a Project</Link>
            <a href="mailto:hello@creative.dir" className="w-full sm:w-auto bg-surface-container border border-outline-variant text-on-surface font-label-sm text-label-sm uppercase tracking-widest px-12 py-5 rounded-full hover:bg-surface-container-high transition-all flex items-center justify-center">Copy Email</a>
          </div>
        </div>
      </section>
    </>
  );
}
