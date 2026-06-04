export default function CTA() {
  return (
    <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-section-padding">
      <div className="relative rounded-3xl overflow-hidden py-24 px-8 text-center bg-surface-container-high border border-outline-variant/10">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #6b38d4 1px, transparent 0)", backgroundSize: "24px 24px" }}></div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-stack-lg">Ready to build something extraordinary?</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-stack-lg">
            I'm currently accepting new projects for Q3 2024. Whether you're a startup or an established brand, let's create something meaningful together.
          </p>
          <div className="flex flex-col sm:flex-row gap-gutter justify-center">
            <button className="bg-primary text-on-primary px-8 py-4 rounded-full font-label-sm text-label-sm uppercase tracking-widest hover:opacity-90 transition-opacity violet-glow shadow-lg shadow-primary/20">
              Initiate Project
            </button>
            <button className="border border-outline-variant text-on-surface px-8 py-4 rounded-full font-label-sm text-label-sm uppercase tracking-widest hover:bg-surface-variant transition-colors">
              Download CV
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
