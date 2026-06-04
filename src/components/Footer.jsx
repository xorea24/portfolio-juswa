export default function Footer() {
  return (
    <footer className="w-full py-section-padding border-t border-outline-variant/10 bg-surface">
      <div className="flex flex-col md:flex-row justify-between items-center px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="mb-stack-lg md:mb-0">
          <div className="font-headline-md text-headline-md font-bold text-on-surface">CREATIVE.DIR</div>
          <p className="font-body-md text-body-md text-on-surface-variant mt-2">© 2024 Creative Professional. Built with Precision.</p>
        </div>
        <div className="flex gap-8">
          <a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-300" href="#">Dribbble</a>
          <a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-300" href="#">Behance</a>
          <a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-300" href="#">LinkedIn</a>
          <a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-300" href="#">Instagram</a>
        </div>
      </div>
    </footer>
  );
}
